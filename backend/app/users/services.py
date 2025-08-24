from typing import Annotated, List, Literal

from fastapi import Depends
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from fastapi_pagination import Page
from sqlalchemy import select, delete
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import defer, joinedload

from app.asterisk.models import Auths
from app.asterisk.services import AsteriskService
from app.database import session, get_connection_db
from app.exceptions import (ObjectNotFoundException,
                            UserRegistrationErrorException,
                            NotRegisteredUserException,
                            AccessDeniedException, LoginErrorException, ErrorAddedUserInGroupException,
                            DuplicationErrorException, ErrorChangingReservedDataException)
from app.mail.services import send_mail
from app.mail.templates import confirmation_registration
from app.security import create_access_token, check_access_token, get_password_hash, verify_password
from app.services import BaseService
from app.settings import settings
from app.users.models import User, UserGroupAssociation
from app.users.schemas import (CreateUserSchema,
                               DetailUserSchema,
                               UpdateUserSchema,
                               RegistrationUserSchema,
                               RegistrationPasswordSchema,
                               TokenSchema, ListUserSchema)
from app.validators import email_validator


class UserService(BaseService):

    @classmethod
    async def list_user(cls,
                        connection: AsyncSession,
                        username: str | None,
                        email: str | None,
                        phone: str | None,
                        is_active: bool | None) -> Page[ListUserSchema]:
        conditions = []
        if username:
            conditions.append(User.username.like(f'%{username}%'))
        if email:
            conditions.append(User.email.like(f'%{email}%'))
        if phone:
            conditions.append(User.phone.like(f'%{phone}%'))
        if is_active:
            conditions.append(User.is_active == is_active)
        options = [defer(User.password)]
        users = await cls.list(connection, User, conditions, options, is_paginate=True)

        return users

    @classmethod
    async def detail_user(cls, connection: AsyncSession, user_id: int, me: bool = True) -> DetailUserSchema:
        conditions = [User.id == user_id]
        options = [defer(User.password), joinedload(User.groups), ]

        user = await cls.detail(connection, User, conditions, options, result_unique=True)

        if not user:
            raise ObjectNotFoundException('User not found.')

        if me:
            if not user.is_active:
                raise NotRegisteredUserException

        sip_data = await cls.detail(connection, Auths, [Auths.id == user.sip])
        user_dict = {k: v for k, v in user.__dict__.items() if k != '_sa_instance_state'}

        user_dict['sip'] = {
            'id': sip_data.id,
            'username': sip_data.username,
            'password': sip_data.password
        } if sip_data else user_dict['sip']

        user_dict['groups'] = [
            {
                'id': group.id,
                'title': group.title,
                'logical_address': group.logical_address,
                'group_id': group.group_id
            } for group in user.groups
        ]

        return DetailUserSchema(**user_dict)

    @classmethod
    async def create_user(cls, connection: AsyncSession, data: CreateUserSchema) -> DetailUserSchema:
        user_id = await cls.create_or_update(data, connection, 'create')
        return await cls.detail_user(connection, user_id, me=False)

    @classmethod
    async def update_user(cls, connection: AsyncSession, user_id: int, data: UpdateUserSchema) -> DetailUserSchema:
        user = await cls.detail(connection, User, [User.id == user_id])
        if not user:
            raise ObjectNotFoundException('The user does not exist.')

        if user.is_active:
            if user.email and data.email and data.email != user.email:
                raise ErrorChangingReservedDataException(
                    'The user is already registered. Not possible  change  email.'
                )
            if user.phone and data.phone and data.phone != user.phone:
                raise ErrorChangingReservedDataException(
                    'The user is already registered. Not possible  change  phone.'
                )
        await connection.close()
        await cls.create_or_update(data, connection, 'update', user_id)
        return await cls.detail_user(connection, user_id, me=False)

    @classmethod
    async def create_or_update(cls,
                               data: CreateUserSchema | UpdateUserSchema,
                               connection: AsyncSession,
                               action: Literal['create', 'update'],
                               user_id: int | None = None) -> int:

        values = data.model_dump()
        group_ids: List[int] = values.pop('group_id', None)

        try:
            async with connection.begin():

                if action == 'create':
                    user_id = await cls.create(connection, User, values, commit=False)
                    user_id = user_id[0]
                if action == 'update':
                    await cls.update(connection, User, [User.id == user_id], values, commit=False)
                    existing_association_by_user = await connection.execute(
                        select(UserGroupAssociation).where(UserGroupAssociation.user_id == user_id)
                    )
                    existing_association_by_user = existing_association_by_user.scalars().all()
                    existing_group_ids = {assoc.group_id for assoc in existing_association_by_user}

                    new_group_ids = set(group_ids)
                    group_ids = list(new_group_ids - existing_group_ids)
                    need_remove_group_ids = existing_group_ids - new_group_ids
                    if need_remove_group_ids:
                        await connection.execute(
                            delete(UserGroupAssociation).where(
                                UserGroupAssociation.user_id == user_id,
                                UserGroupAssociation.group_id.in_(need_remove_group_ids)
                            )
                        )

                user_groups = []
                for group_id in group_ids:
                    user_group = UserGroupAssociation(group_id=group_id, user_id=user_id)
                    user_groups.append(user_group)

                connection.add_all(user_groups)

        except IntegrityError as e:
            if e.orig.args[0] == 1452:
                raise ErrorAddedUserInGroupException
            if e.orig.args[0] == 1062:
                raise DuplicationErrorException('Duplication entry email or phone. Email or phone already exists')
        except Exception as error:
            raise error

        return user_id

    @classmethod
    async def delete_user(cls, connection: AsyncSession, user_id: int) -> None:
        await cls.delete(connection, User, [User.id == user_id])

    @classmethod
    async def registration(cls, data: RegistrationUserSchema):
        if email_validator(data.email):
            is_email = True
            conditions = [User.email == data.email]
        else:
            is_email = False
            conditions = [User.phone == data.email]
        async with session() as connection:
            user = await cls.detail(connection, User, conditions)
            if not user:
                print('The user was not found according to the provided registration data.', data.email)  # TODO: Log.
                raise UserRegistrationErrorException
            if user.is_active:
                print('The user has already registered.', data.email)  # TODO: Log.
                raise UserRegistrationErrorException
            if is_email:
                token = create_access_token(data={'user': user.id},
                                            secret_key=settings.user.registration.key,
                                            algorithm=settings.user.registration.algorithm,
                                            expires_delta=settings.user.registration.token_expire_minutes)
                template = confirmation_registration(user.email, token)
                send_mail(template)  # TODO: Celery, redis.
            else:
                pass  # TODO: Implementation of activation via SMS. Will not be implemented.

    @classmethod
    async def authentication(cls, data: Annotated[OAuth2PasswordRequestForm, Depends()]):
        async with session() as connection:
            conditions = [
                User.email == data.username if email_validator(data.username) else User.phone == data.username
            ]
            user = await cls.detail(connection, User, conditions)
            if user is None:
                raise LoginErrorException('Login or password is incorrect.')
            if not user.is_active:
                raise LoginErrorException('Login or password is incorrect.')
            if not verify_password(data.password, user.password):
                raise LoginErrorException('Login or password is incorrect.')
            data = {'user_id': user.id}
            access_token = create_access_token(data,
                                               settings.user.authentication.key,
                                               settings.user.authentication.algorithm,
                                               settings.user.authentication.token_expire_minutes
                                               )
            return TokenSchema(access_token=access_token, token_type='bearer')

    @classmethod
    async def activation_user(cls, token: str, data: RegistrationPasswordSchema):
        user_id = check_access_token(token=token,
                                     pyload_key='user',
                                     secret_key=settings.user.registration.key,
                                     algorithm=settings.user.registration.algorithm)
        async with session() as connection:
            user = await cls.detail(connection, User, [User.id == user_id])
            if not user:
                print('User activation failed, could not find user from token, user id:', user_id)  # TODO: Log.
                raise UserRegistrationErrorException
            if user.is_active:
                print('The user is already registered, user id:', user_id)
                raise UserRegistrationErrorException
            sip_number = await AsteriskService.create_sip_number(user.id)
            hashed_password = get_password_hash(data.password1)
            values = {'is_active': True, 'password': hashed_password, 'sip': str(sip_number)}
            await cls.update(connection, User, [User.id == user_id], values)


oauth2_scheme = OAuth2PasswordBearer(tokenUrl='user/authentication/')


async def get_current_user(connection: Annotated[AsyncSession, Depends(get_connection_db)],
                           token: Annotated[str, Depends(oauth2_scheme)]) -> DetailUserSchema:
    user_id = check_access_token(
        token=token,
        pyload_key='user_id',
        secret_key=settings.user.authentication.key,
        algorithm=settings.user.authentication.algorithm
    )
    user = await UserService.detail_user(connection, user_id, me=True)
    return user


async def get_installer_user(current_user: Annotated[get_current_user, Depends(get_current_user)]) -> DetailUserSchema:
    if not current_user.is_installer:
        raise AccessDeniedException
    return current_user

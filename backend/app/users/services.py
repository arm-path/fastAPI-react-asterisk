from typing import Literal, Annotated

from fastapi import Depends
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import defer, selectinload

from app.asterisk.models import Auths
from app.asterisk.services import AsteriskService
from app.database import session
from app.exceptions import (ObjectNotFoundException,
                            ErrorChangingReservedDataException,
                            UserRegistrationErrorException,
                            NotRegisteredUserException,
                            AccessDeniedException)
from app.groups import Group
from app.mail.services import send_mail
from app.mail.templates import confirmation_registration
from app.security import create_access_token, check_access_token, get_password_hash, verify_password
from app.services import BaseService
from app.settings import settings
from app.users.models import User
from app.users.schemas import (CreateUserSchema,
                               DetailUserSchema,
                               UpdateUserSchema,
                               RegistrationUserSchema,
                               RegistrationPasswordSchema,
                               TokenSchema)
from app.validators import email_validator


class UserService(BaseService):

    @classmethod
    async def list_user(cls,
                        username: str | None,
                        email: str | None,
                        phone: str | None,
                        is_active: bool | None,
                        group_id: int | None,
                        ordering: Literal['id', 'username'] | None
                        ):
        async with session() as connection:
            conditions = []
            if username:
                conditions.append(User.username.like(f'%{username}%'))
            if email:
                conditions.append(User.email.like(f'%{email}%'))
            if phone:
                conditions.append(User.phone.like(f'%{phone}%'))
            if is_active:
                conditions.append(User.is_active == is_active)
            if group_id:
                conditions.append(User.group_id == group_id)
            if ordering == 'username':
                ordering = User.username
            else:
                ordering = User.id
            options = [defer(User.password), selectinload(User.group)]
            users = await cls.list(connection, User, conditions, options, ordering, is_paginate=True)

            return users

    @classmethod
    async def detail_user(cls, user_id: int, myself: bool = True):
        async with session() as connection:
            conditions = [User.id == user_id]
            options = [defer(User.password), selectinload(User.group)]
            user = await cls.detail(connection, User, conditions, options)
            if not user:
                raise ObjectNotFoundException('User not found.')

            if myself:
                if not user.is_active:
                    raise NotRegisteredUserException
                sip_data = await cls.detail(connection, Auths, [Auths.id == user.sip])

            structure_group = await cls.get_structure_group(connection, user)

            user = {
                'id': 4,
                'username': user.username,
                'email': user.email,
                'phone': user.phone,
                'description': user.description,
                'sip': user.sip,
                'is_active': user.is_active,
                'is_installer': user.is_installer,
                'group': structure_group
            }

            if myself and sip_data:
                user['sip'] = {
                    'id': sip_data.id,
                    'username': sip_data.username,
                    'password': sip_data.password
                }

            return user

    @classmethod
    async def get_structure_group(cls, connection: AsyncSession, user: User):
        structure_group = {'id': user.group.id, 'title': user.group.title, 'parent': {}}
        subgroup = structure_group
        current_group_id = user.group.group_id

        while current_group_id is not None:
            model_group = await cls.detail(connection, Group, [Group.id == current_group_id])

            if model_group is None:
                break

            new_subgroup = {
                'id': model_group.id,
                'title': model_group.title,
                'parent': None if model_group.group_id is None else {}
            }

            subgroup['parent'] = new_subgroup
            current_group_id = model_group.group_id
            subgroup = new_subgroup

        return structure_group

    @classmethod
    async def create_user(cls, data: CreateUserSchema) -> DetailUserSchema:
        async with session() as connection:
            errors = {1452: 'Unable to find group with the passed id.'}
            await cls.create(connection, User, values=data.model_dump(), errors=errors)

            user = await connection.execute(select(User).order_by(User.id.desc()).limit(1))
            user = user.scalars().one_or_none()

            return user

    @classmethod
    async def update_user(cls, user_id: int, data: UpdateUserSchema):
        async with session() as connection:
            user = await cls.detail(connection, User, [User.id == user_id])
            if not user:
                raise ObjectNotFoundException('The user does not exist.')
            if user.is_active:
                if user.email and data.email and data.email != user.email:
                    raise ErrorChangingReservedDataException(
                        'Error setting email. User registration data cannot be violated after account activation.'
                    )
                if user.phone and data.phone and data.phone != user.phone:
                    raise ErrorChangingReservedDataException(
                        'Error setting phone. User registration data cannot be violated after account activation.'
                    )

            values = {k: v for k, v in data.model_dump().items() if v is not None}
            await cls.update(connection, User, [User.id == user_id], values)

            return await cls.detail(connection, User, [User.id == user_id])

    @classmethod
    async def delete_user(cls, user_id: int):
        async with session() as connection:
            user = await cls.delete(connection, User, [User.id == user_id])

            if not user:
                raise ObjectNotFoundException('The user does not exist.')

            await cls.detail(session, User, [User.id == user_id])

            return user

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
                                            secret_key=settings.user.REGISTRATION_KEY,
                                            algorithm=settings.user.REGISTRATION_ALGORITHM,
                                            expires_delta=settings.user.REGISTRATION_TOKEN_EXPIRE_MINUTES)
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
                raise ObjectNotFoundException('Login or password is incorrect.')
            if not user.is_active:
                raise ObjectNotFoundException('Login or password is incorrect.')
            if not verify_password(data.password, user.password):
                raise ObjectNotFoundException('Login or password is incorrect.')
            data = {'user_id': user.id}
            access_token = create_access_token(data,
                                               settings.user.AUTHENTICATION_KEY,
                                               settings.user.AUTHENTICATION_ALGORITHM,
                                               settings.user.AUTHENTICATION_TOKEN_EXPIRE_MINUTES
                                               )
            return TokenSchema(access_token=access_token, token_type='bearer')

    @classmethod
    async def activation_user(cls, token: str, data: RegistrationPasswordSchema):
        user_id = check_access_token(token=token,
                                     pyload_key='user',
                                     secret_key=settings.user.REGISTRATION_KEY,
                                     algorithm=settings.user.REGISTRATION_ALGORITHM)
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


async def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]):
    user_id = check_access_token(
        token=token,
        pyload_key='user_id',
        secret_key=settings.user.AUTHENTICATION_KEY,
        algorithm=settings.user.AUTHENTICATION_ALGORITHM
    )
    user = await UserService.detail_user(user_id, myself=True)
    return user


async def get_installer_user(current_user: Annotated[get_current_user, Depends(get_current_user)]):
    if not current_user.get('is_installer', None):
        raise AccessDeniedException
    return current_user

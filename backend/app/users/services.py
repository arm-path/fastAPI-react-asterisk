from sqlalchemy import insert, select, update, delete
from sqlalchemy.exc import IntegrityError

from app.database import session
from app.exceptions import (ErNOReferenceRowException,
                            GeneralIntegrityErrorException,
                            GeneralDatabaseErrorException,
                            ObjectNotFoundException,
                            ErrorChangingReservedDataException)
from app.users.models import User
from app.users.schemas import CreateUserSchema, DetailUserSchema, UpdateUserSchema


class UserService:
    @classmethod
    async def create(cls, data: CreateUserSchema) -> DetailUserSchema:
        async with session() as conn:
            try:
                await conn.execute(insert(User).values(**data.model_dump()))
                await conn.commit()
            except IntegrityError as e:
                if e.orig.args[0] == 1452:
                    raise ErNOReferenceRowException('Unable to find group with the passed id.')
                raise GeneralIntegrityErrorException(e.orig.args)
            except Exception as e:
                print('DATABASE EXCEPTION:', e)
                raise GeneralDatabaseErrorException('For details, please refer to the log file.')
            user = await conn.execute(select(User).order_by(User.id.desc()).limit(1))
            user = user.scalars().one_or_none()
            return user

    @classmethod
    async def update(cls, user_id: int, data: UpdateUserSchema):
        async with session() as conn:
            user = await conn.execute(select(User).where(User.id == user_id))
            user = user.scalar_one_or_none()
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
            try:
                values = {k: v for k, v in data.model_dump().items() if v is not None}
                stmt = update(User).where(User.id == user_id).values(**values)
                await conn.execute(stmt)
                await conn.commit()
            except IntegrityError as e:
                raise GeneralIntegrityErrorException(e.orig.args)
            except Exception as e:
                print('DATABASE EXCEPTION:', e)
                raise GeneralDatabaseErrorException('For details, please refer to the log file.')

            user = await conn.execute(select(User).where(User.id == user_id))
            user = user.scalar_one_or_none()

            return user

    @classmethod
    async def delete(cls, user_id: int):
        async with session() as conn:
            user = await conn.execute(select(User).where(User.id == user_id))
            user = user.scalar_one_or_none()
            if not user:
                raise ObjectNotFoundException('The user does not exist.')

            await conn.execute(delete(User).where(User.id == user_id))
            await conn.commit()

            return user

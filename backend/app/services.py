from typing import List, Union, Any, Dict, Optional, Type

from fastapi_pagination.ext.sqlalchemy import paginate
from sqlalchemy import insert, update, delete, select, ColumnElement
from sqlalchemy.exc import IntegrityError, ArgumentError, MultipleResultsFound
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import Base
from app.exceptions import (DuplicationErrorException,
                            GeneralDatabaseErrorException,
                            GeneralIntegrityErrorException,
                            ErNOReferenceRowException)


class BaseService:

    @classmethod
    async def create(cls,
                     session: AsyncSession,
                     model: Type[Base],
                     values: Dict[str, Optional[Any]],
                     errors: Dict[int, str] | None = {},
                     commit: bool = True):
        try:
            result = await session.execute(insert(model).values(**values))
            if commit:
                await session.commit()
            return result.inserted_primary_key
        except IntegrityError as e:
            if e.orig.args[0] == 1452 and errors.get(1062, None):  # ForeignKey Exception.
                raise ErNOReferenceRowException(errors.get(1452))
            if e.orig.args[0] == 1062 and errors.get(1062, None):  # Unique Exception.
                raise DuplicationErrorException(errors.get(1062))
            raise GeneralIntegrityErrorException(e.orig.args)
        except ArgumentError as e:
            print('Unexpected arguments:', e)  # TODO: Log in production.
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')
        except Exception as e:
            print('Unhandled exception:', e)  # TODO: Log in production.
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')

    @classmethod
    async def update(cls,
                     session: AsyncSession,
                     model: Type[Base],
                     conditions: List[Union[ColumnElement, Any]],
                     values: Dict[str, Optional[Any]],
                     errors: Dict[int, str] | None = {},
                     commit: bool = True):
        try:
            values = {k: v for k, v in values.items() if v is not None}
            await session.execute(update(model).where(*conditions).values(**values))
            if commit:
                await session.commit()

        except IntegrityError as e:

            if e.orig.args[0] == 1452 and errors.get(1062, None):  # ForeignKey Exception.
                raise ErNOReferenceRowException(errors.get(1452))
            if e.orig.args[0] == 1062 and errors.get(1062, None):  # Unique Exception.
                raise DuplicationErrorException(errors.get(1062))
            raise GeneralIntegrityErrorException(e.orig.args)
        except ArgumentError as e:
            print('Unexpected arguments:', e)  # TODO: Log in production.
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')
        except Exception as e:
            print('Unhandled exception:', e)  # TODO: Log in production.
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')

    @classmethod
    async def delete(cls,
                     session: AsyncSession,
                     model: Type[Base],
                     conditions: List[Union[ColumnElement, Any]],
                     errors: Dict[int, str] | None = {}) -> None:
        try:
            stmt = delete(model).where(*conditions)
            await session.execute(stmt)
            await session.commit()
        except ArgumentError as e:
            print('Unexpected arguments:', e)  # TODO: Log in production.
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')
        except Exception as e:
            print('Unhandled exception:', e)  # TODO: Log in production.
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')

    @classmethod
    async def list(cls,
                   session: AsyncSession,
                   model: Type[Base],
                   conditions: List[Union[ColumnElement, Any]] = [],
                   options: List[Any] = [],
                   ordering: ColumnElement = None,
                   errors: Dict[int, str] | None = {},
                   is_paginate: bool = False,
                   result_unique: bool = False):
        try:
            query = select(model).where(*conditions).options(*options).order_by(ordering)
            if is_paginate:
                return await paginate(session, query)
            obj = await session.execute(query)
        except ArgumentError as e:
            print('Unexpected arguments:', e)  # TODO: Log in production.
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')
        except Exception as e:
            print('Unhandled exception:', e)  # TODO: Log in production.
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')
        if result_unique:
            return obj.scalars().unique().all()
        return obj.scalars().all()

    @classmethod
    async def detail(cls,
                     session: AsyncSession,
                     model: Type[Base],
                     conditions: List[Union[ColumnElement, Any]],
                     options: List[Any] = [],
                     result_unique: bool = False):
        try:
            obj = await session.execute(
                select(model)
                .where(*conditions)
                .options(*options)
            )

            if result_unique:
                return obj.unique().scalar_one_or_none()
            else:
                return obj.scalar_one_or_none()
        except ArgumentError as e:
            print('Unexpected arguments:', e)  # TODO: Log in production.
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')
        except MultipleResultsFound as e:
            print('Multiple results found:', e)  # TODO: Log in production.
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')
        except Exception as e:
            print('Unhandled exception:', e)  # TODO: Log in production.
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')

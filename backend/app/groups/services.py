from slugify import slugify
from sqlalchemy import insert, update, select, delete
from sqlalchemy.exc import IntegrityError

from app.database import session
from app.exceptions import (ObjectNotFoundException,
                            ErNOReferenceRowException,
                            DuplicationErrorException,
                            GeneralDatabaseErrorException,
                            GeneralIntegrityErrorException)
from app.groups.models import Group
from app.groups.schemas import CreateGroupSchema, UpdateGroupSchema, DetailGroupSchema


class GroupService:
    @classmethod
    async def list(cls):
        async with session() as conn:
            query = select(Group).where(Group.group_id == None)
            groups = await conn.execute(query)
            groups = groups.scalars().all()
            return groups

    @classmethod
    async def create(cls, data: CreateGroupSchema) -> DetailGroupSchema:
        async with session() as conn:
            values = data.model_dump()
            values['slug'] = slugify(data.title)
            try:
                stmt = insert(Group).values(**values)
                await conn.execute(stmt)
                await conn.commit()
            except IntegrityError as e:
                if e.orig.args[0] == 1452:
                    raise ErNOReferenceRowException('There is no parent group with the passed id.')
                if e.orig.args[0] == 1062:
                    raise DuplicationErrorException(
                        'Duplicate entry.Keep the group and logical address unique. '
                        'Keep the name and logical address unique.'
                    )
                raise GeneralIntegrityErrorException(e.orig.args)
            except Exception as e:
                print('DATABASE EXCEPTION:', e)
                raise GeneralDatabaseErrorException('For details, please refer to the log file.')
            query = select(Group).order_by(Group.id.desc()).limit(1)
            created_group = await conn.execute(query)
            return created_group.scalar_one_or_none()

    @classmethod
    async def update(cls, group_id: int, data: UpdateGroupSchema) -> DetailGroupSchema:
        async with session() as conn:
            values = {k: v for k, v in data.model_dump().items() if v is not None}
            if data.title:
                values['slug'] = slugify(data.title)
            try:
                stmt = update(Group).where(Group.id == group_id).values(**values)
                await conn.execute(stmt)
                await conn.commit()
            except IntegrityError as e:
                if e.orig.args[0] == 1452:
                    raise ErNOReferenceRowException('There is no parent group with the passed id.')
                if e.orig.args[0] == 1062:
                    raise DuplicationErrorException(
                        'Duplicate entry.Keep the group and logical address unique. '
                        'Keep the name and logical address unique.'
                    )
                raise GeneralIntegrityErrorException(e.orig.args)
            except Exception as e:
                print('DATABASE EXCEPTION:', e)
                raise GeneralDatabaseErrorException('For details, please refer to the log file.')
            query = select(Group).where(Group.id == group_id)
            updated_group = await conn.execute(query)
            updated_group = updated_group.scalar_one_or_none()
            if not updated_group:
                raise ObjectNotFoundException('The group does not exist.')

            return updated_group

    @classmethod
    async def delete(cls, group_id: int):
        async with session() as conn:
            query = select(Group).where(Group.id == group_id)
            deleted_group = await conn.execute(query)
            deleted_group = deleted_group.scalar_one_or_none()
            if not deleted_group:
                raise ObjectNotFoundException('The group does not exist.')
            try:
                stmt = delete(Group).where(Group.id == group_id)
                await conn.execute(stmt)
                await conn.commit()
            except Exception as e:
                print('DATABASE EXCEPTION:', e)
                raise GeneralDatabaseErrorException('For details, please refer to the log file.')
            return deleted_group

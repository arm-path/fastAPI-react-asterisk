from slugify import slugify
from sqlalchemy import insert, update, select, delete
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import selectinload

from app.database import session
from app.exceptions import (ObjectNotFoundException,
                            ErNOReferenceRowException,
                            DuplicationErrorException,
                            GeneralDatabaseErrorException,
                            GeneralIntegrityErrorException)
from app.groups.models import Group
from app.groups.schemas import CreateGroupSchema, UpdateGroupSchema, DetailGroupSchema
from app.users.models import User


class GroupService:
    @classmethod
    async def list(cls, group_id: int | None = None, search_string: str | None = None):
        async with (session() as conn):
            if group_id:
                query = (
                    select(Group)
                    .where(Group.id == group_id)
                    .options(selectinload(Group.users).load_only(User.id, User.username))
                )
            elif search_string:
                query = (
                    select(Group)
                    .where(Group.title.contains(search_string))
                    .options(selectinload(Group.users).load_only(User.id, User.username))
                )
            else:
                query = (
                    select(Group)
                    .where(Group.group_id == None)
                    .options(selectinload(Group.users).load_only(User.id, User.username))
                )

            initial_groups = await conn.execute(query)
            initial_groups = initial_groups.scalars().all()

            if search_string:
                list_groups = []
                for group in initial_groups:
                    parent_group = group
                    structure = None
                    while parent_group.group_id:
                        if structure is None:
                            structure = [{'id': parent_group.id, 'title': parent_group.title, }]

                        parent = await conn.execute(select(Group).where(Group.id == parent_group.group_id))
                        parent = parent.scalars().one_or_none()

                        full_structure = {
                            'id': parent.id,
                            'title': parent.title,
                            'groups': structure,
                            'users': parent.users
                        }

                        structure = full_structure
                        parent_group = parent
                    list_groups.append(structure)
                return list_groups
            else:
                async def build_structure(group):
                    sub_groups = await conn.execute(
                        select(Group)
                        .where(Group.group_id == group.id)
                        .options(selectinload(Group.users).load_only(User.id, User.username))
                    )
                    sub_groups = sub_groups.scalars().all()
                    return {
                        'id': group.id,
                        'title': group.title,
                        'users': group.users,
                        'groups': [await build_structure(sub_group) for sub_group in sub_groups]
                    }

                list_groups = [await build_structure(group) for group in initial_groups]

            return list_groups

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

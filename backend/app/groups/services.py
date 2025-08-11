from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.database import session
from app.devices.models import Device
from app.exceptions import ObjectNotFoundException
from app.groups.models import Group
from app.groups.schemas import CreateGroupSchema, UpdateGroupSchema, DetailGroupSchema
from app.services import BaseService
from app.users.models import User


class GroupService(BaseService):
    @classmethod
    async def list_group(cls, group_id: int | None = None, search_string: str | None = None):
        async with (session() as connection):
            if group_id:
                conditions = [Group.id == group_id]
            elif search_string:
                conditions = [Group.title.contains(search_string)]
            else:
                conditions = [Group.group_id == None]

            options = [
                selectinload(Group.users).load_only(User.id, User.username),
                selectinload(Group.devices).load_only(Device.id, Device.title)
            ]
            initial_groups = await cls.list(connection, Group, conditions, options)

            if search_string:
                list_groups = []
                for group in initial_groups:
                    parent_group = group
                    structure = None
                    while parent_group.group_id:
                        if structure is None:
                            structure = [{'id': parent_group.id, 'title': parent_group.title, }]

                        conditions = [Group.id == parent_group.group_id]
                        parent = await cls.detail(connection, Group, conditions)

                        full_structure = {
                            'id': parent.id,
                            'title': parent.title,
                            'logical_address': parent.logical_address,
                            'groups': structure,
                            'users': parent.users,
                            'devices': parent.devices
                        }

                        structure = full_structure
                        parent_group = parent
                    list_groups.append(structure)
                return list_groups
            else:
                async def build_structure(group):
                    sub_groups = await cls.list(connection, Group, [Group.group_id == group.id], options)
                    return {
                        'id': group.id,
                        'title': group.title,
                        'logical_address': group.logical_address,
                        'users': group.users,
                        'devices': group.devices,
                        'groups': [await build_structure(sub_group) for sub_group in sub_groups]
                    }

                list_groups = [await build_structure(group) for group in initial_groups]

            return list_groups

    @classmethod
    async def create_group(cls, data: CreateGroupSchema) -> DetailGroupSchema:
        async with session() as connection:
            errors = {
                1452: 'There is no parent group with the passed id.',
                1062: 'Duplicate entry.Keep the group and logical address unique.'
            }
            await cls.create(connection, Group, data.model_dump(), errors)
            created_group = await connection.execute(select(Group).order_by(Group.id.desc()).limit(1))
            return created_group.scalar_one_or_none()

    @classmethod
    async def update_group(cls, group_id: int, data: UpdateGroupSchema) -> DetailGroupSchema:
        async with session() as connection:
            values = {k: v for k, v in data.model_dump().items() if v is not None}
            conditions = [Group.id == group_id]
            errors = {
                1452: 'There is no parent group with the passed id.',
                1062: 'Duplicate entry.Keep the group and logical address unique.'
            }

            await cls.update(connection, Group, conditions, values, errors)
            updated_group = await cls.detail(connection, Group, conditions)

            if not updated_group:
                raise ObjectNotFoundException('The group does not exist.')

            return updated_group

    @classmethod
    async def delete_group(cls, group_id: int):
        async with session() as connection:
            conditions = [Group.id == group_id]
            deleted_group = await cls.detail(connection, Group, conditions)
            if not deleted_group:
                raise ObjectNotFoundException('The group does not exist.')

            await cls.delete(connection, Group, conditions)
            return deleted_group

    @classmethod
    async def get_structure_group(cls, connection: AsyncSession, group: Group):
        structure_group = {'id': group.id, 'title': group.title, 'parent': {}}
        subgroup = structure_group
        current_group_id = group.group_id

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

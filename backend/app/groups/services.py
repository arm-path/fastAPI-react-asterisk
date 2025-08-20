from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload, joinedload

from app.database import session
from app.devices.models import Device
from app.exceptions import ObjectNotFoundException
from app.groups.models import Group
from app.groups.schemas import CreateGroupSchema, UpdateGroupSchema, DetailGroupSchema
from app.services import BaseService
from app.users.models import User


class GroupService(BaseService):

    @classmethod
    async def list_group(cls, connection: AsyncSession):
        conditions = [Group.group_id == None]
        return await cls.list(connection, Group, conditions, result_unique=True)

    @classmethod
    async def detail_group(cls, connection: AsyncSession, group_id: int):
        conditions = [Group.id == group_id]
        options = [
            selectinload(Group.devices).load_only(Device.id, Device.title),
            selectinload(Group.groups),
            joinedload(Group.users).load_only(User.id, User.username, User.email, User.phone),
        ]
        groups = await cls.list(connection, Group, conditions, options, result_unique=True)
        return groups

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

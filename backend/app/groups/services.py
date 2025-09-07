from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload, joinedload

from app.database import session
from app.devices.models import Device
from app.exceptions import ObjectNotFoundException
from app.groups.models import Group
from app.groups.schemas import CreateGroupSchema, UpdateGroupSchema, BaseGroupSchema
from app.services import BaseService
from app.users.models import User


class GroupService(BaseService):
    errors = {
        1452: 'Parent group id does not  exist',
        1062: 'Group and logical address must be unique.'
    }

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
        groups = await cls.detail(connection, Group, conditions, options, result_unique=True)
        return groups

    @classmethod
    async def create_group(cls, connection: AsyncSession, data: CreateGroupSchema) -> BaseGroupSchema:
        await cls.create(connection, Group, data.model_dump(), cls.errors)
        result_query = await connection.execute(select(Group).order_by(Group.id.desc()).limit(1))
        created_group: BaseGroupSchema | None = result_query.scalar_one_or_none()
        if not created_group:
            raise ObjectNotFoundException('Group does not exist.')
        return created_group

    @classmethod
    async def update_group(cls, connection: AsyncSession, group_id: int, data: UpdateGroupSchema) -> BaseGroupSchema:
        values = {k: v for k, v in data.model_dump().items() if v is not None}
        conditions = [Group.id == group_id]

        await cls.update(connection, Group, conditions, values, cls.errors)
        updated_group: BaseGroupSchema | None = await cls.detail(connection, Group, conditions)

        if not updated_group:
            raise ObjectNotFoundException('Group does not exist.')

        return updated_group

    @classmethod
    async def delete_group(cls, connection: AsyncSession, group_id: int) -> BaseGroupSchema:
        conditions = [Group.id == group_id]
        deleted_group: BaseGroupSchema | None = await cls.detail(connection, Group, conditions)
        if not deleted_group:
            raise ObjectNotFoundException('Group does not exist.')

        await cls.delete(connection, Group, conditions)
        return deleted_group

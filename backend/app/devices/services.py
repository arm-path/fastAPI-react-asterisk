from sqlalchemy import select
from sqlalchemy.orm import defer, selectinload

from app.asterisk.services import AsteriskService
from app.database import session
from app.devices.models import Model, Device
from app.devices.schemas import (CreateUpdateModelSchema,
                                 CreateDeviceSchema,
                                 UpdateDeviceSchema,
                                 DeviceSchema,
                                 DeviceDetailSchema)
from app.exceptions import ObjectNotFoundException
from app.groups import Group
from app.groups.services import GroupService
from app.security import encrypt_password, decrypt_password
from app.services import BaseService
from app.settings import settings


class ModelService(BaseService):
    @classmethod
    async def create_model(cls, data: CreateUpdateModelSchema):
        values = data.model_dump()
        errors = {1062: 'Model with this name already exists.'}
        async with session() as connection:
            await cls.create(connection, Model, values, errors)
            created_model = await connection.execute(select(Model).order_by(Model.id.desc()).limit(1))
        return created_model.scalar_one_or_none()

    @classmethod
    async def update_model(cls, model_id: int, data: CreateUpdateModelSchema):
        values = data.model_dump()
        conditions = [Model.id == model_id]
        errors = {1062: 'Model with this name already exists.'}
        async with session() as connection:
            await cls.update(connection, Model, conditions, values, errors)
            updated_model = await cls.detail(connection, Model, conditions)
        return updated_model

    @classmethod
    async def delete_model(cls, model_id: int):
        async with session() as connection:
            await cls.delete(connection, Model, [Model.id == model_id])

    @classmethod
    async def list_models(cls, search: str | None):
        async with session() as connection:
            conditions = []
            if search:
                conditions = [Model.title.contains(f'%{search}%')]
            models = await cls.list(connection, Model, conditions)
        return models

    @classmethod
    async def detail_models(cls, model_id: int):
        async with session() as connection:
            model = await cls.detail(connection, Model, [Model.id == model_id])
        return model


class DeviceService(BaseService):
    @classmethod
    async def create_device(cls, data: CreateDeviceSchema) -> DeviceSchema:
        async with session() as connection:
            hash_password = encrypt_password(data.password, key=settings.device.key_password_enctrypt)
            values = data.model_dump()
            values['password'] = hash_password
            device_id = await cls.create(connection, Device, values, commit=False)
            sip_number = await AsteriskService.create_sip_number(device_id.id, device=True)
            await cls.update(connection, Device, [Device.id == device_id.id], {'sip': sip_number})
            await connection.commit()
            created_device = await cls.detail(
                connection, Device, [Device.id == device_id.id], [defer(Device.password)]
            )
        return created_device

    @classmethod
    async def update_device(cls, device_id: int, data: UpdateDeviceSchema) -> DeviceSchema:
        async with session() as connection:
            hash_password = encrypt_password(data.password, key=settings.device.key_password_enctrypt)
            values = data.model_dump()
            values['password'] = hash_password
            conditions = [Device.id == device_id]
            await cls.update(connection, Device, conditions, values)
            updated_device = await cls.detail(connection, Device, conditions, [defer(Device.password)])
            return updated_device

    @classmethod
    async def delete_device(cls, device_id: int) -> None:
        async with session() as connection:
            await cls.delete(connection, Device, [Device.id == device_id])
        await AsteriskService.delete_sip_number(device_id, device=True)

    @classmethod
    async def list_device(cls, search: str | None, group_id: int | None, model_id: int | None):
        async with session() as connection:
            conditions = []
            if search:
                conditions.append(Device.title.contains(f'%{search}%'))
            if group_id:
                conditions.append(Device.group_id == group_id)
            if model_id:
                conditions.append(Model.id == model_id)
            options = [
                selectinload(Device.group).defer(Group.group_id), selectinload(Device.model),
                defer(Device.password)
            ]
            return await cls.list(connection, Device, conditions, options, is_paginate=True)

    @classmethod
    async def detail_device(cls, device_id: int) -> DeviceDetailSchema:
        async with session() as connection:
            options = [selectinload(Device.group), selectinload(Device.model)]
            device = await cls.detail(connection, Device, [Device.id == device_id], options)
            if not device:
                raise ObjectNotFoundException('Device not found.')
            structure_group = await GroupService.get_structure_group(connection, device.group)

            device = {
                'id': device.id,
                'title': device.title,
                'group_id': device.group_id,
                'model_id': device.model_id,
                'model': {
                    'id': device.model.id,
                    'title': device.model.title
                },
                'sip': device.sip,
                'ip_address': device.ip_address,
                'ip_port': device.ip_port,
                'user': device.user,
                'password': decrypt_password(device.password, key=settings.device.key_password_enctrypt),
                'sn': device.sn,
                'group': structure_group
            }
            return device

from typing import List

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import defer, selectinload

from app.asterisk.models import Auths
from app.asterisk.services import AsteriskService
from app.devices.models import Model, Device
from app.devices.schemas import (CreateUpdateModelSchema,
                                 CreateDeviceSchema,
                                 UpdateDeviceSchema,
                                 DeviceSchema,
                                 DeviceDetailSchema,
                                 ModelSchema)
from app.exceptions import ObjectNotFoundException
from app.security import encrypt_password, decrypt_password
from app.services import BaseService
from app.settings import settings


class ModelService(BaseService):
    @classmethod
    async def create_model(cls, connection: AsyncSession, data: CreateUpdateModelSchema) -> ModelSchema | None:
        values = data.model_dump()
        errors = {1062: 'Model with this name already exists.'}
        await cls.create(connection, Model, values, errors)
        created_model = await connection.execute(select(Model).order_by(Model.id.desc()).limit(1))
        return created_model.scalar_one_or_none()

    @classmethod
    async def update_model(cls, connection: AsyncSession, model_id: int, data: CreateUpdateModelSchema) -> ModelSchema:
        values = data.model_dump()
        conditions = [Model.id == model_id]
        errors = {1062: 'Model with this name already exists.'}
        await cls.update(connection, Model, conditions, values, errors)
        return await cls.detail(connection, Model, conditions)

    @classmethod
    async def delete_model(cls, connection: AsyncSession, model_id: int) -> None:
        await cls.delete(connection, Model, [Model.id == model_id])

    @classmethod
    async def list_models(cls, connection: AsyncSession, search: str | None) -> List[ModelSchema]:
        conditions = []
        if search:
            conditions = [Model.title.contains(f'%{search}%')]
        models = await cls.list(connection, Model, conditions)
        return models

    @classmethod
    async def detail_models(cls, connection: AsyncSession, model_id: int) -> ModelSchema:
        return await cls.detail(connection, Model, [Model.id == model_id])


class DeviceService(BaseService):
    @classmethod
    async def create_device(cls, connection: AsyncSession, data: CreateDeviceSchema) -> DeviceSchema:
        hash_password = encrypt_password(data.password, key=settings.device.key_password_enctrypt)
        values = data.model_dump()
        values['password'] = hash_password
        device_id = await cls.create(connection, Device, values, commit=False)
        sip_number = await AsteriskService.create_sip_number(device_id[0], device=True)
        await cls.update(connection, Device, [Device.id == device_id[0]], {'sip': sip_number})
        await connection.commit()
        created_device = await cls.detail(
            connection, Device,
            [Device.id == device_id.id],
            [selectinload(Device.model), defer(Device.password)]
        )
        return created_device

    @classmethod
    async def update_device(cls, connection: AsyncSession, device_id: int, data: UpdateDeviceSchema) -> DeviceSchema:
        values = data.model_dump()
        if data.password:
            hash_password = encrypt_password(data.password, key=settings.device.key_password_enctrypt)
            values['password'] = hash_password
        conditions = [Device.id == device_id]
        options = [selectinload(Device.model), defer(Device.password)]
        await cls.update(connection, Device, conditions, values)
        updated_device = await cls.detail(connection, Device, conditions, options)
        return updated_device

    @classmethod
    async def delete_device(cls, connection: AsyncSession, device_id: int) -> None:
        await cls.delete(connection, Device, [Device.id == device_id])
        await AsteriskService.delete_sip_number(device_id, device=True)

    @classmethod
    async def list_device(cls,
                          connection: AsyncSession,
                          title: str | None,
                          model_id: int | None):
        conditions = []
        if title:
            conditions.append(Device.title.contains(f'%{title}%'))
        if model_id:
            conditions.append(Model.id == model_id)
        options = [selectinload(Device.model), defer(Device.password)]
        return await cls.list(connection, Device, conditions, options, is_paginate=True)

    @classmethod
    async def detail_device(cls, connection: AsyncSession, device_id: int) -> DeviceDetailSchema:
        options = [selectinload(Device.group), selectinload(Device.model)]
        device = await cls.detail(connection, Device, [Device.id == device_id], options)
        if not device:
            raise ObjectNotFoundException('Device not found.')

        sip = await cls.detail(connection, Auths, [Auths.id == device.sip])

        return DeviceDetailSchema(**{
            'id': device.id,
            'title': device.title,
            'group_id': device.group_id,
            'group': device.group.__dict__,
            'model_id': device.model_id,
            'model': device.model.__dict__,
            'sip_id': device.sip,
            'sip': {
                'id': sip.id,
                'username': sip.username,
                'password': sip.password
            },
            'ip_address': device.ip_address,
            'port': device.port,
            'user': device.user,
            'password': decrypt_password(device.password, key=settings.device.key_password_enctrypt),
            'sn': device.sn,

        })

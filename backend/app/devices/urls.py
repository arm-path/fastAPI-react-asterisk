from typing import List

from fastapi import APIRouter
from fastapi_pagination import Page

from app.devices.schemas import (CreateUpdateModelSchema,
                                 ModelSchema,
                                 CreateDeviceSchema,
                                 UpdateDeviceSchema,
                                 DeviceSchema,
                                 DeviceDetailListSchema,
                                 DeviceDetailSchema)
from app.devices.services import ModelService, DeviceService

router = APIRouter(
    prefix='/device',
    tags=['Devices']
)


@router.post('/model/create')
async def create_model(data: CreateUpdateModelSchema) -> ModelSchema:
    return await ModelService.create_model(data=data)


@router.put('/model/update/{model_id}/')
async def update_model(model_id: int, data: CreateUpdateModelSchema) -> ModelSchema:
    return await ModelService.update_model(model_id=model_id, data=data)


@router.delete('/model/delete/{model_id}/')
async def delete_model(model_id: int) -> None:
    return await ModelService.delete_model(model_id)


@router.get('/model/list')
async def list_model(search: str | None = None) -> List[ModelSchema]:
    return await ModelService.list_models(search=search)


@router.get('/model/detail/{model_id}')
async def detail_model(model_id: int) -> ModelSchema:
    return await ModelService.detail_models(model_id=model_id)


@router.post('/create')
async def create_device(data: CreateDeviceSchema) -> DeviceSchema:
    return await DeviceService.create_device(data=data)


@router.put('/update/{device_id}')
async def update_device(device_id: int, data: UpdateDeviceSchema) -> DeviceSchema:
    return await DeviceService.update_device(device_id, data)


@router.delete('/delete/{device_id}')
async def delete_device(device_id: int) -> None:
    return await DeviceService.delete_device(device_id)


@router.get('/list')
async def list_device(search: str | None = None,
                      group_id: int | None = None,
                      model_id: int | None = None) -> Page[DeviceDetailListSchema]:
    return await DeviceService.list_device(search, group_id, model_id)


@router.get('/detail/{device_id}')
async def detail_device(device_id: int) -> DeviceDetailSchema:
    return await DeviceService.detail_device(device_id)

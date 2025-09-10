from typing import List, Annotated

from fastapi import APIRouter, Depends
from fastapi_pagination import Page
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_connection_db
from app.devices.schemas import (CreateUpdateModelSchema,
                                 ModelSchema,
                                 CreateDeviceSchema,
                                 UpdateDeviceSchema,
                                 DeviceSchema,
                                 DeviceDetailSchema,
                                 DeviceListSchema)
from app.devices.services import ModelService, DeviceService

router = APIRouter(
    prefix='/device',
    tags=['Devices']
)


@router.post('/model/create')
async def create_model(data: CreateUpdateModelSchema,
                       session: Annotated[AsyncSession, Depends(get_connection_db)]
                       # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                       ) -> ModelSchema:
    return await ModelService.create_model(session, data)


@router.put('/model/update/{model_id}/')
async def update_model(model_id: int,
                       data: CreateUpdateModelSchema,
                       session: Annotated[AsyncSession, Depends(get_connection_db)],
                       # installer_user: Annotated[get_installer_user, Depends(get_installer_user)]
                       ) -> ModelSchema:
    return await ModelService.update_model(session, model_id, data)


@router.delete('/model/delete/{model_id}/')
async def delete_model(model_id: int,
                       session: Annotated[AsyncSession, Depends(get_connection_db)],
                       # installer_user: Annotated[get_installer_user, Depends(get_installer_user)]
                       ) -> None:
    return await ModelService.delete_model(session, model_id)


@router.get('/model/list')
async def list_model(
        session: Annotated[AsyncSession, Depends(get_connection_db)],
        # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
        title: str | None = None) -> List[ModelSchema]:
    return await ModelService.list_models(session, title)


@router.get('/model/detail/{model_id}')
async def detail_model(model_id: int,
                       session: Annotated[AsyncSession, Depends(get_connection_db)],
                       # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                       ) -> ModelSchema:
    return await ModelService.detail_models(session, model_id)


@router.post('/create')
async def create_device(data: CreateDeviceSchema,
                        session: Annotated[AsyncSession, Depends(get_connection_db)],
                        # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                        ) -> DeviceSchema:
    return await DeviceService.create_device(session, data)


@router.put('/update/{device_id}')
async def update_device(device_id: int,
                        data: UpdateDeviceSchema,
                        session: Annotated[AsyncSession, Depends(get_connection_db)],
                        # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                        ) -> DeviceSchema:
    return await DeviceService.update_device(session, device_id, data)


@router.delete('/delete/{device_id}')
async def delete_device(device_id: int,
                        session: Annotated[AsyncSession, Depends(get_connection_db)],
                        # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                        ) -> None:
    return await DeviceService.delete_device(session, device_id)


@router.get('/list')
async def list_device(
        session: Annotated[AsyncSession, Depends(get_connection_db)],
        # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
        title: str | None = None,
        model_id: int | None = None) -> Page[DeviceListSchema]:
    return await DeviceService.list_device(session, title, model_id)


@router.get('/detail/{device_id}')
async def detail_device(device_id: int,
                        session: Annotated[AsyncSession, Depends(get_connection_db)],
                        # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                        ) -> DeviceDetailSchema:
    return await DeviceService.detail_device(session, device_id)

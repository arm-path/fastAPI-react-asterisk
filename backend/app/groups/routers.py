from typing import Annotated, List

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_connection_db
from app.groups.schemas import CreateGroupSchema, UpdateGroupSchema, BaseGroupSchema, DetailGroupSchema
from app.groups.services import GroupService
from app.users.services import get_installer_user

router = APIRouter(
    prefix='/group',
    tags=['Groups', ]
)


@router.get('/list/')
async def list_group(
        # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
        connection: AsyncSession = Depends(get_connection_db)) -> List[BaseGroupSchema]:
    return await GroupService.list_group(connection)


@router.get('/detail/{group_id}')
async def detail_group(group_id: int,
                       # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                       connection: AsyncSession = Depends(get_connection_db)) -> DetailGroupSchema | None:
    return await GroupService.detail_group(connection, group_id)


@router.post('/create/')
async def create_group(data: CreateGroupSchema,
                       # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                       connection: AsyncSession = Depends(get_connection_db)) -> BaseGroupSchema:
    return await GroupService.create_group(connection, data)


@router.put('/update/{group_id}')
async def update_group(group_id: int,
                       data: UpdateGroupSchema,
                       # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                       connection: AsyncSession = Depends(get_connection_db)) -> BaseGroupSchema:
    return await GroupService.update_group(connection, group_id, data)


@router.delete('/delete/{group_id}')
async def delete_group(group_id: int,
                       # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                       connection: AsyncSession = Depends(get_connection_db)) -> BaseGroupSchema:
    return await GroupService.delete_group(connection, group_id)

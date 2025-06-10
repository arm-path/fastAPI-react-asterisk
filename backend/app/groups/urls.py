from typing import Annotated

from fastapi import APIRouter, Depends

from app.groups.schemas import CreateGroupSchema, UpdateGroupSchema, DetailGroupSchema
from app.groups.services import GroupService
from app.users.services import get_installer_user

router = APIRouter(
    prefix='/group',
    tags=['Groups', ]
)


@router.get('/list/')
async def list_group(installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                     search: str | None = None):
    return await GroupService.list(search_string=search)


@router.get('/detail/{group_id}')
async def detail_group(installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                       group_id: int):
    return await GroupService.list(group_id=group_id)


@router.post('/create/')
async def create_group(installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                       data: CreateGroupSchema) -> DetailGroupSchema:
    return await GroupService.create(data=data)


@router.put('/update/{group_id}/')
async def update_group(installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                       group_id: int, data: UpdateGroupSchema) -> DetailGroupSchema:
    return await GroupService.update(group_id=group_id, data=data)


@router.delete('/delete/{group_id}')
async def delete_group(installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                       group_id: int) -> DetailGroupSchema:
    return await GroupService.delete(group_id=group_id)

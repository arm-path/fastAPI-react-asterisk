from typing import Optional, Literal

from fastapi import APIRouter
from fastapi_pagination import Page

from app.users.schemas import (CreateUserSchema,
                               DetailUserSchema,
                               UpdateUserSchema,
                               RegistrationUserSchema,
                               RegistrationPasswordSchema,
                               SimpleUserSchema)
from app.users.services import UserService

router = APIRouter(
    prefix='/user',
    tags=['Users', ]
)


@router.get('/list/')
async def list_user(username: Optional[str] = None,
                    email: str | None = None,
                    phone: str | None = None,
                    is_active: bool | None = None,
                    group_id: int | None = None,
                    ordering: Literal['id', 'username'] | None = None
                    ) -> Page[SimpleUserSchema]:
    return await UserService.list(username, email, phone, is_active, group_id, ordering)


@router.get('/detail/{user_id}')
async def detail_user(user_id: int):
    return await UserService.detail(user_id, False)


@router.get('/myself-detail/')
async def myself_user():
    return await UserService.detail(4)


@router.post('/create/')
async def create_user(data: CreateUserSchema) -> DetailUserSchema:
    return await UserService.create(data=data)


@router.put('/update/{user_id}')
async def update_user(user_id: int, data: UpdateUserSchema) -> DetailUserSchema:
    return await UserService.update(user_id=user_id, data=data)


@router.delete('/delete/{user_id}')
async def delete_user(user_id: int) -> DetailUserSchema:
    return await UserService.delete(user_id=user_id)


@router.post('/registration/')
async def registration_user(data: RegistrationUserSchema):
    return await UserService.registration(data=data)


@router.post('/activation/user/{access_token}/')
async def activation_user(access_token: str, data: RegistrationPasswordSchema):
    return await UserService.activation_user(token=access_token, data=data)

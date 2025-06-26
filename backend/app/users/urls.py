from typing import Optional, Literal, Annotated

from fastapi import APIRouter, Depends
from fastapi.security import OAuth2PasswordRequestForm
from fastapi_pagination import Page

from app.users.schemas import (CreateUserSchema,
                               DetailUserSchema,
                               UpdateUserSchema,
                               RegistrationUserSchema,
                               RegistrationPasswordSchema,
                               SimpleUserSchema)
from app.users.services import UserService, get_installer_user, get_current_user

router = APIRouter(
    prefix='/user',
    tags=['Users', ]
)


@router.get('/list/')
async def list_user(installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                    username: Optional[str] = None,
                    email: str | None = None,
                    phone: str | None = None,
                    is_active: bool | None = None,
                    group_id: int | None = None,
                    ordering: Literal['id', 'username'] | None = None) -> Page[SimpleUserSchema]:
    return await UserService.list_user(username, email, phone, is_active, group_id, ordering)


@router.get('/detail/{user_id}')
async def detail_user(installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                      user_id: int):
    return await UserService.detail_user(user_id, False)


@router.get('/myself-detail/')
async def myself_user(current_user: Annotated[get_current_user, Depends(get_current_user)]):
    return current_user


@router.post('/create/')
async def create_user(#installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                      data: CreateUserSchema) -> DetailUserSchema:
    return await UserService.create_user(data=data)


@router.put('/update/{user_id}')
async def update_user(#installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                      user_id: int,
                      data: UpdateUserSchema) -> DetailUserSchema:
    return await UserService.update_user(user_id=user_id, data=data)


@router.delete('/delete/{user_id}')
async def delete_user(#installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                      user_id: int) -> DetailUserSchema:
    return await UserService.delete_user(user_id=user_id)


@router.post('/registration/')
async def registration_user(data: RegistrationUserSchema):
    return await UserService.registration(data=data)


@router.post('/authentication/')
async def authentication_user(data: Annotated[OAuth2PasswordRequestForm, Depends()]):
    return await UserService.authentication(data=data)


@router.post('/activation/user/{access_token}/')
async def activation_user(access_token: str, data: RegistrationPasswordSchema):
    return await UserService.activation_user(token=access_token, data=data)

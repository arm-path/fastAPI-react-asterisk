from typing import Optional, Annotated

from fastapi import APIRouter, Depends, status
from fastapi.security import OAuth2PasswordRequestForm
from fastapi_pagination import Page
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_connection_db
from app.users.schemas import (CreateUserSchema,
                               DetailUserSchema,
                               UpdateUserSchema,
                               RegistrationUserSchema,
                               RegistrationPasswordSchema,
                               ListUserSchema)
from app.users.services import UserService, get_current_user

router = APIRouter(
    prefix='/user',
    tags=['Users', ]
)


@router.get('/list/')
async def list_user(
        # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
        connection: Annotated[AsyncSession, Depends(get_connection_db)],
        username: Optional[str] = None,
        email: str | None = None,
        phone: str | None = None,
        is_active: bool | None = None) -> Page[ListUserSchema]:
    return await UserService.list_user(connection, username, email, phone, is_active)


@router.get('/detail/{user_id}')
async def detail_user(user_id: int,
                      # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                      connection: Annotated[AsyncSession, Depends(get_connection_db)],
                      ) -> DetailUserSchema:
    return await UserService.detail_user(connection, user_id, False)


@router.get('/profile/')
async def profile_user(current_user: Annotated[get_current_user, Depends(get_current_user)]) -> DetailUserSchema:
    return current_user


@router.post('/create/')
async def create_user(data: CreateUserSchema,
                      # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                      connection: Annotated[AsyncSession, Depends(get_connection_db)]
                      ) -> DetailUserSchema:
    return await UserService.create_user(connection, data)


@router.put('/update/{user_id}')
async def update_user(user_id: int,
                      data: UpdateUserSchema,
                      # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                      connection: Annotated[AsyncSession, Depends(get_connection_db)]
                      ) -> DetailUserSchema:
    return await UserService.update_user(connection, user_id, data)


@router.delete('/delete/{user_id}', status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(user_id: int,
                      # installer_user: Annotated[get_installer_user, Depends(get_installer_user)],
                      connection: Annotated[AsyncSession, Depends(get_connection_db)]
                      ) -> None:
    return await UserService.delete_user(connection, user_id)


@router.post('/registration/')
async def registration_user(data: RegistrationUserSchema):
    return await UserService.registration(data=data)


@router.post('/authentication/')
async def authentication_user(data: Annotated[OAuth2PasswordRequestForm, Depends()]):
    return await UserService.authentication(data=data)


@router.post('/activation/user/{access_token}/')
async def activation_user(access_token: str, data: RegistrationPasswordSchema):
    return await UserService.activation_user(token=access_token, data=data)

from fastapi import APIRouter

from app.users.schemas import CreateUserSchema, DetailUserSchema, UpdateUserSchema
from app.users.services import UserService

router = APIRouter(
    prefix='/user',
    tags=['Users', ]
)


@router.post('/create/')
async def create_user(data: CreateUserSchema) -> DetailUserSchema:
    return await UserService.create(data=data)


@router.put('/update/{user_id}')
async def update_user(user_id: int, data: UpdateUserSchema) -> DetailUserSchema:
    return await UserService.update(user_id=user_id, data=data)


@router.delete('/delete/{user_id}')
async def delete_user(user_id: int) -> DetailUserSchema:
    return await UserService.delete(user_id=user_id)

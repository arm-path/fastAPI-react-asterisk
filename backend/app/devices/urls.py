from fastapi import APIRouter

from app.devices.schemas import CreateModelSchema
from app.devices.services import ModelService

router = APIRouter(
    prefix='/device',
    tags=['Devices']
)


@router.post('/model/create')
async def create_model(data: CreateModelSchema):
    return await ModelService.create_model(data=data)

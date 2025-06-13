from select import select

from app.database import session
from app.devices.models import Model
from app.devices.schemas import CreateModelSchema
from app.services import BaseService


class ModelService(BaseService):
    @classmethod
    async def create_model(cls, data: CreateModelSchema):
        values = data.model_dump()
        errors = {1062: 'Model with this name already exists.'}
        async with session() as connection:
            await cls.create(connection, Model, values, errors)
        created_model = await connection.execute(select(Model).order_by(Model.id.desc()).limit(1))
        return created_model.scalar_one_or_none()


class DeviceService:
    @classmethod
    async def create(cls):
        pass

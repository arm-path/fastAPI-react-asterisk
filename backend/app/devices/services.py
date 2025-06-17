from sqlalchemy import select

from app.database import session
from app.devices.models import Model
from app.devices.schemas import CreateUpdateModelSchema
from app.services import BaseService


class ModelService(BaseService):
    @classmethod
    async def create_model(cls, data: CreateUpdateModelSchema):
        values = data.model_dump()
        errors = {1062: 'Model with this name already exists.'}
        async with session() as connection:
            await cls.create(connection, Model, values, errors)
            created_model = await connection.execute(select(Model).order_by(Model.id.desc()).limit(1))
        return created_model.scalar_one_or_none()

    @classmethod
    async def update_model(cls, model_id: int, data: CreateUpdateModelSchema):
        values = data.model_dump()
        conditions = [Model.id == model_id]
        errors = {1062: 'Model with this name already exists.'}
        async with session() as connection:
            await cls.update(connection, Model, conditions, values, errors)
            updated_model = await cls.detail(connection, Model, conditions)
        return updated_model

    @classmethod
    async def delete_model(cls, model_id: int):
        async with session() as connection:
            await cls.delete(connection, Model, [Model.id == model_id])

    @classmethod
    async def list_models(cls, search: str | None):
        async with session() as connection:
            conditions = []
            if search:
                conditions = [Model.title.contains(f'%{search}%')]
            models = await cls.list(connection, Model, conditions)
        return models

    @classmethod
    async def detail_models(cls, model_id: int):
        async with session() as connection:
            model = await cls.detail(connection, Model, [Model.id == model_id])
        return model


class DeviceService:
    @classmethod
    async def create(cls):
        pass

from typing import List

from pydantic import BaseModel

from app.devices.schemas import BaseDeviceSchema
from app.users.schemas import BaseDetailSchema


class BaseGroupSchema(BaseModel):
    id: int
    title: str
    logical_address: int
    group_id: int | None


class DetailGroupSchema(BaseGroupSchema):
    devices: List[BaseDeviceSchema]
    users: List[BaseDetailSchema]
    groups: List[BaseGroupSchema]


class CreateGroupSchema(BaseModel):
    title: str
    logical_address: int
    group_id: int | None = None


class UpdateGroupSchema(BaseModel):
    title: str | None = None
    logical_address: int | None = None

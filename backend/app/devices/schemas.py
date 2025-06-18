from pydantic import BaseModel


class CreateUpdateModelSchema(BaseModel):
    title: str


class ModelSchema(BaseModel):
    id: int
    title: str


class DeviceSchema(BaseModel):
    id: int
    title: str
    group_id: int
    model_id: int
    ip_address: str
    user: str


class CreateDeviceSchema(BaseModel):
    title: str
    group_id: int
    model_id: int
    ip_address: str
    user: str
    password: str


class UpdateDeviceSchema(BaseModel):
    title: str | None = None
    group_id: int | None = None
    model_id: int | None = None
    ip_address: str | None = None
    user: str | None = None
    password: str | None = None

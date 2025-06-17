from pydantic import BaseModel


class CreateUpdateModelSchema(BaseModel):
    title: str


class ModelSchema(BaseModel):
    id: int
    title: str


class CreateDeviceSchema(BaseModel):
    title: str
    group_id: int
    model_id: int
    ip_address: str
    user: str
    password: str

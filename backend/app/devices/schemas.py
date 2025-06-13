from pydantic import BaseModel


class CreateModelSchema(BaseModel):
    title: str


class CreateDeviceSchema(BaseModel):
    title: str
    group_id: int
    model_id: int
    ip_address: str
    user: str
    password: str

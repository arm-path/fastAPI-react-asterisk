from typing import Optional

from pydantic import BaseModel, IPvAnyAddress

from app.asterisk.schemas import SipSchema


class BaseDeviceSchema(BaseModel):
    id: int
    title: str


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
    model: ModelSchema
    sip: str
    ip_address: str | None
    port: str | None


class GroupDeviceSchema(BaseModel):
    id: int
    title: str
    logical_address: int


class ModelDeviceSchema(BaseModel):
    id: int
    title: str


class DeviceListSchema(DeviceSchema):
    model: ModelDeviceSchema
    user: str | None
    sn: str | None


class DeviceDetailSchema(DeviceListSchema):
    password: Optional[str] = None
    group: GroupDeviceSchema | None
    sip_id: str | None
    sip: SipSchema


class CreateDeviceSchema(BaseModel):
    title: str
    group_id: int
    model_id: int
    ip_address: Optional[IPvAnyAddress] = None
    port: Optional[int] = None
    user: Optional[str] = None
    password: Optional[str] = None
    sn: Optional[str] = None


class UpdateDeviceSchema(CreateDeviceSchema):
    title: Optional[str] = None
    group_id: Optional[int] = None
    model_id: Optional[int] = None

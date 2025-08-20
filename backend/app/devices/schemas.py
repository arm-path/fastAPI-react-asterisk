from typing import Optional

from pydantic import BaseModel, IPvAnyAddress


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
    sip: str
    ip_address: Optional[IPvAnyAddress] = None
    ip_port: Optional[str] = None


class GroupDeviceSchema(BaseModel):
    id: int
    title: str
    logical_address: int


class ModelDeviceSchema(BaseModel):
    id: int
    title: str


class DeviceDetailListSchema(DeviceSchema):
    group: GroupDeviceSchema
    model: ModelDeviceSchema


class DeviceDetailSchema(DeviceSchema):
    user: Optional[str] = None
    password: Optional[str] = None
    sn: Optional[str] = None
    model: ModelDeviceSchema
    group: dict


class CreateDeviceSchema(BaseModel):
    title: str
    group_id: int
    model_id: int
    ip_address: Optional[IPvAnyAddress] = None
    ip_port: Optional[int] = None
    user: Optional[str] = None
    password: Optional[str] = None
    sn: Optional[str] = None


class UpdateDeviceSchema(BaseModel):
    title: Optional[str] = None
    group_id: Optional[int] = None
    model_id: Optional[int] = None
    ip_address: Optional[IPvAnyAddress] = None
    ip_port: Optional[int] = None
    user: Optional[str] = None
    password: Optional[str] = None
    sn: Optional[str] = None

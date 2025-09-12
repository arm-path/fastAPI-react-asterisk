from typing import List, Optional, Literal

from pydantic import BaseModel, EmailStr, ConfigDict


class SipSchema(BaseModel):
    id: str
    username: str
    password: str


class AorsSipSchema(BaseModel):
    id: str
    max_contacts: int

    model_config = ConfigDict(from_attributes=True)


class DeviceSchema(BaseModel):
    id: int
    title: str

    model_config = ConfigDict(from_attributes=True)


class UserSchema(BaseModel):
    id: int
    username: str
    email: EmailStr | None
    phone: str | None

    model_config = ConfigDict(from_attributes=True)


class EndpointsSipSchema(BaseModel):
    id: str
    transport: str
    context: str
    aors: str
    aor_obj: AorsSipSchema
    auth: str
    device: Optional[DeviceSchema] = None
    user: Optional[UserSchema] = None

    model_config = ConfigDict(from_attributes=True)


class AuthSipSchema(BaseModel):
    id: str
    username: str
    password: str
    auth_type: str
    endpoints: List[EndpointsSipSchema]

    model_config = ConfigDict(from_attributes=True)


class SipUpdate(BaseModel):
    password: str
    auth_type: Optional[Literal['userpass', 'md5', 'google_oauth']]
    context: Optional[str]  # TODO: Возможность работы с контекстами, для ограничения вызовов.

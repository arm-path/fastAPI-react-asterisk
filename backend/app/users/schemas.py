from typing import Self, List

from pydantic import BaseModel, field_validator, model_validator, EmailStr, ConfigDict

from app.asterisk.schemas import SipSchema
from app.validators import email_validator, phone_validator, password_validator


class BaseUserSchema(BaseModel):
    id: int
    username: str | None


class BaseDetailSchema(BaseUserSchema):
    email: EmailStr | None
    phone: str | None


class ListUserSchema(BaseDetailSchema):
    is_active: bool
    is_installer: bool


class GroupSchema(BaseModel):
    id: int
    title: str
    logical_address: int
    group_id: int | None


class DetailUserSchema(ListUserSchema):
    sip: SipSchema | None
    groups: List[GroupSchema]


class CreateUserSchema(BaseModel):
    username: str
    group_id: int
    email: str | None = None
    phone: str | None = None
    description: str | None = None

    @field_validator('email')
    @classmethod
    def validate_email(cls, value):
        if value is None:
            return value
        if email_validator(value):
            return value
        else:
            raise ValueError('Incorrect email address.')

    @field_validator('phone')
    @classmethod
    def validate_phone(cls, value):
        if value is None:
            return value
        if phone_validator(value):
            return value
        else:
            raise ValueError('Incorrect phone number.')

    @model_validator(mode='after')
    def check_registration_data(self) -> Self:
        if self.phone is None and self.email is None:
            raise ValueError('To register a user, use email or phone. Specify one of the values.')
        return self


class UpdateUserSchema(CreateUserSchema):
    username: str | None = None
    group_id: int | None = None
    description: str | None = None
    is_installer: bool | None = None

    @model_validator(mode='after')
    def check_registration_data(self) -> Self:
        return self


class RegistrationUserSchema(BaseModel):
    email: str

    @model_validator(mode='after')
    def check_registration_data(self) -> Self:
        if email_validator(self.email) or phone_validator(self.email):
            return self
        raise ValueError('To register, please provide a valid email or valid phone number.')


class RegistrationPasswordSchema(BaseModel):
    password1: str
    password2: str

    @field_validator('password1')
    @classmethod
    def validate_password(cls, value):
        if password_validator(value):
            return value
        raise ValueError(
            'Password complexity, presence of characters in both registers, '
            'numbers, special characters and a minimum length of 8 characters.'
        )

    @model_validator(mode='after')
    def check_password(self) -> Self:
        if self.password1 == self.password2:
            return self
        raise ValueError('The passwords do not match.')


class SimpleGroupSchema(BaseModel):
    id: int
    title: str


class SimpleUserSchema(BaseModel):
    id: int
    username: str
    email: str | None
    phone: str | None
    is_active: bool
    group: SimpleGroupSchema


class TokenSchema(BaseModel):
    access_token: str
    token_type: str

from typing import Self

from pydantic import BaseModel, field_validator, model_validator

from app.validators import email_validator, phone_validator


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

    @model_validator(mode='after')
    def check_registration_data(self) -> Self:
        return self


class DetailUserSchema(BaseModel):
    id: int
    username: str
    email: str | None = None
    phone: str | None = None
    description: str | None = None
    group_id: int
    sip: str | None = None
    is_active: bool

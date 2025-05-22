from pydantic import BaseModel


class DetailGroupSchema(BaseModel):
    id: int
    title: str
    slug: str
    logical_address: int
    group_id: int | None = None


class CreateGroupSchema(BaseModel):
    title: str
    logical_address: int
    group_id: int | None = None


class UpdateGroupSchema(BaseModel):
    title: str | None = None
    logical_address: int | None = None

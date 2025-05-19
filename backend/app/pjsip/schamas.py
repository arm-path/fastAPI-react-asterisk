from pydantic import BaseModel


class AorsBaseSchema(BaseModel):
    id: str
    max_contacts: int

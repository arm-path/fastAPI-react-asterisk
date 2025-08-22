from pydantic import BaseModel


class SipSchema(BaseModel):
    id: str
    username: str
    password: str
from fastapi import FastAPI

from app.asterisk.urls import router as router_asterisk
from app.groups.urls import router as router_group
from app.users.urls import router as router_user

app = FastAPI()

app.include_router(router_group)
app.include_router(router_user)
app.include_router(router_asterisk)

from fastapi import FastAPI
from fastapi_pagination import add_pagination

from app.asterisk.urls import router as router_asterisk
from app.groups.urls import router as router_group
from app.users.urls import router as router_user

app = FastAPI()
add_pagination(app)

app.include_router(router_group)
app.include_router(router_user)
app.include_router(router_asterisk)

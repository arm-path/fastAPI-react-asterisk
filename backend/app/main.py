from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi_pagination import add_pagination

from app.devices.routers import router as router_devices
from app.groups.routers import router as router_group
from app.users.routers import router as router_user
from app.asterisk.routers import router as router_asterisk

app = FastAPI()
add_pagination(app)

origins = [
    "http://localhost:3001",
    "http://localhost:8000",
    "http://localhost:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

app.include_router(router_group)
app.include_router(router_user)
app.include_router(router_devices)
app.include_router(router_asterisk)

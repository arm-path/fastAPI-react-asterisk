from fastapi import FastAPI

from app.pjsip.urls import router as router_pjsip

app = FastAPI()

app.include_router(router_pjsip)

from typing import Annotated

from fastapi import APIRouter, Depends
from fastapi_pagination import Page, Params
from sqlalchemy.ext.asyncio import AsyncSession

from app.asterisk.schemas import AuthSipSchema, SipUpdate
from app.asterisk.services import AsteriskService
from app.database import get_connection_db

router = APIRouter(
    prefix='/asterisk/sip',
    tags=['SIP']
)


@router.get('/list')
async def sip_list(
        session: Annotated[AsyncSession, Depends(get_connection_db)],
        params: Params = Depends(), ) -> Page[any]:
    return await AsteriskService.list(session, params)


@router.get('/detail/{endpoint_id}')
async def sip_detail(
        endpoint_id: int,
        session: Annotated[AsyncSession, Depends(get_connection_db)]) -> AuthSipSchema | None:
    return await AsteriskService.detail(session, endpoint_id)


@router.put('/update/{endpoint_id}')
async def sip_update(endpoint_id: int,
                     data: SipUpdate,
                     session: Annotated[AsyncSession, Depends(get_connection_db)]) -> AuthSipSchema | None:
    return await AsteriskService.update(session, endpoint_id, data)

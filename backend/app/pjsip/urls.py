from typing import List

from fastapi import APIRouter

from app.pjsip.schamas import AorsBaseSchema
from app.pjsip.services import PjSipService

router = APIRouter(
    prefix='/pjsip',
    tags=['sip']
)


@router.get('/aors/list/')
async def get_aors() -> List[AorsBaseSchema]:
    return await PjSipService.get_aors()


@router.post('/aors/create')
async def create_aors(data: AorsBaseSchema):
    return await PjSipService.create_aors(id=data.id, max_contacts=data.max_contacts)


@router.get('/endpoints/list/')
async def get_endpoints():
    return await PjSipService.get_endpoints()

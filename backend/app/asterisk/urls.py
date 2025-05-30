from fastapi import APIRouter

from app.asterisk.services import AsteriskService

router = APIRouter(prefix='/asterisk', tags=['Temporary url'])


@router.post('/create-sip/{user_id}/')
async def create_sip(user_id: int):
    return await AsteriskService.create_sip_number(user_id)


@router.post('/delete-sip/{user_id}')
async def delete_sip(user_id: int):
    return await AsteriskService.delete_sip_number(user_id)


@router.get('/auths/')
async def auths_list():
    return await AsteriskService.auths_list()


@router.get('/aors/')
async def aors_list():
    return await AsteriskService.aors_list()


@router.get('/endpoints/')
async def aors_list():
    return await AsteriskService.endpoints_list()


@router.post('/clear-data/')
async def clear_data():
    return await AsteriskService.clear_data()

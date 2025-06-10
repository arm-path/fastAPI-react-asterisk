from fastapi import APIRouter


router = APIRouter(
    prefix='/device',
    tags=['Devices']
)


@router.post('/create')
async def create_device():
    pass
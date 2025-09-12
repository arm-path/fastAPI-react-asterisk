from typing import List

from fastapi_pagination import Page, Params
from fastapi_pagination.ext.sqlalchemy import paginate
from sqlalchemy import insert, select, delete, join, outerjoin, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.asterisk.models import Auths, Aors, Endpoints
from app.asterisk.schemas import AuthSipSchema, AorsSipSchema, UserSchema, DeviceSchema, SipUpdate
from app.database import session
from app.devices.models import Device
from app.exceptions import GeneralDatabaseErrorException, GeneralIntegrityErrorException, ObjectNotFoundException
from app.users.models import User
from app.utils import generate_password


class AsteriskService:

    @classmethod
    async def list(cls, connection: AsyncSession, params: Params):
        query = cls.get_query()
        pagination = await paginate(connection, query)
        items = cls.get_sip_structure(pagination.items)
        return Page.create(items, total=pagination.total, params=params)

    @classmethod
    async def detail(cls, connection: AsyncSession, endpoint_id: str) -> AuthSipSchema | None:
        query = cls.get_query(endpoint_id)
        sip = await connection.execute(query)
        sip = sip.all()
        return cls.get_sip_structure(sip)[0] if len(cls.get_sip_structure(sip)) > 0 else None

    @classmethod
    async def update(cls, connection: AsyncSession, endpoint_id: str, data: SipUpdate):
        query = (
            select(Endpoints).where(Endpoints.id == endpoint_id)
        )
        result = await connection.execute(query)
        endpoint = result.scalar_one_or_none()
        if not endpoint:
            raise ObjectNotFoundException('Endpoints not found')
        if not endpoint.auth:
            raise ObjectNotFoundException('Auth not found')

        values = {k: v for k, v in data.model_dump().items() if v is not None}
        if data.context:
            stmt = update(Endpoints).where(Endpoints.id == endpoint_id).values(context=data.context)
            await connection.execute(stmt)
            del values['context']

        stmt = update(Auths).where(Auths.id == Endpoints.auth).values(**values)
        await connection.execute(stmt)
        await connection.commit()
        return await cls.detail(connection, endpoint_id)

    @classmethod
    def get_query(cls, endpoint_id: int | None = None):
        j = (
            join(Auths, Endpoints, Auths.id == Endpoints.auth)
            .join(Aors, Endpoints.aors == Aors.id)
        )

        j = outerjoin(j, Device, Endpoints.id == Device.sip)
        j = outerjoin(j, User, Endpoints.id == User.sip)

        if endpoint_id:
            return (
                select(Auths, Endpoints, Aors, Device, User)
                .select_from(j).where(Endpoints.id == endpoint_id)
            )

        return (
            select(Auths, Endpoints, Aors, Device, User)
            .select_from(j)
        )

    @classmethod
    def get_sip_structure(cls, sip) -> List[AuthSipSchema]:
        auths_dict = {}
        for auth, endpoint, aor, device, user in sip:
            if auth not in auths_dict:
                auths_dict[auth] = {'auth': auth, 'endpoints': []}

            endpoint.aor_obj = AorsSipSchema.from_orm(aor)

            if device is not None:
                endpoint.device = DeviceSchema.from_orm(device)
            if user is not None:
                endpoint.user = UserSchema.from_orm(user)

            auths_dict[auth]['endpoints'].append(endpoint)

        auths_with_endpoints = []
        for data in auths_dict.values():
            data['auth'].endpoints = data['endpoints']
            auths_with_endpoints.append(data['auth'])
        items = [AuthSipSchema.from_orm(auth) for auth in auths_with_endpoints]
        return items

    @classmethod
    async def aors_list(cls):
        async with session() as conn:
            aors = await conn.execute(select(Aors))
            return aors.scalars().all()

    @classmethod
    async def endpoints_list(cls):
        async with session() as conn:
            endpoints = await conn.execute(select(Endpoints))
            return endpoints.scalars().all()

    @classmethod
    async def create_sip_number(cls, user_id: int, device: bool = False):
        sip_number = user_id + 100
        if device:
            sip_number = str(sip_number) + 'D'
        try:
            async with session() as conn:
                await conn.execute(
                    insert(Aors).values(id=sip_number, max_contacts=1)
                )
                password = generate_password(8)
                await conn.execute(
                    insert(Auths).values(id=sip_number, auth_type='userpass', username=sip_number, password=password)
                )
                await conn.execute(
                    insert(Endpoints).values(id=sip_number,
                                             transport='transport-udp',
                                             aors=sip_number,
                                             auth=sip_number,
                                             context='testing',
                                             disallow='all',
                                             allow='g722',
                                             direct_media='no')
                )
                await conn.commit()
                return sip_number
        except IntegrityError as e:
            if e.orig.args[0] == 1062:
                await cls.delete_sip_number(user_id)
                return await cls.create_sip_number(user_id)
            else:
                raise GeneralIntegrityErrorException(e.orig.args)
        except Exception as e:
            print('DATABASE EXCEPTION:', e)
            raise GeneralDatabaseErrorException('For details, please refer to the log file.')

    @classmethod
    async def delete_sip_number(cls, user_id: int, device: bool = False):
        sip_number = user_id + 100
        if device:
            sip_number = str(sip_number) + 'D'
        async with session() as conn:
            await conn.execute(delete(Aors).where(Aors.id == sip_number))
            await conn.execute(delete(Auths).where(Auths.id == sip_number))
            await conn.execute(delete(Endpoints).where(Endpoints.id == sip_number))
            await conn.commit()

    @classmethod
    async def clear_data(cls):
        async with session() as conn:
            await conn.execute(delete(Auths))
            await conn.execute(delete(Aors))
            await conn.execute(delete(Endpoints))
            await conn.commit()

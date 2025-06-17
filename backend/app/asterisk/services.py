from sqlalchemy import insert, select, delete
from sqlalchemy.exc import IntegrityError

from app.asterisk.models import Auths, Aors, Endpoints
from app.database import session
from app.exceptions import GeneralDatabaseErrorException, GeneralIntegrityErrorException
from app.utils import generate_password


class AsteriskService:

    @classmethod
    async def auths_list(cls):
        async with session() as conn:
            auths = await conn.execute(select(Auths))
            return auths.scalars().all()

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

from typing import List

from sqlalchemy import select, insert
from sqlalchemy.exc import IntegrityError

from app.asterisk.models import Endpoints, Aors
from app.database import session
from app.exceptions import DuplicationErrorException, ValueErrorException
from app.pjsip.schamas import AorsBaseSchema


class PjSipService:

    @classmethod
    async def get_aors(cls) -> List[AorsBaseSchema]:
        async with session() as conn:
            query = select(Aors)
            results = await conn.execute(query)
            return results.scalars().all()

    @classmethod
    async def create_aors(cls, id: str, max_contacts: int):
        async with session() as conn:
            try:
                int(id)
                stmt = insert(Aors).values(id=id, max_contacts=max_contacts)
                result = await conn.execute(stmt)
                await conn.commit()
            except ValueError as err:
                raise ValueErrorException('Id must consist of numbers only.')
            except IntegrityError as err:
                raise DuplicationErrorException('Duplicate id error.')

    @classmethod
    async def get_endpoints(cls):
        async with session() as conn:
            query = select(Endpoints)
            results = await conn.execute(query)
            return results.scalars().all()

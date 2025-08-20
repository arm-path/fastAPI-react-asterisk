from typing import AsyncGenerator

from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession, AsyncEngine
from sqlalchemy.orm import DeclarativeBase

from app.settings import settings

engine: AsyncEngine = create_async_engine(settings.database.url, echo=False)

session: async_sessionmaker[AsyncSession] = async_sessionmaker(engine, expire_on_commit=False, autoflush=False)


async def get_connection_db() -> AsyncGenerator[AsyncSession, None]:
    async with session() as connection:
        yield connection


class Base(DeclarativeBase):
    pass

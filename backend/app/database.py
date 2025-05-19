from app.settings import settings
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker

engine = create_async_engine(settings.get_database_url_async, echo=True)

session = async_sessionmaker(engine, expire_on_commit=False, autoflush=False)

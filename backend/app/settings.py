from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class BaseSettingsConfig(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8', extra='ignore')


class DatabaseSettings(BaseSettingsConfig):
    HOST: str
    PORT: int
    USER: str
    PASSWORD: str
    DB: str

    @property
    def url(self):
        return f'mysql+aiomysql://{self.USER}:{self.PASSWORD}@{self.HOST}:{self.PORT}/{self.DB}'

    @property
    def url_sync(self):
        return f'mysql+pymysql://{self.USER}:{self.PASSWORD}@{self.HOST}:{self.PORT}/{self.DB}'

    model_config = SettingsConfigDict(env_prefix='MYSQL_')


class Settings(BaseSettings):
    database: DatabaseSettings = Field(default_factory=DatabaseSettings)


settings = Settings()

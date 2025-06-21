from typing import Literal

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class BaseSettingsConfig(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8', extra='ignore', case_sensitive=False)


class AppSettings(BaseSettingsConfig):
    ip_address: str
    port: int
    domain_name: str
    protokol: Literal['http', 'https']
    documentation: str

    @property
    def url(self):
        return f'{self.protokol}://{self.domain_name}:{self.port}/'

    def url_documentation(self):
        return f'{self.url}{self.docs}'

    model_config = SettingsConfigDict(env_prefix='APP_')


class DatabaseSettings(BaseSettingsConfig):
    host: str
    port: int
    user: str
    password: str
    db: str

    @property
    def url(self):
        return f'mysql+aiomysql://{self.user}:{self.password}@{self.host}:{self.port}/{self.db}'

    @property
    def url_sync(self):
        return f'mysql+pymysql://{self.user}:{self.password}@{self.host}:{self.port}/{self.db}'

    model_config = SettingsConfigDict(env_prefix='MYSQL_')


class UserAuthenticationSettings(BaseSettingsConfig):
    key: str
    algorithm: str
    token_expire_minutes: int

    model_config = SettingsConfigDict(env_prefix='USER_AUTHENTICATION_')


class UserRegistrationSettings(BaseSettingsConfig):
    key: str
    algorithm: str
    token_expire_minutes: int
    confirmation_url: str

    model_config = SettingsConfigDict(env_prefix='USER_REGISTRATION_')


class UserSettings(BaseSettingsConfig):
    authentication: UserAuthenticationSettings = Field(default_factory=UserAuthenticationSettings)
    registration: UserRegistrationSettings = Field(default_factory=UserRegistrationSettings)


class MailSettings(BaseSettingsConfig):
    host: str
    port: int
    username: str
    password: str

    model_config = SettingsConfigDict(env_prefix='EMAIL_')


class DeviceSettings(BaseSettingsConfig):
    key_password_enctrypt: bytes

    model_config = SettingsConfigDict(env_prefix='DEVICE_')


class Settings(BaseSettings):
    app: AppSettings = Field(default_factory=AppSettings)
    database: DatabaseSettings = Field(default_factory=DatabaseSettings)
    user: UserSettings = Field(default_factory=UserSettings)
    email: MailSettings = Field(default_factory=MailSettings)
    device: DeviceSettings = Field(default_factory=DeviceSettings)


settings = Settings()

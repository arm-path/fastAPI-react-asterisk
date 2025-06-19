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


class UserSettings(BaseSettingsConfig):
    REGISTRATION_KEY: str
    REGISTRATION_ALGORITHM: str
    REGISTRATION_TOKEN_EXPIRE_MINUTES: int
    REGISTRATION_CONFIRMATION_URL: str
    AUTHENTICATION_KEY: str
    AUTHENTICATION_ALGORITHM: str
    AUTHENTICATION_TOKEN_EXPIRE_MINUTES: int

    model_config = SettingsConfigDict(env_prefix='USER_')


class MailSettings(BaseSettingsConfig):
    HOST: str
    PORT: int
    USERNAME: str
    PASSWORD: str

    model_config = SettingsConfigDict(env_prefix='EMAIL_')


class DeviceSettings(BaseSettingsConfig):
    KEY_PASSWORD_ENCTRYPT: bytes

    model_config = SettingsConfigDict(env_prefix='DEVICE_')


class Settings(BaseSettings):
    database: DatabaseSettings = Field(default_factory=DatabaseSettings)
    user: UserSettings = Field(default_factory=UserSettings)
    email: MailSettings = Field(default_factory=MailSettings)
    device: DeviceSettings = Field(default_factory=DeviceSettings)


settings = Settings()

from datetime import timedelta, datetime, timezone

import jwt
from jwt import InvalidTokenError
from passlib.context import CryptContext
from cryptography.fernet import Fernet

from app.exceptions import UserRegistrationErrorException


def create_access_token(data: dict, secret_key: str, algorithm: str, expires_delta: int):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=int(expires_delta))
    to_encode.update({'exp': expire})
    encoded_jwt = jwt.encode(to_encode, secret_key, algorithm=algorithm)
    return encoded_jwt


def check_access_token(token: str, pyload_key: str, secret_key: str, algorithm: str):
    try:
        payload = jwt.decode(token, secret_key, algorithms=[algorithm])
        data = payload.get(pyload_key)
        if data is None:
            print('Failed to get data from token by key.', pyload_key)  # TODO: Log.
            raise UserRegistrationErrorException
    except InvalidTokenError:
        print('The registration token is not valid.')  # TODO: Log.
        raise UserRegistrationErrorException
    return data


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def get_password_hash(password):
    return pwd_context.hash(password)


def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)


def encrypt_password(password: str, key: str) -> bytes:
    cipher = Fernet(key)
    return cipher.encrypt(password.encode())


def decrypt_password(encrypted_password: bytes, key: str) -> str:
    cipher = Fernet(key)
    return cipher.decrypt(encrypted_password).decode()

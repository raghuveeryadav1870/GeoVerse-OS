from datetime import datetime, timedelta
from passlib.context import CryptContext
from jose import jwt
import os

from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.user_repository import UserRepository

pwd_ctx = CryptContext(schemes=["pbkdf2_sha256", "bcrypt"], deprecated=["bcrypt"])

SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24


def hash_password(password: str) -> str:
    return pwd_ctx.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    return pwd_ctx.verify(plain, hashed)


def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


class AuthService:
    @staticmethod
    async def register(db: AsyncSession, email: str, password: str):
        hashed = hash_password(password)
        user = await UserRepository.create_user(db, email, hashed)
        return user

    @staticmethod
    async def authenticate(db: AsyncSession, email: str, password: str):
        user = await UserRepository.get_by_email(db, email)
        if not user:
            return None
        if not verify_password(password, user.hashed_password):
            return None
        return user

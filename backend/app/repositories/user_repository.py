from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.user import User


class UserRepository:
    @staticmethod
    async def create_user(db: AsyncSession, email: str, hashed_password: str) -> User:
        user = User(email=email, hashed_password=hashed_password)
        db.add(user)
        try:
            await db.commit()
            await db.refresh(user)
            return user
        except IntegrityError:
            await db.rollback()
            raise

    @staticmethod
    async def get_by_email(db: AsyncSession, email: str) -> User | None:
        q = select(User).where(User.email == email)
        res = await db.execute(q)
        return res.scalars().first()

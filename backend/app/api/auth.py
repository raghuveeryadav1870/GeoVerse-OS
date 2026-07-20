from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import timedelta

from app.schemas.auth import UserCreate, UserOut, Token
from app.core.database import get_db
from app.services.auth_service import AuthService, create_access_token

router = APIRouter(
    prefix="/auth",
    tags=["Auth"],
)


@router.post("/register", response_model=UserOut)
async def register(user_in: UserCreate, db: AsyncSession = Depends(get_db)):
    try:
        user = await AuthService.register(db, user_in.email, user_in.password)
        return user
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/login", response_model=Token)
async def login(user_in: UserCreate, db: AsyncSession = Depends(get_db)):
    user = await AuthService.authenticate(db, user_in.email, user_in.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    access_token_expires = timedelta(minutes=60)
    token = create_access_token({"sub": str(user.id), "email": user.email}, expires_delta=access_token_expires)
    return {"access_token": token, "token_type": "bearer"}

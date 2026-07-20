from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.location import router as location_router
from app.api.weather import router as weather_router
from app.api.auth import router as auth_router
from app.api.search import router as search_router
from app.api.knowledge import router as kg_router
from app.core.database import Base, engine

app = FastAPI(title="GeoVerse API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(location_router)
app.include_router(weather_router)
app.include_router(auth_router)
app.include_router(search_router)
app.include_router(kg_router)


@app.on_event("startup")
async def create_database_tables():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

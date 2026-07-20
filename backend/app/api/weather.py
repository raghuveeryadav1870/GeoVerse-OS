import httpx
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.weather_service import WeatherService
from app.schemas.weather import WeatherResponse

router = APIRouter(
    prefix="/weather",
    tags=["Weather"]
)

class WeatherRequest(BaseModel):
    latitude: float
    longitude: float

@router.post("", response_model=WeatherResponse)
async def get_weather(request: WeatherRequest):
    try:
        return await WeatherService.fetch_current_weather(
            request.latitude,
            request.longitude
        )
    except httpx.HTTPError as exc:
        raise HTTPException(status_code=502, detail="Weather provider is unavailable") from exc

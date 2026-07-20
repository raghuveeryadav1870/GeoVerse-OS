from pydantic import BaseModel


class WeatherResponse(BaseModel):
    temperature: float | None
    wind_speed: float | None
    wind_direction: float | None
    humidity: float | None
    weather_code: int | None
    weather_description: str

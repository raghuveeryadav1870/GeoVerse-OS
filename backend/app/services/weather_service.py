import httpx

from app.schemas.weather import WeatherResponse


class WeatherService:
    BASE_URL = "https://api.open-meteo.com/v1/forecast"

    @staticmethod
    async def fetch_current_weather(latitude: float, longitude: float) -> WeatherResponse:
        params = {
            "latitude": latitude,
            "longitude": longitude,
            "current": "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m",
            "timezone": "UTC",
        }

        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.get(WeatherService.BASE_URL, params=params)
            response.raise_for_status()
            payload = response.json()

        current = payload.get("current", {})
        weather_code = current.get("weather_code")

        return WeatherResponse(
            temperature=current.get("temperature_2m"),
            wind_speed=current.get("wind_speed_10m"),
            wind_direction=current.get("wind_direction_10m"),
            humidity=current.get("relative_humidity_2m"),
            weather_code=weather_code,
            weather_description=WeatherService.get_description(weather_code),
        )

    @staticmethod
    def get_description(code: int | None) -> str:
        mapping = {
            0: "Clear sky",
            1: "Mainly clear",
            2: "Partly cloudy",
            3: "Overcast",
            45: "Fog",
            48: "Depositing rime fog",
            51: "Light drizzle",
            53: "Moderate drizzle",
            55: "Dense drizzle",
            61: "Slight rain",
            63: "Moderate rain",
            65: "Heavy rain",
            71: "Light snow",
            73: "Moderate snow",
            75: "Heavy snow",
            80: "Rain showers",
            81: "Moderate rain showers",
            82: "Violent rain showers",
            95: "Thunderstorm",
            96: "Thunderstorm with hail",
            99: "Thunderstorm with heavy hail",
        }
        return mapping.get(code, "Unknown")

import httpx


class GeocodingService:

    BASE_URL = "https://nominatim.openstreetmap.org/reverse"

    @staticmethod
    async def reverse_geocode(
        latitude: float,
        longitude: float
    ):

        params = {
            "lat": latitude,
            "lon": longitude,
            "format": "json"
        }

        headers = {
            "User-Agent": "GeoVerseOS"
        }

        async with httpx.AsyncClient() as client:

            response = await client.get(
                GeocodingService.BASE_URL,
                params=params,
                headers=headers
            )

        return response.json()
import httpx


class SearchService:

    BASE_URL = "https://nominatim.openstreetmap.org/search"

    @staticmethod
    async def search(query: str, limit: int = 5):

        params = {
            "q": query,
            "format": "json",
            "addressdetails": 1,
            "limit": limit,
        }

        headers = {
            "User-Agent": "GeoVerseOS"
        }

        async with httpx.AsyncClient() as client:
            response = await client.get(
                SearchService.BASE_URL,
                params=params,
                headers=headers,
                timeout=10.0,
            )

        return response.json()

import httpx


class SearchService:

    BASE_URL = "https://nominatim.openstreetmap.org/search"

    @staticmethod
    async def search_place(query: str, limit: int = 5):

        params = {
            "q": query,
            "format": "json",
            "limit": limit,
        }

        headers = {"User-Agent": "GeoVerseOS"}

        async with httpx.AsyncClient() as client:
            resp = await client.get(SearchService.BASE_URL, params=params, headers=headers)

        return resp.json()

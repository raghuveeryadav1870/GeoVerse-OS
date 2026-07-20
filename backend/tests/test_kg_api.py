import asyncio
import httpx


async def test_kg_endpoints():
    async with httpx.AsyncClient(base_url="http://127.0.0.1:8000") as c:
        r = await c.post("/kg/node", json={"id": "TestCity", "properties": {"country": "Testland"}})
        assert r.status_code == 200
        r2 = await c.post("/kg/node", json={"id": "TestCountry", "properties": {"type": "country"}})
        assert r2.status_code == 200
        r3 = await c.post("/kg/edge", json={"source": "TestCity", "target": "TestCountry", "label": "located_in"})
        assert r3.status_code == 200
        r4 = await c.get("/kg/neighbors/TestCity")
        assert r4.status_code == 200
        data = r4.json()
        assert "outgoing" in data


def test_run(asyncio_event_loop):
    asyncio_event_loop.run_until_complete(test_kg_endpoints())

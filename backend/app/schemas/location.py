from pydantic import BaseModel


class LocationRequest(BaseModel):
    latitude: float
    longitude: float


class LocationResponse(BaseModel):
    latitude: float
    longitude: float
    display_name: str
    country: str | None = None
    state: str | None = None
    city: str | None = None
    
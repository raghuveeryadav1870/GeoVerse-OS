from fastapi import APIRouter
from pydantic import BaseModel

from app.services.geocoding_service import GeocodingService


router = APIRouter(
    prefix="/location",
    tags=["Location"]
)

# @router.post("")
# def get_location(data: dict):
#     return {
#         "latitude": data["latitude"],
#         "longitude": data["longitude"],
#         "message": "Location received successfully"
#     }


class LocationRequest(BaseModel):
    latitude: float
    longitude: float


@router.post("")
async def get_location(
    request: LocationRequest
):

    data = await GeocodingService.reverse_geocode(
        request.latitude,
        request.longitude
    )

    return data
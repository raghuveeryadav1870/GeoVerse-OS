from fastapi import APIRouter
from pydantic import BaseModel

from app.services.search_service import SearchService


router = APIRouter(
    prefix="/search",
    tags=["Search"]
)


class SearchRequest(BaseModel):
    query: str
    limit: int = 5


@router.post("")
async def search_place(request: SearchRequest):
    results = await SearchService.search(request.query, request.limit)
    return results

from fastapi import APIRouter
from pydantic import BaseModel

from app.services.search_service import SearchService


router = APIRouter(
    prefix="/search",
    tags=["Search"]
)


class SearchRequest(BaseModel):
    query: str


@router.post("")
async def search(request: SearchRequest):
    data = await SearchService.search_place(request.query)
    return data

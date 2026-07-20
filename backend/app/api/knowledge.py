from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, Dict, Any

from app.services.knowledge_graph import kg

router = APIRouter(
    prefix="/kg",
    tags=["KnowledgeGraph"]
)


class NodeIn(BaseModel):
    id: str
    properties: Optional[Dict[str, Any]] = None


class EdgeIn(BaseModel):
    source: str
    target: str
    label: Optional[str] = None
    properties: Optional[Dict[str, Any]] = None


class QueryIn(BaseModel):
    properties: Dict[str, Any]


@router.post("/node")
async def add_node(node: NodeIn):
    return await kg.add_node(node.id, node.properties)


@router.get("/node/{node_id}")
async def get_node(node_id: str):
    n = await kg.get_node(node_id)
    if n is None:
        raise HTTPException(status_code=404, detail="Node not found")
    return {"id": node_id, "properties": n}


@router.get("/nodes")
async def list_nodes():
    return await kg.list_nodes()


@router.get("/edges")
async def list_edges():
    return await kg.list_edges()


@router.get("/graph")
async def graph():
    return await kg.graph()


@router.post("/edge")
async def add_edge(edge: EdgeIn):
    created = await kg.add_edge(edge.source, edge.target, edge.label, edge.properties)
    if created is None:
        raise HTTPException(status_code=404, detail="Source or target node not found")
    return created


@router.get("/neighbors/{node_id}")
async def neighbors(node_id: str):
    result = await kg.neighbors(node_id)
    if result is None:
        raise HTTPException(status_code=404, detail="Node not found")
    return result


@router.post("/query")
async def query(q: QueryIn):
    return await kg.query(q.properties)


@router.delete("/node/{node_id}")
async def delete_node(node_id: str):
    ok = await kg.delete_node(node_id)
    return {"deleted": ok}


@router.delete("/edge")
async def delete_edge(source: str, target: str, label: Optional[str] = None):
    removed = await kg.delete_edge(source, target, label)
    return {"removed": removed}

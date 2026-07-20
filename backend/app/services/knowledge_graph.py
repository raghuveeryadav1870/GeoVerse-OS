import asyncio
import json
from pathlib import Path
from typing import Any, Dict, List, Optional

BASE_DIR = Path(__file__).resolve().parents[2]
DATA_DIR = BASE_DIR / "data"
KG_FILE = DATA_DIR / "knowledge.json"


class KnowledgeGraph:
    def __init__(self, path: Path = KG_FILE):
        self.path = path
        self._lock = asyncio.Lock()

    async def _ensure_file(self):
        if not DATA_DIR.exists():
            DATA_DIR.mkdir(parents=True, exist_ok=True)
        if not self.path.exists():
            await self._write({"nodes": {}, "edges": []})

    async def _read(self) -> Dict[str, Any]:
        await self._ensure_file()
        def _load():
            with open(self.path, "r", encoding="utf-8") as f:
                return json.load(f)
        return await asyncio.to_thread(_load)

    async def _write(self, data: Dict[str, Any]):
        def _dump():
            with open(self.path, "w", encoding="utf-8") as f:
                json.dump(data, f, ensure_ascii=False, indent=2)
        await asyncio.to_thread(_dump)

    async def add_node(self, node_id: str, properties: Optional[Dict[str, Any]] = None):
        async with self._lock:
            data = await self._read()
            data["nodes"][node_id] = properties or {}
            await self._write(data)
            return {"id": node_id, "properties": data["nodes"][node_id]}

    async def get_node(self, node_id: str) -> Optional[Dict[str, Any]]:
        data = await self._read()
        return data["nodes"].get(node_id)

    async def list_nodes(self) -> List[Dict[str, Any]]:
        data = await self._read()
        return [{"id": k, "properties": v} for k, v in data["nodes"].items()]

    async def list_edges(self) -> List[Dict[str, Any]]:
        data = await self._read()
        return data["edges"]

    async def graph(self) -> Dict[str, Any]:
        data = await self._read()
        return {
            "nodes": [{"id": k, "properties": v} for k, v in data["nodes"].items()],
            "edges": data["edges"],
        }

    async def add_edge(self, source: str, target: str, label: Optional[str] = None, properties: Optional[Dict[str, Any]] = None):
        async with self._lock:
            data = await self._read()
            if source not in data["nodes"] or target not in data["nodes"]:
                return None
            edge = {"source": source, "target": target, "label": label, "properties": properties or {}}
            existing = next((
                item for item in data["edges"]
                if item["source"] == source and item["target"] == target and item.get("label") == label
            ), None)
            if existing:
                existing["properties"] = edge["properties"]
                edge = existing
            else:
                data["edges"].append(edge)
            await self._write(data)
            return edge

    async def neighbors(self, node_id: str) -> Optional[Dict[str, List[Dict[str, Any]]]]:
        data = await self._read()
        if node_id not in data["nodes"]:
            return None
        outs = [e for e in data["edges"] if e["source"] == node_id]
        ins = [e for e in data["edges"] if e["target"] == node_id]
        return {"outgoing": outs, "incoming": ins}

    async def delete_node(self, node_id: str) -> bool:
        async with self._lock:
            data = await self._read()
            if node_id in data["nodes"]:
                del data["nodes"][node_id]
                data["edges"] = [e for e in data["edges"] if e["source"] != node_id and e["target"] != node_id]
                await self._write(data)
                return True
            return False

    async def delete_edge(self, source: str, target: str, label: Optional[str] = None) -> int:
        async with self._lock:
            data = await self._read()
            before = len(data["edges"])
            data["edges"] = [e for e in data["edges"] if not (e["source"] == source and e["target"] == target and (label is None or e.get("label") == label))]
            removed = before - len(data["edges"])
            await self._write(data)
            return removed

    async def query(self, prop_query: Dict[str, Any]) -> List[Dict[str, Any]]:
        # simple property match on nodes
        data = await self._read()
        results = []
        for nid, props in data["nodes"].items():
            if not isinstance(props, dict):
                continue
            match = True
            for k, v in prop_query.items():
                if props.get(k) != v:
                    match = False
                    break
            if match:
                results.append({"id": nid, "properties": props})
        return results


kg = KnowledgeGraph()

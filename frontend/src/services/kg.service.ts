import { api } from "../shared/api";

export interface KgNode {
  id: string;
  properties: Record<string, unknown>;
}

export interface KgEdge {
  source: string;
  target: string;
  label?: string;
  properties: Record<string, unknown>;
}

export interface KgGraph {
  nodes: KgNode[];
  edges: KgEdge[];
}

export async function addNode(id: string, properties: Record<string, unknown> = {}) {
  const res = await api.post("/kg/node", { id, properties });
  return res.data as KgNode;
}

export async function addEdge(source: string, target: string, label?: string, properties: Record<string, unknown> = {}) {
  const res = await api.post("/kg/edge", { source, target, label, properties });
  return res.data as KgEdge;
}

export async function listNodes() {
  const res = await api.get("/kg/nodes");
  return res.data as KgNode[];
}

export async function listEdges() {
  const res = await api.get("/kg/edges");
  return res.data as KgEdge[];
}

export async function getGraph() {
  const res = await api.get("/kg/graph");
  return res.data as KgGraph;
}

export async function neighbors(nodeId: string) {
  const res = await api.get(`/kg/neighbors/${encodeURIComponent(nodeId)}`);
  return res.data;
}

export async function queryKg(properties: Record<string, unknown>) {
  const res = await api.post("/kg/query", { properties });
  return res.data as KgNode[];
}

import { useEffect, useState } from "react";
import * as kg from "../../services/kg.service";

export default function KGPanel() {
  const [graph, setGraph] = useState<kg.KgGraph>({ nodes: [], edges: [] });
  const [nodeId, setNodeId] = useState("");
  const [propsText, setPropsText] = useState("{}");
  const [source, setSource] = useState("");
  const [target, setTarget] = useState("");
  const [label, setLabel] = useState("");
  const [edgePropsText, setEdgePropsText] = useState("{}");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    refreshGraph();
  }, []);

  async function refreshGraph() {
    setGraph(await kg.getGraph());
  }

  async function handleAddNode() {
    if (!nodeId.trim()) return;

    let properties: Record<string, unknown> = {};
    try {
      properties = JSON.parse(propsText || "{}");
    } catch {
      setError("Invalid node properties JSON");
      return;
    }

    setError(null);
    await kg.addNode(nodeId.trim(), properties);
    await refreshGraph();
    setNodeId("");
    setPropsText("{}");
  }

  async function handleAddEdge() {
    if (!source.trim() || !target.trim()) return;

    let properties: Record<string, unknown> = {};
    try {
      properties = JSON.parse(edgePropsText || "{}");
    } catch {
      setError("Invalid edge properties JSON");
      return;
    }

    try {
      setError(null);
      await kg.addEdge(source.trim(), target.trim(), label.trim() || undefined, properties);
      await refreshGraph();
      setSource("");
      setTarget("");
      setLabel("");
      setEdgePropsText("{}");
    } catch {
      setError("Unable to add edge. Make sure both nodes exist.");
    }
  }

  return (
    <div className="space-y-4 rounded-lg bg-slate-800 p-4 text-slate-100">
      <h3 className="font-bold">Knowledge Graph</h3>
      {error && <p className="rounded bg-rose-950 px-3 py-2 text-sm text-rose-200">{error}</p>}

      <div className="space-y-2">
        <input value={nodeId} onChange={(e) => setNodeId(e.target.value)} placeholder="node id" className="w-full rounded border border-slate-700 bg-slate-900 p-2" />
        <input value={propsText} onChange={(e) => setPropsText(e.target.value)} placeholder='{"key":"value"}' className="w-full rounded border border-slate-700 bg-slate-900 p-2" />
        <button onClick={handleAddNode} className="rounded bg-blue-600 px-3 py-2 text-white">Add Node</button>
      </div>

      <div className="space-y-2">
        <div className="text-sm font-semibold text-slate-300">Add Edge</div>
        <div className="grid grid-cols-2 gap-2">
          <input value={source} onChange={(e) => setSource(e.target.value)} placeholder="source" className="rounded border border-slate-700 bg-slate-900 p-2" />
          <input value={target} onChange={(e) => setTarget(e.target.value)} placeholder="target" className="rounded border border-slate-700 bg-slate-900 p-2" />
        </div>
        <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="label" className="w-full rounded border border-slate-700 bg-slate-900 p-2" />
        <input value={edgePropsText} onChange={(e) => setEdgePropsText(e.target.value)} placeholder='{"weight":1}' className="w-full rounded border border-slate-700 bg-slate-900 p-2" />
        <button onClick={handleAddEdge} className="rounded bg-emerald-600 px-3 py-2 text-white">Add Edge</button>
      </div>

      <div className="space-y-2">
        <h4 className="font-semibold">Nodes</h4>
        <ul className="max-h-36 space-y-1 overflow-auto text-sm text-slate-300">
          {graph.nodes.map((node) => (
            <li key={node.id} className="rounded bg-slate-900 px-2 py-1">
              {node.id} - {JSON.stringify(node.properties)}
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-2">
        <h4 className="font-semibold">Edges</h4>
        <ul className="max-h-36 space-y-1 overflow-auto text-sm text-slate-300">
          {graph.edges.map((edge, index) => (
            <li key={`${edge.source}-${edge.target}-${edge.label ?? ""}-${index}`} className="rounded bg-slate-900 px-2 py-1">
              {edge.source} -&gt; {edge.target}{edge.label ? ` (${edge.label})` : ""}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

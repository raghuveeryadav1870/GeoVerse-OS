import { useState } from "react";
import { Search } from "lucide-react";
import { useSearch } from "../../hooks/useSearch";
import { useMapContext } from "../../context/MapContext";
import ResponseGraph from "./ResponseGraph";
import { neighbors as fetchNeighbors, addNode as kgAddNode, addEdge as kgAddEdge } from "../../services/kg.service";

export default function SearchBar() {

    const [query, setQuery] = useState("");

    const { search, results, loading } = useSearch();

    const { setLocation } = useMapContext();

    async function handleSearch() {
        if (!query.trim()) return;
        await search(query);
    }

    const [graph, setGraph] = useState<{incoming:any[]; outgoing:any[]}>({incoming: [], outgoing: []});
    const [autoSave, setAutoSave] = useState(true);

    async function handleSelect(item: any) {
        const lat = parseFloat(item.lat);
        const lon = parseFloat(item.lon);
        setLocation({ latitude: lat, longitude: lon, zoom: 12 });

        // Auto-save selected place to knowledge graph (if enabled)
        try {
            const nodeId = item.display_name || item.name || `${item.lat},${item.lon}`;
            const properties: any = {
                display_name: item.display_name,
                name: item.name,
                lat,
                lon,
                type: item.type,
                address: item.address || null,
            };

            if (autoSave) {
                await kgAddNode(nodeId, properties).catch(() => null);

                // If a country is available in address, create country node and edge
                const country = item.address && (item.address.country || item.address.country_code);
                if (country) {
                    const countryId = item.address.country || item.address.country_code;
                    await kgAddNode(countryId, { type: "country" }).catch(() => null);
                    await kgAddEdge(nodeId, countryId, "located_in").catch(() => null);
                }
            }

            const nei = await fetchNeighbors(nodeId);
            setGraph({ incoming: nei.incoming || [], outgoing: nei.outgoing || [] });
        } catch (e) {
            setGraph({ incoming: [], outgoing: [] });
        }
    }

    return (
        <div className="flex flex-col gap-2">
            <div className="flex gap-2">
                <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search any place..."
                    className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white outline-none placeholder:text-slate-500"
                />

                <button
                    onClick={handleSearch}
                    className="rounded-lg bg-cyan-400 px-4 text-slate-950"
                    aria-label="Search"
                >
                    <Search size={18}/>
                </button>
            </div>

            <div className="flex items-center gap-3">
                <label className="text-sm text-slate-400">Auto-save to KG</label>
                <input className="accent-cyan-400" type="checkbox" checked={autoSave} onChange={(e)=>setAutoSave(e.target.checked)} />
            </div>

            {loading && <div className="text-sm text-slate-400">Searching...</div>}

            {results && results.length > 0 && (
                <ul className="glass-panel max-h-52 overflow-auto p-1">
                    {results.map((r: any, idx: number) => (
                        <li
                            key={idx}
                            onClick={() => handleSelect(r)}
                            className="cursor-pointer rounded-lg p-2 text-slate-200 hover:bg-white/10"
                        >
                            <div className="font-medium">{r.display_name}</div>
                            <div className="text-xs text-slate-400">{r.type}</div>
                        </li>
                    ))}
                </ul>
            )}

            <ResponseGraph center={results && results[0] ? (results[0].display_name || results[0].name) : ""} incoming={graph.incoming} outgoing={graph.outgoing} />

        </div>
    );

}

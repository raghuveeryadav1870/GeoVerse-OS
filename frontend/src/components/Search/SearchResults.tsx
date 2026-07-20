export default function SearchResults({ results }: { results: any[] }) {

    if (!results || results.length === 0) return null;

    return (
        <div className="bg-slate-800 rounded-md p-2 max-h-60 overflow-auto">
            {results.map((r, idx) => (
                <div key={idx} className="p-2 border-b border-slate-700">
                    <div className="font-semibold">{r.display_name}</div>
                    <div className="text-sm text-slate-400">{r.type} — {r.class}</div>
                </div>
            ))}
        </div>
    );
}

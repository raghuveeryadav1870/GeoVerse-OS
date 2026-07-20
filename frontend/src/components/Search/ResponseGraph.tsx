type Edge = { source: string; target: string; label?: string };

export default function ResponseGraph({
  center,
  incoming,
  outgoing,
}: {
  center: string;
  incoming: Edge[];
  outgoing: Edge[];
}) {
  if (!center) return null;

  return (
    <div className="glass-panel mt-3 p-3">
      <div className="mb-2 text-sm text-slate-300">Response Graph</div>

      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h5 className="mb-1 text-xs font-semibold text-slate-400">Incoming</h5>
          <ul className="text-sm text-slate-300">
            {incoming.map((edge, index) => (
              <li key={index} className="mb-1 truncate">{edge.source} -&gt; <strong>{center}</strong>{edge.label ? ` (${edge.label})` : ""}</li>
            ))}
          </ul>
        </div>

        <div className="flex-none text-center">
          <div className="inline-block max-w-48 rounded-lg bg-cyan-400/10 p-3">
            <div className="truncate font-semibold text-white">{center}</div>
            <div className="text-xs text-cyan-200">Selected</div>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <h5 className="mb-1 text-xs font-semibold text-slate-400">Outgoing</h5>
          <ul className="text-sm text-slate-300">
            {outgoing.map((edge, index) => (
              <li key={index} className="mb-1 truncate"><strong>{center}</strong> -&gt; {edge.target}{edge.label ? ` (${edge.label})` : ""}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

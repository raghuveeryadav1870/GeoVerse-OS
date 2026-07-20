import { Bot, BookOpen, Cloud, Gauge, Globe2, Network, Satellite } from "lucide-react";
import type { GeoView } from "../types/view";

const menus: Array<{ icon: typeof Gauge; title: string; view: GeoView }> = [
  { icon: Gauge, title: "Dashboard", view: "dashboard" },
  { icon: Cloud, title: "Weather", view: "weather" },
  { icon: Satellite, title: "Earth Snapshot", view: "snapshot" },
  { icon: Bot, title: "AI Chat", view: "chat" },
  { icon: BookOpen, title: "Features", view: "features" },
  { icon: Network, title: "Knowledge Graph", view: "knowledge" },
];

export default function Sidebar({ activeView, onViewChange }: { activeView: GeoView; onViewChange: (view: GeoView) => void }) {
  return (
    <aside className="glass-surface z-10 hidden w-64 rounded-none border-y-0 border-l-0 p-4 md:block">
      <div className="mb-6 flex items-center gap-3 px-2 text-white">
        <Globe2 className="text-cyan-300" size={24} />
        <div>
          <div className="font-semibold">GeoVerse</div>
          <div className="text-xs text-slate-400">Operations</div>
        </div>
      </div>

      <div className="space-y-2">
        {menus.map((menu) => (
          <button
            key={menu.title}
            onClick={() => onViewChange(menu.view)}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${activeView === menu.view ? "bg-cyan-400/15 text-cyan-100 ring-1 ring-cyan-300/25" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
          >
            <menu.icon size={20} />
            {menu.title}
          </button>
        ))}
      </div>
    </aside>
  );
}

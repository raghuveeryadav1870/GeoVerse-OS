import { motion } from "framer-motion";
import { Bot, CloudSun, Globe2, Network, Satellite } from "lucide-react";
import { useState } from "react";
import KGPanel from "../components/KG/KGPanel";
import MapView from "../components/MapView";
import { useMapContext } from "../context/MapContext";
import Navbar from "../layouts/Navbar";
import RightPanel from "../layouts/RightPanel";
import Sidebar from "../layouts/Sidebar";
import StatusBar from "../layouts/StatusBar";
import type { GeoView } from "../types/view";

type FeatureSection = {
  title: string;
  description: string;
  items: string[];
};

const featureSections: FeatureSection[] = [
  {
    title: "Maps & GIS",
    description: "Core mapping and spatial tools for visualization, analysis, and data integration.",
    items: [
      "2D Map",
      "3D Globe",
      "Terrain View",
      "Street View",
      "Satellite View",
      "Historical Maps",
      "Offline Maps",
      "Indoor Maps",
      "Multi-map comparison",
      "Split-screen map comparison",
      "Custom map styles",
      "Layer opacity control",
      "Drawing tools (points, lines, polygons)",
      "Measurement (distance/area)",
      "Coordinate converter (Lat/Lon, UTM, MGRS)",
      "GeoJSON/KML import-export",
    ],
  },
  {
    title: "AI & Automation",
    description: "Intelligent assistants, planners, and analytics for smarter decision-making.",
    items: [
      "AI Chat",
      "AI Trip Planner",
      "AI Research Assistant",
      "AI Report Generator",
      "AI Image Analyzer",
      "AI Voice Assistant",
      "AI Translation",
      "AI Route Optimizer",
      "AI Risk Assessment",
      "AI Recommendation Engine",
      "AI Workflow Automation",
      "Multi-agent orchestration",
    ],
  },
  {
    title: "Earth Intelligence",
    description: "Real-time and historical environmental intelligence to monitor weather, climate, and hazards.",
    items: [
      "Weather",
      "Air Quality",
      "UV Index",
      "Sunrise/Sunset",
      "Moon Phase",
      "Tides",
      "Elevation",
      "Timezone",
      "Climate Trends",
      "Drought Monitoring",
      "Flood Monitoring",
      "Earthquake Monitoring",
      "Volcano Activity",
      "Wildfire Monitoring",
      "Cyclone Tracking",
    ],
  },
  {
    title: "Mobility",
    description: "Transportation insights including traffic, routing, transit, and logistics tracking.",
    items: [
      "Live Traffic",
      "Route Planning",
      "EV Charging Stations",
      "Fuel Stations",
      "Parking Availability",
      "Public Transit",
      "Train Tracking",
      "Flight Tracking",
      "Shipping Routes",
      "Bicycle Routes",
      "Walking Navigation",
    ],
  },
  {
    title: "Smart City",
    description: "Urban monitoring, infrastructure awareness, and citizen services for modern cities.",
    items: [
      "Population Density",
      "Noise Maps",
      "Pollution Maps",
      "Utility Networks",
      "Smart Lighting",
      "CCTV Integration",
      "Construction Monitoring",
      "Emergency Response Dashboard",
    ],
  },
  {
    title: "Agriculture",
    description: "Crop, soil, irrigation, and yield tools for precision farming and monitoring.",
    items: [
      "Crop Health",
      "Soil Information",
      "Irrigation Planning",
      "Rainfall Analysis",
      "Pest Alerts",
      "Yield Forecasting",
      "Farm Boundaries",
      "Satellite Crop Monitoring",
    ],
  },
  {
    title: "Environment",
    description: "Ecosystem monitoring and conservation data for forests, water, and biodiversity.",
    items: [
      "Forest Cover",
      "Tree Inventory",
      "Carbon Estimation",
      "Biodiversity Layers",
      "Wetland Monitoring",
      "Water Quality",
      "River Health",
      "Glacier Monitoring",
    ],
  },
  {
    title: "Research & Science",
    description: "Scientific data, remote sensing, and modeling for earth systems research.",
    items: [
      "Satellite Imagery",
      "Remote Sensing",
      "Land Cover Classification",
      "Change Detection",
      "Species Distribution",
      "Geological Layers",
      "Ocean Currents",
      "Climate Models",
    ],
  },
  {
    title: "Data Management",
    description: "Import, validation, cataloging, and export workflows for spatial datasets.",
    items: [
      "CSV Import",
      "Excel Import",
      "GeoJSON",
      "KML",
      "GPX",
      "Version History",
      "Data Validation",
      "Metadata Catalog",
      "Dataset Search",
    ],
  },
  {
    title: "Developer Platform",
    description: "APIs, SDKs, and tools for integrating GeoVerse into workflows and products.",
    items: [
      "REST API",
      "GraphQL API",
      "Webhooks",
      "SDKs",
      "Plugin Marketplace",
      "CLI Tool",
      "API Explorer",
      "Developer Documentation",
    ],
  },
  {
    title: "Security & Enterprise",
    description: "Access control, auditing, and enterprise governance for secure deployments.",
    items: [
      "JWT Authentication",
      "OAuth Login",
      "MFA",
      "Role-Based Access Control",
      "Audit Logs",
      "API Keys",
      "Encryption",
      "Session Management",
      "Organization Management",
      "Billing",
      "Subscription Plans",
      "SSO",
      "Usage Analytics",
      "Team Permissions",
      "White-label Support",
      "Backup & Restore",
    ],
  },
  {
    title: "Mobile & Field",
    description: "Mobile-first workflows for offline use, tracking, field inspections, and capture.",
    items: [
      "Offline Mode",
      "GPS Tracking",
      "Push Notifications",
      "Camera Integration",
      "QR Scanner",
      "Voice Commands",
      "Field Data Collection",
    ],
  },
  {
    title: "Experimental Labs",
    description: "Future-facing experiences with AR, VR, drones, digital twins, and simulation.",
    items: [
      "AR Navigation",
      "VR Earth Exploration",
      "Digital Twin",
      "Drone Mission Planning",
      "AI Simulation Engine",
      "Predictive Scenarios",
      "Real-time Collaboration",
      "Holographic Map Concepts",
    ],
  },
];

function MetricCard({ title, value, icon: Icon }: { title: string; value: string; icon: typeof Globe2 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
        </div>
        <div className="rounded-lg bg-cyan-400/10 p-3 text-cyan-300">
          <Icon size={22} />
        </div>
      </div>
    </motion.div>
  );
}

function DashboardView({ onViewChange }: { onViewChange: (view: GeoView) => void }) {
  const { location } = useMapContext();

  return (
    <div className="grid h-full gap-4 overflow-auto p-4 lg:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard title="Earth Snapshot" value={`${location.latitude.toFixed(2)}, ${location.longitude.toFixed(2)}`} icon={Satellite} />
          <MetricCard title="Weather Feed" value="Live" icon={CloudSun} />
          <MetricCard title="AI Chat" value="Ready" icon={Bot} />
          <MetricCard title="Knowledge Nodes" value="Synced" icon={Network} />
        </div>

        <div className="glass-panel h-[520px] overflow-hidden p-3">
          <MapView />
        </div>
      </div>

      <div className="space-y-4">
        {[
          ["Weather", "Live conditions for the selected coordinate.", "weather"],
          ["Earth Snapshot", "Interactive map with search and pin capture.", "snapshot"],
          ["AI Chat", "Ask for terrain, climate, or route context.", "chat"],
          ["Knowledge Graph", "Persist places, countries, and relationships.", "knowledge"],
        ].map(([title, copy, view]) => (
          <button key={title} onClick={() => onViewChange(view as GeoView)} className="glass-panel w-full p-4 text-left transition hover:border-cyan-300/40">
            <p className="font-semibold text-white">{title}</p>
            <p className="mt-2 text-sm text-slate-400">{copy}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function SnapshotView() {
  return (
    <div className="h-full p-4">
      <div className="glass-panel h-full overflow-hidden p-3">
        <MapView />
      </div>
    </div>
  );
}

function ChatView() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Ask me about a place, a weather pattern, or a knowledge graph relationship." },
  ]);
  const [draft, setDraft] = useState("");

  function sendMessage() {
    if (!draft.trim()) return;
    setMessages((items) => [
      ...items,
      { role: "user", text: draft.trim() },
      { role: "assistant", text: "GeoVerse AI is ready for model integration. I captured your prompt in the local chat stream." },
    ]);
    setDraft("");
  }

  return (
    <div className="flex h-full p-4">
      <div className="glass-panel flex min-h-0 w-full flex-col p-4">
        <div className="mb-4 flex items-center gap-3 text-white">
          <Bot className="text-cyan-300" />
          <div>
            <h2 className="text-lg font-semibold">AI Chat</h2>
            <p className="text-sm text-slate-400">Dark theme assistant surface for GeoVerse analysis.</p>
          </div>
        </div>

        <div className="min-h-0 flex-1 space-y-3 overflow-auto">
          {messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className={`max-w-2xl rounded-lg px-4 py-3 text-sm ${message.role === "user" ? "ml-auto bg-cyan-400 text-slate-950" : "bg-white/8 text-slate-200"}`}>
              {message.text}
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <input value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") sendMessage(); }} placeholder="Ask GeoVerse AI..." className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
          <button onClick={sendMessage} className="rounded-lg bg-cyan-400 px-4 font-semibold text-slate-950">Send</button>
        </div>
      </div>
    </div>
  );
}

function KnowledgeView() {
  return (
    <div className="h-full overflow-auto p-4">
      <div className="mx-auto max-w-4xl">
        <KGPanel />
      </div>
    </div>
  );
}

function FeaturesView() {
  return (
    <div className="h-full overflow-auto p-4">
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="glass-panel rounded-2xl border border-white/10 p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Feature suite</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Maps & GIS capabilities</h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            GeoVerse now highlights advanced spatial workflows for visualization, comparison, measurement, and data exchange.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {featureSections.map((section) => (
            <motion.div key={section.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-2xl border border-white/10 p-5">
              <div>
                <h3 className="text-lg font-semibold text-white">{section.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{section.description}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {section.items.map((item) => (
                  <span key={item} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-100">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ViewContent({ activeView, onViewChange }: { activeView: GeoView; onViewChange: (view: GeoView) => void }) {
  if (activeView === "dashboard") return <DashboardView onViewChange={onViewChange} />;
  if (activeView === "chat") return <ChatView />;
  if (activeView === "knowledge") return <KnowledgeView />;
  if (activeView === "features") return <FeaturesView />;
  return <SnapshotView />;
}

export default function Home() {
  const [activeView, setActiveView] = useState<GeoView>("dashboard");

  return (
    <div className="geo-animated-bg flex h-screen flex-col bg-slate-950 text-slate-100">
      <Navbar />

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />

        <main className="relative min-w-0 flex-1">
          <ViewContent activeView={activeView} onViewChange={setActiveView} />
        </main>

        {(activeView === "weather" || activeView === "snapshot") && <RightPanel />}
      </div>

      <StatusBar />
    </div>
  );
}

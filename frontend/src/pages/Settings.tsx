import { useState } from "react";
import { Check, Compass, Eye, FileJson2, Layers3, Ruler, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

type FeatureGroup = {
  title: string;
  description: string;
  icon: LucideIcon;
  features: Array<{ title: string; description: string }>;
};

const featureGroups: FeatureGroup[] = [
  {
    title: "Visualization",
    description: "View the world through multiple map perspectives and presentation styles.",
    icon: Eye,
    features: [
      { title: "2D Map", description: "Classic flat map navigation with pan, zoom, and location search." },
      { title: "3D Globe", description: "Immersive globe view for spatial context and global exploration." },
      { title: "Terrain View", description: "Elevations and relief shading for topographic awareness." },
      { title: "Street View", description: "Street-level perspective for inspection and route understanding." },
      { title: "Satellite View", description: "High-resolution imagery for visual analysis and change detection." },
      { title: "Historical Maps", description: "Compare current layers against archival map views." },
      { title: "Offline Maps", description: "Cached mapping tiles for fieldwork without a live connection." },
      { title: "Indoor Maps", description: "Floor plans and indoor navigation support for large venues." },
    ],
  },
  {
    title: "Comparison & Styling",
    description: "Compare maps side by side and tailor the display to your workflow.",
    icon: Layers3,
    features: [
      { title: "Multi-map comparison", description: "View several map sources together for side-by-side review." },
      { title: "Split-screen map comparison", description: "Compare datasets with a synchronized split-screen layout." },
      { title: "Custom map styles", description: "Apply branded or task-specific visual themes to map layers." },
      { title: "Layer opacity control", description: "Adjust transparency for overlays, terrain, and imagery." },
    ],
  },
  {
    title: "Analysis & Measurement",
    description: "Annotate, measure, and convert geospatial data directly from the interface.",
    icon: Ruler,
    features: [
      { title: "Drawing tools (points, lines, polygons)", description: "Sketch features for planning, zones, and incident mapping." },
      { title: "Measurement (distance/area)", description: "Compute lengths and areas for surveys and site planning." },
      { title: "Coordinate converter (Lat/Lon, UTM, MGRS)", description: "Switch between common coordinate reference systems quickly." },
    ],
  },
  {
    title: "Data Exchange",
    description: "Bring in and share geospatial assets with standard formats and workflows.",
    icon: FileJson2,
    features: [
      { title: "GeoJSON/KML import-export", description: "Exchange spatial data with common GIS and mapping ecosystems." },
    ],
  },
];

const initialFeatureState = Object.fromEntries(
  featureGroups.flatMap((group) => group.features.map((feature) => [feature.title, true]))
) as Record<string, boolean>;

export default function Settings() {
  const [enabledFeatures, setEnabledFeatures] = useState<Record<string, boolean>>(initialFeatureState);

  const enabledCount = Object.values(enabledFeatures).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
        <div className="glass-panel rounded-2xl border border-white/10 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Maps & GIS</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">Spatial tools and map experiences</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-400">
                Activate the GIS modules you want to make available across GeoVerse. These capabilities are now surfaced as first-class features in the settings experience.
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100">
              <div className="font-semibold">{enabledCount} enabled</div>
              <div className="mt-1 text-cyan-200/80">Ready for mapping workflows</div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
              <Compass size={16} /> Back to dashboard
            </Link>
            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-100">
              <Sparkles size={16} /> Live mapping features
            </div>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          {featureGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div key={group.title} className="glass-panel rounded-2xl border border-white/10 p-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-cyan-400/10 p-2 text-cyan-300">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white">{group.title}</h2>
                    <p className="mt-1 text-sm text-slate-400">{group.description}</p>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {group.features.map((feature) => {
                    const isEnabled = enabledFeatures[feature.title] ?? true;

                    return (
                      <div key={feature.title} className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/70 p-3">
                        <div>
                          <div className="font-medium text-white">{feature.title}</div>
                          <p className="mt-1 text-sm text-slate-400">{feature.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setEnabledFeatures((prev) => ({ ...prev, [feature.title]: !prev[feature.title] }))}
                          className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${isEnabled ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-200" : "border-white/10 bg-white/5 text-slate-500"}`}
                          aria-label={`Toggle ${feature.title}`}
                        >
                          {isEnabled ? <Check size={16} /> : <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

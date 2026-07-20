import { useMapContext } from "../context/MapContext";

export default function StatusBar() {
  const { location } = useMapContext();

  return (
    <footer className="z-10 flex h-8 items-center justify-between border-t border-white/10 bg-slate-950/70 px-5 text-xs text-slate-400 backdrop-blur">
      <span>API - Connected</span>
      <span>Zoom : {location.zoom}</span>
      <span>Lat : {location.latitude.toFixed(4)}</span>
      <span>Lng : {location.longitude.toFixed(4)}</span>
    </footer>
  );
}

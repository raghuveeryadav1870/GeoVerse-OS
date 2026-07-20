import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import { type LatLngLiteral } from "leaflet";
import { sendLocation } from "../services/locationService";
import FlyToLocation from "./FlyToLocation";
import { useMapContext } from "../context/MapContext";

function LocationMarker({
  position,
  setPosition,
}: {
  position: LatLngLiteral | null;
  setPosition: (pos: LatLngLiteral) => void;
}) {
  const { setLocation } = useMapContext();

  useMapEvents({
    click: async (e) => {
      setPosition(e.latlng);

      setLocation((prev) => ({
        latitude: e.latlng.lat,
        longitude: e.latlng.lng,
        zoom: prev.zoom,
      }));

      try {
        const result = await sendLocation(e.latlng.lat, e.latlng.lng);
        console.log(result);
      } catch (error) {
        console.error("sendLocation error", error);
      }
    },
  });

  return position ? (
    <Marker position={position}>
      <Popup>
        <strong>Selected Location</strong>
        <br />
        Latitude: {position.lat.toFixed(6)}
        <br />
        Longitude: {position.lng.toFixed(6)}
      </Popup>
    </Marker>
  ) : null;
}

export default function MapView() {
  const [position, setPosition] = useState<LatLngLiteral | null>(null);
  const { location } = useMapContext();

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[location.latitude, location.longitude]}
        zoom={location.zoom}
        className="h-full w-full rounded-lg border border-slate-800 shadow-2xl"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <LocationMarker position={position} setPosition={setPosition} />
        <FlyToLocation />
      </MapContainer>

      <div className="pointer-events-none absolute left-5 top-5 z-20 max-w-xs rounded-lg border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-200 shadow-2xl backdrop-blur">
        <p className="text-xs uppercase tracking-[0.3em] text-sky-400">GeoVerse Control</p>
        <h2 className="mt-3 text-lg font-semibold text-white">Click the map to explore a location</h2>
        <p className="mt-3 text-slate-300">
          {position
            ? `Selected: ${position.lat.toFixed(4)}, ${position.lng.toFixed(4)}`
            : "Tap anywhere on the globe to place a pin."}
        </p>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg bg-slate-900/95 px-3 py-2 text-xs uppercase tracking-wide text-slate-300">
            Zoom
            <div className="mt-1 text-lg font-semibold text-white">{location.zoom}</div>
          </div>
          <div className="rounded-lg bg-slate-900/95 px-3 py-2 text-xs uppercase tracking-wide text-slate-300">
            Center
            <div className="mt-1 text-lg font-semibold text-white">
              {location.latitude.toFixed(2)}, {location.longitude.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

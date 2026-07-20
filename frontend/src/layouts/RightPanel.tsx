import { useEffect, useState } from "react";
import { useMapContext } from "../context/MapContext";
import { getWeather } from "../services/weatherService";
import KGPanel from "../components/KG/KGPanel";

interface WeatherState {
  temperature?: number;
  wind_speed?: number;
  wind_direction?: number;
  humidity?: number;
  weather_description?: string;
}

export default function RightPanel() {
  const { location } = useMapContext();
  const [weather, setWeather] = useState<WeatherState | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchWeather() {
      setLoading(true);
      setError(null);

      try {
        const data = await getWeather(location.latitude, location.longitude);
        setWeather(data);
      } catch (err) {
        setWeather(null);
        setError("Unable to load weather data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [location]);

  return (
    <aside className="glass-surface z-10 hidden w-80 overflow-auto rounded-none border-y-0 border-r-0 p-5 lg:block">
      <div className="glass-panel p-5">
        <h2 className="text-lg font-bold text-white mb-3">Selected Place</h2>
        <p className="text-gray-300">Tap the map to place a marker and view coordinates.</p>

        <div className="mt-4 space-y-3 text-sm text-slate-200">
          <div className="flex items-center justify-between rounded-lg bg-slate-900/90 px-3 py-2">
            <span>Latitude</span>
            <span>{location.latitude.toFixed(5)}</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-slate-900/90 px-3 py-2">
            <span>Longitude</span>
            <span>{location.longitude.toFixed(5)}</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-slate-900/90 px-3 py-2">
            <span>Zoom</span>
            <span>{location.zoom}</span>
          </div>
        </div>
      </div>

      <div className="glass-panel mt-5 p-5">
        <h2 className="text-lg font-bold text-white mb-3">Live Weather</h2>

        {loading ? (
          <p className="text-gray-300">Loading weather...</p>
        ) : error ? (
          <p className="text-rose-300">{error}</p>
        ) : weather ? (
          <div className="space-y-3 text-slate-200">
            <div className="rounded-lg bg-slate-900/90 px-3 py-2">
              <div className="text-sm text-slate-400">Condition</div>
              <div className="mt-1 text-lg font-semibold text-white">{weather.weather_description}</div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-900/90 px-3 py-2 text-slate-300">
                <div className="text-xs uppercase tracking-wide">Temperature</div>
                <div className="mt-1 text-lg font-semibold text-white">{weather.temperature?.toFixed(1)} C</div>
              </div>
              <div className="rounded-lg bg-slate-900/90 px-3 py-2 text-slate-300">
                <div className="text-xs uppercase tracking-wide">Humidity</div>
                <div className="mt-1 text-lg font-semibold text-white">{weather.humidity ?? "--"}%</div>
              </div>
              <div className="rounded-lg bg-slate-900/90 px-3 py-2 text-slate-300">
                <div className="text-xs uppercase tracking-wide">Wind</div>
                <div className="mt-1 text-lg font-semibold text-white">{weather.wind_speed?.toFixed(1)} km/h</div>
              </div>
              <div className="rounded-lg bg-slate-900/90 px-3 py-2 text-slate-300">
                <div className="text-xs uppercase tracking-wide">Direction</div>
                <div className="mt-1 text-lg font-semibold text-white">{weather.wind_direction?.toFixed(0)} deg</div>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-300">Select a location to load weather.</p>
        )}
      </div>

      <div className="mt-5">
        <KGPanel />
      </div>
    </aside>
  );
}

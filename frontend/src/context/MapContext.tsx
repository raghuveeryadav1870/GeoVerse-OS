import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { MapLocation } from "../types/map";

interface MapContextType {
  location: MapLocation;
  setLocation: React.Dispatch<React.SetStateAction<MapLocation>>;
}

const MapContext = createContext<MapContextType | null>(null);

export function MapProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<MapLocation>({
    latitude: 20,
    longitude: 0,
    zoom: 2,
  });

  return (
    <MapContext.Provider value={{ location, setLocation }}>
      {children}
    </MapContext.Provider>
  );
}

export function useMapContext() {
  const context = useContext(MapContext);

  if (!context) {
    throw new Error("useMapContext must be used inside MapProvider");
  }

  return context;
}
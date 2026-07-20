import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type LayerType =
    | "street"
    | "satellite"
    | "terrain"
    | "dark";

interface LayerContextType {
    layer: LayerType;
    setLayer: (layer: LayerType) => void;
}

const LayerContext = createContext<LayerContextType | null>(null);

export function LayerProvider({
    children,
}:{
    children:ReactNode
}){

    const [layer,setLayer]=useState<LayerType>("street");

    return(
        <LayerContext.Provider
            value={{layer,setLayer}}
        >
            {children}
        </LayerContext.Provider>
    )

}

export function useLayer(){

    const ctx=useContext(LayerContext);

    if(!ctx)
        throw new Error("LayerContext");

    return ctx;

}

export const MAP_LAYERS = {

    street: {
        name: "Street",
        url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        attribution: "&copy; OpenStreetMap"
    },

    satellite: {
        name: "Satellite",
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        attribution: "Esri"
    },

    terrain: {
        name: "Terrain",
        url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
        attribution: "OpenTopoMap"
    },

    dark: {
        name: "Dark",
        url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        attribution: "Carto"
    }

};

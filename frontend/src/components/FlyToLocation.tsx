import { useEffect } from "react";
import { useMap } from "react-leaflet";
import { useMapContext } from "../context/MapContext";

export default function FlyToLocation() {

    const map = useMap();

    const { location } = useMapContext();

    useEffect(() => {

        map.flyTo(
            [
                location.latitude,
                location.longitude
            ],
            location.zoom,
            {
                animate: true,
                duration: 2
            }
        );

    }, [location]);

    return null;

}
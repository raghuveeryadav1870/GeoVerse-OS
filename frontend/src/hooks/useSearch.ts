import { useState } from "react";
import { searchPlace } from "../services/search.service";
import { useMapContext } from "../context/MapContext";

export function useSearch() {

    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<any[]>([]);

    const { setLocation } = useMapContext();

    async function search(query: string) {

        setLoading(true);

        const result = await searchPlace(query);

        setResults(result || []);

        setLoading(false);

        if (Array.isArray(result) && result.length > 0) {
            const first = result[0];
            const lat = parseFloat(first.lat);
            const lon = parseFloat(first.lon);
            setLocation({ latitude: lat, longitude: lon, zoom: 12 });
        }

        return result;
    }

    return {
        loading,
        results,
        search,
    };
}
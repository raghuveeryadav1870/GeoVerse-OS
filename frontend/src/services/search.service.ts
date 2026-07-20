import { api } from "../shared/api";

export async function searchPlace(query: string) {
    const response = await api.post("/search", {
        query,
    });

    return response.data;
}
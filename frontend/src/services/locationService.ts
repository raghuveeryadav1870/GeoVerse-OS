import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export async function sendLocation(
  latitude: number,
  longitude: number
) {
  const response = await api.post("/location", {
    latitude,
    longitude,
  });

  return response.data;
}
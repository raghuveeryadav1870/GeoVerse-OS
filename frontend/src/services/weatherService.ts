import { api } from "../shared/api";

export interface WeatherData {
  temperature?: number;
  wind_speed?: number;
  wind_direction?: number;
  humidity?: number;
  weather_code?: number;
  weather_description?: string;
}

export async function getWeather(latitude: number, longitude: number) {
  const response = await api.post("/weather", {
    latitude,
    longitude,
  });

  return response.data as WeatherData;
}

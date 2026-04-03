import { api } from "./api";
import { WEATHER_API_KEY } from "../config/env";
import type { WeatherForecast } from "../types/weather";

export async function getWeatherForecast(city: string): Promise<WeatherForecast> {
  const response = await api.get<WeatherForecast>("/forecast.json", {
    params: {
      key: WEATHER_API_KEY,
      q: city,
    },
  });

  return response.data;
}
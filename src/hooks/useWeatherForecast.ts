import { useEffect, useState } from "react";
import { getWeatherForecast } from "../services/weatherService";
import type { WeatherForecast } from "../types/weather";

interface UseWeatherForecastReturn {
  forecast: WeatherForecast | null;
  loading: boolean;
  error: string;
}

export function useWeatherForecast(city: string): UseWeatherForecastReturn {
  const [forecast, setForecast] = useState<WeatherForecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchForecast() {
      if (!city) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await getWeatherForecast(city);
        setForecast(data);
      } catch (err) {
        console.error(err);
        setError("Não foi possível carregar a previsão do tempo.");
      } finally {
        setLoading(false);
      }
    }

    fetchForecast();
  }, [city]);

  return {
    forecast,
    loading,
    error,
  };
}
import { useState, useEffect } from "react";
import { getWeather } from "../api/weather";

export function useWeather(latitude, longitude) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (latitude == null || longitude == null) {
      return;
    }
    setLoading(true);
    setError(null);

    getWeather(latitude, longitude)
      .then((data) => setWeather(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [latitude, longitude]);

  return { weather, loading, error };
}
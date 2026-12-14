import { useState, useEffect } from "react";
import { getWeather } from "../api/weather";
import { loadJSON, saveJSON } from "../utils/storage";

function cacheKey(latitude, longitude) {
  return `weather:${latitude.toFixed(2)},${longitude.toFixed(2)}`;
}

export function useWeather(latitude, longitude) {
  const [weather, setWeather] = useState(null);
  const [updatedAt, setUpdatedAt] = useState(null);
  const [isOffline, setIsOffline] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [onlineCount, setOnlineCount] = useState(0);

  useEffect(() => {
    function handleOnline() {
      setOnlineCount((count) => count + 1);
    }
    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, []);

  useEffect(() => {
    if (latitude == null || longitude == null) {
      return;
    }

    const key = cacheKey(latitude, longitude);

    const cached = loadJSON(key, null);
    setWeather(cached ? cached.data : null);
    setUpdatedAt(cached ? cached.savedAt : null);

    setLoading(true);
    setError(null);
    setIsOffline(false);

    getWeather(latitude, longitude)
      .then((data) => {
        const savedAt = Date.now();
        setWeather(data);
        setUpdatedAt(savedAt);
        saveJSON(key, { data, savedAt });
      })
      .catch(() => {
        if (cached) {
          setIsOffline(true);
        } else {
          setError("Couldn't load the weather. Check your internet connection and try again.");
        }
      })
      .finally(() => setLoading(false));
  }, [latitude, longitude, onlineCount]);

  return  { weather, loading, error, isOffline, updatedAt };
}

export async function refreshWeatherCache(latitude, longitude) {
  const data = await getWeather(latitude, longitude);
  saveJSON(cacheKey(latitude, longitude), { data, savedAt: Date.now() });
}
import { useEffect, useState } from "react";
import { refreshWeatherCache } from "./useWeather";

export function usePrefetchFavorites(favorites) {
  const [onlineCount, setOnlineCount] = useState(0);

  useEffect(() => {
    function handleOnline() {
      setOnlineCount((count) => count + 1);
    }
    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, []);

  useEffect(() => {
    favorites.forEach((city) => {
      refreshWeatherCache(city.latitude, city.longitude).catch(() => {
      });
    });
  }, [favorites, onlineCount]);
}
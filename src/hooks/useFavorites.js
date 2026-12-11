import { useState, useEffect } from "react";
import { loadJSON, saveJSON } from "../utils/storage";

const STORAGE_KEY = "favorites";

export function useFavorites() {
  
  const [favorites, setFavorites] = useState(() => loadJSON(STORAGE_KEY, []));

  useEffect(() => {
    saveJSON(STORAGE_KEY, favorites);
  }, [favorites]);

  function addFavorite(city) {
    setFavorites((prev) => [...prev, city]);
  }

  function removeFavorite(cityId) {
    setFavorites((prev) => prev.filter((city) => city.id !== cityId));
  }

  function isFavorite(cityId) {
    return favorites.some((city) => city.id === cityId);
  }

  return { favorites, addFavorite, removeFavorite, isFavorite };
}
import { useState } from "react";
import { useWeather } from "./hooks/useWeather";
import { SearchBar } from "./components/SearchBar/SearchBar";
import { CurrentWeather } from "./components/CurrentWeather/CurrentWeather";
import { Forecast } from "./components/Forecast/Forecast";
import { getWeatherInfo } from "./utils/weatherCodes";
import { getTheme } from "./utils/theme";
import { useFavorites } from "./hooks/useFavorites";
import { Favorites } from "./components/Favorites/Favorites";
import "./App.css";

function App() {
  const [selectedCity, setSelectedCity] = useState({
    id: 264371,
    name: "Athens",
    country: "Greece",
    latitude: 37.98,
    longitude: 23.73,
  });

  const { weather, loading, error } = useWeather(
    selectedCity.latitude,
    selectedCity.longitude
  );

  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();

  const theme = weather
  ? getTheme(
      weather.current.isDay,
      getWeatherInfo(weather.current.weatherCode).category
    )
  : null;

  const isCurrentFavorite = isFavorite(selectedCity.id);

  function toggleFavorite() {
    if (isCurrentFavorite) {
      removeFavorite(selectedCity.id);
    } else {
      addFavorite(selectedCity);
    }
  }
  return (
    <main className="app"
    style={theme ? { background: theme.background, color: theme.text } : undefined}
    > 
      <SearchBar onSelectCity={setSelectedCity} />

      <Favorites
        favorites={favorites}
        onSelectCity={setSelectedCity}
        onRemove={removeFavorite}
      />

      <h1>
          {selectedCity.name}, {selectedCity.country}
          <button
            type="button"
            onClick={toggleFavorite}
            aria-label={isCurrentFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            {isCurrentFavorite ? "★" : "☆"}
          </button>
      </h1>

      {loading && <p>Loading...</p>}

      {error && <p>Error: {error}</p>}

      {weather && !loading && !error && (
        <>
          <CurrentWeather current={weather.current} />
          <Forecast daily={weather.daily} />
        </>
      )}
    </main>
  );
}

export default App;
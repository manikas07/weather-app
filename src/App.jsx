import { useState, useEffect } from "react";
import { useWeather } from "./hooks/useWeather";
import { useFavorites } from "./hooks/useFavorites";
import { SearchBar } from "./components/SearchBar/SearchBar";
import { Favorites } from "./components/Favorites/Favorites";
import { CurrentWeather } from "./components/CurrentWeather/CurrentWeather";
import { Forecast } from "./components/Forecast/Forecast";
import { getWeatherInfo } from "./utils/weatherCodes";
import { getTheme } from "./utils/theme";
import { loadJSON, saveJSON } from "./utils/storage";
import "./App.css";
import { usePrefetchFavorites } from "./hooks/usePrefetchFavorites";

function App() {
  const [selectedCity, setSelectedCity] = useState(() => loadJSON("lastCity", null));

  useEffect(() => {
    if (selectedCity) {
      saveJSON("lastCity", selectedCity);
    }
  }, [selectedCity]);

  const { weather, loading, error, isOffline, updatedAt } = useWeather(
    selectedCity?.latitude,
    selectedCity?.longitude
  );

  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
  usePrefetchFavorites(favorites);

  const isCurrentFavorite = selectedCity ? isFavorite(selectedCity.id) : false;

  function toggleFavorite() {
    if (isCurrentFavorite) {
      removeFavorite(selectedCity.id);
    } else {
      addFavorite(selectedCity);
    }
  }

  const theme = weather
    ? getTheme(
        weather.current.isDay,
        getWeatherInfo(weather.current.weatherCode).category
      )
    : getTheme(true, "clear");

  return (
    <main className="app" style={{ background: theme.background, color: theme.text }}>
      <div className="container">
        <header className="app-header">
          <div className="logo">
            <img src="/weather-icon.svg" alt="" />
            <span>My Weather</span>
          </div>
          <SearchBar onSelectCity={setSelectedCity} />
        </header>

        <Favorites
          favorites={favorites}
          onSelectCity={setSelectedCity}
          onRemove={removeFavorite}
        />

        {!selectedCity ? (
          <section className="welcome">
            <h1>My Weather</h1>
            <p>Search for a city to see the weather.</p>
          </section>
        ) : (
          <>
            <h1 className="city-title">
              {selectedCity.name}, {selectedCity.country}
              <button
                type="button"
                className="favorite-toggle"
                onClick={toggleFavorite}
                aria-label={isCurrentFavorite ? "Remove from favorites" : "Add to favorites"}
              >
                {isCurrentFavorite ? "★" : "☆"}
              </button>
            </h1>

            {isOffline && (
              <p className="offline-banner">
                You're offline. Showing data from{" "}
                {new Date(updatedAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                })}
                .
              </p>
            )}

            {loading && !weather && <p>Loading...</p>}
            {error && <p className="offline-banner">{error}</p>}

            {weather && (
              <>
                <CurrentWeather current={weather.current} />
                <Forecast daily={weather.daily} />
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default App;
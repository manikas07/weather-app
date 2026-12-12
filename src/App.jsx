import { useState, useEffect } from "react";
import { useWeather } from "./hooks/useWeather";
import { useFavorites } from "./hooks/useFavorites";
import { SearchBar } from "./components/SearchBar/SearchBar";
import { Favorites } from "./components/Favorites/Favorites";
import { CurrentWeather } from "./components/CurrentWeather/CurrentWeather";
import { Forecast } from "./components/Forecast/Forecast";
import { getWeatherInfo } from "./utils/weatherCodes";
import { getTheme } from "./utils/theme";
import { loadJSON, saveJSON } from "./utils/storage"; // ΝΕΟ
import "./App.css";

function App() {
  // ΝΕΟ: ξεκινάμε από την τελευταία πόλη ή από καμία (null)
  const [selectedCity, setSelectedCity] = useState(() => loadJSON("lastCity", null));

  // ΝΕΟ: κάθε φορά που αλλάζει η πόλη, την αποθηκεύουμε
  useEffect(() => {
    if (selectedCity) {
      saveJSON("lastCity", selectedCity);
    }
  }, [selectedCity]);

  // ΝΕΟ: το ?. — αν δεν υπάρχει πόλη, δίνει undefined αντί να σκάσει
  const { weather, loading, error } = useWeather(
    selectedCity?.latitude,
    selectedCity?.longitude
  );

  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();

  // ΝΕΟ: αν δεν υπάρχει πόλη, δεν είναι αγαπημένη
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
    : null;

  return (
    <main
      className="app"
      style={theme ? { background: theme.background, color: theme.text } : undefined}
    >
      <SearchBar onSelectCity={setSelectedCity} />

      <Favorites
        favorites={favorites}
        onSelectCity={setSelectedCity}
        onRemove={removeFavorite}
      />

      {/* ΝΕΟ: αν δεν υπάρχει πόλη → καλωσόρισμα, αλλιώς → ο καιρός */}
      {!selectedCity ? (
        <section className="welcome">
          <h1>My Weather</h1>
          <p>Search for a city to see the weather.</p>
        </section>
      ) : (
        <>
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
        </>
      )}
    </main>
  );
}

export default App;
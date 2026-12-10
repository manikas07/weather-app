import { useState } from "react";
import { useWeather } from "./hooks/useWeather";
import { SearchBar } from "./components/SearchBar/SearchBar";
import { CurrentWeather } from "./components/CurrentWeather/CurrentWeather";
import { Forecast } from "./components/Forecast/Forecast";
import { getWeatherInfo } from "./utils/weatherCodes";
import { getTheme } from "./utils/theme";
import "./App.css";

function App() {
  const [selectedCity, setSelectedCity] = useState({
    name: "Athens",
    country: "Greece",
    latitude: 37.98,
    longitude: 23.73,
  });

  const { weather, loading, error } = useWeather(
    selectedCity.latitude,
    selectedCity.longitude
  );

  const theme = weather
  ? getTheme(
      weather.current.isDay,
      getWeatherInfo(weather.current.weatherCode).category
    )
  : null;

  
  return (
    <main className="app"
    style={theme ? { background: theme.background, color: theme.text } : undefined}
    > 
      <SearchBar onSelectCity={setSelectedCity} />

      <h1>
        {selectedCity.name}, {selectedCity.country}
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
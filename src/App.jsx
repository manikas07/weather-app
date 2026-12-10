import { useWeather } from "./hooks/useWeather";
import { getWeatherInfo } from "./utils/weatherCodes";
import { useState } from "react";
import { SearchBar } from "./components/SearchBar/SearchBar";
import "./App.css";

function App() {

  const [selectedCity, setSelectedCity] = useState({
    name: "Athens",
    country: "Greece",
    latitude: 37.98,
    longitude: 23.73,
  });
  
  const { weather, loading, error } = useWeather(selectedCity.latitude, selectedCity.longitude);

    return (
    <main className="app">
      <SearchBar onSelectCity={setSelectedCity} />

      <h1>{selectedCity.name}</h1>

      {loading && <p>Loading...</p>}

      {error && <p>Error: {error}</p>}

      {weather && !loading && !error && (
        <>
          <p>
            {getWeatherInfo(weather.current.weatherCode).icon}{" "}
            {getWeatherInfo(weather.current.weatherCode).label}
          </p>
          <p>{Math.round(weather.current.temperature)}°C</p>
        </>
      )}
    </main>
  );
}

export default App;
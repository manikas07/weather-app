import { useState } from "react";
import { useWeather } from "./hooks/useWeather";
import { SearchBar } from "./components/SearchBar/SearchBar";
import { CurrentWeather } from "./components/CurrentWeather/CurrentWeather";
import { Forecast } from "./components/Forecast/Forecast";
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

  return (
    <main className="app">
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
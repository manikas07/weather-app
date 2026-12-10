import { useWeather } from "./hooks/useWeather";
import { getWeatherInfo } from "./utils/weatherCodes";
import "./App.css";

function App() {
  const { weather, loading, error } = useWeather(37.9838, 23.7275); //fix for Athens coordinates 

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const info = getWeatherInfo(weather.current.weatherCode);

  return (
    <main className="app">
      <h1>Athens</h1>
      <p>{info.icon} {info.label}</p>
      <p>{Math.round(weather.current.temperature)}°C</p>
    </main>
  );
}

export default App;
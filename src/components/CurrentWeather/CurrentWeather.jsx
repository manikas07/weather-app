import { getWeatherInfo } from "../../utils/weatherCodes";

export function CurrentWeather({ current }) {
  const info = getWeatherInfo(current.weatherCode);

  return (
    <section className="current-weather">
      <div className="current-main">
        <span className="current-icon">{info.icon}</span>
        <span className="current-temp">{Math.round(current.temperature)}°C</span>
      </div>
      <p className="current-label">{info.label}</p>

      <ul className="current-details">
        <li>Feels like: {Math.round(current.feelsLike)}°C</li>
        <li>Humidity: {current.humidity}%</li>
        <li>Wind: {Math.round(current.windSpeed)} km/h</li>
      </ul>
    </section>
  );
}
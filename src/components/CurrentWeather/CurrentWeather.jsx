import { getWeatherInfo } from "../../utils/weatherCodes";
import "./CurrentWeather.css";

export function CurrentWeather({ current }) {
  const info = getWeatherInfo(current.weatherCode);

  return (
    <section className="current-weather">
      <div className="current-main">
        <div className="current-temp-row">
          <span className="current-icon">{info.icon}</span>
          <span className="current-temp">{Math.round(current.temperature)}°</span>
        </div>
        <p className="current-label">{info.label}</p>
      </div>

      <ul className="current-details">
        <li>
          <span className="detail-label">Feels like</span>
          <span className="detail-value">{Math.round(current.feelsLike)}°</span>
        </li>
        <li>
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{current.humidity}%</span>
        </li>
        <li>
          <span className="detail-label">Wind</span>
          <span className="detail-value">{Math.round(current.windSpeed)} km/h</span>
        </li>
      </ul>
    </section>
  );
}
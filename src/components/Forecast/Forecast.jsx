import { getWeatherInfo } from "../../utils/weatherCodes";
import "./Forecast.css";

function formatDay(dateString) {
  const date = new Date(dateString + "T00:00");
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

export function Forecast({ daily }) {
  return (
    <section className="forecast">
      <h2>7-day forecast</h2>
      <ul className="forecast-list">
        {daily.map((day) => (
          <li key={day.date} className="forecast-day">
            <span className="forecast-name">{formatDay(day.date)}</span>
            <span className="forecast-icon">{getWeatherInfo(day.weatherCode).icon}</span>
            <span className="forecast-temps">
              <strong>{Math.round(day.max)}°</strong>
              <span className="forecast-min">{Math.round(day.min)}°</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
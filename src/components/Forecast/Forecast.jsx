import { getWeatherInfo } from "../../utils/weatherCodes";

function formatDay(dateString) {
  const date = new Date(dateString + "T00:00");
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

export function Forecast({ daily }) {
  return (
    <section className="forecast">
      <h2>7-day forecast</h2>
      <ul className="forecast-list">
        {
        daily.map((day) => (
        <li key={day.date}>
            <span>{formatDay(day.date)}</span>
            <span>{getWeatherInfo(day.weatherCode).icon}</span>
            <span>
            {Math.round(day.max)}° / {Math.round(day.min)}°
            </span>
        </li>
        ))}
      </ul>
    </section>
  );
}
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export async function getWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current:
      "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: 7,
  });


  const response = await fetch(`${FORECAST_URL}?${params}`);

  if (!response.ok) {
    throw new Error("Failed to load weather");
  }

  const data = await response.json();

  const c = data.current;
  const d = data.daily;


  const current = {
    temperature: c.temperature_2m,
    feelsLike: c.apparent_temperature,
    humidity: c.relative_humidity_2m,
    windSpeed: c.wind_speed_10m,
    weatherCode: c.weather_code,
    isDay: c.is_day === 1, // 1 → true, 0 → false
  };

  const daily = d.time.map((date, i) => ({
    date: date,
    max: d.temperature_2m_max[i],
    min: d.temperature_2m_min[i],
    weatherCode: d.weather_code[i],
  }));

  return { current, daily };
}
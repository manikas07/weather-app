const WEATHER_CODES = {
  0: { label: "Clear sky", icon: "☀️", category: "clear" },
  1: { label: "Mainly clear", icon: "🌤️", category: "clear" },
  2: { label: "Partly cloudy", icon: "⛅", category: "cloudy" },
  3: { label: "Overcast", icon: "☁️", category: "cloudy" },
  45: { label: "Fog", icon: "🌫️", category: "fog" },
  48: { label: "Rime fog", icon: "🌫️", category: "fog" },
  51: { label: "Light drizzle", icon: "🌦️", category: "rain" },
  53: { label: "Drizzle", icon: "🌦️", category: "rain" },
  55: { label: "Dense drizzle", icon: "🌧️", category: "rain" },
  61: { label: "Light rain", icon: "🌦️", category: "rain" },
  63: { label: "Rain", icon: "🌧️", category: "rain" },
  65: { label: "Heavy rain", icon: "🌧️", category: "rain" },
  71: { label: "Light snow", icon: "🌨️", category: "snow" },
  73: { label: "Snow", icon: "🌨️", category: "snow" },
  75: { label: "Heavy snow", icon: "❄️", category: "snow" },
  80: { label: "Rain showers", icon: "🌦️", category: "rain" },
  81: { label: "Rain showers", icon: "🌧️", category: "rain" },
  82: { label: "Violent rain showers", icon: "⛈️", category: "rain" },
  95: { label: "Thunderstorm", icon: "⛈️", category: "storm" },
  96: { label: "Thunderstorm with hail", icon: "⛈️", category: "storm" },
  99: { label: "Thunderstorm with hail", icon: "⛈️", category: "storm" },
};


export function getWeatherInfo(code) {
    const info = WEATHER_CODES[code];
    if (info) {
        return info;
    }else {
        return { label: "Unknown", icon: "❓", category: "cloudy" };
    }
}
   
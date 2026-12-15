# My Weather

A small weather app built with React. You search for a city, see the weather right now and for the next 7 days, and save the cities you care about. It also keeps working when you lose your internet connection.

## What it does

- **Search for any city.** If you type in Greek (e.g. "Πάτρα"), you get Greek names back. If you type in English, you get English names.
- **Current weather:** temperature, conditions, "feels like", humidity and wind.
- **7-day forecast** with daily highs and lows, in the city's own local time.
- **Colors that follow the weather.** The background changes with the conditions and with day or night: bright blue on a sunny day, dark blue on a rainy night, and so on.
- **Favorites.** Tap the star to save a city. Your favorites are still there after you close the page.
- **Remembers where you left off.** Next time you open the app, it shows the last city you looked at. The very first time, it shows a short welcome screen.
- **Works offline.** Every time the weather loads, I save a copy in the browser. If the connection drops, you still see the last data, with a note saying how old it is. Your favorite cities are refreshed in the background, so they're ready offline even if you haven't opened them recently. When the connection comes back, everything updates on its own.
- **Works on phones too.** The layout adjusts to any screen size.

## How to run it

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/manikas07/weather-app.git
cd weather-app
npm install
npm run dev
```

Then open the link shown in the terminal (usually http://localhost:5173).

## What I used

- **React** for the interface
- **Vite** to run and build the project
- **Open-Meteo** for the weather and city search. It's free and doesn't need an API key, so there's no secret to hide and no need for a backend.
- **Plain CSS**, one file per component
- **localStorage** (storage built into the browser) for favorites, the last city and the offline copy of the weather

## How the code is organized

```
src/
├── api/          Talking to the weather service, nothing else
├── hooks/        Logic that loads and remembers data (weather, favorites)
├── components/   What you see on screen, each with its own CSS file
├── utils/        Small helper functions (weather codes, colors, storage)
└── App.jsx       Puts all the pieces together
```

## Why I built it this way

**Each part has one job.** The components only show data; they never talk to the API directly. All requests live in `api/`, and the logic of when to load what lives in the hooks. If I ever wanted to switch to a different weather service, I would only change the files in `api/`.

**I turn the API's data into my own simple format.** Open-Meteo uses names like `temperature_2m` and sends the forecast as separate lists. I convert that into plain objects like `{ temperature, isDay }` and one list of days, so the rest of the app doesn't depend on how Open-Meteo shapes its data.

**Saved data first, fresh data right after.** When you open a city, the app shows the saved copy immediately, so you're not staring at an empty page, and then loads fresh data in the background. If loading fails, you keep the saved copy instead of an error.

**It shouldn't break on bad data.** If the API leaves out a field, sends a weather code I don't know, or the saved data in the browser is corrupted, the app falls back to a safe default instead of crashing.

## What I'd add with more time

- A "Use my location" button
- Proper SVG weather icons instead of emoji, so they look the same on every device
- Tests for the `api/` and `utils/` code
- A Docker setup to run the production build

## Credits

Weather and city data from [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0).

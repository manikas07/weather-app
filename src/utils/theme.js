const THEMES = {
  day: {
    clear:  { background: "linear-gradient(180deg, #4facfe, #a8e6ff)", text: "#0b2545" },
    cloudy: { background: "linear-gradient(180deg, #8e9eab, #d7dde8)", text: "#1f2933" },
    rain:   { background: "linear-gradient(180deg, #5b7a99, #9fb3c8)", text: "#0f1c2e" },
    snow:   { background: "linear-gradient(180deg, #d6e4f0, #ffffff)", text: "#1f2933" },
    storm:  { background: "linear-gradient(180deg, #3a4a5c, #6b7b8c)", text: "#f5f7fa" },
    fog:    { background: "linear-gradient(180deg, #b8c1c8, #e2e6e9)", text: "#1f2933" },
  },
  night: {
    clear:  { background: "linear-gradient(180deg, #0f2027, #2c5364)", text: "#e8f1f8" },
    cloudy: { background: "linear-gradient(180deg, #232526, #414345)", text: "#e8eaed" },
    rain:   { background: "linear-gradient(180deg, #141e30, #243b55)", text: "#dbe7f3" },
    snow:   { background: "linear-gradient(180deg, #2c3e50, #4a6278)", text: "#f5f7fa" },
    storm:  { background: "linear-gradient(180deg, #0b0c10, #1f2833)", text: "#e8eaed" },
    fog:    { background: "linear-gradient(180deg, #2b2f33, #4b5157)", text: "#e8eaed" },
  },
};

export function getTheme(isDay, category) {
  const timeOfDay = isDay ? "day" : "night";
  const theme = THEMES[timeOfDay][category];
  if (theme) {
    return theme;
  } else {
    return THEMES[timeOfDay].cloudy;
  }
}
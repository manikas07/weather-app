const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

export async function searchCities(query) {
  if (!query || query.length < 2) {
    return [];
  }

  const language = /[\u0370-\u03FF]/.test(query) ? "el" : "en";

  const params = new URLSearchParams({
    name: query,
    count: 5,
    language: language,
    format: "json",
  });

  const response = await fetch(`${GEOCODING_URL}?${params}`); 

  if (!response.ok) {
    throw new Error("Failed to search cities");
  }
  const data = await response.json();
  if (!data.results) {
      return [];
  }

  return data.results.map((city) => ({
    id: city.id,
    name: city.name,
    country: city.country,
    region: city.admin1,
    latitude: city.latitude,
    longitude: city.longitude
  }));
}
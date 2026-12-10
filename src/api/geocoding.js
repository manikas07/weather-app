const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

export async function searchCities(query) {
  if (!query || query.length < 2) {
    return [];
  }

  const params = new URLSearchParams({
    name: query,
    count: 5,
    language: "en",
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
import { useState } from "react";
import { searchCities } from "../../api/geocoding";

export function SearchBar({ onSelectCity }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault(); // σταματάει το refresh της σελίδας που κάνει η φόρμα
    setError(null);

    try {
      const cities = await searchCities(query);
      setResults(cities);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleSelect(city) {
    onSelectCity(city); // notify App
    setResults([]);     // close list
    setQuery("");       // clear input
  }

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search for a city..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul>
        {results.map((city) => (
          <li key={city.id}>
            <button type="button" onClick={() => handleSelect(city)}>
              {city.name}, {city.region}, {city.country}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
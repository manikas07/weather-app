import { useState } from "react";
import { searchCities } from "../../api/geocoding";

export function SearchBar({ onSelectCity }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);
  async function handleSubmit(event) {
    event.preventDefault(); // σταματάει το refresh της σελίδας που κάνει η φόρμα
    setError(null);
    setSearched(true);

    try {
      const cities = await searchCities(query);
      setResults(cities);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleSelect(city) {
    onSelectCity(city);
    setResults([]);
    setQuery("");
    setSearched(false)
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
      {searched && results.length === 0 && <p>No cities found</p>}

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
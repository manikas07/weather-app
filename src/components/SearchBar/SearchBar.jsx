import { useState } from "react";
import { searchCities } from "../../api/geocoding";
import "./SearchBar.css";

export function SearchBar({ onSelectCity }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);
  const [searching, setSearching] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setSearched(false);   
    setSearching(true);   

    try {
      const cities = await searchCities(query);
      setResults(cities);
      setSearched(true);  
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  }

  function handleSelect(city) {
    onSelectCity(city);
    setResults([]);
    setQuery("");
    setSearched(false);
  }

  return (
    <div className="search-bar">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search for a city..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {searching && <p className="search-message">Searching...</p>}
      {error && <p className="search-message">{error}</p>}
      {searched && results.length === 0 && <p className="search-message">No cities found</p>}
      {results.length > 0 && (
        <ul className="search-results">
        {results.map((city) => (
          <li key={city.id}>
            <button type="button" onClick={() => handleSelect(city)}>
              {city.name}, {city.region}, {city.country}
            </button>
          </li>
        ))}
      </ul>
      )}
    </div>
  );
}
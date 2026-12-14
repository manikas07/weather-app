import "./Favorites.css";

export function Favorites({ favorites, onSelectCity, onRemove }) {
  if (favorites.length === 0) {
    return <p className="favorites-empty">No favorite cities yet. Tap ☆ to add one.</p>;
  }

  return (
    <section className="favorites">
      <ul className="favorites-list">
        {favorites.map((city) => (
          <li key={city.id} className="favorite-chip">
            <button type="button" onClick={() => onSelectCity(city)}>
              {city.name}
            </button>
            <button
              type="button"
              aria-label={`Remove ${city.name} from favorites`}
              onClick={() => onRemove(city.id)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
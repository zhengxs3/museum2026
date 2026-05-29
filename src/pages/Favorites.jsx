import { useEffect, useState } from "react";
import { getFavorites, removeFavorite } from "../utils/favorites";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  function handleRemove(id) {
    removeFavorite(id);
    setFavorites(getFavorites());
  }

  return (
    <div className="container">
      <h1>Mes Favoris</h1>

      <div className="grid">
        {favorites.map((artwork) => (
          <div className="card" key={artwork.objectID}>
            <img
              src={artwork.primaryImageSmall}
              alt={artwork.title}
            />

            <h3>{artwork.title}</h3>

            <button onClick={() => handleRemove(artwork.objectID)}>
              Supprimer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

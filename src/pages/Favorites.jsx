import { useEffect, useState } from "react";
import { getFavorites, removeFavorite } from "../utils/favorites";
import CardFavoris from "../components/CardFavoris";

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
          <CardFavoris
            key={artwork.objectID}
            artwork={artwork}
            onRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  );
}
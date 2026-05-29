import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getArtworkById } from "../api/api";

import {
  addFavorite,
  removeFavorite,
  isFavorite,
} from "../utils/favorites";

export default function Detail() {
  const { id } = useParams();

  const [artwork, setArtwork] = useState(null);

  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    async function fetchArtwork() {
      const data = await getArtworkById(id);

      setArtwork(data);

      setFavorite(isFavorite(data.objectID));
    }

    fetchArtwork();
  }, [id]);

  const handleFavorite = () => {
    if (favorite) {
      removeFavorite(artwork.objectID);

      setFavorite(false);

      alert("Retiré des favoris !");
    } else {
      addFavorite(artwork);

      setFavorite(true);

      alert("Ajouté aux favoris !");
    }
  };

  if (!artwork) {
    return <p>Chargement...</p>;
  }

  return (
    <div className="detail-container">
      <img
        src={artwork.primaryImage}
        alt={artwork.title}
        className="detail-image"
      />

      <div className="detail-info">
        <h1>{artwork.title}</h1>

        <p>
          <strong>Artiste :</strong>{" "}
          {artwork.artistDisplayName || "Inconnu"}
        </p>

        <p>
          <strong>Date :</strong> {artwork.objectDate}
        </p>

        <p>
          <strong>Département :</strong> {artwork.department}
        </p>

        <p>
          <strong>Culture :</strong>{" "}
          {artwork.culture || "Non précisée"}
        </p>

        <button onClick={handleFavorite}>
          {favorite
            ? "Déjà en favoris"
            : "Ajouter aux favoris"}
        </button>
      </div>
    </div>
  );
}
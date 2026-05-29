import { useNavigate } from "react-router-dom";

export default function CardFavoris({ artwork, onRemove }) {
  const navigate = useNavigate();

  return (
    <div className="card" style={{ cursor: "pointer" }}>
      <img
        src={artwork.primaryImageSmall || artwork.primaryImage}
        alt={artwork.title}
        onClick={() => navigate(`/artwork/${artwork.objectID}`)}
      />

      <h3 onClick={() => navigate(`/artwork/${artwork.objectID}`)}>
        {artwork.title}
      </h3>

      <button onClick={() => onRemove(artwork.objectID)}>
        Supprimer
      </button>
    </div>
  );
}
import { useNavigate } from "react-router-dom";

export default function Card({ artwork }) {
  const navigate = useNavigate();

  return (
    <div
      className="card"
      onClick={() => navigate(`/artwork/${artwork.objectID}`)}
      style={{ cursor: "pointer" }}
    >
      {artwork.primaryImageSmall ? (
        <img
          src={artwork.primaryImageSmall}
          alt={artwork.title}
        />
      ) : (
        <div className="no-image">
          Pas d'image
        </div>
      )}

      <h3>{artwork.title}</h3>

      <p>
        {artwork.artistDisplayName || "Artiste inconnu"}
      </p>
    </div>
  );
}
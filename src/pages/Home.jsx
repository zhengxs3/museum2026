import ArtworkCard from "../components/Card";

export default function Home({ artworks, loading }) {
  return (
    <div className="container">
      {loading && <p>Chargement...</p>}

      <div className="grid">
        {artworks
          .filter((artwork) => artwork.primaryImageSmall)
          .map((artwork) => (
            <ArtworkCard
              key={artwork.objectID}
              artwork={artwork}
            />
          ))}
      </div>
    </div>
  );
}
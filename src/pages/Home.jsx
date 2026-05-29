import { useEffect, useState } from "react";
import {
  getAllArtworks,
  getArtworksWithImages,
} from "../api/api";
import Card from "../components/Card";

export default function Home() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("image");
  const [page, setPage] = useState(0);

  const limit = 20;

  useEffect(() => {
    fetchArtworks(filter, page);
  }, [filter, page]);

  const fetchArtworks = async (selectedFilter, currentPage) => {
    try {
      setLoading(true);

      const data =
        selectedFilter === "image"
          ? await getArtworksWithImages(20, currentPage)
          : await getAllArtworks(20, currentPage);

      setArtworks(data);
    } catch (error) {
      console.error("Erreur :", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
    setPage(0);
  };

  return (
    <div className="home-page">
      <div className="flex padding-v-15">
        <select value={filter} onChange={handleFilterChange}>
          <option value="all">All</option>
          <option value="image">Avec image</option>
        </select>

        <div>
          <button className="btn-1"
            onClick={() => setPage(page - 1)}
            disabled={page === 0}
          >
            {"<"}
          </button>

          <span>Page {page + 1}</span>

          <button className="btn-1" onClick={() => setPage(page + 1)}>
            {">"}
          </button>

        </div>
        
      </div>

      {loading ? (
        <h2>Chargement...</h2>
      ) : (
        <div className="grid">
          {artworks.map((artwork) => (
            <Card key={artwork.objectID} artwork={artwork} />
          ))}
        </div>
      )}
    </div>
  );
}
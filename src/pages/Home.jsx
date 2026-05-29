import { useEffect, useState } from "react";
import {
  getAllArtworks,
  getArtworksWithImages,
  searchArtworks,
  getArtworkById,
} from "../api/api";
import Card from "../components/Card";

export default function Home({ query, searchCount }) {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("image");
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(0);

  const limit = 20; 

  useEffect(() => {
    setPage(0);
  }, [searchCount, filter]);

  useEffect(() => {
    fetchArtworks();
  }, [filter, page, searchCount]);

  async function fetchArtworks() {
    try {
      setLoading(true);
      let data = [];

      if (query.trim()) {

        const searchData = await searchArtworks(query, filter === "image");
        const allIds = searchData.objectIDs || [];
        setTotalPages(Math.ceil(searchData.total / limit));

        const results = [];
        let index = page * limit;

        while (results.length < limit && index < allIds.length) {
          const batchIds = allIds.slice(index, index + limit);
          const batch = await Promise.all(
            batchIds.map(id => getArtworkById(id).catch(() => null))
          );

          const validItems = batch.filter(item => {
            if (!item) return false;
            if (filter === "image") return !!item.primaryImageSmall;
            return true;
          });

          results.push(...validItems);
          index += limit;
        }

        data = results.slice(0, limit);

      } else {

        const searchData = filter === "image"
          ? await searchArtworks("painting", true)
          : await searchArtworks("painting", false);

        setTotalPages(Math.ceil(searchData.total / limit));

        data = filter === "image"
          ? await getArtworksWithImages(limit, page)
          : await getAllArtworks(limit, page);
      }

      setArtworks(data);
    } catch (error) {
      console.error("error: ", error);
    } finally {
      setLoading(false);
    }
  }

  function handleFilterChange(e) {
    setFilter(e.target.value);
  }

  return (
    <div className="home-page">
      <div className="filter-pagination">
        <select value={filter} onChange={handleFilterChange}>
          <option value="all">All</option>
          <option value="image">Avec image</option>
        </select>

        <div className="pagination">
          <button className="btn-1" onClick={() => setPage(page - 1)} disabled={page === 0}>
            {"<"}
          </button>
          <span className="padding-h-5">
            Page {page + 1} / {totalPages}
          </span>
          <button className="btn-1" onClick={() => setPage(page + 1)} disabled={page + 1 >= totalPages}>
            {">"}
          </button>
        </div>
      </div>

      {loading ? (
        <h2>Chargement...</h2>
      ) : (
        <div className="grid">
          {artworks.map(artwork => (
            <Card key={artwork.objectID} artwork={artwork} />
          ))}
        </div>
      )}

      <div className="pagination-bottom">
        <button className="btn-1" onClick={() => setPage(page - 1)} disabled={page === 0}>
          {"<"}
        </button>
        <span className="padding-h-5">
          Page {page + 1} / {totalPages}
        </span>
        <button className="btn-1" onClick={() => setPage(page + 1)} disabled={page + 1 >= totalPages}>
          {">"}
        </button>
      </div>
    </div>
  );
}
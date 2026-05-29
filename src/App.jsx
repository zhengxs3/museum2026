import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Header from "./components/Header";
import Favorites from "./pages/Favorites";
import { searchArtworks, getArtworkById } from "./api/api";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [hasImages, setHasImages] = useState(true);
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();

    if (!query.trim()) return;

    setLoading(true);
    setArtworks([]);

    const data = await searchArtworks(query, hasImages);
    const ids = data.objectIDs ? data.objectIDs.slice(0, 20) : [];

    const results = await Promise.all(
      ids.map((id) => getArtworkById(id))
    );

    setArtworks(results);
    setLoading(false);
  }

  return (
    <BrowserRouter>
      <Header
        query={query}
        setQuery={setQuery}
        handleSearch={handleSearch}
        hasImages={hasImages}
        setHasImages={setHasImages}
      />

      <Routes>
        <Route
          path="/"
          element={<Home artworks={artworks} loading={loading} />}
        />
        <Route path="/artwork/:id" element={<Detail />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </BrowserRouter>
  );
}
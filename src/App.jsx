import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Header from "./components/Header";
import Favorites from "./pages/Favorites";

import "./App.css";

export default function App() {

  // 搜索文字
  const [query, setQuery] = useState("");

  // 搜索次数
  const [searchCount, setSearchCount] = useState(0);

  function handleSearch(e) {
    e.preventDefault();

    setSearchCount((prev) => prev + 1);
  }

  return (
    <BrowserRouter>

      <Header
        query={query}
        setQuery={setQuery}
        handleSearch={handleSearch}
      />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              query={query}
              searchCount={searchCount}
            />
          }
        />

        <Route
          path="/artwork/:id"
          element={<Detail />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

      </Routes>

    </BrowserRouter>
  );
}
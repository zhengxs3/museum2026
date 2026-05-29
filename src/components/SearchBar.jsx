import React from "react";
import "./header.css";

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  hasImages,
  setHasImages,
}) {
  return (
    <form onSubmit={onSubmit} className="search-form">
      <div className="google-search-box">

        <div
          className="image-toggle"
          onClick={() =>
            setHasImages(!hasImages)
          }
        >
          {hasImages ? "🖼️" : "🚫"}
        </div>

        <input
          type="text"
          placeholder="Rechercher une oeuvre ..."
          value={value}
          onChange={(e) =>
            onChange(e.target.value)
          }
        />

        <button type="submit">
          🔍
        </button>
      </div>
    </form>
  );
}
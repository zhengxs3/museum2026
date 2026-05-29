import { useNavigate } from "react-router-dom";

import "./header.css";

export default function SearchBar({
  value,
  onChange,
  onSubmit,
}) {

  const navigate = useNavigate();

  return (

    <form className="search-form"
      onSubmit={(e) => {
        onSubmit(e);
        navigate("/");
      }}
    >

      <div className="google-search-box">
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
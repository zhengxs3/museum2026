import { NavLink } from "react-router-dom";
import SearchBar from "./SearchBar";
import "./header.css";

export default function Header(props) {
  return (
    <header className="navbar">
      <nav className="nav-left">
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Accueil
        </NavLink>

        <NavLink to="/favorites" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Favoris
        </NavLink>
      </nav>

      <SearchBar
        value={props.query}
        onChange={props.setQuery}
        onSubmit={props.handleSearch}
        hasImages={props.hasImages}
        setHasImages={props.setHasImages}
      />
    </header>
  );
}
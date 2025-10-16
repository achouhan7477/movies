import { Link } from "react-router-dom";
import "../styles/Navbar.css";
// import ThemeToggler from "./themetoggler";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">🎬 MovieExplorer</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/favourites">Favourites</Link>
      </div>

      {/* <div className="theme-btn">
        <ThemeToggler />
      </div> */}
    </nav>
  );
}

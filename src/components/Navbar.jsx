
import { Link } from "react-router-dom";

function Navbar({ darkMode, toggleTheme }) {
  return (
    <header>
    <nav className="navbar">
      <div className="logo">Timeless Tales Studio<span style={{ color: darkMode ? "rgb(255, 255, 255)" : "#000000" }}>.</span></div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/packages">Packages</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </nav>
    </header>
  );
}

export default Navbar;

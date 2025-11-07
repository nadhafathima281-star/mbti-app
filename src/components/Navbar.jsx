import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "../context/AuthContext";
import { useThemeContext } from "../context/ThemeContext";
import "./Navbar.css";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { mode } = useThemeContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleLinkClick = () => {
    setMenuOpen(false); // auto-close when clicking a link
  };

  return (
    <nav className={`navbar ${mode}`}>
      <h2>
        <Link to="/home" className="navbar-logo" onClick={handleLinkClick}>
          MindMatch
        </Link>
      </h2>

      {/* Hamburger icon (visible on mobile) */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Nav links */}
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link
          to="/quiz"
          onClick={handleLinkClick}
          className={`nav-link ${location.pathname === "/quiz" ? "active" : ""}`}
        >
          Quiz
        </Link>
        <Link
          to="/types"
          onClick={handleLinkClick}
          className={`nav-link ${location.pathname === "/types" ? "active" : ""}`}
        >
          Types
        </Link>
        <Link
          to="/profile"
          onClick={handleLinkClick}
          className={`nav-link ${location.pathname === "/profile" ? "active" : ""}`}
        >
          Profile
        </Link>
        <Link
          to="/about"
          onClick={handleLinkClick}
          className={`nav-link ${location.pathname === "/about" ? "active" : ""}`}
        >
          About
        </Link>
         <Link
          to="/contact"
          onClick={handleLinkClick}
          className={`nav-link ${location.pathname === "/contact" ? "active" : ""}`}
        >
          Contact
        </Link>
      </div>

 <div className={`nav-right  ${menuOpen ? "open" : ""}`}>
        <ThemeToggle />
        {user ? (
          <button className="nav-btn" onClick={() => { handleLogout(); setMenuOpen(false); }}>
            Logout
          </button>
        ) : (
          <Link to="/register" className="nav-btn" onClick={handleLinkClick}>
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
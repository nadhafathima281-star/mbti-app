import React from "react";
import { FaSun, FaMoon } from "react-icons/fa6";
import { useThemeContext } from "../context/ThemeContext";
import "./ThemeToggle.css";

const ThemeToggle = () => {
  const { mode, toggleTheme } = useThemeContext();

  return (
    <button
      className={`theme-toggle-btn ${mode}`}
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {mode === "light" ? (
        <FaSun className="theme-icon sun" />
      ) : (
        <FaMoon className="theme-icon moon" />
      )}
    </button>
  );
};

export default ThemeToggle;
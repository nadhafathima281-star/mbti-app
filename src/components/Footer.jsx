import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin, FaEnvelope } from "react-icons/fa6";
import { useThemeContext } from "../context/ThemeContext";
import "./Footer.css";

const Footer = () => {
  const { mode } = useThemeContext();

  return (
    <footer className={`footer ${mode}`}>
      <div className="footer-content">
        <h2 className="footer-logo">MindMatch</h2>

        <p className="footer-quote">
          "Knowing yourself is the beginning of all wisdom." – Aristotle
        </p>

        <ul className="footer-links">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/quiz">Quiz</Link></li>
          <li><Link to="/types">Types</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>

        <div className="social-icons">
          <a href="#"><FaFacebook /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaLinkedin /></a>
          <a href="mailto:mindmatch@support.com"><FaEnvelope /></a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 MindMatch. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
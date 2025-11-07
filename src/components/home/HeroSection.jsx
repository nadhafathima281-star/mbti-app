import React from "react";
import { useThemeContext } from "../../context/ThemeContext";
import"./HeroSection.css"
import heroImage from "../../assets/hero.svg"
import ThemeToggle from "../ThemeToggle";
import {FaArrowRight} from "react-icons/fa6"
import { useNavigate } from "react-router-dom";

const HeroSection =()=>{
  const{mode,toggleTheme}=useThemeContext();
  const navigate=useNavigate();
  const handleNavigate=()=>{
    navigate("/quiz");
  };
  return(
    <section className={`hero-section ${mode}`}>
     

      <div className="hero-content">
        <div className="text-content">
          <h1>
            Discover Your <span className="highlight">Personality Type</span>
          </h1>
          <p>
            Take our MBTI-based quiz to uncover your unique strengths,
            communication style, and personal growth journey.
          </p>
          <button className={`cta-button ${mode === "dark"?"glow":""}`} onClick={handleNavigate}>Start the Test <FaArrowRight className="arrow-icon" /></button>
        </div>
        <div className="hero-image-container">
          <img src={heroImage} alt="Personality illustration" className="hero-image" />
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
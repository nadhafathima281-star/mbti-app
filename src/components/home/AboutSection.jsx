import React from "react";
import "./AboutSection.css"
import aboutImage from "../../assets/aboutsec.svg"
import { FaArrowRight } from "react-icons/fa6";
import { useThemeContext } from "../../context/ThemeContext";
import { useNavigate } from "react-router-dom";

const AboutSection=()=>{
  const {mode}=useThemeContext();
  const navigate=useNavigate();
  const handleNavigate=()=>{
    navigate("/types");
  }
  return(
    <section className={`about-section ${mode}`}>
      <div className="about-content">
        <div className="about-text">
          <h2>About the <span className="highlight">Test</span></h2>
          <p>Our MBTI-based personality test helps you uncover your unique strengths,
            communication style, and areas of growth. With just a few question, you'll gain
            deep insights into how you think, feel, and interact with the world around you. 
          </p>
          <button className="about-btn" onClick={handleNavigate}>
            Explore Personality Types <FaArrowRight className="arrow-icon"/>
          </button>
        </div>
        <div className="about-image-container">
          <img src={aboutImage} alt="About personality types"
          className="about-image" />
        </div>
      </div>
    </section>
  );
};
export default AboutSection;
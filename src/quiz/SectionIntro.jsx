import { FaArrowRight, FaLightbulb, FaRegClock } from "react-icons/fa6";
import { useThemeContext } from "../context/ThemeContext";
import { FaTasks } from "react-icons/fa";
import "../styles/SectionIntro.css";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";

const SectionIntro = ({ section, onStart }) => {
  const { theme } = useThemeContext();
    const navigate = useNavigate();
    const {index}=useParams();

     const handleStartSection = () => {
    navigate(`/quiz/section/${index}/question/0`);
  };

  // Map icons to the tips
  const tipIcons = [<FaLightbulb />, <FaTasks />, <FaRegClock />];

  if (!section) return null; // render nothing if section is undefined

  return (
  <>
    <section className={`section-intro ${theme}`}>
        <div className="section-container">
          <div className="intro-card fade-in">
            <h2 className="section-title">
              <FaLightbulb className="icon" /> {section.title || "Loading.."}
            </h2>
            <p className="section-description"> {section.description || ""}</p>
    
            <ul className="section-tips">
              {section?.tips?.map((tip, index) => (
                <li key={index}>
                  {tipIcons[index % tipIcons.length]}{tip}  
                </li>
              ))}
            </ul>
    
            <button className="start-btn glow" onClick={handleStartSection}>
              Start Section <FaArrowRight className="arrow" />
            </button>
          </div>
        </div>
        
    </section>
  </>
  );
};

export default SectionIntro;
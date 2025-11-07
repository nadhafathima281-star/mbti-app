import React from "react";
import { useThemeContext } from "../../context/ThemeContext";

const IntroSection=()=>{
    const {theme}=useThemeContext();
    return(
        <section className={`about-section section-1 ${theme}`}>
            <h2>What is <span className="highlight">MBTI?</span></h2>
            <p>
                The Myers-Briggs Type Indicator (MBTI) is a personality assessment
          tool that helps you understand your strengths, communication style.
          decision-making preferences, and how you interact with the world.
          It classifies people into 16 personality types based on four dimensions:
          Extraversion/Introversion, Sensing/Intuition, Thinking/Feeling, and Judging/Perceiving.
        </p>
            <p>
                Understanding your type can improve self-awareness, communication, and personal growth.
            </p>
        </section>
    );
};
export default IntroSection;
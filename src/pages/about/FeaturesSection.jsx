import React from "react";
import { useThemeContext } from "../../context/ThemeContext";

const FeaturesSection=()=>{
    const {theme}=useThemeContext();
    return(
         <section className={`about-section section-3 ${theme}`} id="detailed-features">
          <h2>Discover the <span className="highlight">Benefits of</span> MBTI</h2>
          
          <div className="feature-detail">
            <h3>Accurate Personality Insights</h3>
            <p>
              Our MBTI test is scientifically structured to analyze your responses
              across multiple traits. It provides a deep understanding of what drives 
              your behavior, helping you identify your natural preferences and 
              tendencies
            </p>
          </div>
  
          <div className="feature-detail">
            <h3>Better Communication</h3>
            <p>
              knowing your personality type, allows you to understand how you express
              yourself and interpret others' communication styles. Avoid 
              misunderstandings, strengthen relationships, and collaborate more
              effectively.
            </p>
          </div>
  
          <div className="feature-detail">
            <h3>Personal Growth Tips</h3>
            <p>
              We provide actionable insights for personal development, career guidance,
              strategies to improve weaknesses, and tips to leverage your strengths.
            </p>
          </div>
        </section>
    );
};
export default FeaturesSection;
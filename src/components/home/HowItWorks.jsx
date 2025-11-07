import React from "react";
import "./HowItWorks.css"
import { FaLightbulb, FaUserCheck } from "react-icons/fa6";
import { FaQuestionCircle } from "react-icons/fa";
import { useThemeContext } from "../../context/ThemeContext";

function HowItWorks(){
  const{mode}=useThemeContext();
  return(
    <section className={`howitworks-section ${mode}`}>
      <div className="howitworks-content">
        <div className="how-content">
          <h2>How It <span className="highlight">Works</span></h2>
          <p>Understand yourself better in just a few simple steps!</p>
        </div>
        <div className="steps">
          <div className="step">
            <FaUserCheck className="step-icon"/>
            <h3>1. Take the Test</h3>
            <p>Answer the personality questions honestly and intuitively.</p>
          </div>
          <div className="step">
            <FaQuestionCircle className="step-icon"/>
            <h3>2. Get Your Type</h3>
            <p>Receive your MBTI personality type instantly after completing the quiz.</p>
          </div>
          <div className="step">
            <FaLightbulb className="step-icon"/>
            <h3>3. Discover Insights</h3>
            <p>Explore your strengths, challenges, and how you connect with others.</p>
          </div>
        </div>
      </div> 
    </section>
  );
};
export default HowItWorks;
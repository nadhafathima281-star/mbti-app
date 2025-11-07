
import React from "react";
import { useNavigate } from "react-router-dom";
import { useThemeContext } from "../context/ThemeContext";
import { FaBrain, FaQuestionCircle, FaClock, FaCheckCircle } from "react-icons/fa";
import "../styles/QuizIntro.css";
import { FaArrowRight } from "react-icons/fa6";
import Footer from "../components/Footer";

const QuizIntro = () => {
  const navigate = useNavigate();
  const { mode } = useThemeContext();

  const handleStart = () => {
    navigate("/quiz/section/0");
  };

  return (
   <>
        <section className={`quiz-intro-page ${mode}`}>
          <div className="quiz-intro-container">
            <h1 className="intro-heading">Take the <span className="highlight">MBTI Personality Test</span></h1>
            <p className="intro-subtitle">
              Explore your personality traits and discover insights about your thinking, feeling, and decision-making styles.
            </p>
    
            <div className="info-cards">
              <div className="info-card">
                <div className="card-icon"><FaBrain /></div>
                <h3 className="card-title">Discover Yourself</h3>
                <p className="card-description">
                  Answer fun questions to understand your personality type and preferences.
                </p>
              </div>
    
              <div className="info-card">
                <div className="card-icon"><FaClock /></div>
                <h3 className="card-title">Quick Quiz</h3>
                <p className="card-description">
                  20 questions divided into 4 sections. Takes only 5–7 minutes!
                </p>
              </div>
    
              <div className="info-card">
                <div className="card-icon"><FaQuestionCircle /></div>
                <h3 className="card-title">Honest Answers</h3>
                <p className="card-description">
                  Answer honestly to get the most accurate result.
                </p>
              </div>
    
              <div className="info-card">
                <div className="card-icon"><FaCheckCircle /></div>
                <h3 className="card-title">Instant Result</h3>
                <p className="card-description">
                  Get your unique MBTI type immediately after completing the quiz.
                </p>
              </div>
            </div>
    
            <button className="start-btn glow" onClick={handleStart}>
              Start Quiz <FaArrowRight className="arrow"/>
            </button>
          </div>
          
        </section>
        <Footer/>
   </>
  );
};

export default QuizIntro;
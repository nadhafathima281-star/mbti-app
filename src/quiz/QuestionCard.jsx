import React from "react";
import { useThemeContext } from "../context/ThemeContext";
import "../styles/QuestionCard.css";

const QuestionCard = ({ question, selectedOption, onAnswer }) => {
  const { theme } = useThemeContext();

  if (!question) return null;

  return (
    <div className={`question-card ${theme === "dark" ? "dark" : "light"}`}>
      <h3 className="question-text">{question.question}</h3>
      <div className="options">
        {question.options.map((opt, index) => (
          <button
            key={index}
            className={`option-btn ${selectedOption === opt ? "selected" : ""}`}
            onClick={() => onAnswer(question.id, opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
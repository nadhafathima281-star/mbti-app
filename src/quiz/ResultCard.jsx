import React, { useContext } from "react";
import { useThemeContext } from "../context/ThemeContext";
import "../styles/ResultCard.css";

const ResultCard = ({ result }) => {
  const { theme } = useThemeContext

  if (!result) return null;

  return (
    <div className={`result-card ${theme}`}>
      <div className="result-header">
        {result.image && (
          <img src={result.image} alt={result.type} className="result-image" />
        )}
        <div className="result-title">
          <h2>{result.type} - {result.title}</h2>
          <p>{result.description}</p>
        </div>
      </div>

      <div className="result-section">
        <h3>Traits</h3>
        <ul className="traits-list">
          <li><strong>Mind:</strong> {result.traits.mind}</li>
          <li><strong>Energy:</strong> {result.traits.energy}</li>
          <li><strong>Nature:</strong> {result.traits.nature}</li>
          <li><strong>Tactics:</strong> {result.traits.tactics}</li>
        </ul>
      </div>

      <div className="result-section">
        <h3>Strengths</h3>
        <ul>
          {result.strengths.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
      </div>

      <div className="result-section">
        <h3>Weaknesses</h3>
        <ul>
          {result.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
        </ul>
      </div>

      <div className="result-section">
        <h3>Relationships</h3>
        <p>{result.relationships}</p>
      </div>

      <div className="result-section">
        <h3>Career Paths</h3>
        <p>{result.career_paths}</p>
      </div>

      <div className="result-section">
        <h3>Famous People</h3>
        <ul>
          {result.famous_people.map((f, i) => <li key={i}>{f}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default ResultCard;
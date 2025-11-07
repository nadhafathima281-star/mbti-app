import React, { useEffect, useState } from "react";
import { useThemeContext } from "../context/ThemeContext";
import "./Types.css";
import Footer from "../components/Footer"

function Types() {
  const [types, setTypes] = useState([]);
  const { mode } = useThemeContext();

  useEffect(() => {
    fetch("http://localhost:5001/results")
      .then((res) => res.json())
      .then((data) => setTypes(data))
      .catch((err) => console.error("Error fetching types:", err));
  }, []);

  if (!types.length)
    return <h2 className="loading-text">Loading personality types...</h2>;

  return (
   <>
      <div className={`types-page ${mode}`}>
        <h1 className="types-title">All Personality Types</h1>
  
        <div className="types-grid">
          {types.map((t) => (
            <div key={t.id} className={`type-card ${mode}`}>
              <img src={t.image} alt={t.type} className="type-image" />
  
              <h2 className="type-name">{t.type}</h2>
              <h3 className="type-title">{t.title}</h3>
              <p className="type-description">{t.description}</p>
  
              {t.traits && (
                <div className="type-traits">
                  <p><span>Mind:</span> {t.traits.mind}</p>
                  <p><span>Energy:</span> {t.traits.energy}</p>
                  <p><span>Nature:</span> {t.traits.nature}</p>
                  <p><span>Tactics:</span> {t.traits.tactics}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <Footer/>
   </>
  );
}

export default Types;
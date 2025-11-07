import React from "react";
import "./Testimonials.css";
import { FaQuoteLeft } from "react-icons/fa6";

function Testimonials() {
  const testimonials = [
    {
      name: "Aaron",
      feedback:
        "The MBTI test gave me deep insights into my strengths and personality. The design and experience were amazing!",
      type: "INFJ",
      image: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Daisy",
      feedback:
        "I never understood myself this clearly before. The results felt accurate and truly reflected how I think and behave.",
      type: "ENFP",
      image: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "Ray",
      feedback:
        "Clean interface, quick test, and detailed explanation of each type — definitely worth trying!",
      type: "INTP",
      image: "https://i.pravatar.cc/150?img=8",
    },
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-content">
        <h2>What People Say</h2>
        <p>Real feedback from users who explored their MBTI types</p>

        <div className="testimonial-cards">
          {testimonials.map((t, index) => (
            <div className="testimonial-card" key={index}>
              <div className="testimonial-header">
                <img src={t.image} alt={t.name} className="user-img" />
                <div className="user-info">
                  <h3>{t.name}</h3>
                  <span className="type">{t.type}</span>
                </div>
              </div>

              <FaQuoteLeft className="quote-icon" />
              <p className="feedback">"{t.feedback}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
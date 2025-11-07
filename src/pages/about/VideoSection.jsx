import React from "react";
import { Link } from "react-router-dom";
import { useThemeContext } from "../../context/ThemeContext";


const VideoSection=()=>{
    const {theme}=useThemeContext();
    return(
         <section className={`about-section section-4 ${theme}`}>
          <div className="video-card">
            <div className="video-text">
              <h2>Discover Your <span className="highlight">Personality in Action</span></h2>
              <p>
                Watch this video to see how MBTI works in real life and how
                understanding your type can improve self-awareness, communication,
                and personal growth.
              </p>
              <Link to="/quiz" className="btn ">
              Start Test</Link>
              <div className="video-embed">
                <iframe width="560" height="315" src="https://www.youtube.com/embed/RoQi9Mvqip0?si=Owl6y9024u19T1Bg" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
              </div>
            </div>
          </div>
        </section>
    );
};
export default VideoSection;
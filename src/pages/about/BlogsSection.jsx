import React from "react";
import { Link } from "react-router-dom";
import { useThemeContext } from "../../context/ThemeContext";


const BlogsSection=()=>{
    const {theme}=useThemeContext();
    return(
        <section className={`about-section section-5 ${theme}`}>
          <h2>Explore <span className="highlight">More About</span > MBTI</h2>
          <div className="blogs-grid">
            <div className="blog-card">
              <h3>Understanding Your MBTI Type</h3>
              <p>
                Learn the basics of MBTI and how each personality type perceives the world.
              </p>
              <a href="https://www.verywellmind.com/mbti-types-2795583"
              target="_blank"
              rel="noopener noreferrer"
              className="read-more">Read More</a>
            </div>
              <div className="blog-card">
              <h3>MBTI & Communication</h3>
              <p>
                Practical tips for applying your personality type to relationships and teamwork.
              </p>
              <a href="https://www.16personalities.com/articles"
              target="_blank"
              rel="noopener noreferrer"
              className="read-more">Read More</a>
            </div>
              <div className="blog-card">
              <h3>Using MBTI for Personal Growth</h3>
              <p>
                Discover strategies for self-improvement based on your personality type.
              </p>
              <a href="https://www.psychologyjunkie.com/mbti/"
              target="_blank"
              rel="noopener noreferrer"
              className="read-more">Read More</a>
            </div>
          </div>
          <p className="contact-cta">
            Have questions or want to learn more?{""}
            <Link to="/contact" className="contact-link">
            Contact Us</Link>
          </p>
        </section>
    );
};
export default BlogsSection;
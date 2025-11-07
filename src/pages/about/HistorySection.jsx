import React from "react";
import { useThemeContext } from "../../context/ThemeContext";

const HistorySection=()=>{
    const {theme}=useThemeContext();
    return(
         <section className={`about-section section-2 ${theme}`} >
          <h2><span className="highlight">The Origins of</span> MBTI</h2>
          <p>
            The MBTI was developed by Katharine Cook Briggs and her daughter Isabel Briggs Myers
            during World War II, initially to help people find careers thta matched their personality.
            Over decades, it has become one of the most popular personality assessment tools worldwide.
            
          </p>
          <p>
            <a href="https://en.wikipedia.org/wiki/Myers%E2%80%93Briggs_Type_Indicator" target="_blank" rel="noopener noreferrer" className="wiki-link">
            Read more on Wikipedia</a>
          </p>
        </section>
    );
};
export default HistorySection;
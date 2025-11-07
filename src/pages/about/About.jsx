import React from "react";
import { useThemeContext } from "../../context/ThemeContext";
import "../../styles/About.css"
import Footer from "../../components/Footer";
import IntroSection from "./IntroSection";
import HistorySection from "./HistorySection";
import FeaturesSection from "./FeaturesSection";
import VideoSection from "./VideoSection";
import BlogsSection from "./BlogsSection";

const About=()=>{
  const {theme}=useThemeContext();

  return(
   <>
      <div className={`about-page ${theme}`}>
        <IntroSection/>
        <HistorySection/>
        <FeaturesSection/>
        <VideoSection/>
        <BlogsSection/>
      </div>
      <Footer/>
   </>
  );
};
export default About;
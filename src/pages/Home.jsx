import React ,{useContext} from "react";
import { useThemeContext } from "../context/ThemeContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroSection from "../components/home/HeroSection"
import AboutSection from "../components/home/AboutSection"
import Features from "../components/home/Features"
import HowItWorks from "../components/home/HowItWorks"
import Testimonials from "../components/home/Testimonials"

function Home() {
  const {theme}=useThemeContext();
  return(
    <div className={`home-page ${
      theme==="dark"
      ? "bg-[#0f0f0f] text-white"
      : "bg-[#fafafa] text-gray-900"
    } min-h-screen flex flex-col` }>
      {/* <Navbar/> */}

      {/* maincontent */}
      <main className="flex-grow">
        <HeroSection/>
        <AboutSection/>
        <Features/>
        <HowItWorks/>
        <Testimonials/>
      </main>
      <Footer/>
    </div>
  );
  
}
export default Home;
import React from "react";
import { useThemeContext } from "../../context/ThemeContext";
import "./Features.css"
import { FaBrain,FaComments,FaChartLine, FaArrowRight } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Features=()=>{
    const {mode}=useThemeContext();
    const navigate=useNavigate();
    const handleNavigate=()=>{
        navigate("/about#features-section")
    }
    const features=[
        {
            icon:<FaBrain/>,
            title:"Accurate Personality Insights",
            description:
            "Discover what drives your behavior with scientifially structured MBTI-style questions.",
        },
        {
            icon:<FaComments/>,
            title:"Better Communication",
            description:
            "Understand how you and others express thoughts and emotions to improve teamwork and relationships.",
        },
        {
            icon:<FaChartLine/>,
            title:"Personal Growth Tips",
            description:
            "Gain actionable guidance tailored to your personality type for career and self-development.",
        },
    ];
    const scrollToHowItWorks=()=>{
        const section=document.getElementById("how-it-works");
        if(section){
            section.scrollIntoView({behavior:"smooth"});
        }
    };
    return(
        <section className={`features-section ${mode}`}>
            <div className="features-container">
                <h2>Why Choose <span className="highlight">Our Test?</span></h2>
                <p className="features-subtext">
                    Explore the key benefits of discovering your personality type.
                </p>
                <div className="features-grid">
                    {features.map((feature,index)=>(
                        <div className="feature-card" key={index}>
                            <div className="icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
                <button className="learn-more-btn" onClick={handleNavigate}>Learn More <FaArrowRight className="arrow-icon"/></button>
            </div>
        </section>
    );
};
export default Features;
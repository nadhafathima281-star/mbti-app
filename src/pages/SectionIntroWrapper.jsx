import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { quizData } from "../utils/quizData";
import SectionIntro from "../quiz/SectionIntro";

const SectionIntroWrapper = () => {
  const { index } = useParams(); // id of section from URL
  const navigate = useNavigate();
  const sectionIndex = parseInt(index, 10);

  // Get section data, fallback to first section if invalid
  const section = quizData[sectionIndex] || quizData[0];

  const handleStartSection = () => {
    // Navigate to quiz questions page for this section
    navigate(`/quiz/questions/${sectionIndex}`);
  };

  return <SectionIntro section={section} onStart={handleStartSection} />;
};

export default SectionIntroWrapper;
import React, { useState, useEffect } from "react";
import "../styles/Quiz.css";
import { useThemeContext } from "../context/ThemeContext";
import { useNavigate, useParams } from "react-router-dom";
import { quizData } from "../utils/quizData";
import ProgressBar from "../quiz/ProgressBar";
import QuestionCard from "../quiz/QuestionCard";

const Quiz = ({ currentUser }) => {
  const { index, questionIndex } = useParams();
  const navigate = useNavigate();
  const { theme } = useThemeContext();

  const currentSectionIndex = parseInt(index, 10);
  const section = quizData[currentSectionIndex];
  const questions = section?.questions || [];

  const [currentQuestion, setCurrentQuestion] = useState(parseInt(questionIndex, 10) || 0);
  const [answers, setAnswers] = useState({});
  const totalQuestions = questions.length;

  // -------------------------
  // Helper function to calculate MBTI result
  // -------------------------
  const calculateMBTIResult = (answers) => {
    const traitsCount = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    Object.entries(answers).forEach(([qId, answer]) => {
      if (answer === "Agree" || answer === "Strongly Agree") {
        if (qId % 4 === 1) traitsCount.E++;
        if (qId % 4 === 2) traitsCount.S++;
        if (qId % 4 === 3) traitsCount.T++;
        if (qId % 4 === 0) traitsCount.J++;
      } else {
        if (qId % 4 === 1) traitsCount.I++;
        if (qId % 4 === 2) traitsCount.N++;
        if (qId % 4 === 3) traitsCount.F++;
        if (qId % 4 === 0) traitsCount.P++;
      }
    });

    const type =
      (traitsCount.E >= traitsCount.I ? "E" : "I") +
      (traitsCount.S >= traitsCount.N ? "S" : "N") +
      (traitsCount.T >= traitsCount.F ? "T" : "F") +
      (traitsCount.J >= traitsCount.P ? "J" : "P");

    return type;
  };

  // -------------------------
  // Prevent retake: redirect if user already has result
  // -------------------------
  useEffect(() => {
    const savedResult = localStorage.getItem(`mbtiResult_${currentUser.email}`);
    if (savedResult) {
      navigate("/result");
    }
  }, [currentUser, navigate]);

  // -------------------------
  // Handle answer selection
  // -------------------------
  const handleAnswer = (questionId, option) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  // -------------------------
  // Handle next button click
  // -------------------------
  const handleNext = () => {
    const currentQuestionId = questions[currentQuestion]?.id;
    if (!answers[currentQuestionId]) return;

    if (currentQuestion < totalQuestions - 1) {
      navigate(`/quiz/section/${currentSectionIndex}/question/${currentQuestion + 1}`);
    } else if (currentSectionIndex < quizData.length - 1) {
      navigate(`/quiz/section/${currentSectionIndex + 1}`);
    } else {
      // Last question: Save result in localStorage
      const resultType = calculateMBTIResult(answers);

      const userResult = {
        userId: currentUser.id,
        email: currentUser.email,
        type: resultType,
        answers,
        date: new Date().toISOString(),
      };

      localStorage.setItem(`mbtiResult_${currentUser.email}`, JSON.stringify(userResult));

      navigate("/result");
    }
  };

  // -------------------------
  // Handle previous button click
  // -------------------------
  const handlePrev = () => {
    const currentQuestionId = questions[currentQuestion]?.id;
    if (!answers[currentQuestionId] && currentQuestion > 0) return;

    if (currentQuestion > 0) {
      navigate(`/quiz/section/${currentSectionIndex}/question/${currentQuestion - 1}`);
    } else if (currentSectionIndex >= 0) {
      navigate(`/quiz/section/${currentSectionIndex}`);
    }
  };

  // -------------------------
  // Update current question when route changes
  // -------------------------
  useEffect(() => {
    setCurrentQuestion(parseInt(questionIndex, 10) || 0);
  }, [index, questionIndex]);

  //to redirect to result if already taken the test
useEffect(()=>{
  const savedResult=localStorage.getItem(`mbtiResult_${currentUser.email}`);
  if(savedResult){
    navigate("/result");
  }
},[currentUser,navigate]);


  if (!section) return <h2 className="no-section">Section not found</h2>;

  const isAnswered = !!answers[questions[currentQuestion]?.id];

  return (
    <div className={`quiz-container ${theme === "dark" ? "quiz-dark" : "quiz-light"}`}>
      <h2 className="quiz-title">{section.title}</h2>

      <ProgressBar current={currentQuestion + 1} total={totalQuestions} />
      <QuestionCard
        question={questions[currentQuestion]}
        selectedOption={answers[questions[currentQuestion]?.id]}
        onAnswer={handleAnswer}
      />

      <div className="quiz-navigation">
        <button
          onClick={handlePrev}
          disabled={!answers[questions[currentQuestion]?.id]}
          className={`quiz-btn prev glow${!answers[questions[currentQuestion]?.id] ? "disabled" : ""}`}
        >
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={!answers[questions[currentQuestion]?.id]}
          className={`quiz-btn next glow ${!answers[questions[currentQuestion]?.id] ? "disabled" : ""}`}
        >
          {currentQuestion === totalQuestions - 1
            ? currentSectionIndex === quizData.length - 1
              ? "Finish"
              : "Next Section"
            : "Next"}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
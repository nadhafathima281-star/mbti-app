import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useThemeContext } from "../context/ThemeContext";
import ResultCard from "../quiz/ResultCard";
import { fetchResults } from "../utils/api";
import { sendResultEmail } from "../utils/emailService";
import "../styles/Result.css";

const Result = () => {
  const { user } = useContext(AuthContext);
  const { theme } = useThemeContext();
  const [userResult, setUserResult] = useState(null);
  const [allResults, setAllResults] = useState([]);
  const [emailStatus, setEmailStatus] = useState("");

  // Fetch all MBTI results from API
  useEffect(() => {
    const getResults = async () => {
      const results = await fetchResults();
      setAllResults(results);
    };
    getResults();
  }, []);

  // Load user's saved result from localStorage
  useEffect(() => {
    if (!user || allResults.length === 0) return;

    const savedResult = localStorage.getItem(`mbtiResult_${user.email}`);
    if (savedResult) {
      const parsed = JSON.parse(savedResult);
      const typeResult = allResults.find((r) => r.type === parsed.type);
      setUserResult(typeResult);
    }
  }, [user, allResults]);

  // Send result via email
  const handleSendEmail = async () => {
    if (!userResult || !user) return;

    setEmailStatus("Sending...");

    const res = await sendResultEmail({
      to_name: user.name,
      to_email: user.email,
      mbti_result: `${userResult.type} - ${userResult.title}`,
      // description: userResult.description,
    });

    if (res.success) setEmailStatus("✅ Result sent to your email!");
    else setEmailStatus("❌ Failed to send. Please try again.");
  };

  if (!userResult) return <p className="loading">Loading your result...</p>;

  return (
    <div className={`result-page ${theme}`}>
      <h1 className="result-page-title">Your MBTI Result</h1>

      <ResultCard result={userResult} />

      <div className="email-result-section">
        <button className="btn glow" onClick={handleSendEmail}>
          Send Result to Email
        </button>
        {emailStatus && <p className="email-status">{emailStatus}</p>}
      </div>
    </div>
  );
};

export default Result;
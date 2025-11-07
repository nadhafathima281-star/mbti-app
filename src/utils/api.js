// src/utils/api.js

// Base URL for JSON server
const BASE_URL = "http://localhost:5001";

// Fetch all MBTI results
export const fetchResults = async () => {
  try {
    const res = await fetch(`${BASE_URL}/results`);
    if (!res.ok) throw new Error("Failed to fetch results");
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error in fetchResults:", err);
    return [];
  }
};

// Fetch all users (optional, if needed)
export const fetchUsers = async () => {
  try {
    const res = await fetch(`${BASE_URL}/users`);
    if (!res.ok) throw new Error("Failed to fetch users");
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error in fetchUsers:", err);
    return [];
  }
};

// Fetch all questions (optional, if needed)
export const fetchQuestions = async () => {
  try {
    const res = await fetch(`${BASE_URL}/questions`);
    if (!res.ok) throw new Error("Failed to fetch questions");
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error in fetchQuestions:", err);
    return [];
  }
};
// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  // Register user
  const register = async (FormData) => {
    const res = await fetch("http://localhost:5001/users");
    const users = await res.json();

    const userExists = users.find((u) => u.email === FormData.email);
    if (userExists) {
      alert("User already exists!");
      return false;
    }

    const newUser = { ...FormData };
    await fetch("http://localhost:5001/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    setUser(newUser);
    return true;
  };

  // Login user
  const login = async (FormData) => {
    const res = await fetch("http://localhost:5001/users");
    const users = await res.json();

    const existingUser = users.find(
      (u) =>
        u.email.trim().toLowerCase() === FormData.email.trim().toLowerCase() &&
        u.password === FormData.password
    );

    if (existingUser) {
      setUser(existingUser);
      return true;
    } else {
      alert("Invalid credentials!");
      return false;
    }
  };

  const logout = () => setUser(null);

  // ✅ New: Update user info
  const updateUser = (updatedData) => {
    const newUser = { ...user, ...updatedData };
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook for easier usage
export const useAuth = () => useContext(AuthContext);
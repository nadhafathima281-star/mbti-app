



import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Provider } from "react-redux";
import { store } from "./redux/store";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Quiz from "./pages/Quiz";
import QuizIntro from "./quiz/QuizIntro"; // ✅ new import
import Result from "./pages/Result";
import Types from "./pages/Types";
import Profile from "./pages/Profile";
import About from "./pages/about/About";
import SectionIntroWrapper from "./pages/SectionIntroWrapper";
import Contact from "./pages/Contact";

function AppContent() {
  const location = useLocation();
  const {user: loggedInUser}=useAuth();

  // Hide navbar for login/register pages
  const hideNavbarRoutes = ["/login", "/register"];
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideNavbar && <Navbar />}

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home/>}/>
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact/>}/>

        {/* 🔒 Protected routes */}
        {/* Step 1: QuizIntro (overview) */}
        <Route
          path="/quiz"
          element={
            <ProtectedRoute>
              <QuizIntro />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz/section/:index"
          element={
            <ProtectedRoute>
              <SectionIntroWrapper />
            </ProtectedRoute>
          }
        />

        {/* Step 2: Actual Quiz */}
        <Route
          path="/quiz/section/:index/question/:questionIndex"
          element={
            <ProtectedRoute>
              <Quiz currentUser={loggedInUser} />
            </ProtectedRoute>
          }
        />

        {/* Step 3: Result page */}
        <Route
          path="/result"
          element={
            <ProtectedRoute>
              <Result/>
            </ProtectedRoute>
          }
        />

        {/* Other protected pages */}
        <Route
          path="/types"
          element={
            <ProtectedRoute>
              <Types />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile currentUser={loggedInUser} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Provider store={store}>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </Provider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
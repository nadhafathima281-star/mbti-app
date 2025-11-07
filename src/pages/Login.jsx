


import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Auth.css";


function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [FormData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!FormData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(FormData.email))
      newErrors.email = "Enter a valid email address";
    if (!FormData.password.trim())
      newErrors.password = "Password is required";
    else if (FormData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...FormData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const success = await login(FormData);
    if (success) {
      alert("✅ Login successful!");
      navigate("/");
    } else {
      setErrors({ email: "Invalid email or password" });
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-image">
          <img src="/mbtilogin.jpg"  alt="Login Illustration" />
         
        </div>

        <div className="auth-form" style={{alignItems:"center"}}>
          <h2>Welcome Back</h2>
          <form onSubmit={handleSubmit} noValidate>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={FormData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="error">{errors.email}</p>}

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={FormData.password}
              onChange={handleChange}
            />
            {errors.password && <p className="error">{errors.password}</p>}

            <button type="submit">Login</button>
          </form>

          <p>
            Don’t have an account?{" "}
            <Link to="/register" className="link">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
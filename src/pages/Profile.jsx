// src/pages/Profile.jsx
import React, { useContext, useState } from "react";
import { useThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";
import "../styles/Profile.css";
import Footer from "../components/Footer";

const Profile = () => {
  const { theme } = useThemeContext();
  const { user, updateUser } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    age: user?.age || "",
    gender: user?.gender || "",
  });

  const [editMode, setEditMode] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.age || isNaN(formData.age) || formData.age <= 0)
      newErrors.age = "Enter a valid age";
    if (!["Male", "Female", "Other"].includes(formData.gender))
      newErrors.gender = "Select a gender";
    return newErrors;
  };

  const handleSave = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (updateUser) {
      updateUser(formData); // update context + localStorage
      setEditMode(false);
      setSuccess("Profile updated successfully!");
    } else {
      console.error("updateUser function not found in AuthContext");
    }
  };

  return (
    <>
      <div className={`profile-page ${theme}`}>
        <h1 className="profile-title">My Profile</h1>

        <div className="profile-card">
          {/* Name */}
          <div className="profile-field">
            <label>Name:</label>
            {editMode ? (
              <>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? "error-input" : ""}
                />
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </>
            ) : (
              <span>{formData.name}</span>
            )}
          </div>

          {/* Email */}
          <div className="profile-field">
            <label>Email:</label>
            <span>{formData.email}</span>
          </div>

          {/* Age */}
          <div className="profile-field">
            <label>Age:</label>
            {editMode ? (
              <>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className={errors.age ? "error-input" : ""}
                />
                {errors.age && <span className="error-msg">{errors.age}</span>}
              </>
            ) : (
              <span>{formData.age || "-"}</span>
            )}
          </div>

          {/* Gender */}
          <div className="profile-field">
            <label>Gender:</label>
            {editMode ? (
              <>
                <div className="gender-options">
                  {["Male", "Female", "Other"].map((g) => (
                    <label key={g} className="radio-label">
                      <input
                        type="radio"
                        name="gender"
                        value={g}
                        checked={formData.gender === g}
                        onChange={handleChange}
                      />
                      {g}
                    </label>
                  ))}
                  {errors.gender && <span className="error-msg">{errors.gender}</span>}
                </div>
              </>
            ) : (
              <span>{formData.gender || "-"}</span>
            )}
          </div>

          {/* Buttons */}
          <div className="profile-actions">
            {editMode ? (
              <button className="btn save glow" onClick={handleSave}>
                Save
              </button>
            ) : (
              <button className="btn edit glow" onClick={() => setEditMode(true)}>
                Update Profile
              </button>
            )}
          </div>

          {success && <p className="success-msg">{success}</p>}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Profile;
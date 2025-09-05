import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const allSubjects = ["Math", "Computer", "History", "English"];
const allStudyTimes = ["Morning", "Afternoon", "Evening"];

export default function OnboardingPage() {
  const [subjects, setSubjects] = useState([]);
  const [studyTimes, setStudyTimes] = useState([]);
  const [goals, setGoals] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUser = async () => {
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const { user, preferences } = res.data;

        // Only redirect if onboardingComplete is true
        if (user.onboardingComplete) {
          navigate("/dashboard");
          return;
        }
         setSubjects(preferences?.subjects || []);
      setStudyTimes(preferences?.studyTimes || []);
      setGoals(preferences?.goals || ""); 
      } catch (err) {
        toast.error("Failed to load user data.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token, navigate]);

  const toggleSelection = (value, setter, current) => {
    setter(current.includes(value) ? current.filter((v) => v !== value) : [...current, value]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subjects.length || !studyTimes.length || !goals.trim()) {
      toast.error("Please fill all fields.");
      return;
    }

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/onboarding`,
        { subjects, studyTimes, goals },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Preferences saved!");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Failed to save preferences");
    }
  };

  if (loading) return <p>Loading...</p>;


  const completedSections = [subjects.length > 0, studyTimes.length > 0, goals.trim() !== ""].filter(Boolean).length;
  const progressPercent = (completedSections / 3) * 100;

  const badgeStyle = (selected, color = "#3b82f6") => ({
    padding: "0.5rem 1rem",
    borderRadius: "999px",
    border: `2px solid ${selected ? color : "#d1d5db"}`,
    background: selected ? `${color}33` : "#f9fafb", // light colored background when selected
    cursor: "pointer",
    fontWeight: selected ? 600 : 500,
    transition: "all 0.3s ease",
    transform: selected ? "scale(1.05)" : "scale(1)",
  });

  const cardStyle = {
    background: "#fff",
    padding: "2rem",
    borderRadius: "15px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
    marginBottom: "2rem",
  };

  // Assign different colors for subjects and study times
  const subjectColors = {
    Math: "#f87171",
    Computer: "#60a5fa",
    History: "#facc15",
    English: "#34d399",
  };
  const timeColors = {
    Morning: "#fbbf24",
    Afternoon: "#3b82f6",
    Evening: "#8b5cf6",
    Night: "#ec4899",
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "3rem 1rem",
        minHeight: "100vh",
        background: "#f3f4f6",
      }}
    >
      <form style={{ maxWidth: "600px", width: "100%" }} onSubmit={handleSubmit}>
        <h2 style={{ textAlign: "center", marginBottom: "2rem", color: "#1f2937" }}>
          🎯 Set Your Study Preferences
        </h2>

        {/* Progress Bar */}
        <div style={{ background: "#e5e7eb", borderRadius: "999px", overflow: "hidden", height: "12px", marginBottom: "2rem" }}>
          <div
            style={{
              width: `${progressPercent}%`,
              background: "#3b82f6",
              height: "100%",
              transition: "width 0.3s ease",
            }}
          />
        </div>

        {/* Subjects */}
        <div style={cardStyle}>
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "0.75rem" }}>
            Subjects
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {allSubjects.map((subj) => (
              <div
                key={subj}
                style={badgeStyle(subjects.includes(subj), subjectColors[subj])}
                onClick={() => toggleSelection(subj, setSubjects, subjects)}
              >
                {subj}
              </div>
            ))}
          </div>
        </div>

        {/* Study Times */}
        <div style={cardStyle}>
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "0.75rem" }}>
            Preferred Study Times
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {allStudyTimes.map((time) => (
              <div
                key={time}
                style={badgeStyle(studyTimes.includes(time), timeColors[time])}
                onClick={() => toggleSelection(time, setStudyTimes, studyTimes)}
              >
                {time}
              </div>
            ))}
          </div>
        </div>

        {/* Goals */}
        <div style={cardStyle}>
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "0.75rem" }}>
            Your Goals
          </label>
          <textarea
            rows="4"
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            maxLength={300}
            style={{
              width: "100%",
              padding: "0.75rem",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
              resize: "none",
            }}
            placeholder="Write your study goals here..."
          />
          <small style={{ color: "#6b7280", display: "block", marginTop: "4px" }}>
            {goals.length}/300 characters
          </small>
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "0.75rem",
            background: "#3b82f6",
            color: "#fff",
            fontWeight: "bold",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "1rem",
            transition: "background 0.2s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#2563eb")}
          onMouseOut={(e) => (e.target.style.background = "#3b82f6")}
        >
          Save Preferences
        </button>
      </form>
    </div>
  );
}
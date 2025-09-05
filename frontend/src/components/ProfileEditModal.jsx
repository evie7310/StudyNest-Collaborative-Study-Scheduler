import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  BadgeList,
  BadgeItem,
  RemoveButton,
  PicturePreview,
  FileInput,
} from "./styles/ProfileEditModal.styles";

export default function ProfileEditModal({ isOpen, onClose, refreshProfile }) {
  const token = localStorage.getItem("token");

  const [bio, setBio] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [studyTimes, setStudyTimes] = useState([]);
  const [picture, setPicture] = useState(""); // preview
  const [pictureFile, setPictureFile] = useState(null); // actual file for upload

  const [newSubject, setNewSubject] = useState("");
  const [newStudyTime, setNewStudyTime] = useState("");
  const [goals, setGoals] = useState("");

  // Fetch current profile
  useEffect(() => {
    if (isOpen) {
      axios
        .get(`${process.env.REACT_APP_API_URL}/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          const user = res.data.user || res.data;
          const prefs = res.data.preferences || { subjects: [], studyTimes: [], goals: "" };

          setBio(user.bio || "");
          setPicture(user.picture || "");
          setSubjects(prefs.subjects || []);
          setStudyTimes(prefs.studyTimes || []);
          setGoals(prefs.goals || "");
        })
        .catch((err) => console.error("Failed to fetch profile:", err));
    }
  }, [isOpen, token]);

const handleSave = async () => {
  try {
    // Ensure only valid values are sent
    const allowedSubjects = ["Math", "Computer", "History", "English", "Biology"];
    const allowedStudyTimes = ["🌅 Morning", "☀️ Afternoon", "🌙 Evening"];

    const cleanSubjects = subjects.filter((s) => allowedSubjects.includes(s));
    const cleanStudyTimes = studyTimes.filter((t) => allowedStudyTimes.includes(t));

    // Prepare payload for backend
    const payload = {
      bio,
      preferences: {
        subjects: cleanSubjects,
        studyTimes: cleanStudyTimes,
        goals: goals, 
      },
    };

    const formData = new FormData();
    formData.append("payload", JSON.stringify(payload));
    if (pictureFile) formData.append("picture", pictureFile);

    const res = await axios.put(`${process.env.REACT_APP_API_URL}/users/me`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("Profile updated:", res.data);
    refreshProfile();
    onClose();
  } catch (err) {
    console.error("Update failed:", err.response?.data || err.message);
    alert(err.response?.data?.message || "Failed to update profile.");
  }
};



  const handlePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPictureFile(file);
      const reader = new FileReader();
      reader.onload = () => setPicture(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const addSubject = () => {
    if (newSubject && !subjects.includes(newSubject)) {
      setSubjects([...subjects, newSubject]);
      setNewSubject("");
    }
  };

  const addStudyTime = () => {
    if (newStudyTime && !studyTimes.includes(newStudyTime)) {
      setStudyTimes([...studyTimes, newStudyTime]);
      setNewStudyTime("");
    }
  };

  const removeSubject = (subj) => setSubjects(subjects.filter((s) => s !== subj));
  const removeStudyTime = (time) => setStudyTimes(studyTimes.filter((t) => t !== time));

  if (!isOpen) return null;

  return (
    <ModalOverlay>
      <ModalContent>
        <ModalHeader>Edit Profile</ModalHeader>

        <ModalBody>
          {/* Profile Picture */}
          <label>Profile Picture</label>
          {picture ? (
            <PicturePreview src={picture} alt="Profile Preview" />
          ) : (
            <PicturePreview src="/default-profile.png" alt="Default Profile" />
          )}
          <FileInput type="file" accept="image/*" onChange={handlePictureChange} />

          {/* Bio */}
          <label>Bio</label>
          <Input
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Write something about yourself..."
          />

          

          {/* Subjects */}
          <label>Subjects</label>
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "6px" }}>
            <Input
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              placeholder="Add subject"
            />
            <Button onClick={addSubject}>➕ Add</Button>
          </div>
          <BadgeList>
            {subjects.map((subj) => (
              <BadgeItem key={subj}>
                {subj} <RemoveButton onClick={() => removeSubject(subj)}>✖</RemoveButton>
              </BadgeItem>
            ))}
          </BadgeList>

          {/* Study Times */}
          <label>Study Times</label>
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "6px" }}>
            <select value={newStudyTime} onChange={(e) => setNewStudyTime(e.target.value)}>
              <option value="">Select a study time</option>
              {["🌅 Morning", "☀️ Afternoon", "🌙 Evening"].map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            <Button onClick={addStudyTime}>➕ Add</Button>
          </div>
          <BadgeList>
            {studyTimes.map((time) => (
              <BadgeItem key={time}>
                {time} <RemoveButton onClick={() => removeStudyTime(time)}>✖</RemoveButton>
              </BadgeItem>
            ))}
          </BadgeList>

          <label>Goals</label>
                <Input
              value={goals}
            onChange={(e) => setGoals(e.target.value)}
              placeholder="Set your study goals..."
            />
<small>{goals.length}/300 characters</small>
        </ModalBody>

        <ModalFooter>
          <Button onClick={handleSave}>💾 Save</Button>
          <Button $secondary onClick={onClose}>
            ❌ Cancel
          </Button>
        </ModalFooter>
      </ModalContent>
    </ModalOverlay>
  );
}

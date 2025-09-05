import React, { useState } from "react";
import axios from "axios";
import Modal from "react-modal";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Same modal styles as before
const modalStyles = {
  overlay: {
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 1000,
  },
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    transform: "translate(-50%, -50%)",
    maxHeight: "90vh",
    overflowY: "auto",
    borderRadius: "8px",
    padding: "20px",
    width: "400px",
  },
};

Modal.setAppElement("#root");

export default function GroupSessionModal({ isOpen, onClose, onSessionAdded, userId, session }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: session?.title || "",
    subject: session?.subject || "",
    start: session?.start || "",
    end: session?.end || "",
    participants: session?.participants?.map(p => p.userName).join(",") || "",
  });
  
  const isEdit = !!session;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (isSubmitting) return;
  setIsSubmitting(true);

  const token = localStorage.getItem("token");
  if (!token) {
    toast.error("User not logged in. Please log in again.");
    onClose();
    setIsSubmitting(false);
    return;
  }

  const payload = {
    title: form.title,
    subject: form.subject,
    start: form.start,
    end: form.end,
    createdBy: userId,
    participants: form.participants
      ? form.participants.split(",").map((p) => p.trim())
      : [],
  };

  try {
    if (isEdit) {
      // Edit existing session
      await axios.put(
        `${process.env.REACT_APP_API_URL}/group-sessions/${session._id}`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Group session updated!");
    } else {
      // Create new session
      await axios.post(
        `${process.env.REACT_APP_API_URL}/group-sessions`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Group session added!");
    }

    onSessionAdded();
    onClose();
    setForm({
      title: "",
      subject: "",
      start: "",
      end: "",
      participants: "",
    });
  } catch (error) {
    console.error("Failed to save group session:", error);
    toast.error("Failed to save group session. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Add Group Study Session"
      style={modalStyles}
      shouldCloseOnOverlayClick={!isSubmitting}
    >
      <h2>Add Group Study Session</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
          disabled={isSubmitting}
        />
        <input
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        <label>
          Start Time:
          <input
            type="datetime-local"
            name="start"
            value={form.start}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
        </label>
        <label>
          End Time:
          <input
            type="datetime-local"
            name="end"
            value={form.end}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
        </label>
        <textarea
          name="participants"
          placeholder="Participants (comma-separated usernames)"
          value={form.participants}
          onChange={handleChange}
          disabled={isSubmitting}
          rows={3}
          style={{ resize: "vertical" }}
        />
        <div style={{ display: "flex", gap: "10px", marginTop: "1rem" }}>
          <button type="submit" disabled={isSubmitting} style={{ flex: 1 }}>
            {isSubmitting ? "Saving..." : "Save"}
          </button>
          <button type="button" onClick={onClose} disabled={isSubmitting} style={{ flex: 1 }}>
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}

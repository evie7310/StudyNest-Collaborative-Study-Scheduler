import React, { useState } from "react";
import axios from "axios";
import Modal from "react-modal";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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

export default function SessionModal({ isOpen, onClose, onSessionAdded }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: "",
    subject: "",
    description: "",
    start: "",
    end: "",
    tags: "",
  });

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
      description: form.description,
      start: form.start,
      end: form.end,
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()) : [],
    };

    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/sessions`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Session added successfully!");
      onSessionAdded();
      onClose();
      setForm({
        title: "",
        subject: "",
        description: "",
        start: "",
        end: "",
        tags: "",
      });
    } catch (error) {
      console.error("Failed to save session:", error);
      toast.error("Failed to save session. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Add Personal Study Session"
      style={modalStyles}
      shouldCloseOnOverlayClick={!isSubmitting}
    >
      <h2>Add Personal Study Session</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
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
          required
          disabled={isSubmitting}
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          disabled={isSubmitting}
          rows={3}
          style={{ resize: "vertical" }}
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
        <input
          name="tags"
          placeholder="Tags (comma-separated)"
          value={form.tags}
          onChange={handleChange}
          disabled={isSubmitting}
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

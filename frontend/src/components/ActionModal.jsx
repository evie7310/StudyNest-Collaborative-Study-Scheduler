import React from "react";


const modalOverlayStyle = {
  position: "fixed",
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalContentStyle = {
  background: "white",
  padding: "2rem",
  borderRadius: "8px",
  width: "300px",
  textAlign: "center",
};

const modalButtonStyle = {
  margin: "0.5rem",
  padding: "10px 15px",
  border: "none",
  borderRadius: "4px",
  backgroundColor: "#4f46e5",
  color: "white",
  cursor: "pointer",
};

export default function ActionModal({
  isOpen,
  event,
  onClose,
  onComplete,
  onDelete,
  onRSVP,
  refreshSessions,
  getStatusColor
}) {
  if (!isOpen || !event) return null;

  const isGroup = !!event.participants;
  const currentRSVP = event.rsvpStatus || "pending";

  const handleComplete = () => {
    if (onComplete) onComplete(event);
    if (refreshSessions) refreshSessions();
    onClose();
  };

  const handleDelete = () => {
    if (onDelete) onDelete(event);
    if (refreshSessions) refreshSessions();
    onClose();
  };

  const handleRSVP = (status) => {
    if (onRSVP) onRSVP(event._id, status);
    if (refreshSessions) refreshSessions();
    onClose();
  };

  return (
    <div style={modalOverlayStyle}>
      <div style={modalContentStyle}>
        <h3>{event.title}</h3>
        <p><strong>Session Type:</strong> {isGroup ? "Group" : "Individual"}</p>
        {isGroup && (
          <p>Your RSVP status:{" "}
  <span style={{ color: getStatusColor(event.rsvpStatus) }}>
    {event.rsvpStatus}
  </span></p>
        )}
        <p>Choose an action:</p>

        {!isGroup && (
          <button style={modalButtonStyle} onClick={handleComplete}>
            ✅ Complete
          </button>
        )}

        <button style={modalButtonStyle} onClick={handleDelete}>
          🗑️ Delete
        </button>

        {isGroup && onRSVP && (
          <>
            <button
              style={modalButtonStyle}
              onClick={() => handleRSVP("accepted")}
              disabled={currentRSVP === "accepted"}
            >
              👍 Accept
            </button>
            <button
              style={modalButtonStyle}
              onClick={() => handleRSVP("declined")}
              disabled={currentRSVP === "declined"}
            >
              👎 Decline
            </button>
          </>
        )}

        <button
          style={{
            ...modalButtonStyle,
            marginTop: "1rem",
            backgroundColor: "#ccc",
            color: "#333",
            cursor: "default",
          }}
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

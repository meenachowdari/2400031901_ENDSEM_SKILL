import React from "react";

export default function EventModal({ event, onClose }) {
  if (!event) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>{event.title}</h2>
        <p><b>Date:</b> {event.date}</p>
        <p><b>Venue:</b> {event.venue}</p>
        <p className="details">{event.details}</p>

        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

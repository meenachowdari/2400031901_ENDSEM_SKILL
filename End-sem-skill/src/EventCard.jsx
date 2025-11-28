import React from "react";

export default function EventCard({ event, onClick }) {
  return (
    <div
      style={{
        border: "1px solid #aaa",
        padding: "15px",
        marginBottom: "10px",
        cursor: "pointer",
      }}
      onClick={onClick}
    >
      <h3>{event.title}</h3>
      <p>{event.date}</p>
    </div>
  );
}

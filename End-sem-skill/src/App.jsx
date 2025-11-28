import React, { useState } from "react";
import EventCard from "./EventCard";
import EventModal from "./EventModal";
import "./app.css";

export default function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    { title: "Tech Fest", date: "12 Feb 2025", venue: "Auditorium", details: "A technical event with competitions." },
    { title: "Sports Meet", date: "20 Feb 2025", venue: "Playground", details: "Annual college sports festival." },
    { title: "Cultural Day", date: "28 Feb 2025", venue: "Main Hall", details: "Celebration with music and dance." }
  ];

  return (
    <div className="container">
      <h1 className="heading">Upcoming Events</h1>

      {events.map((e, i) => (
        <EventCard key={i} event={e} onClick={() => setSelectedEvent(e)} />
      ))}

      <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </div>
  );
}

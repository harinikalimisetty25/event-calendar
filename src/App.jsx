import { useState } from "react";
import "./App.css";

function App() {
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const addEvent = () => {
    if (title && date) {
      setEvents([...events, { title, date }]);
      setTitle("");
      setDate("");
    }
  };

  return (
    <div className="container">
      <h1>📅 Event Scheduling Calendar</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={addEvent}>Add Event</button>
      </div>

      <div className="event-list">
        <h2>Scheduled Events</h2>

        {events.length === 0 ? (
          <p>No events scheduled</p>
        ) : (
          events.map((event, index) => (
            <div key={index} className="event">
              <strong>{event.title}</strong>
              <span>{event.date}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
import React, { useEffect, useState } from "react";
import API from "../api";
import "../css/Events.css";
import { useNavigate } from "react-router-dom";

function Events() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [msg, setMsg] = useState("");
  const [bookingSeats, setBookingSeats] = useState(1);

  const loadEvents = async () => {
    try {
      const res = await fetch(`${API}/events`);
      const data = await res.json();
      setEvents(data);
    } catch {
      setMsg("Error loading events");
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // ✅ Redirect to checkout with eventId, seats, price
  const handleBook = (eventId, price) => {
    if (!token) {
      setMsg("Please login to book");
      return;
    }

    navigate(`/checkout?eventId=${eventId}&seats=${bookingSeats}&price=${price}`);
  };

  const categories = Array.from(
    new Set(events.map((e) => e.category).filter(Boolean))
  );

  const filtered = events.filter((ev) => {
    const matchSearch =
      ev.title.toLowerCase().includes(search.toLowerCase()) ||
      (ev.description || "").toLowerCase().includes(search.toLowerCase());

    const matchCategory = !categoryFilter || ev.category === categoryFilter;

    return matchSearch && matchCategory;
  });

  return (
    <div className="events-container">
      <h2 className="events-title">Available Events</h2>

      {msg && <p className="events-msg">{msg}</p>}

      <div className="filter-box">
        <input
          className="events-input"
          placeholder="Search by name or description"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="events-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <div className="seat-box">
          Seats:
          <input
            className="seat-input"
            type="number"
            min="1"
            value={bookingSeats}
            onChange={(e) => setBookingSeats(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 && <p className="no-events">No events found.</p>}

      <div className="events-grid">
        {filtered.map((ev) => (
          <div key={ev._id} className="event-card">
            <h3>{ev.title}</h3>
            <p>{ev.description}</p>

            <p>
              <b>Date:</b>{" "}
              {ev.date ? new Date(ev.date).toLocaleDateString() : "-"}{" "}
              {ev.time && `at ${ev.time}`}
            </p>
            <p><b>Location:</b> {ev.location}</p>
            <p><b>Category:</b> {ev.category || "N/A"}</p>
            <p><b>Price:</b> {ev.price ? `₹${ev.price}` : "Free"}</p>
            <p><b>Available Seats:</b> {ev.availableSeats}</p>

            <button
              className="book-btn"
              onClick={() => handleBook(ev._id, ev.price)}
              disabled={ev.availableSeats <= 0}
            >
              {ev.availableSeats > 0 ? "Book Now" : "Sold Out"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;

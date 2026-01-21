import React, { useEffect, useState } from "react";
import API from "../api";
import "../css/AdminEvents.css";
import { Link } from "react-router-dom";

function AdminEvents() {
  const token = localStorage.getItem("token");

  const [events, setEvents] = useState([]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    availableSeats: "",
    price: "",
    category: "",
  });

  // Load events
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

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create event
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!token) return setMsg("Unauthorized. Please login again.");

    try {
      setLoading(true);
      const res = await fetch(`${API}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          availableSeats: Number(form.availableSeats),
          price: Number(form.price),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMsg("✅ Event created successfully!");
        setForm({
          title: "",
          description: "",
          date: "",
          time: "",
          location: "",
          availableSeats: "",
          price: "",
          category: "",
        });
        loadEvents();
      } else {
        setMsg(data.message || "Failed to create event");
      }
    } catch {
      setMsg("Error creating event");
    } finally {
      setLoading(false);
    }
  };

  // Delete event
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;

    try {
      const res = await fetch(`${API}/events/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (res.ok) {
        setMsg("🗑️ Event deleted");
        loadEvents();
      } else {
        setMsg(data.message || "Delete failed");
      }
    } catch {
      setMsg("Error deleting event");
    }
  };

  return (
    <div className="admin-container">
      <h2>Admin - Create Events</h2>

      <Link to="/admin/users-bookings">
        <button className="users-bookings-btn">
          View Users & Bookings
        </button>
      </Link>

      {msg && <p className="admin-msg">{msg}</p>}

      {/* FORM */}
      <form className="admin-form" onSubmit={handleCreate}>
        <label>Event Title</label>
        <input
          name="title"
          placeholder="Enter Event Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Enter Event Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <label>Time</label>
        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          required
        />

        <label>Location</label>
        <input
          name="location"
          placeholder="Event Location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <label>Available Seats</label>
        <input
          type="number"
          name="availableSeats"
          placeholder="Total Seats"
          value={form.availableSeats}
          onChange={handleChange}
          required
        />

        <label>Ticket Price (₹)</label>
        <input
          type="number"
          name="price"
          placeholder="Ticket Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <label>Category</label>
        <input
          name="category"
          placeholder="Music / Tech / Workshop"
          value={form.category}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Event"}
        </button>
      </form>

      {/* EVENTS LIST */}
      <h3 style={{ marginTop: "20px" }}>All Events</h3>

      {events.length === 0 ? (
        <p>No events created yet.</p>
      ) : (
        events.map((e) => (
          <div key={e._id} className="admin-event-box">
            <div>
              <b>{e.title}</b> <br />
              {e.location} <br />
              Seats: {e.availableSeats}
            </div>
            <button onClick={() => handleDelete(e._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminEvents;

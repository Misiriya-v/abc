import React from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Dashboard</h2>

      <Link to="/admin/add-event">
        <button>Add Event</button>
      </Link>

      <Link to="/admin/events">
        <button style={{ marginLeft: 10 }}>Manage Events</button>
      </Link>
    </div>
  );
}

export default AdminDashboard;

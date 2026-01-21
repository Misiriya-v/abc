import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar({ user, onLogout }) {
  const location = useLocation(); // detect current route

  // Function to return style for active link
  const linkStyle = (path) => ({
    color: location.pathname === path ? "#b51fdbff" : "#fff",
    textDecoration: "none",
    fontWeight: location.pathname === path ? "bold" : "normal",
    paddingBottom: "3px"
  });

  return (
    <nav
      style={{
        padding: "10px 20px",
        background: "#230230ff",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      {/* LEFT SIDE */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        
        {/* BRAND LOGO */}
        <Link to="/home" style={{ textDecoration: "none" }}>
          <span
            style={{
              fontWeight: "bold",
              fontSize: "22px",
              letterSpacing: "3px",
              color: "#ffcc00",
              cursor: "pointer"
            }}
          >
            Eventora
          </span>
        </Link>

        <Link to="/events" style={linkStyle("/events")}>
          Events
        </Link>

        <Link to="/my-bookings" style={linkStyle("/my-bookings")}>
          My Bookings
        </Link>

        <Link to="/profile" style={linkStyle("/profile")}>
          Profile
        </Link>

        {user?.isAdmin && (
          <Link to="/admin/events" style={linkStyle("/admin/events")}>
            Admin Events
          </Link>
        )}
      </div>

      {/* RIGHT BUTTON */}
      <button
        onClick={onLogout}
        style={{
          background: "#f8ebebff",
          border: "darkviolet",
          padding: "6px 12px",
          cursor: "pointer",
          borderRadius: "4px",
          color: "black"
        }}
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;

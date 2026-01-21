import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Events from "./pages/Events";
import MyBookings from "./pages/MyBookings";
import Profile from "./pages/Profile";
import AdminEvents from "./pages/AdminEvents";
import AdminUsersBookings from "./pages/AdminUsersBookings";

// ✅ NEW: Stripe Checkout Page
import Checkout from "./pages/Checkout";

function App() {
  const [auth, setAuth] = useState({
    token: localStorage.getItem("token"),
    user: localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null,
  });

  const handleLogout = () => {
    localStorage.clear();
    setAuth({ token: null, user: null });
  };

  /* ---------------- BEFORE LOGIN ---------------- */
  if (!auth.token) {
    return (
      <Routes>
        <Route path="/" element={<Login setAuth={setAuth} />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    );
  }

  /* ---------------- AFTER LOGIN ---------------- */
  return (
    <>
      <Navbar user={auth.user} onLogout={handleLogout} />

      <div className="app-wrapper">
        <Routes>
          {/* User routes */}
          <Route path="/home" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/profile" element={<Profile />} />

          {/* ✅ NEW: Stripe Checkout Route */}
          <Route path="/checkout" element={<Checkout />} />

          {/* Admin routes */}
          <Route
            path="/admin/events"
            element={
              auth.user?.isAdmin ? <AdminEvents /> : <Navigate to="/home" />
            }
          />
          <Route
            path="/admin/users-bookings"
            element={
              auth.user?.isAdmin ? (
                <AdminUsersBookings />
              ) : (
                <Navigate to="/home" />
              )
            }
          />

          {/* Default */}
          <Route path="*" element={<Navigate to="/home" />} />
        </Routes>
      </div>
    </>
  );
}

export default App;


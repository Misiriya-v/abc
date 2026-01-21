import React, { useEffect, useState } from "react";
import API from "../api";
import "../css/Profile.css";

function Profile() {
  const token = localStorage.getItem("token");
  const [user, setUser] = useState(null);
  const [msg, setMsg] = useState("");

  // Load Profile Data
  const loadProfile = async () => {
    try {
      const res = await fetch(`${API}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setUser(data);
      else setMsg(data.message || "Error loading profile");
    } catch {
      setMsg("Error loading profile");
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  // Handle Input Change
  const handleChange = (e) =>
    setUser({ ...user, [e.target.name]: e.target.value });

  // Handle Profile Update
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/users/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: user.name,
          phone: user.phone,
          location: user.location,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setUser(data);
        setMsg("Profile updated successfully ✅");
      } else {
        setMsg(data.message || "Update failed");
      }
    } catch {
      setMsg("Error updating profile");
    }
  };

  // Loading State
  if (!user) return <div className="profile-loading">Loading...</div>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>My Profile</h2>
        {msg && <p className="profile-message">{msg}</p>}

        <form onSubmit={handleUpdate}>
          <label>Name</label>
          <input
            name="name"
            value={user.name || ""}
            onChange={handleChange}
          />

          <label>Email</label>
          <input value={user.email || ""} disabled />

          <label>Phone</label>
          <input
            name="phone"
            value={user.phone || ""}
            onChange={handleChange}
          />

          <label>Location</label>
          <input
            name="location"
            value={user.location || ""}
            onChange={handleChange}
          />

          <button type="submit" className="profile-btn">
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;


import React, { useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";
import "../css/Register.css";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    password: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.includes("@gmail.com")) {
      setMsg("Email must be a @gmail.com address");
      return;
    }

    if (form.phone.length !== 10 || isNaN(form.phone)) {
      setMsg("Phone number must be 10 digits");
      return;
    }

    try {
      const res = await fetch(`${API}/auth/register`, {   // ✅ FIXED
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setMsg("Registered successfully. You can login now.");
        setForm({
          name: "",
          email: "",
          phone: "",
          location: "",
          password: "",
        });
      } else {
        setMsg(data.message || "Registration failed");
      }
    } catch {
      setMsg("Server error. Try again later.");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="reg-title">Register</h2>

        <form autoComplete="off" onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email (@gmail.com only)" value={form.email} onChange={handleChange} required />
          <input name="phone" placeholder="Phone (10 digits)" value={form.phone} onChange={handleChange} required />
          <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />

          <button type="submit">Register</button>
        </form>

        <p className="msg">{msg}</p>

        <p className="login-link">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;

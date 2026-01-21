// import React, { useState } from "react";
// import API from "../api";
// import { Link, useNavigate } from "react-router-dom";

// function Login({ setAuth }) {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [msg, setMsg] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch(`${API}/auth/login`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });
//       const data = await res.json();
//       if (res.ok && data.token) {
//         localStorage.setItem("token", data.token);
//         localStorage.setItem("user", JSON.stringify(data.user));
//         setAuth({ token: data.token, user: data.user });
//         navigate("/events");
//       } else {
//         setMsg(data.message || "Login failed");
//       }
//     } catch {
//       setMsg("Error logging in");
//     }
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         height: "100vh",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "#f0f2f5",
//       }}
//     >
//       <div
//         style={{
//           background: "#fff",
//           padding: 30,
//           borderRadius: 8,
//           boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
//           width: 350,
//           textAlign: "center",
//         }}
//       >
//         <h2>Login</h2>
//         <form onSubmit={handleSubmit}>
//           <input
//             style={{ width: "100%", padding: 10, margin: "8px 0" }}
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//             required
//           />
//           <input
//             style={{ width: "100%", padding: 10, margin: "8px 0" }}
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={handleChange}
//             required
//           />
//           <button
//             type="submit"
//             style={{ width: "100%", padding: 10, marginTop: 10 }}
//           >
//             Login
//           </button>
//         </form>
//         <p style={{ color: "red" }}>{msg}</p>
//         <p>
//           Don&apos;t have an account? <Link to="/register">Register</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;

// 







import React, { useState } from "react";
import API from "../api";
import { Link, useNavigate } from "react-router-dom";
import "../css/Login.css";  // <-- CSS FILE

function Login({ setAuth }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setAuth({ token: data.token, user: data.user });

        if (data.user.isAdmin) {
        navigate("/admin/events");   // Admin dashboard
      } else { 
        navigate("/home");
      }

      } else {
        setMsg(data.message || "Login failed");
      }
    } catch {
      setMsg("Error logging in");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* <h2>Login</h2> */}

        <h2 className="login-title">Login</h2>


        <form autoComplete="off" onSubmit={handleSubmit}>
          <input
            className="login-input"
            type="email"
            autoComplete="off"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            className="login-input"
            type="password"
            autoComplete="new-password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button className="login-btn" type="submit">
            Login
          </button>
        </form>

        <p className="login-msg">{msg}</p>

        <p className="reg-link">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;

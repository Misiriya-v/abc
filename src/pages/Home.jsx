import React from "react";
import "../css/Home.css";

function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="home-container">
      <div className="home-overlay">
        
        {/* App Title */}
        <h1 className="app-title">Eventora</h1>

        <h2 className="welcome-text">
          Welcome {user?.name} 👋
        </h2>

        <p className="subtitle">
          Discover events • Book tickets • Enjoy experiences
        </p>

        {/* Optional Admin Badge */}
        {/* {user?.isAdmin && (
          <p className="admin-badge">
            Admin Access Enabled
          </p>
        )} */}
      </div>
    </div>
  );
}

export default Home;


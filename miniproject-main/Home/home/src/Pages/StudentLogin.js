import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function StudentLogin() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="login-section">
        <h2>Student Login</h2>
        <p>Enter your account details</p>

        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />

        <button className="forgot">Forgot Password?</button>

        <button
          className="login-btn"
          onClick={() => navigate("/student-dashboard")}
        >
          Login
        </button>
      </div>

      <div className="welcome-section">
        <h1>Welcome</h1>
        <h2>Student Portal</h2>
        <p>Login to continue</p>
        <div className="illustration"></div>
      </div>
    </div>
  );
}

export default StudentLogin;

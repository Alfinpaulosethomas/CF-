import React from "react";
import "../App.css";

function TeacherLogin() {
  return (
    <div className="container">
      {/* Left Login Section */}
      <div className="login-section">
        <h2>Teacher Login</h2>
        <p>Enter your account details</p>

        <input type="text" placeholder="Teacher ID" />
        <input type="password" placeholder="Password" />

        <a href="#" className="forgot">Forgot Password?</a>

        <button className="login-btn">Login</button>

        <p className="signup-text">
          New Teacher? <span>Contact Admin</span>
        </p>
      </div>

      {/* Right Welcome Section */}
      <div className="welcome-section">
        <h1>Welcome to</h1>
        <h2>Teacher Portal</h2>
        <p>Login to manage student complaints</p>

        <div className="illustration"></div>
      </div>
    </div>
  );
}

export default TeacherLogin;

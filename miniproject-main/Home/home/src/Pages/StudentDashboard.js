import React, { useState } from "react";
import "./StudentDashboard.css";

function StudentDashboard() {
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedAuthority, setSelectedAuthority] = useState("");

  return (
    <div className="dashboard-wrapper">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2 className="logo"> Student Portal</h2>

        <ul className="menu">
          <li onClick={() => setActivePage("dashboard")}>Dashboard</li>
          <li onClick={() => setActivePage("lodge")}>Lodge Complaint</li>
          <li onClick={() => setActivePage("mycomplaints")}>My Complaints</li>
          <li onClick={() => setActivePage("feedback")}>Write Feedback</li>
          <li>Profile</li>
          <li className="logout">Logout</li>
        </ul>
      </div>

      {/* CONTENT */}
      <div className="dashboard-content">

        {/* DASHBOARD */}
        {activePage === "dashboard" && (
          <>
            <h1>Welcome, Student 👋</h1>
            <p>Here you can manage your complaints and feedback</p>

            <div className="stats">
              <div className="stat-card">
                <h3>Complaints Raised</h3>
                <span>3</span>
              </div>
              <div className="stat-card">
                <h3>Resolved</h3>
                <span>1</span>
              </div>
              <div className="stat-card">
                <h3>Pending</h3>
                <span>2</span>
              </div>
            </div>
          </>
        )}

        {/* LODGE COMPLAINT (GENERAL) */}
        {activePage === "lodge" && (
          <div className="complaint-form">
            <h1>Lodge Complaint</h1>
            <textarea placeholder="Write your complaint here..." rows="6"></textarea>
            <button className="submit-btn">Submit Complaint</button>
          </div>
        )}

        {/* MY COMPLAINTS – AUTHORITY SELECTION */}
        {activePage === "mycomplaints" && (
          <div>
            <h1>Raise Complaint Against</h1>
            <p>Select the  authority</p>

            <div className="authority-buttons">
              <button onClick={() => setSelectedAuthority("HOD")}>HOD</button>
              <button onClick={() => setSelectedAuthority("CFA")}>CFA</button>
              <button onClick={() => setSelectedAuthority("Faculty")}>Faculty</button>
              <button onClick={() => setSelectedAuthority("Higher Authorities")}>
                Higher Authorities
              </button>
            </div>

            {/* AUTHORITY COMPLAINT FORM */}
            {selectedAuthority && (
              <div className="complaint-form authority-form">
                <h2>Complaint Against {selectedAuthority}</h2>

                <textarea
                  placeholder={`Write your complaint against ${selectedAuthority}...`}
                  rows="6"
                ></textarea>

                <button className="submit-btn">
                  Submit Complaint
                </button>
              </div>
            )}
          </div>
        )}

        {/* WRITE FEEDBACK */}
        {activePage === "feedback" && (
          <div className="complaint-form">
            <h1>Write Feedback</h1>

            <select className="teacher-select">
              <option value="">Select Teacher</option>
              <option>Dr. A. Kumar</option>
              <option>Prof. S. Mehta</option>
              <option>Ms. R. Sharma</option>
              <option>Mr. P. Joseph</option>
              <option>Mrs. N. Iyer</option>
            </select>

            <textarea placeholder="Write your feedback here..." rows="6"></textarea>

            <button className="submit-btn">Submit Feedback</button>
          </div>
        )}

      </div>
    </div>
  );
}

export default StudentDashboard;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import StudentLogin from "./Pages/StudentLogin";
import TeacherLogin from "./Pages/Teacherlogin";
import StudentDashboard from "./Pages/StudentDashboard";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/teacher-login" element={<TeacherLogin />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />

      </Routes>
    </Router>
  );
}

export default App;

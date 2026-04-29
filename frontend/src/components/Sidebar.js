import React from "react";
import { Link } from "react-router-dom";
import { getRole } from "../utils/auth";
import "./Sidebar.css";

function Sidebar() {
  const role = getRole();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/auth";
  };

  return (
    <div className="sidebar">
      <h2>SRMS</h2>

      {role === "admin" && (
        <>
          <Link to="/">Dashboard</Link>
          <Link to="/students">Students</Link>
          <Link to="/subjects">Subjects</Link>
          <Link to="/results">Results</Link>
          <Link to="/add-result">Add Result</Link>
        </>
      )}

      {role === "teacher" && (
        <>
          <Link to="/">Dashboard</Link>
          <Link to="/students">Students</Link>
          <Link to="/results">Results</Link>
          <Link to="/add-result">Add Result</Link>
        </>
      )}

      {role === "student" && (
        <>
          <Link to="/">Dashboard</Link>
          <Link to="/results">My Results</Link>
        </>
      )}

      <button onClick={handleLogout} className="logoutBtn">
        Logout
      </button>
    </div>
  );
}

export default Sidebar;
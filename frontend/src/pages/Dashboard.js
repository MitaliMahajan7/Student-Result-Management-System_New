import React from "react";
import { getRole } from "../utils/auth";

import AdminDashboard from "./AdminDashboard";
import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "./TeacherDashboard";

function Dashboard() {
  <p className="loading">Loading...</p>
  
  const role = getRole();

  if (role === "admin") return <AdminDashboard />;
  if (role === "student") return <StudentDashboard />;
  if (role === "teacher") return <TeacherDashboard />;

  return <h2>Please login first</h2>;
}

export default Dashboard;
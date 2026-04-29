import React from "react";
import Sidebar from "./Sidebar";
import "./Layout.css";

function Layout({ children }) {
  return (
    <div>
      <Sidebar />
      <div className="content">{children}</div>
    </div>
  );
}

export default Layout;
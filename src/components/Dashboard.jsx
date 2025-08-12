import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Student from "./Student";
import "../styles/Dashboard.css";
import "../styles/navbar.css"; // Import navbar styles
import { FaBars } from "react-icons/fa";

const Dashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  const handleLogout = () => {
    alert("Logged out!");
    localStorage.clear();
    window.location.href = "/login"; // or use navigate if using react-router
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    // Optional: Send searchTerm down to Student component if needed
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-navbar">
        <button className="sidebar-toggle-btn" onClick={toggleSidebar}>
          <FaBars size={20} />
        </button>
        <input
          type="text"
          className="dashboard-search"
          placeholder="Search..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-content d-flex">
        <Sidebar isOpen={isSidebarOpen} />
        <div className="flex-grow-1 main-content">
          <Student searchTerm={searchTerm} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

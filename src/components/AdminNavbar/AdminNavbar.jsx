import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { storage } from "../../utils/storage";
import {
  MdDashboard,
  MdQuestionAnswer,
  MdLeaderboard,
  MdLogout,
  MdMenu,
  MdClose,
} from "react-icons/md";
import "./AdminNavbar.css";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    storage.remove("adminLoggedIn");
    navigate("/");
  };

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-logo" onClick={() => navigate("/admin/dashboard")}>
        Evalix <span className="admin-badge">Admin</span>
      </div>

      <button
        className="admin-hamburger"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
      </button>

      <div className={`admin-nav-links ${menuOpen ? "open" : ""}`}>
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) => isActive ? "admin-nav-link active" : "admin-nav-link"}
          onClick={() => setMenuOpen(false)}
        >
          <MdDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/questions"
          className={({ isActive }) => isActive ? "admin-nav-link active" : "admin-nav-link"}
          onClick={() => setMenuOpen(false)}
        >
          <MdQuestionAnswer size={18} />
          Manage Questions
        </NavLink>

        <NavLink
          to="/leaderboard"
          className={({ isActive }) => isActive ? "admin-nav-link active" : "admin-nav-link"}
          onClick={() => setMenuOpen(false)}
        >
          <MdLeaderboard size={18} />
          Leaderboard
        </NavLink>

        <button className="admin-logout-btn" onClick={handleLogout}>
          <MdLogout size={18} />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminNavbar;

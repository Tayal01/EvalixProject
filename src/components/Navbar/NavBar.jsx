import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { storage } from "../../utils/storage";
import { MdMenu, MdClose } from "react-icons/md";
import "../../styles/global.css";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const currentUser = storage.get("currentUser");

  if (location.pathname === "/assesment") return null;

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div
        className="logo"
        onClick={() => {
          navigate("/");
          closeMenu();
        }}
      >
        Evalix
      </div>

      <button
        className="hamburger"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {!currentUser && (
          <>
            <NavLink to="/" onClick={closeMenu}>
              Home
            </NavLink>
            <NavLink to="/leaderboard" onClick={closeMenu}>
              Leaderboard
            </NavLink>
            <NavLink to="/login" onClick={closeMenu}>
              Start Assessment
            </NavLink>
          </>
        )}
        {currentUser && (
          <>
            <NavLink to="/instruction" onClick={closeMenu}>
              Assessment
            </NavLink>
            <NavLink to="/leaderboard" onClick={closeMenu}>
              Leaderboard
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

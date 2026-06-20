import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-left">

          <h2>Evalix</h2>

          <p>
            A modern programming assessment platform designed for
            students, recruiters, and organizations.
          </p>

        </div>

        <div className="footer-right">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/leaderboard">Leaderboard</Link>

          <Link to="/login">Start Assignment</Link>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 Evalix. All Rights Reserved.
      </p>

    </footer>
  );
};

export default Footer;
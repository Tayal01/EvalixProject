import React from "react";
import { useNavigate } from "react-router-dom";
import '../../styles/global.css'
import { FaTrophy, FaMedal } from "react-icons/fa";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-tag">
          Online Programming Assessment Platform
        </span>

        <h1>
          Evaluate Programming Skills
          <br />
          with <span>Evalix</span>
        </h1>

        <p>
          Conduct secure online programming assessments with random
          questions, automatic evaluation, leaderboard and instant
          results.
        </p>

        <div className="hero-buttons">

          <button
            className="primary-btn"
            onClick={() => navigate("/login")}
          >
            Start Assessment
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/leaderboard")}
          >
            View Leaderboard
          </button>

        </div>

      </div>

      <div className="hero-image">

        <div className="hero-card">
          <h2>30+</h2>
          <p>Programming Questions</p>
        </div>

        <div className="hero-card">
          <h2>10</h2>
          <p>Random Questions</p>
        </div>

        <div className="hero-card">
          <h2>60s</h2>
          <p>Per Question</p>
        </div>

        <div className="hero-card">
          <h2>100%</h2>
          <p>Instant Result</p>
        </div>

      </div>

    </section>
  );
};

export default Hero;
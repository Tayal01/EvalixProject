import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { storage } from "../utils/storage";
import { FaTrophy, FaMedal } from "react-icons/fa";
import "../styles/global.css";

const Leaderboard = () => {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("score");
  const leaderboard = storage.get("leaderboard") || [];
  const sorted = [...leaderboard];

  if (sortBy === "score") sorted.sort((a, b) => b.score - a.score);
  if (sortBy === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-card">
        <h1> Leaderboard</h1>
        <div className="sort-container">
          <label htmlFor="sort">Sort By:</label>
          <select id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="score">Score</option>
            <option value="name">Name</option>
          </select>
        </div>

        {leaderboard.length === 0 ? (
          <p style={{ textAlign: "center", color: "#94a3b8", padding: "40px 0" }}>
            No records yet. Be the first to take the assessment!
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((user, index) => (
                  <tr key={user.email}>
                    <td>
                      {index === 0 ? <FaTrophy className="gold" /> :
                       index === 1 ? <FaMedal className="silver" /> :
                       index === 2 ? <FaMedal className="bronze" /> :
                       index + 1}
                    </td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td><strong>{user.score}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="leaderboard-actions">
          <button className="home-btn" onClick={() => navigate("/")}>
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;

import React from "react";
import { useNavigate } from "react-router-dom";
import { storage } from "../../utils/storage";
import { FaTrophy, FaMedal } from "react-icons/fa";

const LeaderboardPreview = () => {
  const navigate = useNavigate();

  const leaderboard = storage.get("leaderboard") || [];

  const topUsers = [...leaderboard]
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return (
    <section className="leaderboard-preview">
      <div className="section-title">
        <h2>Top Performers</h2>

        <p>See the highest scoring candidates on Evalix.</p>
      </div>

      <div className="leaderboard-grid">
        {topUsers.length === 0 ? (
          <div className="empty-board">
            <h3>No Attempts Yet</h3>

            <p>Be the first to appear on the leaderboard.</p>
          </div>
        ) : (
          topUsers.map((user, index) => (
            <div key={user.email} className="leader-card">
              <div className="leader-icon">
                {index === 0 ? (
                  <FaTrophy className="gold" />
                ) : (
                  <FaMedal className={index === 1 ? "silver" : "bronze"} />
                )}
              </div>

              <h3>{user.name}</h3>

              <p>{user.email}</p>

              <span>{user.score} / 10</span>
            </div>
          ))
        )}
      </div>

      <button className="primary-btn" onClick={() => navigate("/leaderboard")}>
        View Full Leaderboard
      </button>
    </section>
  );
};

export default LeaderboardPreview;

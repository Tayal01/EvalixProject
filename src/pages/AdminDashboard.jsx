import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { storage } from "../utils/storage";
import questionsData from "../data/questions";
import {
  MdQuestionAnswer,
  MdCode,
  MdPeople,
  MdListAlt,
  MdManageSearch,
  MdLeaderboard,
  MdLogout,
} from "react-icons/md";
import "../styles/global.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    let stored = storage.get("questions");
    if (!stored) {
      storage.set("questions", questionsData);
      stored = questionsData;
    }
    setQuestions(stored);
  }, []);

  const mcqCount = questions.filter((q) => q.type === "mcq").length;
  const codingCount = questions.filter((q) => q.type === "coding").length;
  const leaderboard = storage.get("leaderboard") || [];

  const handleLogout = () => {
    storage.remove("adminLoggedIn");
    navigate("/");
  };

  return (
    <div className="admin-page-wrapper">
      <h1 className="admin-title">Admin Dashboard</h1>
      <p className="admin-subtitle">Welcome back, Admin. Here is an overview of Evalix.</p>

      <div className="admin-stats-grid">
        <div className="stat-card">
          <MdListAlt className="stat-icon-svg" size={32} />
          <span className="stat-value">{questions.length}</span>
          <span className="stat-label">Total Questions</span>
        </div>
        <div className="stat-card green">
          <MdQuestionAnswer className="stat-icon-svg green-icon" size={32} />
          <span className="stat-value">{mcqCount}</span>
          <span className="stat-label">MCQ Questions</span>
        </div>
        <div className="stat-card orange">
          <MdCode className="stat-icon-svg orange-icon" size={32} />
          <span className="stat-value">{codingCount}</span>
          <span className="stat-label">Coding Questions</span>
        </div>
        <div className="stat-card purple">
          <MdPeople className="stat-icon-svg purple-icon" size={32} />
          <span className="stat-value">{leaderboard.length}</span>
          <span className="stat-label">Students Attempted</span>
        </div>
      </div>

      <div className="admin-actions-grid">
        <div className="action-card" onClick={() => navigate("/admin/questions")}>
          <MdManageSearch className="action-icon-svg" size={40} />
          <h3>Manage Questions</h3>
          <p>Add, edit or delete assessment questions</p>
        </div>
        <div className="action-card" onClick={() => navigate("/leaderboard")}>
          <MdLeaderboard className="action-icon-svg" size={40} />
          <h3>View Leaderboard</h3>
          <p>See student rankings and scores</p>
        </div>
        <div className="action-card danger" onClick={handleLogout}>
          <MdLogout className="action-icon-svg danger-icon" size={40} />
          <h3>Logout</h3>
          <p>Sign out of the admin panel</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

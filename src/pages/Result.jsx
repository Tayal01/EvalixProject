import React from 'react';
import { storage } from '../utils/storage';
import { useNavigate } from 'react-router-dom';
import '../styles/global.css';

const Result = () => {
  const navigate = useNavigate();
  const result = storage.get("result");

  if (!result) {
    return (
      <div className="result-page">
        <div className="result-card">
          <h2>No Result Found</h2>
          <button onClick={() => navigate("/")}>Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="result-page">
      <div className="result-card">
        <h1>Assessment Result</h1>
        <h2>{result.name}</h2>
        <p> {result.email}</p>
        <p> {result.submittedAt}</p>
        <hr />
        <h3>Score: <span style={{ color: "#2563eb" }}>{result.score} / {result.total}</span></h3>
        <h3>Correct: {result.correct}</h3>
        <h3> Wrong: {result.wrong}</h3>
        <h3> Total: {result.total}</h3>
        <button onClick={() => navigate("/leaderboard")}>View Leaderboard</button>
        <button style={{ marginTop: "10px", background: "#64748b" }} onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    </div>
  );
};

export default Result;

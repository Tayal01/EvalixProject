import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/global.css';
import defaultQuestions from '../data/defaultQuestion';
import randomQuestions from '../utils/randomQuestion';
import { storage } from '../utils/storage';

const Instruction = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    const currentUser = storage.get("currentUser");
    const storedQuestions = storage.get("questions") || [];
    const questionBank = storedQuestions.length > 0 ? storedQuestions : defaultQuestions;
    const selectedQuestions = randomQuestions(questionBank);

    storage.set("activeAssessment", {
      email: currentUser.email,
      started: true,
      currentQuestion: 0,
      remainingTime: 59,
      answers: {},
      selectedQuestions,
    });

    navigate("/assesment");
  };

  return (
    <div className="instruction-page">
      <div className="instruction-card">
        <h1>Assessment Instructions</h1>
        <p className="welcome">
          Welcome to <strong>Evalix Programming Assessment</strong>
        </p>
        <ul className="instruction-list">
          <li>Total Questions: <strong>10</strong></li>
          <li>Time Per Question: <strong>1 Minute</strong></li>
          <li>Total Marks: <strong>10</strong></li>
          <li>Questions are randomly selected.</li>
          <li>Assessment contains MCQs and Coding Questions.</li>
          <li>Your progress is automatically saved.</li>
          <li>Once submitted, you cannot attempt again.</li>
          <li>Your score will appear on the leaderboard.</li>
        </ul>
        <button className="start-btn" onClick={handleStart}>
          Start Assessment
        </button>
      </div>
    </div>
  );
};

export default Instruction;

import React from "react";
import { useEffect, useState } from "react";
import { storage } from "../utils/storage";
import "../styles/global.css";

import { useNavigate } from "react-router-dom";

const Assesment = () => {
  const navigate = useNavigate();
  const [assesment, setAssesment] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(59);

  useEffect(() => {
    const data = storage.get("activeAssessment");

    if (!data) {
      console.log("No active assessment found");
      return;
    }

    setAssesment(data);
    setCurrentQuestionIndex(data.currentQuestion || 0);
    setTimeLeft(data.remainingTime ?? 59);
    setAnswers(data.answers || {});
  }, []);

  useEffect(() => {
    if (!assesment) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }

        const newTime = prev - 1;

        const updatedAssesment = {
          ...assesment,
          remainingTime: newTime,
        };

        storage.set("activeAssessment", updatedAssesment);
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentQuestionIndex, assesment]);

 useEffect(() => {
  if (timeLeft !== 0) return;
  if (!assesment) return;

  if (currentQuestionIndex < assesment.selectedQuestions.length - 1) {
    handleNext();
  } else {
    handleSubmit();
  }
}, [timeLeft, assesment]);


  if (
    !assesment ||
    !assesment.selectedQuestions ||
    assesment.selectedQuestions.length === 0
  ) {
    return (
      <div>
        <h2>No assessment found!</h2>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    );
  }
  const question = assesment.selectedQuestions[currentQuestionIndex];
  const handleAnswer = (value) => {
    const updatedAnswers = {
      ...answers,
      [question.id]: value,
    };

    setAnswers(updatedAnswers);

    const updatedAssesment = {
      ...assesment,
      answers: updatedAnswers,
      currentQuestion: currentQuestionIndex,
      remainingTime: 59,
    };

    setAssesment(updatedAssesment);
    storage.set("activeAssessment", updatedAssesment);
  };

  const handleNext = () => {
    if (currentQuestionIndex < assesment.selectedQuestions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;

      setCurrentQuestionIndex(nextIndex);
      setTimeLeft(59);

      const updatedAssesment = {
        ...assesment,
        currentQuestion: nextIndex,
      };

      setAssesment(updatedAssesment);
      storage.set("activeAssessment", updatedAssesment);
    }
  };
const handleSubmit = () => {
  let correct = 0;
  let wrong = 0;

  assesment.selectedQuestions.forEach((question) => {
    const answer = answers[question.id];

    if (question.type === "mcq") {
      if (answer === question.correctAnswer) {
        correct++;
      } else {
        wrong++;
      }
    } else {
      // Coding Question
      if (answer && answer.trim() !== "") {
        correct++;
      } else {
        wrong++;
      }
    }
  });

  const result = {
    name: storage.get("currentUser").name,
    email: storage.get("currentUser").email,
    score: correct,
    correct,
    wrong,
    total: assesment.selectedQuestions.length,
    submittedAt: new Date().toLocaleString(),
  };

  // Save Result
  storage.set("result", result);

  // Save Leaderboard
  const leaderboard = storage.get("leaderboard") || [];
  leaderboard.push(result);
  leaderboard.sort((a, b) => b.score - a.score);
  storage.set("leaderboard", leaderboard);

  // Save Attempted Users
  const attemptedUsers = storage.get("attemptedUsers") || [];
  attemptedUsers.push({
    name: result.name,
    email: result.email,
    score: result.score,
    attempted: true,
    completedAt: result.submittedAt,
  });

  storage.set("attemptedUsers", attemptedUsers);

  // Remove Active Assessment
  storage.remove("activeAssessment");
  storage.remove("currentUser");

  navigate("/result");
};

  return (
    <div className="assesment-page">
      <div className="assesment-card">
        <div className="question-palette">
          <h3></h3>

          {assesment.selectedQuestions.map((item, index) => {
            let btnClass = "palette-btn";

            if (currentQuestionIndex === index) {
              btnClass += " current";
            } else if (answers[item.id]) {
              btnClass += " answered";
            }

            return (
              <button
                key={item.id}
                className={btnClass}
                disabled={index !== currentQuestionIndex}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
        <div className="assesment-header">
          <div className="progress-container">
            <div
              className="progress-bar"
              style={{
                width: `${
                  ((currentQuestionIndex + 1) /
                    assesment.selectedQuestions.length) *
                  100
                }%`,
              }}
            ></div>
          </div>

          <p className="progress-text">
            {currentQuestionIndex + 1} of {assesment.selectedQuestions.length}{" "}
            Questions
          </p>
          {/* <h2>
            Question {currentQuestionIndex + 1} /{" "}
            {assesment.selectedQuestions.length}
          </h2> */}

          <div className="timer">
            {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
            {String(timeLeft % 60).padStart(2, "0")}
          </div>
        </div>
        <hr />

        <h3 className="question-title">{question.question}</h3>

        {question.type === "mcq" ? (
          <div className="options">
            {question.options.map((option, index) => (
              <label key={index}>
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={option}
                  checked={answers[question.id] === option}
                  onChange={() => handleAnswer(option)}
                />
                {option}{" "}
              </label>
            ))}
          </div>
        ) : (
          <textarea
            rows="10"
            placeholder="Write your code here..."
            value={answers[question.id] || ""}
            onChange={(e) => handleAnswer(e.target.value)}
          />
        )}
        <div className="btn-group">
          {/* <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
          >
            Previous
          </button> */}

          {currentQuestionIndex === assesment.selectedQuestions.length - 1 ? (
            <button onClick={handleSubmit}>Submit Assessment</button>
          ) : (
            <button onClick={handleNext}> Next</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Assesment;

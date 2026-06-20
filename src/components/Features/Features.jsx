import React from "react";
import {
    FaClipboardList,
    FaStopwatch,
    FaLaptopCode,
    FaTrophy
} from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaClipboardList/>,
      title: "Random Questions",
      description:
        "Every candidate receives a unique set of questions for a fair assessment.",
    },
    {
      icon: <FaStopwatch/>,
      title: "Time Based Test",
      description:
        "Each question has a timer to simulate real interview conditions.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Coding Challenges",
      description:
        "Solve programming problems and improve your coding skills.",
    },
    {
      icon: <FaTrophy/>,
      title: "Leaderboard",
      description:
        "Compare your performance with other candidates instantly.",
    },
  ];

  return (
    <section className="features">
      <div className="section-title">
        <h2>Why Choose Evalix?</h2>
        <p>
          Everything you need to conduct a smooth and professional programming
          assessment.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((item, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{item.icon}</div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
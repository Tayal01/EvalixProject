import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { storage } from "../utils/storage";
import "../styles/global.css";

const EMPTY_FORM = {
  question: "",
  type: "mcq",
  difficulty: "easy",
  options: ["", "", "", ""],
  correctAnswer: "",
  description: "",
};

const ManageQuestions = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState(storage.get("questions") || []);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  /* ---- helpers ---- */
  const openAdd = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setErrors({});
    setShowModal(true);
  };

  const openEdit = (q) => {
    setForm({
      question: q.question || "",
      type: q.type || "mcq",
      difficulty: q.difficulty || "easy",
      options: q.options ? [...q.options] : ["", "", "", ""],
      correctAnswer: q.correctAnswer || "",
      description: q.description || "",
    });
    setEditingId(q.id);
    setErrors({});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setErrors({});
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleOptionChange = (index, value) => {
    const updated = [...form.options];
    updated[index] = value;
    setForm((prev) => ({ ...prev, options: updated }));
  };

  const validate = () => {
    const e = {};
    if (!form.question.trim()) e.question = "Question text is required.";
    if (form.type === "mcq") {
      const filled = form.options.filter((o) => o.trim());
      if (filled.length < 2) e.options = "Please fill at least 2 options.";
      if (!form.correctAnswer) e.correctAnswer = "Select the correct answer.";
    }
    if (form.type === "coding" && !form.description?.trim())
      e.description = "Problem description is required.";
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    let updated;
    if (editingId !== null) {
      updated = questions.map((q) =>
        q.id === editingId ? { ...q, ...form } : q
      );
    } else {
      const newQ = {
        id: Date.now(),
        ...form,
        options: form.type === "mcq" ? form.options.filter((o) => o.trim()) : undefined,
      };
      updated = [...questions, newQ];
    }

    setQuestions(updated);
    storage.set("questions", updated);
    closeModal();
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this question?")) return;
    const updated = questions.filter((q) => q.id !== id);
    setQuestions(updated);
    storage.set("questions", updated);
  };

  const diffBadge = (d) => {
    if (d === "easy") return "badge badge-easy";
    if (d === "medium") return "badge badge-medium";
    return "badge badge-hard";
  };

  return (
    <>
      {/* Page */}
      <div className="manage-page-wrapper">
        <div className="manage-page-header">
          <div className="manage-page-title-group">
            <button className="back-btn" onClick={() => navigate("/admin/dashboard")}>
              ← Back
            </button>
            <h2 className="manage-title">Manage Questions</h2>
            <span style={{ color: "#94a3b8", fontSize: "14px" }}>
              ({questions.length} total)
            </span>
          </div>
          <button className="add-btn" onClick={openAdd}>
            + Add Question
          </button>
        </div>

        {questions.length === 0 ? (
          <div className="no-questions">
            <div style={{ fontSize: "48px" }}>📭</div>
            <p>No questions yet. Click "Add Question" to get started.</p>
          </div>
        ) : (
          <div className="questions-list">
            {questions.map((q, i) => (
              <div className="question-item" key={q.id}>
                <div className="question-item-header">
                  <h3>{i + 1}. {q.question}</h3>
                </div>
                <div className="question-badges">
                  <span className="badge badge-type">{q.type?.toUpperCase()}</span>
                  <span className={diffBadge(q.difficulty)}>
                    {q.difficulty}
                  </span>
                  {q.type === "mcq" && q.correctAnswer && (
                    <span className="badge" style={{ background: "#f0fdf4", color: "#15803d" }}>
                      ✓ {q.correctAnswer}
                    </span>
                  )}
                </div>
                <div className="question-actions">
                  <button className="edit-btn" onClick={() => openEdit(q)}>
                     Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(q.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="modal-box">
            <div className="modal-header">
              <h2>{editingId ? "Edit Question" : "Add New Question"}</h2>
              <button className="modal-close" onClick={closeModal}>×</button>
            </div>

            {/* Question Text */}
            <div className="form-group">
              <label>Question *</label>
              <textarea
                rows={3}
                placeholder="Enter your question here..."
                value={form.question}
                onChange={(e) => handleChange("question", e.target.value)}
              />
              {errors.question && <p className="input-error">{errors.question}</p>}
            </div>

            {/* Type & Difficulty */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div className="form-group">
                <label>Type *</label>
                <select value={form.type} onChange={(e) => handleChange("type", e.target.value)}>
                  <option value="mcq">MCQ</option>
                  <option value="coding">Coding</option>
                </select>
              </div>
              <div className="form-group">
                <label>Difficulty *</label>
                <select value={form.difficulty} onChange={(e) => handleChange("difficulty", e.target.value)}>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            {/* MCQ Options */}
            {form.type === "mcq" && (
              <>
                <div className="form-group">
                  <label>Options *</label>
                  <div className="options-grid">
                    {["A", "B", "C", "D"].map((letter, idx) => (
                      <div className="option-input-row" key={idx}>
                        <span className="option-letter">{letter}</span>
                        <input
                          type="text"
                          placeholder={`Option ${letter}`}
                          value={form.options[idx]}
                          onChange={(e) => handleOptionChange(idx, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                  {errors.options && <p className="input-error">{errors.options}</p>}
                </div>

                <div className="form-group">
                  <label>Correct Answer *</label>
                  <div className="correct-answer-row">
                    {form.options.filter((o) => o.trim()).map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`correct-option-btn ${form.correctAnswer === opt ? "selected" : ""}`}
                        onClick={() => handleChange("correctAnswer", opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {errors.correctAnswer && <p className="input-error">{errors.correctAnswer}</p>}
                </div>
              </>
            )}

            {/* Coding Description */}
            {form.type === "coding" && (
              <div className="form-group">
                <label>Problem Description *</label>
                <textarea
                  rows={5}
                  placeholder="Describe the coding problem, expected input/output..."
                  value={form.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                />
                {errors.description && <p className="input-error">{errors.description}</p>}
              </div>
            )}

            <div className="modal-footer">
              <button className="cancel-btn" onClick={closeModal}>Cancel</button>
              <button className="save-btn" onClick={handleSave}>
                {editingId ? "Save Changes" : "Add Question"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ManageQuestions;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { storage } from "../utils/storage";
import "../styles/global.css";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = user.name.trim();
    const email = user.email.trim().toLowerCase();

    if (email === "admin@evalix.com") {
      storage.set("adminLoggedIn", true);
      navigate("/admin/dashboard");
      return;
    }

    const newErrors = { name: "", email: "" };
    if (!name) newErrors.name = "Name is required";
    if (!email) newErrors.email = "Email is required";
    setErrors(newErrors);
    if (newErrors.name || newErrors.email) return;

    const attemptedUsers = storage.get("attemptedUsers") || [];
    const existing = attemptedUsers.find((u) => u.email === email);
    if (existing) { toast.error("Email already submitted!"); return; }

    storage.set("currentUser", { name, email });
    navigate("/instruction");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Welcome Back</h1>
        <p>Login to start your programming assessment.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={user.name}
            onChange={handleChange}
          />
          {errors.name && <p className="input-error">{errors.name}</p>}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={user.email}
            onChange={handleChange}
          />
          {errors.email && <p className="input-error">{errors.email}</p>}
          <button type="submit">Start Assessment</button>
        </form>
      </div>
    </div>
  );
};

export default Login;

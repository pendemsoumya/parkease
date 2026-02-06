import React, { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    // Check if email already exists
    const existingUser = localStorage.getItem(email);
    if (existingUser) {
      setError("Email already registered. Please login instead.");
      return;
    }

    // Save user
    const userData = {
      name,
      email,
      password, // In real app, hash this on backend
    };
    localStorage.setItem(email, JSON.stringify(userData));

    alert("✅ Registration successful! You can now login.");
    // Redirect to login
    window.location.href = "/login";
  };

  return (
    <div className="auth-page">
      <h2>Register</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
};

export default Register;

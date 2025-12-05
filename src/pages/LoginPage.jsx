import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "../App.css";

export default function LoginPage() {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    localStorage.setItem('quiz_user', JSON.stringify({ name: name.trim() }));
    navigate('/');
  }

  return (
    <div className="container py-5 login-wrapper">
      <div className="card glass p-4 mx-auto shadow login-card">
        <h2 className="text-center neon mb-4">Welcome Back!</h2>

        <form onSubmit={handleLogin}>
          <label className="form-label fw-bold neon-text">Your Name</label>

          <input
            type="text"
            className="form-control neon-input mb-3"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {error && <div className="text-danger mb-3">{error}</div>}

          <button type="submit" className="btn neon-btn w-100 py-2 fs-5">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

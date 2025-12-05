import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "../App.css";
const StartPage = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState('Any');
  const [difficulty, setDifficulty] = useState('Any');
  const [limit, setLimit] = useState(10);

  const start = () => {
    navigate('/quiz', { state: { category, difficulty, limit } });
  };

  return (
    <div className="container py-5">
      <div
        className="card glass p-4 mx-auto shadow"
        style={{ maxWidth: 800 }}
      >
        <h1 className="text-center display-5 neon mb-2">
          Welcome to Neon Quiz
        </h1>
        <p className="text-center text-muted mb-4">
          Choose category, difficulty and start the challenge
        </p>

        {/* Settings Row */}
        <div className="row g-3 my-3">
          {/* Category */}
          <div className="col-md-4">
            <label className="form-label text-light">Category</label>
            <select
              className="form-select glass-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Any</option>
              <option>Web Dev</option>
              <option>Math</option>
              <option>GK</option>
            </select>
          </div>

          {/* Difficulty */}
          <div className="col-md-4">
            <label className="form-label text-light">Difficulty</label>
            <select
              className="form-select glass-input"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option>Any</option>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>

          {/* Limit */}
          <div className="col-md-4">
            <label className="form-label text-light">How many?</label>
            <input
              type="number"
              min={1}
              max={50}
              className="form-control glass-input"
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Start Button */}
        <div className="d-grid mt-4">
          <button
            className="btn btn-lg neon-btn"
            onClick={start}
          >
            Start Quiz
          </button>
        </div>

        {/* Info */}
        <p className="mt-3 text-center text-muted">
          <small>
            Timer per question: 20s — leaderboard saves top scores locally
          </small>
        </p>
      </div>
    </div>
  );
};

export default StartPage;

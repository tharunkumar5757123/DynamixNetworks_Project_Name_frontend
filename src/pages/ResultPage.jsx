import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import "../App.css";

export default function ResultPage() {
  const loc = useLocation();
  const nav = useNavigate();
  const { score, total } = loc.state || { score: 0, total: 0 };

  return (
    <div className="container py-5 text-center">
      <div className="card glass p-5 mx-auto shadow" style={{ maxWidth: 700 }}>
        
        <h2 className="neon display-5">🎉 Finished!</h2>
        <h3 className="mt-3">
          You scored <strong className="neon-text">{score}</strong> / {total}
        </h3>

        <div className="mt-4 d-flex gap-3 justify-content-center flex-wrap">
          <button 
            className="btn neon-btn px-4 py-2"
            onClick={() => nav('/')}
          >
            Play Again
          </button>

          <button 
            className="btn neon-btn-outline px-4 py-2"
            onClick={() => nav('/leaderboard')}
          >
            View Leaderboard
          </button>
        </div>
      </div>
    </div>
  );
}

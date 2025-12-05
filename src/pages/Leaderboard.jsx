import React from 'react';
import "../App.css";

export default function Leaderboard() {
  const list = JSON.parse(localStorage.getItem("quiz_leaderboard") || "[]");

  return (
    <div className="container py-5">
      <div
        className="card glass p-4 mx-auto shadow"
        style={{ maxWidth: 800 }}
      >
        <h3 className="neon text-center mb-4">🏆 Leaderboard (Top Scores)</h3>

        {list.length === 0 ? (
          <p className="text-muted text-center">
            No scores yet — play a quiz to add your result.
          </p>
        ) : (
          <ol className="list-group list-group-numbered">
            {list.map((l, i) => {
              // Trophy icons for top 3
              const medals = ["🥇", "🥈", "🥉"];
              const icon = medals[i] || "🎯";

              return (
                <li
                  key={i}
                  className="list-group-item glass-option d-flex justify-content-between align-items-center mb-3 p-3"
                  style={{
                    borderRadius: "12px",
                    backdropFilter: "blur(10px)",
                    background: "rgba(255,255,255,0.1)",
                  }}
                >
                  <div>
                    <span className="fw-bold neon-text fs-5">
                      {icon} {l.user || "Anonymous"}
                    </span>
                    <div className="text-info fw-semibold mt-1">
                      Score: {l.score} / {l.total}
                    </div>
                  </div>

                  <small className="text-muted">
                    {new Date(l.date).toLocaleString()}
                  </small>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}

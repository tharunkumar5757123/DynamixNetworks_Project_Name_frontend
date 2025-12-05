import React from 'react';
import "../App.css";

export default function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="progress neon-progress" style={{ height: '12px', borderRadius: '10px', overflow: 'hidden' }}>
      <div
        className="progress-bar neon-progress-bar"
        role="progressbar"
        style={{ width: pct + '%' }}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      ></div>
    </div>
  );
}

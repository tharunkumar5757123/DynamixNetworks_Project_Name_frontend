import React, { useEffect, useState } from 'react';
import "../App.css";

export default function Timer({ seconds = 20, onTimeout }) {
  const [time, setTime] = useState(seconds);

  useEffect(() => {
    setTime(seconds);
    const id = setInterval(() => {
      setTime(t => {
        if (t <= 1) {
          clearInterval(id);
          onTimeout();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [seconds]);

  const pct = Math.round((time / seconds) * 100);

  return (
    <div className="timer p-2 text-end">
      <div className="small text-muted">Time left</div>
      <div className="fw-bold neon-text">{time}s</div>
      <div className="progress neon-progress" style={{ height: '8px', borderRadius: '6px', marginTop: '4px' }}>
        <div
          className="progress-bar neon-progress-bar"
          role="progressbar"
          style={{ width: pct + '%' }}
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        ></div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchQuestions } from "../api";
import Timer from "../components/Timer";
import ProgressBar from "./ProgressBar";
import "../App.css";

const QuizPage = () => {
  const loc = useLocation();
  const nav = useNavigate();
  const settings = loc.state || { category: "Any", difficulty: "Any", limit: 10 };

  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  const currentUser = JSON.parse(localStorage.getItem("quiz_user")) || { name: "Anonymous" };

  useEffect(() => {
    (async () => {
      try {
        const q = await fetchQuestions(settings);
        setQuestions(q);
      } catch (err) {
        console.error(err);
        alert("Could not load questions");
        nav("/");
      }
    })();
  }, []);

  function handleTimeout() {
    goNext();
  }

  function submitAnswer(opt) {
    setSelected(opt);
  }

  function goNext() {
  const q = questions[index];
  if (!q) return;

  // Calculate new score based on previous score
  const isCorrect = selected === q.answer;
  const updatedScore = isCorrect ? score + 1 : score;

  // Reset selection
  setSelected(null);

  // LAST QUESTION
  if (index + 1 >= questions.length) {
    const entry = {
      user: currentUser.name,
      score: updatedScore,
      total: questions.length,
      date: new Date().toISOString(),
    };

    const lb = JSON.parse(localStorage.getItem("quiz_leaderboard") || "[]");
    lb.push(entry);

    lb.sort((a, b) => b.score - a.score || new Date(b.date) - new Date(a.date));
    localStorage.setItem("quiz_leaderboard", JSON.stringify(lb.slice(0, 20)));

    // Navigate to ResultPage
    return nav("/result", { state: { score: updatedScore, total: questions.length } });
  }

  // Next question
  setScore(updatedScore);
  setIndex((i) => i + 1);
}

  if (!questions.length)
    return (
      <div className="container py-5 text-center neon-text">Loading questions...</div>
    );

  const q = questions[index];

  return (
    <div className="container py-5">
      <div className="card glass p-4 mx-auto shadow" style={{ maxWidth: 900 }}>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
          <h5 className="neon-text mb-2">
            Question {index + 1} / {questions.length}
          </h5>
          <div style={{ minWidth: 220 }}>
            <ProgressBar current={index + 1} total={questions.length} />
          </div>
        </div>

        {/* Question + Timer */}
        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
          <div className="neon-text h5" dangerouslySetInnerHTML={{ __html: q.question }} />
          <Timer key={index} seconds={20} onTimeout={handleTimeout} />
        </div>

        {/* Options */}
        <div className="list-group mb-4">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => submitAnswer(opt)}
              className={`list-group-item list-group-item-action option-btn ${
                selected === opt ? "active-option" : ""
              }`}
              dangerouslySetInnerHTML={{ __html: opt }}
            />
          ))}
        </div>

        {/* Submit */}
        <div className="d-grid">
          <button className="btn neon-btn btn-lg" disabled={!selected} onClick={goNext}>
            Submit & Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;

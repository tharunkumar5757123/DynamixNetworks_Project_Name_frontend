import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

export default function AppNavbar({ dark, setDark }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("quiz_user"));

  function logout() {
    localStorage.removeItem("quiz_user");
    navigate("/login");
  }

  return (
    <nav className={`navbar navbar-expand-lg py-3 ${dark ? "navbar-dark bg-dark" : "navbar-dark bg-transparent"}`}>
      <div className="container d-flex justify-content-between">

        <Link className="navbar-brand neon fs-3 fw-bold" to="/">
          Neon Quiz
        </Link>

        <div className="d-flex gap-3 align-items-center">

          {user && (
            <span className="fw-bold text-info">Hi, {user.name} 👋</span>
          )}

          <Link to="/leaderboard" className="btn neon-btn px-3">Leaderboard</Link>

          <button className="btn neon-btn px-3" onClick={() => setDark(p => !p)}>
            {dark ? "Light Mode" : "Dark Mode"}
          </button>

          {user && (
            <button className="btn btn-danger px-3" onClick={logout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import AppNavbar from "./components/AppNavbar";
import StartPage from "./pages/StartPage";
import QuizPage from "./pages/QuizPage";
import ResultPage from "./pages/ResultPage";
import Leaderboard from "./pages/Leaderboard";
import LoginPage from "./pages/LoginPage";

export default function App() {
  const [dark, setDark] = useState(false);
  return <MainLayout dark={dark} setDark={setDark} />;
}

function MainLayout({ dark, setDark }) {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("quiz_user"));
  const hideNavbarOn = ["/login"];

  return (
    <div className={dark ? "app dark" : "app"}>
      {user && !hideNavbarOn.includes(location.pathname) && (
        <AppNavbar dark={dark} setDark={setDark} />
      )}

      <div
        style={{
          padding: "2rem",
          minHeight: "100vh",
          background: dark
            ? "linear-gradient(135deg, #0b0b12, #1a1a2b)"
            : "linear-gradient(135deg, #f0f0f0, #e0e0e0)",
          transition: "all 0.3s ease",
        }}
      >
        <Routes>
          <Route path="/" element={<StartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
        </Routes>
      </div>
    </div>
  );
}

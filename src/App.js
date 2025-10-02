import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import HomePage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";

function App() {
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (storedUserId) setUserId(storedUserId);
  }, []);

  const handleLoginSuccess = (uid) => {
    setUserId(uid);
    localStorage.setItem("userId", uid);
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" />} />
      <Route path="/home" element={<HomePage />} />

      <Route
        path="/register"
        element={userId ? <Navigate to="/dashboard" /> : <RegisterPage />}
      />

      <Route
        path="/login"
        element={
          userId ? (
            <Navigate to="/dashboard" />
          ) : (
            <LoginPage setUserId={handleLoginSuccess} userId={userId} />
          )
        }
      />

      <Route
        path="/dashboard"
        element={
          userId ? <Dashboard userId={userId} setUserId={setUserId} /> : <Navigate to="/login" />
        }
      />

      <Route path="*" element={<Navigate to="/home" />} />
    </Routes>
  );
}

export default App;

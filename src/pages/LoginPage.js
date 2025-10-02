import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";  // ✅ import Link
import LoginForm from "../components/LoginForm";

const LoginPage = ({ setUserId, userId }) => {
  const navigate = useNavigate();

  // Redirect when userId changes
  useEffect(() => {
    if (userId) navigate("/dashboard");
  }, [userId, navigate]);

  const handleLoginSuccess = (uid) => {
    setUserId(uid);
    localStorage.setItem("userId", uid);
    alert("Login successful!"); // alert shows, then redirect
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <LoginForm onLoginSuccess={handleLoginSuccess} />

      {/* ✅ New user message with link */}
      <p className="mt-4 text-gray-700">
        New user?{" "}
        <Link to="/register" className="text-blue-600 hover:underline">
          Register here
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;

import React, { useState } from "react";
import { loginUser } from "../services/api";

const LoginForm = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await loginUser({ email, password });
    const token = res.data.token;
    localStorage.setItem("token", token);

    // ✅ Use userId directly from backend response
    const userId = res.data.userId;
    console.log("Login response userId:", userId);

    if (!userId) {
      alert("Login failed: userId missing in response");
      return;
    }

    localStorage.setItem("userId", userId);
    onLoginSuccess(userId);
  } catch (err) {
    console.error("Login error:", err);
    alert(err.response?.data || "Login failed");
  }
};


  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="w-full p-2 border rounded"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;

import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post("/Auth/login", {
        email,
        password
      });

      const token = res.data.token;

      // Decode token
      const decoded: any = jwtDecode(token);
      console.log("DECODED TOKEN:", decoded);

      // Extract data from .NET JWT claims
      const userId =
        decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"];

      const fullName =
        decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];

      const role =
        decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

      // Save to localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("userId", userId);
      localStorage.setItem("userName", fullName);
      localStorage.setItem("role", role);

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  return (
  <div className="login-page">
    <div className="login-card">
      <h1>Workload System</h1>
      <p className="login-subtitle">Sign in to your account</p>

      <input
        className="login-input"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        className="login-input"
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button className="login-btn" onClick={handleLogin}>
        Login
      </button>
    </div>
  </div>
);
}

export default Login;
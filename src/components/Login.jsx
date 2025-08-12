import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../components/login.css';     
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      navigate("/dashboard");
    } else {
      setError("Please enter both username and password.");
    }
  };
  return (
   <div className="login-bg">
  <div className="login-container">
    <h2>Login</h2>
    <form onSubmit={handleLogin}>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && <p className="error-message">{error}</p>}
      <button type="submit">Log In</button>
    </form>
  </div>
</div>
  );
}
export default Login;

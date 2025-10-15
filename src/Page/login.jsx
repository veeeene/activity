import React, { useState } from "react";
import reactLogo from '../assets/react.svg'
import '../Styles/styleLogin.css'
function LoginForm({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSignin(e) {
    e.preventDefault();
    if (!username || !password) {
      alert("Please enter both username and password!");
      return;
    }

    if (typeof onLogin === "function") {
      onLogin(username, password);
    }
  }

  return (
    <form className="form-container" onSubmit={handleSignin}>
        
     <img src={reactLogo} className="logo react" alt="React logo" />
      <h1>Login</h1>
      <div className="input-container">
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
      </div>
      <button type="submit">Sign In</button>
    </form>
  );
}

export default LoginForm;

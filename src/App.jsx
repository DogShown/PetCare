import React, { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <div className="landing-container">
      {/* Barra de Navegação Superior */}
      <nav className="navbar">
        <div className="nav-logo">Logo</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><button className="btn-nav-login">Login</button></li>
        </ul>
      </nav>

      {/* Container Central do Login */}
      <div className="login-wrapper">
        <div className="glass-card">
          <button className="close-btn">&times;</button>
          
          <h2>Login</h2>
          
          <form onSubmit={handleSubmit} className="glass-form">
            <div className="input-box">
              <input 
                type="email" 
                placeholder="Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
              <span className="input-icon">✉</span>
            </div>

            <div className="input-box">
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
              <span className="input-icon">🔒</span>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#forgot" className="forgot-link">Forgot Password?</a>
            </div>

            <button type="submit" className="btn-login-submit">Login</button>

            <p className="register-redirect">
              Don't have an account? <a href="#register">Register</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
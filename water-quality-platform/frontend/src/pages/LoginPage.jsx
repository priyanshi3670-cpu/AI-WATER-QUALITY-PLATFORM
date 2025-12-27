import React from 'react';
import { Link } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would handle login logic here.
    // For this frontend-only demo, we can simulate a successful login.
    alert('Simulating successful login!');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">💧🤖</div>
        <h1 className="login-title">Welcome Back</h1>
        <p className="login-subtitle">AI-powered water safety for everyone</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <span className="input-icon">📧</span>
            <input
              type="email"
              placeholder="Email Address"
              className="login-input"
              required
            />
          </div>
          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input
              type="password"
              placeholder="Password"
              className="login-input"
              required
            />
          </div>
          <button type="submit" className="login-button">
            Login Securely
          </button>
        </form>

        <div className="login-links">
          <p>
            Don't have an account?{' '}
            <Link to="/register" className="register-link">
              Register
            </Link>
          </p>
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
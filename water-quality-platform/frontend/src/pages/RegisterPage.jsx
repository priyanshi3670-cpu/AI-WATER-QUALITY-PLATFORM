import React from 'react';
import { Link } from 'react-router-dom';
import './RegisterPage.css';

const RegisterPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would handle registration logic here.
    alert('Simulating successful registration!');
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-logo">💧🤖</div>
        <h1 className="register-title">Create Your Account</h1>
        <p className="register-subtitle">Join our mission for safer water</p>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <span className="input-icon">👤</span>
            <input
              type="text"
              placeholder="Full Name"
              className="register-input"
              required
            />
          </div>
          <div className="input-group">
            <span className="input-icon">📧</span>
            <input
              type="email"
              placeholder="Email Address"
              className="register-input"
              required
            />
          </div>
          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input
              type="password"
              placeholder="Password"
              className="register-input"
              required
            />
          </div>
          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input
              type="password"
              placeholder="Confirm Password"
              className="register-input"
              required
            />
          </div>
          <button type="submit" className="register-button">
            Create Account
          </button>
        </form>

        <div className="register-links">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Droplets, X, Menu } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { title: 'Home', path: '/' },
  { title: 'Dashboard', path: '/app/dashboard' },
  { title: 'Reports', path: '/app/reports' },
  { title: 'Alerts', path: '/app/alerts' },
  { title: 'About', path: '/about' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <Droplets style={{ color: 'var(--primary-blue)' }} />
          <span className="navbar-logo-text">Water-AI</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="navbar-links-desktop">
          {navLinks.map((link) => (
            <NavLink
              key={link.title}
              to={link.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.title}
            </NavLink>
          ))}
        </div>
        
        <div className="navbar-auth-links-desktop">
          <NavLink to="/login" className="nav-link">Login</NavLink>
          <NavLink to="/register" className="nav-button">Register</NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-button" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          {navLinks.map((link) => (
            <NavLink
              key={link.title}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.title}
            </NavLink>
          ))}
          <div className="mobile-auth-links">
            <NavLink to="/login" className="nav-link" onClick={closeMenu}>Login</NavLink>
            <NavLink to="/register" className="nav-button" onClick={closeMenu}>Register</NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
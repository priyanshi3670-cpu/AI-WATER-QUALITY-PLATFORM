import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutGrid, BrainCircuit, Siren, Shield, BarChart3, Menu, X } from 'lucide-react';
import './Layout.css';

const navLinks = [
  { icon: <LayoutGrid className="nav-icon" />, text: 'Dashboard', path: '/app/dashboard' },
  { icon: <BrainCircuit className="nav-icon" />, text: 'AI Insights', path: '/app/ai-insights' },
  { icon: <BarChart3 className="nav-icon" />, text: 'Reports', path: '/app/reports' },
  { icon: <Siren className="nav-icon" />, text: 'Alerts', path: '/app/alerts' },
  { icon: <Shield className="nav-icon" />, text: 'Admin', path: '/app/admin' },
];

const Layout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="layout-container">
      <button className="sidebar-toggle" onClick={toggleSidebar}>
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <h1 className="sidebar-header">Water Quality</h1>
        <nav className="sidebar-nav">
          <ul>
            {navLinks.map((link) => (
              <li key={link.text}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                  onClick={() => setSidebarOpen(false)} // Close on link click for mobile
                >
                  {link.icon}
                  <span>{link.text}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      
      {isSidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

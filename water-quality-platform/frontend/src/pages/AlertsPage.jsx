import React from 'react';
import './AlertsPage.css';

const AlertsPage = () => {
  // Mock Data
  const alertsData = [
    {
      type: 'Critical',
      icon: '🚨',
      location: 'Main Reservoir',
      message: 'High turbidity levels detected.',
      timestamp: '2025-12-25 10:30 AM',
      color: 'var(--critical-red)',
    },
    {
      type: 'Warning',
      icon: '⚠️',
      location: 'Northern Pumping Station',
      message: 'pH level is slightly acidic.',
      timestamp: '2025-12-25 08:15 AM',
      color: 'var(--warning-yellow)',
    },
    {
      type: 'Safe',
      icon: '✅',
      location: 'Downtown Filtration Center',
      message: 'All parameters are within normal range.',
      timestamp: '2025-12-24 09:00 PM',
      color: 'var(--safe-green)',
    },
     {
      type: 'Warning',
      icon: '⚠️',
      location: 'Western Tower',
      message: 'Temperature is higher than usual.',
      timestamp: '2025-12-24 05:45 PM',
      color: 'var(--warning-yellow)',
    },
  ];

  return (
    <div>
      <h1>Alerts & Notifications</h1>
      <div className="alerts-list">
        {alertsData.map((alert, index) => (
          <div key={index} className="alert-card" style={{ borderLeftColor: alert.color }}>
            <div className="alert-icon">{alert.icon}</div>
            <div className="alert-details">
              <h3>{alert.location}</h3>
              <p>{alert.message}</p>
            </div>
            <div className="alert-timestamp">
              <span
                className="alert-badge"
                style={{ backgroundColor: alert.color }}
              >
                {alert.type}
              </span>
              <p>{alert.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertsPage;
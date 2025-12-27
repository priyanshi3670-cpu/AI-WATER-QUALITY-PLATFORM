import React from 'react';

const DashboardCard = ({ title, value, status }) => {
  const statusColors = {
    Safe: 'var(--safe-green)',
    Warning: 'var(--warning-yellow)',
    Critical: 'var(--critical-red)',
  };

  const cardStyle = {
    borderLeft: `5px solid ${statusColors[status] || 'var(--primary-blue)'}`,
  };

  return (
    <div className="dashboard-card" style={cardStyle}>
      <h3>{title}</h3>
      <p className="card-value">{value}</p>
      <p className="card-status" style={{ color: statusColors[status] }}>
        {status}
      </p>
    </div>
  );
};

export default DashboardCard;

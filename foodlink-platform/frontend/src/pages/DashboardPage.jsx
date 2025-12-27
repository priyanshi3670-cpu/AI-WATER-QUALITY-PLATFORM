import React from 'react';

const DashboardPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      <p className="mt-4 text-gray-600">
        Welcome to your dashboard. This page will display relevant information based on your role (Donor or Receiver).
      </p>
    </div>
  );
};

export default DashboardPage;

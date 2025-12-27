import React from 'react';

const AnalyticsPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900">Impact Analytics</h1>
      <p className="mt-4 text-gray-600">
        Visualizing the impact of our community's efforts.
      </p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-100 p-6 rounded-lg text-center">
          <h2 className="text-4xl font-bold text-green-800">1,234</h2>
          <p className="text-green-700">Meals Saved</p>
        </div>
        <div className="bg-blue-100 p-6 rounded-lg text-center">
          <h2 className="text-4xl font-bold text-blue-800">567 kg</h2>
          <p className="text-blue-700">CO₂ Reduction</p>
        </div>
        <div className="bg-yellow-100 p-6 rounded-lg text-center">
          <h2 className="text-4xl font-bold text-yellow-800">890</h2>
          <p className="text-yellow-700">Community Members</p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;

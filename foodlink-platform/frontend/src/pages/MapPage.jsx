import React from 'react';

const MapPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900">Food Map</h1>
      <p className="mt-4 text-gray-600">
        This is where the interactive map of food donations will be displayed.
      </p>
      <div className="mt-6 bg-gray-200 w-full h-96 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">[Map Placeholder]</p>
      </div>
    </div>
  );
};

export default MapPage;

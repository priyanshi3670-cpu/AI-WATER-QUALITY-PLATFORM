import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} FoodLink. All rights reserved.</p>
          <p className="mt-1">Reducing food waste, one meal at a time.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

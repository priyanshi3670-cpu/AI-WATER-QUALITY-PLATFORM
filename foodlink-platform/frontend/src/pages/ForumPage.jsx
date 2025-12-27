import React from 'react';

const ForumPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900">Community Forum</h1>
      <p className="mt-4 text-gray-600">
        Share tips, ask questions, and connect with the community.
      </p>
      {/* Placeholder for forum posts */}
      <div className="mt-6">
        <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-4">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">How to properly store leftover bread?</h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">by JaneDoe - 2 hours ago</p>
          </div>
          <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
            <div className="p-4">
                <p className="text-gray-700">I always end up with stale bread. Any tips on how to keep it fresh for longer?</p>
            </div>
          </div>
        </div>
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Great experience with a local shelter!</h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">by JohnSmith - 5 hours ago</p>
          </div>
          <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
            <div className="p-4">
                <p className="text-gray-700">Just wanted to share that I had a wonderful experience donating to the "Helping Hand" shelter. They were so grateful!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumPage;

import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600 text-lg">Loading quiz questions...</p>
        <p className="text-gray-400 text-sm mt-2">This may take a moment</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
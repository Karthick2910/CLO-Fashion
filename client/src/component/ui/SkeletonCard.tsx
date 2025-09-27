import React from 'react';

const SkeletonCard: React.FC = () => (
  <div className="bg-gray-800 rounded-lg overflow-hidden animate-pulse relative">
    <div className="w-full h-64 bg-gray-700"></div>
    <div className="absolute bottom-4 left-4">
      <div className="h-4 bg-gray-600 rounded mb-2 w-24"></div>
      <div className="h-3 bg-gray-600 rounded w-16"></div>
    </div>
    <div className="absolute bottom-4 right-4">
      <div className="h-6 bg-gray-600 rounded w-12"></div>
    </div>
  </div>
);

export default SkeletonCard;
import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      {[...Array(8)]?.map((_, index) => (
        <div key={index} className="bg-card rounded-lg overflow-hidden shadow-warm-sm">
          <div className="aspect-[3/4] skeleton" />
          <div className="p-4 md:p-5 space-y-3">
            <div className="h-5 skeleton rounded w-3/4" />
            <div className="h-4 skeleton rounded w-1/2" />
            <div className="flex space-x-2">
              <div className="h-6 skeleton rounded w-16" />
              <div className="h-6 skeleton rounded w-16" />
            </div>
            <div className="h-9 skeleton rounded w-full" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
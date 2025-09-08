import React from 'react';
import { LoadingSpinner } from '../LoadingSpinner';

export const LoadingOverlay: React.FC = () => {
  return (
    <div 
      className="absolute inset-0 bg-white/80 dark:bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center transition-opacity duration-300"
      role="status"
      aria-live="polite"
    >
      <LoadingSpinner />
      <p className="text-gray-800 dark:text-white text-lg mt-4 font-semibold animate-pulse">AI is thinking...</p>
      <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">This can take a moment.</p>
    </div>
  );
};

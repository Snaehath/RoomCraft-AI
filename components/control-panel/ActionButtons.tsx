import React from 'react';

interface ActionButtonsProps {
  onSubmit: () => void;
  onReset: () => void;
  isLoading: boolean;
  isImageUploaded: boolean;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({ onSubmit, onReset, isLoading, isImageUploaded }) => {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={onSubmit}
          disabled={isLoading || !isImageUploaded}
          className="sm:col-span-2 w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:from-blue-700 hover:to-blue-900 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
        >
          {isLoading ? 'Reimagining...' : '✨ Reimagine My Space'}
        </button>
        <button
          onClick={onReset}
          disabled={!isImageUploaded || isLoading}
          className="w-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Reset application state"
        >
          Reset
        </button>
      </div>
      {!isImageUploaded && (
          <p className="text-xs text-center mt-2 text-yellow-600 dark:text-yellow-400" role="status">Please upload an image to begin.</p>
      )}
    </div>
  );
};

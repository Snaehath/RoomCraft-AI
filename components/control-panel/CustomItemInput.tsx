import React from 'react';

interface CustomItemInputProps {
  customItem: string;
  onCustomItemChange: (item: string) => void;
}

export const CustomItemInput: React.FC<CustomItemInputProps> = ({ customItem, onCustomItemChange }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3" id="custom-item-label">
        2. Add an Item (Optional)
      </h2>
      <input
        type="text"
        value={customItem}
        onChange={(e) => onCustomItemChange(e.target.value)}
        placeholder="e.g., a comfy gaming chair, a bookshelf..."
        className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 text-gray-900 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
        aria-labelledby="custom-item-label"
      />
    </div>
  );
};

import React from 'react';
import { MOOD_PRESETS } from '../../constants';
import { MoodPreset } from '../../types';

interface MoodSelectorProps {
  selectedMood: MoodPreset;
  onMoodChange: (mood: MoodPreset) => void;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({ selectedMood, onMoodChange }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">1. Choose a Mood</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {MOOD_PRESETS.map((mood) => (
          <button
            key={mood.name}
            onClick={() => onMoodChange(mood)}
            className={`flex flex-col items-center justify-center p-3 rounded-lg text-center transition-all duration-200 ${
              selectedMood.name === mood.name
                ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-400'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
            aria-pressed={selectedMood.name === mood.name}
          >
            <span className="text-2xl mb-1" aria-hidden="true">{mood.emoji}</span>
            <span className="text-sm font-medium">{mood.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

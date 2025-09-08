import React from 'react';
import { SunIcon, MoonIcon } from './icons/Icons';

interface HeaderProps {
  theme: string;
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  return (
    <header className="relative py-6 px-4 text-center border-b border-gray-200 dark:border-gray-800">
      <div className="absolute top-1/2 right-6 -translate-y-1/2">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <SunIcon className="w-6 h-6 text-yellow-400" />
          ) : (
            <MoonIcon className="w-6 h-6 text-blue-600" />
          )}
        </button>
      </div>
      <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-sky-500 dark:from-blue-500 dark:to-sky-300">
        RoomCraft AI
      </h1>
      <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">Reimagine your space with AI.</p>
    </header>
  );
};
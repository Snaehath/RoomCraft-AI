import React from 'react';
import { DownloadIcon } from '../icons/Icons';

interface ImageViewerControlsProps {
    generatedImageUrl: string;
    showOriginal: boolean;
    onToggle: (show: boolean) => void;
}

export const ImageViewerControls: React.FC<ImageViewerControlsProps> = ({
    generatedImageUrl,
    showOriginal,
    onToggle,
}) => {
  return (
    <div className="absolute top-4 right-4 flex items-center gap-2">
        <a 
            href={generatedImageUrl} 
            download="reimagined-room.png"
            className="p-2 rounded-full bg-black/10 dark:bg-white/10 text-gray-800 dark:text-white hover:bg-black/20 dark:hover:bg-white/20 transition-all"
            title="Download Image"
            aria-label="Download generated image"
        >
            <DownloadIcon className="w-6 h-6" />
        </a>
    
        <div className="flex items-center p-1 rounded-full bg-black/10 dark:bg-white/10 backdrop-blur-sm ml-2" role="group">
            <button
                onClick={() => onToggle(true)}
                className={`px-4 py-1 text-sm font-medium rounded-full transition-colors ${showOriginal ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-300'}`}
                aria-pressed={showOriginal}
            >
                Before
            </button>
            <button
                onClick={() => onToggle(false)}
                className={`px-4 py-1 text-sm font-medium rounded-full transition-colors ${!showOriginal ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-300'}`}
                aria-pressed={!showOriginal}
            >
                After
            </button>
        </div>
    </div>
  );
};

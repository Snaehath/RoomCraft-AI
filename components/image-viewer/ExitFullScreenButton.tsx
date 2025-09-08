import React from 'react';
import { ExitFullScreenIcon } from '../icons/Icons';

interface ExitFullScreenButtonProps {
    onExitFullScreen: () => void;
}

export const ExitFullScreenButton: React.FC<ExitFullScreenButtonProps> = ({ onExitFullScreen }) => {
    return (
        <button
            onClick={onExitFullScreen}
            className="absolute top-6 right-6 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition-all z-50"
            title="Exit Full Screen"
            aria-label="Exit full screen"
        >
            <ExitFullScreenIcon className="w-8 h-8" />
        </button>
    );
};

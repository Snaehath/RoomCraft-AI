import React from 'react';
import { LoadingOverlay } from './image-viewer/LoadingOverlay';
import { ImageViewerControls } from './image-viewer/ImageViewerControls';

interface ImageViewerProps {
  originalImageUrl: string | null;
  generatedImageUrl: string | null;
  isLoading: boolean;
  showOriginal: boolean;
  onToggle: (show: boolean) => void;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({
  originalImageUrl,
  generatedImageUrl,
  isLoading,
  showOriginal,
  onToggle,
}) => {
  const imageUrl = showOriginal ? originalImageUrl : generatedImageUrl;

  return (
    <div 
      className="relative w-full aspect-w-16 aspect-h-9 bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800"
    >
      {imageUrl ? (
        <img src={imageUrl} alt={showOriginal ? 'Original Room' : 'Generated Design'} className="w-full h-full object-contain" />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
            <p className="text-gray-400 dark:text-gray-600">Image will appear here</p>
        </div>
      )}

      {isLoading && <LoadingOverlay />}

      {generatedImageUrl && !isLoading && (
        <ImageViewerControls 
          generatedImageUrl={generatedImageUrl}
          showOriginal={showOriginal}
          onToggle={onToggle}
        />
      )}
    </div>
  );
};

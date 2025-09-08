import React, { useCallback, useRef } from 'react';
import { UploadIcon } from './icons/Icons';
import { SampleImages } from './image-uploader/SampleImages';
import { LoadingSpinner } from './LoadingSpinner';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  onSelectSample: (imageUrl: string, fileName: string) => void;
  isSampleLoading: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, onSelectSample, isSampleLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (isSampleLoading) return;
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  }, [onImageUpload, isSampleLoading]);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  
  const handleClick = () => {
    if (isSampleLoading) return;
    fileInputRef.current?.click();
  };

  return (
    <div
      className="relative flex flex-col justify-around w-full h-full min-h-[400px] p-8 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl bg-white dark:bg-gray-900 hover:border-purple-500 dark:hover:border-purple-400 transition-all duration-300"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      {isSampleLoading && (
        <div className="absolute inset-0 bg-white/80 dark:bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 rounded-2xl" role="status">
            <LoadingSpinner />
            <p className="text-gray-800 dark:text-white text-lg mt-4 font-semibold">Loading sample...</p>
        </div>
      )}

      <div className="w-full">
        <div
          className="text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg p-4 transition-colors"
          onClick={handleClick}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/png, image/jpeg, image/webp"
          />
          <UploadIcon className="mx-auto h-16 w-16 text-gray-400 dark:text-gray-600 mb-4" />
          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">Snap or Drop a Photo</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Upload a picture of your room to get started.
          </p>
          <p className="mt-1 text-sm text-gray-500">PNG, JPG, or WEBP</p>
        </div>
      </div>
      
      <div className="w-full mt-6" onClick={(e) => { e.stopPropagation(); }}>
        <SampleImages onSelectSample={onSelectSample} disabled={isSampleLoading} />
      </div>

    </div>
  );
};
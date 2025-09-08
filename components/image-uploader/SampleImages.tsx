import React from 'react';

interface SampleImagesProps {
  onSelectSample: (imageUrl: string, fileName:string) => void;
  disabled: boolean;
}

const SAMPLES = [
    {
        name: 'Empty Room',
        url: 'https://media.istockphoto.com/id/1393072849/photo/3d-rendering-of-white-empty-room-and-wooden-floor-contemporary-interior-background.jpg?s=612x612&w=0&k=20&c=I6psSpZHHXe8c1z_iOj0oqivWhC1lZWESU0cjn4LV5w=',
        fileName: 'sample-empty-room.jpg'
    },
    {
        name: 'Furnished Room',
        url: 'https://media.istockphoto.com/id/1933752815/photo/modern-interior-of-living-room-with-leather-armchair-on-wood-flooring-and-dark-blue-wall.jpg?s=612x612&w=0&k=20&c=KqVE2Sh7Mjx_EBQC3bN1X3YPyCtcMCttKKB0aKnFN3E=',
        fileName: 'sample-furnished-room.jpg'
    }
]

export const SampleImages: React.FC<SampleImagesProps> = ({ onSelectSample, disabled }) => {
  return (
    <>
      <h4 className="text-center text-sm font-medium text-gray-600 dark:text-gray-400">Or try a sample</h4>
      <div className="grid grid-cols-2 gap-4 mt-3">
        {SAMPLES.map((sample) => (
          <button
            key={sample.name}
            onClick={() => onSelectSample(sample.url, sample.fileName)}
            disabled={disabled}
            className="relative group block rounded-lg overflow-hidden border-2 border-gray-300 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-gray-900 focus:ring-blue-500 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-gray-300 dark:disabled:hover:border-gray-700"
            aria-label={`Select sample image: ${sample.name}`}
          >
            <img 
                src={sample.url} 
                alt={sample.name} 
                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent group-hover:from-black/60 transition-colors"></div>
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white font-semibold text-sm drop-shadow-md w-full px-1 text-center">{sample.name}</span>
          </button>
        ))}
      </div>
    </>
  );
};

import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ControlPanel } from './components/ControlPanel';
import { ImageViewer } from './components/ImageViewer';
import { generateRoomDesign } from './services/geminiService';
import { MoodPreset } from './types';
import { MOOD_PRESETS } from './constants';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSampleLoading, setIsSampleLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedMood, setSelectedMood] = useState<MoodPreset>(MOOD_PRESETS[0]);
  const [customItem, setCustomItem] = useState<string>('');
  const [showOriginal, setShowOriginal] = useState<boolean>(true);

  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = window.localStorage.getItem('theme');
      return storedTheme || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const handleImageUpload = (file: File) => {
    setOriginalImage(file);
    setGeneratedImageUrl(null);
    setShowOriginal(true);
    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImageUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSampleImageSelect = useCallback(async (imageUrl: string, fileName: string) => {
    setIsSampleLoading(true);
    setError(null);
    try {
        const response = await fetch(imageUrl);
        if (!response.ok) {
            throw new Error(`Failed to fetch image. Status: ${response.status}`);
        }
        const blob = await response.blob();
        const file = new File([blob], fileName, { type: blob.type });
        handleImageUpload(file);
    } catch (e) {
        console.error("Error fetching sample image:", e);
        setError("Could not load the sample image. Please try again or upload your own.");
    } finally {
        setIsSampleLoading(false);
    }
  }, []);

  const handleReset = () => {
    setOriginalImage(null);
    setOriginalImageUrl(null);
    setGeneratedImageUrl(null);
    setIsLoading(false);
    setError(null);
    setSelectedMood(MOOD_PRESETS[0]);
    setCustomItem('');
    setShowOriginal(true);
  };

  const handleGenerate = useCallback(async () => {
    if (!originalImage) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    let prompt = selectedMood.prompt;
    if(customItem.trim()) {
      prompt = `First, apply this mood: "${selectedMood.prompt}". Then, add a ${customItem.trim()} to the room. Make it fit naturally with the style, lighting, and perspective.`
    }

    try {
      const result = await generateRoomDesign(originalImage, prompt);
      if (result.imageUrl) {
        setGeneratedImageUrl(result.imageUrl);
        setShowOriginal(false);
      } else {
        setError(result.text || "Could not generate an image from the response. Please try again.");
      }
    } catch (e) {
      console.error(e);
      setError("An unexpected error occurred. Please check the console and try again.");
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, selectedMood, customItem]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <ControlPanel
              selectedMood={selectedMood}
              onMoodChange={setSelectedMood}
              customItem={customItem}
              onCustomItemChange={setCustomItem}
              onSubmit={handleGenerate}
              onReset={handleReset}
              isLoading={isLoading}
              isImageUploaded={!!originalImage}
            />
          </div>

          <div className="lg:col-span-8">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 dark:bg-red-900/50 dark:border-red-700 dark:text-red-200 px-4 py-3 rounded-lg mb-4" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}
            
            {!originalImage ? (
              <ImageUploader 
                onImageUpload={handleImageUpload}
                onSelectSample={handleSampleImageSelect}
                isSampleLoading={isSampleLoading}
              />
            ) : (
              <ImageViewer
                originalImageUrl={originalImageUrl}
                generatedImageUrl={generatedImageUrl}
                isLoading={isLoading}
                showOriginal={showOriginal}
                onToggle={setShowOriginal}
              />
            )}
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
        <p>Powered by React, Tailwind CSS, and Gemini AI. Created for illustrative purposes.</p>
      </footer>
    </div>
  );
};

export default App;

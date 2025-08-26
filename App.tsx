import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ImageUploader } from './components/ImageUploader';
import { ViolationReport } from './components/ViolationReport';
import { Loader } from './components/Loader';
import { analyzeImageForViolations } from './services/geminiService';
import { Violation } from './types';

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [violations, setViolations] = useState<Violation[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
    setViolations(null);
    setError(null);
  };

  const handleAnalyzeClick = useCallback(async () => {
    if (!selectedFile) {
      setError("Please select an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setViolations(null);

    try {
      const result = await analyzeImageForViolations(selectedFile);
      setViolations(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred during analysis.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [selectedFile]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-white/20">
          <div className="p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Upload an Image to Analyze</h2>
            <p className="text-gray-600 mb-8">
              Select a photo of a kitchen or food preparation area. Our AI will inspect it for potential NYC health code violations.
            </p>

            <ImageUploader onFileSelect={handleFileSelect} imagePreviewUrl={imagePreviewUrl} />

            <div className="mt-8 text-center">
              <button
                onClick={handleAnalyzeClick}
                disabled={!selectedFile || isLoading}
                className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-sky-600 hover:to-indigo-700 disabled:bg-gray-400 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed disabled:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transform hover:scale-105 transition-all duration-300 ease-in-out"
              >
                {isLoading ? 'Analyzing...' : 'Analyze Image'}
              </button>
            </div>
          </div>
          
          <div className="px-8 md:px-12 pb-12">
            {isLoading && <Loader />}
            {error && <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">{error}</div>}
            {violations && <ViolationReport violations={violations} />}
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
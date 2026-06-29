'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const styleOptions = [
  'Cinematic',
  'Photorealistic',
  'Digital Art',
  'Anime',
  '3D Render',
  'Oil Painting',
  'Watercolor',
  'Pixel Art',
];

const generateDummyImages = () => {
  const images = [
    { url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=800&fit=crop', prompt: 'futuristic city at night' },
    { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=800&fit=crop', prompt: 'majestic mountain landscape' },
    { url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=800&fit=crop', prompt: 'cyberpunk robot' },
    { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=800&fit=crop', prompt: 'space station' },
    { url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&h=800&fit=crop', prompt: 'magical forest' },
    { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=800&fit=crop', prompt: 'ancient temple' },
    { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=800&fit=crop', prompt: 'sci-fi battle' },
    { url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&h=800&fit=crop', prompt: 'abstract art' },
  ];
  return images.map((img, index) => ({
    id: index + 1,
    url: img.url,
    prompt: img.prompt,
  }));
};

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Cinematic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [images, setImages] = useState([]);
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setShowGallery(true);
    setTimeout(() => {
      setImages(generateDummyImages());
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gray-950 text-white' : 'bg-white text-gray-900'}`}>
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-2xl font-semibold tracking-tight">
          <span className="font-bold">Fomi</span> AI
        </div>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-3 rounded-full transition-all duration-300 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pb-20">
        <section className="text-center pt-12 pb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Turn your imagination
            <br />
            into stunning visuals
          </h1>
          <p className={`text-lg mb-10 max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Describe your idea in plain text, choose a style, and watch Fomi AI bring it to life.
          </p>

          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your idea..."
                className={`flex-1 px-6 py-4 text-lg rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 ${darkMode ? 'bg-gray-900 border-gray-700 focus:border-purple-500 focus:ring-purple-500/20' : 'bg-white border-gray-200 focus:border-purple-500 focus:ring-purple-500/10'}`}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              />
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className={`px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 ${
                  isGenerating || !prompt.trim()
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 hover:scale-105 shadow-lg hover:shadow-purple-500/30'
                }`}
              >
                {isGenerating ? (
                  <>
                    <span className="pulse-animation">Generating...</span>
                  </>
                ) : (
                  <>
                    Generate ✨
                  </>
                )}
              </button>
            </div>

            <div className="flex justify-center gap-3 flex-wrap">
              {['A futuristic city at night', 'A majestic mountain landscape', 'A cyberpunk robot'].map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => setPrompt(suggestion)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-200 hover:scale-105 ${darkMode ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className={`sticky top-8 p-8 rounded-3xl transition-all duration-300 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-gray-50 border border-gray-100'}`}>
                <h2 className="text-2xl font-bold mb-8">Create</h2>
                
                <div className="mb-6">
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Prompt
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe your vision in detail..."
                    rows={6}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 ${darkMode ? 'bg-gray-950 border-gray-700 focus:border-purple-500 focus:ring-purple-500/20' : 'bg-white border-gray-200 focus:border-purple-500 focus:ring-purple-500/10'}`}
                  />
                </div>

                <div className="mb-8">
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Style
                  </label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 ${darkMode ? 'bg-gray-950 border-gray-700 focus:border-purple-500 focus:ring-purple-500/20' : 'bg-white border-gray-200 focus:border-purple-500 focus:ring-purple-500/10'}`}
                  >
                    {styleOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt.trim()}
                  className={`w-full py-4 text-lg font-semibold rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 ${
                    isGenerating || !prompt.trim()
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 hover:scale-105 shadow-lg hover:shadow-purple-500/30'
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <span className="pulse-animation">Generating...</span>
                    </>
                  ) : (
                    <>
                      Generate ✨
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Generated Preview</h2>
                {showGallery && images.length > 0 && (
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {images.length} results
                  </span>
                )}
              </div>

              {isGenerating ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded-2xl pulse-animation ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}
                    />
                  ))}
                </div>
              ) : showGallery && images.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {images.map((image, index) => (
                    <div
                      key={image.id}
                      className="fade-in group relative aspect-square rounded-2xl overflow-hidden"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <Image
                        src={image.url}
                        alt={image.prompt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <p className="absolute bottom-4 left-4 right-4 text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {image.prompt}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={`text-center py-20 rounded-3xl ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
                  <p className={`text-6xl mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>🎨</p>
                  <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Your generated images will appear here
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

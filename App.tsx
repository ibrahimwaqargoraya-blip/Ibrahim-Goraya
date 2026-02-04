
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Image as ImageIcon, Download, Share2, History, AlertCircle } from 'lucide-react';
import PromptInput from './components/PromptInput';
import Gallery from './components/Gallery';
import { generateAIImage } from './services/geminiService';
import { GeneratedImage, AspectRatio } from './types';
import { Button } from './components/Shared';

const App: React.FC = () => {
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load history from local storage
  useEffect(() => {
    const saved = localStorage.getItem('image_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  // Save history to local storage
  useEffect(() => {
    localStorage.setItem('image_history', JSON.stringify(history));
  }, [history]);

  const handleGenerate = async (prompt: string, aspectRatio: AspectRatio) => {
    setIsGenerating(true);
    setError(null);
    try {
      const url = await generateAIImage(prompt, aspectRatio);
      
      const newImage: GeneratedImage = {
        id: Math.random().toString(36).substring(7),
        url,
        prompt,
        timestamp: Date.now(),
      };

      setCurrentImage(newImage);
      setHistory(prev => [newImage, ...prev]);
    } catch (err: any) {
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = (id: string) => {
    setHistory(prev => prev.filter(img => img.id !== id));
    if (currentImage?.id === id) setCurrentImage(null);
  };

  const downloadImage = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <header className="relative z-10 p-6 md:p-10 flex items-center justify-between max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-600/20">
            <Sparkles className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-black font-outfit tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            Ur Own Images
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
            Gallery
          </button>
          <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 overflow-hidden">
            <img src="https://picsum.photos/seed/user/100/100" alt="Profile" />
          </div>
        </motion.div>
      </header>

      <main className="relative z-10 px-4 mt-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black font-outfit mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 leading-tight"
          >
            Turn your imagination <br /> into vivid reality.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto"
          >
            Powered by advanced AI. Simply type a prompt and watch the magic happen in seconds.
          </motion.p>
        </div>

        <PromptInput onGenerate={handleGenerate} isGenerating={isGenerating} />

        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="max-w-xl mx-auto mt-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3 justify-center"
            >
              <AlertCircle size={20} />
              <p className="text-sm font-medium">{error}</p>
            </motion.div>
          )}

          {isGenerating && !currentImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-16 flex flex-col items-center justify-center space-y-8"
            >
              <div className="relative w-80 h-80 rounded-3xl overflow-hidden glass border border-white/10 shimmer">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                    <p className="text-gray-400 font-medium animate-pulse">Dreaming up your art...</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentImage && !isGenerating && (
            <motion.div
              key={currentImage.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="mt-16 flex flex-col items-center"
            >
              <div className="relative group max-w-2xl w-full">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-indigo-500/10 border border-white/10">
                  <img
                    src={currentImage.url}
                    alt={currentImage.prompt}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent pt-20">
                    <p className="text-white text-lg font-medium italic mb-4">
                      "{currentImage.prompt}"
                    </p>
                    <div className="flex items-center gap-3">
                      <Button 
                        onClick={() => downloadImage(currentImage.url, `ur-own-image-${currentImage.id}.png`)}
                        className="flex-1 rounded-2xl"
                      >
                        <Download size={20} />
                        Download High-Res
                      </Button>
                      <Button variant="secondary" className="!p-3 rounded-2xl">
                        <Share2 size={20} />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-32">
          <Gallery images={history} onDelete={handleDelete} />
        </div>
      </main>

      <footer className="mt-20 py-10 border-t border-white/5 relative z-10 text-center">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Ur Own Images. All creative rights belong to you.
        </p>
      </footer>
    </div>
  );
};

export default App;


import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Wand2, Trash2 } from 'lucide-react';
import { Button } from './Shared';
import { AspectRatio } from '../types';

interface PromptInputProps {
  onGenerate: (prompt: string, aspectRatio: AspectRatio) => void;
  isGenerating: boolean;
}

const SUGGESTIONS = [
  "A cyberpunk city at night with neon lights and rain reflecting on streets",
  "A majestic dragon made of crystalline shards flying over a golden desert",
  "An underwater cafe where fish are patrons and the furniture is coral",
  "A cozy hobbit hole nestled in a rolling green hill with colorful flowers",
  "A minimalist oil painting of a solitary boat on a calm foggy lake"
];

const PromptInput: React.FC<PromptInputProps> = ({ onGenerate, isGenerating }) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt, aspectRatio);
    }
  };

  const getRandomSuggestion = () => {
    const random = SUGGESTIONS[Math.floor(Math.random() * SUGGESTIONS.length)];
    setPrompt(random);
  };

  const aspectRatios: AspectRatio[] = ['1:1', '16:9', '9:16', '4:3', '3:4'];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative glass p-4 rounded-[2rem] border border-white/10 group-focus-within:border-indigo-500/50 transition-all duration-300 shadow-2xl">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe what you want to see..."
            className="w-full bg-transparent border-none outline-none text-white text-lg placeholder-gray-500 resize-none h-32 p-2"
            disabled={isGenerating}
          />
          
          <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wider px-2">Aspect Ratio:</span>
              <div className="flex gap-1 p-1 bg-black/20 rounded-xl">
                {aspectRatios.map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                      aspectRatio === ratio 
                      ? 'bg-indigo-600 text-white' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={getRandomSuggestion}
                className="!p-2 h-10 w-10 !rounded-xl"
                title="Random Suggestion"
              >
                <Wand2 size={20} />
              </Button>
              {prompt && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setPrompt('')}
                  className="!p-2 h-10 w-10 !rounded-xl text-red-400 hover:text-red-300"
                  title="Clear"
                >
                  <Trash2 size={20} />
                </Button>
              )}
              <Button
                type="submit"
                isLoading={isGenerating}
                className="rounded-xl px-8"
              >
                <span>Generate</span>
                <Send size={18} />
              </Button>
            </div>
          </div>
        </div>
      </form>
      
      <div className="flex flex-wrap gap-2 justify-center">
        {SUGGESTIONS.slice(0, 3).map((s, idx) => (
          <button
            key={idx}
            onClick={() => setPrompt(s)}
            className="text-xs px-3 py-1.5 rounded-full glass border border-white/5 text-gray-400 hover:text-white hover:border-white/20 transition-all whitespace-nowrap"
          >
            {s.substring(0, 30)}...
          </button>
        ))}
      </div>
    </div>
  );
};

export default PromptInput;

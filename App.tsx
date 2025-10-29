
import React, { useState, useCallback } from 'react';
import { generatePhilosophicalQuote } from './services/geminiService';
import type { Quote } from './types';
import QuoteDisplay from './components/QuoteDisplay';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<string>('');
  const [generatedQuote, setGeneratedQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateQuote = useCallback(async () => {
    if (!userInput.trim()) {
      setError("Please describe how you're feeling.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedQuote(null);

    try {
      const quote = await generatePhilosophicalQuote(userInput);
      setGeneratedQuote(quote);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to generate a quote. ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [userInput]);
  
  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleGenerateQuote();
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200 flex flex-col items-center justify-center p-4 bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-800 dark:to-gray-900">
      <main className="w-full max-w-2xl mx-auto">
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg shadow-2xl rounded-2xl p-8 transition-all duration-300">
          <header className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
              The Philosopher's Mirror
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">
              Reflect on your feelings, receive timeless wisdom.
            </p>
          </header>

          <div className="space-y-6">
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={handleTextareaKeyDown}
              placeholder="How are you feeling today? For example: 'I feel overwhelmed by my responsibilities.'"
              className="w-full h-32 p-4 text-base bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 resize-none placeholder-gray-500 dark:placeholder-gray-400"
              disabled={isLoading}
            />
            <button
              onClick={handleGenerateQuote}
              disabled={isLoading || !userInput.trim()}
              className="w-full flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:transform-none"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner />
                  <span>Contemplating...</span>
                </>
              ) : (
                'Find Wisdom'
              )}
            </button>
            <div className="text-center text-sm text-gray-500 dark:text-gray-400">
                Or press <kbd className="px-2 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg dark:bg-gray-600 dark:text-gray-100 dark:border-gray-500">Ctrl</kbd> + <kbd className="px-2 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg dark:bg-gray-600 dark:text-gray-100 dark:border-gray-500">Enter</kbd> to generate.
            </div>
          </div>

          <div className="mt-8 min-h-[150px]">
            {error && (
              <div className="text-center text-red-500 dark:text-red-400 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">
                <p>{error}</p>
              </div>
            )}
            {generatedQuote && <QuoteDisplay quote={generatedQuote.quote} author={generatedQuote.author} />}
          </div>
        </div>
      </main>
      <footer className="text-center mt-8 text-gray-500 dark:text-gray-400 text-sm">
        <p>Powered by AI & Ancient Wisdom</p>
      </footer>
    </div>
  );
};

export default App;

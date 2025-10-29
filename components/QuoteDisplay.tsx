
import React from 'react';

interface QuoteDisplayProps {
  quote: string;
  author: string;
}

const QuoteDisplay: React.FC<QuoteDisplayProps> = ({ quote, author }) => {
  return (
    <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg border-l-4 border-indigo-500 animate-fade-in">
      <blockquote className="relative">
        <p className="text-xl md:text-2xl font-serif italic text-gray-800 dark:text-gray-200">
          “{quote}”
        </p>
      </blockquote>
      <figcaption className="text-right mt-4 text-lg font-semibold text-gray-600 dark:text-gray-400">
        — {author}
      </figcaption>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default QuoteDisplay;

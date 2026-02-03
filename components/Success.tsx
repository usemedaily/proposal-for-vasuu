import React, { useState } from 'react';
import { GIFS, SUCCESS_MESSAGE, SUCCESS_TITLE } from '../constants';
import SpecialSurprise from './SpecialSurprise';

interface SuccessProps {
  onStopAudio: () => void;
}

const Success: React.FC<SuccessProps> = ({ onStopAudio }) => {
  const [showSurprise, setShowSurprise] = useState(false);

  const handleContinue = () => {
    // We don't stop audio yet, we let the user click the envelope seal first
    setShowSurprise(true);
  };

  // If the user has clicked continue, show the special Vintage Letter
  if (showSurprise) {
    return (
      <SpecialSurprise 
        onBack={() => setShowSurprise(false)} 
        onOpenLetter={onStopAudio} // Stop the happy music when letter opens
      />
    );
  }

  // Initial Success Screen
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center z-10 relative overflow-hidden">
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-6 w-full max-w-xs animate-bounce-in">
          <img
            src={GIFS.success.url}
            alt={GIFS.success.alt}
            className="rounded-lg shadow-2xl w-full border-4 border-white"
          />
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-pink-600 mb-4 drop-shadow-sm bg-white/50 backdrop-blur-sm rounded-xl p-2 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
          {SUCCESS_TITLE}
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-700 font-semibold max-w-lg mb-8 bg-white/40 backdrop-blur-sm p-4 rounded-xl shadow-sm animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s' }}>
          {SUCCESS_MESSAGE}
        </p>

        <button
          onClick={handleContinue}
          className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-full text-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-fade-in-up opacity-0"
          style={{ animationDelay: '1s' }}
        >
          <span className="flex items-center gap-2">
            One last surprise... 
            <span className="group-hover:translate-x-1 transition-transform">💌</span>
          </span>
        </button>
      </div>
    </div>
  );
};

export default Success;
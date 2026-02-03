import React, { useState } from 'react';
import { GIFS, REJECTION_GIFS, REJECTION_PHRASES } from '../constants';

interface ProposalProps {
  onAccept: () => void;
}

const Proposal: React.FC<ProposalProps> = ({ onAccept }) => {
  const [noCount, setNoCount] = useState(0);

  // Dynamic yes button size calculation
  // Base size 1rem (text-base) -> Scales up
  const yesButtonSize = noCount * 20 + 16; 
  
  // Logic to cycle through GIFs based on clicks
  const getGif = () => {
    // 0 = Initial Idle state
    if (noCount === 0) return GIFS.idle;
    
    // Cycle through the array of 8 rejection GIFs
    // (noCount - 1) ensures the first 'No' click uses the first GIF in the array
    const index = (noCount - 1) % REJECTION_GIFS.length;
    return REJECTION_GIFS[index];
  };

  const currentGif = getGif();

  // Logic to cycle through rejection phrases
  const getNoButtonText = () => {
    return REJECTION_PHRASES[Math.min(noCount, REJECTION_PHRASES.length - 1)];
  };

  const text = "Will you be my girlfriend?";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center z-10 relative">
      {/* Fixed height container to prevent layout shifts */}
      <div className="mb-8 relative w-full max-w-xs h-64 flex items-center justify-center animate-fade-in">
        <img
          src={currentGif.url}
          alt={currentGif.alt}
          // Changed object-cover to object-contain so the whole GIF is always visible
          className="rounded-lg drop-shadow-xl object-contain w-full h-full animate-bounce-slow"
        />
      </div>

      <h1 className="text-3xl md:text-5xl font-bold text-pink-600 mb-8 drop-shadow-sm leading-tight flex flex-wrap justify-center gap-2">
         {/* Character by character reveal */}
         {text.split(' ').map((word, wIndex) => (
            <span key={wIndex} className="inline-block whitespace-nowrap">
              {word.split('').map((char, cIndex) => (
                <span 
                  key={cIndex} 
                  className="inline-block animate-fade-in-up opacity-0"
                  style={{ animationDelay: `${(wIndex * 0.1) + (cIndex * 0.05)}s` }}
                >
                  {char}
                </span>
              ))}
            </span>
         ))}
      </h1>

      <div className="flex flex-wrap justify-center items-center gap-4">
        <button
          className="bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-size"
          style={{ fontSize: `${yesButtonSize}px`, padding: '0.5em 1em' }}
          onClick={onAccept}
        >
          Yes
        </button>

        <button
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all duration-300 transform hover:rotate-12 hover:scale-90 active:scale-75 text-lg"
          onClick={() => setNoCount(noCount + 1)}
        >
          {getNoButtonText()}
        </button>
      </div>
    </div>
  );
};

export default Proposal;
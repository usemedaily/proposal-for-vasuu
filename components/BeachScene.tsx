import React, { useState } from 'react';
import { SHELL_MEMORIES } from '../constants';
import StarryBackground from './StarryBackground';

interface BeachSceneProps {
  onComplete: () => void;
}

const BeachScene: React.FC<BeachSceneProps> = ({ onComplete }) => {
  const [collectedShells, setCollectedShells] = useState<number[]>([]);
  const [activeMemory, setActiveMemory] = useState<string | null>(null);

  // Shell positions tailored for the curve of the sand
  const shellPositions = [
    { left: '10%', bottom: '15%', delay: '0s' },
    { left: '30%', bottom: '25%', delay: '1s' },
    { left: '50%', bottom: '20%', delay: '0.5s' },
    { left: '70%', bottom: '30%', delay: '1.5s' },
    { left: '90%', bottom: '15%', delay: '2s' },
  ];

  const handleShellClick = (index: number) => {
    if (!collectedShells.includes(index)) {
      setCollectedShells([...collectedShells, index]);
    }
    setActiveMemory(SHELL_MEMORIES[index % SHELL_MEMORIES.length]);
  };

  const closeMemory = () => {
    setActiveMemory(null);
  };

  const allCollected = collectedShells.length === shellPositions.length;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-indigo-950 via-purple-900 to-indigo-900 text-white select-none font-nunito">
      
      {/* --- SKY LAYER --- */}
      <div className="absolute inset-0 h-3/4">
          <StarryBackground />
          
          {/* Cute Moon */}
          <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-yellow-100 shadow-[0_0_60px_rgba(255,255,200,0.6)] animate-pulse">
            <div className="absolute top-4 left-6 w-3 h-3 bg-yellow-200/50 rounded-full" />
            <div className="absolute bottom-6 right-8 w-5 h-5 bg-yellow-200/50 rounded-full" />
          </div>
      </div>

      {/* --- WAVES LAYER (Cartoonish/Rounded) --- */}
      <div className="absolute bottom-0 w-full h-[40%] z-0">
          {/* Back Wave */}
          <div className="absolute bottom-10 w-[200%] h-full left-[-20%] opacity-60 animate-swell-slow text-blue-800">
             <svg viewBox="0 0 1440 320" className="w-full h-full fill-current">
                <path d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
             </svg>
          </div>
          
          {/* Middle Wave */}
          <div className="absolute bottom-0 w-[200%] h-full left-[-10%] opacity-80 animate-swell text-blue-600">
             <svg viewBox="0 0 1440 320" className="w-full h-full fill-current">
                <path d="M0,192L48,202.7C96,213,192,235,288,229.3C384,224,480,192,576,176C672,160,768,160,864,170.7C960,181,1056,203,1152,197.3C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
             </svg>
          </div>
      </div>

      {/* --- SAND LAYER (Rounded/Soft) --- */}
      <div className="absolute bottom-0 w-full h-[20%] z-10 text-[#292524]">
         {/* Using a darker sand color for night time: Warm Gray/Stone */}
         <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute bottom-0 w-full h-[150%] fill-[#453C38]">
             <path d="M0,160L60,165.3C120,171,240,181,360,176C480,171,600,149,720,144C840,139,960,149,1080,165.3C1200,181,1320,203,1380,213.3L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
         </svg>
      </div>

      {/* --- INTERACTIVE SHELLS --- */}
      <div className="absolute inset-0 z-20 pointer-events-none">
          <div className="w-full h-full relative pointer-events-auto">
            {shellPositions.map((pos, index) => (
                <button
                key={index}
                onClick={() => handleShellClick(index)}
                className={`absolute transition-all duration-500 transform
                    ${collectedShells.includes(index) 
                        ? 'opacity-50 grayscale scale-90' 
                        : 'animate-bounce-slow hover:scale-110 hover:rotate-12'
                    }
                `}
                style={{
                    left: pos.left,
                    bottom: pos.bottom,
                    animationDelay: pos.delay
                }}
                >
                <div className="text-4xl md:text-5xl filter drop-shadow-lg">
                    🐚
                </div>
                </button>
            ))}
          </div>
      </div>

      {/* --- INSTRUCTION TEXT --- */}
      <div className="absolute top-20 w-full text-center z-20">
        <h2 className="text-2xl md:text-3xl font-bold text-pink-200 drop-shadow-md animate-fade-in-up">
          {allCollected ? "The tide is turning..." : "Collect the shells"}
        </h2>
        {!allCollected && (
            <p className="text-indigo-200 text-sm mt-2 opacity-80 animate-pulse">
                Each one holds a secret
            </p>
        )}
      </div>

      {/* --- POPUP MEMORY (Puzzle Style) --- */}
      {activeMemory && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] animate-bounce-in border-4 border-pink-200">
            <div className="text-4xl mb-4">✨</div>
            <p className="text-lg md:text-xl font-bold text-gray-700 mb-6 leading-relaxed font-nunito">
               "{activeMemory}"
            </p>
            <button 
              onClick={closeMemory}
              className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition hover:scale-105 active:scale-95"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* --- NEXT BUTTON --- */}
      {allCollected && !activeMemory && (
        <div className="absolute bottom-10 w-full flex justify-center z-30 animate-fade-in-up">
           <button
            onClick={onComplete}
            className="bg-white text-indigo-900 font-extrabold text-lg py-4 px-10 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] transform hover:scale-105 transition-all flex items-center gap-2 border-2 border-indigo-100"
          >
            Look at the Stars <span>✨</span>
          </button>
        </div>
      )}

    </div>
  );
};

export default BeachScene;
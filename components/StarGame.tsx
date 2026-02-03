import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AUDIO_TWINKLE, STAR_MEMORIES } from '../constants';
import StarryBackground from './StarryBackground';
import { Memory } from '../types';

interface StarGameProps {
  onComplete: () => void;
}

interface Star {
  id: number;
  x: number; // 0-100% (Initial Water Position)
  y: number; // 0-100% relative to container
  angle: number; // Position on the heart curve (0 to 2PI)
  isCollected: boolean;
  memory: Memory;
}

interface FillerStar {
  id: number;
  angle: number; // Position on the heart curve
  offset: number; // Random offset from the line for natural look
  size: number;
}

const StarGame: React.FC<StarGameProps> = ({ onComplete }) => {
  const [stars, setStars] = useState<Star[]>([]);
  const [fillerStars, setFillerStars] = useState<FillerStar[]>([]);
  const [allCollected, setAllCollected] = useState(false);
  const [showButton, setShowButton] = useState(false);
  
  // State for the currently displayed memory
  const [activeMemory, setActiveMemory] = useState<Memory | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  // Audio for twinkle
  const twinkleAudio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // 1. Setup Memory Stars
    const newStars = STAR_MEMORIES.map((memory, i) => {
      const angle = (i / STAR_MEMORIES.length) * Math.PI * 2;
      return {
        id: i,
        x: Math.random() * 80 + 5, 
        y: Math.random() * 60 + 10,
        angle: angle, 
        isCollected: false,
        memory: memory
      };
    });
    setStars(newStars);

    // 2. Setup Filler Stars
    const fillers: FillerStar[] = [];
    const fillerCount = 40;
    for(let i=0; i<fillerCount; i++) {
        fillers.push({
            id: i,
            angle: Math.random() * Math.PI * 2, 
            offset: (Math.random() - 0.5) * 2, 
            size: Math.random() * 2 + 1 
        });
    }
    setFillerStars(fillers);

    twinkleAudio.current = new Audio(AUDIO_TWINKLE);
  }, []);

  useEffect(() => {
    if (stars.length > 0 && stars.every(s => s.isCollected)) {
      setTimeout(() => setAllCollected(true), 1000);
      setTimeout(() => setShowButton(true), 4000); 
    }
  }, [stars]);

  const handleStarClick = (star: Star) => {
    if (twinkleAudio.current) {
        twinkleAudio.current.currentTime = 0;
        twinkleAudio.current.play().catch(() => {});
    }

    setStars(prev => prev.map(s => 
      s.id === star.id ? { ...s, isCollected: true } : s
    ));

    // Reset flip state before showing new memory
    setIsFlipped(false);
    setActiveMemory(star.memory);
  };

  const closeMemory = () => {
    setActiveMemory(null);
    setIsFlipped(false);
  };

  // --- MATH: Heart Curve ---
  const getHeartPosition = (angle: number, scale = 1.8) => {
    const xRaw = 16 * Math.pow(Math.sin(angle), 3);
    const yRaw = -(13 * Math.cos(angle) - 5 * Math.cos(2*angle) - 2 * Math.cos(3*angle) - Math.cos(4*angle));
    const left = 50 + (xRaw * scale); 
    const top = 45 + (yRaw * scale); 
    return { left, top };
  };

  const constellationPath = useMemo(() => {
    const allAngles = [
        ...stars.map(s => s.angle),
        ...fillerStars.map(f => f.angle)
    ].sort((a, b) => a - b);
    if (allAngles.length === 0) return "";
    return allAngles.map(angle => {
        const { left, top } = getHeartPosition(angle);
        return `${left},${top}`;
    }).join(" ");
  }, [stars, fillerStars]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-900 select-none perspective-[1000px]">
      
      {/* Sky Container */}
      <div className={`absolute top-0 left-0 w-full h-[60%] bg-gradient-to-b from-black via-slate-900 to-blue-900 transition-all duration-1000 z-10 ${allCollected ? 'border-b-0' : 'border-b border-blue-500/30'}`}>
          <StarryBackground />
          <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-yellow-50 blur-sm opacity-80 shadow-[0_0_60px_rgba(255,255,200,0.5)] z-20"></div>

          {/* Constellation Layer */}
          <div className="absolute inset-0 z-20 pointer-events-none">
              <svg className="w-full h-full opacity-30">
                 <polygon points={constellationPath} fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="4 4" className="animate-pulse" />
              </svg>

              {/* Filler Stars */}
              {fillerStars.map((f) => {
                  const { left, top } = getHeartPosition(f.angle);
                  const finalLeft = left + (Math.random() - 0.5); 
                  const finalTop = top + (Math.random() - 0.5);
                  return <div key={`filler-${f.id}`} className="absolute bg-blue-100 rounded-full animate-blink" style={{ left: `${finalLeft}%`, top: `${finalTop}%`, width: `${f.size}px`, height: `${f.size}px`, opacity: 0.4, animationDelay: `${Math.random() * 5}s` }} />;
              })}
          </div>

          {/* Collected Memory Stars */}
          {stars.filter(s => s.isCollected).map((s) => {
             const { left, top } = getHeartPosition(s.angle);
             return (
             <motion.div
               key={s.id}
               initial={{ scale: 0, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               layoutId={`star-${s.id}`}
               className="absolute z-30"
               style={{ left: `${left}%`, top: `${top}%` }}
             >
               <div className="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
                 <div className="absolute w-6 h-6 bg-pink-200 rounded-full blur-[6px] opacity-60 animate-pulse"></div>
                 <span className="relative text-white text-xl drop-shadow-[0_0_8px_rgba(255,255,255,1)]">✦</span>
               </div>
             </motion.div>
          )})}
      </div>

      {/* Water Reflection Container */}
      <div 
        onClick={closeMemory} 
        className={`absolute bottom-0 left-0 w-full h-[40%] bg-gradient-to-b from-blue-900/50 to-black transition-all duration-1000 z-20 overflow-hidden ${allCollected ? 'translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'}`}
      >
         <div className="absolute inset-0 bg-blue-500/10 backdrop-blur-[1px]"></div>
         {stars.map((s) => (
           !s.isCollected && (
             <button
                key={s.id}
                onClick={(e) => { e.stopPropagation(); handleStarClick(s); }}
                className="absolute text-blue-200 opacity-60 hover:opacity-100 hover:scale-125 transition-all duration-300 animate-pulse p-6"
                style={{ left: `${s.x}%`, top: `${s.y}%`, transform: 'scaleY(-1)', fontSize: `${Math.random() * 10 + 24}px` }}
             >
                ★
             </button>
           )
         ))}
         {!allCollected && !activeMemory && (
           <div className="absolute bottom-4 w-full text-center pointer-events-none z-30">
             <p className="text-blue-200/50 text-sm">Tap the stars in the water to collect memories...</p>
           </div>
         )}
      </div>

      {/* --- POLAROID POPUP --- */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMemory}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 cursor-pointer"
          >
             {/* 3D Card Container */}
             <div 
                className="relative w-72 h-96 md:w-80 md:h-[28rem] cursor-pointer group" 
                onClick={(e) => { e.stopPropagation(); setIsFlipped(!isFlipped); }}
                style={{ perspective: '1000px' }}
             >
                <motion.div
                  initial={{ rotateY: 180, scale: 0.5, y: 300 }}
                  animate={{ rotateY: isFlipped ? 180 : 0, scale: 1, y: 0 }}
                  exit={{ rotateY: 180, scale: 0.5, y: 300, opacity: 0 }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="w-full h-full relative"
                >
                    {/* --- FRONT SIDE (Photo) --- */}
                    <div 
                        className="absolute inset-0 backface-hidden bg-white p-4 pb-12 shadow-2xl rounded-sm transform rotate-1 flex flex-col"
                        style={{ backfaceVisibility: 'hidden' }}
                    >
                         {/* Photo Area */}
                         <div className="w-full h-64 bg-gray-200 overflow-hidden shadow-inner flex items-center justify-center relative">
                            {activeMemory.image ? (
                                <img src={activeMemory.image} alt={activeMemory.date} className="w-full h-full object-cover" />
                            ) : (
                                <div className="text-4xl text-gray-300">📷</div>
                            )}
                            {/* Gloss Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none"></div>
                         </div>
                         
                         {/* Date Area (Handwritten) */}
                         <div className="mt-4 text-center">
                             <p className="font-dancing text-3xl text-gray-700 transform -rotate-2">{activeMemory.date}</p>
                         </div>
                         
                         <div className="absolute bottom-2 right-4 text-gray-300 text-[10px] animate-pulse">
                             (Click to flip)
                         </div>
                    </div>

                    {/* --- BACK SIDE (Text) --- */}
                    <div 
                        className="absolute inset-0 backface-hidden bg-[#fdfbf7] p-6 shadow-2xl rounded-sm flex flex-col justify-center items-center text-center transform rotate-1"
                        style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                        {/* Tape Graphic */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-yellow-200/60 rotate-2 shadow-sm"></div>

                        <div className="font-serif text-lg leading-loose text-gray-700 italic">
                            "{activeMemory.description}"
                        </div>
                        
                        <div className="mt-8 text-pink-400 font-dancing text-xl">
                            - Love, Me
                        </div>

                        <div className="absolute bottom-2 right-4 text-gray-300 text-[10px]">
                             (Click to see photo)
                        </div>
                    </div>
                </motion.div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- FINAL MESSAGE --- */}
      {allCollected && (
        <div className="absolute bottom-0 left-0 w-full h-[40%] flex flex-col items-center justify-center z-30 p-8 text-center pointer-events-none">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="max-w-xl pointer-events-auto"
            >
                <p className="text-xl md:text-2xl font-serif text-pink-200 leading-relaxed drop-shadow-md bg-black/20 p-4 rounded-xl backdrop-blur-sm">
                   "Every star holds a memory, but my favorite story is the one we are writing right now."
                </p>
            </motion.div>
            
            <AnimatePresence>
                {showButton && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mt-8 pointer-events-auto"
                    >
                        <button
                            onClick={onComplete}
                            className="px-8 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(236,72,153,0.6)] transition-all transform hover:scale-105"
                        >
                            Let Our Love Bloom 🌸
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
      )}

    </div>
  );
};

export default StarGame;
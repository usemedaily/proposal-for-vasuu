import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { LETTER_TEXT, AUDIO_ROMANTIC, STAR_MEMORIES } from '../constants';

interface SpecialSurpriseProps {
  onBack: () => void;
  onOpenLetter: () => void;
}

const SpecialSurprise: React.FC<SpecialSurpriseProps> = ({ onBack, onOpenLetter }) => {
  const [stage, setStage] = useState<'closed' | 'opening' | 'reading' | 'finale'>('closed');
  const [typedNote, setTypedNote] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    // Initialize Music
    audioRef.current = new Audio(AUDIO_ROMANTIC);
    audioRef.current.loop = true;
    audioRef.current.volume = 0; // Start silent

    return () => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
        }
    };
  }, []);

  // Cycle photos in finale
  useEffect(() => {
    if (stage === 'finale') {
        const interval = setInterval(() => {
            setPhotoIndex(prev => (prev + 1) % STAR_MEMORIES.length);
        }, 3000);
        return () => clearInterval(interval);
    }
  }, [stage]);

  // Handle the Wax Seal Click
  const handleOpen = () => {
    onOpenLetter(); // Trigger main app audio stop
    setStage('opening');
    
    // Fade in letter music
    if (audioRef.current) {
        audioRef.current.play().catch(e => console.log("Audio autoplay prevented", e));
        audioRef.current.volume = 0.4;
    }
    
    // Sequence: Break Seal -> Open Flap -> Slide Letter Up -> Show Full View
    setTimeout(() => {
      setStage('reading');
    }, 1500);
  };

  const handleFinalYes = () => {
      setStage('finale');
      
      // Swell Music Volume
      if (audioRef.current) {
        const fadeInterval = setInterval(() => {
            if (audioRef.current && audioRef.current.volume < 1.0) {
                audioRef.current.volume = Math.min(1.0, audioRef.current.volume + 0.05);
            } else {
                clearInterval(fadeInterval);
            }
        }, 200);
      }

      // Massive Fireworks
      const duration = 15 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };
      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        
        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
  };

  useEffect(() => {
    if (stage === 'reading') {
      let i = 0;
      const speed = 40; // Typing speed in ms
      const interval = setInterval(() => {
        setTypedNote(LETTER_TEXT.slice(0, i + 1));
        i++;
        if (i >= LETTER_TEXT.length) clearInterval(interval);
      }, speed);
      return () => clearInterval(interval);
    }
  }, [stage]);

  // Construct WhatsApp Link
  const waMessage = encodeURIComponent("it's a yessss Daddy....💋💋💋 , please make me yours..😚😚😚 ,i always wanted to be punished by you daddy 🤤🤤 , i love you daddy 💋❤️💕💖");
  const waLink = `https://wa.me/8123245359?text=${waMessage}`; // Opens user picker or specific number if provided

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 perspective-[1500px] overflow-hidden">
      
      {/* 1. CLOSED / OPENING ENVELOPE STAGE */}
      <AnimatePresence>
        {(stage === 'closed' || stage === 'opening') && (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
                scale: stage === 'opening' ? 3 : 1, 
                opacity: stage === 'opening' ? 0 : 1,
                y: stage === 'opening' ? 500 : 0
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="relative"
            onClick={stage === 'closed' ? handleOpen : undefined}
          >
             <div className="relative w-80 h-52 bg-[#f0e6d2] shadow-2xl rounded-sm flex items-center justify-center cursor-pointer group hover:scale-105 transition-transform duration-500">
                <div className="absolute inset-0 border-r-[160px] border-b-[100px] border-l-[160px] border-r-[#e6dabf] border-b-[#dccbb0] border-l-[#e6dabf] border-t-transparent rounded-sm"></div>
                <div 
                    className={`absolute top-0 w-0 h-0 border-l-[160px] border-r-[160px] border-t-[110px] border-l-transparent border-r-transparent border-t-[#f5ebd9] origin-top transition-transform duration-1000 ease-in-out z-20 drop-shadow-md
                    ${stage === 'opening' ? 'rotate-x-180 scale-y-0 opacity-0' : 'group-hover:rotate-x-12'}
                    `}
                    style={{ transformStyle: 'preserve-3d' }}
                ></div>
                <div 
                    className={`absolute z-30 flex items-center justify-center transition-all duration-500
                    ${stage === 'opening' ? 'scale-150 opacity-0' : 'scale-100'}
                    `}
                >
                    <div className="w-16 h-16 rounded-full bg-red-800 shadow-[0_4px_6px_rgba(0,0,0,0.4)] border-4 border-red-900 flex items-center justify-center relative">
                        <div className="absolute inset-0 rounded-full border-2 border-red-700/50 opacity-50"></div>
                        <span className="font-serif text-3xl text-red-950 font-bold drop-shadow-sm">V</span>
                    </div>
                </div>
                {stage === 'closed' && (
                    <div className="absolute -bottom-12 text-white/80 font-serif tracking-widest text-sm animate-pulse">
                        BREAK THE SEAL
                    </div>
                )}
             </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* 2. READING STAGE (Paper Unfolded) */}
      <AnimatePresence>
        {stage === 'reading' && (
            <motion.div
                initial={{ opacity: 0, y: 100, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ scale: 0.5, opacity: 0, y: -200, transition: { duration: 1.5 } }} // Zoom out exit
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative w-full max-w-lg h-[80vh] bg-[#fffaf0] shadow-[0_0_50px_rgba(255,255,255,0.2)] rounded-lg overflow-hidden flex flex-col"
            >
                <div className="absolute inset-0 pointer-events-none opacity-30 paper-texture mix-blend-multiply"></div>
                <div className="h-2 w-full bg-gradient-to-r from-red-800 via-red-600 to-red-800 opacity-80"></div>

                <div className="flex-1 overflow-y-auto p-8 md:p-12 relative z-10 custom-scrollbar">
                    <div className="text-right text-gray-400 font-caveat text-xl mb-6 transform -rotate-2">
                        {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </div>

                    <div className="font-caveat text-3xl md:text-4xl leading-relaxed text-gray-800 whitespace-pre-wrap">
                        {typedNote}
                        <span className="inline-block w-2 h-8 bg-gray-400 animate-blink ml-1 align-middle"></span>
                    </div>

                    {typedNote.length === LETTER_TEXT.length && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="mt-12 text-center pb-8"
                        >
                            <div className="w-full h-px bg-gray-300 mb-6"></div>
                            
                            <button 
                                onClick={handleFinalYes}
                                className="bg-rose-600 text-white font-caveat text-3xl px-8 py-3 rounded-full shadow-xl hover:bg-rose-700 hover:scale-110 transition-all animate-bounce"
                            >
                                YES! ❤️
                            </button>
                        </motion.div>
                    )}
                </div>

                <button 
                    onClick={onBack}
                    className="absolute top-4 right-4 z-50 text-gray-400 hover:text-gray-800 transition-colors bg-black/5 hover:bg-black/10 rounded-full w-8 h-8 flex items-center justify-center"
                >
                    ✕
                </button>
            </motion.div>
        )}
      </AnimatePresence>

      {/* 3. FINALE STAGE */}
      <AnimatePresence>
        {stage === 'finale' && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
                className="absolute inset-0 z-50 flex flex-col items-center justify-center text-center overflow-hidden"
            >
                {/* Background Photo Slideshow */}
                <div className="absolute inset-0 z-0">
                    <AnimatePresence mode="wait">
                        <motion.img 
                            key={photoIndex}
                            src={STAR_MEMORIES[photoIndex].image}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 0.4, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 2 }}
                            className="w-full h-full object-cover blur-sm"
                        />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80"></div>
                </div>

                {/* Foreground Content */}
                <div className="relative z-10 flex flex-col items-center p-6">
                    <motion.h1 
                        initial={{ scale: 0.5, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 1.5, type: "spring" }}
                        className="text-6xl md:text-8xl font-dancing font-bold text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-amber-500 drop-shadow-[0_0_20px_rgba(251,191,36,0.5)] mb-4"
                    >
                        FOREVER
                    </motion.h1>
                    
                    <motion.h2
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5, duration: 1 }}
                        className="text-3xl md:text-5xl font-caveat text-pink-200 mb-12"
                    >
                        & ALWAYS
                    </motion.h2>

                    {/* Stacked Polaroid */}
                    <motion.div 
                        initial={{ rotate: -10, y: 100, opacity: 0 }}
                        animate={{ rotate: 3, y: 0, opacity: 1 }}
                        transition={{ delay: 2, duration: 1 }}
                        className="bg-white p-3 pb-8 rounded shadow-2xl transform rotate-3 max-w-xs md:max-w-sm"
                    >
                        <div className="w-full aspect-[4/3] bg-gray-100 overflow-hidden mb-2">
                             <motion.img 
                                key={`polaroid-${photoIndex}`}
                                src={STAR_MEMORIES[photoIndex].image}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5 }}
                                className="w-full h-full object-cover"
                             />
                        </div>
                        <p className="font-caveat text-2xl text-gray-800">Shreyash & Vasuu</p>
                    </motion.div>

                    {/* WhatsApp Button */}
                    <motion.a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 4 }}
                        className="mt-12 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg flex items-center gap-2 transition-all hover:scale-105"
                    >
                        <span>💬</span> Reply to Shreyash
                    </motion.a>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default SpecialSurprise;
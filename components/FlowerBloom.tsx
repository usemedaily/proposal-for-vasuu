import React, { useState, useEffect, useCallback } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence, animate, Variants } from 'framer-motion';
import confetti from 'canvas-confetti';

interface FlowerBloomProps {
  onComplete: () => void;
}

type FlowerType = 'rose' | 'sunflower' | 'tulip';

// --- ASSETS & PAPER STYLES ---

const PaperDefs = () => (
  <defs>
    {/* Shadow Box Filter: Multi-layered shadows for deep depth */}
    <filter id="shadow-box-depth" x="-50%" y="-50%" width="200%" height="200%">
      {/* Sharp offset shadow for layer definition */}
      <feDropShadow dx="1" dy="2" stdDeviation="1" floodColor="#000" floodOpacity="0.4"/>
      {/* Soft ambient shadow for 'floating' effect */}
      <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#000" floodOpacity="0.2"/>
    </filter>
    
    {/* Gradients for depth - slightly more saturated for shadow box look */}
    <linearGradient id="roseGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fb7185" />
      <stop offset="50%" stopColor="#e11d48" />
      <stop offset="100%" stopColor="#9f1239" />
    </linearGradient>
    
    <linearGradient id="sunflowerGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#fcd34d" />
      <stop offset="100%" stopColor="#d97706" />
    </linearGradient>

    <linearGradient id="tulipGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#e879f9" />
      <stop offset="50%" stopColor="#a855f7" />
      <stop offset="100%" stopColor="#7e22ce" />
    </linearGradient>

    <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1">
       <stop offset="0%" stopColor="#84cc16" />
       <stop offset="100%" stopColor="#3f6212" />
    </linearGradient>
  </defs>
);

// -- ANIMATION VARIANTS --

const bloomContainerVariants: Variants = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      when: "beforeChildren",
      staggerChildren: 0.15
    }
  }
};

const petalVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5, rotate: 0 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    rotate: 0,
    transition: { type: "spring", stiffness: 150, damping: 12 }
  }
};

const breathingVariants: Variants = {
    animate: {
        scale: [1, 1.03, 1],
        rotate: [0, 1, -1, 0],
        transition: {
            duration: 4,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "reverse"
        }
    }
};

// -- BUDS --

const Bud = ({ type, rotate }: { type: FlowerType; rotate: any }) => {
    const style = { filter: "url(#shadow-box-depth)" };
    return (
        <motion.g style={{ rotate }} className="origin-bottom">
             <path d="M-8,0 Q-12,-20 0,-30 Q12,-20 8,0" fill="url(#leafGrad)" stroke="#3f6212" strokeWidth="0.5" style={style} />
             {/* Peek color */}
             <circle cx="0" cy="-25" r="5" fill={type === 'rose' ? '#be123c' : type === 'sunflower' ? '#b45309' : '#9333ea'} style={style} />
        </motion.g>
    );
};

// -- DETAILED FLOWERS --

const PaperRose = () => (
    <motion.g
        variants={bloomContainerVariants}
        initial="hidden"
        animate="visible"
        className="origin-bottom"
    >
        {/* Layer 1: Base Petals (Wide) */}
        <motion.path variants={petalVariants} d="M-25,-30 C-35,-60 35,-60 25,-30 C20,-10 -20,-10 -25,-30" fill="#881337" filter="url(#shadow-box-depth)" />
        
        {/* Layer 2: Left/Right overlapping petals */}
        <motion.path variants={petalVariants} d="M-20,-40 C-30,-70 0,-80 0,-40" fill="#be123c" filter="url(#shadow-box-depth)" />
        <motion.path variants={petalVariants} d="M20,-40 C30,-70 0,-80 0,-40" fill="#be123c" filter="url(#shadow-box-depth)" />
        
        {/* Layer 3: Central Cup */}
        <motion.path variants={petalVariants} d="M0,-25 C-20,-25 -20,-65 0,-70 C20,-65 20,-25 0,-25" fill="url(#roseGrad)" filter="url(#shadow-box-depth)" />
        
        {/* Detail: Inner Swirl */}
        <motion.path variants={petalVariants} d="M-5,-50 Q0,-60 5,-50" stroke="#fecdd3" strokeWidth="2" strokeLinecap="round" fill="none" />
    </motion.g>
);

const PaperSunflower = () => (
    <motion.g
        variants={bloomContainerVariants}
        initial="hidden"
        animate="visible"
    >
        {/* Layer 1: Back Petals */}
        <motion.g variants={petalVariants}>
            {[22, 67, 112, 157, 202, 247, 292, 337].map((deg, i) => (
                 <path 
                    key={`back-${i}`}
                    d="M0,0 Q-8,-45 0,-65 Q8,-45 0,0" 
                    fill="#b45309" 
                    transform={`rotate(${deg})`}
                    filter="url(#shadow-box-depth)"
                 />
            ))}
        </motion.g>

        {/* Layer 2: Front Petals */}
        <motion.g variants={petalVariants}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
                 <path 
                    key={`front-${i}`}
                    d="M0,0 Q-10,-40 0,-60 Q10,-40 0,0" 
                    fill="url(#sunflowerGrad)" 
                    transform={`rotate(${deg})`}
                    filter="url(#shadow-box-depth)"
                 />
            ))}
        </motion.g>

        {/* Center Disk */}
        <motion.circle variants={petalVariants} cx="0" cy="0" r="18" fill="#451a03" filter="url(#shadow-box-depth)" />
        <motion.circle variants={petalVariants} cx="0" cy="0" r="14" fill="#78350f" stroke="#451a03" strokeWidth="1" strokeDasharray="2 2" />
    </motion.g>
);

const PaperTulip = () => (
    <motion.g
        variants={bloomContainerVariants}
        initial="hidden"
        animate="visible"
    >
        {/* Left Side Petal */}
        <motion.path variants={petalVariants} d="M0,0 Q-30,-20 -25,-60 Q-10,-75 0,-50" fill="#6b21a8" filter="url(#shadow-box-depth)" />
        
        {/* Right Side Petal */}
        <motion.path variants={petalVariants} d="M0,0 Q30,-20 25,-60 Q10,-75 0,-50" fill="#6b21a8" filter="url(#shadow-box-depth)" />
        
        {/* Central Teardrop Petal */}
        <motion.path variants={petalVariants} d="M0,0 Q-15,-30 0,-80 Q15,-30 0,0" fill="url(#tulipGrad)" filter="url(#shadow-box-depth)" />

        {/* Highlights */}
        <motion.path variants={petalVariants} d="M0,-20 L0,-60" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
    </motion.g>
);

const PaperLeaves = ({ delay }: { delay: number }) => (
    <motion.g 
      initial={{ scale: 0, rotate: 10 }} 
      animate={{ scale: 1, rotate: 0 }} 
      transition={{ delay, type: "spring", stiffness: 100 }}
    >
       <path d="M0,0 Q-25,-10 -35,-30 Q-15,-20 0,-10" fill="url(#leafGrad)" filter="url(#shadow-box-depth)" transform="translate(0, 50)" />
       <path d="M0,0 Q25,-10 35,-30 Q15,-20 0,-10" fill="url(#leafGrad)" filter="url(#shadow-box-depth)" transform="translate(0, 70) scale(-1, 1)" />
    </motion.g>
);

// -- PLANT COMPONENT --

const Plant = ({ 
    type, 
    onPlantBloom 
}: { 
    type: FlowerType; 
    onPlantBloom: () => void; 
}) => {
    const [bloomed, setBloomed] = useState(false);
    const dragY = useMotionValue(0);
    const rotation = useTransform(dragY, [0, -150], [0, -20]); 

    useEffect(() => {
        if (bloomed) {
            // SNAP EFFECT: Animate to full height briskly
            animate(dragY, -200, { type: "spring", stiffness: 200, damping: 15 });
        }
    }, [bloomed, dragY]);

    // Path calculation for Elastic Stem
    const stemPath = useTransform(dragY, (y) => {
        const startY = 350; 
        const tipY = startY + y; 
        
        // As you pull higher, the curve smooths out (less horizontal bend)
        // We use a quadratic bezier to simulate the flexible stem
        // Control point moves up with the drag but lags slightly for tension look
        const controlY = startY + (y * 0.6);
        // Add a slight random curve to the stem so it's not perfectly straight
        const curveOffset = Math.sin(y * 0.05) * 10; 

        return `M 0 ${startY} Q ${curveOffset} ${controlY} 0 ${tipY}`;
    });

    const handleDragEnd = (_: any, info: any) => {
        // Trigger bloom if pulled high enough (offset < -120)
        if (!bloomed && dragY.get() < -120) {
            setBloomed(true);
            onPlantBloom();
            
            // Customized Confetti based on flower type
            const colors = 
                type === 'rose' ? ['#e11d48', '#fda4af', '#fff1f2'] : 
                type === 'sunflower' ? ['#fbbf24', '#f59e0b', '#fffbeb'] : 
                ['#a855f7', '#d8b4fe', '#faf5ff'];

            confetti({
                particleCount: 60,
                spread: 80,
                origin: { x: 0.5, y: 0.7 }, // Approximate center-low
                colors: colors,
                gravity: 0.6,
                scalar: 1,
                drift: 0,
                ticks: 150
            });
        }
    };

    return (
        <div className="relative h-[450px] w-[120px] flex justify-center -mb-6 pointer-events-none">
            
            {/* SVG Canvas for Stem */}
            <svg className="absolute bottom-0 w-full h-full overflow-visible" viewBox="-60 0 120 400">
                <PaperDefs />
                
                <motion.path 
                    d={stemPath} 
                    stroke="#4d7c0f" 
                    strokeWidth="6" 
                    fill="none" 
                    strokeLinecap="round"
                    filter="url(#shadow-box-depth)"
                />
                
                {bloomed && (
                    <motion.g transform="translate(0, 150)"> 
                       <PaperLeaves delay={0.5} />
                    </motion.g>
                )}
            </svg>

            {/* Draggable Head Container */}
            <motion.div
                className="absolute bottom-[50px] z-20 cursor-grab active:cursor-grabbing touch-none pointer-events-auto"
                style={{ y: dragY }}
                drag={!bloomed ? "y" : false}
                // Allow pulling up quite high for effect
                dragConstraints={{ top: -250, bottom: 0 }}
                // High dragElastic = feels like a rubber band
                dragElastic={0.6}
                // Don't keep momentum, we want it to snap back or bloom
                dragMomentum={false} 
                onDragEnd={handleDragEnd}
                whileTap={{ scale: 1.1 }}
            >
                 <AnimatePresence mode="wait">
                    {!bloomed ? (
                        <motion.div 
                            key="bud"
                            exit={{ scale: 0, opacity: 0, transition: { duration: 0.2 } }}
                            className="w-12 h-12 flex items-center justify-center"
                        >
                            <svg width="50" height="50" viewBox="-25 -35 50 50" className="overflow-visible">
                                <Bud type={type} rotate={rotation} />
                            </svg>
                        </motion.div>
                    ) : (
                        <motion.div 
                            key="flower" 
                            className="cursor-default -mt-16"
                            // Breathing Animation controls
                            variants={breathingVariants}
                            animate="animate"
                        >
                             {/* Increased viewBox height to accomodate taller tulip/rose petals */}
                             <svg width="120" height="120" viewBox="-60 -100 120 120" className="overflow-visible">
                                 {type === 'rose' && <PaperRose />}
                                 {type === 'sunflower' && <PaperSunflower />}
                                 {type === 'tulip' && <PaperTulip />}
                             </svg>
                        </motion.div>
                    )}
                 </AnimatePresence>
            </motion.div>
        </div>
    );
};


// --- MAIN PAGE COMPONENT ---

const FlowerBloom: React.FC<FlowerBloomProps> = ({ onComplete }) => {
  const [bloomedCount, setBloomedCount] = useState(0);
  const totalFlowers = 3;

  const handlePlantBloom = useCallback(() => {
    setBloomedCount(prev => {
        const newCount = prev + 1;
        if (newCount === totalFlowers) {
            setTimeout(onComplete, 4500); // Give time to enjoy the garden
        }
        return newCount;
    });
  }, [onComplete]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-sky-200 via-sky-100 to-green-50 flex flex-col items-center font-serif selection:bg-rose-200">
        
        {/* --- SKY CONTENT --- */}
        <div className="flex-1 w-full flex flex-col items-center pt-24 z-20 pointer-events-none px-4 text-center">
            <AnimatePresence mode="wait">
                {bloomedCount < totalFlowers ? (
                    <motion.div 
                        key="intro"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="bg-white/40 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/60"
                    >
                        <h2 className="text-3xl md:text-4xl text-sky-900 font-bold drop-shadow-sm">
                            Love needs care to bloom.
                        </h2>
                        <p className="text-sky-700 mt-2 text-lg font-medium">
                            Pull each bud up to the sunlight.
                        </p>
                    </motion.div>
                ) : (
                    <motion.div 
                        key="outro"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "backOut" }}
                        className="bg-white/60 backdrop-blur-md p-6 rounded-2xl shadow-xl border-2 border-pink-200"
                    >
                        <h2 className="text-4xl md:text-6xl text-rose-600 font-bold drop-shadow-sm mb-2 font-dancing">
                            You make my heart bloom.
                        </h2>
                        <p className="text-rose-400 text-xl font-medium">
                            My world is brighter with you in it.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* --- SCENE LAYERS --- */}
        
        {/* Paper Sun with Spin */}
        <div className="absolute top-10 right-8 w-28 h-28">
            <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_30s_linear_infinite]">
                 <PaperDefs />
                 {/* Rays */}
                 {[...Array(12)].map((_, i) => (
                    <rect 
                        key={i} 
                        x="46" y="0" width="8" height="22" 
                        fill="#fcd34d" 
                        transform={`rotate(${i * 30} 50 50)`}
                        filter="url(#shadow-box-depth)"
                    />
                 ))}
                 {/* Core */}
                 <circle cx="50" cy="50" r="32" fill="#fbbf24" filter="url(#shadow-box-depth)" />
            </svg>
        </div>

        {/* Animated Clouds */}
        <div className="absolute top-32 left-10 opacity-90 animate-drift-slow pointer-events-none">
            <svg width="140" height="70" viewBox="0 0 120 60">
                <PaperDefs />
                <path d="M10,40 Q20,10 50,20 Q70,0 90,20 Q110,20 110,40 Q110,60 10,60" fill="white" filter="url(#shadow-box-depth)" />
            </svg>
        </div>
        <div className="absolute top-20 right-[30%] opacity-60 animate-drift pointer-events-none" style={{ animationDuration: '40s' }}>
             <svg width="100" height="50" viewBox="0 0 120 60">
                <PaperDefs />
                <path d="M10,40 Q20,10 50,20 Q70,0 90,20 Q110,20 110,40 Q110,60 10,60" fill="white" filter="url(#shadow-box-depth)" />
            </svg>
        </div>

        {/* --- GROUND & PLANTS --- */}
        <div className="absolute bottom-0 w-full h-[500px] flex flex-col justify-end overflow-visible pointer-events-none">
            
            {/* 1. Back Hill */}
            <div className="absolute bottom-0 left-[-20%] w-[140%] h-64 bg-[#4d7c0f] rounded-t-[100%] z-0 shadow-inner" style={{ filter: 'drop-shadow(0 -5px 15px rgba(0,0,0,0.15))' }} />

            {/* 2. Plants Container (Interactive Layer) */}
            <div className="relative w-full max-w-4xl mx-auto h-full z-10 flex items-end justify-center gap-2 md:gap-24 pb-16 pointer-events-auto">
                <Plant type="tulip" onPlantBloom={handlePlantBloom} />
                <Plant type="rose" onPlantBloom={handlePlantBloom} />
                <Plant type="sunflower" onPlantBloom={handlePlantBloom} />
            </div>

            {/* 3. Front Hill (Masking base) */}
            <div className="absolute bottom-[-40px] left-0 w-full h-32 bg-[#65a30d] rounded-t-[40%] z-20 flex items-end justify-center overflow-hidden border-t-8 border-[#3f6212]/10" style={{ filter: 'drop-shadow(0 -10px 20px rgba(0,0,0,0.2))' }}>
                 {/* Paper Grass Cutouts */}
                 {Array.from({ length: 30 }).map((_, i) => (
                     <div 
                        key={i}
                        className="w-3 md:w-5 bg-[#3f6212] mx-1 md:mx-3 rounded-t-full transform origin-bottom opacity-80"
                        style={{ 
                            height: `${Math.random() * 30 + 30}px`,
                            transform: `rotate(${Math.random() * 30 - 15}deg)`
                        }}
                     />
                 ))}
            </div>
            
        </div>
    </div>
  );
};

export default FlowerBloom;
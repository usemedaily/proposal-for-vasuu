import React from 'react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-pink-100 font-['VT323'] text-center select-none">
      
      {/* Define custom keyframes for the heart orbit */}
      <style>{`
        @keyframes orbit {
          0% { transform: translate(100px, 0) scale(1); z-index: 30; }
          25% { transform: translate(0, 25px) scale(1.1); z-index: 30; }
          49% { z-index: 30; }
          50% { transform: translate(-100px, 0) scale(0.9); z-index: 0; }
          75% { transform: translate(0, -25px) scale(0.8); z-index: 0; }
          99% { z-index: 0; }
          100% { transform: translate(100px, 0) scale(1); z-index: 30; }
        }
        @keyframes floating-planet {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      {/* --- BACKGROUND CLOUDS --- */}
      <div className="absolute top-10 left-0 opacity-80 animate-drift-slow w-full z-0">
         <Cloud />
      </div>
      <div className="absolute top-40 left-[-50%] opacity-60 animate-drift w-full z-0" style={{ animationDelay: '5s' }}>
         <Cloud scale={0.8} />
      </div>
      <div className="absolute bottom-20 left-[-20%] opacity-90 animate-drift-slow w-full z-0" style={{ animationDelay: '10s' }}>
         <Cloud scale={1.2} />
      </div>

      {/* --- BIRDS --- */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <Bird top="15%" duration="25s" delay="0s" />
          <Bird top="25%" duration="30s" delay="8s" scale={0.8} />
          <Bird top="10%" duration="20s" delay="15s" scale={0.6} />
      </div>

      {/* --- CUSTOM PIXEL PLANET WITH RING AND HEART --- */}
      <div className="relative w-64 h-64 mt-8 mb-12 flex items-center justify-center animate-[floating-planet_4s_ease-in-out_infinite] z-10">
          
          {/* Rotated Container for Tilt */}
          <div className="relative w-full h-full flex items-center justify-center rotate-[-15deg]">
              
              {/* 1. Back Ring (Pixelated via crispEdges) */}
              <svg className="absolute w-64 h-64 overflow-visible" style={{ zIndex: 0 }} shapeRendering="crispEdges">
                  <ellipse cx="128" cy="128" rx="100" ry="25" fill="none" stroke="#fbcfe8" strokeWidth="8" className="opacity-60" />
              </svg>

              {/* 2. Moving Heart */}
              <div 
                  className="absolute text-2xl drop-shadow-md"
                  style={{ 
                      animation: 'orbit 4s linear infinite',
                      left: 'calc(50% - 12px)', // Center the heart (width approx 24px)
                      top: 'calc(50% - 16px)',  // Center the heart
                  }}
              >
                  ❤️
              </div>

              {/* 3. Pixel Planet Body */}
              {/* Uses shapeRendering="crispEdges" to force jagged/pixelated rendering of vectors */}
              <svg viewBox="0 0 32 32" className="relative z-10 w-32 h-32 drop-shadow-lg" shapeRendering="crispEdges">
                   <defs>
                      <linearGradient id="planetGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#fb7185" /> {/* rose-400 */}
                        <stop offset="100%" stopColor="#f9a8d4" /> {/* pink-300 */}
                      </linearGradient>
                   </defs>
                   
                   {/* Main Sphere Body (Aliased Circle) */}
                   <circle cx="16" cy="16" r="15" fill="url(#planetGrad)" stroke="#fbcfe8" strokeWidth="1" />
                   
                   {/* Blocky Craters (Rects for pixel look) */}
                   <rect x="5" y="10" width="5" height="3" fill="rgba(255,255,255,0.2)" />
                   <rect x="18" y="20" width="8" height="4" fill="rgba(255,255,255,0.2)" />
                   <rect x="22" y="8" width="4" height="4" fill="rgba(255,255,255,0.2)" />
                   
                   {/* Blocky Highlight */}
                   <rect x="6" y="5" width="4" height="4" fill="white" fillOpacity="0.6" />
              </svg>

              {/* 4. Front Ring Arc (Pixelated via crispEdges) */}
              <svg className="absolute w-64 h-64 overflow-visible" style={{ zIndex: 20 }} shapeRendering="crispEdges">
                  {/* Arc from left (28,128) to right (228,128) */}
                  <path d="M 28 128 A 100 25 0 0 0 228 128" fill="none" stroke="#fbcfe8" strokeWidth="8" className="opacity-90" />
              </svg>

          </div>
      </div>

      {/* --- TEXT CONTENT --- */}
      <div className="relative z-10 px-6 max-w-md animate-fade-in-up">
        <p className="text-2xl md:text-3xl text-rose-500 leading-relaxed drop-shadow-sm mb-8">
            I miss u. So I made this. <br/>
            Just to remind u that u <br/>
            mean the world <br/>
            to me &lt;3
        </p>

        {/* --- START BUTTON --- */}
        <button
          onClick={onStart}
          className="group relative inline-block focus:outline-none focus:ring"
        >
            <span className="absolute inset-0 translate-x-0 translate-y-0 bg-rose-300 transition-transform group-hover:translate-x-1 group-hover:translate-y-1 rounded-xl"></span>
            <span className="relative block border-2 border-current bg-pink-400 px-12 py-3 text-2xl font-bold text-white uppercase tracking-widest rounded-xl hover:bg-pink-500 transition-colors">
                Start
            </span>
        </button>
      </div>

    </div>
  );
};

// Simple CSS Cloud Component
const Cloud: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
    <div style={{ transform: `scale(${scale})` }} className="relative text-white drop-shadow-md">
        <div className="h-16 w-16 bg-white rounded-full absolute left-0 top-0"></div>
        <div className="h-20 w-20 bg-white rounded-full absolute left-8 -top-6"></div>
        <div className="h-16 w-16 bg-white rounded-full absolute left-20 top-0"></div>
        <div className="h-10 w-full bg-white absolute top-8 left-0 rounded-full"></div>
    </div>
);

// Animated Bird Component
const Bird: React.FC<{ top: string, duration: string, delay: string, scale?: number }> = ({ top, duration, delay, scale = 1 }) => (
    <div 
        className="absolute -left-20 animate-drift"
        style={{ 
            top, 
            animationDuration: duration, 
            animationDelay: delay 
        }}
    >
        <div className="text-rose-400 opacity-60" style={{ transform: `scale(${scale})` }}>
            <svg width="40" height="20" viewBox="0 0 50 20" className="overflow-visible">
                <path 
                    d="M0 10 Q 12 20 25 10 Q 37 20 50 10" 
                    stroke="currentColor" 
                    strokeWidth="3" 
                    fill="none" 
                    strokeLinecap="round"
                />
            </svg>
        </div>
    </div>
);

export default LandingPage;
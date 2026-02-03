import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import HeartBackground from './components/HeartBackground';
import LetterHeart from './components/LetterHeart';
import StarGame from './components/StarGame';
import FlowerBloom from './components/FlowerBloom';
import Proposal from './components/Proposal';
import Success from './components/Success';
import LandingPage from './components/LandingPage';
import { AppState } from './types';
import { AUDIO_HAPPY, AUDIO_OCEAN } from './constants';

const App: React.FC = () => {
  // Start with Landing Page
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  
  // Audio Refs
  const happyAudioRef = useRef<HTMLAudioElement | null>(null);
  const oceanAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Preload audio
    happyAudioRef.current = new Audio(AUDIO_HAPPY);
    happyAudioRef.current.loop = true;
    happyAudioRef.current.volume = 0.8;

    oceanAudioRef.current = new Audio(AUDIO_OCEAN);
    oceanAudioRef.current.loop = true;
    oceanAudioRef.current.volume = 0; // Start silent, fade in
  }, []);

  const fadeAudio = (audio: HTMLAudioElement, targetVolume: number) => {
    const steps = 20;
    const stepSize = (targetVolume - audio.volume) / steps;
    const interval = setInterval(() => {
      // Check if audio is still valid/playing to avoid errors
      if (!audio) {
          clearInterval(interval);
          return;
      }
      const newVol = Math.min(1, Math.max(0, audio.volume + stepSize));
      audio.volume = newVol;
      if (Math.abs(newVol - targetVolume) < 0.01) {
          audio.volume = targetVolume;
          clearInterval(interval);
      }
    }, 100);
  };

  // --- State Transitions ---

  const handleStart = () => {
     // User interaction on "Start" button allows us to unlock audio contexts if needed
     setAppState(AppState.PUZZLE);
  };

  const handlePuzzleComplete = () => {
    setAppState(AppState.STARS);
    // Start Ocean Sound as background for Stars (Water Reflection theme)
    if (oceanAudioRef.current) {
        oceanAudioRef.current.play().catch(e => console.log("Audio play blocked", e));
        fadeAudio(oceanAudioRef.current, 0.6);
    }
  };

  const handleStarsComplete = () => {
    setAppState(AppState.BLOOM);
    // Fade out Ocean slowly
    if (oceanAudioRef.current) {
        fadeAudio(oceanAudioRef.current, 0.2);
    }
  };

  const handleBloomComplete = () => {
    setAppState(AppState.PROPOSING);
    // Ocean sound should be gone by now or very faint
    if (oceanAudioRef.current) {
        fadeAudio(oceanAudioRef.current, 0);
        setTimeout(() => oceanAudioRef.current?.pause(), 2000);
    }
  };

  const handleAccept = () => {
    setAppState(AppState.ACCEPTED);
    triggerCelebration();
  };

  const handleStopAudio = () => {
    if (happyAudioRef.current) {
      happyAudioRef.current.pause();
      happyAudioRef.current.currentTime = 0;
    }
  };

  const handleBack = () => {
    switch (appState) {
      case AppState.PUZZLE:
        setAppState(AppState.LANDING);
        break;
      case AppState.STARS:
        // Going back to Puzzle (Light theme, no audio)
        if (oceanAudioRef.current) {
             // Quick fade out and stop
             fadeAudio(oceanAudioRef.current, 0);
             setTimeout(() => oceanAudioRef.current?.pause(), 1000);
        }
        setAppState(AppState.PUZZLE);
        break;
      case AppState.BLOOM:
        // Going back to Stars (Dark theme, Ocean audio active)
        setAppState(AppState.STARS);
        if (oceanAudioRef.current) {
            oceanAudioRef.current.volume = 0;
            oceanAudioRef.current.play().catch(() => {});
            fadeAudio(oceanAudioRef.current, 0.6);
        }
        break;
      case AppState.PROPOSING:
        // Going back to Bloom (Sky theme, faint Ocean audio)
        setAppState(AppState.BLOOM);
        if (oceanAudioRef.current) {
            oceanAudioRef.current.play().catch(() => {});
            // Restore to the volume it had during Bloom
            oceanAudioRef.current.volume = 0.6; 
            fadeAudio(oceanAudioRef.current, 0.2);
        }
        break;
      case AppState.ACCEPTED:
        // Going back to Proposal
        // Stop Happy Audio
        if (happyAudioRef.current) {
          happyAudioRef.current.pause();
          happyAudioRef.current.currentTime = 0;
        }
        // Stop Confetti
        try {
            confetti.reset();
        } catch (e) {}
        
        setAppState(AppState.PROPOSING);
        break;
      default:
        break;
    }
  };

  const triggerCelebration = () => {
    // Ensure Ocean is off
    if (oceanAudioRef.current) {
        oceanAudioRef.current.pause();
    }

    // Play Happy Audio
    if (happyAudioRef.current) {
      happyAudioRef.current.play().catch((e) => {
        console.warn("Audio autoplay blocked by browser policy.", e);
      });
    }

    // Fire Confetti
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 50 };
    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <div className="relative min-h-screen overflow-hidden selection:bg-pink-200">
      
      {/* Global Back Button (Visible on all pages except Landing) */}
      {appState !== AppState.LANDING && (
        <button 
            onClick={handleBack}
            className="fixed top-4 left-4 z-[60] p-2.5 rounded-full bg-white/30 hover:bg-white/60 text-gray-700 hover:text-black backdrop-blur-md shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 border border-white/40 group"
            aria-label="Go Back"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-0.5 transition-transform">
                <path d="m15 18-6-6 6-6"/>
            </svg>
        </button>
      )}

      {/* Background Hearts only show during Puzzle or Accepted state to not clash with Star/Bloom theme */}
      {(appState === AppState.PUZZLE || appState === AppState.ACCEPTED || appState === AppState.PROPOSING) && <HeartBackground />}
      
      {appState === AppState.LANDING && (
        <LandingPage onStart={handleStart} />
      )}

      {appState === AppState.PUZZLE && (
         <LetterHeart onComplete={handlePuzzleComplete} />
      )}

      {appState === AppState.STARS && (
        <StarGame onComplete={handleStarsComplete} />
      )}

      {appState === AppState.BLOOM && (
        <FlowerBloom onComplete={handleBloomComplete} />
      )}
      
      {appState === AppState.PROPOSING && (
        <Proposal onAccept={handleAccept} />
      )}

      {appState === AppState.ACCEPTED && (
        <Success onStopAudio={handleStopAudio} />
      )}
    </div>
  );
};

export default App;
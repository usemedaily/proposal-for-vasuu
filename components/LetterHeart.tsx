import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

interface LetterHeartProps {
  onComplete?: () => void;
}

interface Cell {
  r: number;
  c: number;
  id: string;
  x: number; // percentage coordinates
  y: number;
  char: string;
  isFound: boolean; // Part of a permanently found word
  isSelected: boolean; // Currently being dragged over
  wordOwner?: string; // Which word this cell belongs to (for hints)
  isHinted?: boolean; // If currently highlighted by a hint
}

// Configuration
const ROWS = 13;
const COLS = 15;
const WORDS_TO_FIND = ["LOVE", "YOU", "MORE", "THAN", "WORDS"];
const ALL_WORDS = ["I", ...WORDS_TO_FIND];

const LetterHeart: React.FC<LetterHeartProps> = ({ onComplete }) => {
  const [cells, setCells] = useState<Cell[]>([]);
  const [foundWords, setFoundWords] = useState<string[]>(["I"]);
  const [selection, setSelection] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  
  // Hint State
  const [showHintPopup, setShowHintPopup] = useState(false);
  const [hintMessage, setHintMessage] = useState("");

  // Refs for drag calculations
  const selectionStartRef = useRef<{r: number, c: number} | null>(null);
  
  // Ref for cleanup
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    initGame();
    // Cleanup confetti on unmount
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      try {
        confetti.reset();
      } catch (e) {
        console.error("Confetti cleanup error", e);
      }
    };
  }, []);

  useEffect(() => {
    // Check win condition
    const allFound = WORDS_TO_FIND.every(w => foundWords.includes(w));
    if (allFound && !gameWon) {
      setGameWon(true);
      triggerFinalConfetti();
    }
  }, [foundWords]);

  const initGame = () => {
    // 1. Generate Grid Positions (Heart Shape)
    // We create a flat array of valid slots within the heart shape
    const validPositions: { r: number, c: number, x: number, y: number, char: string, placed: boolean, wordOwner?: string }[] = [];
    const gridMap: (number | null)[][] = Array(ROWS).fill(null).map(() => Array(COLS).fill(null));

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        // Mathematical Heart Shape
        const x = ((c / COLS) * 3.4) - 1.7;
        const y = -(((r / ROWS) * 3.4) - 1.4); 
        const eq = Math.pow(x*x + y*y - 1, 3) - x*x * Math.pow(y, 3);

        if (eq <= 0) {
           const index = validPositions.length;
           validPositions.push({ 
             r, c, 
             x: (c / COLS) * 100, 
             y: (r / ROWS) * 100,
             char: '', 
             placed: false 
           });
           gridMap[r][c] = index;
        }
      }
    }

    // 2. Helper to place a word
    const tryPlaceWord = (word: string): boolean => {
       // Direction Weights: Make Horizontal (0) and Vertical (1) more likely for "Easy Mode"
       // 0: Horizontal, 1: Vertical, 2: DiagDown, 3: DiagUp
       // Probabilities: H: 40%, V: 30%, D: 30%
       
       let attempts = 0;
       while (attempts < 300) {
         attempts++;
         const rand = Math.random();
         let direction = 0;
         if (rand < 0.4) direction = 0;
         else if (rand < 0.7) direction = 1;
         else direction = Math.floor(Math.random() * 2) + 2;

         const startIdx = Math.floor(Math.random() * validPositions.length);
         const startPos = validPositions[startIdx];
         
         const indicesToOccupy: number[] = [];
         let fits = true;

         for (let i = 0; i < word.length; i++) {
            let tr = startPos.r;
            let tc = startPos.c;
            
            if (direction === 0) tc += i; 
            else if (direction === 1) tr += i; 
            else if (direction === 2) { tr += i; tc += i; } 
            else if (direction === 3) { tr -= i; tc += i; } 

            // Check boundaries
            if (tr < 0 || tr >= ROWS || tc < 0 || tc >= COLS) {
                fits = false; break;
            }
            // Check if position exists in heart shape
            const posIdx = gridMap[tr][tc];
            if (posIdx === null) {
                fits = false; break;
            }
            // Check overlaps
            const target = validPositions[posIdx];
            if (target.placed && target.char !== word[i]) {
                fits = false; break;
            }
            indicesToOccupy.push(posIdx);
         }

         if (fits) {
             indicesToOccupy.forEach((idx, i) => {
                 validPositions[idx].char = word[i];
                 validPositions[idx].placed = true;
                 validPositions[idx].wordOwner = word;
             });
             return true;
         }
       }
       return false;
    };

    // 3. Place "I" first (it's pre-found)
    tryPlaceWord("I");

    // 4. Place remaining words
    // Sort by length (desc) to place large words first
    const sortedWords = [...WORDS_TO_FIND].sort((a, b) => b.length - a.length);
    sortedWords.forEach(word => {
        const success = tryPlaceWord(word);
        if (!success) console.warn(`Failed to place ${word}`);
    });

    // 5. Fill gaps with random letters
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const finalCells: Cell[] = validPositions.map(p => ({
      r: p.r,
      c: p.c,
      id: `${p.r}-${p.c}`,
      x: p.x,
      y: p.y,
      char: p.placed ? p.char : alphabet[Math.floor(Math.random() * alphabet.length)],
      isFound: p.wordOwner === "I", // "I" is found by default
      wordOwner: p.wordOwner,
      isSelected: false,
      isHinted: false
    }));

    setCells(finalCells);
  };

  // --- Interaction Logic ---

  const getCellFromPoint = (x: number, y: number) => {
    const element = document.elementFromPoint(x, y);
    if (element?.tagName === 'BUTTON' && element.hasAttribute('data-r')) {
       const r = parseInt(element.getAttribute('data-r') || '0');
       const c = parseInt(element.getAttribute('data-c') || '0');
       return { r, c, id: `${r}-${c}` };
    }
    return null;
  };

  const handlePointerDown = (e: React.PointerEvent, cell: Cell) => {
    e.preventDefault(); 
    setIsDragging(true);
    selectionStartRef.current = { r: cell.r, c: cell.c };
    setSelection([cell.id]);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !selectionStartRef.current) return;
    e.preventDefault();

    const target = getCellFromPoint(e.clientX, e.clientY);
    if (!target) return;

    const start = selectionStartRef.current;
    const end = target;

    const dr = end.r - start.r;
    const dc = end.c - start.c;
    
    // Simple line interpolation
    if (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc)) {
       const steps = Math.max(Math.abs(dr), Math.abs(dc));
       const newSelection: string[] = [];
       if (steps === 0) {
           newSelection.push(`${start.r}-${start.c}`);
       } else {
           const stepR = dr / steps;
           const stepC = dc / steps;
           for(let i=0; i<=steps; i++) {
               const r = Math.round(start.r + i * stepR);
               const c = Math.round(start.c + i * stepC);
               newSelection.push(`${r}-${c}`);
           }
       }
       setSelection(newSelection);
    }
  };

  const handlePointerUpWithUpdate = () => {
    setIsDragging(false);
    
    if (selection.length > 0) {
        // Build the word from selection
        const selectedChars = selection.map(id => ({ id, char: cells.find(c => c.id === id)?.char || '' }));
        const word = selectedChars.map(s => s.char).join('');
        const revWord = selectedChars.map(s => s.char).reverse().join('');
        
        const matchedWord = WORDS_TO_FIND.find(w => w === word || w === revWord);
        
        if (matchedWord && !foundWords.includes(matchedWord)) {
            setFoundWords(prev => [...prev, matchedWord]);
            
            setCells(prev => prev.map(cell => {
                // Mark found cells. Also remove hint if it was hinted.
                if (selection.includes(cell.id)) {
                    return { ...cell, isFound: true, isHinted: false };
                }
                return cell;
            }));

            confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
        }
    }
    setSelection([]);
    selectionStartRef.current = null;
  };

  // --- Hint System ---

  const handleHintClick = () => {
      if (gameWon || showHintPopup) return;
      
      // Find the next word that hasn't been found
      const missingWord = WORDS_TO_FIND.find(w => !foundWords.includes(w));
      if (!missingWord) return;

      setHintMessage("This hint costs a kiss! 😘");
      setShowHintPopup(true);

      // Delay 3 seconds, then reveal
      setTimeout(() => {
          setShowHintPopup(false);
          applyHint(missingWord);
      }, 3000);
  };

  const applyHint = (wordToHint: string) => {
      setCells(prev => prev.map(cell => {
          if (cell.wordOwner === wordToHint && !cell.isFound) {
              return { ...cell, isHinted: true };
          }
          return cell;
      }));
  };

  const triggerFinalConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ec4899', '#db2777', '#fce7f3']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ec4899', '#db2777', '#fce7f3']
      });

      if (Date.now() < end) {
        animationFrameRef.current = requestAnimationFrame(frame);
      }
    }());
  };

  const handleFinalYes = () => {
    // Stop any ongoing confetti loops immediately
    if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
    }
    try {
        confetti.reset();
    } catch(e) {}

    // Add a final burst before leaving
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });

    if (onComplete) {
      setTimeout(() => {
          onComplete();
      }, 1000); // Small delay to enjoy the burst
    }
  };

  // Helper to calculate SVG polyline points for the selection
  const getSelectionPoints = () => {
    return selection.map(id => {
      const cell = cells.find(c => c.id === id);
      if (!cell) return "";
      // Center of the cell:
      // cell.x is left %, cell.y is top %.
      // Button width/height is 6%. Center is +3%.
      return `${cell.x + 3},${cell.y + 3}`; 
    }).join(" ");
  };

  return (
    <div 
        className="flex flex-col items-center min-h-screen p-4 relative overflow-hidden touch-none select-none transition-opacity duration-1000"
        onPointerUp={handlePointerUpWithUpdate}
        onPointerLeave={handlePointerUpWithUpdate} 
        onPointerMove={handlePointerMove}
    >
      
      <div className="h-16 w-full"></div>

      {/* Header */}
      <div className="text-center z-10 mb-4 animate-fade-in-down">
        <h2 className="text-2xl md:text-3xl font-extrabold text-pink-600 drop-shadow-sm flex justify-center flex-wrap">
          {gameWon ? (
            "YOU FOUND IT! ❤".split('').map((char, i) => (
              <span 
                key={i} 
                className="animate-bounce" 
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))
          ) : (
            "Find the secret message"
          )}
        </h2>
        <p className="text-gray-600 text-sm mt-1">
          {gameWon ? "Something awaits you at the shore..." : "Swipe across letters to connect words"}
        </p>
      </div>

      {/* Hint Button (Only visible if not won) */}
      {!gameWon && (
          <button 
            onClick={handleHintClick}
            className="mb-4 text-xs font-bold text-pink-400 border border-pink-300 rounded-full px-3 py-1 hover:bg-pink-100 transition-colors z-20"
          >
            Need a hint? 💡
          </button>
      )}

      {/* Heart Grid */}
      <div className="relative w-[90vw] h-[90vw] md:w-[500px] md:h-[500px] mx-auto">
        
        {/* SVG Layer for Selection Line */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 100 100">
           {selection.length > 1 && (
              <polyline 
                points={getSelectionPoints()}
                fill="none"
                stroke="#f472b6" 
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-60 transition-all duration-75"
              />
           )}
        </svg>

        {cells.map((cell) => {
            const isSelected = selection.includes(cell.id);
            return (
            <button
                key={cell.id}
                data-r={cell.r}
                data-c={cell.c}
                onPointerDown={(e) => handlePointerDown(e, cell)}
                className={`absolute w-[6%] h-[6%] flex items-center justify-center rounded-full text-sm md:text-lg font-bold transition-all duration-300 transform select-none touch-none
                    ${cell.isFound 
                        ? 'bg-rose-500 text-white shadow-lg scale-110 z-10' 
                        : isSelected
                            ? 'bg-pink-400 text-white scale-110 z-20 shadow-md ring-2 ring-pink-200'
                            : cell.isHinted
                                ? 'bg-yellow-100 text-pink-600 animate-pulse ring-2 ring-yellow-300 z-10'
                                : 'bg-white/60 text-pink-800 hover:bg-pink-100'
                    }
                `}
                style={{
                    left: `${cell.x}%`,
                    top: `${cell.y}%`,
                }}
            >
                {cell.char}
            </button>
        )})}
      </div>

      {/* Word Checklist */}
      <div className="mt-8 z-10 bg-white/50 backdrop-blur-sm p-4 rounded-xl shadow-sm w-full max-w-md">
         <div className="flex flex-wrap justify-center gap-3">
            {ALL_WORDS.map((word) => (
                <span 
                    key={word}
                    className={`px-3 py-1 rounded-full text-sm font-bold border-2 transition-all duration-500
                        ${foundWords.includes(word) 
                            ? 'bg-pink-500 text-white border-pink-500 line-through opacity-80' 
                            : 'bg-white text-pink-400 border-pink-200'
                        }
                    `}
                >
                    {word}
                </span>
            ))}
         </div>
      </div>

      {/* Hint Popup Overlay */}
      {showHintPopup && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm animate-fade-in">
             <div className="bg-white p-6 rounded-2xl shadow-2xl transform scale-100 animate-bounce-in text-center border-4 border-pink-300">
                 <div className="text-4xl mb-2">😘</div>
                 <h3 className="text-xl font-bold text-pink-600">{hintMessage}</h3>
                 <p className="text-gray-500 text-xs mt-2">Wait for it...</p>
             </div>
         </div>
      )}

      {/* Success Popup */}
      {gameWon && (
        <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-50 animate-bounce-in">
             <button 
                onClick={handleFinalYes}
                className="bg-gradient-to-r from-pink-500 to-rose-600 text-white font-extrabold py-4 px-10 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-transform text-xl border-4 border-white ring-4 ring-pink-200"
            >
                YES, I DO! ❤
            </button>
        </div>
      )}
    </div>
  );
};

export default LetterHeart;
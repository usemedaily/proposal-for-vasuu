import React, { useEffect, useState } from 'react';

const HeartBackground: React.FC = () => {
  const [hearts, setHearts] = useState<{ id: number; left: number; duration: number; size: number }[]>([]);

  useEffect(() => {
    // Generate static random hearts on mount
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // Random horizontal position 0-100%
      duration: Math.random() * 10 + 10, // Random duration 10-20s
      size: Math.random() * 20 + 10 // Random size 10-30px
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="floating-heart text-pink-300 opacity-50"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `-${Math.random() * 15}s` // Start at random times
          }}
        >
          ❤
        </div>
      ))}
    </div>
  );
};

export default HeartBackground;
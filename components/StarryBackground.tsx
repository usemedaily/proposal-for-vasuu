import React, { useEffect, useRef } from 'react';

const StarryBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let stars: { 
      x: number; 
      y: number; 
      radius: number; 
      vx: number; 
      vy: number; 
      alpha: number; 
      targetAlpha: number;
      speed: number;
    }[] = [];

    const resize = () => {
      // Set canvas size to parent size to ensure it covers the container correctly
      const parent = canvas.parentElement;
      if (parent) {
          canvas.width = parent.clientWidth;
          canvas.height = parent.clientHeight;
      } else {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
      }
      initStars();
    };

    const initStars = () => {
      // Calculate density based on area
      const count = Math.floor((canvas.width * canvas.height) / 5000); 
      stars = [];
      for (let i = 0; i < count; i++) {
        stars.push(createStar());
      }
    };

    const createStar = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.2 + 0.2, // Random size for depth
      vx: (Math.random() - 0.5) * 0.15, // Subtle horizontal drift
      vy: (Math.random() - 0.5) * 0.15, // Subtle vertical drift
      alpha: Math.random(),
      targetAlpha: Math.random(),
      speed: 0.005 + Math.random() * 0.02 // Random twinkle speed
    });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach(star => {
        // Move star
        star.x += star.vx;
        star.y += star.vy;

        // Screen wrapping (infinite scroll effect)
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;

        // Twinkle logic: smoothly interpolate alpha towards a random target
        if (Math.abs(star.alpha - star.targetAlpha) < 0.01) {
            star.targetAlpha = Math.random(); // Pick new target brightness
        }
        const diff = star.targetAlpha - star.alpha;
        star.alpha += diff * star.speed;

        // Draw star
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        
        // Add subtle glow to larger stars
        if (star.radius > 1) {
            ctx.shadowBlur = 3;
            ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
        } else {
            ctx.shadowBlur = 0;
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.1, Math.min(1, star.alpha))})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
        ref={canvasRef} 
        className="absolute inset-0 pointer-events-none z-0" 
        style={{ width: '100%', height: '100%' }}
    />
  );
};

export default StarryBackground;
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface MatrixRainProps {
  active: boolean;
  onComplete?: () => void;
}

const MatrixRain: React.FC<MatrixRainProps> = ({ active, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const { theme } = useTheme();
  const [showMessage, setShowMessage] = useState(false);

  const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

  useEffect(() => {
    if (!active) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = new Array(columns).fill(0);

    // Matrix characters array
    const matrixChars = characters.split('');

    let startTime = Date.now();
    const duration = 8000; // 8 seconds

    const draw = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;

      // Fade effect
      ctx.fillStyle = theme === 'dark' 
        ? 'rgba(0, 0, 0, 0.05)' 
        : 'rgba(255, 255, 255, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Matrix rain color
      const rainColor = theme === 'dark' ? '#00ff41' : '#00aa30';
      ctx.fillStyle = rainColor;
      ctx.font = `${fontSize}px 'Courier New', monospace`;

      // Draw characters
      for (let i = 0; i < drops.length; i++) {
        const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Add glow effect
        ctx.shadowColor = rainColor;
        ctx.shadowBlur = 10;
        ctx.fillText(char, x, y);
        ctx.shadowBlur = 0;

        // Reset drop to top with some randomness
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }

      // Show message halfway through
      if (elapsed > duration / 2 && !showMessage) {
        setShowMessage(true);
      }

      // Stop animation after duration
      if (elapsed < duration) {
        animationRef.current = requestAnimationFrame(draw);
      } else {
        onComplete?.();
      }
    };

    // Start animation
    animationRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [active, theme, characters, showMessage, onComplete]);

  // Reset message state when active changes
  useEffect(() => {
    if (!active) {
      setShowMessage(false);
    }
  }, [active]);

  if (!active) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] pointer-events-none"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: theme === 'dark' ? '#000000' : '#ffffff' }}
      />
      
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none"
          >
            <motion.div
              animate={{ 
                textShadow: [
                  '0 0 10px #00ff41',
                  '0 0 20px #00ff41',
                  '0 0 30px #00ff41',
                  '0 0 20px #00ff41',
                  '0 0 10px #00ff41'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl md:text-6xl font-bold text-green-400 mb-4"
              style={{ fontFamily: "'Courier New', monospace" }}
            >
              WELCOME TO THE MATRIX
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-lg md:text-xl text-green-300"
              style={{ fontFamily: "'Courier New', monospace" }}
            >
              Follow the white rabbit... or just enjoy the portfolio! 🐰
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="text-sm md:text-base text-green-200 mt-4"
              style={{ fontFamily: "'Courier New', monospace" }}
            >
              [Easter Egg Discovered: Matrix Mode]
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MatrixRain;
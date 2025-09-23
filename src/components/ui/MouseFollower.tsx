import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface Position {
  x: number;
  y: number;
}

const MouseFollower: React.FC = () => {
  const { theme } = useTheme();
  const [mousePosition, setMousePosition] = useState<Position>({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Main Cursor */}
      <motion.div
        className={`fixed pointer-events-none z-50 w-6 h-6 rounded-full border-2 ${
          theme === 'dark' ? 'border-neon-blue' : 'border-blue-500'
        }`}
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      />

      {/* Trailing Dots */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className={`fixed pointer-events-none z-40 w-2 h-2 rounded-full ${
            theme === 'dark' ? 'bg-neon-blue' : 'bg-blue-500'
          }`}
          animate={{
            x: mousePosition.x - 4,
            y: mousePosition.y - 4,
          }}
          transition={{
            type: "spring",
            stiffness: 500 - i * 50,
            damping: 28 + i * 5,
            mass: 0.5 + i * 0.1,
          }}
          style={{
            opacity: 1 - i * 0.2,
          }}
        />
      ))}

      {/* Glow Effect */}
      <motion.div
        className={`fixed pointer-events-none z-30 w-12 h-12 rounded-full blur-lg ${
          theme === 'dark' ? 'bg-neon-blue/20' : 'bg-blue-500/20'
        }`}
        animate={{
          x: mousePosition.x - 24,
          y: mousePosition.y - 24,
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 30,
        }}
      />
    </>
  );
};

export default MouseFollower;
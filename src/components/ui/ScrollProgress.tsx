import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const ScrollProgress: React.FC = () => {
  const { theme } = useTheme();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = window.scrollY;
      setScrollProgress((currentProgress / totalScroll) * 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Progress Bar */}
      <motion.div
        className={`fixed top-0 left-0 h-1 z-50 ${
          theme === 'dark' 
            ? 'bg-gradient-to-r from-neon-blue via-neon-green to-neon-purple' 
            : 'bg-gradient-to-r from-blue-500 via-green-500 to-purple-500'
        }`}
        style={{ width: `${scrollProgress}%` }}
        initial={{ width: 0 }}
        animate={{ width: `${scrollProgress}%` }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
      />

      {/* Circular Progress */}
      <motion.div
        className="fixed top-4 left-4 z-50"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: scrollProgress > 5 ? 1 : 0,
          scale: scrollProgress > 5 ? 1 : 0 
        }}
        transition={{ duration: 0.3 }}
      >
        <div className={`relative w-12 h-12 rounded-full ${
          theme === 'dark' ? 'bg-gray-900/80' : 'bg-white/80'
        } backdrop-blur-sm border ${
          theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            {/* Background circle */}
            <path
              className={theme === 'dark' ? 'stroke-gray-700' : 'stroke-gray-300'}
              strokeWidth="3"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            {/* Progress circle */}
            <motion.path
              className={theme === 'dark' ? 'stroke-neon-blue' : 'stroke-blue-500'}
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              style={{
                strokeDasharray: `${scrollProgress}, 100`,
              }}
            />
          </svg>
          <div className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${
            theme === 'dark' ? 'text-neon-blue' : 'text-blue-500'
          }`}>
            {Math.round(scrollProgress)}%
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default ScrollProgress;
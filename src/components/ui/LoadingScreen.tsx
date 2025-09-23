import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Zap, Rocket } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const LoadingScreen: React.FC = () => {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  if (!loading) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed inset-0 z-[9999] flex items-center justify-center ${
          theme === 'dark' 
            ? 'bg-gradient-to-br from-black via-gray-900 to-black' 
            : 'bg-gradient-to-br from-white via-gray-50 to-white'
        }`}
      >
        {/* Animated Background */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-2 h-2 rounded-full ${
                theme === 'dark' ? 'bg-neon-blue/30' : 'bg-blue-400/30'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Main Content */}
        <div className="relative text-center">
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring", stiffness: 200 }}
            className="mb-8"
          >
            <div className={`relative w-24 h-24 mx-auto rounded-full flex items-center justify-center ${
              theme === 'dark' 
                ? 'bg-gradient-to-br from-neon-blue to-neon-purple' 
                : 'bg-gradient-to-br from-blue-500 to-purple-500'
            }`}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Code size={40} className="text-white" />
              </motion.div>
              
              {/* Orbital Icons */}
              {[Zap, Rocket].map((Icon, index) => (
                <motion.div
                  key={index}
                  className={`absolute w-8 h-8 rounded-full flex items-center justify-center ${
                    theme === 'dark' ? 'bg-gray-800' : 'bg-white'
                  } shadow-lg`}
                  style={{
                    left: '50%',
                    top: '50%',
                  }}
                  animate={{
                    rotate: 360,
                    x: Math.cos((index * Math.PI) + Date.now() / 1000) * 50 - 16,
                    y: Math.sin((index * Math.PI) + Date.now() / 1000) * 50 - 16,
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 0.5,
                  }}
                >
                  <Icon size={16} className={theme === 'dark' ? 'text-neon-blue' : 'text-blue-500'} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className={`text-4xl md:text-6xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}
          >
            <span className={`${theme === 'dark' ? 'text-neon-blue' : 'text-blue-600'}`}>
              Nitesh
            </span>{' '}
            Jha
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className={`text-lg md:text-xl mb-8 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Full Stack Developer & AI Enthusiast
          </motion.p>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="w-64 mx-auto"
          >
            <div className={`w-full h-2 rounded-full mb-4 ${
              theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'
            }`}>
              <motion.div
                className={`h-full rounded-full ${
                  theme === 'dark' 
                    ? 'bg-gradient-to-r from-neon-blue to-neon-purple' 
                    : 'bg-gradient-to-r from-blue-500 to-purple-500'
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
              />
            </div>
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className={`text-sm ${
                theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
              }`}
            >
              Loading portfolio... {Math.round(progress)}%
            </motion.p>
          </motion.div>

          {/* Loading Messages */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className={`mt-6 text-sm ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}
          >
            {progress < 30 && "Initializing futuristic interface..."}
            {progress >= 30 && progress < 60 && "Loading project showcase..."}
            {progress >= 60 && progress < 90 && "Preparing AI chatbot..."}
            {progress >= 90 && "Almost ready to explore!"}
          </motion.div>
        </div>

        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className={`absolute top-20 left-20 w-32 h-32 rounded-full blur-3xl ${
            theme === 'dark' ? 'bg-neon-blue/10' : 'bg-blue-400/10'
          }`} />
          <div className={`absolute bottom-20 right-20 w-40 h-40 rounded-full blur-3xl ${
            theme === 'dark' ? 'bg-neon-purple/10' : 'bg-purple-400/10'
          }`} />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
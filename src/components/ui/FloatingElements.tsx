import React from 'react';
import { motion } from 'framer-motion';
import { Code, Zap, Rocket, Star, Heart, Coffee } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const FloatingElements: React.FC = () => {
  const { theme } = useTheme();

  const elements = [
    { icon: Code, delay: 0, x: '10%', y: '20%' },
    { icon: Zap, delay: 1, x: '80%', y: '15%' },
    { icon: Rocket, delay: 2, x: '15%', y: '70%' },
    { icon: Star, delay: 0.5, x: '85%', y: '80%' },
    { icon: Heart, delay: 1.5, x: '5%', y: '50%' },
    { icon: Coffee, delay: 2.5, x: '90%', y: '45%' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {elements.map((element, index) => {
        const Icon = element.icon;
        return (
          <motion.div
            key={index}
            className="absolute"
            style={{
              left: element.x,
              top: element.y,
            }}
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{ 
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
              rotate: [0, 360, 720],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: element.delay,
              ease: "easeInOut"
            }}
          >
            <Icon 
              size={24} 
              className={`${
                theme === 'dark' ? 'text-neon-blue/40' : 'text-blue-400/40'
              }`} 
            />
          </motion.div>
        );
      })}

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className={`absolute w-1 h-1 rounded-full ${
            theme === 'dark' ? 'bg-neon-blue/20' : 'bg-blue-400/20'
          }`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* Geometric Shapes */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`shape-${i}`}
          className={`absolute w-8 h-8 ${
            i % 3 === 0 
              ? 'rounded-full' 
              : i % 3 === 1 
                ? 'rounded-none rotate-45' 
                : 'rounded-lg'
          } border-2 ${
            theme === 'dark' ? 'border-neon-purple/30' : 'border-purple-400/30'
          }`}
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          animate={{
            rotate: [0, 360],
            scale: [0.5, 1, 0.5],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingElements;
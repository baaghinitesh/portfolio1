import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import SimpleParticles from '../ui/SimpleParticles';
import { PORTFOLIO_DATA } from '../../utils/constants';
import { fadeInUp, staggerContainer, staggerItem } from '../../utils/animations';

const TypewriterText: React.FC<{ texts: string[]; speed?: number }> = ({ texts, speed = 100 }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const targetText = texts[currentTextIndex];
    
    const timeout = setTimeout(() => {
      if (isPaused) {
        setIsPaused(false);
        setIsDeleting(true);
        return;
      }

      if (isDeleting) {
        setCurrentText(targetText.substring(0, currentText.length - 1));
        
        if (currentText.length === 0) {
          setIsDeleting(false);
          setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
        }
      } else {
        setCurrentText(targetText.substring(0, currentText.length + 1));
        
        if (currentText.length === targetText.length) {
          setIsPaused(true);
        }
      }
    }, isDeleting ? speed / 2 : isPaused ? 2000 : speed);

    return () => clearTimeout(timeout);
  }, [currentText, currentTextIndex, isDeleting, isPaused, texts, speed]);

  return (
    <span className="inline-block min-h-[1.2em]">
      {currentText}
      <span className="animate-pulse text-neon-blue">|</span>
    </span>
  );
};

const Hero: React.FC = () => {
  const { theme } = useTheme();
  const { playHoverSound, playClickSound } = useAudio();

  const socialLinks = [
    { icon: Github, href: PORTFOLIO_DATA.social.github, label: 'GitHub' },
    { icon: Linkedin, href: PORTFOLIO_DATA.social.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:' + PORTFOLIO_DATA.personal.email, label: 'Email' },
  ];

  const typewriterTexts = [
    'Full Stack Developer',
    'MERN Stack Expert',
    'UI/UX Enthusiast',
    'Problem Solver',
    'Tech Innovator'
  ];

  const handleSocialClick = (href: string) => {
    playClickSound();
    window.open(href, '_blank');
  };

  const handleScrollToNext = () => {
    playClickSound();
    const skillsSection = document.querySelector('#skills');
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-24">
      {/* Animated Background */}
      <div className={`absolute inset-0 ${theme === 'dark' ? 'animated-gradient' : 'bg-gradient-to-br from-blue-50 to-purple-50'}`} />
      
      {/* Cyber Grid */}
      <div className="absolute inset-0 cyber-grid opacity-30" />
      
      {/* Particle System */}
      <SimpleParticles />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="max-w-4xl mx-auto"
        >
          {/* Greeting */}
          <motion.div
            variants={fadeInUp}
            className={`text-lg md:text-xl font-tech mb-4 ${
              theme === 'dark' ? 'text-neon-green' : 'text-blue-600'
            }`}
          >
            <span className="inline-block animate-pulse">👋</span> Hello, I'm
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={fadeInUp}
            className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}
          >
            <span className={`neon-text-subtle ${theme === 'dark' ? 'text-neon-blue' : 'text-blue-600'}`}>
              {PORTFOLIO_DATA.personal.name}
            </span>
          </motion.h1>

          {/* Dynamic Title */}
          <motion.h2
            variants={fadeInUp}
            className={`text-2xl md:text-4xl lg:text-5xl font-semibold mb-8 h-16 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            <TypewriterText texts={typewriterTexts} speed={80} />
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className={`text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            {PORTFOLIO_DATA.personal.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerContainer}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <motion.button
              variants={staggerItem}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => playHoverSound()}
              onClick={() => {
                playClickSound();
                handleScrollToNext();
              }}
              className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 neon-border ${
                theme === 'dark'
                  ? 'bg-transparent text-neon-blue border-neon-blue hover:bg-neon-blue hover:text-black'
                  : 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
              }`}
            >
              View My Work
            </motion.button>
            
            <motion.a
              variants={staggerItem}
              href={PORTFOLIO_DATA.personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => playHoverSound()}
              onClick={() => playClickSound()}
              className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 border-2 ${
                theme === 'dark'
                  ? 'border-gray-600 text-gray-300 hover:border-neon-purple hover:text-neon-purple'
                  : 'border-gray-400 text-gray-700 hover:border-purple-600 hover:text-purple-600'
              }`}
            >
              Download Resume
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={staggerContainer}
            className="flex justify-center space-x-6 mb-16"
          >
            {socialLinks.map((social) => (
              <motion.button
                key={social.label}
                variants={staggerItem}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                onMouseEnter={() => playHoverSound()}
                onClick={() => handleSocialClick(social.href)}
                className={`p-3 rounded-full transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-gray-800 text-gray-300 hover:bg-neon-blue hover:text-black neon-border'
                    : 'bg-white text-gray-600 hover:bg-blue-600 hover:text-white shadow-lg'
                }`}
                aria-label={social.label}
              >
                <social.icon size={24} />
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            onClick={handleScrollToNext}
            onMouseEnter={() => playHoverSound()}
            className={`p-2 rounded-full transition-all duration-300 ${
              theme === 'dark'
                ? 'text-neon-blue hover:text-neon-green'
                : 'text-blue-600 hover:text-purple-600'
            }`}
            aria-label="Scroll down"
          >
            <ChevronDown size={32} />
          </motion.button>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className={`absolute top-20 left-10 w-4 h-4 rounded-full ${
          theme === 'dark' ? 'bg-neon-green' : 'bg-purple-400'
        } opacity-60`}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className={`absolute top-1/3 right-16 w-6 h-6 rounded-full ${
          theme === 'dark' ? 'bg-neon-purple' : 'bg-blue-400'
        } opacity-40`}
      />
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className={`absolute bottom-1/4 left-1/4 w-3 h-3 rounded-full ${
          theme === 'dark' ? 'bg-neon-blue' : 'bg-green-400'
        } opacity-50`}
      />
    </section>
  );
};

export default Hero;
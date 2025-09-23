import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, User, Code, Mail, Clock, Github, Volume2, VolumeX, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { isMuted, toggleMute, playHoverSound, playClickSound } = useAudio();

  const navItems = [
    { name: 'Home', href: '#home', icon: Home },
    { name: 'Skills', href: '#skills', icon: User },
    { name: 'Projects', href: '#projects', icon: Code },
    { name: 'Timeline', href: '#timeline', icon: Clock },
    { name: 'GitHub', href: '#github-stats', icon: Github },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    playClickSound();
    setIsOpen(false);
    
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMouseEnter = () => {
    playHoverSound();
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? theme === 'dark'
            ? 'glass-dark backdrop-blur-xl'
            : 'glass backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-shrink-0"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              onMouseEnter={handleMouseEnter}
              className={`text-2xl md:text-3xl font-bold transition-colors duration-300 ${
                theme === 'dark'
                  ? 'text-neon-blue hover:text-neon-green'
                  : 'text-blue-600 hover:text-purple-600'
              }`}
            >
              <span className="neon-text">&lt;Nitesh/&gt;</span>
            </a>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  onMouseEnter={handleMouseEnter}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  className={`group relative px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    theme === 'dark'
                      ? 'text-gray-300 hover:text-neon-blue'
                      : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  <item.icon className="inline-block w-4 h-4 mr-2" />
                  {item.name}
                  
                  {/* Hover effect */}
                  <span className={`absolute inset-x-0 bottom-0 h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                    theme === 'dark' ? 'bg-neon-blue' : 'bg-blue-600'
                  }`} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center space-x-2">
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                playClickSound();
                toggleTheme();
              }}
              onMouseEnter={handleMouseEnter}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                theme === 'dark'
                  ? 'text-yellow-400 hover:bg-gray-800'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>

            {/* Audio Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                playClickSound();
                toggleMute();
              }}
              onMouseEnter={handleMouseEnter}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                theme === 'dark'
                  ? 'text-neon-blue hover:bg-gray-800'
                  : 'text-blue-600 hover:bg-gray-100'
              }`}
              aria-label="Toggle audio"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </motion.button>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                playClickSound();
                setIsOpen(!isOpen);
              }}
              onMouseEnter={handleMouseEnter}
              className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${
                theme === 'dark'
                  ? 'text-neon-blue hover:bg-gray-800'
                  : 'text-blue-600 hover:bg-gray-100'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className={`px-2 pt-2 pb-3 space-y-1 sm:px-3 ${
                theme === 'dark' ? 'bg-gray-900/90' : 'bg-white/90'
              } backdrop-blur-xl rounded-lg mt-2`}>
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    onMouseEnter={handleMouseEnter}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`group flex items-center px-3 py-2 rounded-md text-base font-medium transition-all duration-300 ${
                      theme === 'dark'
                        ? 'text-gray-300 hover:text-neon-blue hover:bg-gray-800'
                        : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
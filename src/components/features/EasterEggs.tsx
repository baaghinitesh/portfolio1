import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Heart, 
  Star, 
  Sparkles, 
  Rocket,
  Coffee,

  Trophy,
  Gift,
  Gamepad2
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import MatrixRain from '../effects/MatrixRain';

const EasterEggs: React.FC = () => {
  const { theme } = useTheme();
  const { playClickSound, playNotificationSound } = useAudio();
  
  // State for various easter eggs
  const [konamiSequence, setKonamiSequence] = useState<string[]>([]);
  // const [showSecretMessage, setShowSecretMessage] = useState(false); // Reserved for future use
  const [clickCount, setClickCount] = useState(0);
  const [showHeart, setShowHeart] = useState(false);
  const [secretModeActive, setSecretModeActive] = useState(false);
  const [floatingElements, setFloatingElements] = useState<Array<{
    id: number;
    icon: React.ReactNode;
    x: number;
    y: number;
    color: string;
  }>>([]);
  const [achievement, setAchievement] = useState<string | null>(null);
  const [discoveries, setDiscoveries] = useState<string[]>([]);
  const [matrixMode, setMatrixMode] = useState(false);

  // Konami Code sequence
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

  // Handle keyboard inputs for Konami code
  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    const newSequence = [...konamiSequence, event.code].slice(-10);
    setKonamiSequence(newSequence);

    // Check if Konami code is complete
    if (JSON.stringify(newSequence) === JSON.stringify(konamiCode)) {
      activateSecretMode();
      setKonamiSequence([]); // Reset sequence
    }

    // Easter egg: Type "nitesh" for special effect
    const typedText = newSequence.map(code => {
      const keyMap: { [key: string]: string } = {
        'KeyN': 'n', 'KeyI': 'i', 'KeyT': 't', 'KeyE': 'e', 'KeyS': 's', 'KeyH': 'h'
      };
      return keyMap[code] || '';
    }).join('').toLowerCase();

    if (typedText.includes('nitesh')) {
      showAchievement('🎯 Name Hunter: You found my name in the code!');
      createFloatingElements(10);
      setKonamiSequence([]);
    }

    // Easter egg: Type "coffee" for coffee mode
    if (typedText.includes('coffee')) {
      showAchievement('☕ Coffee Lover: Fuel for developers detected!');
      createCoffeeParticles();
      setKonamiSequence([]);
    }

    // Easter egg: Type "matrix" for Matrix mode
    if (typedText.includes('matrix')) {
      showAchievement('💊 Neo: Welcome to the Matrix!');
      setMatrixMode(true);
      setKonamiSequence([]);
    }
  }, [konamiSequence]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  // Secret mode activation
  const activateSecretMode = () => {
    setSecretModeActive(true);
    playNotificationSound();
    showAchievement('🎮 Konami Master: Secret mode unlocked!');
    
    // Add rainbow colors to the page temporarily
    document.body.style.filter = 'hue-rotate(0deg)';
    let hue = 0;
    const rainbow = setInterval(() => {
      hue = (hue + 5) % 360;
      document.body.style.filter = `hue-rotate(${hue}deg)`;
    }, 50);

    setTimeout(() => {
      clearInterval(rainbow);
      document.body.style.filter = '';
      setSecretModeActive(false);
    }, 5000);

    // Create lots of floating elements
    createFloatingElements(20);
  };

  // Show achievement notification
  const showAchievement = (message: string) => {
    setAchievement(message);
    const newDiscovery = message.split(':')[0];
    if (!discoveries.includes(newDiscovery)) {
      setDiscoveries(prev => [...prev, newDiscovery]);
    }
    
    setTimeout(() => setAchievement(null), 4000);
  };

  // Create floating elements
  const createFloatingElements = (count: number) => {
    const icons = [Star, Heart, Zap, Sparkles, Rocket, Trophy];
    const colors = ['#00d4ff', '#00ff41', '#bf00ff', '#ffd93d', '#ff6b35'];
    
    const newElements = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      icon: React.createElement(icons[Math.floor(Math.random() * icons.length)], { 
        size: 20 + Math.random() * 20 
      }),
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    setFloatingElements(prev => [...prev, ...newElements]);

    // Remove elements after animation
    setTimeout(() => {
      setFloatingElements(prev => prev.filter(el => !newElements.find(ne => ne.id === el.id)));
    }, 3000);
  };

  // Coffee particles effect
  const createCoffeeParticles = () => {
    const coffeeElements = Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      icon: React.createElement(Coffee, { size: 16 + Math.random() * 16 }),
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 50,
      color: '#8B4513'
    }));

    setFloatingElements(prev => [...prev, ...coffeeElements]);

    setTimeout(() => {
      setFloatingElements(prev => prev.filter(el => !coffeeElements.find(ce => ce.id === el.id)));
    }, 4000);
  };

  // Logo click counter easter egg
  const handleLogoClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    playClickSound();

    if (newCount === 7) {
      setShowHeart(true);
      showAchievement('💖 Logo Lover: You really like my logo!');
      setTimeout(() => setShowHeart(false), 2000);
    }

    if (newCount === 15) {
      showAchievement('🤯 Click Master: Seriously, stop clicking my logo!');
      createFloatingElements(5);
    }

    if (newCount === 25) {
      showAchievement('🏆 Persistence Award: OK, you win! Here\'s a reward!');
      activateSecretMode();
      setClickCount(0); // Reset counter
    }
  };

  // Double-click anywhere easter egg
  const handleDoubleClick = useCallback((event: MouseEvent) => {
    const target = event.target as HTMLElement;
    
    // Ignore double clicks on interactive elements
    if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.tagName === 'INPUT') {
      return;
    }

    showAchievement('⚡ Speed Clicker: Double-click detected!');
    
    // Create sparkle effect at click position
    const sparkle = {
      id: Date.now(),
      icon: React.createElement(Sparkles, { size: 24 }),
      x: event.clientX,
      y: event.clientY,
      color: theme === 'dark' ? '#00d4ff' : '#3b82f6'
    };

    setFloatingElements(prev => [...prev, sparkle]);
    setTimeout(() => {
      setFloatingElements(prev => prev.filter(el => el.id !== sparkle.id));
    }, 1500);

    playNotificationSound();
  }, [theme, playNotificationSound]);

  useEffect(() => {
    document.addEventListener('dblclick', handleDoubleClick);
    return () => document.removeEventListener('dblclick', handleDoubleClick);
  }, [handleDoubleClick]);

  // Hidden message in console
  useEffect(() => {
    const messages = [
      '🎯 Welcome, curious developer!',
      '🔍 You found the Easter eggs component!',
      '🎮 Try the Konami code: ↑↑↓↓←→←→BA',
      '☕ Type "coffee" while on the page',
      '💖 Click the logo multiple times',
      '⚡ Double-click anywhere on the page',
      '🎪 There are more secrets hidden around...',
      '🏆 Collect all achievements!'
    ];

    messages.forEach((msg, index) => {
      setTimeout(() => console.log(`%c${msg}`, 'color: #00d4ff; font-size: 14px;'), index * 500);
    });

    // Secret message after delay
    setTimeout(() => {
      console.log('%c🚀 Hire me! I love adding fun details to projects!', 'color: #00ff41; font-size: 16px; font-weight: bold;');
    }, 5000);
  }, []);

  // Time-based easter egg (every 30 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) { // 30% chance
        showAchievement('⏰ Time Traveler: You\'ve been here a while!');
        createFloatingElements(3);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Scroll-based easter egg
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let scrollSpeed = 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      scrollSpeed = Math.abs(currentScrollY - lastScrollY);
      lastScrollY = currentScrollY;

      // Fast scrolling easter egg
      if (scrollSpeed > 50) {
        if (Math.random() < 0.1) { // 10% chance on fast scroll
          showAchievement('🏃 Speed Scroller: Slow down, enjoy the content!');
          createFloatingElements(2);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Logo click detector */}
      <div
        onClick={handleLogoClick}
        className="fixed top-4 left-4 w-20 h-20 z-[60] cursor-pointer opacity-0"
      />

      {/* Floating Elements */}
      <AnimatePresence>
        {floatingElements.map((element) => (
          <motion.div
            key={element.id}
            initial={{ 
              x: element.x, 
              y: element.y, 
              scale: 0, 
              opacity: 0,
              rotate: 0
            }}
            animate={{ 
              y: element.y - 200, 
              scale: 1, 
              opacity: 1,
              rotate: 360
            }}
            exit={{ 
              scale: 0, 
              opacity: 0 
            }}
            transition={{ 
              duration: 3, 
              ease: "easeOut" 
            }}
            className="fixed pointer-events-none z-[100]"
            style={{ 
              color: element.color,
              filter: `drop-shadow(0 0 10px ${element.color})`,
              left: element.x,
              top: element.y
            }}
          >
            {element.icon}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Heart effect for logo clicks */}
      <AnimatePresence>
        {showHeart && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 2, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none"
          >
            <Heart 
              size={80} 
              className="text-red-500 fill-current animate-pulse"
              style={{ filter: 'drop-shadow(0 0 20px #ef4444)' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Achievement Notification */}
      <AnimatePresence>
        {achievement && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className={`fixed top-20 right-4 z-[100] p-4 rounded-xl shadow-2xl max-w-sm ${
              theme === 'dark'
                ? 'bg-gray-900 border border-neon-green/30 text-white'
                : 'bg-white border border-green-200 text-gray-900'
            }`}
            style={{
              backdropFilter: 'blur(10px)',
              boxShadow: theme === 'dark' 
                ? '0 0 30px rgba(0, 255, 65, 0.3)' 
                : '0 0 30px rgba(34, 197, 94, 0.3)'
            }}
          >
            <div className="flex items-center space-x-3">
              <Trophy 
                size={24} 
                className={theme === 'dark' ? 'text-neon-green' : 'text-green-600'} 
              />
              <div>
                <div className="font-bold text-sm">Achievement Unlocked!</div>
                <div className="text-xs opacity-80">{achievement}</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Secret Mode Indicator */}
      <AnimatePresence>
        {secretModeActive && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none"
          >
            <div className={`p-8 rounded-2xl text-center ${
              theme === 'dark' 
                ? 'bg-gray-900/90 border-2 border-neon-blue text-neon-blue' 
                : 'bg-white/90 border-2 border-blue-500 text-blue-600'
            }`}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Gamepad2 size={48} className="mx-auto mb-4" />
              </motion.div>
              <div className="text-2xl font-bold">SECRET MODE</div>
              <div className="text-sm opacity-80">ACTIVATED!</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Discovery Counter */}
      {discoveries.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`fixed bottom-20 right-4 p-3 rounded-lg ${
            theme === 'dark'
              ? 'bg-gray-900/80 border border-gray-700/50 text-white'
              : 'bg-white/80 border border-gray-200 text-gray-900'
          }`}
          style={{ backdropFilter: 'blur(10px)' }}
        >
          <div className="flex items-center space-x-2 text-sm">
            <Gift size={16} className={theme === 'dark' ? 'text-neon-purple' : 'text-purple-600'} />
            <span>Discoveries: {discoveries.length}/10</span>
          </div>
        </motion.div>
      )}



      {/* Matrix Rain Effect */}
      <MatrixRain 
        active={matrixMode} 
        onComplete={() => setMatrixMode(false)}
      />
    </>
  );
};

export default EasterEggs;
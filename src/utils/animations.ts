import type { Variants } from 'framer-motion';

// Common animation variants for consistent animations across components
export const fadeInUp: Variants = {
  initial: { 
    opacity: 0, 
    y: 60 
  },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.22, 1, 0.36, 1] 
    }
  },
  exit: { 
    opacity: 0, 
    y: -60,
    transition: { 
      duration: 0.4 
    }
  }
};

export const fadeInLeft: Variants = {
  initial: { 
    opacity: 0, 
    x: -100 
  },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] 
    }
  }
};

export const fadeInRight: Variants = {
  initial: { 
    opacity: 0, 
    x: 100 
  },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] 
    }
  }
};

export const scaleIn: Variants = {
  initial: { 
    opacity: 0, 
    scale: 0.8 
  },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.5, 
      ease: [0.22, 1, 0.36, 1] 
    }
  }
};

export const rotateIn: Variants = {
  initial: { 
    opacity: 0, 
    rotateY: -90 
  },
  animate: { 
    opacity: 1, 
    rotateY: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] 
    }
  }
};

export const slideInFromBottom: Variants = {
  initial: { 
    y: '100%',
    opacity: 0 
  },
  animate: { 
    y: '0%',
    opacity: 1,
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] 
    }
  }
};

export const neonGlow: Variants = {
  initial: { 
    boxShadow: '0 0 5px currentColor' 
  },
  animate: { 
    boxShadow: [
      '0 0 5px currentColor',
      '0 0 20px currentColor, 0 0 30px currentColor',
      '0 0 5px currentColor'
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

export const float: Variants = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

export const pulse: Variants = {
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

export const typewriter: Variants = {
  initial: { width: 0 },
  animate: { 
    width: '100%',
    transition: {
      duration: 2,
      ease: 'easeInOut'
    }
  }
};

export const glitch: Variants = {
  animate: {
    x: [0, -2, 2, -2, 2, 0],
    y: [0, 2, -2, 2, -2, 0],
    transition: {
      duration: 0.2,
      repeat: Infinity,
      repeatDelay: 3
    }
  }
};

export const staggerContainer: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

export const staggerItem: Variants = {
  initial: { 
    opacity: 0, 
    y: 20 
  },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.5 
    }
  }
};

// Custom easing functions
export const easing = {
  easeOutCubic: [0.33, 1, 0.68, 1],
  easeInOutCubic: [0.65, 0, 0.35, 1],
  easeOutQuart: [0.25, 1, 0.5, 1],
  easeInOutQuart: [0.76, 0, 0.24, 1],
  easeOutExpo: [0.19, 1, 0.22, 1],
  easeInOutExpo: [0.87, 0, 0.13, 1]
};

// Utility function to create staggered animations
export const createStaggeredAnimation = (delay: number = 0.1) => ({
  animate: {
    transition: {
      staggerChildren: delay,
      delayChildren: 0.2
    }
  }
});

// Utility function for scroll-triggered animations
export const scrollAnimation = (yOffset: number = 50) => ({
  initial: { 
    opacity: 0, 
    y: yOffset 
  },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: easing.easeOutCubic 
    }
  },
  viewport: { 
    once: true, 
    amount: 0.3 
  }
});
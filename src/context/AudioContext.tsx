import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AudioContextType } from '../types';

const AudioContext = createContext<AudioContextType | undefined>(undefined);

interface AudioProviderProps {
  children: ReactNode;
}

export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const [isMuted, setIsMuted] = useState(() => {
    const savedMute = localStorage.getItem('portfolio-audio-muted');
    return savedMute === 'true';
  });

  // const [audioElements, setAudioElements] = useState<{
  //   hover?: HTMLAudioElement;
  //   click?: HTMLAudioElement;
  //   notification?: HTMLAudioElement;
  // }>({});

  useEffect(() => {
    // Create audio elements for different sounds
    const hover = new Audio();
    hover.volume = 0.3;
    
    const click = new Audio();
    click.volume = 0.4;
    
    const notification = new Audio();
    notification.volume = 0.5;

    // Generate synthetic audio using Web Audio API for development
    // const createSyntheticAudio = (frequency: number, duration: number) => {
    //   const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    //   const oscillator = audioContext.createOscillator();
    //   const gainNode = audioContext.createGain();
    //   
    //   oscillator.connect(gainNode);
    //   gainNode.connect(audioContext.destination);
    //   
    //   oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    //   oscillator.type = 'sine';
    //   
    //   gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    //   gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
    //   gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    //   
    //   oscillator.start(audioContext.currentTime);
    //   oscillator.stop(audioContext.currentTime + duration);
    // };

    // setAudioElements({ hover, click, notification });

    return () => {
      hover.remove();
      click.remove();
      notification.remove();
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('portfolio-audio-muted', isMuted.toString());
  }, [isMuted]);

  const playHoverSound = () => {
    if (!isMuted) {
      // Create a subtle hover sound
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.05, audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
      } catch (error) {
        console.log('Audio not available');
      }
    }
  };

  const playClickSound = () => {
    if (!isMuted) {
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(1200, audioContext.currentTime);
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.15);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.15);
      } catch (error) {
        console.log('Audio not available');
      }
    }
  };

  const playNotificationSound = () => {
    if (!isMuted) {
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        // Create a more complex notification sound
        [600, 800, 1000].forEach((freq, index) => {
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.frequency.setValueAtTime(freq, audioContext.currentTime + index * 0.1);
          oscillator.type = 'sine';
          
          gainNode.gain.setValueAtTime(0, audioContext.currentTime + index * 0.1);
          gainNode.gain.linearRampToValueAtTime(0.08, audioContext.currentTime + index * 0.1 + 0.02);
          gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + index * 0.1 + 0.2);
          
          oscillator.start(audioContext.currentTime + index * 0.1);
          oscillator.stop(audioContext.currentTime + index * 0.1 + 0.2);
        });
      } catch (error) {
        console.log('Audio not available');
      }
    }
  };

  const toggleMute = () => {
    setIsMuted(prev => !prev);
  };

  return (
    <AudioContext.Provider value={{
      playHoverSound,
      playClickSound,
      playNotificationSound,
      isMuted,
      toggleMute,
    }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = (): AudioContextType => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Sparkles, Bot, User, Minimize2, Maximize2 } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import { CHATBOT_KNOWLEDGE, CHATBOT_RESPONSES } from '../../data/chatbotKnowledge';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  typing?: boolean;
}

const FloatingChatbot: React.FC = () => {
  const { theme } = useTheme();
  const { playHoverSound, playClickSound } = useAudio();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showGenie, setShowGenie] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initial greeting when chatbot opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        const greeting = CHATBOT_KNOWLEDGE.conversation.greetings[
          Math.floor(Math.random() * CHATBOT_KNOWLEDGE.conversation.greetings.length)
        ];
        addBotMessage(greeting);
      }, 1000);
    }
  }, [isOpen]);

  // Hide genie effect after initial animation
  useEffect(() => {
    if (showGenie) {
      const timer = setTimeout(() => setShowGenie(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showGenie]);

  const addMessage = (text: string, sender: 'user' | 'bot') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const addBotMessage = (text: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addMessage(text, 'bot');
    }, 1000 + Math.random() * 1000); // Random delay for natural feel
  };

  const processUserMessage = (userInput: string) => {
    const input = userInput.toLowerCase().trim();
    
    // Check for specific keywords and generate responses
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      const greeting = CHATBOT_KNOWLEDGE.conversation.greetings[
        Math.floor(Math.random() * CHATBOT_KNOWLEDGE.conversation.greetings.length)
      ];
      return greeting;
    }

    if (input.includes('help') || input.includes('what can you do')) {
      return CHATBOT_RESPONSES.help[Math.floor(Math.random() * CHATBOT_RESPONSES.help.length)];
    }

    if (input.includes('contact') || input.includes('reach') || input.includes('email')) {
      return CHATBOT_RESPONSES.contact[Math.floor(Math.random() * CHATBOT_RESPONSES.contact.length)];
    }

    if (input.includes('project') || input.includes('github') || input.includes('repo')) {
      const projects = CHATBOT_KNOWLEDGE.projects.recent;
      const randomProject = projects[Math.floor(Math.random() * projects.length)];
      return `One of Nitesh's recent projects is "${randomProject.name}" - ${randomProject.description}. It uses ${randomProject.tech.join(', ')}. You can check it out at ${randomProject.repo} 🚀`;
    }

    if (input.includes('skill') || input.includes('tech') || input.includes('programming')) {
      return `Nitesh is skilled in ${Object.keys(CHATBOT_KNOWLEDGE.technicalSkills.programmingLanguages).join(', ')} and specializes in ${CHATBOT_KNOWLEDGE.technicalSkills.frameworks.fullStack.join(', ')}. He's particularly strong in MERN stack development! 💻`;
    }

    if (input.includes('education') || input.includes('study') || input.includes('college')) {
      return `Nitesh is a ${CHATBOT_KNOWLEDGE.education.year} ${CHATBOT_KNOWLEDGE.education.degree} student at ${CHATBOT_KNOWLEDGE.education.university}. He focuses on ${CHATBOT_KNOWLEDGE.education.focus.join(', ')} 🎓`;
    }

    if (input.includes('goal') || input.includes('career') || input.includes('future')) {
      const goals = CHATBOT_KNOWLEDGE.careerGoals.shortTerm;
      return `Nitesh's current goals include: ${goals.join(', ')}. His ultimate vision is to become a ${CHATBOT_KNOWLEDGE.vision}! 🎯`;
    }

    if (input.includes('teaching') || input.includes('tuition') || input.includes('math') || input.includes('science')) {
      return `Nitesh teaches ${CHATBOT_KNOWLEDGE.education.teaching.subjects.join(' and ')}. In math, he covers ${CHATBOT_KNOWLEDGE.education.teaching.topics.math.join(', ')}, and in physics: ${CHATBOT_KNOWLEDGE.education.teaching.topics.physics.join(', ')} 📚`;
    }

    if (input.includes('portfolio') || input.includes('website') || input.includes('feature')) {
      return `This portfolio has amazing features: ${CHATBOT_KNOWLEDGE.portfolioFeatures.specialFeatures.slice(0, 5).join(', ')}, and much more! Try the Konami code (↑↑↓↓←→←→BA) for Easter eggs! ✨`;
    }

    if (input.includes('easter egg') || input.includes('konami') || input.includes('secret')) {
      return `Shhh! 🤫 This portfolio has hidden Easter eggs! Try:\n• Konami Code: ↑↑↓↓←→←→BA\n• Click around for achievements\n• Check out the Matrix mode!\n• Look for hidden interactions ✨`;
    }

    if (input.includes('startup') || input.includes('business') || input.includes('entrepreneur')) {
      return `Nitesh is working on "Dev Nest Studios" - his startup idea for a software company! It's inspired by modern UI/UX but with unique features like infinite scroll reviews and glowing animations. Very entrepreneurial! 🚀`;
    }

    if (input.includes('github stats') || input.includes('contribution')) {
      return `Nitesh has an active GitHub with ${CHATBOT_KNOWLEDGE.personal.githubStats.repositories} repositories, ${CHATBOT_KNOWLEDGE.personal.githubStats.totalCommits} and has earned the ${CHATBOT_KNOWLEDGE.personal.githubStats.achievements.join(', ')}! Check out his profile: ${CHATBOT_KNOWLEDGE.personal.github} 📊`;
    }

    // Fallback response
    return CHATBOT_RESPONSES.fallback[Math.floor(Math.random() * CHATBOT_RESPONSES.fallback.length)];
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    
    playClickSound();
    addMessage(inputText, 'user');
    const response = processUserMessage(inputText);
    addBotMessage(response);
    setInputText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const toggleChatbot = () => {
    playClickSound();
    setIsOpen(!isOpen);
    if (!isOpen) {
      setIsMinimized(false);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  };

  const toggleMinimize = () => {
    playClickSound();
    setIsMinimized(!isMinimized);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  return (
    <>
      {/* Floating Button */}
      <motion.div
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20,
          delay: 2 
        }}
      >
        {/* Genie Magic Effect */}
        <AnimatePresence>
          {showGenie && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute inset-0 pointer-events-none"
            >
              {/* Magic Sparkles */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [-20, -60, -20],
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
              
              {/* Genie Smoke Effect */}
              <motion.div
                className={`absolute -top-8 -left-4 w-16 h-16 rounded-full ${
                  theme === 'dark' ? 'bg-neon-blue' : 'bg-blue-500'
                } opacity-30 blur-xl`}
                animate={{
                  scale: [1, 2, 1],
                  opacity: [0.3, 0.1, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat Button */}
        <motion.button
          onClick={toggleChatbot}
          onMouseEnter={playHoverSound}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`relative w-12 h-12 md:w-16 md:h-16 rounded-full shadow-2xl transition-all duration-300 ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-black hover:shadow-neon-blue/50'
              : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-blue-500/50'
          }`}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={18} className="mx-auto md:w-6 md:h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <MessageCircle size={18} className="mx-auto md:w-6 md:h-6" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pulse Animation */}
          {!isOpen && (
            <motion.div
              className={`absolute inset-0 rounded-full ${
                theme === 'dark' ? 'bg-neon-blue' : 'bg-blue-500'
              }`}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          )}
        </motion.button>

        {/* Notification Badge */}
        {!isOpen && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              theme === 'dark' ? 'bg-neon-green text-black' : 'bg-green-500 text-white'
            }`}
          >
            <Sparkles size={12} />
          </motion.div>
        )}
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              y: 0,
              height: isMinimized ? 60 : 'auto' 
            }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`fixed bottom-16 right-2 md:bottom-20 md:right-6 w-[calc(100vw-16px)] max-w-sm md:w-80 rounded-2xl shadow-2xl overflow-hidden z-30 ${
              theme === 'dark'
                ? 'bg-gray-900/95 backdrop-blur-lg border border-gray-700'
                : 'bg-white/95 backdrop-blur-lg border border-gray-200'
            }`}
          >
            {/* Header */}
            <div className={`p-4 border-b flex items-center justify-between ${
              theme === 'dark' ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50/50'
            }`}>
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className={`p-2 rounded-full ${
                    theme === 'dark' ? 'bg-neon-blue/20' : 'bg-blue-100'
                  }`}
                >
                  <Bot size={20} className={theme === 'dark' ? 'text-neon-blue' : 'text-blue-600'} />
                </motion.div>
                <div>
                  <h3 className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    Nitesh's AI Assistant
                  </h3>
                  <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    {isTyping ? 'Typing...' : 'Online'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <motion.button
                  onClick={toggleMinimize}
                  onMouseEnter={playHoverSound}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-1 rounded ${
                    theme === 'dark' 
                      ? 'hover:bg-gray-700 text-gray-400' 
                      : 'hover:bg-gray-200 text-gray-600'
                  }`}
                >
                  {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                </motion.button>
                <motion.button
                  onClick={toggleChatbot}
                  onMouseEnter={playHoverSound}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-1 rounded ${
                    theme === 'dark' 
                      ? 'hover:bg-gray-700 text-gray-400' 
                      : 'hover:bg-gray-200 text-gray-600'
                  }`}
                >
                  <X size={16} />
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            <AnimatePresence>
              {!isMinimized && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-col"
                >
                  <div className="flex-1 p-3 md:p-4 overflow-y-auto max-h-64 md:max-h-80 space-y-3 md:space-y-4">
                    {messages.length === 0 && (
                      <div className={`text-center text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        <motion.div
                          animate={{ 
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0]
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="mb-2"
                        >
                          ✨
                        </motion.div>
                        Ask me anything about Nitesh!
                      </div>
                    )}

                    {messages.map((message, index) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`flex items-start space-x-2 ${
                          message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                        }`}
                      >
                        <div className={`p-2 rounded-full flex-shrink-0 ${
                          message.sender === 'user'
                            ? theme === 'dark' ? 'bg-neon-blue/20' : 'bg-blue-100'
                            : theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                        }`}>
                          {message.sender === 'user' ? (
                            <User size={14} className={theme === 'dark' ? 'text-neon-blue' : 'text-blue-600'} />
                          ) : (
                            <Bot size={14} className={theme === 'dark' ? 'text-neon-green' : 'text-green-600'} />
                          )}
                        </div>
                        <div className={`max-w-[70%] ${message.sender === 'user' ? 'text-right' : ''}`}>
                          <div className={`p-3 rounded-2xl text-sm ${
                            message.sender === 'user'
                              ? theme === 'dark'
                                ? 'bg-neon-blue text-black'
                                : 'bg-blue-600 text-white'
                              : theme === 'dark'
                                ? 'bg-gray-800 text-gray-100 border border-gray-700'
                                : 'bg-gray-100 text-gray-900'
                          }`}>
                            {message.text.split('\n').map((line, i) => (
                              <div key={i}>{line}</div>
                            ))}
                          </div>
                          <div className={`text-xs mt-1 ${
                            theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                          }`}>
                            {formatTime(message.timestamp)}
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-start space-x-2"
                      >
                        <div className={`p-2 rounded-full ${
                          theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                        }`}>
                          <Bot size={14} className={theme === 'dark' ? 'text-neon-green' : 'text-green-600'} />
                        </div>
                        <div className={`p-3 rounded-2xl ${
                          theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-gray-100'
                        }`}>
                          <motion.div className="flex space-x-1">
                            {[0, 1, 2].map((i) => (
                              <motion.div
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  theme === 'dark' ? 'bg-gray-400' : 'bg-gray-500'
                                }`}
                                animate={{ opacity: [0.4, 1, 0.4] }}
                                transition={{
                                  duration: 0.8,
                                  repeat: Infinity,
                                  delay: i * 0.2
                                }}
                              />
                            ))}
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input Area */}
                  <div className={`p-4 border-t ${
                    theme === 'dark' ? 'border-gray-700 bg-gray-800/30' : 'border-gray-200 bg-gray-50/30'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <input
                        ref={inputRef}
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask me about Nitesh..."
                        className={`flex-1 p-2 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 ${
                          theme === 'dark'
                            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-neon-blue/50'
                            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500/50'
                        }`}
                        disabled={isTyping}
                      />
                      <motion.button
                        onClick={handleSendMessage}
                        onMouseEnter={playHoverSound}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        disabled={!inputText.trim() || isTyping}
                        className={`p-2 rounded-lg transition-all disabled:opacity-50 ${
                          theme === 'dark'
                            ? 'bg-neon-blue text-black hover:bg-neon-blue/80'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        <Send size={16} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingChatbot;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import { PORTFOLIO_DATA } from '../../utils/constants';
import { fadeInUp, staggerContainer, staggerItem } from '../../utils/animations';

const Skills: React.FC = () => {
  const { theme } = useTheme();
  const { playHoverSound, playClickSound } = useAudio();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'frontend', 'backend', 'database', 'tools', 'languages'];

  const filteredSkills = selectedCategory === 'all' 
    ? PORTFOLIO_DATA.skills 
    : PORTFOLIO_DATA.skills.filter(skill => skill.category === selectedCategory);

  const handleCategoryChange = (category: string) => {
    playClickSound();
    setSelectedCategory(category);
  };

  return (
    <section id="skills" className={`py-16 sm:py-20 relative overflow-hidden scroll-mt-20 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="absolute top-20 right-10 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-neon-purple/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1, margin: "-100px" }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Title */}
          <motion.div 
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              <span className={`neon-text ${theme === 'dark' ? 'text-neon-blue' : 'text-blue-600'}`}>
                Skills & Technologies
              </span>
            </h2>
            <p className={`text-lg md:text-xl max-w-2xl mx-auto ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              A showcase of my technical expertise and proficiency levels across various technologies
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div 
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-12 px-4"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => handleCategoryChange(category)}
                onMouseEnter={() => playHoverSound()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? theme === 'dark'
                      ? 'bg-neon-blue text-black neon-border'
                      : 'bg-blue-600 text-white'
                    : theme === 'dark'
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </motion.button>
            ))}
          </motion.div>

          {/* Skills Grid */}
          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
          >
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={staggerItem}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  z: 50
                }}
                onMouseEnter={() => playHoverSound()}
                className={`relative p-4 sm:p-6 rounded-xl transition-all duration-300 cursor-pointer ${
                  theme === 'dark'
                    ? 'glass-dark hover:shadow-2xl hover:shadow-neon-blue/20'
                    : 'bg-white hover:shadow-xl border border-gray-200'
                }`}
                style={{ 
                  transformStyle: 'preserve-3d',
                  perspective: '1000px'
                }}
              >
                {/* Skill Icon and Name */}
                <div className="flex items-center mb-3 sm:mb-4">
                  <div 
                    className={`text-2xl sm:text-3xl mr-3 sm:mr-4 p-2 rounded-lg ${
                      theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
                    }`}
                    style={{ color: skill.color }}
                  >
                    {skill.icon}
                  </div>
                  <div>
                    <h3 className={`text-base sm:text-lg font-semibold ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {skill.name}
                    </h3>
                    <p className={`text-xs sm:text-sm capitalize ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {skill.category}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-3 sm:mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-xs sm:text-sm ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Proficiency
                    </span>
                    <span className={`text-xs sm:text-sm font-semibold ${
                      theme === 'dark' ? 'text-neon-blue' : 'text-blue-600'
                    }`}>
                      {skill.level}%
                    </span>
                  </div>
                  
                  <div className={`w-full h-1.5 sm:h-2 rounded-full ${
                    theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                  }`}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, delay: index * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                      style={{
                        background: `linear-gradient(90deg, ${skill.color}40, ${skill.color})`
                      }}
                    />
                  </div>
                </div>

                {/* Skill Level Badge */}
                <div className="flex justify-between items-center">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    skill.level >= 90
                      ? 'bg-green-500/20 text-green-400'
                      : skill.level >= 75
                        ? 'bg-blue-500/20 text-blue-400'
                        : skill.level >= 60
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-red-500/20 text-red-400'
                  }`}>
                    {skill.level >= 90 ? 'Expert' : 
                     skill.level >= 75 ? 'Advanced' : 
                     skill.level >= 60 ? 'Intermediate' : 'Learning'}
                  </span>
                  
                  {/* Floating animation indicator */}
                  <motion.div
                    animate={{ 
                      y: [0, -5, 0],
                      rotate: [0, 180, 360] 
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                    className={`w-3 h-3 rounded-full ${
                      theme === 'dark' ? 'bg-neon-blue' : 'bg-blue-600'
                    } opacity-60`}
                  />
                </div>

                {/* Hover effect glow */}
                <div className={`absolute inset-0 rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300 ${
                  theme === 'dark' 
                    ? 'bg-gradient-to-br from-neon-blue/10 to-neon-purple/10' 
                    : 'bg-gradient-to-br from-blue-50 to-purple-50'
                } pointer-events-none`} />
              </motion.div>
            ))}
          </motion.div>

          {/* Stats Summary */}
          <motion.div
            variants={fadeInUp}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          >
            {[
              { label: 'Technologies', value: PORTFOLIO_DATA.skills.length },
              { label: 'Years Experience', value: '5+' },
              { label: 'Projects Built', value: '50+' },
              { label: 'Avg Proficiency', value: `${Math.round(PORTFOLIO_DATA.skills.reduce((acc, skill) => acc + skill.level, 0) / PORTFOLIO_DATA.skills.length)}%` }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-4 rounded-lg ${
                  theme === 'dark' ? 'bg-gray-800' : 'bg-white border border-gray-200'
                }`}
              >
                <div className={`text-2xl md:text-3xl font-bold mb-2 ${
                  theme === 'dark' ? 'text-neon-blue' : 'text-blue-600'
                }`}>
                  {stat.value}
                </div>
                <div className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
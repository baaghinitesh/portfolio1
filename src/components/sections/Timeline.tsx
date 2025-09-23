import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Award, Briefcase, GraduationCap, ChevronDown, ExternalLink } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import { PORTFOLIO_DATA } from '../../utils/constants';
import { fadeInUp, staggerContainer, staggerItem } from '../../utils/animations';

const Timeline: React.FC = () => {
  const { theme } = useTheme();
  const { playHoverSound, playClickSound } = useAudio();
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'work' | 'education' | 'achievement'>('all');

  const getIcon = (type: string) => {
    switch (type) {
      case 'work':
        return <Briefcase size={20} />;
      case 'education':
        return <GraduationCap size={20} />;
      case 'achievement':
        return <Award size={20} />;
      default:
        return <Calendar size={20} />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'work':
        return theme === 'dark' ? 'text-neon-blue' : 'text-blue-500';
      case 'education':
        return theme === 'dark' ? 'text-neon-green' : 'text-green-500';
      case 'achievement':
        return theme === 'dark' ? 'text-neon-purple' : 'text-purple-500';
      default:
        return theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
    }
  };

  const filteredTimeline = PORTFOLIO_DATA.timeline.filter(item => 
    filter === 'all' || item.type === filter
  );

  const filters = [
    { key: 'all' as const, label: 'All', icon: Calendar },
    { key: 'work' as const, label: 'Work', icon: Briefcase },
    { key: 'education' as const, label: 'Education', icon: GraduationCap },
    { key: 'achievement' as const, label: 'Awards', icon: Award },
  ];

  const handleFilterClick = (filterKey: typeof filter) => {
    playClickSound();
    setFilter(filterKey);
    setSelectedItem(null);
  };

  const toggleItem = (id: string) => {
    playClickSound();
    setSelectedItem(selectedItem === id ? null : id);
  };

  return (
    <section 
      id="timeline" 
      className={`py-20 scroll-mt-20 relative overflow-hidden ${
        theme === 'dark' ? 'bg-black' : 'bg-gray-50'
      }`}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-neon-purple/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-block mb-4"
            >
              <span className={`text-sm font-medium px-4 py-2 rounded-full ${
                theme === 'dark' 
                  ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30' 
                  : 'bg-blue-100 text-blue-600 border border-blue-200'
              }`}>
                Career Journey
              </span>
            </motion.div>
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              My Professional{' '}
              <span className={`${theme === 'dark' ? 'text-neon-blue' : 'text-blue-600'}`}>
                Timeline
              </span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              From education to achievements, follow my journey through the world of technology and innovation.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div 
            variants={staggerItem}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {filters.map((filterOption) => {
              const Icon = filterOption.icon;
              const isActive = filter === filterOption.key;
              
              return (
                <motion.button
                  key={filterOption.key}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleFilterClick(filterOption.key)}
                  onMouseEnter={() => playHoverSound()}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    isActive
                      ? theme === 'dark'
                        ? 'bg-neon-blue text-black shadow-lg shadow-neon-blue/25'
                        : 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                      : theme === 'dark'
                        ? 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
                        : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm'
                  }`}
                >
                  <Icon size={18} />
                  <span>{filterOption.label}</span>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className={`absolute left-1/2 transform -translate-x-0.5 h-full w-0.5 ${
              theme === 'dark' ? 'bg-gradient-to-b from-neon-blue via-neon-green to-neon-purple' : 'bg-gradient-to-b from-blue-500 via-green-500 to-purple-500'
            }`} />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-12"
              >
                {filteredTimeline.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    {/* Timeline Node */}
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={`absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border-4 z-10 ${
                        theme === 'dark' 
                          ? `bg-black border-neon-blue shadow-lg shadow-neon-blue/50` 
                          : `bg-white border-blue-500 shadow-lg shadow-blue-500/25`
                      }`}
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className={`w-full h-full rounded-full ${getTypeColor(item.type)} opacity-20`}
                      />
                    </motion.div>

                    {/* Content Card */}
                    <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                      <motion.div
                        whileHover={{ scale: 1.02, y: -5 }}
                        onClick={() => toggleItem(item.id)}
                        onMouseEnter={() => playHoverSound()}
                        className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                          theme === 'dark'
                            ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 hover:border-neon-blue/50'
                            : 'bg-white border border-gray-200 hover:border-blue-300 shadow-lg hover:shadow-xl'
                        }`}
                      >
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${
                              theme === 'dark' ? 'bg-gray-700/50' : 'bg-gray-100'
                            } ${getTypeColor(item.type)}`}>
                              {getIcon(item.type)}
                            </div>
                            <div>
                              <h3 className={`text-lg font-bold ${
                                theme === 'dark' ? 'text-white' : 'text-gray-900'
                              }`}>
                                {item.title}
                              </h3>
                              <div className="flex items-center space-x-2 text-sm">
                                <MapPin size={14} className={getTypeColor(item.type)} />
                                <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                                  {item.company}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className={`text-sm font-medium ${getTypeColor(item.type)}`}>
                              {item.date}
                            </span>
                            <motion.div
                              animate={{ rotate: selectedItem === item.id ? 180 : 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <ChevronDown size={16} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
                            </motion.div>
                          </div>
                        </div>

                        {/* Description Preview */}
                        <p className={`text-sm mb-3 ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {item.description.length > 100 
                            ? `${item.description.substring(0, 100)}...` 
                            : item.description
                          }
                        </p>

                        {/* Icon Badge */}
                        <div className="flex items-center justify-between">
                          <span className="text-2xl">{item.icon}</span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            theme === 'dark' 
                              ? 'bg-gray-700 text-gray-300' 
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {item.type}
                          </span>
                        </div>

                        {/* Expanded Content */}
                        <AnimatePresence>
                          {selectedItem === item.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="mt-4 pt-4 border-t border-gray-600/30"
                            >
                              <p className={`text-sm leading-relaxed ${
                                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                              }`}>
                                {item.description}
                              </p>
                              
                              {/* Action Button */}
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onMouseEnter={() => playHoverSound()}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  playClickSound();
                                }}
                                className={`mt-4 flex items-center space-x-2 text-sm font-medium ${
                                  getTypeColor(item.type)
                                } hover:underline`}
                              >
                                <span>Learn More</span>
                                <ExternalLink size={14} />
                              </motion.button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </div>

                    {/* Empty Space for Layout */}
                    <div className="w-5/12" />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Timeline Stats */}
          <motion.div
            variants={staggerItem}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: 'Years Experience', value: '5+', color: 'neon-blue' },
              { label: 'Projects Completed', value: '50+', color: 'neon-green' },
              { label: 'Technologies', value: '15+', color: 'neon-purple' },
              { label: 'Awards Won', value: '3', color: 'neon-yellow' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05, y: -5 }}
                onMouseEnter={() => playHoverSound()}
                className={`text-center p-6 rounded-xl ${
                  theme === 'dark'
                    ? 'bg-gray-800/30 backdrop-blur-sm border border-gray-700/30'
                    : 'bg-white border border-gray-200 shadow-lg'
                }`}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                  className={`text-3xl font-bold mb-2 text-${stat.color}`}
                >
                  {stat.value}
                </motion.div>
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

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className={`absolute top-32 right-20 w-4 h-4 rounded-full ${
          theme === 'dark' ? 'bg-neon-green' : 'bg-green-400'
        } opacity-40`}
      />
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, -3, 0] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        className={`absolute bottom-40 left-16 w-3 h-3 rounded-full ${
          theme === 'dark' ? 'bg-neon-purple' : 'bg-purple-400'
        } opacity-30`}
      />
    </section>
  );
};

export default Timeline;
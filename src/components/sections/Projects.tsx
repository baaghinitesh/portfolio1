import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Star, GitFork, X, ChevronLeft, ChevronRight, Calendar, Code2, Users, Zap } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import { PORTFOLIO_DATA } from '../../utils/constants';
import { fadeInUp, staggerContainer, staggerItem } from '../../utils/animations';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  video?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  exampleImages?: string[];
  stats?: {
    commits: number;
    contributors: number;
    duration: string;
  };
}

const Projects: React.FC = () => {
  const { theme } = useTheme();
  const { playHoverSound, playClickSound } = useAudio();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredProjects = filter === 'all' 
    ? PORTFOLIO_DATA.projects 
    : PORTFOLIO_DATA.projects.filter(project => project.featured);

  // Enhanced project data with example images
  const enhancedProjects = filteredProjects.map(project => ({
    ...project,
    exampleImages: [
      project.image,
      `https://via.placeholder.com/800x500/1a1a1a/${theme === 'dark' ? '00d4ff' : '4f46e5'}?text=${encodeURIComponent(project.title)}+Dashboard`,
      `https://via.placeholder.com/800x500/1a1a1a/${theme === 'dark' ? '00ff41' : '059669'}?text=${encodeURIComponent(project.title)}+Features`,
      `https://via.placeholder.com/800x500/1a1a1a/${theme === 'dark' ? 'bf00ff' : '7c3aed'}?text=${encodeURIComponent(project.title)}+Mobile`,
      `https://via.placeholder.com/800x500/1a1a1a/${theme === 'dark' ? 'ff6b6b' : 'dc2626'}?text=${encodeURIComponent(project.title)}+Analytics`
    ],
    stats: {
      commits: Math.floor(Math.random() * 200) + 50,
      contributors: Math.floor(Math.random() * 5) + 1,
      duration: ['2 months', '3 months', '4 months', '6 months'][Math.floor(Math.random() * 4)]
    }
  }));

  const handleProjectClick = (project: Project) => {
    playClickSound();
    setSelectedProject(project);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'unset';
  };

  const handleLinkClick = (url: string) => {
    playClickSound();
    window.open(url, '_blank');
  };

  const nextImage = () => {
    if (selectedProject?.exampleImages) {
      setCurrentImageIndex((prev) => 
        prev === selectedProject.exampleImages!.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProject?.exampleImages) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedProject.exampleImages!.length - 1 : prev - 1
      );
    }
  };

  // Auto-scroll images every 4 seconds
  useEffect(() => {
    if (selectedProject?.exampleImages && selectedProject.exampleImages.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => {
          if (selectedProject?.exampleImages) {
            return prev === selectedProject.exampleImages.length - 1 ? 0 : prev + 1;
          }
          return prev;
        });
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [selectedProject]);

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        closeModal();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [selectedProject]);

  return (
    <section id="projects" className={`py-20 scroll-mt-20 ${theme === 'dark' ? 'bg-black' : 'bg-gray-100'}`}>
      <div className="container mx-auto px-4">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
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
                Featured Projects
              </span>
            </h2>
            <p className={`text-lg md:text-xl max-w-2xl mx-auto mb-8 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              A collection of my best work showcasing modern web development practices
            </p>

            {/* Filter Buttons */}
            <div className="flex justify-center gap-4">
              {['all', 'featured'].map((filterType) => (
                <motion.button
                  key={filterType}
                  onClick={() => {
                    playClickSound();
                    setFilter(filterType as 'all' | 'featured');
                  }}
                  onMouseEnter={() => playHoverSound()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    filter === filterType
                      ? theme === 'dark'
                        ? 'bg-neon-blue text-black neon-border'
                        : 'bg-blue-600 text-white'
                      : theme === 'dark'
                        ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                  }`}
                >
                  {filterType === 'all' ? 'All Projects' : 'Featured Only'}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="wait">
              {enhancedProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  variants={staggerItem}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ 
                    y: -10,
                    scale: 1.02,
                    rotateX: 5,
                    rotateY: 5,
                  }}
                  onMouseEnter={() => playHoverSound()}
                  onClick={() => handleProjectClick(project)}
                  className={`relative group cursor-pointer overflow-hidden rounded-xl transition-all duration-500 ${
                    theme === 'dark'
                      ? 'glass-dark hover:shadow-2xl hover:shadow-neon-blue/20'
                      : 'bg-white hover:shadow-2xl border border-gray-200'
                  }`}
                  style={{ 
                    transformStyle: 'preserve-3d',
                    perspective: '1000px'
                  }}
                >
                  {/* Featured Badge */}
                  {project.featured && (
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: -45 }}
                      className="absolute top-4 -right-2 z-10"
                    >
                      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-8 py-1 transform rotate-45">
                        FEATURED
                      </div>
                    </motion.div>
                  )}

                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      whileHover={{ scale: 1.1 }}
                    />
                    
                    {/* Overlay */}
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      theme === 'dark'
                        ? 'bg-gradient-to-t from-black/80 via-transparent to-transparent'
                        : 'bg-gradient-to-t from-gray-900/80 via-transparent to-transparent'
                    }`}>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex gap-2 justify-center">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium"
                          >
                            View Details
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h3 className={`text-xl font-bold mb-3 ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {project.title}
                    </h3>
                    
                    <p className={`text-sm mb-4 line-clamp-3 ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: techIndex * 0.1 }}
                          className={`text-xs px-2 py-1 rounded-full ${
                            theme === 'dark'
                              ? 'bg-neon-blue/20 text-neon-blue'
                              : 'bg-blue-100 text-blue-600'
                          }`}
                        >
                          {tech}
                        </motion.span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Project Stats */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <div className={`flex items-center gap-1 ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          <Star size={14} />
                          <span>{Math.floor(Math.random() * 50) + 10}</span>
                        </div>
                        <div className={`flex items-center gap-1 ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          <GitFork size={14} />
                          <span>{Math.floor(Math.random() * 20) + 1}</span>
                        </div>
                      </div>
                      
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        className={`w-3 h-3 rounded-full ${
                          theme === 'dark' ? 'bg-neon-green' : 'bg-green-500'
                        } opacity-60`}
                      />
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${
                    theme === 'dark' 
                      ? 'bg-gradient-to-br from-neon-blue/5 to-neon-purple/5' 
                      : 'bg-gradient-to-br from-blue-50/50 to-purple-50/50'
                  }`} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* View All Projects Button */}
          {filter === 'featured' && (
            <motion.div
              variants={fadeInUp}
              className="text-center mt-12"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playClickSound();
                  setFilter('all');
                }}
                onMouseEnter={() => playHoverSound()}
                className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-transparent text-neon-purple border-2 border-neon-purple hover:bg-neon-purple hover:text-black'
                    : 'bg-transparent text-purple-600 border-2 border-purple-600 hover:bg-purple-600 hover:text-white'
                }`}
              >
                View All Projects
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            
            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-4xl max-h-[90vh] overflow-auto rounded-2xl ${
                theme === 'dark' ? 'glass-dark' : 'bg-white'
              }`}
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={closeModal}
                className={`absolute top-4 right-4 z-10 p-2 rounded-full ${
                  theme === 'dark' 
                    ? 'bg-gray-800/80 text-white hover:bg-gray-700' 
                    : 'bg-white/80 text-gray-900 hover:bg-gray-100'
                } backdrop-blur-sm transition-colors`}
              >
                <X size={24} />
              </motion.button>

              {/* Image Gallery */}
              <div className="relative h-80 md:h-96 overflow-hidden rounded-t-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={selectedProject.exampleImages?.[currentImageIndex] || selectedProject.image}
                    alt={`${selectedProject.title} - Image ${currentImageIndex + 1}`}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Image Navigation */}
                {selectedProject.exampleImages && selectedProject.exampleImages.length > 1 && (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                    >
                      <ChevronLeft size={24} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                    >
                      <ChevronRight size={24} />
                    </motion.button>

                    {/* Image Indicators */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {selectedProject.exampleImages.map((_, index) => (
                        <motion.button
                          key={index}
                          whileHover={{ scale: 1.2 }}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-3 h-3 rounded-full transition-all ${
                            index === currentImageIndex
                              ? 'bg-white scale-125'
                              : 'bg-white/50 hover:bg-white/75'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Auto-scroll indicator */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/50 text-white text-sm">
                  {currentImageIndex + 1} / {selectedProject.exampleImages?.length || 1}
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 md:p-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className={`text-2xl md:text-3xl font-bold mb-2 ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {selectedProject.title}
                    </h3>
                    <p className={`text-lg ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 flex-shrink-0">
                    {selectedProject.githubUrl && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleLinkClick(selectedProject.githubUrl!)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                          theme === 'dark'
                            ? 'bg-gray-800 text-white hover:bg-gray-700'
                            : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                        }`}
                      >
                        <Github size={18} />
                        Code
                      </motion.button>
                    )}
                    {selectedProject.liveUrl && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleLinkClick(selectedProject.liveUrl!)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                          theme === 'dark'
                            ? 'bg-neon-blue text-black hover:bg-neon-blue/80'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        <ExternalLink size={18} />
                        Live Demo
                      </motion.button>
                    )}
                  </div>
                </div>

                {/* Project Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className={`text-center p-3 rounded-lg ${
                    theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-100'
                  }`}>
                    <Code2 size={24} className={`mx-auto mb-2 ${
                      theme === 'dark' ? 'text-neon-blue' : 'text-blue-600'
                    }`} />
                    <div className={`font-bold ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {selectedProject.stats?.commits || 0}
                    </div>
                    <div className={`text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Commits
                    </div>
                  </div>

                  <div className={`text-center p-3 rounded-lg ${
                    theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-100'
                  }`}>
                    <Users size={24} className={`mx-auto mb-2 ${
                      theme === 'dark' ? 'text-neon-green' : 'text-green-600'
                    }`} />
                    <div className={`font-bold ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {selectedProject.stats?.contributors || 0}
                    </div>
                    <div className={`text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Contributors
                    </div>
                  </div>

                  <div className={`text-center p-3 rounded-lg ${
                    theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-100'
                  }`}>
                    <Calendar size={24} className={`mx-auto mb-2 ${
                      theme === 'dark' ? 'text-neon-purple' : 'text-purple-600'
                    }`} />
                    <div className={`font-bold ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {selectedProject.stats?.duration || 'N/A'}
                    </div>
                    <div className={`text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Duration
                    </div>
                  </div>

                  <div className={`text-center p-3 rounded-lg ${
                    theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-100'
                  }`}>
                    <Zap size={24} className={`mx-auto mb-2 ${
                      theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'
                    }`} />
                    <div className={`font-bold ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {selectedProject.featured ? 'Yes' : 'No'}
                    </div>
                    <div className={`text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Featured
                    </div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className={`font-semibold mb-3 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, index) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className={`text-sm px-3 py-1 rounded-full ${
                          theme === 'dark'
                            ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30'
                            : 'bg-blue-100 text-blue-600 border border-blue-200'
                        }`}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Additional Info */}
                <div className={`p-4 rounded-lg ${
                  theme === 'dark' ? 'bg-gray-800/30' : 'bg-gray-50'
                }`}>
                  <p className={`text-sm ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    This project demonstrates modern web development practices including responsive design, 
                    performance optimization, and user experience enhancements. Built with scalability 
                    and maintainability in mind.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
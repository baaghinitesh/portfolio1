import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import { PORTFOLIO_DATA } from '../../utils/constants';

const Footer: React.FC = () => {
  const { theme } = useTheme();
  const { playHoverSound, playClickSound } = useAudio();

  const socialLinks = [
    { icon: Github, href: PORTFOLIO_DATA.social.github, label: 'GitHub' },
    { icon: Linkedin, href: PORTFOLIO_DATA.social.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: `mailto:${PORTFOLIO_DATA.personal.email}`, label: 'Email' },
  ];

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSocialClick = (href: string) => {
    playClickSound();
    window.open(href, '_blank');
  };

  return (
    <footer className={`relative py-12 ${theme === 'dark' ? 'bg-black' : 'bg-gray-900'}`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 cyber-grid opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand & Description */}
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-block"
              >
                <h3 className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-neon-blue' : 'text-blue-400'
                }`}>
                  &lt;{PORTFOLIO_DATA.personal.name}/&gt;
                </h3>
              </motion.div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Full Stack Developer passionate about creating innovative web solutions 
                with cutting-edge technologies and futuristic design.
              </p>
              <div className="flex items-center text-gray-400 text-sm">
                <span>Made with</span>
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="mx-1"
                >
                  <Heart size={16} className="text-red-500 inline" />
                </motion.span>
                <span>using React & TypeScript</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Quick Links</h4>
              <div className="space-y-2">
                {[
                  { name: 'Home', href: '#home' },
                  { name: 'Skills', href: '#skills' },
                  { name: 'Projects', href: '#projects' },
                  { name: 'Timeline', href: '#timeline' },
                  { name: 'GitHub', href: '#github-stats' },
                  { name: 'Contact', href: '#contact' },
                ].map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      playClickSound();
                      const element = document.querySelector(link.href);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    onMouseEnter={() => playHoverSound()}
                    whileHover={{ x: 5 }}
                    className="block text-gray-400 hover:text-neon-blue transition-colors duration-300"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Contact & Social */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Connect</h4>
              <div className="space-y-2">
                <p className="text-gray-400 text-sm">{PORTFOLIO_DATA.personal.email}</p>
                <p className="text-gray-400 text-sm">{PORTFOLIO_DATA.personal.location}</p>
                
                {/* Social Links */}
                <div className="flex space-x-4 pt-2">
                  {socialLinks.map((social) => (
                    <motion.button
                      key={social.label}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      onMouseEnter={() => playHoverSound()}
                      onClick={() => handleSocialClick(social.href)}
                      className={`p-2 rounded-full transition-all duration-300 ${
                        theme === 'dark'
                          ? 'bg-gray-800 text-gray-400 hover:bg-neon-blue hover:text-black'
                          : 'bg-gray-700 text-gray-300 hover:bg-blue-500 hover:text-white'
                      }`}
                      aria-label={social.label}
                    >
                      <social.icon size={18} />
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              {/* Copyright */}
              <div className="text-gray-400 text-sm">
                © {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name}. All rights reserved.
              </div>

              {/* Tech Stack */}
              <div className="hidden md:flex items-center space-x-4 text-xs text-gray-500">
                <span>Built with:</span>
                <span className="text-blue-400">React</span>
                <span className="text-blue-500">TypeScript</span>
                <span className="text-green-400">Node.js</span>
                <span className="text-green-500">MongoDB</span>
                <span className="text-purple-400">Tailwind CSS</span>
              </div>

              {/* Back to Top */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={scrollToTop}
                onMouseEnter={() => playHoverSound()}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-gray-800 text-gray-300 hover:bg-neon-blue hover:text-black'
                    : 'bg-gray-700 text-gray-300 hover:bg-blue-500 hover:text-white'
                }`}
              >
                <ArrowUp size={16} />
                <span className="text-sm">Back to Top</span>
              </motion.button>
            </div>
          </div>

          {/* Animated Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1 }}
            className={`h-px mt-8 ${
              theme === 'dark' 
                ? 'bg-gradient-to-r from-transparent via-neon-blue to-transparent' 
                : 'bg-gradient-to-r from-transparent via-blue-500 to-transparent'
            }`}
          />
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className={`absolute bottom-20 left-10 w-2 h-2 rounded-full ${
          theme === 'dark' ? 'bg-neon-green' : 'bg-green-400'
        } opacity-60`}
      />
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className={`absolute bottom-32 right-20 w-1 h-1 rounded-full ${
          theme === 'dark' ? 'bg-neon-purple' : 'bg-purple-400'
        } opacity-40`}
      />
    </footer>
  );
};

export default Footer;
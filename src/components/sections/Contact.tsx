import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import { PORTFOLIO_DATA } from '../../utils/constants';
import { fadeInUp, staggerContainer, staggerItem } from '../../utils/animations';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact: React.FC = () => {
  const { theme } = useTheme();
  const { playHoverSound, playClickSound, playNotificationSound } = useAudio();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const socialLinks = [
    { icon: Github, href: PORTFOLIO_DATA.social.github, label: 'GitHub', color: '#333' },
    { icon: Linkedin, href: PORTFOLIO_DATA.social.linkedin, label: 'LinkedIn', color: '#0077b5' },
    { icon: Twitter, href: PORTFOLIO_DATA.social.twitter, label: 'Twitter', color: '#1da1f2' },
  ];

  const contactInfo = [
    { icon: Mail, label: 'Email', value: PORTFOLIO_DATA.personal.email, href: `mailto:${PORTFOLIO_DATA.personal.email}` },
    { icon: Phone, label: 'Phone', value: PORTFOLIO_DATA.personal.phone, href: `tel:${PORTFOLIO_DATA.personal.phone}` },
    { icon: MapPin, label: 'Location', value: PORTFOLIO_DATA.personal.location, href: null },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo purposes, we'll just log the form data
      console.log('Form submitted:', formData);
      
      setSubmitStatus('success');
      playNotificationSound();
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      setSubmitStatus('error');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  const handleSocialClick = (href: string) => {
    playClickSound();
    window.open(href, '_blank');
  };

  return (
    <section id="contact" className={`py-20 scroll-mt-20 ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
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
                Get In Touch
              </span>
            </h2>
            <p className={`text-lg md:text-xl max-w-2xl mx-auto ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Have a project in mind? Let's collaborate and bring your ideas to life!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              variants={fadeInUp}
              className="space-y-8"
            >
              <div>
                <h3 className={`text-2xl font-bold mb-6 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  Let's Connect
                </h3>
                <p className={`text-lg mb-8 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Ready to start your next project? I'm always excited to work on innovative solutions and creative challenges.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-6">
                {contactInfo.map((contact) => (
                  <motion.div
                    key={contact.label}
                    variants={staggerItem}
                    whileHover={{ x: 10 }}
                    onMouseEnter={() => playHoverSound()}
                    className={`flex items-center space-x-4 p-4 rounded-lg transition-all duration-300 ${
                      theme === 'dark'
                        ? 'bg-gray-800 hover:bg-gray-700'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className={`p-3 rounded-full ${
                      theme === 'dark'
                        ? 'bg-neon-blue/20 text-neon-blue'
                        : 'bg-blue-100 text-blue-600'
                    }`}>
                      <contact.icon size={20} />
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {contact.label}
                      </p>
                      {contact.href ? (
                        <a
                          href={contact.href}
                          onClick={() => playClickSound()}
                          className={`text-lg hover:underline ${
                            theme === 'dark' ? 'text-white hover:text-neon-blue' : 'text-gray-900 hover:text-blue-600'
                          }`}
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <p className={`text-lg ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                          {contact.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h4 className={`text-lg font-semibold mb-4 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  Follow Me
                </h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <motion.button
                      key={social.label}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      onMouseEnter={() => playHoverSound()}
                      onClick={() => handleSocialClick(social.href)}
                      className={`p-3 rounded-full transition-all duration-300 ${
                        theme === 'dark'
                          ? 'bg-gray-800 text-gray-300 hover:bg-neon-blue hover:text-black'
                          : 'bg-gray-100 text-gray-600 hover:bg-blue-600 hover:text-white'
                      }`}
                      aria-label={social.label}
                    >
                      <social.icon size={20} />
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={fadeInUp}
              className={`p-8 rounded-xl ${
                theme === 'dark' ? 'glass-dark' : 'bg-gray-50 border border-gray-200'
              }`}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    variants={staggerItem}
                  >
                    <label 
                      htmlFor="name" 
                      className={`block text-sm font-medium mb-2 ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      onFocus={() => playHoverSound()}
                      required
                      className={`w-full px-4 py-3 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 ${
                        theme === 'dark'
                          ? 'bg-gray-800 text-white border border-gray-600 focus:ring-neon-blue focus:border-neon-blue'
                          : 'bg-white text-gray-900 border border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                      }`}
                      placeholder="Your full name"
                    />
                  </motion.div>

                  <motion.div
                    variants={staggerItem}
                  >
                    <label 
                      htmlFor="email" 
                      className={`block text-sm font-medium mb-2 ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      onFocus={() => playHoverSound()}
                      required
                      className={`w-full px-4 py-3 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 ${
                        theme === 'dark'
                          ? 'bg-gray-800 text-white border border-gray-600 focus:ring-neon-blue focus:border-neon-blue'
                          : 'bg-white text-gray-900 border border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                      }`}
                      placeholder="your@email.com"
                    />
                  </motion.div>
                </div>

                <motion.div
                  variants={staggerItem}
                >
                  <label 
                    htmlFor="subject" 
                    className={`block text-sm font-medium mb-2 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                    }`}
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    onFocus={() => playHoverSound()}
                    required
                    className={`w-full px-4 py-3 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 ${
                      theme === 'dark'
                        ? 'bg-gray-800 text-white border border-gray-600 focus:ring-neon-blue focus:border-neon-blue'
                        : 'bg-white text-gray-900 border border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                    }`}
                    placeholder="Project inquiry, collaboration, etc."
                  />
                </motion.div>

                <motion.div
                  variants={staggerItem}
                >
                  <label 
                    htmlFor="message" 
                    className={`block text-sm font-medium mb-2 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={() => playHoverSound()}
                    required
                    rows={6}
                    className={`w-full px-4 py-3 rounded-lg resize-none transition-all duration-300 focus:outline-none focus:ring-2 ${
                      theme === 'dark'
                        ? 'bg-gray-800 text-white border border-gray-600 focus:ring-neon-blue focus:border-neon-blue'
                        : 'bg-white text-gray-900 border border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                    }`}
                    placeholder="Tell me about your project..."
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  variants={staggerItem}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onMouseEnter={() => playHoverSound()}
                  className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                    isSubmitting
                      ? theme === 'dark'
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : theme === 'dark'
                        ? 'bg-neon-blue text-black hover:bg-neon-blue/80 neon-border'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </motion.button>

                {/* Status Messages */}
                {submitStatus !== 'idle' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-lg text-center ${
                      submitStatus === 'success'
                        ? theme === 'dark'
                          ? 'bg-green-900/50 text-green-400 border border-green-700'
                          : 'bg-green-100 text-green-700 border border-green-300'
                        : theme === 'dark'
                          ? 'bg-red-900/50 text-red-400 border border-red-700'
                          : 'bg-red-100 text-red-700 border border-red-300'
                    }`}
                  >
                    {submitStatus === 'success'
                      ? "Thank you! Your message has been sent successfully. I'll get back to you soon!"
                      : 'Sorry, there was an error sending your message. Please try again later.'}
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
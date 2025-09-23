export const PORTFOLIO_DATA = {
  personal: {
    name: 'Nitesh Jha',
    title: 'Full Stack Developer & Final Year B.Tech CSE Student',
    subtitle: 'Interactive Developer Experience Portal',
    bio: 'Passionate MERN stack developer and final-year CSE student creating innovative web solutions, AI projects, and building Dev Nest Studios startup.',
    email: 'nitesh@example.com',
    phone: '+91 (XXX) XXX-XXXX',
    location: 'West Bengal, India',
    resume: '/assets/resume.pdf'
  },
  
  social: {
    github: 'https://github.com/baaghinitesh',
    linkedin: 'https://linkedin.com/in/nitesh-jha',
    twitter: 'https://twitter.com/nitesh_jha',
    instagram: 'https://instagram.com/nitesh_jha',
    portfolio: 'https://nitesh-portfolio.dev'
  },

  skills: [
    // Frontend
    { name: 'React.js', level: 95, category: 'frontend', icon: '⚛️', color: '#61DAFB' },
    { name: 'TypeScript', level: 90, category: 'frontend', icon: '📘', color: '#3178C6' },
    { name: 'Next.js', level: 88, category: 'frontend', icon: '▲', color: '#000000' },
    { name: 'Vue.js', level: 80, category: 'frontend', icon: '💚', color: '#4FC08D' },
    { name: 'Tailwind CSS', level: 92, category: 'frontend', icon: '🎨', color: '#06B6D4' },
    { name: 'Three.js', level: 75, category: 'frontend', icon: '🎮', color: '#000000' },
    
    // Backend
    { name: 'Node.js', level: 90, category: 'backend', icon: '🟢', color: '#339933' },
    { name: 'Express.js', level: 88, category: 'backend', icon: '🚀', color: '#000000' },
    { name: 'Python', level: 85, category: 'backend', icon: '🐍', color: '#3776AB' },
    { name: 'Django', level: 80, category: 'backend', icon: '🎯', color: '#092E20' },
    { name: 'GraphQL', level: 78, category: 'backend', icon: '📊', color: '#E10098' },
    
    // Database
    { name: 'MongoDB', level: 87, category: 'database', icon: '🍃', color: '#47A248' },
    { name: 'PostgreSQL', level: 85, category: 'database', icon: '🐘', color: '#336791' },
    { name: 'Redis', level: 80, category: 'database', icon: '🔴', color: '#DC382D' },
    { name: 'MySQL', level: 82, category: 'database', icon: '🐬', color: '#4479A1' },
    
    // Tools
    { name: 'Git', level: 92, category: 'tools', icon: '📝', color: '#F05032' },
    { name: 'Docker', level: 85, category: 'tools', icon: '🐳', color: '#2496ED' },
    { name: 'AWS', level: 80, category: 'tools', icon: '☁️', color: '#232F3E' },
    { name: 'Vercel', level: 88, category: 'tools', icon: '▲', color: '#000000' },
    
    // Languages
    { name: 'JavaScript', level: 95, category: 'languages', icon: '🟨', color: '#F7DF1E' },
    { name: 'TypeScript', level: 90, category: 'languages', icon: '📘', color: '#3178C6' },
    { name: 'Python', level: 85, category: 'languages', icon: '🐍', color: '#3776AB' },
    { name: 'Go', level: 70, category: 'languages', icon: '🐹', color: '#00ADD8' }
  ],

  projects: [
    {
      id: '1',
      title: 'Daily Notes - Python App',
      description: 'Daily practice problems and notes management system. A comprehensive note-taking application built with Python.',
      image: 'https://via.placeholder.com/600x400/1a1a1a/00d4ff?text=Daily+Notes',
      video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      technologies: ['Python', 'Tkinter', 'File Management', 'GUI'],
      githubUrl: 'https://github.com/baaghinitesh/dailly-notes',
      featured: true
    },
    {
      id: '2',
      title: 'Arogya AI - Healthcare Platform',
      description: 'AI-powered healthcare solution with intelligent diagnosis and medical assistance using TypeScript.',
      image: 'https://via.placeholder.com/600x400/1a1a1a/00ff41?text=Arogya+AI',
      technologies: ['TypeScript', 'React', 'AI/ML', 'Healthcare Tech'],
      githubUrl: 'https://github.com/baaghinitesh/Arogya-AI',
      featured: true
    },
    {
      id: '3',
      title: 'ShikshaGuru - Education Platform',
      description: 'Complete educational management system for tutors and students with modern web technologies.',
      image: 'https://via.placeholder.com/600x400/1a1a1a/bf00ff?text=ShikshaGuru',
      technologies: ['TypeScript', 'React', 'Education Tech', 'Web Development'],
      githubUrl: 'https://github.com/baaghinitesh/ShikshaGuru',
      featured: true
    },
    {
      id: '4',
      title: 'TestAcademy - Assessment Platform',
      description: 'Modern testing and assessment platform for educational institutions with TypeScript and React.',
      image: 'https://via.placeholder.com/600x400/1a1a1a/ff6b6b?text=TestAcademy',
      technologies: ['TypeScript', 'React', 'Testing', 'Education'],
      githubUrl: 'https://github.com/baaghinitesh/TestAcademy',
      featured: false
    },
    {
      id: '5',
      title: 'Dev Nest Studios - Company Site',
      description: 'Professional company website project for Dev Nest Studios startup with modern web technologies.',
      image: 'https://via.placeholder.com/600x400/1a1a1a/ffd93d?text=Dev+Nest+Studios',
      technologies: ['TypeScript', 'React', 'CSS', 'Business'],
      githubUrl: 'https://github.com/baaghinitesh/Dev-Nest-Studios',
      featured: false
    },
    {
      id: '6',
      title: 'Games Website - JavaScript Gaming',
      description: 'Interactive web-based gaming platform with multiple games built using vanilla JavaScript.',
      image: 'https://via.placeholder.com/600x400/1a1a1a/74c0fc?text=Games+Website',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Game Development'],
      githubUrl: 'https://github.com/baaghinitesh/Games-website',
      featured: false
    },
    {
      id: '7',
      title: 'Nexora Mouse Control',
      description: 'Advanced mouse control application built with Java for automation and gesture recognition.',
      image: 'https://via.placeholder.com/600x400/1a1a1a/9333ea?text=Nexora+Mouse',
      technologies: ['Java', 'Swing', 'Automation', 'Desktop App'],
      githubUrl: 'https://github.com/baaghinitesh/Nexora-mouse',
      featured: false
    },
    {
      id: '8',
      title: 'DSA Daily - Problem Solving',
      description: 'Daily Data Structures and Algorithms practice problems and solutions in Java for competitive programming.',
      image: 'https://via.placeholder.com/600x400/1a1a1a/f59e0b?text=DSA+Daily',
      technologies: ['Java', 'DSA', 'Algorithms', 'Problem Solving'],
      githubUrl: 'https://github.com/baaghinitesh/dsa-dailly',
      featured: false
    },
    {
      id: '9',
      title: 'Mental Wellness App',
      description: 'TypeScript-based mental health and wellness application with modern UI and helpful features.',
      image: 'https://via.placeholder.com/600x400/1a1a1a/10b981?text=Mental+Wellness',
      technologies: ['TypeScript', 'React', 'Health Tech', 'Wellness'],
      githubUrl: 'https://github.com/baaghinitesh/MentalWellnessApp1',
      featured: false
    }
  ],

  timeline: [
    {
      id: '1',
      title: 'Senior Full Stack Developer',
      company: 'TechCorp Inc.',
      date: '2023 - Present',
      description: 'Leading development of scalable web applications using MERN stack. Implemented microservices architecture serving 100k+ users.',
      type: 'work',
      icon: '💼'
    },
    {
      id: '2',
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      date: '2021 - 2023',
      description: 'Built and maintained multiple client projects. Developed RESTful APIs and responsive web interfaces.',
      type: 'work',
      icon: '🚀'
    },
    {
      id: '3',
      title: 'Frontend Developer',
      company: 'WebSolutions',
      date: '2019 - 2021',
      description: 'Specialized in React.js development. Created interactive user interfaces and improved performance by 40%.',
      type: 'work',
      icon: '💻'
    },
    {
      id: '4',
      title: 'Bachelor of Computer Science',
      company: 'University of Technology',
      date: '2015 - 2019',
      description: 'Graduated with honors. Specialized in software engineering and database systems.',
      type: 'education',
      icon: '🎓'
    },
    {
      id: '5',
      title: 'Best Innovation Award',
      company: 'Tech Conference 2023',
      date: '2023',
      description: 'Won best innovation award for AI-powered web application at the annual tech conference.',
      type: 'achievement',
      icon: '🏆'
    }
  ]
};

export const THEME_COLORS = {
  dark: {
    primary: '#0a0a0a',
    secondary: '#1a1a1a',
    accent: '#00d4ff',
    text: '#ffffff',
    textSecondary: '#b0b0b0'
  },
  light: {
    primary: '#f8fafc',
    secondary: '#ffffff',
    accent: '#3b82f6',
    text: '#1e293b',
    textSecondary: '#64748b'
  }
};

export const PARTICLE_CONFIGS = {
  hero: {
    count: 150,
    size: 2,
    speed: 0.5,
    color: '#00d4ff',
    opacity: 0.6
  },
  background: {
    count: 80,
    size: 1,
    speed: 0.3,
    color: '#00ff41',
    opacity: 0.3
  },
  interactive: {
    count: 200,
    size: 3,
    speed: 1,
    color: '#bf00ff',
    opacity: 0.8
  }
};

export const ANIMATION_DURATIONS = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  verySlow: 0.8
};

export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

export const API_ENDPOINTS = {
  github: 'https://api.github.com/users/baaghinitesh',
  contact: '/api/contact',
  newsletter: '/api/newsletter',
  analytics: '/api/analytics'
};
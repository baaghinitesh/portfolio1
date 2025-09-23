# 🚀 Nitesh's MERN Portfolio - Interactive Developer Experience Portal

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/nitesh/portfolio)
[![Live Demo](https://img.shields.io/badge/demo-live-blue.svg)](https://nitesh.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?logo=node.js&logoColor=white)](https://nodejs.org/)

> A cutting-edge portfolio website that combines showcase functionality with an interactive developer experience. Features futuristic design, advanced animations, Easter eggs, and a complete MERN stack architecture.

![Portfolio Preview](https://via.placeholder.com/1200x600/0a0a0a/00d4ff?text=Nitesh's+Interactive+Portfolio)

## ✨ Features

### 🎨 **Visual Excellence**
- **Futuristic UI Design** - Dark/light theme with neon effects and glass morphism
- **Advanced Animations** - Framer Motion with custom animation variants
- **3D Effects** - Particle systems, floating elements, and interactive backgrounds
- **Responsive Design** - Mobile-first approach, perfect on all devices
- **Custom CSS Effects** - Cyber grid, neon borders, holographic animations

### 🚀 **Interactive Experience**
- **Dynamic Theme Switching** - Seamless dark/light mode transitions
- **Audio Feedback** - Interactive sound effects with Web Audio API
- **Smooth Navigation** - Animated navbar with scroll detection
- **Micro-interactions** - Hover effects, button animations, loading states
- **Particle Systems** - Canvas-based particles with physics simulation

### 💼 **Portfolio Sections**
- **Hero Section** - Typewriter effects, animated greeting, social links
- **Skills Showcase** - Gamified progress bars, category filtering, proficiency levels
- **Project Gallery** - Expandable cards, technology tags, GitHub integration
- **Career Timeline** - Interactive journey with filterable events
- **GitHub Integration** - Real-time stats, repository showcase, contribution data
- **Contact System** - Animated form with validation and backend integration

### 🎮 **Easter Eggs & Hidden Features**
- **Konami Code** - `↑↑↓↓←→←→BA` activates rainbow mode
- **Matrix Rain** - Type "matrix" for Matrix-style digital rain
- **Coffee Mode** - Type "coffee" for floating coffee particles  
- **Logo Interaction** - Multiple clicks trigger surprises
- **Name Hunter** - Type "nitesh" for special effects
- **Double-Click Magic** - Double-click anywhere for sparkles
- **Achievement System** - 10+ discoverable achievements
- **Console Messages** - Hidden developer messages
- **Time-based Effects** - Random surprises while browsing
- **Scroll Detection** - Fast scrolling triggers animations

## 🛠️ Tech Stack

### **Frontend**
- **React 18** - Latest features with concurrent rendering
- **TypeScript 5** - Type safety and enhanced developer experience  
- **Vite 7** - Lightning-fast development and optimized builds
- **Tailwind CSS** - Utility-first styling with custom design system
- **Framer Motion** - Professional-grade animations and transitions

### **Backend**
- **Node.js** - JavaScript runtime for server-side development
- **Express.js** - Fast and minimalist web framework
- **MongoDB** - NoSQL database for flexible data storage
- **Mongoose** - Elegant MongoDB object modeling

### **Development Tools**
- **ESLint** - Code linting and quality assurance
- **Prettier** - Code formatting and consistency
- **TypeScript** - Static type checking
- **Hot Module Replacement** - Instant development feedback

### **3D & Animation Libraries**
- **Three.js** - 3D graphics and WebGL rendering (optional)
- **Canvas API** - Custom particle systems and effects
- **Web Audio API** - Synthetic sound generation
- **CSS Animations** - Hardware-accelerated transitions

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nitesh/portfolio-website.git
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment setup**
   ```bash
   # Create environment file
   cp .env.example .env
   
   # Add your configuration
   MONGODB_URI=mongodb://localhost:27017/portfolio
   JWT_SECRET=your_jwt_secret_here
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_password
   ```

4. **Start development servers**
   
   **Frontend (Port 5173):**
   ```bash
   npm run dev
   ```
   
   **Backend (Port 5000):**
   ```bash
   npm run server
   # or
   cd server && npm start
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:

- **📱 Mobile** (320px - 768px) - Touch-friendly interactions
- **📟 Tablet** (768px - 1024px) - Optimized grid layouts  
- **💻 Desktop** (1024px+) - Full feature experience
- **🖥️ Large Screens** (1440px+) - Enhanced visual effects

### Mobile-First Features
- Touch-optimized navigation
- Simplified animations for performance
- Optimized image loading
- Reduced motion for accessibility
- Swipe gestures support

## 🎮 Easter Eggs Guide

### How to Discover Hidden Features

1. **🎯 Konami Code Master**
   - Input: `↑ ↑ ↓ ↓ ← → ← → B A`
   - Effect: Activates rainbow mode with hue-shifting colors
   - Achievement: "Konami Master: Secret mode unlocked!"

2. **💊 Matrix Mode**
   - Input: Type "matrix" anywhere on the page
   - Effect: Full-screen Matrix digital rain animation
   - Achievement: "Neo: Welcome to the Matrix!"

3. **☕ Coffee Lover**
   - Input: Type "coffee" anywhere on the page
   - Effect: Floating coffee particle animation
   - Achievement: "Coffee Lover: Fuel for developers detected!"

4. **💖 Logo Interaction**
   - Action: Click the Nitesh logo multiple times
   - Milestones: 7 clicks, 15 clicks, 25 clicks
   - Effects: Heart animation, floating elements, secret mode

5. **🎯 Name Hunter**
   - Input: Type "nitesh" anywhere on the page
   - Effect: Special particle burst animation
   - Achievement: "Name Hunter: You found my name!"

6. **⚡ Double-Click Magic**
   - Action: Double-click anywhere on the page
   - Effect: Sparkle animation at cursor position
   - Achievement: "Speed Clicker: Double-click detected!"

7. **🏃 Speed Scroller**
   - Action: Scroll very fast through the page
   - Effect: Random floating elements appear
   - Achievement: "Speed Scroller: Slow down, enjoy the content!"

8. **⏰ Time Traveler**
   - Trigger: Stay on the page for 30+ seconds
   - Effect: Periodic surprise animations
   - Achievement: "Time Traveler: You've been here a while!"

9. **🕵️ Console Explorer**
   - Action: Open browser developer console (F12)
   - Discovery: Hidden messages and developer easter eggs
   - Bonus: Additional interaction hints and ASCII art

10. **🏆 Achievement Hunter**
    - Goal: Discover all 10 hidden features
    - Reward: Special completion animation
    - Status: Track progress with the discovery counter

## 🎨 Customization

### Theme Configuration

```typescript
// src/utils/constants.ts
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
```

### Animation Settings

```typescript
// src/utils/animations.ts
export const ANIMATION_DURATIONS = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  verySlow: 0.8
};
```

### Personal Data

Update your portfolio content in:

```typescript
// src/utils/constants.ts
export const PORTFOLIO_DATA = {
  personal: {
    name: 'Your Name',
    title: 'Your Title',
    bio: 'Your bio...',
    email: 'your.email@example.com',
    // ... more fields
  },
  skills: [
    // Your skills array
  ],
  projects: [
    // Your projects array  
  ]
};
```

## 🎯 Performance Optimizations

### Frontend Optimizations
- **Code Splitting** - Dynamic imports for route-based chunks
- **Image Optimization** - WebP format with fallbacks
- **Bundle Analysis** - Webpack bundle analyzer integration
- **Lazy Loading** - Intersection Observer for components
- **Memoization** - React.memo for expensive components

### Animation Performance
- **Hardware Acceleration** - CSS transforms and opacity
- **Reduced Motion** - Respects user accessibility preferences
- **Frame Rate Optimization** - 60fps smooth animations
- **Memory Management** - Proper cleanup of animation listeners

### Mobile Optimizations
- **Touch Events** - Optimized for mobile interactions
- **Viewport Meta** - Proper mobile scaling
- **Performance Budget** - Lighthouse score optimization
- **Network Awareness** - Adaptive loading based on connection

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run server       # Start backend server
npm run dev:full     # Start both frontend and backend

# Building
npm run build        # Build for production
npm run preview      # Preview production build
npm run analyze      # Analyze bundle size

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix linting errors
npm run type-check   # Run TypeScript checks
npm run format       # Format code with Prettier

# Testing
npm run test         # Run test suite
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

### Project Structure

```
portfolio-website/
├── 📁 public/              # Static assets
├── 📁 server/              # Backend Express server
│   ├── 📁 controllers/     # API controllers
│   ├── 📁 middleware/      # Express middleware
│   ├── 📁 models/          # MongoDB models
│   ├── 📁 routes/          # API routes
│   └── 📄 index.ts         # Server entry point
├── 📁 src/
│   ├── 📁 components/      # React components
│   │   ├── 📁 effects/     # Special effect components
│   │   ├── 📁 features/    # Feature components
│   │   ├── 📁 layout/      # Layout components
│   │   ├── 📁 sections/    # Page section components
│   │   └── 📁 ui/          # Reusable UI components
│   ├── 📁 context/         # React context providers
│   ├── 📁 hooks/           # Custom React hooks
│   ├── 📁 types/           # TypeScript type definitions
│   ├── 📁 utils/           # Utility functions
│   ├── 📄 App.tsx          # Main App component
│   └── 📄 main.tsx         # Application entry point
├── 📄 tailwind.config.ts   # Tailwind configuration
├── 📄 vite.config.ts       # Vite configuration
├── 📄 tsconfig.json        # TypeScript configuration
└── 📄 package.json         # Project dependencies
```

## 🌐 Deployment

### Frontend Deployment (Netlify/Vercel)

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Deploy
   netlify deploy --prod --dir=dist
   ```

3. **Deploy to Vercel**
   ```bash
   # Install Vercel CLI
   npm install -g vercel
   
   # Deploy
   vercel --prod
   ```

### Backend Deployment (Heroku/Railway)

1. **Prepare for deployment**
   ```bash
   # Add Procfile for Heroku
   echo "web: cd server && npm start" > Procfile
   ```

2. **Environment variables**
   ```bash
   # Set production environment variables
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
   NODE_ENV=production
   PORT=5000
   ```

### Full-Stack Deployment (Docker)

```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines

1. **Code Style** - Follow ESLint and Prettier configurations
2. **Commit Messages** - Use conventional commit format
3. **Testing** - Add tests for new features
4. **Documentation** - Update README for new features
5. **Performance** - Ensure changes don't impact performance

### Reporting Issues

When reporting issues, please include:
- Device and browser information
- Steps to reproduce
- Expected vs actual behavior
- Screenshots or videos if applicable

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** - For the amazing React framework
- **Framer Motion** - For smooth animation capabilities
- **Tailwind CSS** - For the utility-first CSS framework
- **Three.js Community** - For 3D graphics inspiration
- **Design Inspiration** - Modern portfolio trends and cyberpunk aesthetics

## 📞 Contact & Support

- **Portfolio**: [https://nitesh.dev](https://nitesh.dev)
- **Email**: [nitesh@example.com](mailto:nitesh@example.com)
- **LinkedIn**: [linkedin.com/in/niteshkumar](https://linkedin.com/in/niteshkumar)
- **GitHub**: [github.com/nitesh](https://github.com/nitesh)
- **Twitter**: [@niteshkumar](https://twitter.com/niteshkumar)

---

<div align="center">

**Made with ❤️ by [Nitesh Kumar](https://nitesh.dev)**

*If you found this project helpful, please consider giving it a ⭐ on GitHub!*

[![GitHub stars](https://img.shields.io/github/stars/nitesh/portfolio-website?style=social)](https://github.com/nitesh/portfolio-website)
[![GitHub forks](https://img.shields.io/github/forks/nitesh/portfolio-website?style=social)](https://github.com/nitesh/portfolio-website/fork)

</div>
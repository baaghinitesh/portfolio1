
import { ThemeProvider } from './context/ThemeContext';
import { AudioProvider } from './context/AudioContext';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Timeline from './components/sections/Timeline';
import GitHubStats from './components/sections/GitHubStats';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import EasterEggs from './components/features/EasterEggs';
import FloatingChatbot from './components/chatbot/FloatingChatbot';
import MouseFollower from './components/ui/MouseFollower';
import ScrollProgress from './components/ui/ScrollProgress';
import FloatingElements from './components/ui/FloatingElements';
import LoadingScreen from './components/ui/LoadingScreen';

function App() {
  return (
    <ThemeProvider>
      <AudioProvider>
        <div className="min-h-screen transition-colors duration-500">
          <LoadingScreen />
          <Navbar />
          <main>
            <Hero />
            <Skills />
            <Projects />
            <Timeline />
            <GitHubStats />
            <Contact />
            {/* Future sections can be added here */}
          </main>
          <Footer />
          <EasterEggs />
          <FloatingChatbot />
          <MouseFollower />
          <ScrollProgress />
          <FloatingElements />
        </div>
      </AudioProvider>
    </ThemeProvider>
  );
}

export default App;
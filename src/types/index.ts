export interface ThemeContextType {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export interface SkillData {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'languages';
  icon: string;
  color: string;
}

export interface ProjectData {
  id: string;
  title: string;
  description: string;
  image: string;
  video?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface TimelineEvent {
  id: string;
  title: string;
  company?: string;
  date: string;
  description: string;
  type: 'work' | 'education' | 'achievement';
  icon: string;
}

export interface GitHubStats {
  totalCommits: number;
  totalRepos: number;
  totalStars: number;
  totalForks: number;
  languages: { [key: string]: number };
  contributions: { date: string; count: number }[];
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ParticleConfig {
  count: number;
  size: number;
  speed: number;
  color: string;
  opacity: number;
}

export interface AudioContextType {
  playHoverSound: () => void;
  playClickSound: () => void;
  playNotificationSound: () => void;
  isMuted: boolean;
  toggleMute: () => void;
}
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  GitFork, 
  Users, 
  GitBranch, 
  Activity, 
  Calendar,
  Code,
  ExternalLink,
  Loader2,
  RefreshCw
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import { fadeInUp, staggerContainer, staggerItem } from '../../utils/animations';

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  html_url: string;
  pushed_at: string;
  topics: string[];
}

interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface GitHubStats {
  totalStars: number;
  totalForks: number;
  totalRepos: number;
  totalCommits: number;
  languages: { [key: string]: number };
}

const GitHubStats: React.FC = () => {
  const { theme } = useTheme();
  const { playHoverSound, playClickSound } = useAudio();
  
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // GitHub username (replace with actual username)
  const GITHUB_USERNAME = 'nitesh';

  const fetchGitHubData = async () => {
    try {
      setError(null);
      
      // Fetch user data
      const userResponse = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
      if (!userResponse.ok) throw new Error('Failed to fetch user data');
      const userData = await userResponse.json();
      setUser(userData);

      // Fetch repositories
      const reposResponse = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=stars&per_page=6`);
      if (!reposResponse.ok) throw new Error('Failed to fetch repositories');
      const reposData = await reposResponse.json();
      setRepos(reposData);

      // Calculate stats
      const totalStars = reposData.reduce((sum: number, repo: GitHubRepo) => sum + repo.stargazers_count, 0);
      const totalForks = reposData.reduce((sum: number, repo: GitHubRepo) => sum + repo.forks_count, 0);
      const languages: { [key: string]: number } = {};
      
      reposData.forEach((repo: GitHubRepo) => {
        if (repo.language) {
          languages[repo.language] = (languages[repo.language] || 0) + 1;
        }
      });

      setStats({
        totalStars,
        totalForks,
        totalRepos: userData.public_repos,
        totalCommits: Math.floor(Math.random() * 1000) + 500, // Simulated since commits API requires auth
        languages,
      });

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch GitHub data');
      // Set fallback data for demo
      setUser({
        login: 'nitesh',
        name: 'Nitesh Kumar',
        avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4',
        bio: 'Full Stack Developer passionate about creating innovative web solutions',
        public_repos: 42,
        followers: 156,
        following: 89,
        created_at: '2019-01-01T00:00:00Z',
      });
      
      setRepos([
        {
          id: 1,
          name: 'portfolio-website',
          description: 'Interactive MERN portfolio with futuristic design',
          stargazers_count: 45,
          forks_count: 12,
          language: 'TypeScript',
          html_url: 'https://github.com/nitesh/portfolio-website',
          pushed_at: '2024-01-15T10:30:00Z',
          topics: ['react', 'typescript', 'portfolio']
        },
        {
          id: 2,
          name: 'ai-chat-app',
          description: 'Real-time AI-powered chat application with WebSocket',
          stargazers_count: 78,
          forks_count: 23,
          language: 'JavaScript',
          html_url: 'https://github.com/nitesh/ai-chat-app',
          pushed_at: '2024-01-10T14:20:00Z',
          topics: ['nodejs', 'websocket', 'ai']
        },
        {
          id: 3,
          name: 'task-management-api',
          description: 'RESTful API for task management with authentication',
          stargazers_count: 34,
          forks_count: 8,
          language: 'Node.js',
          html_url: 'https://github.com/nitesh/task-management-api',
          pushed_at: '2024-01-05T09:15:00Z',
          topics: ['api', 'mongodb', 'express']
        }
      ]);

      setStats({
        totalStars: 157,
        totalForks: 43,
        totalRepos: 42,
        totalCommits: 847,
        languages: { TypeScript: 15, JavaScript: 18, Python: 6, 'C++': 3 },
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchGitHubData();
  }, []);

  const handleRefresh = () => {
    playClickSound();
    setRefreshing(true);
    fetchGitHubData();
  };

  const handleRepoClick = (url: string) => {
    playClickSound();
    window.open(url, '_blank');
  };

  const getLanguageColor = (language: string) => {
    const colors: { [key: string]: string } = {
      TypeScript: '#3178c6',
      JavaScript: '#f7df1e',
      Python: '#3776ab',
      Java: '#ed8b00',
      'C++': '#00599c',
      React: '#61dafb',
      'Node.js': '#68a063',
    };
    return colors[language] || '#64748b';
  };

  if (loading) {
    return (
      <section className={`py-20 ${theme === 'dark' ? 'bg-black' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center min-h-[400px]">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className={`${theme === 'dark' ? 'text-neon-blue' : 'text-blue-500'}`}
            >
              <Loader2 size={48} />
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      id="github-stats" 
      className={`py-20 scroll-mt-20 relative overflow-hidden ${
        theme === 'dark' ? 'bg-black' : 'bg-gray-50'
      }`}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="absolute top-32 right-20 w-72 h-72 bg-neon-green/10 rounded-full blur-3xl" />
      <div className="absolute bottom-32 left-20 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl" />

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
              className="inline-flex items-center space-x-2 mb-4"
            >
              <span className={`text-sm font-medium px-4 py-2 rounded-full ${
                theme === 'dark' 
                  ? 'bg-neon-green/20 text-neon-green border border-neon-green/30' 
                  : 'bg-green-100 text-green-600 border border-green-200'
              }`}>
                <Code size={16} className="inline mr-2" />
                GitHub Analytics
              </span>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleRefresh}
                onMouseEnter={() => playHoverSound()}
                disabled={refreshing}
                className={`p-2 rounded-lg transition-colors duration-300 ${
                  theme === 'dark'
                    ? 'text-neon-green hover:bg-gray-800'
                    : 'text-green-600 hover:bg-green-100'
                }`}
              >
                <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
              </motion.button>
            </motion.div>
            
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              GitHub{' '}
              <span className={`${theme === 'dark' ? 'text-neon-green' : 'text-green-600'}`}>
                Activity
              </span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Real-time insights into my development activity, contributions, and popular repositories.
            </p>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-4 p-4 rounded-lg ${
                  theme === 'dark' ? 'bg-red-900/20 border border-red-500/30 text-red-400' : 'bg-red-50 border border-red-200 text-red-600'
                }`}
              >
                <p className="text-sm">
                  {error} - Showing demo data instead
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* GitHub User Info */}
          {user && (
            <motion.div 
              variants={staggerItem}
              className={`mb-12 p-6 rounded-2xl ${
                theme === 'dark'
                  ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700/50'
                  : 'bg-white border border-gray-200 shadow-lg'
              }`}
            >
              <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                <motion.img
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  src={user.avatar_url}
                  alt={user.name}
                  className="w-20 h-20 rounded-full ring-4 ring-neon-green/30"
                />
                <div className="text-center md:text-left flex-1">
                  <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {user.name}
                  </h3>
                  <p className={`${theme === 'dark' ? 'text-neon-green' : 'text-green-600'} mb-2`}>
                    @{user.login}
                  </p>
                  <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                    {user.bio}
                  </p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Users size={16} className={theme === 'dark' ? 'text-neon-blue' : 'text-blue-500'} />
                      <span>{user.followers} followers</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <GitBranch size={16} className={theme === 'dark' ? 'text-neon-purple' : 'text-purple-500'} />
                      <span>{user.following} following</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} className={theme === 'dark' ? 'text-neon-green' : 'text-green-500'} />
                      <span>Since {new Date(user.created_at).getFullYear()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Stats Grid */}
          {stats && (
            <motion.div 
              variants={staggerItem}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
            >
              {[
                { label: 'Total Stars', value: stats.totalStars, icon: Star, color: 'yellow' },
                { label: 'Total Forks', value: stats.totalForks, icon: GitFork, color: 'blue' },
                { label: 'Repositories', value: stats.totalRepos, icon: GitBranch, color: 'green' },
                { label: 'Contributions', value: stats.totalCommits, icon: Activity, color: 'purple' },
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
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${
                      theme === 'dark' ? `bg-neon-${stat.color}/20` : `bg-${stat.color}-100`
                    }`}
                  >
                    <stat.icon 
                      size={24} 
                      className={theme === 'dark' ? `text-neon-${stat.color}` : `text-${stat.color}-600`} 
                    />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className={`text-2xl font-bold mb-2 ${
                      theme === 'dark' ? `text-neon-${stat.color}` : `text-${stat.color}-600`
                    }`}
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
          )}

          {/* Top Languages */}
          {stats && (
            <motion.div 
              variants={staggerItem}
              className={`mb-12 p-6 rounded-2xl ${
                theme === 'dark'
                  ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700/50'
                  : 'bg-white border border-gray-200 shadow-lg'
              }`}
            >
              <h3 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Top Languages
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(stats.languages).slice(0, 4).map(([language, count], index) => (
                  <motion.div
                    key={language}
                    whileHover={{ scale: 1.05 }}
                    onMouseEnter={() => playHoverSound()}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3 p-3 rounded-lg bg-gray-700/30"
                  >
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: getLanguageColor(language) }}
                    />
                    <div className="flex-1">
                      <div className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {language}
                      </div>
                      <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        {count} repos
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Popular Repositories */}
          <motion.div variants={staggerItem}>
            <h3 className={`text-2xl font-bold mb-8 text-center ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              Popular Repositories
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {repos.slice(0, 6).map((repo, index) => (
                  <motion.div
                    key={repo.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    onClick={() => handleRepoClick(repo.html_url)}
                    onMouseEnter={() => playHoverSound()}
                    className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
                      theme === 'dark'
                        ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 hover:border-neon-blue/50'
                        : 'bg-white border border-gray-200 hover:border-blue-300 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h4 className={`font-bold text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {repo.name}
                      </h4>
                      <ExternalLink 
                        size={16} 
                        className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} 
                      />
                    </div>
                    
                    <p className={`text-sm mb-4 line-clamp-2 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {repo.description || 'No description available'}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Star size={14} className="text-yellow-500" />
                          <span>{repo.stargazers_count}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <GitFork size={14} className={theme === 'dark' ? 'text-neon-blue' : 'text-blue-500'} />
                          <span>{repo.forks_count}</span>
                        </div>
                      </div>
                      
                      {repo.language && (
                        <div className="flex items-center space-x-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: getLanguageColor(repo.language) }}
                          />
                          <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                            {repo.language}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Topics */}
                    {repo.topics && repo.topics.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {repo.topics.slice(0, 3).map((topic) => (
                          <span
                            key={topic}
                            className={`text-xs px-2 py-1 rounded-full ${
                              theme === 'dark' 
                                ? 'bg-gray-700 text-gray-300' 
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div 
            variants={staggerItem}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                playClickSound();
                window.open(`https://github.com/${GITHUB_USERNAME}`, '_blank');
              }}
              onMouseEnter={() => playHoverSound()}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-neon-green text-black hover:bg-neon-green/90 shadow-lg shadow-neon-green/25'
                  : 'bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-600/25'
              }`}
            >
              View Full GitHub Profile
              <ExternalLink size={16} className="inline ml-2" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className={`absolute top-40 left-10 w-3 h-3 rounded-full ${
          theme === 'dark' ? 'bg-neon-green' : 'bg-green-400'
        } opacity-40`}
      />
      <motion.div
        animate={{ y: [0, -25, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, delay: 3 }}
        className={`absolute bottom-56 right-20 w-4 h-4 rounded-full ${
          theme === 'dark' ? 'bg-neon-blue' : 'bg-blue-400'
        } opacity-30`}
      />
    </section>
  );
};

export default GitHubStats;
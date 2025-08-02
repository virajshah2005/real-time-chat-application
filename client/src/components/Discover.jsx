import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageCircle, 
  Search, 
  Filter, 
  Users, 
  Gamepad2, 
  Music, 
  BookOpen, 
  Heart,
  Star,
  TrendingUp,
  Menu,
  X
} from 'lucide-react';

const Discover = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All', icon: <Star className="h-5 w-5" /> },
    { id: 'gaming', name: 'Gaming', icon: <Gamepad2 className="h-5 w-5" /> },
    { id: 'music', name: 'Music', icon: <Music className="h-5 w-5" /> },
    { id: 'education', name: 'Education', icon: <BookOpen className="h-5 w-5" /> },
    { id: 'social', name: 'Social', icon: <Users className="h-5 w-5" /> },
    { id: 'trending', name: 'Trending', icon: <TrendingUp className="h-5 w-5" /> }
  ];

  const servers = [
    {
      id: 1,
      name: "Gaming Hub",
      description: "The ultimate gaming community for all types of games",
      members: 15420,
      online: 2341,
      category: "gaming",
      tags: ["Gaming", "Community", "Multiplayer"],
      image: "🎮"
    },
    {
      id: 2,
      name: "Music Lovers",
      description: "Share your favorite music and discover new artists",
      members: 8920,
      online: 1567,
      category: "music",
      tags: ["Music", "Artists", "Discovery"],
      image: "🎵"
    },
    {
      id: 3,
      name: "Study Group",
      description: "A community for students to study together and share knowledge",
      members: 5670,
      online: 890,
      category: "education",
      tags: ["Education", "Study", "Students"],
      image: "📚"
    },
    {
      id: 4,
      name: "Tech Enthusiasts",
      description: "Discuss the latest in technology and programming",
      members: 12340,
      online: 2100,
      category: "social",
      tags: ["Technology", "Programming", "Innovation"],
      image: "💻"
    },
    {
      id: 5,
      name: "Art & Design",
      description: "Showcase your artwork and get feedback from the community",
      members: 7890,
      online: 1200,
      category: "social",
      tags: ["Art", "Design", "Creative"],
      image: "🎨"
    },
    {
      id: 6,
      name: "Fitness & Health",
      description: "Stay motivated with our fitness and health community",
      members: 4560,
      online: 780,
      category: "social",
      tags: ["Fitness", "Health", "Motivation"],
      image: "💪"
    }
  ];

  const filteredServers = servers.filter(server => {
    const matchesSearch = server.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         server.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || server.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Navigation */}
      <nav className="relative z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-purple-600" />
              </div>
              <span className="text-white font-bold text-xl">ChatBot</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
              <Link to="/nitro" className="text-gray-300 hover:text-white transition-colors">Nitro</Link>
              <Link to="/safety" className="text-gray-300 hover:text-white transition-colors">Safety</Link>
              <Link to="/support" className="text-gray-300 hover:text-white transition-colors">Support</Link>
              <Link to="/blog" className="text-gray-300 hover:text-white transition-colors">Blog</Link>
              <Link to="/careers" className="text-gray-300 hover:text-white transition-colors">Careers</Link>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link 
              to="/login"
              className="px-4 py-2 text-white font-medium hover:bg-white/10 rounded-lg transition-colors"
            >
              Open ChatBot
            </Link>
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900 border-t border-gray-700">
            <div className="px-6 py-4 space-y-4">
              <Link to="/" className="block text-gray-300 hover:text-white transition-colors">Home</Link>
              <Link to="/nitro" className="block text-gray-300 hover:text-white transition-colors">Nitro</Link>
              <Link to="/safety" className="block text-gray-300 hover:text-white transition-colors">Safety</Link>
              <Link to="/support" className="block text-gray-300 hover:text-white transition-colors">Support</Link>
              <Link to="/blog" className="block text-gray-300 hover:text-white transition-colors">Blog</Link>
              <Link to="/careers" className="block text-gray-300 hover:text-white transition-colors">Careers</Link>
              <Link 
                to="/login"
                className="block px-4 py-2 text-white font-medium hover:bg-white/10 rounded-lg transition-colors text-center"
              >
                Open ChatBot
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Discover Amazing Servers
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Find your community on ChatBot. From gaming to music to study groups, there's a place for you.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search servers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-white text-gray-900'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {category.icon}
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Servers Grid */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServers.map((server) => (
              <div key={server.id} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-200">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-2xl">
                    {server.image}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{server.name}</h3>
                    <p className="text-gray-300 text-sm mb-3">{server.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <span>{server.members.toLocaleString()} members</span>
                      <span>{server.online.toLocaleString()} online</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {server.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200">
                  Join Server
                </button>
              </div>
            ))}
          </div>
          
          {filteredServers.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-white mb-2">No servers found</h3>
              <p className="text-gray-300">Try adjusting your search or category filters</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Can't find what you're looking for?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Create your own server and invite your friends to join your community.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link 
              to="/login"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
            >
              Create a Server
            </Link>
            <Link 
              to="/login"
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-200"
            >
              Browse More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Discover; 
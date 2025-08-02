import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageCircle, 
  HelpCircle, 
  Search, 
  Mail, 
  MessageSquare, 
  BookOpen,
  Menu,
  X
} from 'lucide-react';

const Support = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const helpCategories = [
    {
      title: "Getting Started",
      description: "Learn the basics of ChatBot",
      icon: "🚀",
      articles: ["Creating an account", "Joining servers", "Basic navigation"]
    },
    {
      title: "Account & Billing",
      description: "Manage your account and payments",
      icon: "💳",
      articles: ["Account settings", "Nitro billing", "Password reset"]
    },
    {
      title: "Safety & Privacy",
      description: "Keep your account safe and secure",
      icon: "🔒",
      articles: ["Privacy settings", "Two-factor authentication", "Reporting issues"]
    },
    {
      title: "Server Management",
      description: "Create and manage your servers",
      icon: "🏠",
      articles: ["Creating servers", "Server settings", "Moderation tools"]
    }
  ];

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
              <Link to="/discover" className="text-gray-300 hover:text-white transition-colors">Discover</Link>
              <Link to="/safety" className="text-gray-300 hover:text-white transition-colors">Safety</Link>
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
              <Link to="/discover" className="block text-gray-300 hover:text-white transition-colors">Discover</Link>
              <Link to="/safety" className="block text-gray-300 hover:text-white transition-colors">Safety</Link>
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
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
              <HelpCircle className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            How can we help?
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Find answers to your questions and get the support you need.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {helpCategories.map((category, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-200">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="text-3xl">{category.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{category.title}</h3>
                    <p className="text-gray-300">{category.description}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {category.articles.map((article, articleIndex) => (
                    <div key={articleIndex} className="flex items-center space-x-3 text-gray-200 hover:text-white transition-colors cursor-pointer">
                      <BookOpen className="h-4 w-4" />
                      <span>{article}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-6 py-20 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Still need help?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Our support team is here to help you with any questions or issues.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email Support</h3>
              <p className="text-gray-300 mb-4">Get help via email</p>
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200">
                Send Email
              </button>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Live Chat</h3>
              <p className="text-gray-300 mb-4">Chat with our team</p>
              <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-600 transition-all duration-200">
                Start Chat
              </button>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Help Center</h3>
              <p className="text-gray-300 mb-4">Browse our articles</p>
              <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200">
                Browse Articles
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Support; 
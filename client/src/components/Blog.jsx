import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageCircle, 
  Search, 
  Calendar, 
  User, 
  Tag,
  Menu,
  X
} from 'lucide-react';

const Blog = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const blogPosts = [
    {
      id: 1,
      title: "Introducing ChatBot Nitro Basic",
      excerpt: "A new way to enhance your ChatBot experience with essential features at an affordable price.",
      author: "ChatBot Team",
      date: "2024-01-15",
      category: "Product",
      image: "🚀",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Building Safer Communities",
      excerpt: "How we're working to make ChatBot a safer place for everyone through advanced moderation tools.",
      author: "Safety Team",
      date: "2024-01-10",
      category: "Safety",
      image: "🛡️",
      readTime: "8 min read"
    },
    {
      id: 3,
      title: "The Future of Gaming on ChatBot",
      excerpt: "Discover how ChatBot is evolving to better serve the gaming community with new features and integrations.",
      author: "Gaming Team",
      date: "2024-01-05",
      category: "Gaming",
      image: "🎮",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Community Spotlight: Art & Design",
      excerpt: "Meet the amazing artists and designers who are building incredible communities on ChatBot.",
      author: "Community Team",
      date: "2024-01-01",
      category: "Community",
      image: "🎨",
      readTime: "4 min read"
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
              <Link to="/support" className="text-gray-300 hover:text-white transition-colors">Support</Link>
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
              <Link to="/support" className="block text-gray-300 hover:text-white transition-colors">Support</Link>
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
            ChatBot Blog
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Stay up to date with the latest news, updates, and stories from the ChatBot team.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <div className="flex items-center space-x-4 mb-6">
              <div className="text-4xl">🚀</div>
              <div>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">Featured</span>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Introducing ChatBot Nitro Basic
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              A new way to enhance your ChatBot experience with essential features at an affordable price. Learn about the features that make ChatBot Nitro Basic perfect for users who want to customize their experience without breaking the bank.
            </p>
            <div className="flex items-center space-x-6 text-gray-400">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span>ChatBot Team</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>January 15, 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <Tag className="h-4 w-4" />
                <span>Product</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12">Latest Posts</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-200">
                <div className="text-4xl mb-4">{post.image}</div>
                <div className="mb-4">
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                    {post.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{post.title}</h3>
                <p className="text-gray-300 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                  <span>{post.readTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-6 py-20 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Stay in the loop
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Get the latest ChatBot news and updates delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex space-x-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog; 
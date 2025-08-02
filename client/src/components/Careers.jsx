import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageCircle, 
  Search, 
  MapPin, 
  Briefcase, 
  Users, 
  Heart,
  Menu,
  X
} from 'lucide-react';

const Careers = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const jobCategories = [
    {
      title: "Engineering",
      description: "Build the future of communication",
      icon: "💻",
      count: 15
    },
    {
      title: "Design",
      description: "Create beautiful user experiences",
      icon: "🎨",
      count: 8
    },
    {
      title: "Product",
      description: "Shape the product strategy",
      icon: "📊",
      count: 12
    },
    {
      title: "Marketing",
      description: "Tell our story to the world",
      icon: "📢",
      count: 10
    },
    {
      title: "Sales",
      description: "Help businesses grow with ChatBot",
      icon: "💰",
      count: 6
    },
    {
      title: "Operations",
      description: "Keep ChatBot running smoothly",
      icon: "⚙️",
      count: 9
    }
  ];

  const recentJobs = [
    {
      id: 1,
      title: "Senior Frontend Engineer",
      department: "Engineering",
      location: "San Francisco, CA",
      type: "Full-time",
      icon: "💻"
    },
    {
      id: 2,
      title: "Product Designer",
      department: "Design",
      location: "Remote",
      type: "Full-time",
      icon: "🎨"
    },
    {
      id: 3,
      title: "Product Manager",
      department: "Product",
      location: "New York, NY",
      type: "Full-time",
      icon: "📊"
    },
    {
      id: 4,
      title: "Marketing Manager",
      department: "Marketing",
      location: "Los Angeles, CA",
      type: "Full-time",
      icon: "📢"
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
              <Link to="/blog" className="text-gray-300 hover:text-white transition-colors">Blog</Link>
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
              <Link to="/blog" className="block text-gray-300 hover:text-white transition-colors">Blog</Link>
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
            Join the ChatBot Team
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Help us build the future of communication. We're looking for passionate people who want to make a difference.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Explore Opportunities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobCategories.map((category, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-200 cursor-pointer">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-3xl">{category.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                    <p className="text-gray-300 text-sm">{category.count} open positions</p>
                  </div>
                </div>
                <p className="text-gray-300">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Jobs */}
      <section className="px-6 py-20 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Recent Openings</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {recentJobs.map((job) => (
              <div key={job.id} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-200">
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">{job.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{job.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
                      <div className="flex items-center space-x-1">
                        <Briefcase className="h-4 w-4" />
                        <span>{job.department}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">
                        {job.type}
                      </span>
                      <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200">
                        Apply Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Why Work at ChatBot?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Passionate Team</h3>
              <p className="text-gray-300">Work with people who are passionate about building amazing products and communities.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Inclusive Culture</h3>
              <p className="text-gray-300">We believe in creating an inclusive environment where everyone can thrive and grow.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Briefcase className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Great Benefits</h3>
              <p className="text-gray-300">Competitive salary, health benefits, and flexible work arrangements to support your success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Ready to join us?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Check out all our open positions and find the perfect role for you.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-200">
            View All Jobs
          </button>
        </div>
      </section>
    </div>
  );
};

export default Careers; 
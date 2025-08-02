import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageCircle, 
  Shield, 
  Lock, 
  Eye, 
  Users, 
  AlertTriangle,
  CheckCircle,
  Menu,
  X
} from 'lucide-react';

const Safety = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const safetyFeatures = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Privacy Controls",
      description: "Control who can see your online status, what you're playing, and more."
    },
    {
      icon: <Lock className="h-8 w-8" />,
      title: "Server Safety",
      description: "Join servers with confidence using our safety features and guidelines."
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Content Moderation",
      description: "Advanced AI and human moderation keep communities safe and welcoming."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community Guidelines",
      description: "Clear guidelines help everyone understand what's expected in our communities."
    }
  ];

  const safetyTips = [
    "Never share personal information with strangers",
    "Use strong, unique passwords for your account",
    "Enable two-factor authentication",
    "Report inappropriate behavior to moderators",
    "Be respectful and kind to other users",
    "Don't click on suspicious links",
    "Keep your software and apps updated"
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
              <Link to="/discover" className="block text-gray-300 hover:text-white transition-colors">Discover</Link>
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
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center">
              <Shield className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Safety First
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Your safety and privacy are our top priorities. Learn about the tools and features that help keep ChatBot a safe place for everyone.
          </p>
        </div>
      </section>

      {/* Safety Features */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            {safetyFeatures.map((feature, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="px-6 py-20 bg-black/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            Safety Tips for Everyone
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {safetyTips.map((tip, index) => (
              <div key={index} className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
                <p className="text-gray-200 text-lg">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Report Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center">
              <AlertTriangle className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-white mb-8">
            Report Inappropriate Behavior
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            If you see something that violates our Community Guidelines, report it to us. We take all reports seriously and investigate them thoroughly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link 
              to="/support"
              className="px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-full hover:from-red-600 hover:to-orange-600 transition-all duration-200"
            >
              Report an Issue
            </Link>
            <Link 
              to="/support"
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-200"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Safety; 
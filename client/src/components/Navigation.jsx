import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Menu, X, Download, Sparkles, Users, Shield, HelpCircle, FileText, Briefcase } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Download', href: '/download', icon: Download },
    { name: 'Nitro', href: '/nitro', icon: Sparkles },
    { name: 'Discover', href: '/discover', icon: Users },
    { name: 'Safety', href: '/safety', icon: Shield },
    { name: 'Support', href: '/support', icon: HelpCircle },
    { name: 'Blog', href: '/blog', icon: FileText },
    { name: 'Careers', href: '/careers', icon: Briefcase },
  ];

  return (
    <nav className="relative z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-8">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <MessageCircle className="h-5 w-5 text-purple-600" />
            </div>
            <span className="text-white font-bold text-xl">ChatApp</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-gray-300 hover:text-white transition-colors flex items-center space-x-1"
              >
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop Login Button */}
        <div className="hidden md:flex items-center space-x-4">
          <Link 
            to="/login"
            className="px-4 py-2 text-white font-medium hover:bg-white/10 rounded-lg transition-colors"
          >
            Open ChatApp
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-300 hover:text-white transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900 border-t border-gray-700">
          <div className="px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="block text-gray-300 hover:text-white transition-colors flex items-center space-x-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            ))}
            <Link 
              to="/login"
              className="block px-4 py-2 text-white font-medium hover:bg-white/10 rounded-lg transition-colors text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Open ChatApp
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation; 
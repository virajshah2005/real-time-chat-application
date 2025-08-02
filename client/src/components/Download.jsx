import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Monitor, Apple, Monitor as MonitorIcon, Smartphone, Globe, Check, Star, Users, Zap } from 'lucide-react';
import Navigation from './Navigation';
import Footer from './Footer';

const DownloadPage = () => {
  const [selectedPlatform, setSelectedPlatform] = useState('windows');

  const platforms = [
    {
      id: 'windows',
      name: 'Windows',
      icon: Monitor,
      version: 'v1.0.0',
      size: '85.2 MB',
      description: 'For Windows 10 and later',
      features: ['Voice & Video Chat', 'Screen Sharing', 'File Sharing', 'Custom Emojis']
    },
    {
      id: 'mac',
      name: 'macOS',
      icon: Apple,
      version: 'v1.0.0',
      size: '92.1 MB',
      description: 'For macOS 10.15 and later',
      features: ['Voice & Video Chat', 'Screen Sharing', 'File Sharing', 'Custom Emojis']
    },
    {
      id: 'linux',
      name: 'Linux',
      icon: MonitorIcon,
      version: 'v1.0.0',
      size: '78.5 MB',
      description: 'For Ubuntu 18.04+ and other distributions',
      features: ['Voice & Video Chat', 'Screen Sharing', 'File Sharing', 'Custom Emojis']
    },
    {
      id: 'mobile',
      name: 'Mobile',
      icon: Smartphone,
      version: 'v1.0.0',
      size: '45.3 MB',
      description: 'For iOS and Android',
      features: ['Voice & Video Chat', 'Push Notifications', 'File Sharing', 'Custom Emojis']
    },
    {
      id: 'web',
      name: 'Web App',
      icon: Globe,
      version: 'v1.0.0',
      size: 'No Download',
      description: 'Use directly in your browser',
      features: ['Voice & Video Chat', 'Screen Sharing', 'File Sharing', 'Custom Emojis']
    }
  ];

  const stats = [
    { icon: Users, value: '150M+', label: 'Active Users' },
    { icon: Zap, value: '99.9%', label: 'Uptime' },
    { icon: Star, value: '4.8/5', label: 'User Rating' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <Navigation />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Download ChatApp
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Join millions of users worldwide. Download ChatApp for your favorite platform and start connecting with friends, family, and communities.
            </p>
            
            {/* Stats */}
            <div className="flex justify-center space-x-12 mb-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="h-8 w-8 text-purple-400 mr-2" />
                    <span className="text-3xl font-bold text-white">{stat.value}</span>
                  </div>
                  <p className="text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Platform Selection */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Choose Your Platform</h2>
          <p className="text-gray-300">Download ChatApp for your preferred platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {platforms.map((platform) => (
            <div
              key={platform.id}
              className={`bg-gray-800 rounded-xl p-6 border-2 transition-all duration-300 cursor-pointer hover:scale-105 ${
                selectedPlatform === platform.id
                  ? 'border-purple-500 bg-gray-700'
                  : 'border-gray-700 hover:border-purple-400'
              }`}
              onClick={() => setSelectedPlatform(platform.id)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <platform.icon className="h-8 w-8 text-purple-400" />
                  <div>
                    <h3 className="text-xl font-semibold text-white">{platform.name}</h3>
                    <p className="text-sm text-gray-400">{platform.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-400">{platform.version}</p>
                  <p className="text-sm text-gray-400">{platform.size}</p>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                {platform.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2">
                <Download className="h-5 w-5" />
                <span>Download for {platform.name}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Why Choose ChatApp?</h2>
            <p className="text-gray-300">Experience the best in real-time communication</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Lightning Fast</h3>
              <p className="text-gray-400">Ultra-low latency voice and video calls with crystal clear quality.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Global Community</h3>
              <p className="text-gray-400">Connect with millions of users worldwide in vibrant communities.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Secure & Private</h3>
              <p className="text-gray-400">End-to-end encryption keeps your conversations safe and private.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Screenshots Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">See ChatApp in Action</h2>
          <p className="text-gray-300">Beautiful interface across all platforms</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gray-800 rounded-xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80" 
              alt="Desktop App"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-white mb-2">Desktop Experience</h3>
              <p className="text-gray-400 text-sm">Full-featured desktop app with advanced controls</p>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80" 
              alt="Mobile App"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-white mb-2">Mobile Experience</h3>
              <p className="text-gray-400 text-sm">Optimized for mobile with touch-friendly interface</p>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80" 
              alt="Web App"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-white mb-2">Web Experience</h3>
              <p className="text-gray-400 text-sm">Access from any browser, no download required</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DownloadPage; 
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Download, 
  ArrowRight, 
  Play, 
  Users, 
  MessageCircle, 
  Video, 
  Mic, 
  Gamepad2, 
  Sparkles,
  ChevronDown,
  Menu,
  X,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
  Github
} from 'lucide-react';
import Navigation from './Navigation';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  const features = [
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: "Make your group chats more fun",
      subtitle: "MAKE YOUR GROUP CHATS MORE FUN",
      description: "Use custom emoji, stickers, soundboard effects and more to add your personality to your voice, video, or text chat. Set your avatar and a custom status, and write your own profile to show up in chat your way."
    },
    {
      icon: <Video className="h-8 w-8" />,
      title: "stream like you're in the same room",
      subtitle: "stream like you're in the same room",
      description: "High quality and low latency streaming makes it feel like you're hanging out on the couch with friends while playing a game, watching shows, looking at photos, or idk doing homework or something."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Hop in when you're free, no need to call",
      subtitle: "Hop in when you're free, no need to call",
      description: "Easily hop in and out of voice or text chats without having to call or invite anyone, so your party chat lasts before, during, and after your game session."
    },
    {
      icon: <Gamepad2 className="h-8 w-8" />,
      title: "See who's around to chill",
      subtitle: "See who's around to chill",
      description: "See who's around, playing games, or just hanging out. For supported games, you can see what modes or characters your friends are playing and directly join up."
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "always have something to do together",
      subtitle: "always have something to do together",
      description: "Watch videos, play built-in games, listen to music, or just scroll together and spam memes. Seamlessly text, call, video chat, and play games, all in one group chat."
    },
    {
      icon: <Play className="h-8 w-8" />,
      title: "wherever YOU GAME, HANG OUT HERE",
      subtitle: "wherever YOU GAME, HANG OUT HERE",
      description: "On your PC, phone, or console, you can still hang out on ChatBot. Easily switch between devices and use tools to manage multiple group chats with friends."
    }
  ];

  const activities = [
    { icon: "💬", label: "talk" },
    { icon: "🎮", label: "play" },
    { icon: "📱", label: "chat" },
    { icon: "🎉", label: "hang out" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Navigation */}
      <Navigation />
      
      

      {/* Hero Section */}
      <section className="relative px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Group chat that's all fun & games
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            ChatBot is great for playing games and chilling with friends, or even building a worldwide community. Customize your own space to talk, play, and hang out.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-16">
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 font-semibold rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
              <Download className="h-5 w-5" />
              <span>Download for Windows</span>
            </button>
            <Link 
              to="/login"
              className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
            >
              <span>Open ChatBot in your browser</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            {features.map((feature, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-6">
                  <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-sm text-purple-300 uppercase tracking-wide mb-4">
                  {feature.subtitle}
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="px-6 py-20 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
            talk play chat hang out
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {activities.map((activity, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl mb-4">{activity.icon}</div>
                <p className="text-white font-semibold text-lg">{activity.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            YOU CAN'T SCROLL ANYMORE.
            <br />
            BETTER GO CHAT.
          </h2>
          <button className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2 mx-auto">
            <Download className="h-5 w-5" />
            <span>Download for Windows</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-black/40">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Product</h3>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Download</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Nitro</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Status</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">App Directory</a>
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Company</h3>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">About</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Jobs</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Brand</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Newsroom</a>
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Resources</h3>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">College</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Support</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Safety</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Blog</a>
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Policies</h3>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Terms</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Privacy</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Cookie Settings</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Guidelines</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-2 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-purple-600" />
                </div>
                <span className="text-white font-bold text-xl">ChatBot</span>
              </div>
              
              <div className="flex items-center space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage; 
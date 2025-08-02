import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageCircle, 
  Crown, 
  Sparkles, 
  Zap, 
  Star, 
  Gift, 
  Check,
  ArrowRight,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

const Nitro = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('monthly');

  const features = [
    {
      icon: <Crown className="h-6 w-6" />,
      title: "Custom ChatBot Tag",
      description: "Get a custom tag and profile banner"
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "Animated Avatar",
      description: "Show off with an animated avatar"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Server Boost",
      description: "Boost 2 servers and get 30 extra boosts"
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "HD Video Streaming",
      description: "Stream in HD and screen share in 4K"
    },
    {
      icon: <Gift className="h-6 w-6" />,
      title: "Nitro Gifts",
      description: "Give Nitro to friends and get 2 free games"
    }
  ];

  const plans = [
    {
      name: "Nitro",
      price: { monthly: 9.99, yearly: 99.99 },
      description: "Get ChatBot Nitro to enhance your ChatBot experience with chat perks, more customization, and bigger uploads.",
      features: [
        "2 Server Boosts",
        "Custom ChatBot Tag",
        "Animated Avatar",
        "HD Video Streaming",
        "Nitro Gifts",
        "Custom Emoji",
        "Animated Profile Banner",
        "Longer Messages",
        "Bigger Uploads"
      ]
    },
    {
      name: "Nitro Basic",
      price: { monthly: 2.99, yearly: 29.99 },
      description: "Get ChatBot Nitro Basic to enhance your ChatBot experience with chat perks and more customization.",
      features: [
        "Custom ChatBot Tag",
        "Animated Avatar",
        "Custom Emoji",
        "Animated Profile Banner",
        "Longer Messages",
        "Bigger Uploads"
      ]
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
              <Link to="/discover" className="text-gray-300 hover:text-white transition-colors">Discover</Link>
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
              <Link to="/discover" className="block text-gray-300 hover:text-white transition-colors">Discover</Link>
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
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
              <Crown className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            ChatBot Nitro
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Enhance your ChatBot experience with chat perks, more customization, and bigger uploads.
          </p>
          
          {/* Pricing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-12">
            <button
              onClick={() => setSelectedPlan('monthly')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                selectedPlan === 'monthly'
                  ? 'bg-white text-gray-900'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setSelectedPlan('yearly')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                selectedPlan === 'yearly'
                  ? 'bg-white text-gray-900'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Yearly
              <span className="ml-2 px-2 py-1 bg-green-500 text-white text-xs rounded">Save 17%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {plans.map((plan, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-white">${plan.price[selectedPlan]}</span>
                    <span className="text-gray-300 ml-2">
                      /{selectedPlan === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>
                  <p className="text-gray-300">{plan.description}</p>
                </div>
                
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-green-400 flex-shrink-0" />
                      <span className="text-gray-200">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 flex items-center justify-center space-x-2">
                  <span>Subscribe to {plan.name}</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            What's included with Nitro
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Ready to upgrade your ChatBot experience?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join millions of users who have enhanced their ChatBot with Nitro.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-200 flex items-center justify-center space-x-2 mx-auto">
            <span>Get ChatBot Nitro</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Nitro; 
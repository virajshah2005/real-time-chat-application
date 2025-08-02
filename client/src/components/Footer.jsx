import { MessageCircle, Twitter, Instagram, Facebook, Youtube, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerLinks = {
    'Product': [
      { name: 'Download', href: '/download' },
      { name: 'Nitro', href: '/nitro' },
      { name: 'Status', href: '/status' }
    ],
    'Company': [
      { name: 'About', href: '/about' },
      { name: 'Jobs', href: '/jobs' },
      { name: 'Branding', href: '#' },
      { name: 'Newsroom', href: '#' }
    ],
    'Resources': [
      { name: 'College', href: '#' },
      { name: 'Support', href: '/support' },
      { name: 'Safety', href: '/safety' },
      { name: 'Blog', href: '/blog' },
      { name: 'Feedback', href: '#' }
    ],
    'Policies': [
      { name: 'Terms', href: '#' },
      { name: 'Privacy', href: '#' },
      { name: 'Cookie Settings', href: '#' },
      { name: 'Guidelines', href: '#' },
      { name: 'Acknowledgements', href: '#' },
      { name: 'Licenses', href: '#' },
      { name: 'Moderation', href: '#' }
    ]
  };

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Youtube', icon: Youtube, href: '#' },
    { name: 'Github', icon: Github, href: '#' },
  ];

  return (
    <footer className="bg-gray-900 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-purple-600" />
              </div>
              <span className="text-white font-bold text-xl">ChatApp</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Imagine a place where you can belong to a school club, a gaming group, or a worldwide art community.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    {link.href === '#' ? (
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors text-sm"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-gray-400 hover:text-white transition-colors text-sm"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <MessageCircle className="h-5 w-5 text-purple-600" />
            </div>
            <span className="text-white font-bold">ChatApp</span>
          </div>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 
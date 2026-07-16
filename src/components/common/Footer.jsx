import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Home, Globe, Send, Camera, Briefcase } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-white">
              <div className="bg-primary-600 p-1 rounded-lg">
                <Home className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold">EstateHub</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Find your dream home with EstateHub. We offer a wide range of properties from apartments to luxury villas, helping you find the perfect place to call home.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400 transition-colors"><Globe size={20} /></a>
              <a href="#" className="hover:text-primary-400 transition-colors"><Send size={20} /></a>
              <a href="#" className="hover:text-primary-400 transition-colors"><Camera size={20} /></a>
              <a href="#" className="hover:text-primary-400 transition-colors"><Briefcase size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/properties" className="hover:text-primary-400 transition-colors">All Properties</Link></li>
              <li><Link to="/properties?purpose=buy" className="hover:text-primary-400 transition-colors">Buy Property</Link></li>
              <li><Link to="/properties?purpose=rent" className="hover:text-primary-400 transition-colors">Rent Property</Link></li>
              <li><Link to="/agents" className="hover:text-primary-400 transition-colors">Meet Our Agents</Link></li>
              <li><Link to="/about" className="hover:text-primary-400 transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-primary-400 transition-colors">FAQ</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-primary-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary-400 transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-500 mt-0.5" />
                <span>123 Real Estate Ave, Suite 100, New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-500" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-500" />
                <span>contact@estatehub.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">
            © {new Date().getFullYear()} EstateHub. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs">Newsletter:</span>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-gray-800 border-none rounded-l-md px-3 py-1 text-xs focus:ring-1 focus:ring-primary-500"
              />
              <button className="bg-primary-600 hover:bg-primary-700 text-white px-3 py-1 rounded-r-md text-xs transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

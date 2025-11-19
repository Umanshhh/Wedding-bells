import React from 'react';
import { Phone, User, Facebook, Twitter, Instagram } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: 'home' | 'about') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  // Embedded SVG logo to ensure visibility without external files
  const logoSrc = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cpath d='M140 40 Q 180 20 160 80 Q 150 110 100 100' stroke='%23c5a059' stroke-width='3' fill='none' /%3E%3Ctext x='70' y='140' font-family='serif' font-size='100' fill='%23c5a059' font-weight='bold'%3EW%3C/text%3E%3Ctext x='125' y='160' font-family='serif' font-size='80' fill='%23c5a059' font-weight='bold'%3EB%3C/text%3E%3C/svg%3E";

  const handleNavClick = (page: 'home' | 'about') => {
    onNavigate(page);
    window.scrollTo(0, 0);
  };

  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 py-16 font-sans">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={logoSrc}
                alt="Wedding Bells Logo" 
                className="h-14 w-auto object-contain bg-white/10 rounded-lg p-1"
              />
              <h2 className="text-2xl font-serif font-bold text-white">Wedding Bells</h2>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Helping you write the beautiful first chapter of your forever story. Trusted by families across India.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-wb-gold hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-wb-gold hover:text-white transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-wb-gold hover:text-white transition-all">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 font-serif">Quick Links</h3>
            <ul className="space-y-3">
              <li><button onClick={() => handleNavClick('home')} className="hover:text-wb-gold transition-colors">Home</button></li>
              <li><button onClick={() => handleNavClick('about')} className="hover:text-wb-gold transition-colors">About Us</button></li>
              <li>
                <a 
                  href="https://forms.gle/YVNGjhycQRQe7r687" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-wb-gold transition-colors"
                >
                  Register Now
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 font-serif">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <User className="text-wb-gold shrink-0" size={20} />
                <span>Simran Aggarwal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-wb-gold shrink-0" size={20} />
                <span>+91 97819 47173</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Wedding Bells Matrimony. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: 'home' | 'about') => void;
  currentPage: 'home' | 'about';
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavClick = (page: 'home' | 'about') => {
    onNavigate(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // Embedded SVG logo to ensure visibility without external files
  const logoSrc = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cpath d='M140 40 Q 180 20 160 80 Q 150 110 100 100' stroke='%23c5a059' stroke-width='3' fill='none' /%3E%3Ctext x='70' y='140' font-family='serif' font-size='100' fill='%23c5a059' font-weight='bold'%3EW%3C/text%3E%3Ctext x='125' y='160' font-family='serif' font-size='80' fill='%23c5a059' font-weight='bold'%3EB%3C/text%3E%3C/svg%3E";

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 font-sans">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <button onClick={() => handleNavClick('home')} className="flex items-center gap-3 focus:outline-none">
            <img 
              src={logoSrc}
              alt="Wedding Bells Logo" 
              className="h-14 w-auto object-contain"
            />
            <div className="text-left">
              <h1 className="text-2xl font-serif font-bold text-wb-green tracking-wide leading-none">
                Wedding Bells
              </h1>
              <p className="text-xs text-wb-gold uppercase tracking-widest">Where Forever Begins</p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => handleNavClick('home')} 
              className={`text-gray-600 hover:text-wb-green transition-colors font-medium ${currentPage === 'home' ? 'text-wb-green font-bold' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick('about')} 
              className={`text-gray-600 hover:text-wb-green transition-colors font-medium ${currentPage === 'about' ? 'text-wb-green font-bold' : ''}`}
            >
              About Us
            </button>
            <a 
              href="https://forms.gle/YVNGjhycQRQe7r687" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2 bg-wb-green text-white rounded-full hover:bg-green-800 transition-all shadow-md transform hover:-translate-y-0.5"
            >
              Join Now
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-wb-green focus:outline-none" onClick={toggleMenu}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in-down">
          <div className="flex flex-col p-4 space-y-4">
            <button onClick={() => handleNavClick('home')} className="text-left text-gray-700 hover:text-wb-green font-medium">Home</button>
            <button onClick={() => handleNavClick('about')} className="text-left text-gray-700 hover:text-wb-green font-medium">About Us</button>
            <a 
              href="https://forms.gle/YVNGjhycQRQe7r687" 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={toggleMenu}
              className="w-full text-center px-6 py-3 bg-wb-green text-white rounded-lg font-bold shadow-sm"
            >
              Join Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
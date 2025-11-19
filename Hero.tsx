import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';

interface HeroProps {
  onNavigate?: (page: 'home' | 'about') => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const handleLearnMore = (e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('about');
      window.scrollTo(0, 0);
    }
  };

  return (
    <section id="home" className="relative bg-wb-cream py-20 lg:py-32 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-wb-gold opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-wb-green opacity-5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-wb-gold/30 rounded-full text-wb-gold text-sm font-semibold mb-6 shadow-sm">
              <Heart size={14} className="fill-current" />
              <span>Trusted by many Couples</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-serif font-bold text-wb-green mb-6 leading-tight">
              Find Your Perfect <span className="text-transparent bg-clip-text bg-gradient-to-r from-wb-gold to-wb-saffron">Soulmate</span> Today
            </h1>
            <p className="text-gray-600 text-lg mb-8 font-sans leading-relaxed">
              Embark on a journey of love and tradition. We bring together hearts with shared values, culture, and dreams. Join our exclusive community of eligible singles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="https://forms.gle/YVNGjhycQRQe7r687" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-wb-green text-white rounded-full font-bold text-lg shadow-lg hover:bg-green-800 hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                Join Now for Free
                <ArrowRight size={20} />
              </a>
              <button 
                onClick={handleLearnMore}
                className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-wb-green/20 text-wb-green rounded-full font-bold text-lg hover:bg-wb-green/5 transition-all"
              >
                Learn More
              </button>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1595981234058-a9302fb97229?q=80&w=1000&auto=format&fit=crop" 
                alt="Jaimala Ceremony" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="font-serif text-2xl italic">"Two souls, one heart."</p>
                  <p className="font-sans text-sm mt-2 opacity-90">The sacred Jaimala moment</p>
                </div>
              </div>
            </div>
            {/* Decorative border frame behind image */}
            <div className="absolute -inset-4 border-2 border-wb-gold/30 rounded-3xl z-0 hidden lg:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
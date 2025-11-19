import React from 'react';
import { ShieldCheck, Users, Search, HeartHandshake } from 'lucide-react';
import { FeatureItem } from '../types';

const features: FeatureItem[] = [
  {
    title: "Verified Profiles",
    description: "Every profile is manually screened to ensure authenticity and safety for our members.",
    icon: <ShieldCheck size={32} className="text-wb-gold" />
  },
  {
    title: "Cultural Matchmaking",
    description: "Our algorithms respect traditions, castes (if preferred), and family values important to you.",
    icon: <Users size={32} className="text-wb-gold" />
  },
  {
    title: "Privacy First",
    description: "Your contact details remain private until you decide to share them with a potential match.",
    icon: <Search size={32} className="text-wb-gold" />
  },
  {
    title: "Dedicated Support",
    description: "Our relationship managers assist you at every step of your partner search journey.",
    icon: <HeartHandshake size={32} className="text-wb-gold" />
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Features Header */}
        <div className="text-center mb-16">
          <h3 className="text-3xl lg:text-4xl font-serif font-bold text-gray-800 mb-4">Why Choose Wedding Bells?</h3>
          <div className="w-24 h-1 bg-wb-gold mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We understand that marriage is not just a union of two individuals, but of two families.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-2xl bg-wb-cream hover:shadow-lg transition-all duration-300 border border-transparent hover:border-wb-gold/30 group text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
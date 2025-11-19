import React from 'react';

export const About: React.FC = () => {
  return (
    <section className="py-20 bg-white min-h-[60vh]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-wb-green mb-6">About Us</h2>
          <div className="w-24 h-1 bg-wb-gold mx-auto rounded-full"></div>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-wb-cream rounded-3xl p-8 lg:p-12 shadow-lg border border-wb-gold/10">
            <h3 className="text-2xl lg:text-3xl font-serif font-bold text-gray-800 mb-8 text-center">
              A Vision of Meaningful Connections
            </h3>
            
            <div className="space-y-6 text-gray-700 leading-relaxed font-sans text-lg text-justify">
              <p>
                <span className="font-bold text-wb-green text-xl">Simran Aggarwal</span>, the founder of Wedding Bells, built this platform with a sincere vision — to help people find partners who not only complement their lives but also share their values and aspirations. She believes that real relationships grow from honesty, clarity, and meaningful interaction, and she has shaped Wedding Bells around those principles.
              </p>
              <p>
                Beyond her work in matchmaking, Simran is socially active and deeply committed to serving society. She regularly participates in community initiatives, supports local welfare projects, and works closely with groups that promote education, empowerment, and wellbeing. Her strong sense of social responsibility reflects in the way she guides Wedding Bells — with compassion, fairness, and a genuine desire to uplift everyone who joins the platform.
              </p>
              <p>
                Her blend of modern matchmaking values and a human-centred approach ensures that every individual feels safe, respected, and supported. Through Wedding Bells, Simran hopes to make the journey toward finding a life partner more meaningful, transparent, and filled with hope.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
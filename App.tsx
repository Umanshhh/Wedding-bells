import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { About } from './components/About';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>('home');

  return (
    <div className="min-h-screen flex flex-col bg-wb-cream">
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />
      <main className="flex-grow">
        {currentPage === 'home' ? (
          <>
            <Hero onNavigate={setCurrentPage} />
            <Features />
          </>
        ) : (
          <About />
        )}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;
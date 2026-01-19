
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Values from './components/Values';
import PracticeAreas from './components/PracticeAreas';
import Honors from './components/Honors';
import CultureSection from './components/CultureSection';
import ContactFooter from './components/ContactFooter';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar scrolled={scrolled} />
      <main className="flex-grow">
        <Hero />
        <div className="space-y-0"> {/* 减少组件间的间距 */}
          <Values />
          <PracticeAreas />
          <Honors />
          <CultureSection />
        </div>
      </main>
      <ContactFooter />
    </div>
  );
};

export default App;

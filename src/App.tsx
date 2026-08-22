import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Mathematics } from './components/Mathematics';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      {/* Background Orbs & Atmosphere */}
      <div className="bg-atmosphere">
        <div className="bg-grid-pattern" />
        <div className="glow-orb-cyan" />
        <div className="glow-orb-violet" />
      </div>

      {/* Main Content */}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Mathematics />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;

'use client';

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { NodeMeshCanvas } from './components/NodeMesh';
import './index.css';

function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const handleNavClick = (href: string) => {
    const target = document.getElementById(href.replace('#', ''));
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  if (!mounted) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg-pitch)' }}>
        <div id="canvas-container" />
      </div>
    );
  }

  return (
    <>
      {/* 3D Background Canvas */}
      <div id="canvas-container" aria-hidden="true">
        <NodeMeshCanvas reducedMotion={reducedMotion} />
      </div>

      {/* Header */}
      <Header onNavClick={handleNavClick} />

      {/* Main Content */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <Hero onScrollTo={handleNavClick} />
        <Projects />
        <Experience />
        <Skills />
        <Education />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
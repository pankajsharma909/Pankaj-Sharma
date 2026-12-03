'use client';

import { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { HeroV2 } from './components/HeroV2';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Footer } from './components/Footer';
import { Contact } from './components/Contact';
import { TechBackground } from './components/TechBackground';
import { ScrollReveal } from './components/ScrollReveal';
import './index.css';

function AppContent() {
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
      <div style={{ minHeight: '100vh', background: 'var(--bg-pitch)' }} />
    );
  }

  return (
    <>
      {/* Tech Background */}
      <TechBackground />

      {/* Header */}
      <Header onNavClick={handleNavClick} />

      {/* Main Content */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <HeroV2 />
        
        {/* Projects Section */}
        <ScrollReveal delay={100} threshold={0.05}>
          <Projects />
        </ScrollReveal>

        {/* Experience Section */}
        <ScrollReveal delay={100} threshold={0.05}>
          <Experience />
        </ScrollReveal>

        {/* Certifications Section */}
        <ScrollReveal delay={100} threshold={0.05}>
          <Certifications />
        </ScrollReveal>

        {/* Skills Section */}
        <ScrollReveal delay={100} threshold={0.05}>
          <Skills />
        </ScrollReveal>

        {/* Education Section */}
        <ScrollReveal delay={100} threshold={0.05}>
          <Education />
        </ScrollReveal>

        {/* Contact Section */}
        <Contact />
      </main>
      
      {/* Smooth scroll polyfill for older browsers */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            // Smooth scroll polyfill for browsers that don't support it
            if (!('scrollBehavior' in document.documentElement.style)) {
              const script = document.createElement('script');
              script.src = 'https://cdn.jsdelivr.net/npm/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js';
              document.head.appendChild(script);
            }
          `
        }}
      />

      {/* Footer */}
      <Footer />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
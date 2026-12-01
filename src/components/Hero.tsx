'use client';

import { useEffect, useState } from 'react';
import './Hero.css';

export function Hero() {
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Scroll effects
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 50);
      const progress = Math.min(scrollY / (window.innerHeight * 0.8), 1);
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className={`hero ${visible ? 'visible' : ''} ${scrolled ? 'scrolled' : ''} ${reducedMotion ? 'reduced-motion' : ''}`}
      style={{ '--scroll-progress': scrollProgress } as React.CSSProperties}
      aria-labelledby="hero-title"
    >
      {/* Scroll Progress Bar */}
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      {/* Atmospheric background - CSS only */}
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
        <div className="orb-ring ring-1" />
        <div className="orb-ring ring-2" />
        <div className="noise-overlay" />
      </div>

      {/* Professional layout - left aligned, vertically centered */}
      <div className="hero-layout">
        <div className="hero-content">
          {/* Name / Title */}
          <h1 id="hero-title" className="hero-name">
            Pankaj Sharma
          </h1>

          {/* Role badge */}
          <div className="role-badge">
            <span className="role-tag">AI / ML Specialist</span>
            <span className="role-sep" aria-hidden="true">|</span>
            <span className="role-desc">Hybrid Forecasting Systems</span>
          </div>

          {/* Sub-headline */}
          <p className="hero-subheadline">
            Building production-grade ML systems that transform complex datasets into actionable intelligence. 
            Specialized in <strong>hybrid ensemble forecasting</strong> (ARIMA, LSTM, Transformer, XGBoost), 
            statistical modeling, and interactive dashboard deployment.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
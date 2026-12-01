'use client';

import { useEffect, useState } from 'react';
import './HeroV2.css';

export function HeroV2() {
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

  const handleNavClick = (href: string) => {
    const target = document.getElementById(href.replace('#', ''));
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className={`hero-v2 ${visible ? 'visible' : ''} ${scrolled ? 'scrolled' : ''} ${reducedMotion ? 'reduced-motion' : ''}`}
      style={{ '--scroll-progress': scrollProgress } as React.CSSProperties}
      aria-labelledby="hero-title"
    >
      {/* Scroll Progress Bar */}
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      {/* Atmospheric Background */}
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
        <div className="orb-ring ring-1" />
        <div className="orb-ring ring-2" />
        <div className="noise-overlay" />
      </div>

      {/* Floating Geometry - Visual Interest */}
      <div className="floating-geometry" aria-hidden="true">
        <div className="geo-shape geo-1" />
        <div className="geo-shape geo-2" />
        <div className="geo-shape geo-3" />
        <div className="geo-shape geo-4" />
        <div className="geo-shape geo-5" />
      </div>

      {/* Main Layout */}
      <div className="hero-layout">
        {/* LEFT COLUMN - Content */}
        <div className="hero-content">
          {/* Eyebrow / Tagline */}
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>AI/ML Engineer & Data Scientist</span>
            <span className="eyebrow-sep" aria-hidden="true">•</span>
            <span>Noida, India</span>
            <span className="eyebrow-sep" aria-hidden="true">•</span>
            <span>Open to Opportunities</span>
          </div>

          {/* Name / Title */}
          <h1 id="hero-title" className="hero-name">
            Pankaj Sharma
          </h1>

          {/* Role Badge */}
          <div className="role-badge">
            <span className="role-tag">AI / ML Specialist</span>
            <span className="role-sep" aria-hidden="true">|</span>
            <span className="role-desc">Hybrid Ensemble Forecasting</span>
          </div>

          {/* Value Proposition */}
          <p className="hero-value-prop">
            I build production-grade ML systems that transform complex, multi-source datasets into actionable forecasts — from research prototypes to deployed pipelines.
          </p>

          {/* Key Differentiator */}
          <div className="differentiator">
            <span className="diff-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                <path d="M2 17l10 5 10-5"></path>
                <path d="M2 12l10 5 10-5"></path>
              </svg>
            </span>
            <div className="diff-content">
              <span className="diff-label">Key Differentiator</span>
              <span className="diff-text">Hybrid ensemble forecasting (ARIMA, LSTM, Transformer, XGBoost) with 78% error reduction vs baselines</span>
            </div>
          </div>

          {/* Social Proof / Metrics */}
          <div className="social-proof">
            <div className="proof-item">
              <span className="proof-value">78%</span>
              <span className="proof-label">Error Reduction</span>
            </div>
            <div className="proof-item">
              <span className="proof-value">92.5%</span>
              <span className="proof-label">R² Score</span>
            </div>
            <div className="proof-item">
              <span className="proof-value">4.41%</span>
              <span className="proof-label">MAPE</span>
            </div>
            <div className="proof-item">
              <span className="proof-value">1</span>
              <span className="proof-label">IEEE Paper (2026)</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hero-cta">
            <button 
              className="btn btn-primary"
              onClick={() => handleNavClick('#projects')}
              aria-label="View Projects"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              View Work
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => handleNavClick('#contact')}
              aria-label="Get In Touch"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                <path d="M22 6L12 13L2 6"></path>
              </svg>
              Get In Touch
            </button>
          </div>

          {/* Availability */}
          <div className="availability">
            <span className="avail-dot" aria-hidden="true" />
            <span>Currently available for freelance & full-time opportunities</span>
          </div>
        </div>

        {/* RIGHT COLUMN - Visual */}
        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-header">
              <span className="visual-dot dot-1" />
              <span className="visual-dot dot-2" />
              <span className="visual-dot dot-3" />
            </div>
            <div className="visual-content">
              <div className="code-lines">
                <div className="code-line"><span className="kw">ensemble</span> = <span className="fn">HybridForecaster</span>(</div>
                <div className="code-line indent">  <span className="param">models</span>=[<span className="str">'ARIMA'</span>, <span className="str">'LSTM'</span>, <span className="str">'Transformer'</span>, <span className="str">'XGBoost'</span>],</div>
                <div className="code-line indent">  <span className="param">strategy</span>=<span className="str">'weighted_voting'</span>,</div>
                <div className="code-line indent">  <span className="param">weights</span>=<span className="fn">optimize</span>(<span className="var">validation_data</span>)</div>
                <div className="code-line">)</div>
                <div className="code-line empty" />
                <div className="code-line"><span className="kw">predictions</span> = <span className="fn">ensemble</span>.<span className="fn">forecast</span>(<span className="var">horizon</span>=<span className="num">30</span>)</div>
                <div className="code-line"><span className="kw">mae</span> = <span className="num">5.58</span>  <span className="comment"># 78% reduction</span></div>
                <div className="code-line"><span className="kw">mape</span> = <span className="num">4.41%</span></div>
                <div className="code-line"><span className="kw">r2</span> = <span className="num">0.925</span></div>
              </div>
            </div>
            <div className="visual-footer">
              <span className="status running" aria-hidden="true"></span>
              <span className="status-text">Training complete · MAE 5.58</span>
            </div>
          </div>
          
          {/* Floating metrics around the card */}
          <div className="floating-metrics">
            <div className="float-metric">
              <span className="float-value">5.58</span>
              <span className="float-label">MAE</span>
            </div>
            <div className="float-metric">
              <span className="float-value">4.41%</span>
              <span className="float-label">MAPE</span>
            </div>
            <div className="float-metric">
              <span className="float-value">0.925</span>
              <span className="float-label">R²</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator" aria-hidden="true">
        <div className="mouse-wheel">
          <div className="wheel-dot" />
        </div>
        <span>Explore</span>
      </div>
    </section>
  );
}

export default HeroV2;
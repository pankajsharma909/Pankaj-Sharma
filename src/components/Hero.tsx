'use client';

import { useEffect, useState } from 'react';

interface HeroProps {
  onScrollTo?: (section: string) => void;
}

const kpis = [
  { label: 'MAE', value: '5.58', description: 'Mean Absolute Error' },
  { label: 'MAPE', value: '4.41%', description: 'Mean Absolute Percentage Error' },
  { label: 'Error Reduction', value: '78%', description: 'vs baseline models' },
  { label: 'R² Score', value: '92.56%', description: 'Coefficient of Determination' },
];

export function Hero({ onScrollTo }: HeroProps) {
  const [visible, setVisible] = useState(false);
  const [kpiVisible, setKpiVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    const kpiTimer = setTimeout(() => setKpiVisible(true), 600);
    return () => { clearTimeout(timer); clearTimeout(kpiTimer); };
  }, []);

  const handleScrollTo = (section: string) => {
    if (onScrollTo) onScrollTo(section);
    else {
      const el = document.getElementById(section.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('mr.pankaj707@gmail.com');
    // Toast would be shown via context in real app
    alert('Email copied to clipboard!');
  };

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        zIndex: 10,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '8rem 2rem 4rem',
        maxWidth: 1200,
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
      aria-labelledby="hero-title"
    >
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          maxWidth: 800,
        }}
      >
        {/* Eyebrow / Tagline */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.5rem 1rem',
            background: 'rgba(37, 99, 235, 0.1)',
            border: '1px solid rgba(37, 99, 235, 0.3)',
            borderRadius: 100,
            fontSize: '0.875rem',
            fontWeight: 500,
            color: 'var(--accent-blue-light)',
            marginBottom: '2rem',
            fontFamily: 'var(--font-body)',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--accent-gold)',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
          Data Analyst & ML Engineer • Noida, India
        </div>

        {/* Name / Title */}
        <h1
          id="hero-title"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(3rem, 8vw, 5.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: 'var(--text-pure)',
            marginBottom: '1.5rem',
          }}
        >
          Pankaj Sharma
        </h1>

        {/* Sub-headline */}
        <p
          style={{
            fontSize: 'clamp(1.125rem, 2.5vw, 1.375rem)',
            lineHeight: 1.7,
            color: 'var(--text-soft)',
            maxWidth: 600,
            marginBottom: '2.5rem',
            fontWeight: 400,
          }}
        >
          MCA & BCA from Galgotias University. Building hybrid ensemble forecasting systems
          <span style={{ color: 'var(--accent-gold)' }}> (ARIMA, LSTM, Transformer, XGBoost)</span>
          , statistical analysis pipelines, and interactive Streamlit/Power BI dashboards for actionable insights.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '3.5rem',
          }}
        >
          <button
            onClick={() => handleScrollTo('#projects')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.625rem',
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-dark))',
              color: 'var(--bg-pitch)',
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              fontWeight: 600,
              borderRadius: 10,
              border: 'none',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 12px 32px rgba(234, 179, 8, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Explore Projects
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>

          <button
            onClick={() => {
              const link = document.createElement('a');
              link.href = '/PankajCV.pdf';
              link.download = 'Pankaj_Sharma_CV.pdf';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.625rem',
              padding: '1rem 2rem',
              background: 'transparent',
              color: 'var(--text-pure)',
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              fontWeight: 600,
              borderRadius: 10,
              border: '1px solid var(--border-subtle)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent-blue)';
              e.currentTarget.style.background = 'rgba(37, 99, 235, 0.1)';
              e.currentTarget.style.color = 'var(--accent-blue-light)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--text-pure)';
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download Resume
          </button>

          <button
            onClick={handleCopyEmail}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.625rem',
              padding: '1rem 1.5rem',
              background: 'transparent',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              fontWeight: 500,
              borderRadius: 10,
              border: '1px solid var(--border-subtle)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent-gold)';
              e.currentTarget.style.color = 'var(--accent-gold)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              e.currentTarget.style.color = 'var(--text-muted)';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2"></rect>
              <path d="M22 6L12 13L2 6"></path>
            </svg>
            Copy Email
          </button>
        </div>

        {/* KPI Highlights */}
        <div
          style={{
            opacity: kpiVisible ? 1 : 0,
            transform: kpiVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '1.5rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--border-subtle)',
            }}
            role="list"
            aria-label="Key Performance Indicators"
          >
            {kpis.map((kpi) => (
              <div
                key={kpi.label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.375rem',
                  padding: '1.25rem',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 12,
                  transition: 'border-color 0.2s ease, background 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(234, 179, 8, 0.5)';
                  e.currentTarget.style.background = 'rgba(234, 179, 8, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                }}
                role="listitem"
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                    fontWeight: 600,
                    color: 'var(--accent-gold)',
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {kpi.value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--text-pure)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  {kpi.label}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.4,
                  }}
                >
                  {kpi.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--text-muted)',
          fontSize: '0.75rem',
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          animation: 'bounce 2s ease-in-out infinite',
        }}
        aria-hidden="true"
      >
        Scroll
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
    </section>
  );
}

export default Hero;
'use client';

import { useEffect, useRef, useState } from 'react';

interface Metric {
  label: string;
  value: string;
  target: number;
  suffix: string;
  prefix?: string;
  color: string;
}

const metrics: Metric[] = [
  { label: 'MAE', value: '5.58', target: 5.58, suffix: '', prefix: '', color: 'var(--accent-gold)' },
  { label: 'MAPE', value: '4.41%', target: 4.41, suffix: '%', prefix: '', color: 'var(--accent-gold)' },
  { label: 'Error Reduction', value: '78%', target: 78, suffix: '%', prefix: '', color: 'var(--accent-gold)' },
  { label: 'R² Score', value: '92.56%', target: 92.56, suffix: '%', prefix: '', color: 'var(--accent-gold)' },
];

// Sparkline data: baseline vs ensemble
const sparklineData = {
  baseline: [95, 88, 82, 78, 75, 72, 70, 68, 65, 63, 62, 60, 58, 57, 56, 55, 54, 53, 52.5, 52],
  ensemble: [95, 72, 55, 42, 32, 25, 20, 16, 13, 11, 9.5, 8.5, 7.8, 7.2, 6.8, 6.4, 6.1, 5.9, 5.7, 5.58],
};

export function Footer() {
  const [visible, setVisible] = useState(false);
  const [countersAnimated, setCountersAnimated] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: '' });
  const footerRef = useRef<HTMLElement>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion.current = mediaQuery.matches;
  }, []);

  useEffect(() => {
    if (reducedMotion.current) {
      setVisible(true);
      setCountersAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            setTimeout(() => setCountersAnimated(true), 300);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard!`);
    } catch {
      showToast('Failed to copy');
    }
  };

  const handleDownloadCV = async () => {
    try {
      const response = await fetch('/PankajCV.pdf');
      if (!response.ok) throw new Error('CV not found');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Pankaj_Sharma_CV.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      showToast('CV downloaded successfully!');
    } catch {
      window.open('/PankajCV.pdf', '_blank');
      showToast('CV opened in new tab. Use browser to save/print.');
    }
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      style={{
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 3vw, 2rem) clamp(2rem, 4vw, 3rem)',
        borderTop: '1px solid var(--border-subtle)',
        background: 'rgba(13, 17, 26, 0.5)',
        backdropFilter: 'blur(20px)',
      }}
      aria-labelledby="footer-title"
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
        {/* Live Metrics Section */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            marginBottom: '4rem',
          }}
        >
          <h2
            id="footer-title"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
              fontWeight: 800,
              color: 'var(--text-pure)',
              textAlign: 'center',
              marginBottom: '0.5rem',
            }}
          >
            Key Metrics
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1rem' }}>
            IECRA Framework performance indicators — live animated counters
          </p>

          {/* Animated Counters */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem',
              marginBottom: '3rem',
            }}
            role="list"
            aria-label="Performance metrics"
          >
            {metrics.map((metric, index) => (
              <AnimatedCounter
                key={metric.label}
                metric={metric}
                delay={index * 150}
                animated={countersAnimated}
                reducedMotion={reducedMotion.current}
              />
            ))}
          </div>

          {/* Sparkline Chart */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${metrics.length * 150 + 300}ms, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${metrics.length * 150 + 300}ms`,
              maxWidth: 700,
              margin: '0 auto',
            }}
          >
            <SparklineChart
              data={sparklineData}
              animated={countersAnimated}
              reducedMotion={reducedMotion.current}
            />
          </div>
        </div>

        {/* Contact & Actions */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2rem',
            paddingTop: '2rem',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          {/* Location & Contact */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-soft)', fontSize: '0.9375rem' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Noida, Uttar Pradesh, India</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                onClick={() => copyToClipboard('mr.pankaj707@gmail.com', 'Email')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 8,
                  color: 'var(--text-soft)',
                  fontSize: '0.875rem',
                  fontFamily: 'var(--font-body)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(234, 179, 8, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(234, 179, 8, 0.3)';
                  e.currentTarget.style.color = 'var(--accent-gold)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.color = 'var(--text-soft)';
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                  <path d="M22 6L12 13L2 6"></path>
                </svg>
                mr.pankaj707@gmail.com
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                onClick={() => copyToClipboard('+918948239023', 'Phone')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 8,
                  color: 'var(--text-soft)',
                  fontSize: '0.875rem',
                  fontFamily: 'var(--font-body)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(37, 99, 235, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(37, 99, 235, 0.3)';
                  e.currentTarget.style.color = 'var(--accent-blue-light)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.color = 'var(--text-soft)';
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                +91 89482 39023
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
            <button
              onClick={handleDownloadCV}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.625rem',
                padding: '0.875rem 1.75rem',
                background: 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-dark))',
                color: 'var(--bg-pitch)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9375rem',
                fontWeight: 600,
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(234, 179, 8, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Download CV
            </button>

            <a
              href="https://github.com/pankaj-sharma"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.625rem',
                padding: '0.875rem 1.5rem',
                background: 'transparent',
                color: 'var(--text-soft)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9375rem',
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
                e.currentTarget.style.color = 'var(--text-soft)';
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/pankaj-sharma"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.625rem',
                padding: '0.875rem 1.5rem',
                background: 'transparent',
                color: 'var(--text-soft)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9375rem',
                fontWeight: 600,
                borderRadius: 10,
                border: '1px solid var(--border-subtle)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#0077B5';
                e.currentTarget.style.background = 'rgba(0, 119, 181, 0.1)';
                e.currentTarget.style.color = '#0077B5';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--text-soft)';
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
          </div>

          {/* Copyright */}
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', textAlign: 'center', marginTop: '1rem' }}>
            © {new Date().getFullYear()} Pankaj Sharma.
          </p>
        </div>
      </div>

      {/* Toast */}
      {toast.show && (
        <div
          className="toast show success"
          role="alert"
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--bg-midnight)',
            border: '1px solid var(--accent-gold)',
            padding: '1rem 1.5rem',
            borderRadius: 8,
            fontSize: '0.875rem',
            color: 'var(--text-soft)',
            zIndex: 10000,
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          {toast.message}
        </div>
      )}
    </footer>
  );
}

interface AnimatedCounterProps {
  metric: Metric;
  delay: number;
  animated: boolean;
  reducedMotion: boolean;
}

function AnimatedCounter({ metric, delay, animated, reducedMotion }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    if (!animated || reducedMotion) {
      setDisplayValue(metric.target);
      setShowLabel(true);
      return;
    }

    const timer = setTimeout(() => {
      setShowLabel(true);
      const frames = 60;
      let frame = 0;

      const animate = () => {
        if (frame <= frames) {
          const progress = frame / frames;
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(metric.target * eased);
          frame++;
          requestAnimationFrame(animate);
        } else {
          setDisplayValue(metric.target);
        }
      };

      animate();
    }, delay);

    return () => clearTimeout(timer);
  }, [animated, delay, metric.target, reducedMotion]);

  const formatValue = (val: number) => {
    if (metric.label === 'MAE') {
      return val.toFixed(2);
    }
    if (metric.label === 'MAPE' || metric.label === 'R² Score') {
      return val.toFixed(2);
    }
    if (metric.label === 'Error Reduction') {
      return Math.round(val).toString();
    }
    return val.toFixed(2);
  };

  return (
    <div
      style={{
        padding: '2rem 1.5rem',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 16,
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
      role="listitem"
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: `linear-gradient(90deg, ${metric.color}, var(--accent-blue))`,
        }}
      />
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
          fontWeight: 700,
          color: metric.color,
          lineHeight: 1,
          marginBottom: '0.5rem',
          transition: 'opacity 0.3s ease',
        }}
      >
        {metric.prefix}{formatValue(displayValue)}{metric.suffix}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '0.875rem',
          fontWeight: 600,
          color: 'var(--text-pure)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          opacity: showLabel ? 1 : 0,
          transform: showLabel ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity 0.4s ease 0.2s, transform 0.4s ease 0.2s',
        }}
      >
        {metric.label}
      </div>
    </div>
  );
}

interface SparklineChartProps {
  data: { baseline: number[]; ensemble: number[] };
  animated: boolean;
  reducedMotion: boolean;
}

function SparklineChart({ data, animated, reducedMotion }: SparklineChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animated || reducedMotion || !containerRef.current) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const container = containerRef.current;
    const width = Math.min(700, container.offsetWidth);
    const height = 180;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    container.innerHTML = '';
    container.appendChild(canvas);

    const padding = { top: 20, right: 80, bottom: 40, left: 60 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const allValues = [...data.baseline, ...data.ensemble];
    const minVal = Math.min(...allValues) * 0.95;
    const maxVal = Math.max(...allValues) * 1.05;

    const xScale = (i: number) => padding.left + (i / (data.baseline.length - 1)) * chartWidth;
    const yScale = (val: number) => padding.top + chartHeight - ((val - minVal) / (maxVal - minVal)) * chartHeight;

    const drawFrame = (progress: number) => {
      ctx.clearRect(0, 0, width, height);

      // Grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const y = padding.top + (i / 4) * chartHeight;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();
      }
      for (let i = 0; i <= 5; i++) {
        const x = padding.left + (i / 5) * chartWidth;
        ctx.beginPath();
        ctx.moveTo(x, padding.top);
        ctx.lineTo(x, height - padding.bottom);
        ctx.stroke();
      }

      // Y-axis labels
      ctx.fillStyle = 'var(--text-muted)';
      ctx.font = '11px var(--font-mono)';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      for (let i = 0; i <= 4; i++) {
        const val = minVal + (maxVal - minVal) * (1 - i / 4);
        const y = padding.top + (i / 4) * chartHeight;
        ctx.fillText(val.toFixed(0), padding.left - 10, y);
      }

      // X-axis labels
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      for (let i = 0; i <= 5; i++) {
        const x = padding.left + (i / 5) * chartWidth;
        ctx.fillText(`${Math.round(i * 25)}%`, x, height - padding.bottom + 8);
      }

      // Axis labels
      ctx.save();
      ctx.translate(20, height / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = 'var(--text-muted)';
      ctx.font = '12px var(--font-body)';
      ctx.textAlign = 'center';
      ctx.fillText('Error (MAE)', 0, 0);
      ctx.restore();

      ctx.fillStyle = 'var(--text-muted)';
      ctx.font = '12px var(--font-body)';
      ctx.textAlign = 'center';
      ctx.fillText('Training Progress', width / 2, height - 8);

      const pointsToDraw = Math.floor(data.baseline.length * progress);

      // Baseline line
      if (pointsToDraw > 1) {
        ctx.beginPath();
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([8, 4]);
        for (let i = 0; i < pointsToDraw; i++) {
          const x = xScale(i);
          const y = yScale(data.baseline[i]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Ensemble line
      if (pointsToDraw > 1) {
        ctx.beginPath();
        ctx.strokeStyle = '#EAB308';
        ctx.lineWidth = 3;
        for (let i = 0; i < pointsToDraw; i++) {
          const x = xScale(i);
          const y = yScale(data.ensemble[i]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Endpoint markers
      if (pointsToDraw > 0) {
        const lastIdx = pointsToDraw - 1;
        const x = xScale(lastIdx);

        // Baseline endpoint
        ctx.beginPath();
        ctx.fillStyle = '#EF4444';
        ctx.arc(x, yScale(data.baseline[lastIdx]), 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'var(--bg-pitch)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Ensemble endpoint
        ctx.beginPath();
        ctx.fillStyle = '#EAB308';
        ctx.arc(x, yScale(data.ensemble[lastIdx]), 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'var(--bg-pitch)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Value labels at end
        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 12px var(--font-mono)';
        ctx.textAlign = 'left';
        ctx.fillText(`Baseline: ${data.baseline[lastIdx].toFixed(2)}`, x + 10, yScale(data.baseline[lastIdx]) + 4);

        ctx.fillStyle = '#EAB308';
        ctx.fillText(`Ensemble: ${data.ensemble[lastIdx].toFixed(2)}`, x + 10, yScale(data.ensemble[lastIdx]) + 4);
      }

      // Legend
      const legendY = padding.top + 15;
      ctx.font = '12px var(--font-body)';
      ctx.textAlign = 'left';

      // Baseline legend
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 4]);
      ctx.beginPath();
      ctx.moveTo(width - padding.right + 10, legendY);
      ctx.lineTo(width - padding.right + 50, legendY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#EF4444';
      ctx.fillText('ARIMA Baseline', width - padding.right + 55, legendY + 4);

      // Ensemble legend
      ctx.strokeStyle = '#EAB308';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(width - padding.right + 10, legendY + 22);
      ctx.lineTo(width - padding.right + 50, legendY + 22);
      ctx.stroke();
      ctx.fillStyle = '#EAB308';
      ctx.fillText('IECRA Ensemble', width - padding.right + 55, legendY + 26);
    };

    if (reducedMotion) {
      drawFrame(1);
    } else {
      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        drawFrame(eased);
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [animated, data, reducedMotion]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: 200,
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 16,
        padding: '1rem',
        position: 'relative',
      }}
      role="img"
      aria-label="Training progress chart showing ARIMA baseline vs IECRA ensemble error reduction over training iterations"
    >
      <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '1rem', fontSize: '0.75rem' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: '#EF4444' }}>
          <span style={{ width: 16, height: 2, background: '#EF4444', display: 'inline-block', borderRadius: 1 }} />
          ARIMA Baseline
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: '#EAB308' }}>
          <span style={{ width: 16, height: 2, background: '#EAB308', display: 'inline-block', borderRadius: 1 }} />
          IECRA Ensemble
        </span>
      </div>
    </div>
  );
}

export default Footer;
'use client';

import { useEffect, useRef, useState } from 'react';

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

interface AchievementItem {
  title: string;
  description: string;
  year: string;
  type: 'paper' | 'award' | 'certification';
  link?: string;
}

const experience: ExperienceItem[] = [
  {
    role: 'Data Analyst Intern',
    company: 'Technoconnect IT Solutions Pvt Ltd',
    period: '2024',
    location: 'Remote / Noida, India',
    description: 'Analyzed operational datasets to extract actionable insights, built KPIs for BI reporting, and delivered stakeholder-ready visualizations and summary reports.',
    highlights: [
      'Performed data cleaning, validation, and transformation on large operational datasets using Python (Pandas, NumPy) and SQL',
      'Designed and maintained KPI dashboards for business intelligence reporting',
      'Created stakeholder visualizations and executive summary reports using Matplotlib, Plotly, and Power BI',
      'Collaborated with cross-functional teams to define data requirements and validate analytical outputs',
      'Automated repetitive data processing workflows, reducing manual effort by ~40%',
    ],
    technologies: ['Python', 'SQL', 'Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'Power BI', 'Jupyter Notebook', 'Excel (Advanced)'],
  },
];

const achievements: AchievementItem[] = [
  {
    title: 'IECRA: Hybrid Ensemble Framework for Energy Forecasting',
    description: 'Co-authored IEEE-format research paper presenting the IECRA hybrid ensemble framework combining ARIMA, LSTM, Transformer, and XGBoost for multi-target energy demand, renewable generation, and CO2 emissions forecasting.',
    year: '2026',
    type: 'paper',
  },
];

export function Experience() {
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion.current = mediaQuery.matches;
  }, []);

  useEffect(() => {
    if (reducedMotion.current) {
      const allIds = [
        'experience-header',
        ...experience.map((_, i) => `exp-${i}`),
        'achievements-header',
        ...achievements.map((_, i) => `ach-${i}`),
      ];
      setVisibleItems(new Set(allIds));
      return;
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    const elements = document.querySelectorAll('[data-observe]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  const isVisible = (id: string) => visibleItems.has(id) || reducedMotion.current;

  return (
    <section
      id="experience"
      style={{
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 3vw, 2rem)',
        maxWidth: 1200,
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
      aria-labelledby="experience-title"
    >
      <div
        id="experience-header"
        data-observe
        style={{
          maxWidth: 800,
          marginBottom: '4rem',
          opacity: isVisible('experience-header') ? 1 : 0,
          transform: isVisible('experience-header') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <h2
          id="experience-title"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'var(--text-pure)',
            marginBottom: '1rem',
          }}
        >
          Experience & Achievements
        </h2>
        <p
          style={{
            fontSize: '1.125rem',
            lineHeight: 1.7,
            color: 'var(--text-soft)',
            fontWeight: 400,
          }}
        >
          Professional experience and research contributions in data analytics and machine learning.
        </p>
      </div>

      {/* Experience Timeline */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2.5rem',
          marginBottom: '5rem',
        }}
        role="list"
        aria-label="Professional experience"
      >
        {experience.map((item, index) => (
          <article
            key={index}
            id={`exp-${index}`}
            data-observe
            style={{
              opacity: isVisible(`exp-${index}`) ? 1 : 0,
              transform: isVisible(`exp-${index}`) ? 'translateY(0)' : 'translateY(40px)',
              transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s`,
              position: 'relative',
              paddingLeft: '3rem',
              borderLeft: '2px solid var(--border-subtle)',
            }}
            role="listitem"
          >
            {/* Timeline Dot */}
            <div
              style={{
                position: 'absolute',
                left: '-9px',
                top: '0.5rem',
                width: 16,
                height: 16,
                borderRadius: '50%',
                background: 'var(--accent-gold)',
                border: '3px solid var(--bg-pitch)',
                boxShadow: '0 0 0 2px var(--accent-gold)',
              }}
            />

            {/* Header */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--accent-gold)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    background: 'rgba(234, 179, 8, 0.1)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: 100,
                    border: '1px solid rgba(234, 179, 8, 0.3)',
                  }}
                >
                  {item.period}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {item.location}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--text-pure)',
                    lineHeight: 1.2,
                  }}
                >
                  {item.role}
                </h3>
                <span
                  style={{
                    fontSize: '1.125rem',
                    color: 'var(--text-soft)',
                    fontWeight: 500,
                  }}
                >
                  {item.company}
                </span>
              </div>
            </div>

            {/* Description */}
            <p
              style={{
                fontSize: '1rem',
                lineHeight: 1.7,
                color: 'var(--text-soft)',
                marginBottom: '1.5rem',
              }}
            >
              {item.description}
            </p>

            {/* Highlights */}
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', marginBottom: '1.5rem' }}>
              {item.highlights.map((highlight, hIndex) => (
                <li
                  key={hIndex}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    fontSize: '0.9375rem',
                    lineHeight: 1.6,
                    color: 'var(--text-soft)',
                    padding: '0.75rem 1rem',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 8,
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
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue-light)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '0.125rem' }}>
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  {highlight}
                </li>
              ))}
            </ul>

            {/* Technologies */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
              aria-label="Technologies used"
            >
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    color: 'var(--text-soft)',
                    background: 'rgba(37, 99, 235, 0.1)',
                    border: '1px solid rgba(37, 99, 235, 0.3)',
                    padding: '0.25rem 0.625rem',
                    borderRadius: 6,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Achievements */}
      <div
        id="achievements-header"
        data-observe
        style={{
          opacity: isVisible('achievements-header') ? 1 : 0,
          transform: isVisible('achievements-header') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          marginBottom: '2rem',
          paddingTop: '2rem',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.75rem',
            fontWeight: 700,
            color: 'var(--text-pure)',
            marginBottom: '0.5rem',
          }}
        >
          Research & Achievements
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
          Peer-reviewed publications and notable accomplishments
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}
        role="list"
        aria-label="Achievements"
      >
        {achievements.map((achievement, index) => (
          <article
            key={index}
            id={`ach-${index}`}
            data-observe
            style={{
              opacity: isVisible(`ach-${index}`) ? 1 : 0,
              transform: isVisible(`ach-${index}`) ? 'translateY(0)' : 'translateY(40px)',
              transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease`,
              padding: '2rem',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 16,
              position: 'relative',
              overflow: 'hidden',
            }}
            role="listitem"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent-blue)';
              e.currentTarget.style.boxShadow = 'var(--shadow-glow-blue)';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                background: 'linear-gradient(90deg, var(--accent-gold), var(--accent-blue))',
              }}
            />

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.2), rgba(37, 99, 235, 0.2))',
                  border: '1px solid rgba(234, 179, 8, 0.3)',
                  borderRadius: 12,
                }}
              >
                {achievement.type === 'paper' && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: 'var(--accent-gold)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      background: 'rgba(234, 179, 8, 0.1)',
                      padding: '0.2rem 0.625rem',
                      borderRadius: 100,
                      border: '1px solid rgba(234, 179, 8, 0.3)',
                    }}
                  >
                    {achievement.type.charAt(0).toUpperCase() + achievement.type.slice(1)}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'var(--text-muted)',
                    }}
                  >
                    {achievement.year}
                  </span>
                </div>

                <h4
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: 'var(--text-pure)',
                    lineHeight: 1.3,
                    marginBottom: '0.75rem',
                  }}
                >
                  {achievement.title}
                </h4>

                <p
                  style={{
                    fontSize: '0.9375rem',
                    lineHeight: 1.7,
                    color: 'var(--text-soft)',
                  }}
                >
                  {achievement.description}
                </p>

                {achievement.link && (
                  <a
                    href={achievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.375rem',
                      marginTop: '1rem',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: 'var(--accent-blue-light)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    View Paper
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
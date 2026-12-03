'use client';

import { useEffect, useRef, useState } from 'react';

interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  highlights: string[];
  cgpa?: string;
}

interface AdditionalInfo {
  languages: { language: string; proficiency: string }[];
  interests: string[];
  location: string;
}

const education: EducationItem[] = [
  {
    degree: 'MCA',
    field: 'Master of Computer Applications',
    institution: 'Galgotias University',
    location: 'Greater Noida, Uttar Pradesh, India',
    period: '2024 – 2026',
    highlights: [
      'Capstone Project: IECRA Framework — Hybrid ensemble (ARIMA, LSTM, Transformer, XGBoost) for energy demand, renewable generation & CO2 emissions forecasting',
      'Achieved MAE 5.58, MAPE 4.41%, 78% error reduction vs. ARIMA baseline',
      'Built 6-module Streamlit dashboard with demand-supply gap analysis, model comparison, renewable tracking, sustainability metrics',
      'Co-authored IEEE-format research paper (2026) on hybrid forecasting framework',
      'Core coursework: Machine Learning, Deep Learning, Data Mining, Statistical Analysis, Cloud Computing, Software Engineering',
    ],
    cgpa: '8.10/10',
  },
  {
    degree: 'BCA',
    field: 'Bachelor of Computer Applications',
    institution: 'BBD University',
    location: 'Lucknow, Uttar Pradesh, India',
    period: '2021 – 2024',
    highlights: [
      'Final Year Project: Crop Yield Prediction System using CatBoost regression (92.56% R²)',
      'Strong foundation in Programming, Data Structures, Algorithms, Database Management Systems, Computer Networks',
      'Coursework: Java, Python, SQL, Web Technologies, Operating Systems, Software Engineering, Mathematics for Computing',
      'Active participant in coding competitions and hackathons',
      'Developed multiple academic projects in data analysis and machine learning',
    ],
    cgpa: '8.2/10',
  },
];

const additionalInfo: AdditionalInfo = {
  languages: [
    { language: 'English', proficiency: 'Fluent' },
    { language: 'Hindi', proficiency: 'Native' },
  ],
  interests: [
    'Data Analytics',
    'Machine Learning',
    'Energy Systems Analytics',
    'Financial Modeling',
  ],
  location: 'Noida, Uttar Pradesh, India',
};

export function Education() {
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion.current = mediaQuery.matches;
  }, []);

  useEffect(() => {
    if (reducedMotion.current) {
      const allIds = ['education-header', ...education.map((_, i) => `edu-${i}`), 'additional-header', 'languages', 'interests', 'location'];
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
      id="education"
      style={{
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 3vw, 2rem)',
        maxWidth: 1200,
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
      aria-labelledby="education-title"
    >
      <div
        id="education-header"
        data-observe
        style={{
          maxWidth: 800,
          marginBottom: '4rem',
          opacity: isVisible('education-header') ? 1 : 0,
          transform: isVisible('education-header') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <h2
          id="education-title"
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
          Education & Additional Info
        </h2>
        <p
          style={{
            fontSize: '1.125rem',
            lineHeight: 1.7,
            color: 'var(--text-soft)',
            fontWeight: 400,
          }}
        >
          Academic background and supplementary information — degrees, languages, and areas of interest.
        </p>
      </div>

      {/* Education Timeline */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2.5rem',
          marginBottom: '5rem',
        }}
        role="list"
        aria-label="Education history"
      >
        {education.map((item, index) => (
          <article
            key={index}
            id={`edu-${index}`}
            data-observe
            style={{
              opacity: isVisible(`edu-${index}`) ? 1 : 0,
              transform: isVisible(`edu-${index}`) ? 'translateY(0)' : 'translateY(40px)',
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
                background: index === 0 ? 'var(--accent-gold)' : 'var(--accent-blue)',
                border: '3px solid var(--bg-pitch)',
                boxShadow: index === 0 ? '0 0 0 2px var(--accent-gold)' : '0 0 0 2px var(--accent-blue)',
              }}
            />

            {/* Degree Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '1rem',
                padding: '0.5rem 1rem',
                background: index === 0 ? 'rgba(234, 179, 8, 0.1)' : 'rgba(37, 99, 235, 0.1)',
                border: index === 0 ? '1px solid rgba(234, 179, 8, 0.3)' : '1px solid rgba(37, 99, 235, 0.3)',
                borderRadius: 100,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: index === 0 ? 'var(--accent-gold)' : 'var(--accent-blue-light)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              {item.degree}
            </div>

            {/* Header */}
            <div style={{ marginBottom: '1rem' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'var(--text-pure)',
                  lineHeight: 1.2,
                  marginBottom: '0.375rem',
                }}
              >
                {item.field}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '1rem', color: 'var(--text-soft)', fontWeight: 500 }}>
                  {item.institution}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.875rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {item.period}
                </span>
              </div>
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                {item.location}
              </p>
            </div>

            {/* CGPA */}
            {item.cgpa && (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '1.5rem',
                  padding: '0.5rem 1rem',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 8,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--accent-gold)' }}>
                  CGPA: {item.cgpa}
                </span>
              </div>
            )}

            {/* Highlights */}
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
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
                    e.currentTarget.style.borderColor = index === 0 ? 'rgba(234, 179, 8, 0.5)' : 'rgba(37, 99, 235, 0.5)';
                    e.currentTarget.style.background = index === 0 ? 'rgba(234, 179, 8, 0.05)' : 'rgba(37, 99, 235, 0.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={index === 0 ? 'var(--accent-gold)' : 'var(--accent-blue-light)'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '0.125rem' }}>
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  {highlight}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Additional Information */}
      <div
        id="additional-header"
        data-observe
        style={{
          opacity: isVisible('additional-header') ? 1 : 0,
          transform: isVisible('additional-header') ? 'translateY(0)' : 'translateY(30px)',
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
          Additional Information
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
          Languages, interests, and current location
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {/* Languages */}
        <div
          id="languages"
          data-observe
          style={{
            opacity: isVisible('languages') ? 1 : 0,
            transform: isVisible('languages') ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
            padding: '2rem',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 16,
          }}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div
              style={{
                width: 44,
                height: 44,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(234, 179, 8, 0.1)',
                border: '1px solid rgba(234, 179, 8, 0.3)',
                borderRadius: 10,
                color: 'var(--accent-gold)',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-pure)' }}>
              Languages
            </h4>
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {additionalInfo.languages.map((lang, index) => (
              <li key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-pure)' }}>
                  {lang.language}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'var(--accent-gold)',
                    background: 'rgba(234, 179, 8, 0.1)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: 100,
                    border: '1px solid rgba(234, 179, 8, 0.3)',
                  }}
                >
                  {lang.proficiency}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas of Interest */}
        <div
          id="interests"
          data-observe
          style={{
            opacity: isVisible('interests') ? 1 : 0,
            transform: isVisible('interests') ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
            padding: '2rem',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 16,
          }}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div
              style={{
                width: 44,
                height: 44,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(37, 99, 235, 0.1)',
                border: '1px solid rgba(37, 99, 235, 0.3)',
                borderRadius: 10,
                color: 'var(--accent-blue-light)',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-pure)' }}>
              Areas of Interest
            </h4>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {additionalInfo.interests.map((interest, index) => (
              <span
                key={index}
                style={{
                  fontSize: '0.9375rem',
                  fontWeight: 500,
                  color: 'var(--text-soft)',
                  background: 'rgba(37, 99, 235, 0.1)',
                  border: '1px solid rgba(37, 99, 235, 0.3)',
                  padding: '0.5rem 1rem',
                  borderRadius: 8,
                  fontFamily: 'var(--font-body)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(37, 99, 235, 0.2)';
                  e.currentTarget.style.borderColor = 'var(--accent-blue)';
                  e.currentTarget.style.color = 'var(--text-pure)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(37, 99, 235, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(37, 99, 235, 0.3)';
                  e.currentTarget.style.color = 'var(--text-soft)';
                }}
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Location */}
        <div
          id="location"
          data-observe
          style={{
            opacity: isVisible('location') ? 1 : 0,
            transform: isVisible('location') ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
            padding: '2rem',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 16,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            textAlign: 'center',
          }}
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
              width: 44,
              height: 44,
              margin: '0 auto 1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(234, 179, 8, 0.1)',
              border: '1px solid rgba(234, 179, 8, 0.3)',
              borderRadius: 10,
              color: 'var(--accent-gold)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
          <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-pure)', marginBottom: '0.5rem' }}>
            Current Location
          </h4>
          <p style={{ fontSize: '1rem', color: 'var(--text-soft)', lineHeight: 1.6 }}>
            {additionalInfo.location}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Education;
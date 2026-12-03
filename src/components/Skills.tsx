'use client';

import { useState, useEffect, useRef } from 'react';

interface SkillCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
  skills: { name: string; proficiency?: number }[];
}

const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4 7 4 4 20 4 20 7"></polyline>
        <line x1="9" y1="20" x2="15" y2="20"></line>
        <line x1="12" y1="4" x2="12" y2="20"></line>
      </svg>
    ),
    skills: [
      { name: 'Python', proficiency: 95 },
      { name: 'Java', proficiency: 85 },
      { name: 'SQL', proficiency: 90 },
      { name: 'JavaScript (Basic)', proficiency: 65 },
    ],
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
        <path d="M2 17l10 5 10-5"></path>
        <path d="M2 12l10 5 10-5"></path>
      </svg>
    ),
    skills: [
      { name: 'Scikit-learn', proficiency: 90 },
      { name: 'XGBoost', proficiency: 85 },
      { name: 'ARIMA', proficiency: 80 },
      { name: 'Statsmodels', proficiency: 80 },
      { name: 'Regression', proficiency: 90 },
      { name: 'Classification', proficiency: 85 },
    ],
  },
  {
    id: 'dl',
    label: 'Deep Learning',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path>
      </svg>
    ),
    skills: [
      { name: 'TensorFlow', proficiency: 85 },
      { name: 'Keras', proficiency: 85 },
      { name: 'LSTM Networks', proficiency: 85 },
      { name: 'Transformer Models', proficiency: 80 },
    ],
  },
  {
    id: 'data-viz',
    label: 'Data Analysis & Visualization',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"></line>
        <line x1="12" y1="20" x2="12" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="14"></line>
      </svg>
    ),
    skills: [
      { name: 'Pandas', proficiency: 95 },
      { name: 'NumPy', proficiency: 90 },
      { name: 'Excel (Advanced)', proficiency: 85 },
      { name: 'Power BI', proficiency: 80 },
      { name: 'Matplotlib', proficiency: 85 },
      { name: 'Plotly', proficiency: 80 },
      { name: 'Streamlit', proficiency: 85 },
    ],
  },
  {
    id: 'databases-tools',
    label: 'Databases & Tools',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
      </svg>
    ),
    skills: [
      { name: 'MySQL', proficiency: 85 },
      { name: 'MongoDB', proficiency: 75 },
      { name: 'Jupyter Notebook', proficiency: 95 },
      { name: 'VS Code', proficiency: 95 },
      { name: 'Git', proficiency: 90 },
      { name: 'GitHub', proficiency: 90 },
      { name: 'API Integration', proficiency: 80 },
    ],
  },
];

const allCategories = ['all', ...skillCategories.map(c => c.id)];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion.current = mediaQuery.matches;
  }, []);

  useEffect(() => {
    if (reducedMotion.current) {
      const allIds = ['skills-header', ...skillCategories.map(c => `skill-${c.id}`)];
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

  const filteredCategories = activeCategory === 'all'
    ? skillCategories
    : skillCategories.filter(c => c.id === activeCategory);

  return (
    <section
      id="skills"
      style={{
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 3vw, 2rem)',
        maxWidth: 1200,
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
      aria-labelledby="skills-title"
    >
      <div
        id="skills-header"
        data-observe
        style={{
          maxWidth: 800,
          marginBottom: '3rem',
          opacity: isVisible('skills-header') ? 1 : 0,
          transform: isVisible('skills-header') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <h2
          id="skills-title"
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
          Technical Skills
        </h2>
        <p
          style={{
            fontSize: '1.125rem',
            lineHeight: 1.7,
            color: 'var(--text-soft)',
            fontWeight: 400,
            marginBottom: '2rem',
          }}
        >
          Proficient across the full data science stack — from statistical modeling to deep learning and production deployment.
        </p>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            justifyContent: 'center',
          }}
          role="tablist"
          aria-label="Skill categories"
        >
          {allCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              aria-controls={`panel-${cat}`}
              id={`tab-${cat}`}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.625rem 1.25rem',
                fontSize: '0.875rem',
                fontWeight: 500,
                fontFamily: 'var(--font-body)',
                borderRadius: 100,
                border: '1px solid var(--border-subtle)',
                background: activeCategory === cat ? 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-dark))' : 'transparent',
                color: activeCategory === cat ? 'var(--bg-pitch)' : 'var(--text-soft)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                if (activeCategory !== cat) {
                  e.currentTarget.style.borderColor = 'var(--accent-blue)';
                  e.currentTarget.style.color = 'var(--accent-blue-light)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeCategory !== cat) {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.color = 'var(--text-soft)';
                }
              }}
            >
              {cat === 'all' ? 'All Skills' : cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
        }}
        role="tabpanel"
        id="panel-all"
        aria-labelledby="skills-title"
      >
        {filteredCategories.map((category, catIndex) => (
          <div
            key={category.id}
            id={`skill-${category.id}`}
            data-observe
            style={{
              opacity: isVisible(`skill-${category.id}`) ? 1 : 0,
              transform: isVisible(`skill-${category.id}`) ? 'translateY(0)' : 'translateY(30px)',
              transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${catIndex * 0.08}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${catIndex * 0.08}s, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease`,
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 16,
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
            role="tabpanel"
            aria-labelledby={`tab-${category.id}`}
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
            {/* Category Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.2), rgba(37, 99, 235, 0.2))',
                  border: '1px solid rgba(234, 179, 8, 0.3)',
                  borderRadius: 10,
                  color: 'var(--accent-gold)',
                }}
              >
                {category.icon}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--text-pure)',
                }}
              >
                {category.label}
              </h3>
            </div>

            {/* Skills List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {category.skills.map((skill, sIndex) => (
                <div
                  key={skill.name}
                  style={{
                    opacity: isVisible(`skill-${category.id}`) ? 1 : 0,
                    transform: isVisible(`skill-${category.id}`) ? 'translateX(0)' : 'translateX(-20px)',
                    transition: `opacity 0.4s ease ${catIndex * 0.08 + sIndex * 0.04}s, transform 0.4s ease ${catIndex * 0.08 + sIndex * 0.04}s`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.9375rem', fontWeight: 500, color: 'var(--text-pure)' }}>
                      {skill.name}
                    </span>
                    {skill.proficiency && (
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--accent-gold)' }}>
                        {skill.proficiency}%
                      </span>
                    )}
                  </div>
                  {skill.proficiency && (
                    <div
                      style={{
                        height: 6,
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: 3,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${skill.proficiency}%`,
                          background: 'linear-gradient(90deg, var(--accent-gold), var(--accent-gold-dark))',
                          borderRadius: 3,
                          transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div
        style={{
          marginTop: '4rem',
          padding: '2.5rem',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 16,
        }}
      >
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-pure)', marginBottom: '1.5rem', textAlign: 'center' }}>
          At a Glance
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1.5rem',
            textAlign: 'center',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3rem', fontWeight: 700, color: 'var(--accent-gold)', lineHeight: 1 }}>
              {skillCategories.reduce((sum, c) => sum + c.skills.length, 0)}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Technologies & Tools</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3rem', fontWeight: 700, color: 'var(--accent-blue-light)', lineHeight: 1 }}>
              {skillCategories.length}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Skill Categories</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3rem', fontWeight: 700, color: 'var(--text-pure)', lineHeight: 1 }}>
              1
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Years Experience</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3rem', fontWeight: 700, color: 'var(--accent-gold)', lineHeight: 1 }}>
              4
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Major Projects</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
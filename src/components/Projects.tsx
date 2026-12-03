'use client';

import { useState, useEffect, useRef } from 'react';

interface Project {
  id: string;
  title: string;
  period: string;
  context: string;
  description: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
  highlights: string[];
  dashboardModules?: string[];
  hasPaper?: boolean;
  paperTitle?: string;
  paperYear?: number;
}

const projects: Project[] = [
  {
    id: 'iecra',
    title: 'IECRA Framework',
    period: 'Feb 2026 – Jun 2026',
    context: 'MCA Capstone, Galgotias University',
    description: 'Hybrid ensemble forecasting system combining ARIMA, LSTM, Transformer, and XGBoost to predict energy demand, renewable generation, and CO2 emissions from multi-source pipelines (energy, weather, GDP, emissions). Includes normalization, missing value imputation, lag features, and rolling statistics.',
    techStack: ['Python', 'TensorFlow/Keras', 'XGBoost', 'Statsmodels', 'ARIMA', 'LSTM', 'Transformer', 'Streamlit', 'Pandas', 'NumPy', 'Plotly'],
    metrics: [
      { label: 'MAE', value: '5.58' },
      { label: 'MAPE', value: '4.41%' },
      { label: 'Error Reduction', value: '78%' },
    ],
    highlights: [
      '6-module Streamlit dashboard: demand-supply gap analysis, model comparison, renewable energy tracking, sustainability metrics',
      'Co-authored IEEE-format research paper (2026)',
      'Interactive baseline-vs-ensemble comparison with module switcher',
      'Multi-source data pipeline with automated feature engineering',
    ],
    dashboardModules: [
      'Demand-Supply Gap Analysis',
      'Model Comparison (ARIMA vs LSTM vs Transformer vs XGBoost vs Ensemble)',
      'Renewable Energy Tracking',
      'Sustainability Metrics (CO2 Emissions)',
      'Baseline vs Ensemble Comparison',
      'Interactive Forecast Visualization',
    ],
    hasPaper: true,
    paperTitle: 'IECRA: A Hybrid Ensemble Framework for Energy Demand, Renewable Generation & CO2 Emissions Forecasting',
    paperYear: 2026,
  },
  {
    id: 'crop-yield',
    title: 'Crop Yield Prediction System',
    period: '2025',
    context: 'Academic Project',
    description: 'CatBoost regression model for predicting crop yields with comprehensive feature importance analysis, hyperparameter tuning, and interactive Streamlit deployment for real-time predictions.',
    techStack: ['Python', 'CatBoost', 'Scikit-learn', 'Pandas', 'NumPy', 'Streamlit', 'Matplotlib', 'Plotly', 'Optuna'],
    metrics: [
      { label: 'R² Score', value: '92.56%' },
    ],
    highlights: [
      'CatBoost regression with advanced hyperparameter optimization',
      'Feature importance analysis for agricultural insights',
      'Interactive Streamlit deployment for real-time predictions',
      'Comprehensive model evaluation and validation',
    ],
  },
  {
    id: 'cricket-analytics',
    title: 'Cricket Performance Analytics & Team Selection Insights',
    period: 'Jan 2024 – Feb 2024',
    context: 'Analytics Project',
    description: 'Automated Python + web scraping pipeline managing 500+ player and match records weekly, cutting manual data entry by 80%. Interactive Power BI dashboards for player performance, match stats, and team trends supporting selection strategies linked to a 10% winning probability improvement.',
    techStack: ['Python', 'Power BI', 'Web Scraping', 'Pandas', 'NumPy', 'BeautifulSoup', 'Selenium', 'Matplotlib', 'Plotly'],
    metrics: [
      { label: 'Records Processed', value: '500+' },
      { label: 'Manual Entry Reduction', value: '80%' },
      { label: 'Win Probability Improvement', value: '10%' },
    ],
    highlights: [
      'Automated weekly data pipeline scraping 500+ player and match records from multiple sources',
      'Reduced manual data entry effort by 80% through Python automation',
      'Interactive Power BI dashboards for player performance, match statistics, and team trend analysis',
      'Data-driven selection strategies contributing to 10% improvement in winning probability',
      'Real-time data refresh with automated scheduling and error handling',
    ],
  },
  {
    id: 'amazon-sales-bi',
    title: 'Amazon Sales Performance & Business Intelligence Dashboard',
    period: 'Mar 2025 – Apr 2025',
    context: 'Business Intelligence Project',
    description: 'EDA on 10,000+ Amazon sales transactions across 5 regions with interactive Power BI KPIs, regional comparisons, revenue trends, and product metrics. Pinpointed 3 underperforming markets for targeted marketing and sales optimization, tied to a 15% rise in targeted campaigns and a 12% quarterly revenue lift.',
    techStack: ['Power BI', 'Microsoft Excel', 'DAX', 'Power Query', 'Data Modeling', 'SQL', 'Statistics'],
    metrics: [
      { label: 'Transactions Analyzed', value: '10,000+' },
      { label: 'Regions Covered', value: '5' },
      { label: 'Revenue Lift', value: '12%' },
      { label: 'Campaign Improvement', value: '15%' },
    ],
    highlights: [
      'Exploratory data analysis on 10,000+ sales transactions across 5 geographic regions',
      'Interactive Power BI dashboard with KPIs, regional comparisons, revenue trends, and product performance metrics',
      'Identified 3 underperforming markets using advanced segmentation and cohort analysis',
      'Targeted marketing recommendations driving 15% increase in campaign effectiveness',
      'Quarterly revenue lift of 12% through data-driven sales optimization strategies',
      'Custom DAX measures and Power Query transformations for automated reporting',
    ],
  },
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion.current = mediaQuery.matches;
  }, []);

  // Create observer
  useEffect(() => {
    if (reducedMotion.current) {
      setVisibleCards(new Set(['projects-header', ...projects.map(p => p.id)]));
      return;
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCards(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    // Observe header via ref
    if (headerRef.current) {
      observerRef.current.observe(headerRef.current);
    }

    // Observe project cards
    document.querySelectorAll('.project-card').forEach((card) => {
      observerRef.current?.observe(card);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  // Re-observe cards when they're added to DOM
  useEffect(() => {
    if (reducedMotion.current || !observerRef.current) return;
    document.querySelectorAll('.project-card').forEach((card) => {
      observerRef.current?.observe(card);
    });
  }, [projects]);

  const isVisible = (id: string) => visibleCards.has(id) || reducedMotion.current;

  return (
    <section
      id="projects"
      style={{
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 3vw, 2rem)',
        maxWidth: 1200,
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
      aria-labelledby="projects-title"
    >
      <div
        ref={headerRef}
        style={{
          maxWidth: 800,
          marginBottom: '2.5rem',
          opacity: isVisible('projects-header') ? 1 : 0,
          transform: isVisible('projects-header') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        id="projects-header"
      >
        <h2
          id="projects-title"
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
          Projects & Research
        </h2>
        <p
          style={{
            fontSize: '1.125rem',
            lineHeight: 1.7,
            color: 'var(--text-soft)',
            fontWeight: 400,
          }}
        >
          End-to-end ML systems, hybrid ensemble forecasting, and production-grade research from concept to deployment.
        </p>
      </div>

      {/* Project Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: '2rem',
        }}
        role="list"
        aria-label="Projects"
      >
        {projects.map((project, index) => (
          <article
            key={project.id}
            id={project.id}
            className="project-card"
            style={{
              opacity: isVisible(project.id) ? 1 : 0,
              transform: isVisible(project.id) ? 'translateY(0)' : 'translateY(40px)',
              transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease`,
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 16,
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
            }}
            onClick={() => setSelectedProject(project)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedProject(project); }}}
            tabIndex={0}
            role="listitem"
            aria-label={`View ${project.title} details`}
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
                opacity: 0,
                transition: 'opacity 0.3s ease',
              }}
            />

            {/* Header */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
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
                  {project.context}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {project.period}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'var(--text-pure)',
                  lineHeight: 1.2,
                }}
              >
                {project.title}
              </h3>
            </div>

            {/* Description */}
            <p
              style={{
                fontSize: '0.9375rem',
                lineHeight: 1.7,
                color: 'var(--text-soft)',
                flex: 1,
              }}
            >
              {project.description}
            </p>

            {/* Metrics */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                paddingTop: '0.5rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
              role="list"
              aria-label="Key metrics"
            >
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.125rem',
                    padding: '0.75rem 1rem',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 8,
                    minWidth: 100,
                  }}
                  role="listitem"
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      color: 'var(--accent-gold)',
                      lineHeight: 1,
                    }}
                  >
                    {metric.value}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.625rem',
                      fontWeight: 500,
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Tech Stack Tags */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
              aria-label="Technologies used"
            >
              {project.techStack.slice(0, 8).map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    color: 'var(--text-soft)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    padding: '0.25rem 0.625rem',
                    borderRadius: 6,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 8 && (
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    color: 'var(--text-muted)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    padding: '0.25rem 0.625rem',
                    borderRadius: 6,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  +{project.techStack.length - 8} more
                </span>
              )}
            </div>

            {/* Click hint */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.375rem',
                marginTop: 'auto',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-subtle)',
                fontSize: '0.8125rem',
                color: 'var(--accent-blue-light)',
                fontWeight: 500,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
              View Details
            </div>
          </article>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

interface ProjectDetailModalProps {
  project: Project;
  onClose: () => void;
}

function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        background: 'rgba(6, 7, 10, 0.95)',
        backdropFilter: 'blur(20px)',
        animation: 'fadeIn 0.3s ease',
      }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >

      <div
        style={{
          width: '100%',
          maxWidth: 900,
          maxHeight: '90vh',
          overflow: 'auto',
          background: 'var(--bg-midnight)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 20,
          padding: '3rem',
          position: 'relative',
          animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close project details"
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            width: 44,
            height: 44,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 12,
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-muted)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.5)';
            e.currentTarget.style.color = '#EF4444';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            e.currentTarget.style.borderColor = 'var(--border-subtle)';
            e.currentTarget.style.color = 'var(--text-muted)';
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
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
              {project.context}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              {project.period}
            </span>
          </div>
          <h2
            id="modal-title"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 2.75rem)',
              fontWeight: 800,
              color: 'var(--text-pure)',
              lineHeight: 1.15,
              marginBottom: '0.5rem',
            }}
          >
            {project.title}
          </h2>
        </div>

        {/* Description */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-pure)', marginBottom: '1rem' }}>
            Overview
          </h3>
          <p style={{ fontSize: '1rem', lineHeight: 1.8, color: 'var(--text-soft)' }}>
            {project.description}
          </p>
        </div>

        {/* Metrics */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-pure)', marginBottom: '1rem' }}>
            Key Metrics
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '1rem',
            }}
          >
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                style={{
                  padding: '1.5rem',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 12,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '2.5rem',
                    fontWeight: 600,
                    color: 'var(--accent-gold)',
                    lineHeight: 1,
                    marginBottom: '0.5rem',
                  }}
                >
                  {metric.value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-pure)', marginBottom: '1rem' }}>
            Highlights
          </h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {project.highlights.map((highlight, index) => (
              <li
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  fontSize: '0.9375rem',
                  lineHeight: 1.7,
                  color: 'var(--text-soft)',
                  padding: '0.75rem 1rem',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 8,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '0.125rem' }}>
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {/* Dashboard Modules */}
        {project.dashboardModules && (
          <div style={{ marginBottom: '2.5rem' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-pure)', marginBottom: '1rem' }}>
              Dashboard Modules
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {project.dashboardModules.map((module, index) => (
                <span
                  key={index}
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: 'var(--text-soft)',
                    background: 'rgba(37, 99, 235, 0.1)',
                    border: '1px solid rgba(37, 99, 235, 0.3)',
                    padding: '0.5rem 1rem',
                    borderRadius: 8,
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {module}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Research Paper */}
        {project.hasPaper && (
          <div style={{ marginBottom: '2.5rem', padding: '1.5rem', background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.1), rgba(37, 99, 235, 0.1))', border: '1px solid rgba(234, 179, 8, 0.3)', borderRadius: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Research Paper
              </span>
            </div>
            <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-pure)', marginBottom: '0.5rem', fontStyle: 'italic' }}>
              "{project.paperTitle}"
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              IEEE Format • {project.paperYear} • Co-authored
            </p>
          </div>
        )}

        {/* Tech Stack */}
        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-pure)', marginBottom: '1rem' }}>
            Technology Stack
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {project.techStack.map((tech) => (
              <span
                key={tech}
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  color: 'var(--text-soft)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  padding: '0.375rem 0.875rem',
                  borderRadius: 6,
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
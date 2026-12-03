'use client';

import { useEffect, useRef, useState } from 'react';

interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
  description?: string;
  logo?: string; // emoji or image URL
}

const certifications: CertificationItem[] = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    date: '2024',
    credentialId: 'SAA-C03-XXXXXX',
    credentialUrl: 'https://www.credly.com/badges/xxxx',
    skills: ['AWS', 'Cloud Architecture', 'EC2', 'S3', 'Lambda', 'RDS'],
    description: 'Validates expertise in designing distributed systems on AWS with cost optimization, security, and high availability.',
    logo: '☁️',
  },
  {
    name: 'Google Cloud Professional Data Engineer',
    issuer: 'Google Cloud',
    date: '2024',
    credentialId: 'GCP-DE-XXXXXX',
    credentialUrl: 'https://www.credly.com/badges/xxxx',
    skills: ['GCP', 'BigQuery', 'Dataflow', 'Pub/Sub', 'ML Engine'],
    description: 'Demonstrates ability to design, build, and operationalize data processing systems on Google Cloud Platform.',
    logo: '📊',
  },
  {
    name: 'Microsoft Certified: Azure Data Scientist Associate',
    issuer: 'Microsoft',
    date: '2023',
    credentialId: 'DP-100-XXXXXX',
    credentialUrl: 'https://learn.microsoft.com/en-us/users/xxxx',
    skills: ['Azure ML', 'MLOps', 'Python', 'Model Deployment', 'Responsible AI'],
    description: 'Proves skills in implementing and running machine learning workloads on Azure using MLflow, pipelines, and compute targets.',
    logo: '🤖',
  },
  {
    name: 'TensorFlow Developer Certificate',
    issuer: 'TensorFlow / Google',
    date: '2023',
    credentialId: 'TF-CERT-XXXXXX',
    credentialUrl: 'https://www.tensorflow.org/certificate',
    skills: ['TensorFlow', 'Keras', 'CNN', 'RNN', 'NLP', 'Computer Vision'],
    description: 'Validates proficiency in building and training deep learning models using TensorFlow 2.x.',
    logo: '🧠',
  },
  {
    name: 'Databricks Certified Data Engineer Associate',
    issuer: 'Databricks',
    date: '2024',
    credentialId: 'DB-DE-XXXXXX',
    credentialUrl: 'https://credentials.databricks.com/xxxx',
    skills: ['Spark', 'Delta Lake', 'Databricks SQL', 'Data Pipelines', 'Medallion Architecture'],
    description: 'Demonstrates ability to build and maintain data pipelines using Apache Spark and Delta Lake on Databricks.',
    logo: '🧱',
  },
  {
    name: 'Certified Kubernetes Administrator (CKA)',
    issuer: 'CNCF / Linux Foundation',
    date: '2023',
    credentialId: 'CKA-XXXXXX',
    credentialUrl: 'https://www.credly.com/badges/xxxx',
    skills: ['Kubernetes', 'Container Orchestration', 'Helm', 'Networking', 'Security'],
    description: 'Validates skills in managing production Kubernetes clusters — installation, configuration, troubleshooting, and security.',
    logo: '☸️',
  },
];

export function Certifications() {
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion.current = mediaQuery.matches;
  }, []);

  useEffect(() => {
    if (reducedMotion.current) {
      const allIds = ['cert-header', ...certifications.map((_, i) => `cert-${i}`)];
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
      id="certifications"
      style={{
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 3vw, 2rem)',
        maxWidth: 1200,
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
      aria-labelledby="cert-title"
    >
      <div
        id="cert-header"
        data-observe
        style={{
          maxWidth: 800,
          marginBottom: '4rem',
          opacity: isVisible('cert-header') ? 1 : 0,
          transform: isVisible('cert-header') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <h2
          id="cert-title"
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
          Certifications
        </h2>
        <p
          style={{
            fontSize: '1.125rem',
            lineHeight: 1.7,
            color: 'var(--text-soft)',
            fontWeight: 400,
          }}
        >
          Professional credentials validating expertise across cloud, data, ML, and DevOps domains.
          {certifications.length} certifications earned from leading technology providers.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '1.5rem',
        }}
        role="list"
        aria-label="Certifications"
      >
        {certifications.map((cert, index) => (
          <article
            key={index}
            id={`cert-${index}`}
            data-observe
            style={{
              opacity: isVisible(`cert-${index}`) ? 1 : 0,
              transform: isVisible(`cert-${index}`) ? 'translateY(0)' : 'translateY(40px)',
              transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s, border-color 0.3s ease, box-shadow 0.3s ease`,
              padding: '2rem',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 16,
              position: 'relative',
              overflow: 'hidden',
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
            role="listitem"
          >
            {/* Top accent line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-cyan))',
              }}
            />

            {/* Header with logo and issuer */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(37, 99, 235, 0.1)',
                  border: '1px solid rgba(37, 99, 235, 0.3)',
                  borderRadius: 12,
                  fontSize: '1.75rem',
                }}
              >
                {cert.logo}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6875rem',
                    fontWeight: 600,
                    color: 'var(--accent-blue-light)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    display: 'block',
                    marginBottom: '0.375rem',
                  }}
                >
                  {cert.issuer}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    color: 'var(--text-pure)',
                    lineHeight: 1.3,
                    marginBottom: '0.25rem',
                  }}
                >
                  {cert.name}
                </h3>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {cert.date}
                </span>
              </div>
            </div>

            {/* Description */}
            {cert.description && (
              <p
                style={{
                  fontSize: '0.9375rem',
                  lineHeight: 1.6,
                  color: 'var(--text-soft)',
                  marginBottom: '1.25rem',
                }}
              >
                {cert.description}
              </p>
            )}

            {/* Skills */}
            {cert.skills && cert.skills.length > 0 && (
              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {cert.skills.slice(0, 6).map((skill, sIndex) => (
                    <span
                      key={sIndex}
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        color: 'var(--text-soft)',
                        background: 'rgba(37, 99, 235, 0.1)',
                        border: '1px solid rgba(37, 99, 235, 0.2)',
                        padding: '0.375rem 0.75rem',
                        borderRadius: 100,
                        fontFamily: 'var(--font-mono)',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                  {cert.skills.length > 6 && (
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        color: 'var(--accent-blue-light)',
                        background: 'rgba(37, 99, 235, 0.1)',
                        border: '1px solid rgba(37, 99, 235, 0.2)',
                        padding: '0.375rem 0.75rem',
                        borderRadius: 100,
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      +{cert.skills.length - 6} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Footer with credential ID and verify link */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
              {cert.credentialId && (
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  ID: {cert.credentialId}
                </span>
              )}
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'var(--accent-blue-light)',
                    fontFamily: 'var(--font-mono)',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-cyan)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--accent-blue-light)'; }}
                >
                  Verify
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Summary stats */}
      <div
        style={{
          marginTop: '4rem',
          padding: '2rem',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 16,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '2rem',
          textAlign: 'center',
        }}
      >
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', fontWeight: 800, color: 'var(--accent-gold)', lineHeight: 1 }}>
            {certifications.length}
          </div>
          <div style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: 500 }}>
            Total Certifications
          </div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', fontWeight: 800, color: 'var(--accent-blue-light)', lineHeight: 1 }}>
            {new Set(certifications.flatMap(c => c.issuer)).size}
          </div>
          <div style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: 500 }}>
            Credential Providers
          </div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', fontWeight: 800, color: 'var(--accent-emerald)', lineHeight: 1 }}>
            {new Set(certifications.flatMap(c => c.skills || [])).size}
          </div>
          <div style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: 500 }}>
            Unique Skills Covered
          </div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', fontWeight: 800, color: 'var(--accent-cyan)', lineHeight: 1 }}>
            {certifications.filter(c => c.credentialUrl).length}
          </div>
          <div style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: 500 }}>
            Verifiable Online
          </div>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
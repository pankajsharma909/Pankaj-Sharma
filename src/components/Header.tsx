'use client';

import { useState, useEffect, useRef } from 'react';
import formalLogo from '../assets/Formal.jpeg';

interface HeaderProps {
  onNavClick?: (section: string) => void;
}

export function Header({ onNavClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; message: string; type?: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success',
  });
  const navigationTriggered = useRef(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Lock body scroll when mobile menu is open, allow scroll inside menu
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.top = `-${window.scrollY}px`;
    } else {
      const scrollY = document.body.style.top;
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
      if (scrollY && !navigationTriggered.current) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
      navigationTriggered.current = false;
    }
    // Don't reset body styles in cleanup when navigation was triggered
    return () => {
      if (!navigationTriggered.current) {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.width = '';
        document.body.style.top = '';
      }
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('mr.pankaj707@gmail.com');
    showToast('Email copied to clipboard!');
  };

  const navItems = [
    { label: 'About', href: '#hero' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
  ];

  const handleNavClick = (href: string) => {
    navigationTriggered.current = true;
    if (onNavClick) {
      // Small delay to allow menu close animation to start before scrolling
      setTimeout(() => {
        onNavClick(href);
      }, 50);
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`header ${scrolled ? 'scrolled' : ''}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: 'clamp(0.75rem, 1.5vw, 1rem) clamp(1rem, 3vw, 2rem)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.3s ease, backdrop-filter 0.3s ease, border 0.3s ease',
        background: scrolled ? 'rgba(13, 17, 26, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.12)' : 'none',
      }}
    >
      {/* Logo / Monogram */}
      <a
        href="#"
        onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontFamily: 'var(--font-heading)',
          fontWeight: 800,
          fontSize: '1.5rem',
          color: 'var(--text-pure)',
          letterSpacing: '-0.02em',
          textDecoration: 'none',
        }}
        aria-label="Pankaj Sharma - Home"
      >
        <img
          src={formalLogo}
          alt="Pankaj Sharma"
          style={{
            width: 40,
            height: 40,
            borderRadius: 8,
            objectFit: 'cover',
          }}
        />
        <span style={{ display: 'none' }}>Pankaj Sharma</span>
      </a>

      {/* Desktop Navigation */}
      {!isMobile && (
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2.5rem',
          }}
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                fontWeight: 500,
                color: 'var(--text-soft)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-blue-light)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-soft)';
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {/* Actions */}
      {!isMobile && (
        <div
          className="header-actions"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          {/* Contact Button */}
          <button
            onClick={() => handleNavClick('#contact')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.625rem 1.25rem',
              background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-blue-light))',
              color: 'var(--bg-pitch)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              fontWeight: 600,
              borderRadius: 8,
              border: 'none',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(37, 99, 235, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            aria-label="Contact Me"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
              <path d="M22 6L12 13L2 6"></path>
            </svg>
            Contact
          </button>

          {/* Social Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a
              href="https://github.com/pankaj-sharma"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: 8,
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--accent-blue)';
                e.currentTarget.style.borderColor = 'var(--accent-blue)';
                e.currentTarget.style.color = 'var(--text-pure)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/pankaj-sharma"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: 8,
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#0077B5';
                e.currentTarget.style.borderColor = '#0077B5';
                e.currentTarget.style.color = 'var(--text-pure)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <button
              onClick={handleCopyEmail}
              aria-label="Copy email"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: 8,
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--accent-gold)';
                e.currentTarget.style.borderColor = 'var(--accent-gold)';
                e.currentTarget.style.color = 'var(--bg-pitch)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                <path d="M22 6L12 13L2 6"></path>
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 44,
            height: 44,
            minWidth: 44,
            minHeight: 44,
            borderRadius: 8,
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-pure)',
            flexShrink: 0,
          }}
          className="mobile-menu-btn"
        >
          {mobileOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      )}

      {/* Mobile Navigation - 3D Panel Dropdown */}
      {mobileOpen && (
        <div
          className="mobile-nav"
          style={{
            position: 'fixed',
            top: '70px',
            left: 'clamp(0.75rem, 2vw, 1rem)',
            right: 'clamp(0.75rem, 2vw, 1rem)',
            maxWidth: 'calc(100vw - clamp(1.5rem, 4vw, 2rem))',
            background: 'linear-gradient(135deg, rgba(10, 12, 18, 0.95), rgba(15, 18, 28, 0.98))',
            backdropFilter: 'blur(30px)',
            border: '1px solid rgba(6, 182, 212, 0.2)',
            borderRadius: '16px',
            zIndex: 999,
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            animation: 'slideDown3D 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: 
              '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(6, 182, 212, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
            transformStyle: 'preserve-3d',
            perspective: '1000px',
            maxHeight: 'calc(100dvh - 85px)',
            overflowY: 'auto',
            overscrollBehavior: 'contain',
          }}
        >
          {/* 3D Depth Layer */}
          <div style={{ position: 'absolute', inset: 0, borderRadius: '20px', background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.05), transparent 50%)', pointerEvents: 'none' }} />
          
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.25rem',
                fontWeight: 600,
                color: 'var(--text-pure)',
                textDecoration: 'none',
                padding: '1rem 1.25rem',
                minHeight: '48px',
                display: 'flex',
                alignItems: 'center',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid transparent',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: 'translateZ(20px)',
                position: 'relative',
                zIndex: 1,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-blue-light)';
                e.currentTarget.style.background = 'rgba(6, 182, 212, 0.15)';
                e.currentTarget.style.borderColor = 'rgba(6, 182, 212, 0.3)';
                e.currentTarget.style.transform = 'translateZ(40px) translateX(8px)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(6, 182, 212, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-pure)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.transform = 'translateZ(20px)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {item.label}
            </a>
          ))}
          
          <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: '0.5rem', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative', zIndex: 1 }}>
            <button 
              onClick={handleCopyEmail} 
              style={{ 
                textAlign: 'left', 
                fontSize: '1rem', 
                fontWeight: 600, 
                color: 'var(--text-pure)', 
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '1rem 1.25rem',
                minHeight: '48px',
                display: 'flex',
                alignItems: 'center',
                borderRadius: '12px',
                border: '1px solid var(--border-subtle)', 
                cursor: 'pointer',
                transform: 'translateZ(20px)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateZ(40px) translateX(8px)';
                e.currentTarget.style.background = 'rgba(6, 182, 212, 0.15)';
                e.currentTarget.style.borderColor = 'rgba(6, 182, 212, 0.3)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(6, 182, 212, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateZ(20px)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Copy Email
            </button>
            <button 
              onClick={() => handleNavClick('#contact')}
              style={{ 
                textAlign: 'left', 
                fontSize: '1rem', 
                fontWeight: 600, 
                color: '#0A0C12', 
                background: 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-dark))',
                padding: '1rem 1.25rem',
                minHeight: '48px',
                display: 'flex',
                alignItems: 'center',
                borderRadius: '12px',
                border: 'none', 
                cursor: 'pointer',
                transform: 'translateZ(20px)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateZ(40px) translateX(8px)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(234, 179, 8, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateZ(20px)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Contact Me
            </button>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast.show && (
        <div className={`toast show ${toast.type}`} role="alert" aria-live="polite">
          <span className="toast-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </span>
          {toast.message}
        </div>
      )}
    </header>
  );
}

export default Header;
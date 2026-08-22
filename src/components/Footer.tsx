import React from 'react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: 'rgba(10, 10, 10, 0.96)',
        borderTop: '1px solid var(--border-subtle)',
        padding: '3rem 0 2rem',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            paddingBottom: '2rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <img
              src="/ayush_silver_logo.png"
              alt="AYUSH Monogram Logo"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/ayush_logo.png';
              }}
              style={{
                height: '48px',
                width: 'auto',
                maxHeight: '48px',
                objectFit: 'contain',
                display: 'block',
                filter: 'drop-shadow(0 0 12px rgba(255, 107, 0, 0.40))',
              }}
            />

            <div>
              <a
                href="#hero"
                style={{
                  textDecoration: 'none',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  display: 'inline-block',
                }}
              >
                Ayush <span className="gradient-text">Gupta</span>
              </a>
              <p style={{ color: 'var(--text-subtle)', fontSize: '0.85rem' }}>
                B.Tech Computer Engineering Student @ Watumull Institute of Technology
              </p>
            </div>
          </div>

          {/* Socials & Back to Top */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a
              href="https://www.linkedin.com/in/ayush-gupta"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--text-muted)',
                padding: '0.55rem',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://github.com/amayu1523-cpu"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--text-muted)',
                padding: '0.55rem',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}
              title="GitHub"
            >
              <Github size={18} />
            </a>

            <button
              onClick={scrollToTop}
              style={{
                background: 'var(--accent-ember)',
                border: 'none',
                color: '#0e0e0e',
                padding: '0.6rem',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                boxShadow: '0 0 15px rgba(255, 107, 0, 0.4)',
              }}
              title="Scroll to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        {/* Bottom Credits */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '1.5rem',
            fontSize: '0.85rem',
            color: 'var(--text-subtle)',
          }}
        >
          <div>
            © {new Date().getFullYear()} Ayush Rambabu Gupta.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            Ulhasnagar, Thane, Maharashtra, India
          </div>
        </div>
      </div>
    </footer>
  );
};

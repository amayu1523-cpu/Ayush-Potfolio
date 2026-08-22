import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const sections = ['hero', 'about', 'skills', 'education', 'projects', 'math', 'contact'];
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -55% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const smoothScrollTo = (targetY: number, duration: number = 450) => {
    const startY = window.pageYOffset;
    const distance = targetY - startY;
    if (Math.abs(distance) < 5) {
      window.scrollTo(0, targetY);
      return;
    }
    let startTime: number | null = null;

    const step = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      let target: HTMLElement | null = el;
      let topOffset = 0;
      while (target) {
        topOffset += target.offsetTop;
        target = target.offsetParent as HTMLElement | null;
      }
      // Fixed navbar is ~65px high. Offsetting by 70px aligns section top perfectly.
      const headerOffset = 70;
      smoothScrollTo(topOffset - headerOffset, 450);
    }
  };

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Mathematics', href: '#math', id: 'math' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'padding 0.25s ease, background 0.25s ease',
        padding: isScrolled ? '0.6rem 0' : '1rem 0',
        background: isScrolled ? 'rgba(14, 14, 14, 0.96)' : 'rgba(14, 14, 14, 0.75)',
        borderBottom: isScrolled ? '1px solid rgba(169, 138, 125, 0.18)' : '1px solid transparent',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo / Brand */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          style={{
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '0.02em',
          }}
        >
          {/* Silver AYUSH Monogram Logo */}
          <img
            src="/ayush_silver_logo.png"
            alt="AYUSH Monogram Logo"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/ayush_logo.png';
            }}
            style={{
              height: '46px',
              width: 'auto',
              maxHeight: '46px',
              objectFit: 'contain',
              display: 'block',
              filter: 'drop-shadow(0 0 12px rgba(255, 107, 0, 0.40))',
              transition: 'all 0.3s ease',
            }}
          />

          <span>Ayush <span className="gradient-text">Gupta</span></span>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '0.4rem',
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '0.35rem 0.7rem',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--border-subtle)',
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                style={{
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 600 : 500,
                  padding: '0.5rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  transition: 'all 0.15s ease',
                  background: isActive ? 'rgba(255, 107, 0, 0.18)' : 'transparent',
                  border: isActive ? '1px solid rgba(255, 107, 0, 0.35)' : '1px solid transparent',
                  fontFamily: 'var(--font-body)',
                  textTransform: 'none',
                }}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* CTA Button (Desktop) */}
        <div style={{ display: 'none' }} className="desktop-cta">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="btn btn-primary"
            style={{ padding: '0.55rem 1.3rem', fontSize: '0.85rem' }}
          >
            <Sparkles size={14} /> Let's Connect
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            color: '#ffffff',
            padding: '0.5rem',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          className="mobile-toggle"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(14, 14, 14, 0.98)',
            borderBottom: '1px solid var(--border-subtle)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)',
          }}
          className="mobile-drawer"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              style={{
                color: activeSection === link.id ? 'var(--accent-ember-light)' : 'var(--text-main)',
                textDecoration: 'none',
                fontSize: '1rem',
                fontWeight: 600,
                padding: '0.6rem 1rem',
                borderRadius: 'var(--radius-md)',
                background: activeSection === link.id ? 'rgba(255, 107, 0, 0.15)' : 'transparent',
              }}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            <Sparkles size={16} /> Let's Connect
          </a>
        </div>
      )}

      <style>{`
        @media (min-width: 850px) {
          .desktop-nav { display: flex !important; }
          .desktop-cta { display: block !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </header>
  );
};

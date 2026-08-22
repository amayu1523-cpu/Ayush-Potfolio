import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Sparkles, Code2, Cpu, GraduationCap } from 'lucide-react';

export const Hero: React.FC = () => {
  const roles = ["AI/ML Enthusiast", "Web Developer", "Creative Learner"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [fadeState, setFadeState] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeState(false);
      setTimeout(() => {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        setFadeState(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section
      id="hero"
      className="section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '7.5rem',
        paddingBottom: '4rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* LEFT COLUMN: INTRO & CTAs */}
          <div>
            {/* Greeting Pill */}
            <div className="section-badge">
              <Sparkles size={14} /> Hello, I'm
            </div>

            {/* Large Name Heading */}
            <h1
              style={{
                fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: '1rem',
                color: '#ffffff',
                fontFamily: 'var(--font-heading)',
                letterSpacing: '0.02em',
              }}
            >
              Ayush <span className="gradient-text">Gupta</span>
            </h1>

            {/* Subtitle with Animated Role */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                fontWeight: 600,
                color: 'var(--text-main)',
                marginBottom: '1.5rem',
                minHeight: '2rem',
              }}
            >
              <span
                style={{
                  color: 'var(--accent-ember-light)',
                  opacity: fadeState ? 1 : 0,
                  transform: fadeState ? 'translateY(0)' : 'translateY(8px)',
                  transition: 'all 0.3s ease',
                  display: 'inline-block',
                }}
              >
                {roles[currentRoleIndex]}
              </span>
              <span style={{ color: 'var(--text-subtle)' }}>•</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontFamily: 'var(--font-body)', textTransform: 'none' }}>
                Computer Engineering @ WIT
              </span>
            </div>

            {/* Short Bio */}
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.7,
                marginBottom: '2rem',
                maxWidth: '540px',
                fontFamily: 'var(--font-body)',
                textTransform: 'none',
              }}
            >
              Passionate first-year B.Tech Computer Engineering student at Watumull Institute of Technology. Driven by curiosity, Artificial Intelligence, modern web development, and continuous self-experimentation.
            </p>

            {/* Action Buttons & Socials */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('projects');
                    if (el) {
                      let target: HTMLElement | null = el;
                      let topOffset = 0;
                      while (target) {
                        topOffset += target.offsetTop;
                        target = target.offsetParent as HTMLElement | null;
                      }
                      window.scrollTo({ top: topOffset - 70, behavior: 'smooth' });
                    }
                  }}
                  className="btn btn-primary"
                >
                  View My Projects <ArrowRight size={18} />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('contact');
                    if (el) {
                      let target: HTMLElement | null = el;
                      let topOffset = 0;
                      while (target) {
                        topOffset += target.offsetTop;
                        target = target.offsetParent as HTMLElement | null;
                      }
                      window.scrollTo({ top: topOffset - 70, behavior: 'smooth' });
                    }
                  }}
                  className="btn btn-secondary"
                >
                  Connect With Me
                </a>
              </div>

              {/* Social Media Links */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'var(--text-subtle)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Connect:
                </span>
                <a
                  href="https://www.linkedin.com/in/ayush-gupta"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '42px',
                    height: '42px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent-ember)';
                    e.currentTarget.style.color = 'var(--accent-ember)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.color = 'var(--text-main)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                  title="LinkedIn - Ayush Gupta"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://github.com/amayu1523-cpu"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '42px',
                    height: '42px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent-ember-light)';
                    e.currentTarget.style.color = 'var(--accent-ember-light)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.color = 'var(--text-main)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                  title="GitHub - amayu1523-cpu"
                >
                  <Github size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: CIRCULAR EDITORIAL PORTRAIT SHOWCASE (REFERENCE STYLE) */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
              padding: '2rem 0',
            }}
          >
            {/* Background Ambient Radial Ember Glow */}
            <div
              style={{
                position: 'absolute',
                width: '420px',
                height: '420px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255, 107, 0, 0.30) 0%, rgba(255, 182, 147, 0.12) 55%, transparent 75%)',
                filter: 'blur(45px)',
                zIndex: 0,
              }}
            />

            {/* Glowing Accent Ring Backdrop */}
            <div
              style={{
                position: 'absolute',
                width: '390px',
                height: '390px',
                borderRadius: '50%',
                border: '1px dashed rgba(255, 107, 0, 0.35)',
                animation: 'spinSlow 35s linear infinite',
                zIndex: 0,
              }}
            />

            {/* Circular Portrait Frame (Matching Image 2 Style) */}
            <div
              className="floating-hero-photo"
              style={{
                position: 'relative',
                zIndex: 1,
                width: '360px',
                height: '360px',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 50% 35%, #2a2929 0%, #141313 70%, #0e0e0e 100%)',
                border: '2px solid rgba(255, 107, 0, 0.50)',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(255, 107, 0, 0.30)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src="/ayush_profile.png"
                alt="Ayush Gupta Real Profile Portrait"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/ayush_profile.jpg';
                }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 15%',
                  filter: 'contrast(1.08) brightness(1.02)',
                  display: 'block',
                }}
              />
            </div>

            {/* FLOATING GLASS CHIP 1: Top Right */}
            <div
              style={{
                position: 'absolute',
                top: '5%',
                right: '-10px',
                zIndex: 2,
                background: 'rgba(18, 18, 18, 0.85)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 107, 0, 0.35)',
                borderRadius: 'var(--radius-full)',
                padding: '0.55rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5), 0 0 15px rgba(255, 107, 0, 0.2)',
                animation: 'floatSlow 5s ease-in-out infinite alternate',
              }}
            >
              <GraduationCap size={16} style={{ color: 'var(--accent-ember)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.03em', textTransform: 'none' }}>
                B.Tech CE @ WIT
              </span>
            </div>

            {/* FLOATING GLASS CHIP 2: Bottom Left */}
            <div
              style={{
                position: 'absolute',
                bottom: '8%',
                left: '-15px',
                zIndex: 2,
                background: 'rgba(18, 18, 18, 0.85)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: 'var(--radius-full)',
                padding: '0.55rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
                animation: 'floatSlow 6s ease-in-out infinite alternate-reverse',
              }}
            >
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff6b00', boxShadow: '0 0 10px #ff6b00' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#e5e2e1', textTransform: 'none' }}>
                Open to Collaboration
              </span>
            </div>

            {/* FLOATING GLASS CHIP 3: Bottom Right */}
            <div
              style={{
                position: 'absolute',
                bottom: '22%',
                right: '-20px',
                zIndex: 2,
                background: 'rgba(18, 18, 18, 0.85)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 182, 147, 0.3)',
                borderRadius: 'var(--radius-full)',
                padding: '0.55rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
              }}
            >
              <Cpu size={16} style={{ color: 'var(--accent-ember-light)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-ember-light)', textTransform: 'none' }}>
                AI/ML & Web Dev
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes floatAnim {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        @keyframes floatSlow {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-12px); }
        }
        @keyframes spinSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .floating-hero-photo {
          animation: floatAnim 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

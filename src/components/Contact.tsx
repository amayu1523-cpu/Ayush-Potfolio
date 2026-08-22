import React, { useState } from 'react';
import { MapPin, Linkedin, Github, Phone, Copy, Check, Sparkles, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const phoneNum = '9324433955';

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(phoneNum);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-wrapper">
          <div className="section-badge">
            <Sparkles size={14} /> Get In Touch
          </div>
          <h2 className="section-title">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            Open to student collaborations, project discussions, and networking opportunities
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start',
          }}
        >
          {/* LEFT: Contact Cards & Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/ayush-gupta"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover"
              style={{
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.2rem',
                textDecoration: 'none',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0, 119, 181, 0.15)',
                  border: '1px solid rgba(0, 119, 181, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0077b5',
                }}
              >
                <Linkedin size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', fontWeight: 600 }}>LinkedIn Profile</div>
                <div style={{ fontSize: '1.1rem', color: '#ffffff', fontWeight: 600 }}>Ayush Gupta</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--accent-cyan)' }}>Connect on LinkedIn →</div>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href="https://github.com/amayu1523-cpu"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover"
              style={{
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.2rem',
                textDecoration: 'none',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                }}
              >
                <Github size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', fontWeight: 600 }}>GitHub Handle</div>
                <div style={{ fontSize: '1.1rem', color: '#ffffff', fontWeight: 600 }}>amayu1523-cpu</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--accent-violet)' }}>View Code Repositories →</div>
              </div>
            </a>

            {/* Phone Card (Click to Copy) */}
            <div
              className="glass-card"
              style={{
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#10b981',
                  }}
                >
                  <Phone size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', fontWeight: 600 }}>Contact Number</div>
                  <div style={{ fontSize: '1.1rem', color: '#ffffff', fontWeight: 600 }}>+91 9324433955</div>
                </div>
              </div>

              <button
                onClick={handleCopyPhone}
                className="btn btn-secondary"
                style={{ padding: '0.5rem 0.8rem', fontSize: '0.8rem', gap: '0.4rem' }}
                title="Copy phone number"
              >
                {copiedPhone ? (
                  <>
                    <Check size={14} style={{ color: '#10b981' }} /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} /> Copy
                  </>
                )}
              </button>
            </div>

            {/* Location Card */}
            <div
              className="glass-card"
              style={{
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.2rem',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0, 242, 254, 0.1)',
                  border: '1px solid rgba(0, 242, 254, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-cyan)',
                }}
              >
                <MapPin size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', fontWeight: 600 }}>Location</div>
                <div style={{ fontSize: '1.05rem', color: '#ffffff', fontWeight: 600 }}>Ulhasnagar, Thane, Maharashtra, India</div>
              </div>
            </div>
          </div>

          {/* RIGHT: Quick Message Form */}
          <div className="glass-card" style={{ padding: '2.2rem' }}>
            <h3 style={{ fontSize: '1.3rem', color: '#ffffff', marginBottom: '0.6rem' }}>
              Send a Direct Message
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Have a question or opportunity? Leave a quick message below.
            </p>

            {formSubmitted ? (
              <div
                style={{
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: '#10b981',
                  textAlign: 'center',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                }}
              >
                ✓ Message submitted successfully! Thank you for reaching out.
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem', fontWeight: 500 }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-subtle)',
                      color: '#ffffff',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem', fontWeight: 500 }}>
                    Contact Info / Email
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your email or phone"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-subtle)',
                      color: '#ffffff',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem', fontWeight: 500 }}>
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your message..."
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-subtle)',
                      color: '#ffffff',
                      fontSize: '0.92rem',
                      outline: 'none',
                      resize: 'vertical',
                    }}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  <Send size={16} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

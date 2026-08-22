import React from 'react';
import { Brain, Compass, Target, Zap } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-wrapper">
          <div className="section-badge">
            <Compass size={14} /> Who I Am
          </div>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Curious explorer, continuous learner, and aspiring AI engineer
          </p>
        </div>

        {/* Content Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
            alignItems: 'stretch',
          }}
        >
          {/* MAIN ABOUT CARD */}
          <div className="glass-card" style={{ padding: '2.2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0, 242, 254, 0.1)',
                  border: '1px solid rgba(0, 242, 254, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-cyan)',
                  marginBottom: '1.4rem',
                }}
              >
                <Brain size={24} />
              </div>

              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: '#ffffff' }}>
                Driven by Curiosity & Tech Innovation
              </h3>

              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.2rem' }}>
                I am a curious and passionate learner with a strong interest in technology, coding, and Artificial Intelligence & Machine Learning. I enjoy reading books and exploring new ideas that expand my knowledge and perspective.
              </p>

              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.2rem' }}>
                I have a particular interest in AI/ML and emerging technologies, and I always stay curious about new innovations and developments in the tech world. I am always ready to learn something new, adapt to challenges, and improve my skills.
              </p>

              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7 }}>
                I learn quickly, enjoy experimenting, and believe that every new experience is an opportunity to grow.
              </p>
            </div>

            {/* Micro Pillars */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.8rem',
                marginTop: '2rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>AI & ML</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>Primary Focus</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-violet)' }}>Web Dev</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>Front-End Tech</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff' }}>Math & Logic</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>Core Foundation</div>
              </div>
            </div>
          </div>

          {/* LEARNING STYLE CARD & PHILOSOPHY */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Learning Style Card */}
            <div
              className="glass-card"
              style={{
                padding: '2.2rem',
                background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.08) 0%, rgba(0, 242, 254, 0.05) 100%)',
                border: '1px solid rgba(168, 85, 247, 0.25)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  marginBottom: '1.2rem',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(168, 85, 247, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-violet)',
                  }}
                >
                  <Zap size={22} />
                </div>
                <h3 style={{ fontSize: '1.3rem', color: '#ffffff' }}>My Learning Style</h3>
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.7, marginBottom: '1rem' }}>
                I learn best when I have the freedom to explore, experiment, and discover things on my own. Rather than limiting myself to traditional classroom learning, I enjoy learning through real-world experiences, personal projects, experimentation, and curiosity.
              </p>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                I value independence in my learning journey and prefer finding my own approach to solving problems.
              </p>
            </div>

            {/* Approach Card */}
            <div className="glass-card" style={{ padding: '1.8rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
                <Target size={20} style={{ color: 'var(--accent-cyan)' }} />
                <h4 style={{ fontSize: '1.1rem', color: '#ffffff' }}>My Growth Approach</h4>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                "I don't see skills as something you simply learn once—they grow through continuous practice, experimentation, and curiosity."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

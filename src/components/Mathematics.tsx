import React from 'react';
import { Sigma } from 'lucide-react';

export const Mathematics: React.FC = () => {
  return (
    <section id="math" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Math Overlay Symbols */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.04,
          pointerEvents: 'none',
          fontFamily: 'var(--font-code)',
          fontSize: '2.5rem',
          color: 'var(--accent-cyan)',
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '3rem',
          alignItems: 'center',
          justifyItems: 'center',
          padding: '2rem',
          userSelect: 'none',
        }}
      >
        <div>∑(x_i)</div>
        <div>∫ f(x)dx</div>
        <div>lim_{'{x→∞}'}</div>
        <div>e^{'{iπ}'} + 1 = 0</div>
        <div>∇ × F</div>
        <div>√x² + y²</div>
        <div>λ_max</div>
        <div>P(A|B)</div>
        <div>f'(x) = 0</div>
        <div>A · B</div>
        <div>det(M)</div>
        <div>σ(z)</div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-title-wrapper">
          <div className="section-badge">
            <Sigma size={14} /> Analytical Mindset
          </div>
          <h2 className="section-title">
            Mathematics & <span className="gradient-text">Logical Thinking</span>
          </h2>
          <p className="section-subtitle">
            The foundation of analytical reasoning, algorithm design, and Artificial Intelligence
          </p>
        </div>

        {/* Main Math Card */}
        <div
          className="glass-card"
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            padding: '3rem 2.5rem',
            background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.05) 0%, rgba(168, 85, 247, 0.05) 100%)',
            border: '1px solid rgba(0, 242, 254, 0.2)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(0, 242, 254, 0.08)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.8rem',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            {/* Math Icon Frame */}
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--gradient-glow)',
                border: '1px solid rgba(0, 242, 254, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-cyan)',
                boxShadow: 'var(--glow-cyan)',
              }}
            >
              <Sigma size={32} />
            </div>

            {/* Core Quote Paragraph */}
            <blockquote
              style={{
                fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
                color: '#ffffff',
                lineHeight: 1.8,
                fontWeight: 500,
                maxWidth: '780px',
              }}
            >
              "Mathematics is one of the subjects I genuinely enjoy. I like the way mathematics challenges me to think logically, analyze problems, and find solutions step by step. For me, solving a difficult problem is not just about getting the answer—it is about understanding the logic behind it and discovering different ways to reach the solution."
            </blockquote>

            {/* Logical Pillars */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.2rem',
                width: '100%',
                marginTop: '1rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  padding: '1.2rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.3rem' }}>
                  Logical Problem Solving
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Breaking down complex challenges into step-by-step logic
                </div>
              </div>

              <div
                style={{
                  padding: '1.2rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ color: 'var(--accent-violet)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.3rem' }}>
                  Algorithm Design
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Structuring efficient pathways to solve technical problems
                </div>
              </div>

              <div
                style={{
                  padding: '1.2rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '1rem', marginBottom: '0.3rem' }}>
                  AI & ML Mathematics
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Linear algebra, calculus, probability & optimization concepts
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

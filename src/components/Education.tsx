import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';

export const Education: React.FC = () => {
  const educationItems = [
    {
      institution: 'Watumull Institute of Technology',
      degree: 'Bachelor of Technology (B.Tech) — Computer Engineering',
      level: 'Undergraduate Degree',
      location: 'Ulhasnagar / Mumbai University',
      status: 'Current Student (First Year)',
      description: 'Focusing on core computer science foundations, algorithms, programming logic, data structures, and emerging Artificial Intelligence & Machine Learning technologies.',
      isCurrent: true
    },
    {
      institution: 'Ramchandra Kimatram Talreja College (RKT College)',
      degree: 'Higher Secondary Certificate (HSC) — 12th Science',
      level: 'Junior College / 12th Standard',
      location: 'Ulhasnagar, Maharashtra',
      status: 'Completed',
      description: 'Specialized in Science stream with focus on Mathematics, Physics, and Chemistry, laying a strong analytical and logical foundation.',
      isCurrent: false
    },
    {
      institution: 'Jaslok High School',
      degree: 'Secondary School Certificate (SSC) — 10th Standard',
      level: 'High School / 10th Standard',
      location: 'Ulhasnagar, Maharashtra',
      status: 'Completed',
      description: 'Completed secondary education with consistent academic performance and active participation in school creative activities.',
      isCurrent: false
    }
  ];

  return (
    <section id="education" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-wrapper">
          <div className="section-badge">
            <GraduationCap size={14} /> Academic Journey
          </div>
          <h2 className="section-title">
            My <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subtitle">
            Academic milestones and educational background
          </p>
        </div>

        {/* Vertical Timeline */}
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            position: 'relative',
            paddingLeft: '2rem',
          }}
        >
          {/* Vertical Glowing Line */}
          <div
            style={{
              position: 'absolute',
              top: '10px',
              bottom: '10px',
              left: '7px',
              width: '2px',
              background: 'linear-gradient(180deg, var(--accent-cyan) 0%, var(--accent-violet) 50%, rgba(255, 255, 255, 0.1) 100%)',
              boxShadow: '0 0 10px rgba(0, 242, 254, 0.3)',
            }}
          />

          {/* Timeline Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {educationItems.map((item, index) => (
              <div
                key={index}
                style={{
                  position: 'relative',
                }}
              >
                {/* Timeline Dot Marker */}
                <div
                  style={{
                    position: 'absolute',
                    left: '-2rem',
                    top: '1.5rem',
                    transform: 'translateX(-50%)',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: item.isCurrent ? 'var(--accent-cyan)' : 'var(--bg-dark)',
                    border: item.isCurrent ? '3px solid #080a10' : '2px solid var(--accent-violet)',
                    boxShadow: item.isCurrent ? '0 0 12px var(--accent-cyan)' : 'none',
                    zIndex: 2,
                  }}
                />

                {/* Content Glass Card */}
                <div
                  className="glass-card glass-card-hover"
                  style={{
                    padding: '2rem',
                    borderLeft: item.isCurrent ? '3px solid var(--accent-cyan)' : '1px solid var(--border-subtle)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.8rem',
                      marginBottom: '0.8rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        padding: '0.25rem 0.7rem',
                        borderRadius: 'var(--radius-full)',
                        background: item.isCurrent ? 'rgba(0, 242, 254, 0.12)' : 'rgba(255, 255, 255, 0.05)',
                        color: item.isCurrent ? 'var(--accent-cyan)' : 'var(--text-muted)',
                        border: item.isCurrent ? '1px solid rgba(0, 242, 254, 0.3)' : '1px solid var(--border-subtle)',
                      }}
                    >
                      {item.level}
                    </span>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-subtle)', fontSize: '0.85rem' }}>
                      <MapPin size={14} /> {item.location}
                    </div>
                  </div>

                  <h3 style={{ fontSize: '1.3rem', color: '#ffffff', marginBottom: '0.4rem' }}>
                    {item.institution}
                  </h3>

                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--accent-cyan)', marginBottom: '0.8rem' }}>
                    {item.degree}
                  </div>

                  <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

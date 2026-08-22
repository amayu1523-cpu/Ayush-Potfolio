import React, { useState } from 'react';
import { 
  Code, Cpu, Terminal, Palette, Video, Edit3, MessageSquare, 
  Users, Layout, Sparkles, CheckCircle2, Layers 
} from 'lucide-react';

interface SkillItem {
  name: string;
  category: 'technical' | 'creative' | 'soft';
  icon: React.ReactNode;
  description: string;
  badge: string;
}

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'technical' | 'creative' | 'soft'>('all');

  const skillList: SkillItem[] = [
    // Technical
    {
      name: 'Python',
      category: 'technical',
      icon: <Terminal size={22} />,
      description: 'Core programming language for problem solving, scripting & AI fundamentals.',
      badge: 'Core Language'
    },
    {
      name: 'AI & Machine Learning',
      category: 'technical',
      icon: <Cpu size={22} />,
      description: 'Exploring machine learning concepts, algorithms, and emerging AI technologies.',
      badge: 'Primary Interest'
    },
    {
      name: 'Web Development',
      category: 'technical',
      icon: <Layout size={22} />,
      description: 'Building modern responsive web interfaces with HTML, CSS, JavaScript & React.',
      badge: 'Front-End'
    },
    {
      name: 'C Programming',
      category: 'technical',
      icon: <Code size={22} />,
      description: 'Structured programming basics, logic building, memory & data types.',
      badge: 'Systems'
    },
    {
      name: 'HTML5 & CSS3',
      category: 'technical',
      icon: <Layers size={22} />,
      description: 'Semantic markup, flexbox, CSS grid, dark modes & responsive design.',
      badge: 'Styling'
    },
    {
      name: 'JavaScript',
      category: 'technical',
      icon: <Code size={22} />,
      description: 'DOM manipulation, ES6+ features, async programming & UI logic.',
      badge: 'Scripting'
    },

    // Creative
    {
      name: 'Video Editing',
      category: 'creative',
      icon: <Video size={22} />,
      description: 'Transforming raw footage, pacing, transitions, visual effects & storytelling.',
      badge: 'Visual Media'
    },
    {
      name: 'Graphic Design',
      category: 'creative',
      icon: <Palette size={22} />,
      description: 'Posters, social media graphics, composition, typography & color balance.',
      badge: 'Visual Art'
    },
    {
      name: 'Sketching',
      category: 'creative',
      icon: <Edit3 size={22} />,
      description: 'Hand-drawn illustrations, visual concepts & attention to fine details.',
      badge: 'Creative Outlet'
    },

    // Soft Skills
    {
      name: 'Communication',
      category: 'soft',
      icon: <MessageSquare size={22} />,
      description: 'Active listening, clear articulation, and sharing ideas effectively.',
      badge: 'Interpersonal'
    },
    {
      name: 'Leadership',
      category: 'soft',
      icon: <Users size={22} />,
      description: 'Taking initiative, coordinating team members & supporting collaborative goals.',
      badge: 'Initiative'
    }
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skillList 
    : skillList.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-wrapper">
          <div className="section-badge">
            <Sparkles size={14} /> Abilities & Passion
          </div>
          <h2 className="section-title">
            Talents & <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            A growing portfolio of technical knowledge, creative passions, and soft skills
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.6rem',
            marginBottom: '3rem',
            flexWrap: 'wrap',
          }}
        >
          {[
            { id: 'all', label: 'All Skills' },
            { id: 'technical', label: 'Technical Skills' },
            { id: 'creative', label: 'Creative Skills' },
            { id: 'soft', label: 'Soft Skills & Leadership' },
          ].map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                style={{
                  padding: '0.6rem 1.3rem',
                  borderRadius: 'var(--radius-full)',
                  border: isActive ? '1px solid var(--accent-cyan)' : '1px solid var(--border-subtle)',
                  background: isActive ? 'rgba(0, 242, 254, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  backdropFilter: 'blur(10px)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="glass-card glass-card-hover"
              style={{
                padding: '1.6rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(0, 242, 254, 0.08)',
                      border: '1px solid rgba(0, 242, 254, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-cyan)',
                    }}
                  >
                    {skill.icon}
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: '0.25rem 0.6rem',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-subtle)',
                    }}
                  >
                    {skill.badge}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.15rem', color: '#ffffff', marginBottom: '0.5rem' }}>
                  {skill.name}
                </h3>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {skill.description}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  marginTop: '1.2rem',
                  paddingTop: '0.8rem',
                  borderTop: '1px solid var(--border-subtle)',
                  color: 'var(--accent-cyan)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={14} /> Active Practice & Learning
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

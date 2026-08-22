import React from 'react';
import { FolderGit2, Github, ExternalLink, Clock } from 'lucide-react';

interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  isComingSoon?: boolean;
  category: string;
}

export const Projects: React.FC = () => {
  const projectList: ProjectItem[] = [
    {
      title: 'Smart Quiz',
      description: 'Automated Video-to-Assessment Pipeline project designed to generate assessments and quiz questions from educational videos.',
      tags: ['Python', 'AI/ML', 'Assessment Pipeline', 'NLP'],
      githubUrl: 'https://github.com/amayu1523-cpu',
      category: 'AI & Automation'
    },
    {
      title: 'Student Management System',
      description: 'A structured Python-based student management system project utilizing object-oriented programming concepts and data management.',
      tags: ['Python', 'OOP', 'Data Handling', 'CLI'],
      githubUrl: 'https://github.com/amayu1523-cpu',
      category: 'Software Engineering'
    },
    {
      title: 'Personal Portfolio',
      description: 'A modern, high-performance personal developer portfolio built with Vite, React, TypeScript, and dark glassmorphic CSS animations.',
      tags: ['React', 'TypeScript', 'Vite', 'Glassmorphism CSS'],
      githubUrl: 'https://github.com/amayu1523-cpu',
      liveUrl: '#hero',
      category: 'Web Development'
    },
    {
      title: 'AI/ML Experiments',
      description: 'Ongoing research, model training, and practical experiments exploring neural networks, computer vision, and machine learning models.',
      tags: ['Machine Learning', 'Deep Learning', 'PyTorch', 'Data Science'],
      isComingSoon: true,
      category: 'Future AI Project'
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-wrapper">
          <div className="section-badge">
            <FolderGit2 size={14} /> My Work
          </div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Personal projects, technical experiments, and continuous learning software
          </p>
        </div>

        {/* Project Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
          }}
        >
          {projectList.map((project, index) => (
            <div
              key={index}
              className="glass-card glass-card-hover"
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderTop: project.isComingSoon ? '1px dashed var(--border-subtle)' : '1px solid var(--border-subtle)',
                opacity: project.isComingSoon ? 0.85 : 1,
              }}
            >
              <div>
                {/* Header row */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: '0.3rem 0.7rem',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(0, 242, 254, 0.08)',
                      border: '1px solid rgba(0, 242, 254, 0.2)',
                      color: 'var(--accent-cyan)',
                    }}
                  >
                    {project.category}
                  </span>

                  {project.isComingSoon && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '0.25rem 0.6rem',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(168, 85, 247, 0.15)',
                        color: 'var(--accent-violet)',
                        border: '1px solid rgba(168, 85, 247, 0.3)',
                      }}
                    >
                      <Clock size={12} /> Coming Soon
                    </span>
                  )}
                </div>

                <h3 style={{ fontSize: '1.35rem', color: '#ffffff', marginBottom: '0.8rem' }}>
                  {project.title}
                </h3>

                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.8rem' }}>
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontSize: '0.78rem',
                        fontFamily: 'var(--font-code)',
                        padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-subtle)',
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  paddingTop: '1.2rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem', gap: '0.4rem' }}
                  >
                    <Github size={14} /> GitHub Repo
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    className="btn btn-primary"
                    style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem', gap: '0.4rem' }}
                  >
                    <ExternalLink size={14} /> Live View
                  </a>
                )}

                {project.isComingSoon && (
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', fontStyle: 'italic' }}>
                    In Development
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

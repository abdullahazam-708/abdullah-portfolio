import { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'MediScan AI',
    description:
      'A deep learning web app that classifies medical CT scan images (kidney stones, tumors, cysts) using MobileNetV2 with Grad-CAM heatmap visualization and a Flask REST API backend.',
    tags: ['React', 'Python', 'Flask', 'TensorFlow', 'Grad-CAM'],
    github: 'https://github.com/abdullah/mediscan-ai',
    demo: '#',
    featured: true,
    gradient: 'linear-gradient(135deg, #00E5CC22, #00b8e622)',
  },
  {
    id: 2,
    title: 'ShopSphere',
    description:
      'Full-stack e-commerce platform with real-time inventory, Stripe payment integration, admin dashboard, and advanced product search — built with Laravel, Vue.js, and MySQL.',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Stripe', 'Redis'],
    github: 'https://github.com/abdullah/shopsphere',
    demo: '#',
    gradient: 'linear-gradient(135deg, #FF2D2022, #FF8C0022)',
  },
  {
    id: 3,
    title: 'TaskFlow',
    description:
      'Real-time project management SaaS with WebSocket collaboration, Kanban boards, team roles, file attachments, and email notifications — built on Node.js + Socket.io.',
    tags: ['Node.js', 'Express', 'Socket.io', 'React', 'MongoDB'],
    github: 'https://github.com/abdullah/taskflow',
    demo: '#',
    gradient: 'linear-gradient(135deg, #4ade8022, #22d3ee22)',
  },
  {
    id: 4,
    title: 'WanderMate',
    description:
      'Cross-platform Flutter travel app with AI-powered itinerary generation, offline maps, hotel booking integration, and social sharing. 4.8★ on Play Store.',
    tags: ['Flutter', 'Dart', 'Firebase', 'Google Maps API', 'OpenAI'],
    github: 'https://github.com/abdullah/wandermate',
    demo: '#',
    gradient: 'linear-gradient(135deg, #54C5F822, #0284c722)',
  },
  {
    id: 5,
    title: 'RankPilot',
    description:
      'SEO automation SaaS that crawls websites, audits technical issues, tracks keyword rankings, generates automated reports, and provides AI-driven content recommendations.',
    tags: ['Node.js', 'Puppeteer', 'React', 'PostgreSQL', 'OpenAI'],
    github: 'https://github.com/abdullah/rankpilot',
    demo: '#',
    gradient: 'linear-gradient(135deg, #34D39922, #059c6922)',
  },
  {
    id: 6,
    title: 'CryptoLens',
    description:
      'Real-time cryptocurrency dashboard with price alerts, portfolio tracking, sentiment analysis from social feeds, and ML-based trend prediction models.',
    tags: ['React', 'Python', 'WebSocket', 'ML', 'Chart.js'],
    github: 'https://github.com/abdullah/cryptolens',
    demo: '#',
    gradient: 'linear-gradient(135deg, #A78BFA22, #7c3aed22)',
  },
];

function ProjectCard({ project, delay }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className={`project-card glass-card reveal ${project.featured ? 'featured' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`Project: ${project.title}`}
    >
      {/* Top gradient bar */}
      <div className="project-gradient-bar" style={{ background: project.gradient }} aria-hidden="true" />

      {project.featured && (
        <span className="featured-badge">⭐ Featured</span>
      )}

      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>

      {/* Hover-reveal actions */}
      <div className={`project-actions ${hovered ? 'revealed' : ''}`}>
        <a
          href={project.github}
          className="project-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} on GitHub`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          View Code
        </a>
        <a
          href={project.demo}
          className="project-link project-link-demo"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live demo of ${project.title}`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          Live Demo
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  const ref = useIntersectionObserver();

  return (
    <section id="projects" className="section projects-section" ref={ref} aria-labelledby="projects-title">
      <div className="gradient-orb" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(0,229,204,0.05), transparent)', bottom: '-100px', left: '-100px' }} aria-hidden="true" />

      <div className="container">
        <div className="section-header reveal">
          <p className="section-label">What I've Built</p>
          <h2 className="section-title" id="projects-title">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of real-world projects — each one solving a genuine problem with clean architecture and thoughtful UX.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 80} />
          ))}
        </div>

        <div className="projects-cta reveal" style={{ transitionDelay: '480ms' }}>
          <a href="https://github.com/abdullah" target="_blank" rel="noopener noreferrer" className="btn-outline">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Timeline.css';

const timelineItems = [
  {
    type: 'education',
    year: '2019 – 2023',
    title: 'B.Sc. Computer Science',
    organization: 'University of Engineering & Technology',
    description:
      'Graduated with distinction. Core studies in algorithms, data structures, software engineering, machine learning, and distributed systems. Final year project: Deep Learning for Medical Image Classification.',
    icon: '🎓',
    tags: ['Algorithms', 'ML', 'Distributed Systems'],
  },
  {
    type: 'work',
    year: '2022',
    title: 'Junior Full Stack Developer',
    organization: 'TechNova Solutions',
    description:
      'Joined as an intern, promoted within 3 months. Built REST APIs with Laravel & Node.js, developed reusable React components, and implemented SEO improvements that boosted organic traffic by 42%.',
    icon: '💼',
    tags: ['Laravel', 'React', 'Node.js', 'SEO'],
  },
  {
    type: 'work',
    year: '2023',
    title: 'Full Stack Developer',
    organization: 'Digital Orbit Agency',
    description:
      'Led frontend development for 8+ client projects. Architected a multi-tenant SaaS product with real-time collaboration using Socket.io, reducing client onboarding time by 60%.',
    icon: '🚀',
    tags: ['SaaS', 'Socket.io', 'React', 'MySQL'],
  },
  {
    type: 'achievement',
    year: '2023',
    title: 'Flutter Mobile App Published',
    organization: 'Google Play Store — WanderMate',
    description:
      'Designed and published a cross-platform travel app using Flutter & Firebase. Achieved 4.8★ rating with 2,000+ downloads in the first month, featuring AI-powered itinerary generation.',
    icon: '📱',
    tags: ['Flutter', 'Firebase', 'OpenAI API'],
  },
  {
    type: 'work',
    year: '2024',
    title: 'Senior Full Stack Engineer',
    organization: 'Freelance & Remote Consulting',
    description:
      'Transitioned to senior-level consulting, working with startups across the US and EU. Delivered 10+ projects end-to-end — from architecture design to deployment on AWS and Vercel.',
    icon: '🌐',
    tags: ['AWS', 'Vercel', 'Laravel', 'React', 'ML'],
  },
  {
    type: 'achievement',
    year: '2025',
    title: 'Open Source Contributor',
    organization: 'GitHub — 150+ Stars Earned',
    description:
      'Released RankPilot as open-source SEO automation toolkit. Gained traction in the developer community with 150+ GitHub stars and 30+ forks within the first quarter of release.',
    icon: '⭐',
    tags: ['Open Source', 'SEO', 'Node.js'],
  },
];

const typeColors = {
  education: '#00E5CC',
  work: '#60a5fa',
  achievement: '#fbbf24',
};

export default function Timeline() {
  const ref = useIntersectionObserver();

  return (
    <section id="experience" className="section timeline-section" ref={ref} aria-labelledby="experience-title">
      <div className="gradient-orb" style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(96, 165, 250, 0.06), transparent)', top: '20%', right: '-80px' }} aria-hidden="true" />

      <div className="container">
        <div className="section-header reveal">
          <p className="section-label">My Journey</p>
          <h2 className="section-title" id="experience-title">Experience & Milestones</h2>
          <p className="section-subtitle">
            From student to senior engineer — the key moments that shaped my career.
          </p>
        </div>

        {/* Legend */}
        <div className="timeline-legend reveal" style={{ transitionDelay: '100ms' }}>
          {[
            { type: 'education', label: 'Education' },
            { type: 'work', label: 'Work' },
            { type: 'achievement', label: 'Achievement' },
          ].map((l) => (
            <div key={l.type} className="legend-item">
              <span className="legend-dot" style={{ background: typeColors[l.type], boxShadow: `0 0 8px ${typeColors[l.type]}` }} />
              {l.label}
            </div>
          ))}
        </div>

        <div className="timeline">
          {timelineItems.map((item, i) => (
            <div
              key={i}
              className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'} reveal`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Connector dot */}
              <div
                className="timeline-dot"
                style={{ background: typeColors[item.type], boxShadow: `0 0 16px ${typeColors[item.type]}` }}
                aria-hidden="true"
              >
                <span>{item.icon}</span>
              </div>

              {/* Card */}
              <div className="timeline-card glass-card">
                <div className="timeline-card-top">
                  <span className="timeline-year">{item.year}</span>
                  <span
                    className="timeline-type-badge"
                    style={{ color: typeColors[item.type], borderColor: `${typeColors[item.type]}33`, background: `${typeColors[item.type]}11` }}
                  >
                    {item.type}
                  </span>
                </div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-org">{item.organization}</p>
                <p className="timeline-desc">{item.description}</p>
                <div className="timeline-tags">
                  {item.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Center line */}
          <div className="timeline-line" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

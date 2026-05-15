import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './About.css';

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/abdullah',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/abdullah',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:hello@abdullah.dev',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com/abdullah',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
];

const highlights = [
  { icon: '🚀', title: '20+ Projects', desc: 'Shipped to production' },
  { icon: '🌍', title: 'Remote Ready', desc: 'Open to global teams' },
  { icon: '🧠', title: 'ML + SEO', desc: 'Full spectrum skills' },
  { icon: '📱', title: 'Mobile Dev', desc: 'Flutter cross-platform' },
];

export default function About() {
  const ref = useIntersectionObserver();

  return (
    <section id="about" className="section about-section" ref={ref} aria-labelledby="about-title">
      {/* Background elements */}
      <div className="about-bg-grid" aria-hidden="true" />
      <div className="about-orb about-orb-1" aria-hidden="true" />
      <div className="about-orb about-orb-2" aria-hidden="true" />

      <div className="container">
        {/* Section header */}
        <div className="about-header reveal">
          <p className="section-label">Who I Am</p>
          <h2 className="section-title" id="about-title">
            About <span className="about-title-accent">Abdullah</span>
          </h2>
        </div>

        {/* Main grid */}
        <div className="about-main-grid">

          {/* ── LEFT: Photo Column ── */}
          <div className="about-photo-col reveal-left">
            {/* Photo frame */}
            <div className="photo-frame-wrap">
              <div className="photo-outer-ring" aria-hidden="true" />
              <div className="photo-inner-ring" aria-hidden="true" />
              <div className="photo-frame">
                <img
                  src="/avatar.jpg"
                  alt="Abdullah — Full Stack Developer"
                  className="about-photo"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback */}
                <div className="photo-fallback" style={{ display: 'none' }}>
                  <svg width="100" height="100" viewBox="0 0 24 24" fill="var(--accent)" opacity="0.5">
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                  </svg>
                </div>
              </div>

              {/* Status badge */}
              <div className="photo-status-badge">
                <span className="avail-dot" />
                Open to Work
              </div>

              {/* Experience badge */}
              <div className="photo-exp-badge">
                <span className="exp-number">3+</span>
                <span className="exp-label">Years<br/>Exp.</span>
              </div>
            </div>

            {/* Social icons below photo */}
            <div className="about-socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="social-link"
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Info Column ── */}
          <div className="about-info-col reveal-right">

            {/* Greeting */}
            <div className="about-greeting">
              <span className="greeting-wave">👋</span>
              <span className="greeting-text">Hey there, I'm</span>
            </div>
            <h3 className="about-name">Abdullah</h3>
            <p className="about-tagline">
              <span className="tagline-bracket">&lt;</span>
              Full Stack Developer & Problem Solver
              <span className="tagline-bracket">/&gt;</span>
            </p>

            {/* Bio paragraphs */}
            <div className="about-bio">
              <p>
                I'm a passionate engineer from <strong>🇵🇰 Pakistan</strong> who loves turning complex
                ideas into clean, scalable digital products. With 3+ years of hands-on experience,
                I work across the full stack — from <strong>React</strong> frontends to
                <strong> Laravel & Node.js</strong> APIs, <strong>Flutter</strong> mobile apps,
                and <strong>ML-powered</strong> systems.
              </p>
              <p>
                I obsess over code quality, user experience, and performance. Whether it's a startup MVP
                or an enterprise-grade platform, I bring the same level of care, creativity, and
                engineering rigour to every project.
              </p>
            </div>

            {/* Highlight cards */}
            <div className="about-highlights">
              {highlights.map((h) => (
                <div key={h.title} className="highlight-card">
                  <span className="highlight-icon">{h.icon}</span>
                  <div>
                    <p className="highlight-title">{h.title}</p>
                    <p className="highlight-desc">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Info rows */}
            <div className="about-info-rows">
              <div className="info-row">
                <span className="info-key">Location</span>
                <span className="info-val">Pakistan — Remote Worldwide 🌐</span>
              </div>
              <div className="info-row">
                <span className="info-key">Education</span>
                <span className="info-val">B.Sc. Computer Science 🎓</span>
              </div>
              <div className="info-row">
                <span className="info-key">Languages</span>
                <span className="info-val">English, Urdu, Arabic</span>
              </div>
              <div className="info-row">
                <span className="info-key">Status</span>
                <span className="info-val available">
                  <span className="avail-dot" /> Available for hire
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="about-ctas">
              <a
                href="#contact"
                className="btn-primary"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                Let's Talk
              </a>
              <a href="/resume.pdf" className="btn-outline" download>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download CV
              </a>
            </div>
          </div>
        </div>

        {/* ── Bottom Stats Bar ── */}
        <div className="about-stats-bar reveal" style={{ transitionDelay: '200ms' }}>
          {[
            { value: '3+', label: 'Years of Experience', icon: '⏱️' },
            { value: '20+', label: 'Projects Shipped', icon: '🚀' },
            { value: '6+', label: 'Tech Domains', icon: '💡' },
            { value: '150+', label: 'GitHub Stars', icon: '⭐' },
            { value: '100%', label: 'Client Satisfaction', icon: '🎯' },
          ].map((stat, i) => (
            <div key={i} className="stats-bar-item">
              <span className="stats-icon">{stat.icon}</span>
              <span className="stats-value">{stat.value}</span>
              <span className="stats-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

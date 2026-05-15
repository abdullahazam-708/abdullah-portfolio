import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Skills.css';

const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: '🎨',
    color: '#61DAFB',
    skills: [
      { name: 'React', level: 92, icon: '⚛️' },
      { name: 'JavaScript', level: 90, icon: '🟨' },
      { name: 'HTML & CSS', level: 95, icon: '🌐' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: '⚙️',
    color: '#FF2D20',
    skills: [
      { name: 'Laravel', level: 88, icon: '🔴' },
      { name: 'Node.js', level: 85, icon: '🟢' },
      { name: 'Express.js', level: 84, icon: '🚂' },
      { name: 'REST APIs', level: 90, icon: '🔗' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    icon: '📱',
    color: '#54C5F8',
    skills: [
      { name: 'Flutter', level: 80, icon: '🦋' },
      { name: 'Dart', level: 78, icon: '🎯' },
    ],
  },
  {
    id: 'languages',
    label: 'Languages',
    icon: '💻',
    color: '#F89820',
    skills: [
      { name: 'Java', level: 82, icon: '☕' },
      { name: 'C++', level: 75, icon: '⚡' },
      { name: 'Python', level: 85, icon: '🐍' },
    ],
  },
  {
    id: 'aiml',
    label: 'AI / ML',
    icon: '🧠',
    color: '#A78BFA',
    skills: [
      { name: 'Machine Learning', level: 78, icon: '🤖' },
      { name: 'TensorFlow', level: 72, icon: '🔬' },
      { name: 'Data Analysis', level: 80, icon: '📊' },
    ],
  },
  {
    id: 'seo',
    label: 'SEO & Growth',
    icon: '📈',
    color: '#34D399',
    skills: [
      { name: 'Technical SEO', level: 86, icon: '🔍' },
      { name: 'Core Web Vitals', level: 83, icon: '⚡' },
      { name: 'Analytics', level: 80, icon: '📉' },
    ],
  },
];

function SkillCard({ category, delay }) {
  return (
    <div className="skill-card glass-card reveal" style={{ transitionDelay: `${delay}ms` }}>
      <div className="skill-card-header">
        <span className="skill-category-icon">{category.icon}</span>
        <div>
          <h3 className="skill-category-title">{category.label}</h3>
          <span className="skill-count">{category.skills.length} skills</span>
        </div>
      </div>

      <div className="skill-list">
        {category.skills.map((skill) => (
          <div key={skill.name} className="skill-item">
            <div className="skill-item-header">
              <span className="skill-name">
                <span className="skill-emoji">{skill.icon}</span>
                {skill.name}
              </span>
              <span className="skill-percent" style={{ color: category.color }}>{skill.level}%</span>
            </div>
            <div className="skill-bar-track">
              <div
                className="skill-bar-fill"
                style={{ '--fill': `${skill.level}%`, '--color': category.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useIntersectionObserver();

  return (
    <section id="skills" className="section skills-section" ref={ref} aria-labelledby="skills-title">
      {/* Background decoration */}
      <div className="gradient-orb" style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(0,229,204,0.06), transparent)', top: '10%', right: '-100px' }} aria-hidden="true" />

      <div className="container">
        <div className="section-header reveal">
          <p className="section-label">What I Know</p>
          <h2 className="section-title" id="skills-title">My Technical Arsenal</h2>
          <p className="section-subtitle">
            A curated set of technologies I use to build performant, scalable, and beautiful products.
          </p>
        </div>

        {/* Tech Pill Showcase */}
        <div className="tech-pill-row reveal" style={{ transitionDelay: '100ms' }}>
          {['React', 'Laravel', 'Node.js', 'Flutter', 'Express', 'Java', 'C++', 'Python', 'TensorFlow', 'MySQL', 'MongoDB', 'Git', 'Docker', 'Firebase'].map((tech) => (
            <span key={tech} className="tech-pill">{tech}</span>
          ))}
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.id} category={cat} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Contact.css';

const contactLinks = [
  {
    label: 'GitHub',
    value: 'github.com/abdullah',
    href: 'https://github.com/abdullah',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
    color: '#e8f4f8',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/abdullah',
    href: 'https://linkedin.com/in/abdullah',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    color: '#0a66c2',
  },
  {
    label: 'Email',
    value: 'hello@abdullah.dev',
    href: 'mailto:hello@abdullah.dev',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    color: '#00E5CC',
  },
];

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const ref = useIntersectionObserver();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate async send (replace with real API call)
    await new Promise((r) => setTimeout(r, 1800));
    setStatus('success');
    setForm(initialForm);
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section id="contact" className="section contact-section" ref={ref} aria-labelledby="contact-title">
      <div className="gradient-orb" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(0,229,204,0.07), transparent)', top: '-100px', left: '50%', transform: 'translateX(-50%)' }} aria-hidden="true" />

      <div className="container">
        <div className="contact-header reveal">
          <p className="section-label">Let's Connect</p>
          <h2 className="section-title" id="contact-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project in mind or just want to chat tech? My inbox is always open.
            I'll get back to you within 24 hours.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info reveal-left" style={{ transitionDelay: '100ms' }}>
            <div className="contact-info-card glass-card">
              <h3 className="contact-info-title">
                Let's build something <span className="text-accent">amazing</span> together
              </h3>
              <p className="contact-info-desc">
                Whether it's a startup MVP, a complex enterprise system, a Flutter mobile app,
                or an ML-powered solution — I bring the full stack to the table.
              </p>

              <div className="contact-links">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="contact-link-item"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label}: ${link.value}`}
                  >
                    <div className="contact-link-icon" style={{ color: link.color }}>
                      {link.icon}
                    </div>
                    <div className="contact-link-text">
                      <span className="contact-link-label">{link.label}</span>
                      <span className="contact-link-value">{link.value}</span>
                    </div>
                    <svg className="contact-link-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m9 18 6-6-6-6"/>
                    </svg>
                  </a>
                ))}
              </div>

              <div className="contact-availability">
                <span className="avail-dot" />
                <span>Currently available for freelance & full-time roles</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap reveal-right" style={{ transitionDelay: '200ms' }}>
            <form
              className="contact-form glass-card"
              onSubmit={handleSubmit}
              aria-label="Contact form"
              noValidate
            >
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    className="form-input"
                    placeholder="John Smith"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className="form-input"
                    placeholder="john@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  className="form-input"
                  placeholder="Project Collaboration / Hire / Just Saying Hi"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input form-textarea"
                  placeholder="Tell me about your project, timeline, and budget — or just say hi!"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                id="submit-contact-btn"
                className={`btn-primary form-submit ${status === 'sending' ? 'sending' : ''} ${status === 'success' ? 'success' : ''}`}
                disabled={status === 'sending' || status === 'success'}
              >
                {status === 'idle' && (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                    Send Message
                  </>
                )}
                {status === 'sending' && (
                  <>
                    <span className="spinner" />
                    Sending…
                  </>
                )}
                {status === 'success' && (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    Message Sent!
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

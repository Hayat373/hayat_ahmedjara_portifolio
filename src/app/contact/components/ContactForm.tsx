'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit handler — connect to backend/email service here
    setSubmitted(true);
  };

  const inputStyle = (name: string) => ({
    background: focused === name ? 'rgba(0, 229, 255, 0.04)' : 'rgba(10, 22, 40, 0.8)',
    border: `1px solid ${focused === name ? 'rgba(0, 229, 255, 0.4)' : 'rgba(0, 229, 255, 0.1)'}`,
    color: 'var(--foreground)',
    borderRadius: '0.75rem',
    padding: '0.875rem 1rem',
    width: '100%',
    fontSize: '0.9375rem',
    outline: 'none',
    transition: 'border-color 0.2s ease, background 0.2s ease',
    fontFamily: 'var(--font-sans)',
  });

  return (
    <section
      className="py-16 px-6 md:px-12 relative"
      style={{ borderTop: '1px solid rgba(0, 229, 255, 0.06)' }}
    >
      {/* Atmospheric glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(0, 229, 255, 0.04) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-10 text-center">
          <h2
            className="font-display text-section-heading font-semibold tracking-tight mb-3"
            style={{ color: 'var(--foreground)' }}
          >
            Send a Message
          </h2>
          <p className="text-base" style={{ color: 'var(--muted-foreground)' }}>
            I typically respond within 24 hours.
          </p>
        </div>

        {submitted ? (
          /* Success state */
          <div
            className="rounded-2xl p-12 text-center"
            style={{
              background: 'rgba(34, 197, 94, 0.05)',
              border: '1px solid rgba(34, 197, 94, 0.2)',
            }}
          >
            <div className="text-5xl mb-4">✅</div>
            <h3 className="font-display text-2xl font-semibold mb-3" style={{ color: 'var(--foreground)' }}>
              Message Sent!
            </h3>
            <p style={{ color: 'var(--muted-foreground)' }}>
              Thanks for reaching out, {form.name}. I&apos;ll get back to you at {form.email} soon.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({ name: '', email: '', subject: '', message: '' });
              }}
              className="mt-6 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: 'rgba(0, 229, 255, 0.08)',
                border: '1px solid rgba(0, 229, 255, 0.2)',
                color: 'var(--primary)',
              }}
            >
              Send Another
            </button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit}>
            <div
              className="rounded-2xl p-6 md:p-8"
              style={{
                background: 'var(--card)',
                border: '1px solid rgba(0, 229, 255, 0.08)',
              }}
            >
              {/* Terminal header bar */}
              <div
                className="flex items-center gap-2 mb-8 pb-4"
                style={{ borderBottom: '1px solid rgba(0, 229, 255, 0.06)' }}
              >
                <div className="w-3 h-3 rounded-full" style={{ background: '#EF4444' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#F59E0B' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#22C55E' }} />
                <span
                  className="ml-3 text-xs font-mono"
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  contact_terminal.sh
                </span>
                <span
                  className="ml-auto text-xs font-mono animate-pulse-glow"
                  style={{ color: 'var(--primary)' }}
                >
                  ● ONLINE
                </span>
              </div>

              <div className="flex flex-col gap-5">
                {/* Name + Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-widest mb-2"
                      style={{ color: 'var(--muted-foreground)' }}
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Abebe Girma"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      style={inputStyle('name')}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-widest mb-2"
                      style={{ color: 'var(--muted-foreground)' }}
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="abebe@company.com"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      style={inputStyle('email')}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ color: 'var(--muted-foreground)' }}
                  >
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    onFocus={() => setFocused('subject')}
                    onBlur={() => setFocused(null)}
                    style={{
                      ...inputStyle('subject'),
                      cursor: 'pointer',
                    }}
                  >
                    <option value="" disabled style={{ background: '#060F1E' }}>Select a topic...</option>
                    <option value="hire" style={{ background: '#060F1E' }}>💼 Hiring / Job Opportunity</option>
                    <option value="collaborate" style={{ background: '#060F1E' }}>🤝 Research Collaboration</option>
                    <option value="project" style={{ background: '#060F1E' }}>🚀 Project Discussion</option>
                    <option value="cv" style={{ background: '#060F1E' }}>👁️ Computer Vision Consulting</option>
                    <option value="llm" style={{ background: '#060F1E' }}>🧠 LLM / AI Consulting</option>
                    <option value="other" style={{ background: '#060F1E' }}>💬 Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ color: 'var(--muted-foreground)' }}
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project, opportunity, or question..."
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    style={{
                      ...inputStyle('message'),
                      resize: 'vertical',
                      minHeight: '120px',
                    }}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-3 transition-all duration-300 group glow-cyan"
                  style={{
                    background: 'var(--primary)',
                    color: 'var(--primary-foreground)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = '#00CCE6';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'var(--primary)';
                  }}
                >
                  <Icon name="PaperAirplaneIcon" size={18} />
                  Send Message
                  <Icon name="ArrowRightIcon" size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-xs text-center" style={{ color: 'var(--muted-foreground)' }}>
                  Or reach me directly at{' '}
                  <a href="mailto:hayahmam3@gmail.com" style={{ color: 'var(--primary)' }}>
                    hayahmam3@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
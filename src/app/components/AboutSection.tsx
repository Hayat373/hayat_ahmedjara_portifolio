'use client';

import React, { useEffect, useRef } from 'react';

const stats = [
  { value: '3+', label: 'Years Building AI' },
  { value: '8+', label: 'Projects Shipped' },
  { value: '5', label: 'CV Systems Built' },
  { value: '1st', label: 'AI Competition Win' },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-item').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-6 md:px-12 overflow-hidden"
      style={{ borderTop: '1px solid rgba(0, 229, 255, 0.06)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 80% 50%, rgba(123, 97, 255, 0.04) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

          {/* Left: Big statement */}
          <div className="flex-1">
            <div
              className="reveal-item inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-8"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                background: 'rgba(0, 229, 255, 0.06)',
                border: '1px solid rgba(0, 229, 255, 0.15)',
                color: 'var(--primary)',
              }}
            >
              About Me
            </div>

            <h2
              className="reveal-item font-display text-section-heading font-semibold tracking-tight mb-6"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                color: 'var(--foreground)',
              }}
            >
              Building AI that
              <br />
              <span style={{ color: 'var(--primary)' }}>sees</span>,{' '}
              <span style={{ color: '#A78BFA' }}>understands</span>,
              <br />
              and <span style={{ color: 'var(--primary)' }}>reasons</span>.
            </h2>

            <p
              className="reveal-item text-lg leading-relaxed mb-8"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                color: 'var(--muted-foreground)',
                maxWidth: '520px',
              }}
            >
              BSc Software Engineering student (AI Stream) at Addis Ababa University,
              with hands-on research experience at iCog Labs and SSG. I build
              real-time computer vision systems, fine-tune large language models,
              and design multi-agent AI architectures — all with a focus on
              African context and global standards.
            </p>

            <div
              className="reveal-item flex items-center gap-3 px-5 py-3 rounded-xl"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                background: 'rgba(212, 175, 55, 0.06)',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                display: 'inline-flex',
              }}
            >
              <span className="text-xl">🏆</span>
              <div>
                <p className="text-sm font-semibold" style={{ color: '#D4AF37' }}>1st Place Winner</p>
                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>AI-Driven Cyber Solution Competition</p>
              </div>
            </div>
          </div>

          {/* Right: Stats grid */}
          <div className="flex-1 w-full">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="reveal-item card-glass gradient-border-cyan rounded-2xl p-6"
                  style={{
                    opacity: 0,
                    transform: 'translateY(20px)',
                    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <p
                    className="font-display text-4xl font-bold mb-2"
                    style={{ color: 'var(--primary)' }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Education card */}
            <div
              className="reveal-item card-glass-violet rounded-2xl p-6 mt-4"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(123, 97, 255, 0.15)' }}
                >
                  <span className="text-lg">🎓</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#A78BFA' }}>Currently</p>
                  <p className="font-semibold text-sm" style={{ color: 'var(--foreground)' }}>
                    BSc Software Engineering (AI Stream)
                  </p>
                  <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
                    Addis Ababa University · 2022 – 2027
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
'use client';

import React, { useEffect, useRef } from 'react';

const experiences = [
  {
    type: 'work',
    title: 'AI Research Intern',
    org: 'iCog Labs',
    location: 'Addis Ababa, Ethiopia',
    period: '2024 – Present',
    desc: 'Researching and implementing computer vision systems. Developed real-time object detection and depth estimation pipelines using YOLO11 and Depth-Anything V2.',
    tech: ['Computer Vision', 'YOLO11', 'PyTorch'],
    color: 'var(--primary)',
    icon: '🏢',
  },
  {
    type: 'work',
    title: 'AI Engineer Intern — Space Weather',
    org: 'SSG (Space Science & Geospatial Institute)',
    location: 'Addis Ababa, Ethiopia',
    period: '2024',
    desc: 'Applied machine learning models to space weather prediction tasks. Built data pipelines for satellite telemetry analysis.',
    tech: ['ML', 'Data Pipelines', 'Python'],
    color: '#A78BFA',
    icon: '🛰️',
  },
  {
    type: 'education',
    title: 'BSc Software Engineering — AI Stream',
    org: 'Addis Ababa University',
    location: 'Addis Ababa, Ethiopia',
    period: 'Sep 2022 – Jun 2027',
    desc: 'Specializing in AI and Machine Learning. Coursework includes deep learning, computer vision, NLP, and distributed systems.',
    tech: ['AI/ML', 'Deep Learning', 'Software Engineering'],
    color: '#22C55E',
    icon: '🎓',
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.exp-reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateX(0)';
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 md:px-12 relative overflow-hidden"
      style={{
        background: 'rgba(6, 15, 30, 0.4)',
        borderTop: '1px solid rgba(0, 229, 255, 0.06)',
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16">
          <div
            className="exp-reveal inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
            style={{
              opacity: 0,
              transform: 'translateX(-20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              background: 'rgba(0, 229, 255, 0.06)',
              border: '1px solid rgba(0, 229, 255, 0.15)',
              color: 'var(--primary)',
            }}
          >
            Experience & Education
          </div>
          <h2
            className="exp-reveal font-display text-section-heading font-semibold tracking-tight"
            style={{
              opacity: 0,
              transform: 'translateX(-20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              color: 'var(--foreground)',
            }}
          >
            My Journey
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-6 md:left-8 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, var(--primary), rgba(123, 97, 255, 0.3), transparent)' }}
          />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className="exp-reveal relative pl-16 md:pl-24"
                style={{
                  opacity: 0,
                  transform: 'translateX(-20px)',
                  transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* Timeline node */}
                <div
                  className="absolute left-4 md:left-5 top-6 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{
                    background: 'var(--background)',
                    border: `2px solid ${exp.color}`,
                    boxShadow: `0 0 12px ${exp.color}60`,
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: exp.color }}
                  />
                </div>

                {/* Card */}
                <div
                  className="card-glass rounded-2xl p-6"
                  style={{ borderLeft: `2px solid ${exp.color}30` }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{exp.icon}</span>
                      <div>
                        <h3 className="font-semibold" style={{ color: 'var(--foreground)' }}>
                          {exp.title}
                        </h3>
                        <p className="text-sm mt-0.5" style={{ color: exp.color }}>
                          {exp.org}
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                          {exp.location}
                        </p>
                      </div>
                    </div>
                    <span
                      className="text-xs font-mono px-3 py-1 rounded-full whitespace-nowrap self-start"
                      style={{
                        background: `${exp.color}10`,
                        border: `1px solid ${exp.color}25`,
                        color: exp.color,
                      }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted-foreground)' }}>
                    {exp.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className="tech-badge">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
'use client';

import React, { useEffect, useRef } from 'react';

const skillGroups = [
  {
    category: 'Computer Vision',
    color: 'var(--primary)',
    skills: ['YOLO11', 'Depth-Anything V2', 'OpenCV', 'Multi-Camera Tracking', '3D Pose Estimation', 'Thermal Imaging'],
    level: 90,
  },
  {
    category: 'LLMs & Gen AI',
    color: '#A78BFA',
    skills: ['RAG', 'LoRA Fine-tuning', 'Multi-Agent Systems', 'Prompt Engineering', 'LangChain'],
    level: 85,
  },
  {
    category: 'ML Foundations',
    color: '#22C55E',
    skills: ['Supervised Learning', 'Unsupervised Learning', 'Recommender Systems', 'Neural Networks'],
    level: 80,
  },
  {
    category: 'Frameworks',
    color: '#F59E0B',
    skills: ['PyTorch', 'TensorFlow', 'Ultralytics', 'Gradio', 'Hugging Face', 'Python'],
    level: 92,
  },
];

const certifications = [
  { name: 'Coursera ML Specialization', issuer: 'Andrew Ng · Coursera', icon: '📜' },
  { name: 'AI UNIPOD Program', issuer: 'iCog Labs · Ethiopia', icon: '🤖' },
  { name: '1st Place — AI Cyber Competition', issuer: 'National Award', icon: '🏆' },
  { name: 'Tech Mentors Volunteer', issuer: 'Community Program', icon: '🌍' },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 100);
            });
            // Animate bars
            barsRef.current.forEach((bar, i) => {
              if (bar) {
                setTimeout(() => {
                  bar.style.transform = 'scaleX(1)';
                }, 300 + i * 150);
              }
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
      className="py-24 px-6 md:px-12 relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(0, 229, 255, 0.06)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 70% 30%, rgba(123, 97, 255, 0.05) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16">
          <div
            className="skill-reveal inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              background: 'rgba(0, 229, 255, 0.06)',
              border: '1px solid rgba(0, 229, 255, 0.15)',
              color: 'var(--primary)',
            }}
          >
            Skills & Certifications
          </div>
          <h2
            className="skill-reveal font-display text-section-heading font-semibold tracking-tight"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              color: 'var(--foreground)',
            }}
          >
            Technical Arsenal
          </h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {skillGroups.map((group, i) => (
            <div
              key={i}
              className="skill-reveal card-glass gradient-border-cyan rounded-2xl p-6"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm" style={{ color: group.color }}>
                  {group.category}
                </h3>
                <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>
                  {group.level}%
                </span>
              </div>

              {/* Progress bar */}
              <div
                className="w-full h-0.5 mb-5 rounded-full overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              >
                <div
                  ref={(el) => { barsRef.current[i] = el; }}
                  className="h-full rounded-full"
                  style={{
                    width: `${group.level}%`,
                    background: `linear-gradient(90deg, ${group.color}, rgba(255,255,255,0.3))`,
                    transform: 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
              </div>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: `${group.color}12`,
                      border: `1px solid ${group.color}25`,
                      color: group.color,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div>
          <p
            className="skill-reveal text-xs uppercase tracking-widest font-semibold mb-6"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              color: 'var(--muted-foreground)',
            }}
          >
            Certifications & Recognition
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="skill-reveal card-glass rounded-xl p-5 flex flex-col gap-3"
                style={{
                  opacity: 0,
                  transform: 'translateY(20px)',
                  transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <span className="text-2xl">{cert.icon}</span>
                <div>
                  <p className="text-sm font-semibold leading-tight" style={{ color: 'var(--foreground)' }}>
                    {cert.name}
                  </p>
                  <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
                    {cert.issuer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
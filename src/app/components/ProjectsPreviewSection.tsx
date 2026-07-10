'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const cvProjects = [
  {
    title: 'Depth-Aware Detection',
    desc: 'Real-time object detection with metric depth estimation',
    tech: ['YOLO11', 'Depth-Anything V2'],
    color: 'var(--primary)',
    icon: '👁️',
  },
  {
    title: 'Multi-Camera Tracking',
    desc: 'Persistent object tracking across multiple camera views',
    tech: ['YOLO11', 'ByteTrack'],
    color: '#A78BFA',
    icon: '📡',
  },
  {
    title: 'Fall Detection System',
    desc: 'Real-time safety monitoring for elderly care facilities',
    tech: ['YOLO11 Pose', 'OpenCV'],
    color: '#22C55E',
    icon: '🛡️',
  },
];

const llmProjects = [
  {
    title: 'Ethiopian AI Assistant',
    desc: 'RAG-based assistant with persistent memory for Ethiopian knowledge domains',
    tech: ['RAG', 'Gradio', 'LangChain'],
    color: 'var(--primary)',
    icon: '🇪🇹',
  },
  {
    title: 'Multi-Agent Research System',
    desc: 'Collaborative agent system: Researcher + Writer + Critic working in concert',
    tech: ['Multi-Agent', 'LangChain'],
    color: '#A78BFA',
    icon: '🧠',
  },
];

export default function ProjectsPreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.proj-reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 md:px-12 relative overflow-hidden"
      style={{ background: 'rgba(6, 15, 30, 0.5)', borderTop: '1px solid rgba(0, 229, 255, 0.06)' }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at 20% 50%, rgba(0, 229, 255, 0.03) 0%, transparent 60%)',
      }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div
              className="proj-reveal inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                background: 'rgba(0, 229, 255, 0.06)',
                border: '1px solid rgba(0, 229, 255, 0.15)',
                color: 'var(--primary)',
              }}
            >
              Featured Projects
            </div>
            <h2
              className="proj-reveal font-display text-section-heading font-semibold tracking-tight"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                color: 'var(--foreground)',
              }}
            >
              What I&apos;ve Built
            </h2>
          </div>
          <Link
            href="/computer-vision-projects"
            className="proj-reveal inline-flex items-center gap-2 text-sm font-semibold group"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              color: 'var(--primary)',
            }}
          >
            All CV Projects
            <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* CV Projects */}
        <div className="mb-12">
          <p className="proj-reveal text-xs uppercase tracking-widest font-semibold mb-6"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              color: 'var(--muted-foreground)',
            }}
          >
            Computer Vision
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cvProjects.map((proj, i) => (
              <div
                key={i}
                className="proj-reveal project-card-hover card-glass gradient-border-cyan rounded-2xl p-6"
                style={{
                  opacity: 0,
                  transform: 'translateY(20px)',
                  transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="text-3xl mb-4">{proj.icon}</div>
                <h3 className="font-semibold mb-2" style={{ color: 'var(--foreground)' }}>{proj.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted-foreground)' }}>{proj.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {proj.tech.map((t) => (
                    <span key={t} className="tech-badge">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* LLM Projects */}
        <div>
          <p className="proj-reveal text-xs uppercase tracking-widest font-semibold mb-6"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              color: 'var(--muted-foreground)',
            }}
          >
            LLM & Generative AI
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {llmProjects.map((proj, i) => (
              <div
                key={i}
                className="proj-reveal project-card-hover card-glass-violet rounded-2xl p-6"
                style={{
                  opacity: 0,
                  transform: 'translateY(20px)',
                  transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="text-3xl mb-4">{proj.icon}</div>
                <h3 className="font-semibold mb-2" style={{ color: 'var(--foreground)' }}>{proj.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted-foreground)' }}>{proj.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {proj.tech.map((t) => (
                    <span key={t} className="tech-badge-violet">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
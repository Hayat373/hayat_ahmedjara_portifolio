'use client';

import React, { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// ─── Data ────────────────────────────────────────────────────────────────────

const cvSkills = [
  { name: 'YOLO11', level: 95 },
  { name: 'Depth-Anything V2', level: 88 },
  { name: 'OpenCV', level: 92 },
  { name: 'Multi-Camera Tracking', level: 85 },
  { name: '3D Pose Estimation', level: 87 },
  { name: 'Thermal Imaging', level: 80 },
  { name: 'ByteTrack', level: 83 },
  { name: 'Object Detection', level: 96 },
];

const llmSkills = [
  { name: 'RAG Systems', level: 90 },
  { name: 'LoRA Fine-tuning', level: 85 },
  { name: 'Multi-Agent Systems', level: 82 },
  { name: 'Prompt Engineering', level: 93 },
  { name: 'LangChain', level: 88 },
  { name: 'Vector Databases', level: 80 },
  { name: 'TinyLlama / LLMs', level: 84 },
  { name: 'Gradio', level: 91 },
];

const frameworkTools = [
  { name: 'PyTorch', icon: '🔥', color: '#EF4444' },
  { name: 'TensorFlow', icon: '🧠', color: '#F59E0B' },
  { name: 'Ultralytics', icon: '⚡', color: '#00E5FF' },
  { name: 'Hugging Face', icon: '🤗', color: '#F59E0B' },
  { name: 'LangChain', icon: '🔗', color: '#22C55E' },
  { name: 'Gradio', icon: '🎛️', color: '#A78BFA' },
  { name: 'Python', icon: '🐍', color: '#22C55E' },
  { name: 'OpenCV', icon: '👁️', color: '#00E5FF' },
  { name: 'FastAPI', icon: '🚀', color: '#22C55E' },
  { name: 'NumPy', icon: '📐', color: '#A78BFA' },
  { name: 'Pandas', icon: '🐼', color: '#F59E0B' },
  { name: 'Matplotlib', icon: '📊', color: '#EF4444' },
];

const badges = [
  {
    id: 'ml-spec',
    title: 'ML Specialization',
    issuer: 'Andrew Ng · Coursera',
    icon: '📜',
    color: '#00E5FF',
    year: '2024',
    description: 'Supervised, Unsupervised & Reinforcement Learning — 3-course deep dive.',
    tag: 'Certification',
  },
  {
    id: 'unipod',
    title: 'AI UNIPOD Program',
    issuer: 'iCog Labs · Ethiopia',
    icon: '🤖',
    color: '#A78BFA',
    year: '2023',
    description: 'Intensive AI research program at Ethiopia\'s leading AI lab.',
    tag: 'Program',
  },
  {
    id: 'cyber-win',
    title: '1st Place — AI Cyber Competition',
    issuer: 'National Award · Ethiopia',
    icon: '🏆',
    color: '#F59E0B',
    year: '2024',
    description: 'Won first place in the AI-Driven Cyber Solution national competition.',
    tag: 'Achievement',
  },
  {
    id: 'mentor',
    title: 'Tech Mentors Volunteer',
    issuer: 'Community Program',
    icon: '🌍',
    color: '#22C55E',
    year: '2023',
    description: 'Mentored aspiring engineers in AI and software development fundamentals.',
    tag: 'Volunteer',
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const barRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>{name}</span>
        <span className="text-xs font-mono" style={{ color }}>{level}%</span>
      </div>
      <div
        className="w-full h-1.5 rounded-full overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.05)' }}
      >
        <div
          ref={barRef}
          className="h-full rounded-full"
          style={{
            width: animated ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${color}, ${color}80)`,
            transition: `width 1.4s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
            boxShadow: `0 0 8px ${color}60`,
          }}
        />
      </div>
    </div>
  );
}

function BadgeCard({ badge, index }: { badge: typeof badges[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background: hovered
          ? `linear-gradient(135deg, rgba(6,15,30,0.95) 0%, ${badge.color}08 100%)`
          : 'rgba(6, 15, 30, 0.7)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: `1px solid ${hovered ? badge.color + '35' : 'rgba(0,229,255,0.08)'}`,
        boxShadow: hovered ? `0 20px 60px ${badge.color}18, 0 0 0 1px ${badge.color}15` : 'none',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${badge.color}60, transparent)`,
          opacity: hovered ? 1 : 0.4,
          transition: 'opacity 0.3s ease',
        }}
      />

      <div className="p-6">
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{
              background: `${badge.color}12`,
              border: `1px solid ${badge.color}25`,
            }}
          >
            {badge.icon}
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span
              className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
              style={{
                background: `${badge.color}12`,
                border: `1px solid ${badge.color}25`,
                color: badge.color,
              }}
            >
              {badge.tag}
            </span>
            <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>
              {badge.year}
            </span>
          </div>
        </div>

        <h3 className="font-semibold text-sm leading-snug mb-1.5" style={{ color: 'var(--foreground)' }}>
          {badge.title}
        </h3>
        <p className="text-xs mb-3 font-medium" style={{ color: badge.color }}>
          {badge.issuer}
        </p>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
          {badge.description}
        </p>
      </div>

      {/* Hover glow corner */}
      <div
        className="absolute bottom-0 right-0 w-24 h-24 pointer-events-none"
        style={{
          background: `radial-gradient(circle at bottom right, ${badge.color}15, transparent 70%)`,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }}
      />
    </div>
  );
}

function FrameworkPill({ tool, index }: { tool: typeof frameworkTools[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl cursor-default"
      style={{
        background: hovered ? `${tool.color}12` : 'rgba(255,255,255,0.03)',
        border: `1px solid ${hovered ? tool.color + '35' : 'rgba(255,255,255,0.06)'}`,
        boxShadow: hovered ? `0 0 20px ${tool.color}20` : 'none',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: hovered ? 'scale(1.04)' : 'scale(1)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span className="text-base">{tool.icon}</span>
      <span
        className="text-sm font-medium"
        style={{ color: hovered ? tool.color : 'var(--foreground)' }}
      >
        {tool.name}
      </span>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function SkillsPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Header />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-16 px-6 md:px-12 overflow-hidden">
        {/* Background blobs */}
        <div
          className="absolute top-0 left-1/4 w-96 h-96 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0,229,255,0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute top-20 right-1/4 w-80 h-80 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(123,97,255,0.08) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />

        {/* Grid bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 fade-up stagger-1"
            style={{
              background: 'rgba(0,229,255,0.06)',
              border: '1px solid rgba(0,229,255,0.15)',
              color: 'var(--primary)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: 'var(--primary)', animation: 'pulse-glow 2s ease-in-out infinite' }}
            />
            Expertise Grid
          </div>

          <h1
            className="font-display text-hero-md font-semibold tracking-tight mb-4 fade-up stagger-2"
            style={{ color: 'var(--foreground)' }}
          >
            Skills &{' '}
            <span className="glow-text-cyan" style={{ color: 'var(--primary)' }}>
              Certifications
            </span>
          </h1>

          <p
            className="text-base max-w-xl leading-relaxed fade-up stagger-3"
            style={{ color: 'var(--muted-foreground)' }}
          >
            A full-stack AI toolkit — from real-time computer vision pipelines to fine-tuned language models, built and battle-tested in production.
          </p>
        </div>
      </section>

      {/* ── Main Grid ────────────────────────────────────────────────────── */}
      <section
        ref={sectionRef}
        className="py-8 px-6 md:px-12 pb-24"
        style={{ borderTop: '1px solid rgba(0,229,255,0.06)' }}
      >
        <div className="max-w-7xl mx-auto">

          {/* Bento grid — asymmetric layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-4">

            {/* ── CV Skills card — spans 5 cols ── */}
            <div
              className="lg:col-span-5 rounded-2xl p-6 relative overflow-hidden"
              style={{
                background: 'rgba(6,15,30,0.7)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(0,229,255,0.12)',
              }}
            >
              {/* Corner glow */}
              <div
                className="absolute top-0 right-0 w-40 h-40 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at top right, rgba(0,229,255,0.1), transparent 70%)',
                }}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">👁️</span>
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: 'var(--primary)' }}
                  >
                    Computer Vision
                  </span>
                </div>
                <p className="text-xs mb-6" style={{ color: 'var(--muted-foreground)' }}>
                  Real-time detection, depth estimation & tracking
                </p>
                <div className="flex flex-col gap-4">
                  {cvSkills.map((skill, i) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color="var(--primary)"
                      delay={inView ? i * 80 : 99999}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* ── LLM Skills card — spans 4 cols ── */}
            <div
              className="lg:col-span-4 rounded-2xl p-6 relative overflow-hidden"
              style={{
                background: 'rgba(6,15,30,0.7)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(123,97,255,0.12)',
              }}
            >
              <div
                className="absolute top-0 right-0 w-40 h-40 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at top right, rgba(123,97,255,0.1), transparent 70%)',
                }}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">🧠</span>
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: '#A78BFA' }}
                  >
                    LLMs & Gen AI
                  </span>
                </div>
                <p className="text-xs mb-6" style={{ color: 'var(--muted-foreground)' }}>
                  RAG, fine-tuning & multi-agent orchestration
                </p>
                <div className="flex flex-col gap-4">
                  {llmSkills.map((skill, i) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color="#A78BFA"
                      delay={inView ? 200 + i * 80 : 99999}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right column — spans 3 cols, 2 stacked cards ── */}
            <div className="lg:col-span-3 flex flex-col gap-4">

              {/* ML Foundations mini-card */}
              <div
                className="rounded-2xl p-5 relative overflow-hidden flex-1"
                style={{
                  background: 'rgba(6,15,30,0.7)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(34,197,94,0.12)',
                }}
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'radial-gradient(ellipse at bottom left, rgba(34,197,94,0.06), transparent 70%)',
                  }}
                />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg">⚙️</span>
                    <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#22C55E' }}>
                      ML Foundations
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Supervised Learning', 'Unsupervised Learning', 'Recommender Systems', 'Neural Networks', 'Feature Engineering'].map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: 'rgba(34,197,94,0.08)',
                          border: '1px solid rgba(34,197,94,0.2)',
                          color: '#22C55E',
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stat card */}
              <div
                className="rounded-2xl p-5 relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,229,255,0.06) 0%, rgba(123,97,255,0.06) 100%)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(0,229,255,0.12)',
                }}
              >
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: '5+', label: 'CV Systems', color: 'var(--primary)' },
                    { value: '3+', label: 'LLM Projects', color: '#A78BFA' },
                    { value: '4', label: 'Certifications', color: '#F59E0B' },
                    { value: '2+', label: 'Internships', color: '#22C55E' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div
                        className="font-display text-2xl font-semibold"
                        style={{ color: stat.color }}
                      >
                        {stat.value}
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Frameworks row — full width ── */}
          <div
            className="rounded-2xl p-6 mb-4 relative overflow-hidden"
            style={{
              background: 'rgba(6,15,30,0.7)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(245,158,11,0.1)',
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at 30% 50%, rgba(245,158,11,0.04), transparent 60%)',
              }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-5">
                <span className="text-xl">🛠️</span>
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: '#F59E0B' }}
                >
                  Frameworks & Tools
                </span>
                <span
                  className="ml-auto text-xs font-mono px-2 py-0.5 rounded"
                  style={{
                    background: 'rgba(245,158,11,0.08)',
                    border: '1px solid rgba(245,158,11,0.2)',
                    color: '#F59E0B',
                  }}
                >
                  {frameworkTools.length} tools
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {frameworkTools.map((tool, i) => (
                  <FrameworkPill key={tool.name} tool={tool} index={i} />
                ))}
              </div>
            </div>
          </div>

          {/* ── Achievement Badges grid ── */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <p
                className="text-xs uppercase tracking-widest font-semibold"
                style={{ color: 'var(--muted-foreground)' }}
              >
                Certifications & Recognition
              </p>
              <div className="flex-1 h-px" style={{ background: 'rgba(0,229,255,0.08)' }} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {badges.map((badge, i) => (
                <BadgeCard key={badge.id} badge={badge} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

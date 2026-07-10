'use client';

import React, { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const llmProjects = [
  {
    title: 'Ethiopian AI Assistant',
    subtitle: 'RAG-based assistant with persistent memory',
    description:
      'A retrieval-augmented generation assistant built specifically for Ethiopian knowledge domains — history, culture, language, and geography. Uses vector search over curated Ethiopian documents with conversation memory.',
    tech: ['RAG', 'Gradio', 'LangChain', 'FAISS', 'HuggingFace'],
    features: [
      'Ethiopian cultural knowledge base',
      'Persistent conversation memory',
      'Gradio web interface',
      'Amharic + English support',
    ],
    color: 'var(--primary)',
    icon: '🇪🇹',
    tag: 'RAG System',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_11134edeb-1776324112613.png',
    imageAlt:
      'AI chat interface on dark screen, deep navy background, faint cyan glow from monitor, atmospheric low-light office environment',
    accentGradient: 'from-cyan-500/20 to-cyan-500/0',
    nodeCount: 12,
  },
  {
    title: 'Fine-tuned Ethiopian Domain Model',
    subtitle: 'LoRA fine-tuning of TinyLlama on Ethiopian culture',
    description:
      'Applied parameter-efficient LoRA fine-tuning to TinyLlama-1.1B on a curated dataset of Ethiopian cultural texts, historical records, and regional knowledge. Achieves domain expertise without full retraining.',
    tech: ['LoRA', 'TinyLlama', 'PEFT', 'HuggingFace', 'PyTorch'],
    features: [
      'LoRA parameter-efficient training',
      'Ethiopian cultural dataset',
      'Domain-specific reasoning',
      'Deployable on consumer hardware',
    ],
    color: '#A78BFA',
    icon: '🧬',
    tag: 'Fine-tuning',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1e676ade0-1772686866255.png',
    imageAlt:
      'Neural network training visualization, dark background with purple data streams, dim atmospheric lighting, deep shadow environment',
    accentGradient: 'from-violet-500/20 to-violet-500/0',
    nodeCount: 18,
  },
  {
    title: 'Multi-Agent Research Assistant',
    subtitle: 'Collaborative agent system',
    description:
      'Three-agent pipeline where a Researcher agent gathers and summarizes sources, a Writer agent drafts content, and a Critic agent reviews and refines the output. Built with LangChain agent framework.',
    tech: ['Multi-Agent', 'LangChain', 'Python', 'OpenAI API'],
    features: [
      'Researcher + Writer + Critic agents',
      'Iterative refinement loop',
      'Source citation tracking',
      'Configurable agent personas',
    ],
    color: '#22C55E',
    icon: '🤝',
    tag: 'Multi-Agent',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_15103fe66-1772325460056.png',
    imageAlt:
      'Abstract network of connected nodes on dark background, deep shadows, faint green connection lines, dim atmospheric lighting',
    accentGradient: 'from-green-500/20 to-green-500/0',
    nodeCount: 9,
  },
];

function NeuralNetworkBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const nodes: { x: number; y: number; vx: number; vy: number; r: number }[] = Array.from(
      { length: 55 },
      () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 1,
      })
    );

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(167,139,250,${0.18 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(167,139,250,0.55)';
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.45 }}
    />
  );
}

function ProjectCard({ project, index }: { project: (typeof llmProjects)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="relative rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background: 'var(--card)',
        border: `1px solid ${hovered ? project.color + '45' : 'rgba(167,139,250,0.12)'}`,
        transition: 'border-color 0.3s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease',
        transform: hovered ? 'translateY(-6px)' : 'none',
        boxShadow: hovered ? `0 24px 64px ${project.color}22` : 'none',
        animationDelay: `${index * 120}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '200px' }}>
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(6,15,30,0.97) 0%, rgba(6,15,30,0.45) 55%, transparent 100%)',
          }}
        />
        <div className="absolute top-4 left-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              background: `${project.color}18`,
              border: `1px solid ${project.color}35`,
              color: project.color,
            }}
          >
            {project.tag}
          </span>
        </div>
        <div className="absolute top-4 right-4 text-2xl">{project.icon}</div>

        {/* Animated pulse dot */}
        <div className="absolute bottom-4 right-4 flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: project.color }}
          />
          <span className="text-xs font-medium" style={{ color: project.color }}>
            Active
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-semibold text-base mb-1" style={{ color: 'var(--foreground)' }}>
          {project.title}
        </h3>
        <p className="text-sm mb-3" style={{ color: project.color }}>
          {project.subtitle}
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted-foreground)' }}>
          {project.description}
        </p>

        {/* Expand toggle */}
        <button
          className="flex items-center gap-1.5 text-xs font-semibold mb-4 transition-colors"
          style={{ color: project.color }}
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(!expanded);
          }}
        >
          {expanded ? 'Hide details' : 'View details'}
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            style={{
              transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease',
            }}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        {/* Expandable features */}
        <div
          style={{
            maxHeight: expanded ? '200px' : '0',
            overflow: 'hidden',
            transition: 'max-height 0.4s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <ul className="flex flex-col gap-2 mb-5">
            {project.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: project.color }}
                />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded text-xs font-medium"
              style={{
                background: `${project.color}10`,
                border: `1px solid ${project.color}20`,
                color: project.color,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-px transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />
    </div>
  );
}

export default function LLMProjectsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Header />

      {/* Hero */}
      <section
        ref={heroRef}
        className="relative pt-32 pb-20 px-6 md:px-12 overflow-hidden"
        style={{ minHeight: '420px' }}
      >
        <NeuralNetworkBg />

        {/* Radial glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width: '700px',
            height: '400px',
            background: 'radial-gradient(ellipse, rgba(167,139,250,0.12) 0%, transparent 70%)',
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
            style={{
              background: 'rgba(167,139,250,0.08)',
              border: '1px solid rgba(167,139,250,0.22)',
              color: '#A78BFA',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(16px)',
              transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            Neural Language Systems
          </div>

          <h1
            className="font-display text-4xl md:text-6xl font-semibold tracking-tight mb-6"
            style={{
              color: 'var(--foreground)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s',
            }}
          >
            LLM &amp; Generative
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 50%, #00E5FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              AI Projects
            </span>
          </h1>

          <p
            className="text-base md:text-lg max-w-2xl leading-relaxed"
            style={{
              color: 'var(--muted-foreground)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1) 0.2s',
            }}
          >
            Exploring the frontier of large language models — from RAG-based knowledge systems to
            parameter-efficient fine-tuning and collaborative multi-agent architectures.
          </p>

          {/* Stats row */}
          <div
            className="flex flex-wrap gap-6 mt-10"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1) 0.3s',
            }}
          >
            {[
              { label: 'Projects', value: '3' },
              { label: 'Techniques', value: 'RAG · LoRA · Agents' },
              { label: 'Domain', value: 'Ethiopian AI' },
            ].map((s) => (
              <div
                key={s.label}
                className="flex flex-col gap-0.5 px-5 py-3 rounded-xl"
                style={{
                  background: 'rgba(167,139,250,0.06)',
                  border: '1px solid rgba(167,139,250,0.14)',
                }}
              >
                <span className="text-lg font-semibold" style={{ color: '#A78BFA' }}>
                  {s.value}
                </span>
                <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {llmProjects.map((proj, i) => (
              <ProjectCard key={proj.title} project={proj} index={i} />
            ))}
          </div>

          {/* Bottom note */}
          <div
            className="mt-12 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{
              background: 'rgba(167,139,250,0.04)',
              border: '1px solid rgba(167,139,250,0.12)',
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
              style={{ background: 'rgba(167,139,250,0.1)' }}
            >
              🧠
            </div>
            <div>
              <p className="text-sm font-semibold mb-1" style={{ color: 'var(--foreground)' }}>
                Ethiopian-Focused AI Research
              </p>
              <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                All three projects are designed with Ethiopian language, culture, and knowledge domains in
                mind — bridging the gap between global AI capabilities and local context.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

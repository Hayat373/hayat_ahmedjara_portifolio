'use client';

import React, { useEffect, useRef, useState } from 'react';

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
  'Amharic + English support'],

  color: 'var(--primary)',
  icon: '🇪🇹',
  tag: 'RAG System',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_11134edeb-1776324112613.png",
  imageAlt: 'AI chat interface on dark screen, deep navy background, faint cyan glow from monitor, atmospheric low-light office environment'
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
  'Deployable on consumer hardware'],

  color: '#A78BFA',
  icon: '🧬',
  tag: 'Fine-tuning',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e676ade0-1772686866255.png",
  imageAlt: 'Neural network training visualization, dark background with purple data streams, dim atmospheric lighting, deep shadow environment'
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
  'Configurable agent personas'],

  color: '#22C55E',
  icon: '🤝',
  tag: 'Multi-Agent',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_15103fe66-1772325460056.png",
  imageAlt: 'Abstract network of connected nodes on dark background, deep shadows, faint green connection lines, dim atmospheric lighting'
}];


function LLMCard({ project }: {project: typeof llmProjects[0];}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative rounded-2xl overflow-hidden project-card-hover cursor-pointer"
      style={{
        background: 'var(--card)',
        border: `1px solid ${hovered ? project.color + '40' : 'rgba(123, 97, 255, 0.1)'}`,
        transition: 'border-color 0.3s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease',
        boxShadow: hovered ? `0 20px 60px ${project.color}20` : 'none'
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>
      
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '180px' }}>
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? 'scale(1.05)' : 'scale(1)' }} />
        
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(6, 15, 30, 0.95) 0%, rgba(6, 15, 30, 0.4) 60%, transparent 100%)'
          }} />
        
        <div className="absolute top-4 left-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              background: `${project.color}18`,
              border: `1px solid ${project.color}35`,
              color: project.color
            }}>
            
            {project.tag}
          </span>
        </div>
        <div className="absolute top-4 right-4 text-2xl">{project.icon}</div>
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

        <ul className="flex flex-col gap-1.5 mb-5">
          {project.features.map((f) =>
          <li key={f} className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted-foreground)' }}>
              <span className="w-1 h-1 rounded-full" style={{ background: project.color }} />
              {f}
            </li>
          )}
        </ul>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) =>
          <span
            key={t}
            className="px-2.5 py-1 rounded text-xs font-medium"
            style={{
              background: `${project.color}10`,
              border: `1px solid ${project.color}20`,
              color: project.color
            }}>
            
              {t}
            </span>
          )}
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-px transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
          opacity: hovered ? 1 : 0
        }} />
      
    </div>);

}

export default function LLMProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.llm-reveal').forEach((el, i) => {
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
      className="py-16 px-6 md:px-12 relative"
      style={{
        borderTop: '1px solid rgba(123, 97, 255, 0.1)',
        background: 'rgba(6, 15, 30, 0.3)'
      }}>
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div
            className="llm-reveal inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              background: 'rgba(123, 97, 255, 0.08)',
              border: '1px solid rgba(123, 97, 255, 0.2)',
              color: '#A78BFA'
            }}>
            
            LLM & Generative AI
          </div>
          <h2
            className="llm-reveal font-display text-section-heading font-semibold tracking-tight"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              color: 'var(--foreground)'
            }}>
            
            Language &amp; Generation
            <br />
            <span style={{ color: '#A78BFA' }}>Projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {llmProjects.map((proj, i) =>
          <div
            key={proj.title}
            className="llm-reveal"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
            
              <LLMCard project={proj} />
            </div>
          )}
        </div>
      </div>
    </section>);

}
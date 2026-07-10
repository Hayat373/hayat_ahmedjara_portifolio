'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import RobotCanvas from '@/app/components/RobotCanvas';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = 'AI & Machine Learning Engineer';

  // Typing animation
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((v) => !v), 530);
    return () => clearInterval(interval);
  }, []);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const colors = ['#00E5FF', '#7B61FF', '#00B8CC', '#A78BFA'];

    const initParticles = () => {
      particlesRef.current = Array.from({ length: 80 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const drawGrid = () => {
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    const drawConnections = (particles: Particle[]) => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(0, 229, 255, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawGrid();

      const particles = particlesRef.current;
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace(')', `, ${p.opacity})`).replace('rgb', 'rgba').replace('#00E5FF', `rgba(0,229,255,${p.opacity})`).replace('#7B61FF', `rgba(123,97,255,${p.opacity})`).replace('#00B8CC', `rgba(0,184,204,${p.opacity})`).replace('#A78BFA', `rgba(167,139,250,${p.opacity})`);
        ctx.fill();
      });

      drawConnections(particles);
      animFrameRef.current = requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ paddingTop: '80px' }}>
      {/* Canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      />

      {/* Atmospheric blobs */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '10%',
          left: '60%',
          width: '500px',
          height: '500px',
          zIndex: 1,
        }}
      >
        <div className="blob-primary w-full h-full" />
      </div>
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '10%',
          left: '5%',
          width: '400px',
          height: '400px',
          zIndex: 1,
        }}
      >
        <div className="blob-accent w-full h-full" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 min-h-screen py-20">

          {/* Left: Text content */}
          <div className="flex-1 w-full">
            {/* Status badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 fade-up stagger-1"
              style={{
                background: 'rgba(0, 229, 255, 0.06)',
                border: '1px solid rgba(0, 229, 255, 0.2)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse-glow"
                style={{ background: 'var(--primary)' }}
              />
              <span className="text-sm font-medium" style={{ color: 'var(--primary)' }}>
                Available for opportunities
              </span>
            </div>

            {/* Name */}
            <h1 className="font-display text-hero-xl font-semibold tracking-tight mb-4 fade-up stagger-2" style={{ color: 'var(--foreground)' }}>
              Hayat
              <br />
              <span className="glow-text-cyan" style={{ color: 'var(--primary)' }}>
                Ahmedjara
              </span>
            </h1>

            {/* Typed role */}
            <div className="flex items-center gap-2 mb-6 fade-up stagger-3">
              <p className="text-xl md:text-2xl font-light" style={{ color: 'var(--muted-foreground)' }}>
                {typedText}
                <span
                  className="inline-block w-0.5 h-6 ml-0.5 align-middle"
                  style={{
                    background: 'var(--primary)',
                    opacity: showCursor ? 1 : 0,
                    transition: 'opacity 0.1s',
                  }}
                />
              </p>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 mb-8 fade-up stagger-3">
              <Icon name="MapPinIcon" size={16} className="text-muted-foreground" />
              <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                Addis Ababa, Ethiopia
              </span>
            </div>

            {/* Description */}
            <p className="text-lg leading-relaxed max-w-xl mb-10 fade-up stagger-4" style={{ color: 'var(--muted-foreground)' }}>
              Building intelligent systems that see, understand, and reason.
              Specializing in Computer Vision, Large Language Models, and
              real-time AI applications.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 fade-up stagger-5">
              <Link
                href="/computer-vision-projects"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 glow-cyan group"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                View My Work
                <Icon name="ArrowRightIcon" size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(0, 229, 255, 0.25)',
                  color: 'var(--foreground)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0, 229, 255, 0.5)';
                  (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(0, 229, 255, 0.06)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0, 229, 255, 0.25)';
                  (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                }}
              >
                <Icon name="EnvelopeIcon" size={18} />
                Get In Touch
              </Link>
            </div>
          </div>

          {/* Right: 3D Robot */}
          <div className="flex-1 w-full flex items-center justify-center relative" style={{ minHeight: '420px' }}>
            {/* Robot canvas */}
            <div className="relative w-72 h-80 md:w-96 md:h-96 lg:w-[440px] lg:h-[440px]">
              <RobotCanvas />
            </div>

            {/* Floating stat cards */}
            <div
              className="absolute top-4 right-0 lg:-right-8 card-glass rounded-2xl p-4 animate-float"
              style={{ minWidth: '160px' }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--muted-foreground)' }}>Projects</p>
              <p className="text-3xl font-display font-semibold" style={{ color: 'var(--primary)' }}>8+</p>
              <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>AI Systems Built</p>
            </div>

            <div
              className="absolute bottom-8 left-0 lg:-left-8 card-glass-violet rounded-2xl p-4 animate-float-reverse"
              style={{ minWidth: '160px' }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--muted-foreground)' }}>Award</p>
              <p className="text-sm font-semibold" style={{ color: '#A78BFA' }}>🏆 1st Place</p>
              <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>AI Cyber Competition</p>
            </div>

            <div
              className="absolute bottom-4 right-8 lg:right-0 card-glass rounded-xl px-4 py-3"
              style={{
                animation: 'float 8s ease-in-out infinite',
                animationDelay: '-3s',
              }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full animate-pulse-glow" style={{ background: '#22C55E' }} />
                <span className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>iCog Labs</span>
              </div>
              <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>AI Research Intern</p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--muted-foreground)' }}>Scroll</span>
          <div
            className="w-px h-12"
            style={{
              background: 'linear-gradient(to bottom, rgba(0,229,255,0.5), transparent)',
              animation: 'scanline 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>
    </section>
  );
}
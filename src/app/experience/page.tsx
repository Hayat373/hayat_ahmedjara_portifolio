'use client';

import React, { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const timelineItems = [
  {
    type: 'education',
    title: 'BSc in Software Engineering (AI Stream)',
    org: 'Addis Ababa University',
    location: 'Addis Ababa, Ethiopia',
    period: 'Sep 2022 – Jun 2027',
    status: 'ongoing',
    description:
      'Pursuing a specialized AI stream within Software Engineering, covering machine learning, computer vision, NLP, and intelligent systems design. Active in AI research projects and competitions.',
    highlights: [
      'AI & Machine Learning specialization',
      'Computer Vision & NLP coursework',
      '1st Place – AI-Driven Cyber Solution Competition',
      'AI UNIPOD Program participant',
    ],
    color: 'var(--primary)',
    icon: '🎓',
    tag: 'Education',
  },
  {
    type: 'internship',
    title: 'AI Research Intern',
    org: 'iCog Labs',
    location: 'Addis Ababa, Ethiopia',
    period: '2024',
    status: 'completed',
    description:
      'Contributed to AI research initiatives at one of Ethiopia\'s leading AI labs. Worked on language model experiments, data pipeline construction, and research documentation for Ethiopian AI applications.',
    highlights: [
      'LLM research & experimentation',
      'Ethiopian NLP dataset curation',
      'Research paper contributions',
      'Collaborative lab environment',
    ],
    color: '#A78BFA',
    icon: '🔬',
    tag: 'Internship',
  },
  {
    type: 'internship',
    title: 'AI Engineer Intern – Space Weather',
    org: 'SSGI – Ethiopia Space Science and Geospatial Institute',
    location: 'Addis Ababa, Ethiopia',
    period: '2024',
    status: 'completed',
    description:
      'Applied deep learning techniques to space weather prediction at Ethiopia\'s national space science institute. Built a CNN-based model to predict the Dst (Disturbance Storm Time) index, enabling early detection of geomagnetic storm activity.',
    highlights: [
      'Dst index prediction using CNN (Convolutional Neural Network)',
      'Geomagnetic storm early-warning modeling',
      'Space weather data preprocessing & feature engineering',
      'Scientific computing with Python & TensorFlow',
    ],
    color: '#22C55E',
    icon: '🛰️',
    tag: 'Internship',
  },
  {
    type: 'volunteer',
    title: 'Volunteer – Web Development Support',
    org: 'Tech Mentors Program',
    location: 'Ethiopia',
    period: '2023',
    status: 'completed',
    description:
      'Volunteered to support the Tech Mentors Program by helping with front-end web development tasks. Assisted the team with HTML, CSS, and JavaScript work — no longer active in this role.',
    highlights: [
      'HTML & CSS layout and styling support',
      'JavaScript interactivity assistance',
      'Front-end volunteer contribution',
    ],
    color: '#F59E0B',
    icon: '🌟',
    tag: 'Volunteer',
  },
];

const certifications = [
  {
    title: 'Machine Learning Specialization',
    issuer: 'Coursera / DeepLearning.AI',
    icon: '📜',
    color: 'var(--primary)',
  },
  {
    title: 'AI UNIPOD Program',
    issuer: 'UNIPOD Ethiopia',
    icon: '🏛️',
    color: '#A78BFA',
  },
  {
    title: '1st Place – AI-Driven Cyber Solution',
    issuer: 'National Competition',
    icon: '🏆',
    color: '#F59E0B',
  },
  {
    title: 'Deep Learning Specialization',
    issuer: 'Coursera / DeepLearning.AI',
    icon: '🧠',
    color: '#22C55E',
  },
];

function TimelineCard({
  item,
  index,
  isVisible,
}: {
  item: (typeof timelineItems)[0];
  index: number;
  isVisible: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const isLeft = index % 2 === 0;

  return (
    <div
      className={`relative flex ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col gap-0 md:gap-8 items-start md:items-center`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? 'translateX(0)'
          : isLeft
          ? 'translateX(-30px)'
          : 'translateX(30px)',
        transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 150}ms`,
      }}
    >
      {/* Card */}
      <div
        className={`w-full md:w-5/12 rounded-2xl overflow-hidden cursor-pointer ${isLeft ? 'md:text-right' : 'md:text-left'}`}
        style={{
          background: 'var(--card)',
          border: `1px solid ${hovered ? item.color + '40' : 'rgba(0,229,255,0.08)'}`,
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
          transform: hovered ? 'translateY(-4px)' : 'none',
          boxShadow: hovered ? `0 20px 50px ${item.color}18` : 'none',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setExpanded(!expanded)}
      >
        {/* Top accent bar */}
        <div
          className="h-1 w-full"
          style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
        />

        <div className="p-6">
          <div
            className={`flex items-center gap-3 mb-3 ${isLeft ? 'md:flex-row-reverse' : 'flex-row'}`}
          >
            <span
              className="px-2.5 py-1 rounded-full text-xs font-semibold"
              style={{
                background: `${item.color}15`,
                border: `1px solid ${item.color}30`,
                color: item.color,
              }}
            >
              {item.tag}
            </span>
            {item.status === 'ongoing' && (
              <span className="flex items-center gap-1 text-xs" style={{ color: item.color }}>
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: item.color }} />
                Ongoing
              </span>
            )}
          </div>

          <h3 className="font-semibold text-base mb-1" style={{ color: 'var(--foreground)' }}>
            {item.title}
          </h3>
          <p className="text-sm font-medium mb-1" style={{ color: item.color }}>
            {item.org}
          </p>
          <p className="text-xs mb-3" style={{ color: 'var(--muted-foreground)' }}>
            {item.location} · {item.period}
          </p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted-foreground)' }}>
            {item.description}
          </p>

          {/* Expand toggle */}
          <button
            className="flex items-center gap-1.5 text-xs font-semibold transition-colors"
            style={{ color: item.color }}
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(!expanded);
            }}
          >
            {expanded ? 'Hide highlights' : 'View highlights'}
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

          <div
            style={{
              maxHeight: expanded ? '200px' : '0',
              overflow: 'hidden',
              transition: 'max-height 0.4s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <ul className="flex flex-col gap-2 mt-4">
              {item.highlights.map((h) => (
                <li
                  key={h}
                  className={`flex items-center gap-2 text-xs ${isLeft ? 'md:flex-row-reverse' : 'flex-row'}`}
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: item.color }}
                  />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Center node — hidden on mobile, shown on md+ */}
      <div className="hidden md:flex w-2/12 justify-center items-center relative">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-xl z-10 transition-transform duration-300"
          style={{
            background: `${item.color}18`,
            border: `2px solid ${item.color}50`,
            transform: hovered ? 'scale(1.15)' : 'scale(1)',
            boxShadow: hovered ? `0 0 20px ${item.color}40` : 'none',
          }}
        >
          {item.icon}
        </div>
      </div>

      {/* Spacer for opposite side */}
      <div className="hidden md:block w-5/12" />
    </div>
  );
}

export default function ExperiencePage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(timelineItems.length).fill(false));
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt((entry.target as HTMLElement).dataset.idx || '0');
            setVisibleItems((prev) => {
              const next = [...prev];
              next[idx] = true;
              return next;
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    const cards = sectionRef.current?.querySelectorAll('[data-idx]');
    cards?.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 md:px-12 overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: '600px',
            height: '300px',
            background: 'radial-gradient(ellipse, rgba(0,229,255,0.08) 0%, transparent 70%)',
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
            style={{
              background: 'rgba(0,229,255,0.06)',
              border: '1px solid rgba(0,229,255,0.18)',
              color: 'var(--primary)',
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? 'translateY(0)' : 'translateY(16px)',
              transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Career Journey
          </div>

          <h1
            className="font-display text-4xl md:text-6xl font-semibold tracking-tight mb-6"
            style={{
              color: 'var(--foreground)',
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s',
            }}
          >
            Experience &amp;
            <br />
            <span style={{ color: 'var(--primary)' }}>Education</span>
          </h1>

          <p
            className="text-base md:text-lg max-w-2xl leading-relaxed"
            style={{
              color: 'var(--muted-foreground)',
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1) 0.2s',
            }}
          >
            From university research labs to industry internships — building expertise at the
            intersection of AI, computer vision, and language models.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section ref={sectionRef} className="py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto relative">
          {/* Vertical line — desktop only */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,229,255,0.15), transparent)' }}
          />

          <div className="flex flex-col gap-10">
            {timelineItems.map((item, i) => (
              <div key={item.title} data-idx={i}>
                <TimelineCard item={item} index={i} isVisible={visibleItems[i]} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section
        className="py-16 px-6 md:px-12"
        style={{ borderTop: '1px solid rgba(0,229,255,0.06)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
              style={{
                background: 'rgba(0,229,255,0.06)',
                border: '1px solid rgba(0,229,255,0.15)',
                color: 'var(--primary)',
              }}
            >
              Achievements
            </div>
            <h2
              className="font-display text-2xl md:text-3xl font-semibold"
              style={{ color: 'var(--foreground)' }}
            >
              Certifications &amp; Awards
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="rounded-2xl p-5 flex flex-col gap-3 transition-all duration-300 group"
                style={{
                  background: 'var(--card)',
                  border: '1px solid rgba(0,229,255,0.08)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: `${cert.color}12` }}
                >
                  {cert.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: 'var(--foreground)' }}>
                    {cert.title}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                    {cert.issuer}
                  </p>
                </div>
                <div
                  className="h-px w-full"
                  style={{ background: `linear-gradient(90deg, ${cert.color}40, transparent)` }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

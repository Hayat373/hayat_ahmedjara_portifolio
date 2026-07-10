'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function CTASection() {
  return (
    <section
      className="py-24 px-6 md:px-12 relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(0, 229, 255, 0.06)' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(0, 229, 255, 0.05) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{
            background: 'rgba(0, 229, 255, 0.06)',
            border: '1px solid rgba(0, 229, 255, 0.2)',
          }}
        >
          <span className="w-2 h-2 rounded-full animate-pulse-glow" style={{ background: 'var(--primary)' }} />
          <span className="text-sm font-medium" style={{ color: 'var(--primary)' }}>Open to opportunities</span>
        </div>

        <h2 className="font-display text-section-heading font-semibold tracking-tight mb-6" style={{ color: 'var(--foreground)' }}>
          Let&apos;s build something
          <br />
          <span className="glow-text-cyan" style={{ color: 'var(--primary)' }}>intelligent together</span>
        </h2>

        <p className="text-lg leading-relaxed mb-10 mx-auto" style={{ color: 'var(--muted-foreground)', maxWidth: '480px' }}>
          Whether you&apos;re looking to hire an AI engineer, collaborate on research,
          or discuss a project — I&apos;d love to connect.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 glow-cyan group"
            style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
          >
            <Icon name="EnvelopeIcon" size={18} />
            Start a Conversation
            <Icon name="ArrowRightIcon" size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="https://github.com/Hayat373"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300"
            style={{
              background: 'transparent',
              border: '1px solid rgba(0, 229, 255, 0.25)',
              color: 'var(--foreground)',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            View GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
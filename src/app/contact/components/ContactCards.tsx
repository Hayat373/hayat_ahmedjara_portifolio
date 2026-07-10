'use client';

import React, { useState } from 'react';

const contactItems = [
  {
    label: 'Email',
    value: 'hayahmam3@gmail.com',
    href: 'mailto:hayahmam3@gmail.com',
    icon: '✉️',
    color: 'var(--primary)',
    action: 'Send Email',
  },
  {
    label: 'Phone',
    value: '+251 979 029 750',
    href: 'tel:+251979029750',
    icon: '📞',
    color: '#22C55E',
    action: 'Call Now',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/hayat-ahmedjara',
    href: 'https://linkedin.com/in/hayat-ahmedjara',
    icon: '💼',
    color: '#0EA5E9',
    action: 'Connect',
  },
  {
    label: 'GitHub',
    value: 'github.com/Hayat373',
    href: 'https://github.com/Hayat373',
    icon: '⚡',
    color: '#A78BFA',
    action: 'View Code',
  },
];

export default function ContactCards() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="py-16 px-6 md:px-12" style={{ borderTop: '1px solid rgba(0, 229, 255, 0.06)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactItems?.map((item, i) => (
            <a
              key={i}
              href={item?.href}
              target={item?.href?.startsWith('http') ? '_blank' : undefined}
              rel={item?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="relative rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 group"
              style={{
                background: hoveredIdx === i ? `${item?.color}08` : 'var(--card)',
                border: `1px solid ${hoveredIdx === i ? item?.color + '35' : 'rgba(0, 229, 255, 0.08)'}`,
                transform: hoveredIdx === i ? 'translateY(-4px)' : 'none',
                boxShadow: hoveredIdx === i ? `0 16px 40px ${item?.color}15` : 'none',
              }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: `${item?.color}12` }}
              >
                {item?.icon}
              </div>

              {/* Info */}
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: 'var(--muted-foreground)' }}>
                  {item?.label}
                </p>
                <p className="text-sm font-medium break-all" style={{ color: 'var(--foreground)' }}>
                  {item?.value}
                </p>
              </div>

              {/* Action */}
              <div
                className="mt-auto flex items-center gap-2 text-sm font-semibold transition-colors"
                style={{ color: item?.color }}
              >
                {item?.action}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>

              {/* Bottom glow line */}
              <div
                className="absolute bottom-0 left-4 right-4 h-px rounded-full transition-opacity duration-300"
                style={{
                  background: `linear-gradient(90deg, transparent, ${item?.color}, transparent)`,
                  opacity: hoveredIdx === i ? 1 : 0,
                }}
              />
            </a>
          ))}
        </div>

        {/* Portfolio repo card - REMOVED */}
      </div>
    </section>
  );
}
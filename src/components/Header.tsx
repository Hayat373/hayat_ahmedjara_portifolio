'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Check, Menu, Moon, Sun, X } from 'lucide-react';
import { missions, useProgress } from '@/lib/progress';

const links = [
  { href: '/projects', label: 'Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/experience', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const path = usePathname();
  const { xp, rank, nextRankAt, log, reset } = useProgress();
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => { setMenu(false); setPanel(false); }, [path]);
  useEffect(() => {
    const away = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !root.current?.contains(e.target as Node)) { setMenu(false); setPanel(false); }
    };
    document.addEventListener('pointerdown', away); document.addEventListener('keydown', away);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', away); };
  }, []);

  const theme = () => {
    const el = document.documentElement, next = el.dataset.theme === 'night' ? 'day' : 'night';
    el.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* the choice lasts for this visit */ }
  };

  return (
    <header className="top" ref={root}>
      <Link href="/" className="top-name">Hayat<span className="wide-only"> Ahmedjara</span></Link>
      <nav className="top-nav" data-open={menu} id="site-nav" aria-label="Main">
        {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setMenu(false)} aria-current={path === l.href ? 'page' : undefined}>{l.label}</Link>)}
        <Link href="/recruiter" onClick={() => setMenu(false)} aria-current={path === '/recruiter' ? 'page' : undefined}>Recruiter view</Link>
      </nav>
      <div className="top-tools">
        <button className="xp" onClick={() => { setPanel(!panel); setMenu(false); }} aria-expanded={panel} aria-controls="flight-log">{rank} <b>{xp} XP</b></button>
        <button className="icon-btn" onClick={theme} aria-label="Switch between day and night"><Moon className="day-only" size={20} /><Sun className="night-only" size={20} /></button>
        <button className="icon-btn menu-btn" onClick={() => { setMenu(!menu); setPanel(false); }} aria-expanded={menu} aria-controls="site-nav" aria-label="Menu">{menu ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      {panel && (
        <div className="log" id="flight-log">
          <p className="log-head"><b>{rank}</b> {nextRankAt ? `${nextRankAt - xp} XP to the next rank` : 'Top rank reached'}</p>
          <ul>
            {missions.map((m) => {
              const done = log.missions.includes(m.id);
              return (
                <li key={m.id} data-done={done}>
                  <Link href={m.href} onClick={() => setPanel(false)}><span className="tick">{done && <Check size={15} strokeWidth={3} />}</span><span><b>{m.name}</b>{m.task}</span><span className="log-xp">{m.xp} XP</span></Link>
                </li>
              );
            })}
          </ul>
          <p className="log-foot">Opening a project earns 5 XP. Saved only in this browser. {xp > 0 && <button className="link" onClick={reset}>Start over</button>}</p>
        </div>
      )}
    </header>
  );
}

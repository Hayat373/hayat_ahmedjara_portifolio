'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { areas, projects, type Area, type Project } from '@/data/content';
import { useProgress } from '@/lib/progress';

export function ProjectLinks({ p }: { p: Project }) {
  return (
    <span className="p-links">
      {p.live && <a href={p.live} target="_blank" rel="noreferrer">{p.liveLabel ?? 'Live site'}<ArrowUpRight size={16} aria-hidden /><span className="sr">, {p.title}</span></a>}
      <a href={p.code} target="_blank" rel="noreferrer">Code<ArrowUpRight size={16} aria-hidden /><span className="sr">, {p.title}</span></a>
    </span>
  );
}

export default function ProjectList() {
  const [area, setArea] = useState<Area | 'all'>('all');
  const [open, setOpen] = useState<string | null>(null);
  const { openProject, log } = useProgress();

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('area');
    if (areas.some((a) => a.id === q)) setArea(q as Area);
    const id = location.hash.slice(1);
    if (projects.some((p) => p.id === id)) {
      setArea('all'); setOpen(id); openProject(id);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'center' }));
    }
  }, [openProject]);

  const pick = (a: Area | 'all') => {
    setArea(a); setOpen(null);
    history.replaceState(null, '', a === 'all' ? '/projects' : `/projects?area=${a}`);
  };
  const shown = projects.filter((p) => area === 'all' || p.area === area);

  return (
    <>
      <div className="chips" role="group" aria-label="Filter projects">
        <button aria-pressed={area === 'all'} onClick={() => pick('all')}>All <span>{projects.length}</span></button>
        {areas.map((a) => <button key={a.id} aria-pressed={area === a.id} onClick={() => pick(a.id)}>{a.label} <span>{projects.filter((p) => p.area === a.id).length}</span></button>)}
      </div>
      <ul className="p-list">
        {shown.map((p) => {
          const on = open === p.id;
          return (
            <li key={p.id} id={p.id} data-open={on}>
              <div className="p-row">
                <h2><button aria-expanded={on} aria-controls={`${p.id}-more`} onClick={() => { setOpen(on ? null : p.id); if (!on) openProject(p.id); }}><Plus className="p-plus" size={22} aria-hidden />{p.title}</button></h2>
                <p>{p.line}{p.status && <em> {p.status}.</em>}</p>
                <ProjectLinks p={p} />
              </div>
              <div className="p-more" id={`${p.id}-more`} hidden={!on}>
                <p>{p.detail}</p>
                <ul className="p-tools" aria-label="Built with">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="quiet" role="status">{log.projects.length > 0 && `${log.projects.length} of ${projects.length} projects explored`}</p>
    </>
  );
}

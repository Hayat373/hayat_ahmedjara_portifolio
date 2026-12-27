'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { projects, skillTrails } from '@/data/content';
import { useProgress } from '@/lib/progress';

export default function SkillTrails() {
  const { log, lightSkill } = useProgress();
  const [skill, setSkill] = useState('YOLO11');
  const used = projects.filter((p) => p.stack.includes(skill));
  return (
    <div className="trails">
      <div>
        {skillTrails.map((t) => (
          <section key={t.name} className="trail" aria-labelledby={`t-${t.name}`}>
            <h2 id={`t-${t.name}`}>{t.name}</h2>
            <ul>
              {t.skills.map((s) => {
                const n = projects.filter((p) => p.stack.includes(s)).length;
                return <li key={s}><button aria-pressed={skill === s} data-lit={log.skills.includes(s)} onClick={() => { setSkill(s); lightSkill(s); }}>{s} <span>{n}<span className="sr"> {n === 1 ? 'project' : 'projects'}</span></span></button></li>;
              })}
            </ul>
          </section>
        ))}
      </div>
      <aside className="trail-info" aria-live="polite">
        <h2>{skill}</h2>
        <p>Used in {used.length} {used.length === 1 ? 'project' : 'projects'}:</p>
        <ul>{used.map((p) => <li key={p.id}><Link href={`/projects#${p.id}`}>{p.title}</Link><span>{p.line}</span></li>)}</ul>
        <p className="quiet">{log.skills.length >= 5 ? `${log.skills.length} skills lit.` : `${log.skills.length} of 5 skills lit for the Trail Finder mission.`}</p>
      </aside>
    </div>
  );
}

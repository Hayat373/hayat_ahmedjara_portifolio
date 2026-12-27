import React from 'react';
import { awards, timeline } from '@/data/content';

export function Timeline({ level = 2 }: { level?: 2 | 3 }) {
  const H = `h${level}` as 'h2' | 'h3';
  return (
    <ol className="time">
      {timeline.map((t) => (
        <li key={t.title}><p className="time-when">{t.when}</p><div><H>{t.title}</H><p className="time-org">{t.org}</p><ul>{t.points.map((x) => <li key={x}>{x}</li>)}</ul></div></li>
      ))}
    </ol>
  );
}

export function Awards() {
  return <ul className="awards">{awards.map((a) => <li key={a.title}><b>{a.title}</b><span>{a.by}</span></li>)}</ul>;
}

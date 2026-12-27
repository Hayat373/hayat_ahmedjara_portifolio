'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { projects, skillTrails } from '@/data/content';
import { useProgress } from '@/lib/progress';
import type { PitApi } from '@/three/skills';

const balls = skillTrails.flatMap((t, group) => t.skills.map((name) => ({ name, group, uses: projects.filter((p) => p.stack.includes(name)).length })));

export default function SkillPit() {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), api = useRef<PitApi | null>(null);
  const [skill, setSkill] = useState<string | null>(null);
  const [floating, setFloating] = useState(false);
  const [failed, setFailed] = useState(false);
  const { lightSkill, log } = useProgress();
  const light = useRef(lightSkill);
  light.current = lightSkill;

  // Loads when the visitor is about to reach it
  useEffect(() => {
    let gone = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import('@/three/skills').then(async ({ createPit }) => {
        await document.fonts.ready;
        if (!gone) api.current = createPit(canvas.current!, balls, (name) => { setSkill(name); light.current(name); });
      }).catch(() => { if (!gone) setFailed(true); });
    }, { rootMargin: '500px' });
    io.observe(box.current!);
    return () => { gone = true; io.disconnect(); api.current?.dispose(); api.current = null; };
  }, []);

  const used = projects.filter((p) => skill && p.stack.includes(skill));
  return (
    <section className="pit" id="skills" ref={box}>
      <div className="wrap pit-head">
        <h2>Throw my skills around</h2>
        <p>Bigger balls appear in more of my projects. Tap one to see where I used it.</p>
        <div className="row">
          <button className="btn btn-small" onClick={() => { setFloating(false); api.current?.float(false); api.current?.shake(); }}>Shake them</button>
          <button className="btn btn-small" aria-pressed={floating} onClick={() => { setFloating(!floating); api.current?.float(!floating); }}>{floating ? 'Gravity on' : 'Gravity off'}</button>
          <Link className="btn btn-small" href="/skills">See skills as a list</Link>
        </div>
      </div>
      {failed ? <p className="wrap pit-fail">This browser has WebGL turned off. The list shows the same skills.</p>
        : <canvas ref={canvas} className="pit-stage" role="img" aria-label={`${balls.length} skill balls to grab and throw. The skills page lists the same skills as text.`} />}
      <div className="wrap pit-info" role="status">
        {skill ? <p><b>{skill}</b> is in {used.map((p, i) => <React.Fragment key={p.id}>{i > 0 && (i === used.length - 1 ? ' and ' : ', ')}<Link href={`/projects#${p.id}`}>{p.title}</Link></React.Fragment>)}.</p>
          : <p>Grab a ball and let go to throw it.{log.skills.length < 5 && ' Tap five different ones to finish the Trail Finder mission.'}</p>}
      </div>
    </section>
  );
}

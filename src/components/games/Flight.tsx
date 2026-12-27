'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { project } from '@/data/content';
import { useProgress } from '@/lib/progress';
import type { FlightApi, Hud, Phase } from '@/three/flight';

// Projects that float over the map as gates. Short names, so they read from the air.
const gates = [
  { id: 'rescue-drone', title: 'Rescue Drone' }, { id: 'swarmcda', title: 'SwarmCDA' }, { id: 'nuliang', title: 'NÜLIANG' },
  { id: 'ethiopian-assistant', title: 'Ethiopian AI Assistant' }, { id: 'smart-traffic', title: 'Smart Traffic AI' }, { id: 'dst', title: 'Dst Forecasting' },
];
const empty: Hud = { battery: 100, dist: 0, bearing: 'Ahead', conf: 0, lock: 0 };

export default function Flight() {
  const canvas = useRef<HTMLCanvasElement>(null), tag = useRef<HTMLDivElement>(null), stick = useRef<HTMLDivElement>(null);
  const api = useRef<FlightApi | null>(null), queued = useRef<boolean | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [hud, setHud] = useState(empty);
  const [result, setResult] = useState({ time: 0, auto: false });
  const [load, setLoad] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [gate, setGate] = useState<string | null>(null);
  const [passed, setPassed] = useState(0);
  const { complete, openProject, log } = useProgress();
  const act = useRef({ complete, openProject });
  act.current = { complete, openProject };

  useEffect(() => {
    let gone = false;
    import('@/three/flight').then(async ({ createFlight }) => {
      await document.fonts.ready;
      if (gone) return;
      api.current = createFlight(canvas.current!, tag.current!, stick.current!, gates, {
        phase: (p, r) => { setPhase(p); if (p === 'search') { setHud(empty); setGate(null); setPassed(0); } if (r) { setResult(r); act.current.complete('rescue'); } },
        hud: setHud,
        gate: (id) => { setGate(id); setPassed((n) => n + 1); act.current.openProject(id); },
        ready: () => setLoad('ready'),
      });
      if (queued.current !== null) api.current.start(queued.current);
    }).catch(() => { if (!gone) setLoad('failed'); });
    return () => { gone = true; api.current?.dispose(); api.current = null; };
  }, []);

  useEffect(() => { if (!gate) return; const id = setTimeout(() => setGate(null), 7000); return () => clearTimeout(id); }, [gate]);

  const start = useCallback((auto: boolean) => {
    document.getElementById('rescue')?.scrollIntoView({ block: 'start' });
    if (api.current) api.current.start(auto); else queued.current = auto;
  }, []);
  const active = phase === 'search' || phase === 'return', p = gate ? project(gate) : null;
  const order = phase === 'return'
    ? (hud.lock > 0 ? 'Hold steady. Landing.' : 'Kit delivered. Fly back to the pad.')
    : hud.lock > 0 ? 'Hold steady. Dropping the kit.'
      : hud.conf > 0 ? 'Person detected. Get above them.' : 'A hiker is lost. Follow the arrow.';

  return (
    <section id="rescue" className="hero" data-active={phase !== 'idle'} data-load={load}>
      <canvas ref={canvas} className="hero-world" tabIndex={active ? 0 : -1} role="img" aria-label="A 3D highland with jacaranda trees, a village, a river and a drone. During a flight, steer with the arrow keys." />
      <div ref={tag} className="lock-box" aria-hidden="true" />
      <div ref={stick} className="stick" aria-hidden="true"><i /></div>

      {phase === 'idle' && (
        <div className="hero-copy">
          <h1>I build AI that sees, reasons and flies.</h1>
          <p className="hero-role">I’m Hayat Ahmedjara, an AI engineer and final-year software engineering student in Addis Ababa.</p>
          {load === 'failed'
            ? <div className="row"><Link className="btn btn-main" href="/projects">See my projects</Link><Link className="btn" href="/recruiter">Recruiter view</Link></div>
            : <div className="row">
              <button className="btn btn-main" onClick={() => start(false)}>{log.missions.includes('rescue') ? 'Fly again' : 'Fly the drone'}</button>
              <button className="btn" onClick={() => start(true)}>Watch autopilot</button>
              <Link className="btn btn-quiet" href="/recruiter">Recruiter view</Link>
            </div>}
          <p className="hero-hint">{load === 'failed' ? 'The 3D world needs WebGL, which this browser has turned off.' : 'Drag to look around. Tap the drone to make it flip.'}</p>
        </div>
      )}

      {active && (
        <div className="hud">
          <div className="hud-order" role="status">{order}</div>
          <dl className="hud-data">
            <div><dt>Battery</dt><dd data-low={hud.battery < 25}>{hud.battery}%</dd></div>
            <div><dt>{phase === 'return' ? 'Pad' : 'Hiker'}</dt><dd className="hud-way">{hud.bearing === 'Below you' ? hud.bearing : `${hud.bearing}, ${hud.dist} m`}</dd></div>
            <div><dt>Projects</dt><dd>{passed} of {gates.length}</dd></div>
          </dl>
          <button className="btn btn-small" onClick={() => api.current?.quit()}>End flight</button>
          <p className="hud-help"><span className="for-mouse">Point where to fly, or use arrow keys. Space climbs, F flips.</span><span className="for-touch">Hold and drag anywhere to steer.</span> Fly through a project to recharge.</p>
        </div>
      )}

      {active && p && (
        <div className="gate-card" role="status">
          <h2>{p.title}</h2><p>{p.line}</p>
          <a href={`/projects#${p.id}`} target="_blank" rel="noreferrer">Open project</a>
          <button className="icon-btn" onClick={() => setGate(null)} aria-label="Close project card"><X size={18} /></button>
        </div>
      )}

      {(phase === 'won' || phase === 'lost') && (
        <div className="hero-result" role="status">
          <h2>{phase === 'won' ? (result.auto ? 'Autopilot brought the kit and came home.' : `Rescued in ${result.time} seconds.`) : 'The battery ran out.'}</h2>
          <p>{phase === 'won'
            ? 'My real project does this in simulation: YOLO11 finds the person, a depth camera measures the distance, and PX4 flies the drone home.'
            : 'The hiker is still out there. Follow the arrow, and fly through a project gate to refill the battery.'}</p>
          <div className="row">
            <button className="btn btn-main" onClick={() => start(false)}>{phase === 'won' ? 'Fly another' : 'Try again'}</button>
            {phase === 'won' && <a className="btn" href={project('rescue-drone').code} target="_blank" rel="noreferrer">See the real drone</a>}
            <button className="btn btn-quiet" onClick={() => api.current?.quit()}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
}

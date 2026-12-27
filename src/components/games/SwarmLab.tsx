'use client';

import React, { useEffect, useRef, useState } from 'react';
import { fit, reducedMotion } from '@/lib/canvas';
import { useProgress } from '@/lib/progress';

const N = 26, GOAL = 3;

/** A real, tiny particle swarm: inertia, personal best, global best, re-scatter on a shift. */
export default function SwarmLab() {
  const ref = useRef<HTMLCanvasElement>(null);
  const shift = useRef<(x?: number, y?: number) => void>(() => {});
  const [recovered, setRecovered] = useState(0);
  const [state, setState] = useState<'searching' | 'settled'>('searching');
  const { complete } = useProgress();
  const done = useRef(complete);
  done.current = complete;

  useEffect(() => {
    const canvas = ref.current!, g = canvas.getContext('2d')!;
    const still = reducedMotion();
    let view = fit(canvas), raf = 0, last = 0, acc = 0, visible = false, settled = false, shifts = 0, count = 0, iter = 0;
    let target = { x: 0.7, y: 0.4 };
    // Lower is better: distance to the optimum, with ripples that act as local traps.
    const cost = (x: number, y: number) => { const r = Math.hypot((x - target.x) * 1.6, y - target.y); return r + 0.035 * (1 - Math.cos(r * 34)); };
    const ps = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), vx: 0, vy: 0, bx: 0, by: 0, bc: Infinity, trail: [] as number[][] }));
    let best = { x: 0.5, y: 0.5, c: Infinity };
    const evaluate = () => { for (const p of ps) { const k = cost(p.x, p.y); if (k < p.bc) { p.bc = k; p.bx = p.x; p.by = p.y; } if (k < best.c) best = { x: p.x, y: p.y, c: k }; } };

    const step = () => {
      iter++;
      const w = Math.max(0.35, 0.72 - iter * 0.004);
      let spread = 0;
      for (const p of ps) {
        const r1 = Math.random(), r2 = Math.random();
        p.vx = w * p.vx + 1.49 * r1 * (p.bx - p.x) + 1.49 * r2 * (best.x - p.x);
        p.vy = w * p.vy + 1.49 * r1 * (p.by - p.y) + 1.49 * r2 * (best.y - p.y);
        const m = Math.hypot(p.vx, p.vy), cap = 0.055; if (m > cap) { p.vx *= cap / m; p.vy *= cap / m; }
        p.trail.push([p.x, p.y]); if (p.trail.length > 7) p.trail.shift();
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > 1) { p.vx *= -0.5; p.x = Math.max(0, Math.min(1, p.x)); }
        if (p.y < 0 || p.y > 1) { p.vy *= -0.5; p.y = Math.max(0, Math.min(1, p.y)); }
        spread += Math.hypot(p.x - best.x, p.y - best.y);
      }
      evaluate();
      if (!settled && best.c < 0.03 && spread / N < 0.05) {
        settled = true; setState('settled');
        if (shifts > count) { count++; setRecovered(count); if (count >= GOAL) done.current('swarm'); }
      }
    };
    shift.current = (x, y) => {
      const old = target;
      do { target = { x: x ?? 0.1 + Math.random() * 0.8, y: y ?? 0.12 + Math.random() * 0.76 }; } while (x === undefined && Math.hypot(target.x - old.x, target.y - old.y) < 0.35);
      // Old scores are stale after a shift. Scatter all but two particles.
      if (settled) shifts = count + 1;
      settled = false; iter = 0; best.c = Infinity;
      ps.forEach((p, i) => { p.bc = Infinity; p.trail = []; if (i > 1) { p.x = Math.random(); p.y = Math.random(); p.vx = p.vy = 0; } });
      evaluate(); setState('searching'); wake();
    };

    const draw = () => {
      const { w, h } = view, X = (v: number) => v * w, Y = (v: number) => v * h;
      g.fillStyle = '#160C3D'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#8A6BFF';
      for (let i = 1; i < 15; i++) { g.globalAlpha = Math.max(0.12, 0.85 - i * 0.06); g.lineWidth = i % 4 ? 1 : 2; g.beginPath(); g.ellipse(X(target.x), Y(target.y), (i * 0.075 * w) / 1.6, i * 0.075 * h, 0, 0, 7); g.stroke(); }
      g.globalAlpha = 1;
      g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(X(target.x) - 9, Y(target.y)); g.lineTo(X(target.x) + 9, Y(target.y)); g.moveTo(X(target.x), Y(target.y) - 9); g.lineTo(X(target.x), Y(target.y) + 9); g.stroke();
      for (const p of ps) {
        g.strokeStyle = '#8FDCFF'; g.globalAlpha = 0.35; g.lineWidth = 1.5; g.beginPath();
        p.trail.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.lineTo(X(p.x), Y(p.y)); g.stroke(); g.globalAlpha = 1;
        const a = Math.atan2(p.vy * h, p.vx * w);
        g.save(); g.translate(X(p.x), Y(p.y)); g.rotate(a); g.fillStyle = '#8FDCFF'; g.beginPath(); g.moveTo(9, 0); g.lineTo(-6, -5); g.lineTo(-3, 0); g.lineTo(-6, 5); g.closePath(); g.fill(); g.restore();
      }
    };
    const frame = (now: number) => {
      raf = 0; acc += Math.min(0.1, last ? (now - last) / 1000 : 0); last = now;
      const every = still ? 0.16 : 0.05;
      while (acc > every) { step(); acc -= every; }
      draw();
      if (visible && !(settled && iter > 140)) raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf && visible) { last = 0; raf = requestAnimationFrame(frame); } };
    const click = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); shift.current((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); };
    canvas.addEventListener('click', click as EventListener);
    const ro = new ResizeObserver(() => { view = fit(canvas); draw(); }); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }); io.observe(canvas);
    evaluate(); draw();
    return () => { cancelAnimationFrame(raf); canvas.removeEventListener('click', click as EventListener); ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <div className="game">
      <canvas ref={ref} className="game-stage swarm-stage" role="img" aria-label="A swarm of particles searching a contour map for its lowest point" />
      <div className="game-bar">
        <p role="status">{recovered >= GOAL ? 'Three recoveries. The swarm can handle change.' : state === 'settled' ? 'Settled. Click the map to move the target.' : 'The swarm is searching.'}</p>
        <p className="game-score">{Math.min(recovered, GOAL)} of {GOAL} recoveries</p>
        <button className="btn btn-small" onClick={() => shift.current()}>Move the target</button>
      </div>
    </div>
  );
}

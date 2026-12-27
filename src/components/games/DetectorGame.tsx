'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useProgress } from '@/lib/progress';

interface Box { x: number; y: number; w: number; h: number }
type Shot = Box & { label?: string; iou: number };
const VW = 960, VY = 48, VH = 505, TIME = 30, NEED = 4;
const targets = ['minibus', 'person 1', 'person 2', 'donkey', 'umbrella', 'coffee pot'];

const iou = (a: Box, b: Box) => {
  const w = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)), h = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y)), i = w * h;
  return i / (a.w * a.h + b.w * b.h - i || 1);
};

function Person({ jacket, bag }: { jacket: string; bag?: boolean }) {
  return (
    <>
      <path d="M-13 62 L-15 122 M13 62 L16 122" stroke="#1B1145" strokeWidth="13" strokeLinecap="round" />
      <path d="M-24 4 Q0 -14 24 4 L21 70 Q0 78 -21 70Z" fill={jacket} />
      <path d="M-22 10 Q-37 34 -30 58 M22 10 Q36 32 31 56" stroke={jacket} strokeWidth="12" fill="none" strokeLinecap="round" />
      <circle cy="-26" r="17" fill="#7A4A2E" /><path d="M-18 -28 Q-16 -47 0 -46 Q17 -47 18 -28 Q8 -37 -18 -28Z" fill="#17120F" />
      {bag && <rect x="23" y="52" width="21" height="26" rx="4" fill="#9ED8FF" />}
    </>
  );
}

export default function DetectorGame() {
  const svg = useRef<SVGSVGElement>(null);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const [mode, setMode] = useState<'ready' | 'play' | 'done'>('ready');
  const [left, setLeft] = useState(TIME);
  const [shots, setShots] = useState<Shot[]>([]);
  const [truth, setTruth] = useState<(Box & { label: string })[]>([]);
  const [drag, setDrag] = useState<{ x0: number; y0: number; x: number; y: number } | null>(null);
  const [revealed, setRevealed] = useState(false);
  const { complete } = useProgress();
  const hits = shots.filter((s) => s.label);

  const point = (cx: number, cy: number) => {
    const p = new DOMPoint(cx, cy).matrixTransform(svg.current!.getScreenCTM()!.inverse());
    return { x: Math.max(0, Math.min(VW, p.x)), y: Math.max(VY, Math.min(VH, p.y)) };
  };

  // Ground truth comes from the drawing itself, so the boxes always match it.
  const measure = useCallback(() => [...svg.current!.querySelectorAll<SVGGElement>('[data-obj]')].map((el) => {
    const r = el.getBoundingClientRect(), a = point(r.left, r.top), b = point(r.right, r.bottom);
    return { label: el.dataset.obj!, x: a.x, y: a.y, w: b.x - a.x, h: b.y - a.y };
  }), []);

  const start = () => { setTruth(measure()); setShots([]); setLeft(TIME); setRevealed(false); setMode('play'); };

  useEffect(() => {
    if (mode !== 'play') return;
    const end = Date.now() + TIME * 1000;
    const id = setInterval(() => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); setLeft(s); if (!s) setMode('done'); }, 200);
    return () => clearInterval(id);
  }, [mode]);

  useEffect(() => {
    if (mode === 'play' && hits.length === targets.length) setMode('done');
    if (mode !== 'ready' && hits.length >= NEED) complete('detector');
  }, [mode, hits.length, complete]);

  // Read the end point from the release itself: the last move may not have rendered yet.
  const release = (e: React.PointerEvent) => {
    const from = origin.current;
    origin.current = null;
    if (!from) return;
    const end = point(e.clientX, e.clientY);
    const b = { x: Math.min(from.x, end.x), y: Math.min(from.y, end.y), w: Math.abs(end.x - from.x), h: Math.abs(end.y - from.y) };
    setDrag(null);
    if (mode !== 'play' || b.w < 10 || b.h < 10) return;
    const open = truth.filter((t) => !hits.some((s) => s.label === t.label)).map((t) => ({ t, v: iou(b, t) })).sort((p, q) => q.v - p.v)[0];
    const hit = open && open.v >= 0.5;
    setShots((s) => [...s.filter((x) => x.label), { ...b, iou: open?.v ?? 0, label: hit ? open.t.label : undefined }]);
  };

  const mean = hits.length ? hits.reduce((s, x) => s + x.iou, 0) / hits.length : 0;
  const miss = shots.find((s) => !s.label);
  const message = mode === 'ready' ? 'Drag a tight box around each thing you spot.'
    : mode === 'play' ? (miss ? (miss.iou > 0.2 ? `Close: ${Math.round(miss.iou * 100)}% overlap. You need 50%.` : 'Nothing there. Try again.') : `Look for: ${targets.filter((t) => !hits.some((h) => h.label === t)).map((t) => t.replace(/ \d/, '')).filter((v, i, a) => a.indexOf(v) === i).join(', ')}`)
      : hits.length >= NEED ? `${hits.length} of ${targets.length} found, ${Math.round(mean * 100)}% average overlap.` : `${hits.length} of ${targets.length} found. You need ${NEED} to pass.`;

  return (
    <div className="game">
      <svg ref={svg} className="game-stage detector-stage" data-play={mode === 'play'} viewBox={`0 ${VY} ${VW} ${VH - VY}`} role="img"
        aria-label="A street in Addis Ababa with a minibus, two people, a donkey, an umbrella and a coffee pot"
        onPointerDown={(e) => { if (mode !== 'play') return; e.currentTarget.setPointerCapture(e.pointerId); const p = point(e.clientX, e.clientY); origin.current = p; setDrag({ x0: p.x, y0: p.y, ...p }); }}
        onPointerMove={(e) => { const o = origin.current; if (o) setDrag({ x0: o.x, y0: o.y, ...point(e.clientX, e.clientY) }); }}
        onPointerUp={release} onPointerCancel={() => { origin.current = null; setDrag(null); }}>
        <rect width={VW} height={VH} fill="#CDD6FF" />
        <circle cx="770" cy="92" r="40" fill="#fff" />
        <path d="M0 250 Q130 130 280 215 T560 180 T820 210 T960 160 V400 H0Z" fill="#A596F4" />
        <path d="M0 290 Q200 215 410 270 T960 240 V400 H0Z" fill="#7C63E6" />
        <g fill="#F1EEFF"><rect x="30" y="170" width="150" height="185" /><rect x="640" y="190" width="190" height="165" /></g>
        <g fill="#3C2FB0"><path d="M20 170 L105 128 L190 170Z" /><rect x="630" y="178" width="210" height="16" /></g>
        <g fill="#6C8CF5"><rect x="52" y="200" width="32" height="38" /><rect x="124" y="200" width="32" height="38" /><rect x="664" y="216" width="36" height="40" /><rect x="720" y="216" width="36" height="40" /><rect x="776" y="216" width="36" height="40" /><rect x="88" y="280" width="36" height="75" /></g>
        <rect y="352" width={VW} height="170" fill="#B7ABEC" /><rect y="395" width={VW} height="92" fill="#41367F" />
        <path d="M0 441 H960" stroke="#F1EEFF" strokeWidth="5" strokeDasharray="46 34" />
        <g data-obj="minibus" transform="translate(255 300)">
          <path d="M8 34 Q12 8 40 6 H198 Q232 8 246 50 L262 62 Q270 68 270 82 V116 H0 V52Z" fill="#F5F7F2" />
          <path d="M0 72 H269 V116 H0Z" fill="#2369C4" />
          <path d="M22 22 H72 V58 H16Z M82 22 H134 V58 H82Z M144 22 H190 V58 H144Z M200 22 Q222 28 232 58 H200Z" fill="#21384A" />
          <circle cx="56" cy="118" r="21" fill="#1B211F" /><circle cx="56" cy="118" r="9" fill="#C8D2CC" /><circle cx="212" cy="118" r="21" fill="#1B211F" /><circle cx="212" cy="118" r="9" fill="#C8D2CC" /><rect x="258" y="80" width="12" height="13" fill="#9ED8FF" />
        </g>
        <g data-obj="umbrella"><path d="M560 236 Q648 146 736 236 Q714 222 692 236 Q670 222 648 236 Q626 222 604 236 Q582 222 560 236Z" fill="#8B3DF5" /><path d="M648 190 V368" stroke="#3A2A1E" strokeWidth="6" /></g>
        <g><rect x="664" y="338" width="70" height="11" fill="#7A4A2E" /><path d="M674 349 V380 M724 349 V380" stroke="#7A4A2E" strokeWidth="7" /></g>
        <g data-obj="coffee pot"><path d="M690 338 Q674 336 676 319 Q678 304 692 302 L691 282 H704 L703 302 Q718 304 720 319 Q722 336 706 338Z" fill="#231A17" /><path d="M718 310 Q732 300 734 288 M678 310 Q664 308 668 324" stroke="#231A17" strokeWidth="5" fill="none" strokeLinecap="round" /></g>
        <g data-obj="person 1" transform="translate(590 300) scale(.82)"><Person jacket="#F5F7F2" /></g>
        <g data-obj="person 2" transform="translate(196 372) scale(.95)"><Person jacket="#9B2F5E" bag /></g>
        <g data-obj="donkey" transform="translate(790 330)">
          <path d="M22 58 V120 M44 60 V120 M92 60 V120 M110 56 V120" stroke="#6B6A66" strokeWidth="10" strokeLinecap="round" />
          <path d="M10 34 Q14 20 44 22 H94 L112 2 L120 -18 L127 1 L132 -16 L137 6 L158 26 Q162 36 150 38 L132 32 L122 60 Q108 74 80 70 H36 Q12 68 10 34Z" fill="#8B8A84" />
          <path d="M11 36 Q-4 48 0 74" stroke="#6B6A66" strokeWidth="6" fill="none" strokeLinecap="round" /><rect x="38" y="12" width="46" height="38" rx="8" fill="#4F7BFF" /><circle cx="136" cy="14" r="3" fill="#17120F" />
        </g>
        {(mode === 'done' || revealed) && truth.filter((t) => !hits.some((h) => h.label === t.label)).map((t) => (
          <g key={t.label}><rect x={t.x} y={t.y} width={t.w} height={t.h} fill="none" stroke="#1B1145" strokeWidth="3" strokeDasharray="9 7" /><Tag b={t} text={t.label.replace(/ \d/, '')} fill="#1B1145" color="#fff" /></g>
        ))}
        {shots.map((s, i) => (
          <g key={i}><rect x={s.x} y={s.y} width={s.w} height={s.h} fill="none" stroke={s.label ? '#2A0BE0' : '#fff'} strokeWidth="4" />{s.label && <Tag b={s} text={`${s.label.replace(/ \d/, '')} ${s.iou.toFixed(2)}`} fill="#2A0BE0" color="#fff" />}</g>
        ))}
        {drag && <rect x={Math.min(drag.x0, drag.x)} y={Math.min(drag.y0, drag.y)} width={Math.abs(drag.x - drag.x0)} height={Math.abs(drag.y - drag.y0)} fill="#2A0BE022" stroke="#2A0BE0" strokeWidth="4" />}
      </svg>
      <div className="game-bar">
        <p role="status">{message}</p>
        {mode !== 'ready' && <p className="game-score">{mode === 'play' ? `${left} s` : `Score ${Math.round(hits.length * mean * 100)}`}</p>}
        {mode === 'play'
          ? <button className="btn btn-small" onClick={() => setMode('done')}>Finish</button>
          : <button className="btn btn-main btn-small" onClick={start}>{mode === 'ready' ? 'Start the clock' : 'Play again'}</button>}
        {mode === 'ready' && <button className="btn btn-small" onClick={() => { setTruth(measure()); setRevealed(true); }}>Show the answers</button>}
      </div>
    </div>
  );
}

function Tag({ b, text, fill, color }: { b: Box; text: string; fill: string; color: string }) {
  const y = b.y > 26 ? b.y - 24 : b.y;
  return <g pointerEvents="none"><rect x={b.x - 2} y={y} width={text.length * 9.7 + 12} height="24" fill={fill} /><text x={b.x + 4} y={y + 17} fontSize="16" fontWeight="600" fontFamily="ui-monospace, monospace" fill={color}>{text}</text></g>;
}

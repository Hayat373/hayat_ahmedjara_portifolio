import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/** Skill balls: grab one, throw it, or tap it. Size follows how many projects use the skill. */

export interface Ball { name: string; group: number; uses: number }
export interface PitApi { shake: () => void; float: (on: boolean) => void; pick: (name: string | null) => void; dispose: () => void }

const TONES = [0x3f6bff, 0x7b32ff, 0xcbbcff, 0x9ed8ff, 0x3d1fd6];
const LIGHT = [false, false, true, true, false];
const H = 10, DEPTH = 1.7;

export function createPit(canvas: HTMLCanvasElement, balls: Ball[], onPick: (name: string) => void): PitApi {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(24, 1, 1, 80);
  const pm = new THREE.PMREMGenerator(renderer), room = new RoomEnvironment(), env = pm.fromScene(room, 0.04);
  scene.environment = env.texture; scene.environmentIntensity = 0.55; room.dispose(); pm.dispose();
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-5, 9, 8); scene.add(key);
  const trash: { dispose: () => void }[] = [renderer, env];
  const family = getComputedStyle(document.documentElement).getPropertyValue('--font-gabarito') || 'sans-serif';
  const sphere = new THREE.SphereGeometry(1, 40, 28), patch = new THREE.SphereGeometry(1.004, 24, 12, Math.PI / 2 - 1.05, 2.1, Math.PI / 2 - 0.56, 1.12);
  const mats = TONES.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.22, metalness: 0.02 }));
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.13, 0.05, 10, 60), new THREE.MeshBasicMaterial({ color: 0xffffff })); halo.visible = false; scene.add(halo);
  const shadeMat = new THREE.MeshBasicMaterial({ color: 0x0b0530, transparent: true, opacity: 0.35, depthWrite: false }), shadeGeo = new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2);
  trash.push(sphere, patch, halo.geometry, halo.material as THREE.Material, shadeMat, shadeGeo, ...mats);

  let W = 16, gravity = 26, w = 1, h = 1;
  const label = (b: Ball) => {
    const c = document.createElement('canvas'); c.width = 420; c.height = 224; const g = c.getContext('2d')!;
    const words = b.name.split(' '); let lines = [b.name];
    if (b.name.length > 9 && words.length > 1) { lines = []; for (const wd of words) { const l = lines[lines.length - 1]; if (l && (l + ' ' + wd).length <= 12) lines[lines.length - 1] = `${l} ${wd}`; else lines.push(wd); } }
    let px = 92; const fits = () => { g.font = `700 ${px}px ${family}`; return lines.every((l) => g.measureText(l).width < 360) && lines.length * px * 1.05 < 214; };
    while (!fits() && px > 22) px -= 2;
    g.fillStyle = LIGHT[b.group] ? '#1B1145' : '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    lines.forEach((l, i) => g.fillText(l, 210, 112 + (i - (lines.length - 1) / 2) * px * 1.05 + px * 0.05));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }); trash.push(t, m); return m;
  };
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const bs = balls.map((b, i) => {
    const m = new THREE.Mesh(sphere, mats[b.group]); m.add(new THREE.Mesh(patch, label(b)));
    const s = new THREE.Mesh(shadeGeo, shadeMat); scene.add(m, s);
    return { ...b, m, s, r: 0.62 + 0.2 * Math.sqrt(b.uses), base: 0.62 + 0.2 * Math.sqrt(b.uses), p: new THREE.Vector3((rnd() - 0.5) * 12, 6 + i * 0.75, (rnd() - 0.5) * 2), v: new THREE.Vector3(), a: new THREE.Vector3(), inside: false };
  });

  let held: (typeof bs)[number] | null = null, hover: (typeof bs)[number] | null = null, picked: string | null = null;
  const grab = new THREE.Vector3(), off = new THREE.Vector3(), tmp = new THREE.Vector3(), n = new THREE.Vector3(), q = new THREE.Quaternion(), home = new THREE.Quaternion(), axis = new THREE.Vector3(), front = new THREE.Vector3(0, 0, 1);
  const step = (dt: number) => {
    for (const b of bs) {
      if (b === held) { tmp.copy(grab).add(off).sub(b.p); b.v.lerp(tmp.multiplyScalar(16), 0.55); if (b.v.length() > 34) b.v.setLength(34); }
      else { b.v.y -= gravity * dt; b.v.z -= b.p.z * 3 * dt; b.v.multiplyScalar(1 - (gravity ? 0.25 : 0.12) * dt); }
      b.p.addScaledVector(b.v, dt);
    }
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
        const a = bs[i], b = bs[j], r = a.r + b.r; n.subVectors(b.p, a.p); const d2 = n.lengthSq(); if (d2 >= r * r || !d2) continue;
        const d = Math.sqrt(d2); n.divideScalar(d); const ma = a === held ? 1e6 : a.r ** 3, mb = b === held ? 1e6 : b.r ** 3, sum = ma + mb, push = (r - d) * 0.8;
        a.p.addScaledVector(n, (-push * mb) / sum); b.p.addScaledVector(n, (push * ma) / sum);
        const vn = tmp.subVectors(b.v, a.v).dot(n); if (vn < 0) { const k = -vn * (vn < -1.5 ? 1.45 : 1); a.v.addScaledVector(n, (-k * mb) / sum); b.v.addScaledVector(n, (k * ma) / sum); }
      }
      for (const b of bs) {
        const wall = (ax: 'x' | 'y' | 'z', lim: number, dir: 1 | -1) => { if (dir * b.p[ax] > lim - b.r) { b.p[ax] = dir * (lim - b.r); if (dir * b.v[ax] > 0) b.v[ax] *= Math.abs(b.v[ax]) > 1.6 ? -0.5 : 0; } };
        wall('x', W / 2, 1); wall('x', W / 2, -1); wall('z', DEPTH, 1); wall('z', DEPTH, -1);
        if (b.p.y < b.r) { b.p.y = b.r; if (b.v.y < 0) b.v.y *= b.v.y < -1.6 ? -0.45 : 0; b.v.x *= 1 - 1.2 * dt; }
        // They fall in from above; once inside, the ceiling holds them.
        if (b.p.y < H - 0.5 - b.r) b.inside = true; else if (b.inside) { b.p.y = H - 0.5 - b.r; if (b.v.y > 0) b.v.y *= -0.5; }
      }
    }
    for (const b of bs) {
      // Roll with motion, then ease upright so the name can be read
      axis.set(b.v.y * 0.25, b.v.x * 0.35, -b.v.x).divideScalar(b.r); b.a.lerp(axis, Math.min(1, dt * 8));
      const sp = b.a.length(); if (sp > 0.02) { q.setFromAxisAngle(tmp.copy(b.a).divideScalar(sp), sp * dt); b.m.quaternion.premultiply(q); }
      home.setFromUnitVectors(front, tmp.subVectors(camera.position, b.p).normalize());
      b.m.quaternion.slerp(home, Math.min(1, dt * 5 / (1 + b.v.lengthSq() * 0.35)));
    }
  };

  let raf = 0, last = 0, visible = false, dead = false, calm = 0;
  const steps = [Math.min(devicePixelRatio || 1, 2), 1, 0.75].filter((s, i, a) => !i || s < a[i - 1]); let ql = 0, slow = 0, cnt = 0;
  const place = () => {
    for (const b of bs) { b.r += ((b === hover || b === held ? 1.06 : 1) * b.base - b.r) * 0.25; b.m.position.copy(b.p); b.m.scale.setScalar(b.r); b.s.position.set(b.p.x, 0.01, b.p.z); const k = Math.max(0, 1 - (b.p.y - b.r) / 5); b.s.scale.setScalar(b.r * 0.9 * k + 0.001); }
    const p = bs.find((b) => b.name === picked); halo.visible = !!p; if (p) { halo.position.copy(p.p); halo.scale.setScalar(p.r); halo.lookAt(camera.position); }
  };
  const frame = (now: number) => {
    raf = 0; if (dead) return;
    const raw = last ? (now - last) / 1000 : 0.016; last = now;
    slow += Math.min(raw, 0.2); if (++cnt === 45) { if (slow / cnt > 0.03 && ql < steps.length - 1) { ql++; size(); } slow = cnt = 0; }
    let left = Math.min(raw, 0.1); while (left > 0) { step(Math.min(left, 1 / 90)); left -= 1 / 90; }
    place(); renderer.render(scene, camera);
    // Rest once everything has settled
    calm = !held && gravity && bs.every((b) => b.v.lengthSq() < 0.05) ? calm + 1 : 0;
    if (visible && calm < 90) raf = requestAnimationFrame(frame);
  };
  const wake = () => { calm = 0; if (!raf && visible && !dead) { last = 0; raf = requestAnimationFrame(frame); } };
  const size = () => {
    w = canvas.clientWidth || 1; h = canvas.clientHeight || 1; renderer.setPixelRatio(steps[ql]); renderer.setSize(w, h, false);
    camera.aspect = w / h; const dist = H / 2 / Math.tan((camera.fov * Math.PI) / 360); camera.position.set(0, H / 2 + 0.6, dist + DEPTH); camera.lookAt(0, H / 2 - 0.05, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    W = H * camera.aspect * 0.985;
    // Fill about the same share of a phone screen as of a desktop one
    const area = bs.reduce((s, b) => s + (0.62 + 0.2 * Math.sqrt(b.uses)) ** 2, 0) * Math.PI, k = Math.min(1.45, Math.sqrt((W * H * 0.62) / area));
    for (const b of bs) b.base = (0.62 + 0.2 * Math.sqrt(b.uses)) * k;
    wake();
  };

  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), mouse = new THREE.Vector2();
  const hit = (cx: number, cy: number) => {
    const r = canvas.getBoundingClientRect(); mouse.set(((cx - r.left) / r.width) * 2 - 1, 1 - ((cy - r.top) / r.height) * 2); ray.setFromCamera(mouse, camera);
    let best: (typeof bs)[number] | null = null, bd = Infinity;
    for (const b of bs) if (ray.ray.distanceToPoint(b.p) < b.r) { const d = b.p.distanceTo(camera.position) - b.r; if (d < bd) { bd = d; best = b; } }
    return best;
  };
  let id = -1, moved = 0, sx = 0, sy = 0;
  const down = (e: PointerEvent) => {
    const b = hit(e.clientX, e.clientY); if (!b) return;
    held = b; id = e.pointerId; moved = 0; sx = e.clientX; sy = e.clientY; canvas.setPointerCapture(id);
    plane.constant = -b.p.z; ray.ray.intersectPlane(plane, grab); off.subVectors(b.p, grab); canvas.style.cursor = 'grabbing'; wake();
  };
  const move = (e: PointerEvent) => {
    if (held && e.pointerId === id) {
      moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy));
      const r = canvas.getBoundingClientRect(); mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2); ray.setFromCamera(mouse, camera); ray.ray.intersectPlane(plane, grab); wake();
    } else if (e.pointerType === 'mouse') { const b = hit(e.clientX, e.clientY); if (b !== hover) { hover = b; canvas.style.cursor = b ? 'grab' : ''; wake(); } }
  };
  const upp = (e: PointerEvent) => { if (!held || e.pointerId !== id) return; const b = held; held = null; canvas.style.cursor = 'grab'; if (moved < 7 && e.type === 'pointerup') { b.v.set(0, 5, 0); picked = b.name; onPick(b.name); } wake(); };
  const leave = () => { if (hover) { hover = null; wake(); } };
  // Stop the page scrolling only when a finger lands on a ball
  const ts = (e: TouchEvent) => { const f = e.touches[0]; if (f && hit(f.clientX, f.clientY)) e.preventDefault(); };
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', upp); canvas.addEventListener('pointercancel', upp); canvas.addEventListener('pointerleave', leave); canvas.addEventListener('touchstart', ts, { passive: false });
  const ro = new ResizeObserver(size); ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }, { rootMargin: '-60px' }); io.observe(canvas);
  size();
  if (still) { visible = true; for (let i = 0; i < 700; i++) step(1 / 90); visible = false; place(); renderer.render(scene, camera); }

  return {
    shake: () => { for (const b of bs) b.v.set((Math.random() - 0.5) * 22, 9 + Math.random() * 13, (Math.random() - 0.5) * 6); wake(); },
    float: (f) => { gravity = f ? 0 : 26; if (f) for (const b of bs) b.v.set((Math.random() - 0.5) * 4, 1 + Math.random() * 4, (Math.random() - 0.5) * 2); wake(); },
    pick: (name) => { picked = name; const b = bs.find((x) => x.name === name); if (b) b.v.y = 6; wake(); },
    dispose: () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerup', upp); canvas.removeEventListener('pointercancel', upp); canvas.removeEventListener('pointerleave', leave); canvas.removeEventListener('touchstart', ts); trash.forEach((x) => x.dispose()); },
  };
}

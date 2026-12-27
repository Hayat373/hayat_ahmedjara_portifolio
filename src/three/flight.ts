import * as THREE from 'three';

/** The home page world: a blue-hour highland with jacaranda trees, project gates and a hiker to rescue. */

export type Phase = 'idle' | 'search' | 'return' | 'won' | 'lost';
export interface Hud { battery: number; dist: number; bearing: string; conf: number; lock: number }
export interface Gate { id: string; title: string }
export interface FlightEvents {
  phase: (p: Phase, r?: { time: number; auto: boolean }) => void;
  hud: (h: Hud) => void;
  gate: (id: string) => void;
  ready: () => void;
}
export interface FlightApi { start: (auto: boolean) => void; quit: () => void; dispose: () => void }

const S = 130, WATER = -1.2, ALT = 7, BATTERY = 120, SIGHT = 34, NEAR = 11, TOP = 27;
const PAD = { x: 0, z: 0, h: 3 };
const SPOTS = [[74, -78], [-88, -62], [92, 44], [-70, 84], [18, -100]];
const GATES = [[20, -40], [-42, -30], [66, -8], [-56, 34], [44, 62], [-14, -84]];

const DAY = { top: 0x4a5cf0, horizon: 0xd6d0ff, sun: 0xffffff, low: 0x7f92f5, mid: 0xa89cf8, high: 0xd3c9ff, water: 0x2f55e8, bloom: [0x6a2be0, 0x8b4df2, 0xb07cff], trunk: 0x35246e, wall: 0xffffff, roof: 0x3c2fb0, door: 0x2a1a72, hemi: 2.0, key: 1.9, sky: 0xffffff, bounce: 0x9a8cf0, star: 0, petal: 0x9a5cff, column: 0x4a1fd0 };
const NIGHT = { top: 0x090428, horizon: 0x46309f, sun: 0xd9d0ff, low: 0x272d92, mid: 0x4534ac, high: 0x7f6fe0, water: 0x2440c4, bloom: [0x7b3dff, 0x9a62ff, 0xc39cff], trunk: 0x1a1048, wall: 0x9d92e6, roof: 0x2a1f86, door: 0xcfe6ff, hemi: 1.8, key: 1.7, sky: 0xaaa0ff, bounce: 0x2a1c80, star: 1, petal: 0xb68cff, column: 0x9ed8ff };

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const river = (z: number) => 36 + 16 * Math.sin(z * 0.045);

function ground(x: number, z: number) {
  let h = 8 * Math.sin(x * 0.021 + 1.3) * Math.cos(z * 0.027 - 0.6) + 4.5 * Math.sin(x * 0.047 - z * 0.036 + 2.1) + 2.2 * Math.cos(x * 0.083 + z * 0.075) + 3;
  h += 34 * smooth(0.74, 1.12, Math.max(Math.abs(x), Math.abs(z)) / S) * (0.75 + 0.25 * Math.sin(x * 0.11 + z * 0.09));
  h = mix(-3.4, h, smooth(4, 17, Math.abs(x - river(z))));
  return mix(PAD.h, h, smooth(9, 26, Math.hypot(x - PAD.x, z - PAD.z)));
}
const floor = (x: number, z: number) => Math.max(ground(x, z), WATER);

/** Nearest dry, fairly level place to a wanted point. */
function dry([x, z]: number[]) {
  for (let r = 0; r < 40; r += 3) for (let a = 0; a < 8; a++) {
    const px = x + Math.cos(a * 0.785) * r, pz = z + Math.sin(a * 0.785) * r, h = ground(px, pz);
    if (h > 0.5 && Math.abs(ground(px + 3, pz) - h) < 1.6 && Math.abs(ground(px, pz + 3) - h) < 1.6) return { x: px, z: pz };
  }
  return { x, z };
}

export function createFlight(canvas: HTMLCanvasElement, tag: HTMLElement, stick: HTMLElement, gates: Gate[], on: FlightEvents): FlightApi {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, 1, 0.3, 520);
  const fog = new THREE.Fog(0xffffff, 55, 215);
  scene.fog = fog;
  const trash: { dispose: () => void }[] = [renderer];
  const keep = <T extends { dispose: () => void }>(x: T) => { trash.push(x); return x; };
  const lambert = (o: THREE.MeshLambertMaterialParameters = {}) => keep(new THREE.MeshLambertMaterial({ flatShading: true, ...o }));
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(keep(g), m); o.position.set(x, y, z); return o; };
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Light and sky
  const hemi = new THREE.HemisphereLight(), key = new THREE.DirectionalLight();
  key.position.set(-60, 70, -40); scene.add(hemi, key);
  const skyMat = keep(new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new THREE.Color() }, low: { value: new THREE.Color() } },
    vertexShader: 'varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 low; varying float h; void main(){ gl_FragColor = vec4(mix(low, top, pow(clamp(h * 1.35, 0.0, 1.0), 0.62)), 1.0); \n#include <colorspace_fragment>\n }',
  }));
  const sky = mesh(new THREE.SphereGeometry(400, 24, 16), skyMat); sky.renderOrder = -2; scene.add(sky);
  const sunMat = keep(new THREE.MeshBasicMaterial({ fog: false, depthWrite: false }));
  const sun = mesh(new THREE.CircleGeometry(17, 40), sunMat); sun.renderOrder = -1; sky.add(sun);
  sun.position.set(120, 105, -300); sun.lookAt(0, 0, 0);
  const starPos = new Float32Array(900);
  for (let i = 0; i < 300; i++) { const a = rnd() * 6.283, y = 0.08 + rnd() * 0.9, r = Math.sqrt(1 - y * y); starPos.set([Math.cos(a) * r * 380, y * 380, Math.sin(a) * r * 380], i * 3); }
  const starGeo = keep(new THREE.BufferGeometry()); starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, keep(new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.8, depthWrite: false }))); sky.add(stars);

  // Land: one colour per face, so the facets read
  const plane = new THREE.PlaneGeometry(S * 2.5, S * 2.5, 110, 110); plane.rotateX(-Math.PI / 2);
  const pp = plane.attributes.position;
  for (let i = 0; i < pp.count; i++) { const x = pp.getX(i) + (rnd() - 0.5) * 1.3, z = pp.getZ(i) + (rnd() - 0.5) * 1.3; pp.setXYZ(i, x, ground(x, z), z); }
  const land = plane.toNonIndexed(); plane.dispose(); land.computeVertexNormals();
  land.setAttribute('color', new THREE.BufferAttribute(new Float32Array(land.attributes.position.count * 3), 3));
  scene.add(mesh(land, lambert({ vertexColors: true })));
  const waterMat = lambert({ transparent: true, opacity: 0.88 });
  const water = mesh(new THREE.PlaneGeometry(S * 2.5, S * 2.5), waterMat, 0, WATER, 0); water.rotation.x = -Math.PI / 2; scene.add(water);

  // Jacarandas, each standing on its own fallen petals
  const dummy = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0), nrm = new THREE.Vector3();
  const trees: { x: number; z: number; s: number; c: number }[] = [];
  const spots = SPOTS.map(dry);
  for (let i = 0; i < 1500 && trees.length < 330; i++) {
    const x = (rnd() - 0.5) * 2 * S, z = (rnd() - 0.5) * 2 * S, h = ground(x, z);
    if (h < 0.2 || h > 17 || Math.hypot(x, z) < 28 || spots.some((p) => Math.hypot(p.x - x, p.z - z) < 7)) continue;
    if (Math.sin(x * 0.06) + Math.cos(z * 0.07 + 1) < -0.35) continue;
    trees.push({ x, z, s: 0.8 + rnd() * 0.75, c: Math.floor(rnd() * 3) });
  }
  const T = trees.length;
  const trunkMat = lambert(), bloomMat = lambert(), carpetMat = keep(new THREE.MeshLambertMaterial({ transparent: true, opacity: 0.5, depthWrite: false }));
  const trunks = new THREE.InstancedMesh(keep(new THREE.CylinderGeometry(0.16, 0.34, 3, 5)), trunkMat, T);
  const blooms = new THREE.InstancedMesh(keep(new THREE.IcosahedronGeometry(1, 1)), bloomMat, T * 3);
  const carpet = new THREE.InstancedMesh(keep(new THREE.CircleGeometry(2.5, 9).rotateX(-Math.PI / 2)), carpetMat, T);
  trees.forEach(({ x, z, s }, i) => {
    const h = ground(x, z);
    dummy.rotation.set(0, rnd() * 6, (rnd() - 0.5) * 0.2); dummy.position.set(x, h + 1.3 * s, z); dummy.scale.setScalar(s); dummy.updateMatrix(); trunks.setMatrixAt(i, dummy.matrix);
    [[0, 3.7, 0, 1.75], [1.25, 3.1, 0.5, 1.2], [-1.1, 3.2, -0.6, 1.3]].forEach(([dx, dy, dz, r], k) => {
      dummy.position.set(x + dx * s, h + dy * s, z + dz * s); dummy.rotation.set(rnd() * 3, rnd() * 3, 0); dummy.scale.set(r * s, r * s * 0.78, r * s); dummy.updateMatrix(); blooms.setMatrixAt(i * 3 + k, dummy.matrix);
    });
    nrm.set(ground(x - 1, z) - ground(x + 1, z), 2, ground(x, z - 1) - ground(x, z + 1)).normalize();
    dummy.position.set(x, h + 0.2, z); dummy.scale.setScalar(s); dummy.quaternion.setFromUnitVectors(up, nrm); dummy.updateMatrix(); carpet.setMatrixAt(i, dummy.matrix);
  });
  scene.add(trunks, blooms, carpet); trash.push(trunks, blooms, carpet);

  // A village of round houses by the pad
  const homes: { x: number; z: number; s: number }[] = [];
  for (let i = 0; i < 400 && homes.length < 24; i++) {
    const a = rnd() * 6.283, r = 27 + rnd() * 20, x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (ground(x, z) < 0.6 || homes.some((p) => Math.hypot(p.x - x, p.z - z) < 6)) continue;
    homes.push({ x, z, s: 1.1 + rnd() * 0.7 });
  }
  const wallMat = lambert(), roofMat = lambert(), doorMat = keep(new THREE.MeshBasicMaterial());
  const walls = new THREE.InstancedMesh(keep(new THREE.CylinderGeometry(1, 1.05, 1.6, 10)), wallMat, homes.length);
  const roofs = new THREE.InstancedMesh(keep(new THREE.ConeGeometry(1.55, 1.5, 10)), roofMat, homes.length);
  const doors = new THREE.InstancedMesh(keep(new THREE.BoxGeometry(0.5, 0.95, 0.12)), doorMat, homes.length);
  homes.forEach(({ x, z, s }, i) => {
    const h = ground(x, z), a = Math.atan2(-x, -z);
    dummy.rotation.set(0, a, 0); dummy.scale.setScalar(s);
    dummy.position.set(x, h + 0.6 * s, z); dummy.updateMatrix(); walls.setMatrixAt(i, dummy.matrix);
    dummy.position.y = h + 2.1 * s; dummy.updateMatrix(); roofs.setMatrixAt(i, dummy.matrix);
    dummy.position.set(x + Math.sin(a) * s, h + 0.75 * s, z + Math.cos(a) * s); dummy.updateMatrix(); doors.setMatrixAt(i, dummy.matrix);
  });
  scene.add(walls, roofs, doors); trash.push(walls, roofs, doors);

  // Text drawn to a texture, in the site's own type
  const family = getComputedStyle(document.documentElement).getPropertyValue('--font-gabarito') || 'sans-serif';
  const picture = (w: number, h: number, paint: (g: CanvasRenderingContext2D) => void) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d')!);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  };

  // Landing pad
  const padTop = keep(new THREE.MeshBasicMaterial({ map: picture(256, 256, (g) => {
    g.fillStyle = '#F4F1FF'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#4A1FD0'; g.lineWidth = 14; g.beginPath(); g.arc(128, 128, 102, 0, 7); g.stroke();
    g.lineWidth = 24; g.beginPath(); g.moveTo(92, 72); g.lineTo(92, 184); g.moveTo(164, 72); g.lineTo(164, 184); g.moveTo(92, 128); g.lineTo(164, 128); g.stroke();
  }) }));
  const padSide = lambert({ color: 0x2c1690 });
  const pad = new THREE.Mesh(keep(new THREE.CylinderGeometry(4.6, 5, 0.9, 32)), [padSide, padTop, padSide]); pad.position.set(PAD.x, PAD.h + 0.35, PAD.z); scene.add(pad);

  // Drone
  const drone = new THREE.Group(), body = new THREE.Group(); drone.add(body);
  const white = keep(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 })), violet = keep(new THREE.MeshStandardMaterial({ color: 0x4a1fd0, roughness: 0.4 })), dark = keep(new THREE.MeshStandardMaterial({ color: 0x150a40, roughness: 0.3 })), eyeMat = keep(new THREE.MeshBasicMaterial({ color: 0x8fdcff }));
  const hull = mesh(new THREE.SphereGeometry(1, 24, 16), white); hull.scale.set(0.95, 0.5, 1.3);
  const belly = mesh(new THREE.SphereGeometry(1, 24, 12), violet, 0, -0.14, 0.05); belly.scale.set(0.84, 0.44, 1.14);
  const face = mesh(new THREE.SphereGeometry(0.46, 18, 14), dark, 0, 0.02, -0.98); face.scale.set(1.15, 0.72, 0.8);
  const eye = mesh(new THREE.SphereGeometry(0.17, 14, 12), eyeMat, 0, 0.03, -1.32);
  body.add(hull, belly, face, eye);
  const armGeo = keep(new THREE.CylinderGeometry(0.1, 0.13, 1.9, 8)), ringGeo = keep(new THREE.TorusGeometry(0.88, 0.075, 8, 28)), bladeGeo = keep(new THREE.BoxGeometry(1.56, 0.03, 0.14)), hubGeo = keep(new THREE.CylinderGeometry(0.16, 0.16, 0.34, 10)), discGeo = keep(new THREE.CircleGeometry(0.84, 24)), legGeo = keep(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 6));
  const discMat = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
  const blades: THREE.Mesh[] = [];
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const arm = new THREE.Mesh(armGeo, white); arm.position.set(sx * 0.95, 0.06, sz * 0.85); arm.rotation.set(Math.PI / 2, 0, 0); arm.rotation.z = -sx * sz * 0.84; body.add(arm);
    const x = sx * 1.62, z = sz * 1.46;
    const hub = new THREE.Mesh(hubGeo, violet); hub.position.set(x, 0.16, z);
    const guard = new THREE.Mesh(ringGeo, sz < 0 ? violet : white); guard.position.set(x, 0.3, z); guard.rotation.x = Math.PI / 2;
    const blade = new THREE.Mesh(bladeGeo, dark); blade.position.set(x, 0.37, z); blades.push(blade);
    const disc = new THREE.Mesh(discGeo, discMat); disc.position.set(x, 0.36, z); disc.rotation.x = -Math.PI / 2;
    const leg = new THREE.Mesh(legGeo, dark); leg.position.set(sx * 0.6, -0.6, sz * 0.6);
    body.add(hub, guard, blade, disc, leg);
  }
  const kitMat = keep(new THREE.MeshStandardMaterial({ color: 0x8fdcff, roughness: 0.5 })), kitGeo = keep(new THREE.BoxGeometry(0.7, 0.55, 0.7));
  const cargo = new THREE.Mesh(kitGeo, kitMat); cargo.position.y = -0.72; body.add(cargo);
  scene.add(drone);
  const shadow = mesh(new THREE.CircleGeometry(1.9, 24).rotateX(-Math.PI / 2), keep(new THREE.MeshBasicMaterial({ color: 0x150a40, transparent: true, opacity: 0.32, depthWrite: false }))); shadow.renderOrder = 1; scene.add(shadow);
  const chevron = new THREE.Shape(); chevron.moveTo(0, 1.1); chevron.lineTo(0.95, -0.8); chevron.lineTo(0, -0.3); chevron.lineTo(-0.95, -0.8); chevron.closePath();
  const arrow = mesh(new THREE.ExtrudeGeometry(chevron, { depth: 0.22, bevelEnabled: false }).rotateX(-Math.PI / 2 + 0.6), eyeMat); scene.add(arrow);

  // Falling kit
  const kit = new THREE.Group(); kit.add(new THREE.Mesh(kitGeo, kitMat));
  const chute = mesh(new THREE.SphereGeometry(1.3, 12, 6, 0, 6.3, 0, 1.4), keep(new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, flatShading: true })), 0, 1.5, 0); kit.add(chute); scene.add(kit);

  // Hiker
  const hiker = new THREE.Group();
  const coat = mesh(new THREE.CapsuleGeometry(0.5, 0.9, 4, 10), white, 0, 1.3, 0), head = mesh(new THREE.SphereGeometry(0.36, 14, 12), keep(new THREE.MeshLambertMaterial({ color: 0x7a4a2e })), 0, 2.5, 0), hair = mesh(new THREE.SphereGeometry(0.4, 14, 8, 0, 6.3, 0, 1.5), dark, 0, 2.56, 0.03), pack = mesh(new THREE.BoxGeometry(0.75, 0.95, 0.45), violet, 0, 1.55, 0.55);
  const limb = keep(new THREE.CapsuleGeometry(0.14, 0.85, 3, 8).translate(0, 0.45, 0));
  const armL = new THREE.Mesh(limb, white), armR = new THREE.Mesh(limb, white); armL.position.set(-0.5, 1.8, 0); armR.position.set(0.5, 1.8, 0);
  hiker.add(coat, head, hair, pack, armL, armR); hiker.scale.setScalar(1.25); scene.add(hiker);
  const columnMat = keep(new THREE.MeshBasicMaterial({ map: picture(4, 128, (g) => { const l = g.createLinearGradient(0, 128, 0, 0); l.addColorStop(0, 'rgba(255,255,255,.5)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(0, 0, 4, 128); }), transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false }));
  const column = mesh(new THREE.CylinderGeometry(1.3, 1.3, 70, 20, 1, true), columnMat); scene.add(column);

  // Project gates
  const hoopGeo = keep(new THREE.TorusGeometry(3.6, 0.34, 10, 40));
  const hoops = gates.slice(0, GATES.length).map((info, i) => {
    const [x, z] = GATES[i], y = floor(x, z) + ALT;
    const mat = keep(new THREE.MeshStandardMaterial({ color: 0x5b2be0, emissive: 0x4a1fd0, emissiveIntensity: 0.7, roughness: 0.3 }));
    const hoop = new THREE.Mesh(hoopGeo, mat); hoop.position.set(x, y, z); hoop.lookAt(PAD.x, y, PAD.z); scene.add(hoop);
    const tex = picture(640, 128, (g) => {
      let px = 58; do { g.font = `700 ${px}px ${family}`; px -= 2; } while (g.measureText(info.title).width > 560 && px > 20);
      const w = g.measureText(info.title).width + 64; g.fillStyle = '#1B1145'; g.beginPath(); g.roundRect(320 - w / 2, 14, w, 100, 30); g.fill();
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(info.title, 320, 66);
    });
    const label = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }))); label.position.set(x, y + 5.6, z); label.scale.set(12.5, 2.5, 1); scene.add(label);
    return { ...info, x, y, z, hoop, mat, taken: false, pop: 0 };
  });

  // Petals in the air, and a burst for gates
  const dot = picture(32, 32, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(16, 16, 13, 8, 0.6, 0, 7); g.fill(); });
  const cloud = (n: number, size: number) => {
    const g = keep(new THREE.BufferGeometry()), p = new Float32Array(n * 3); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const m = keep(new THREE.PointsMaterial({ map: dot, size, transparent: true, depthWrite: false, alphaTest: 0.2 })), o = new THREE.Points(g, m); o.frustumCulled = false; scene.add(o); return { p, g, m, o, n };
  };
  const petals = cloud(still ? 0 : 220, 0.42), burst = cloud(48, 0.7), burstV = new Float32Array(48 * 3); let burstLife = 0;
  for (let i = 0; i < petals.n; i++) petals.p.set([(rnd() - 0.5) * 70, rnd() * 28, (rnd() - 0.5) * 70], i * 3);

  // Theme
  const col = new THREE.Color(), low = new THREE.Color(), mid = new THREE.Color(), high = new THREE.Color();
  const dress = () => {
    const c = document.documentElement.dataset.theme === 'night' ? NIGHT : DAY;
    skyMat.uniforms.top.value.set(c.top); skyMat.uniforms.low.value.set(c.horizon); fog.color.set(c.horizon); sunMat.color.set(c.sun); stars.visible = !!c.star;
    hemi.color.set(c.sky); hemi.groundColor.set(c.bounce); hemi.intensity = c.hemi; key.intensity = c.key; key.color.set(c.sky);
    waterMat.color.set(c.water); trunkMat.color.set(c.trunk); carpetMat.color.set(c.petal); petals.m.color.set(c.petal); burst.m.color.set(c.column); columnMat.color.set(c.column);
    wallMat.color.set(c.wall); roofMat.color.set(c.roof); doorMat.color.set(c.door);
    bloomMat.emissive.set(c.star ? 0x2a0d80 : 0x000000);
    trees.forEach((t, i) => { for (let k = 0; k < 3; k++) blooms.setColorAt(i * 3 + k, col.set(c.bloom[(t.c + k) % 3])); }); blooms.instanceColor!.needsUpdate = true;
    low.set(c.low); mid.set(c.mid); high.set(c.high);
    const p = land.attributes.position, a = land.attributes.color as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i += 3) {
      const h = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, j = Math.sin(i * 12.9898) * 0.06;
      if (h < 9) col.lerpColors(low, mid, clamp((h + 2) / 11 + j, 0, 1)); else col.lerpColors(mid, high, clamp((h - 9) / 16 + j, 0, 1));
      for (let k = 0; k < 3; k++) a.setXYZ(i + k, col.r, col.g, col.b);
    }
    a.needsUpdate = true;
  };
  dress();

  // State
  let phase: Phase = 'idle', auto = false, t = 0, raf = 0, last = 0, hudAt = 0, visible = true, dead = false;
  let battery = BATTERY, flown = 0, lock = 0, spot = 0, blend = 0, spin = 0.55, spinV = 0, flip = 0, dropAt = -9, w = 1, h = 1;
  const d = { x: PAD.x, y: PAD.h + 6, z: PAD.z, vx: 0, vz: 0, yaw: 0, turn: 0, roll: 0, pitch: 0 };
  let camYaw = 0, person = spots[0];
  const keys = new Set<string>();
  let aim: { x: number; y: number } | null = null, touch: { id: number; x: number; y: number } | null = null, orbit: { id: number; x: number; moved: number } | null = null;
  const camP = new THREE.Vector3(), camL = new THREE.Vector3(), idleP = new THREE.Vector3(), idleL = new THREE.Vector3(), v = new THREE.Vector3();
  const playing = () => phase === 'search' || phase === 'return';
  const setPhase = (p: Phase, r?: { time: number; auto: boolean }) => { phase = p; on.phase(p, r); };

  const start = (a: boolean) => {
    auto = a; battery = BATTERY; flown = lock = 0; aim = touch = null; keys.clear(); dropAt = -9; cargo.visible = true;
    person = spots[spot++ % spots.length];
    Object.assign(d, { x: PAD.x, z: PAD.z, vx: 0, vz: 0, yaw: Math.atan2(-person.x, -person.z) + 0.5 }); camYaw = d.yaw;
    for (const g of hoops) { g.taken = false; g.pop = 0; g.hoop.visible = true; g.hoop.scale.setScalar(1); g.mat.emissive.set(0x4a1fd0); g.mat.color.set(0x5b2be0); }
    setPhase('search'); canvas.focus({ preventScroll: true }); wake();
  };
  const quit = () => { Object.assign(d, { x: PAD.x, z: PAD.z, vx: 0, vz: 0 }); cargo.visible = true; stick.style.display = 'none'; setPhase('idle'); wake(); };

  const steer = () => {
    let turn = 0, go = 0;
    if (keys.has('arrowleft') || keys.has('a')) turn += 1;
    if (keys.has('arrowright') || keys.has('d')) turn -= 1;
    if (keys.has('arrowup') || keys.has('w')) go += 1;
    if (keys.has('arrowdown') || keys.has('s')) go -= 0.6;
    if (!turn && !go && aim) {
      const dead = Math.abs(aim.x) < 0.06 ? 0 : aim.x;
      turn = clamp(-dead * 1.5, -1, 1);
      go = touch ? clamp(aim.y * 1.4, -0.6, 1) : clamp((aim.y + 0.4) * 1.5, -0.5, 1);
    }
    return { turn, go };
  };

  const update = (dt: number) => {
    t += dt;
    blend += ((phase === 'idle' ? 0 : 1) - blend) * Math.min(1, dt * 2.6);
    let turn = 0, go = 0, lift = 0;
    const target = phase === 'return' ? PAD : person;
    const dx = target.x - d.x, dz = target.z - d.z, dist = Math.hypot(dx, dz), off = wrap(Math.atan2(-dx, -dz) - d.yaw);
    if (phase === 'idle') {
      const px = PAD.x + (still ? 0 : Math.sin(t * 0.5) * 3.2), pz = PAD.z + (still ? 0 : Math.cos(t * 0.37) * 2.6);
      d.vx += ((px - d.x) * 1.2 - d.vx) * Math.min(1, dt * 3); d.vz += ((pz - d.z) * 1.2 - d.vz) * Math.min(1, dt * 3);
      d.turn += (0 - d.turn) * dt * 3;
      d.yaw += wrap(Math.atan2(-camP.x + d.x, -camP.z + d.z) + 0.35 - d.yaw) * Math.min(1, dt * 1.5);
    } else if (playing()) {
      battery -= dt; flown += dt;
      if (auto) { turn = clamp(off * 2.4, -1, 1); go = Math.max(0, Math.cos(off)) * clamp(dist / 14, 0, 1); }
      else ({ turn, go } = steer());
      if (keys.has(' ')) lift = 9;
      // The drone slows itself near a target, so dropping and landing are fair at any frame rate.
      const top = dist < NEAR ? TOP * 0.3 : dist < NEAR * 2 ? TOP * 0.65 : TOP;
      d.turn += (turn - d.turn) * Math.min(1, dt * 7); d.yaw += d.turn * 2 * dt;
      const e = Math.min(1, dt * 2.8);
      d.vx += (-Math.sin(d.yaw) * go * top - d.vx) * e; d.vz += (-Math.cos(d.yaw) * go * top - d.vz) * e;
      lock = dist < NEAR ? Math.min(1, lock + dt / 1.1) : Math.max(0, lock - dt * 1.5);
      if (lock >= 1) {
        lock = 0;
        if (phase === 'search') { dropAt = t; cargo.visible = false; kit.position.set(d.x, d.y - 1, d.z); setPhase('return'); }
        else { aim = null; stick.style.display = 'none'; setPhase('won', { time: Math.round(flown), auto }); }
      } else if (battery <= 0) { stick.style.display = 'none'; setPhase('lost'); }
      for (const g of hoops) if (!g.taken && Math.hypot(g.x - d.x, g.z - d.z) < 4.4 && Math.abs(g.y - d.y) < 6) {
        g.taken = true; g.pop = 1; g.mat.emissive.set(0x8fdcff); g.mat.color.set(0x8fdcff); battery = Math.min(BATTERY, battery + 12); on.gate(g.id);
        burstLife = 1; for (let i = 0; i < burst.n; i++) { const a = (i / burst.n) * 6.283; burst.p.set([g.x, g.y, g.z], i * 3); burstV.set([Math.cos(a) * 9 * Math.cos(g.hoop.rotation.y), Math.sin(a) * 9 + 2, -Math.cos(a) * 9 * Math.sin(g.hoop.rotation.y)], i * 3); }
      }
      if (t - hudAt > 0.12) {
        hudAt = t; const a = Math.abs(off);
        on.hud({ battery: Math.max(0, Math.ceil((battery / BATTERY) * 100)), dist: Math.round(dist), bearing: dist < NEAR ? 'Below you' : a < 0.35 ? 'Ahead' : a > 2.4 ? 'Behind' : off > 0 ? 'Left' : 'Right', conf: phase === 'search' && dist < SIGHT ? 0.4 + 0.58 * (1 - dist / SIGHT) : 0, lock });
      }
    } else { // landed, or out of power
      const k = Math.min(1, dt * 2.5); d.vx -= d.vx * k; d.vz -= d.vz * k; d.turn -= d.turn * k;
      if (phase === 'won') { d.x += (PAD.x - d.x) * k; d.z += (PAD.z - d.z) * k; }
    }
    const L = S - 16; d.x = clamp(d.x + d.vx * dt, -L, L); d.z = clamp(d.z + d.vz * dt, -L, L);
    const n = Math.hypot(d.vx, d.vz) || 1, ax = d.vx / n, az = d.vz / n;
    const want = phase === 'won' ? PAD.h + 1.75 : phase === 'lost' ? floor(d.x, d.z) + 1 : phase === 'idle' ? PAD.h + 5.6 + (still ? 0 : Math.sin(t * 1.3) * 0.35)
      : Math.max(floor(d.x, d.z), floor(d.x + ax * 5, d.z + az * 5), floor(d.x + ax * 11, d.z + az * 11)) + ALT * (phase === 'return' && dist < NEAR ? 1 - lock * 0.5 : 1) + lift;
    d.y += (want - d.y) * Math.min(1, dt * 2.6); d.y = Math.max(d.y, floor(d.x, d.z) + 0.95);
    const fwd = -(d.vx * Math.sin(d.yaw) + d.vz * Math.cos(d.yaw));
    d.pitch += (-fwd * 0.016 - d.pitch) * Math.min(1, dt * 6); d.roll += (d.turn * 0.5 - d.roll) * Math.min(1, dt * 6);
    if (!orbit) { spin += spinV * dt; spinV *= Math.exp(-dt * 2.2); if (!still && phase === 'idle') spin += dt * 0.035; }
    flip = Math.max(0, flip - dt / 0.75);
    camYaw += wrap(d.yaw - camYaw) * Math.min(1, dt * 3.2);
    burstLife = Math.max(0, burstLife - dt * 1.2);
  };

  const box = new THREE.Vector3();
  const pose = (dt: number) => {
    drone.position.set(d.x, d.y, d.z); drone.rotation.y = d.yaw;
    const f = 1 - flip, turnover = flip > 0 ? (f * f * (3 - 2 * f)) * Math.PI * 2 : 0;
    body.rotation.set(d.pitch, 0, d.roll + turnover);
    if (phase !== 'won' && phase !== 'lost' && !(still && phase === 'idle')) blades.forEach((b, i) => { b.rotation.y += dt * 38 * (i % 3 ? -1 : 1); });
    discMat.opacity = phase === 'won' || phase === 'lost' ? 0.06 : 0.22;
    const overPad = Math.hypot(d.x - PAD.x, d.z - PAD.z) < 4.8, gy = overPad ? PAD.h + 0.82 : floor(d.x, d.z) + 0.12;
    shadow.position.set(d.x, gy, d.z); shadow.scale.setScalar(clamp(1.35 - (d.y - gy) * 0.05, 0.5, 1.2));

    const target = phase === 'return' ? PAD : person;
    const ang = Math.atan2(-(target.x - d.x), -(target.z - d.z)), far = Math.hypot(target.x - d.x, target.z - d.z);
    arrow.visible = playing() && far > (phase === 'search' ? SIGHT : NEAR * 1.6); arrow.position.set(d.x - Math.sin(ang) * 4.4, d.y + 1.5, d.z - Math.cos(ang) * 4.4); arrow.rotation.y = ang;
    hiker.visible = phase !== 'idle'; column.visible = playing();
    const hy = ground(person.x, person.z); hiker.position.set(person.x, hy, person.z); hiker.rotation.y = Math.atan2(-(d.x - person.x), -(d.z - person.z));
    const wave = Math.sin(t * 8) * 0.45; armL.rotation.z = 0.5 + wave; armR.rotation.z = -0.5 + wave;
    if (dropAt > 0 && phase !== 'search') hiker.position.y += Math.abs(Math.sin(t * 5)) * 0.5;
    column.position.set(target.x, floor(target.x, target.z) + 40.5, target.z);
    const fall = t - dropAt; kit.visible = dropAt > 0 && phase !== 'idle'; chute.visible = fall < 2.2;
    if (kit.visible) { const k = clamp(fall / 2.2, 0, 1), e = Math.min(1, dt * 2); kit.position.x += (person.x + 2.4 - kit.position.x) * e; kit.position.z += (person.z - kit.position.z) * e; kit.position.y = Math.max(hy + 0.4, mix(hy + ALT - 1, hy + 0.4, k)); }
    for (const g of hoops) { g.hoop.rotation.z += dt * (g.taken ? 1.6 : 0.3); if (g.pop > 0) { g.pop = Math.max(0, g.pop - dt * 1.4); g.hoop.scale.setScalar(1 + Math.sin(g.pop * Math.PI) * 0.35); } }

    // Petals wrap around the drone, so a small number fills the whole world
    for (let i = 0; i < petals.n; i++) {
      const j = i * 3; petals.p[j] += Math.sin(t + i) * dt * 0.9 + dt * 0.8; petals.p[j + 1] -= dt * (0.7 + (i % 5) * 0.16);
      const wrapTo = (a: number, c: number, r: number) => c + ((((a - c + r) % (2 * r)) + 2 * r) % (2 * r)) - r;
      petals.p[j] = wrapTo(petals.p[j], d.x, 35); petals.p[j + 2] = wrapTo(petals.p[j + 2], d.z, 35); petals.p[j + 1] = wrapTo(petals.p[j + 1], d.y + 4, 14);
    }
    petals.g.attributes.position.needsUpdate = true;
    burst.o.visible = burstLife > 0;
    if (burstLife > 0) { for (let i = 0; i < burst.p.length; i++) { burst.p[i] += burstV[i] * dt; if (i % 3 === 1) burstV[i] -= 9 * dt; } burst.m.opacity = burstLife; burst.g.attributes.position.needsUpdate = true; }

    // Camera: orbit the pad while idle, chase the drone in flight
    const tall = w < 860, R = tall ? 25 : 21, k = blend * blend * (3 - 2 * blend);
    idleP.set(PAD.x + Math.sin(spin) * R, PAD.h + (tall ? 9.5 : 7.6), PAD.z + Math.cos(spin) * R); idleP.y = Math.max(idleP.y, floor(idleP.x, idleP.z) + 3);
    idleL.set(PAD.x, PAD.h + (tall ? 5 : 5.4), PAD.z);
    const over = phase === 'won' || phase === 'lost', back = over ? 11 : 13.5, yaw = over ? camYaw + t * 0.12 : camYaw;
    v.set(d.x + Math.sin(yaw) * back, d.y + (over ? 4 : 5), d.z + Math.cos(yaw) * back); v.y = Math.max(v.y, floor(v.x, v.z) + 2.4);
    camP.lerpVectors(idleP, v, k); box.set(d.x - Math.sin(yaw) * 7, d.y + 0.9, d.z - Math.cos(yaw) * 7);
    if (over) box.set(d.x, d.y + (phase === 'won' ? -1.5 : 0), d.z);
    camL.lerpVectors(idleL, box, k); camera.position.copy(camP); camera.lookAt(camL);
    camera.setViewOffset(w, h, tall ? 0 : -w * 0.235 * (1 - k), tall ? -h * 0.24 * (1 - k) : h * 0.03 * (1 - k), w, h);
    sky.position.copy(camera.position);

    // The detector's box, drawn over the hiker or the pad
    const show = playing() && (phase === 'search' ? far < SIGHT : far < NEAR * 1.6);
    if (show) {
      camera.updateMatrixWorld(); box.set(target.x, floor(target.x, target.z) + (phase === 'search' ? 2 : 0.8), target.z);
      const z = box.distanceTo(camera.position); box.project(camera);
      const on2 = box.z < 1 && Math.abs(box.x) < 1.1 && Math.abs(box.y) < 1.1, size = clamp(((phase === 'search' ? 3.4 : 8) * h) / z, 36, 260);
      tag.style.display = on2 ? 'block' : 'none';
      tag.style.width = tag.style.height = `${size}px`; tag.style.transform = `translate(${((box.x + 1) / 2) * w - size / 2}px, ${((1 - box.y) / 2) * h - size / 2}px)`;
      tag.style.setProperty('--lock', String(lock)); tag.dataset.text = phase === 'search' ? `person ${(0.4 + 0.58 * Math.max(0, 1 - far / SIGHT)).toFixed(2)}` : 'landing pad';
    } else tag.style.display = 'none';
  };

  // Loop, with resolution stepped down on slower machines
  const steps = [Math.min(devicePixelRatio || 1, 1.75), 1, 0.72].filter((s, i, a) => !i || s < a[i - 1]);
  let q = 0, slow = 0, n = 0, first = true;
  const size = () => { w = canvas.clientWidth || 1; h = canvas.clientHeight || 1; renderer.setPixelRatio(steps[q]); renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < 860 ? 60 : 52; camera.updateProjectionMatrix(); };
  const frame = (now: number) => {
    raf = 0; if (dead) return;
    const raw = last ? (now - last) / 1000 : 0.016; last = now;
    slow += Math.min(raw, 0.2); if (++n === 45) { if (slow / n > 0.03 && q < steps.length - 1) { q++; size(); } slow = n = 0; }
    // Several small steps keep flight speed the same when frames are slow.
    const dt = Math.min(0.2, raw), parts = Math.ceil(dt / 0.034); for (let i = 0; i < parts; i++) update(dt / parts);
    pose(dt); renderer.render(scene, camera);
    if (first) { first = false; on.ready(); }
    if (visible && !(still && phase === 'idle' && blend < 0.01 && !orbit && Math.abs(spinV) < 0.01 && !flip)) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && visible && !dead) { last = 0; raf = requestAnimationFrame(frame); } };

  // Input
  const rel = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: 1 - ((e.clientY - r.top) / r.height) * 2 }; };
  const ray = new THREE.Raycaster();
  const down = (e: PointerEvent) => {
    if (playing()) {
      if (e.pointerType === 'mouse') { if (!flip) flip = 1; return; }
      const r = canvas.getBoundingClientRect(); touch = { id: e.pointerId, x: e.clientX, y: e.clientY }; aim = { x: 0, y: 0 }; canvas.setPointerCapture(e.pointerId);
      stick.style.display = 'block'; stick.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`; stick.style.setProperty('--x', '0px'); stick.style.setProperty('--y', '0px');
    } else { orbit = { id: e.pointerId, x: e.clientX, moved: 0 }; spinV = 0; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); wake(); }
  };
  const move = (e: PointerEvent) => {
    if (orbit?.id === e.pointerId) { const m = e.clientX - orbit.x; orbit.x = e.clientX; orbit.moved += Math.abs(m); spin -= m * 0.006; spinV = -m * 0.22; wake(); }
    else if (playing()) {
      if (e.pointerType === 'mouse') aim = rel(e);
      else if (touch?.id === e.pointerId) { const mx = e.clientX - touch.x, my = e.clientY - touch.y, m = Math.hypot(mx, my) || 1, k = Math.min(1, 56 / m); aim = { x: clamp(mx / 56, -1, 1) * 0.67, y: clamp(-my / 56, -1, 1) }; stick.style.setProperty('--x', `${mx * k}px`); stick.style.setProperty('--y', `${my * k}px`); }
    }
  };
  const upp = (e: PointerEvent) => {
    if (orbit?.id === e.pointerId) {
      if (orbit.moved < 5 && phase === 'idle' && e.type === 'pointerup') { const p = rel(e); ray.setFromCamera(new THREE.Vector2(p.x, p.y), camera); if (ray.ray.distanceToPoint(drone.position) < 2.6 && !flip) flip = 1; }
      orbit = null; wake();
    }
    if (touch?.id === e.pointerId) { touch = null; aim = null; stick.style.display = 'none'; }
  };
  const out = (e: PointerEvent) => { if (e.pointerType === 'mouse') aim = null; };
  const kd = (e: KeyboardEvent) => {
    if (!playing()) return;
    const k = e.key.toLowerCase();
    if (k === 'escape') return quit();
    if (k === 'f' && !flip) flip = 1;
    if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
      if (k === ' ' && (e.target as HTMLElement).closest?.('button, a')) return;
      keys.add(k); aim = null; e.preventDefault();
    }
  };
  const ku = (e: KeyboardEvent) => { keys.delete(e.key.toLowerCase()); };
  const blur = () => keys.clear();
  const L: [EventTarget, string, EventListener][] = [
    [canvas, 'pointerdown', down as EventListener], [canvas, 'pointermove', move as EventListener], [canvas, 'pointerup', upp as EventListener], [canvas, 'pointercancel', upp as EventListener], [canvas, 'pointerleave', out as EventListener],
    [window, 'keydown', kd as EventListener], [window, 'keyup', ku as EventListener], [window, 'blur', blur],
  ];
  L.forEach(([o, e, f]) => o.addEventListener(e, f));
  const ro = new ResizeObserver(() => { size(); wake(); }); ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }); io.observe(canvas);
  const mo = new MutationObserver(() => { dress(); wake(); }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  size(); wake();

  return {
    start, quit,
    dispose: () => { dead = true; cancelAnimationFrame(raf); L.forEach(([o, e, f]) => o.removeEventListener(e, f)); ro.disconnect(); io.disconnect(); mo.disconnect(); trash.forEach((x) => x.dispose()); },
  };
}

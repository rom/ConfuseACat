import * as THREE from 'three';
import { Scene } from '../stage.js';
import { surface } from '../assets.js';
import { photoMesh } from '../photomesh.js';
import { rand, clamp, damp, pick, TAU } from '../util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

/** Twisted-ply wool: diagonal strands modulate colour and normal along a tube. */
function wool(color, turns) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.95 }); m.defines = { USE_UV: '' };
  m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `float ply=abs(sin((vUv.x*${turns.toFixed(1)}+vUv.y*1.)*9.42)); float fib=fract(sin(dot(floor(vUv*vec2(${(turns * 14).toFixed(1)},22.)),vec2(12.98,78.23)))*43758.5); diffuseColor.rgb*=mix(.38,1.18,pow(ply,.55))*(.82+.36*fib);`)
    .replace('#include <normal_fragment_maps>', `normal=normalize(normal+.35*vec3(cos((vUv.x*${turns.toFixed(1)}+vUv.y)*9.42)*ply)); `); }; m.customProgramCacheKey = () => 'wool' + turns; return m;
}
class BallCurve extends THREE.Curve { getPoint(t, o = V()) { // windings in several directions like a real hand-wound ball
  const n = 78, a = t * TAU * n, layer = t * 6, L = Math.floor(layer), f = layer - L, tilt = L * 2.4 + 0.5, prec = f * 3.0 + L, r = 0.93 + 0.055 * Math.sin(t * 40) + t * 0.05, lat = 0.55 * Math.sin(f * Math.PI * 2 + L);
  o.set(Math.cos(a) * Math.cos(lat), Math.sin(a) * Math.cos(lat), Math.sin(lat)).multiplyScalar(r).applyAxisAngle(V(0, 1, 0), prec).applyAxisAngle(V(Math.cos(tilt), 0.2, Math.sin(tilt)).normalize(), tilt * 1.7); return o; } }

export class Toys extends Scene {
  async init() {
    const { scene } = this; this.exposure = 1.05; this.camera.fov = 30;
    const rug = await surface('dirty_carpet', 7, { roughness: 1, color: new THREE.Color(1.5, 1.6, 1.75) }); scene.background = new THREE.Color(0x39434a); scene.fog = new THREE.Fog(0x39434a, 13, 24);
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), rug); this.floor.receiveShadow = true; scene.add(this.floor);
    this.ambient(0xfff1df, 0x7c7062, 0.75); this.sun(0xffe2b6, 3.2, [-6, 8, 5], 9);
    this.balls = [];
    const curve = new BallCurve(), yarnG = new THREE.TubeGeometry(curve, 5200, 0.052, 6, false);
    for (const [c, r] of [[0xc22a35, 0.92], [0xe0a030, 0.7], [0x2f8f86, 0.6]]) {
      const g = new THREE.Group(), y = new THREE.Mesh(yarnG, wool(c, 900)); y.castShadow = y.receiveShadow = true; g.add(y, new THREE.Mesh(new THREE.SphereGeometry(0.93, 32, 24), new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(0.16), roughness: 1 })));
      const fz = []; for (let i = 0; i < 900; i++) { const a = V().randomDirection(), b = a.clone().addScaledVector(V().randomDirection(), 0.13); fz.push(...a.multiplyScalar(1.0).toArray(), ...b.multiplyScalar(1.07).toArray()); }
      const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(fz, 3)); g.add(new THREE.LineSegments(fg, new THREE.LineBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.3), transparent: true, opacity: 0.35 })));
      g.scale.setScalar(r); scene.add(g); this.balls.push({ m: g, r, pos: V(rand(-3, 3), r, rand(-1, 1)), v: V(), yarn: true, mass: 1, on: true, thread: this.makeThread(c, r) });
    }
    const pingM = new THREE.MeshPhysicalMaterial({ color: 0xfff6ea, roughness: 0.35, clearcoat: 0.4, clearcoatRoughness: 0.3 });
    const stripe = document.createElement('canvas'); stripe.width = 512; stripe.height = 256; const g2 = stripe.getContext('2d'); g2.fillStyle = '#fff'; g2.fillRect(0, 0, 512, 256); for (let i = 0; i < 6; i++) { g2.fillStyle = ['#e63b2e', '#f6b93b', '#2e86de'][i % 3]; g2.fillRect(i * 85.33, 0, 43, 256); } g2.fillStyle = '#fff'; g2.fillRect(0, 0, 512, 22); g2.fillRect(0, 234, 512, 22); const st = new THREE.CanvasTexture(stripe); st.colorSpace = THREE.SRGBColorSpace; st.anisotropy = 8;
    for (const [mat, r] of [[new THREE.MeshPhysicalMaterial({ map: st, roughness: 0.4, clearcoat: 0.5 }), 0.42], [pingM, 0.3]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mat); m.castShadow = m.receiveShadow = true; m.scale.setScalar(r); scene.add(m); this.balls.push({ m, r, pos: V(rand(-3, 3), r, rand(-1, 2)), v: V(), bounce: 0.72, mass: 0.3, on: true }); }

    // Feather wand: cord, bell and a tuft of real feathers.
    const wand = (this.wand = { a: V(), av: V(), top: V(0, 7, 0), tip: V(0, 2, 0), tv: V(), next: 0, goal: V(0, 2, 0) });
    this.tuft = new THREE.Group(); scene.add(this.tuft);
    const cols = [0xffffff, 0x8fdcf0, 0xffbe80, 0xffffff, 0xff9db8, 0xcdf08a, 0xffffff];
    wand.f = await Promise.all(cols.map(async (c, i) => { const m = await photoMesh('feather', { shadow: true, relief: 0.2, depth: 0.05, color: c, flat: true }); const h = new THREE.Group(); m.scale.setScalar(0.6 + rand(0.14)); m.position.y = -0.95; h.add(m); h.rotation.set(rand(-0.4, 0.4), (i / cols.length) * TAU, (i - 3) * 0.2); this.tuft.add(h); return { h, m, b: h.rotation.z, ph: rand(TAU) }; }));
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.13, 32, 24), new THREE.MeshStandardMaterial({ color: 0xf2c14a, metalness: 1, roughness: 0.22 })); bell.castShadow = true; this.tuft.add(bell);
    this.cord = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 8), new THREE.MeshStandardMaterial({ color: 0xeae2d2, roughness: 0.9 })); this.cord.castShadow = true; scene.add(this.cord);
    this.kick = 0; this.plane = new THREE.Plane(V(0, 1, 0), -0.5);
  }

  makeThread(c) {
    const n = 46, p = Array.from({ length: n }, () => V(0, 0.03, 0)), g = new THREE.BufferGeometry(), R = 5, pos = new Float32Array(n * R * 3), nor = new Float32Array(n * R * 3), uv = new Float32Array(n * R * 2), idx = [];
    for (let i = 0; i < n; i++) for (let k = 0; k < R; k++) { uv.set([i / n, k / R], (i * R + k) * 2); if (i < n - 1) { const a = i * R + k, b = i * R + ((k + 1) % R); idx.push(a, a + R, b, b, a + R, b + R); } }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    const m = new THREE.Mesh(g, wool(c, 60)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.scene.add(m); return { p, m, n, R, started: false };
  }

  layout() {
    const c = this.camera, tall = this.aspect < 1; c.position.set(0, tall ? 9.5 : 5.4, tall ? 10.5 : 8.4); c.lookAt(0, tall ? 0.6 : 0.75, 0); this.half = this.view(c.position.length()).w / 2; this.zf = tall ? 3.6 : 2.0; this.zb = tall ? -4 : -2.6;
    for (const b of this.balls) { b.pos.x = rand(-this.half, this.half) * 0.7; }
  }
  setLevel(l) { super.setLevel(l); const order = [0, 3, 1, 4, 2], n = [2, 3, 3, 4, 5][l.id - 1]; this.balls.forEach((b, i) => { b.on = order.indexOf(i) < n; b.m.visible = b.on; if (b.thread) b.thread.m.visible = b.on; }); }

  update(dt, t) {
    const L = this.lv; this.kick -= dt;
    if (this.kick < 0) { this.kick = rand(1.2, 3.6) / L.speed; const b = pick(this.balls.filter((q) => q.on)); const tx = rand(-this.half, this.half) * 0.8, k = (2.2 + rand(2)) * L.speed ** 0.8; const d = V(tx - b.pos.x, 0, rand(this.zb, this.zf) - b.pos.z).normalize(); b.v.addScaledVector(d, k); if (b.bounce) b.v.y = rand(2, 5) * (0.5 + L.bold); this.audio.sfx(b.bounce ? 'bounce' : 'roll', { pan: b.pos.x / this.half, vol: 0.4 }); }
    const ax = V(), q = new THREE.Quaternion();
    for (const b of this.balls) {
      if (!b.on) continue; b.v.y -= 12 * dt; b.pos.addScaledVector(b.v, dt);
      if (b.pos.y < b.r) { b.pos.y = b.r; if (b.v.y < -1 && b.bounce) { this.audio.sfx('bounce', { pan: b.pos.x / this.half, vol: clamp(-b.v.y / 9, 0.05, 0.5) }); b.v.y *= -b.bounce; } else b.v.y = 0; const f = Math.exp(-(b.bounce ? 0.35 : 0.75) * dt); b.v.x *= f; b.v.z *= f; }
      const w = this.half * (1 - Math.max(0, b.pos.z) * 0.09) - b.r * 0.9; if (Math.abs(b.pos.x) > w) { b.pos.x = clamp(b.pos.x, -w, w); b.v.x *= -0.7; } if (b.pos.z > this.zf) { b.pos.z = this.zf; b.v.z = -Math.abs(b.v.z) * 0.7; } if (b.pos.z < this.zb) { b.pos.z = this.zb; b.v.z = Math.abs(b.v.z) * 0.7; }
      for (const o of this.balls) if (o !== b && o.on) { const d = b.pos.clone().sub(o.pos), l = d.length(), r = b.r + o.r; if (l < r && l > 1e-3) { d.divideScalar(l); const vr = o.v.clone().sub(b.v).dot(d), im = o.mass / (b.mass + o.mass); b.pos.addScaledVector(d, (r - l) * im); o.pos.addScaledVector(d, -(r - l) * (1 - im)); if (vr > 0) { b.v.addScaledVector(d, vr * 1.7 * im); o.v.addScaledVector(d, -vr * 1.7 * (1 - im)); } } }
      const s = Math.hypot(b.v.x, b.v.z); if (s > 0.01) { ax.set(b.v.z / s, 0, -b.v.x / s); q.setFromAxisAngle(ax, (s * dt) / b.r); b.m.quaternion.premultiply(q); }
      b.m.position.copy(b.pos); if (b.thread) this.updateThread(b, dt);
    }
    // Wand: the invisible hand moves the anchor, the tuft follows as a damped pendulum.
    const w = this.wand; w.next -= dt * L.speed; if (w.next < 0) { w.next = rand(0.5, 2.6); w.goal.set(rand(-0.85, 0.85) * this.half, rand(0.0, 1) < 0.35 ? rand(0.75, 1) : rand(1.2, 2.6), rand(-1.2, 1.6)); if (Math.random() < 0.6) this.audio.sfx('bell', { pan: w.tip.x / this.half, vol: 0.4 }); }
    w.top.x = damp(w.top.x, w.goal.x, 2.2 * L.speed, dt); w.top.z = damp(w.top.z, w.goal.z, 2.2 * L.speed, dt); const jig = Math.sin(t * (3 + 3 * L.speed)) * 0.12 * L.speed; w.y = damp(w.y ?? 2, w.goal.y + jig, 3 * L.speed, dt); w.top.y = w.y + 5;
    w.tv.x += ((w.top.x - w.tip.x) * 9 - w.tv.x * 1.5) * dt; w.tv.z += ((w.top.z - w.tip.z) * 9 - w.tv.z * 1.5) * dt; w.tip.x += w.tv.x * dt; w.tip.z += w.tv.z * dt; w.tip.y = w.top.y - Math.sqrt(Math.max(1, 25 - (w.tip.x - w.top.x) ** 2 - (w.tip.z - w.top.z) ** 2));
    this.tuft.position.copy(w.tip); this.tuft.rotation.set(-w.tv.z * 0.13, t * 0.6 + w.tv.x * 0.1, clamp(-w.tv.x * 0.16, -1.1, 1.1), 'ZXY');
    for (const f of w.f) { f.h.rotation.z = f.b * (1 + 0.06 * Math.abs(w.tv.x)) + Math.sin(t * 7 + f.ph) * 0.05 * L.speed; f.m.u.uTime.value = t; }
    const d = V().subVectors(w.top, w.tip), l = d.length(); this.cord.scale.y = l; this.cord.position.copy(w.tip).addScaledVector(d, 0.5); this.cord.quaternion.setFromUnitVectors(V(0, 1, 0), d.divideScalar(l));
  }

  updateThread(b, dt) {
    const T = b.thread, p = T.p, seg = 0.085, a = V(b.pos.x, 0.03, b.pos.z);
    if (!T.started) { T.started = true; const an = rand(TAU); p.forEach((q, i) => q.set(a.x + Math.cos(an + i * 0.09) * i * seg * 0.8, 0.03, a.z + Math.sin(an + i * 0.09) * i * seg * 0.8 + Math.sin(i * 0.5) * 0.08)); }
    p[0].copy(a); for (let i = 1; i < T.n; i++) { const d = V().subVectors(p[i], p[i - 1]), l = d.length(); if (l > seg) p[i].copy(p[i - 1]).addScaledVector(d, seg / l); p[i].y = 0.035; }
    const P = T.m.geometry.attributes.position, N = T.m.geometry.attributes.normal, r = 0.036;
    for (let i = 0; i < T.n; i++) { const u = p[Math.max(0, i - 1)], w = p[Math.min(T.n - 1, i + 1)]; let dx = w.x - u.x, dz = w.z - u.z; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; for (let k = 0; k < T.R; k++) { const an = (k / T.R) * TAU, s = Math.sin(an), c = Math.cos(an); N.setXYZ(i * T.R + k, -dz * c, s, dx * c); P.setXYZ(i * T.R + k, p[i].x - dz * c * r, p[i].y + s * r, p[i].z + dx * c * r); } } P.needsUpdate = N.needsUpdate = true;
  }

  poke(nx, ny, down) {
    const h = this.onPlane(nx, ny, this.plane); let hit = '';
    if (h) for (const b of this.balls) { if (!b.on) continue; const p = this.ndc(b.pos), s = Math.hypot((p.x - nx) * this.aspect, p.y - ny); if (s < b.r * 0.32 + (down ? 0.12 : 0.02)) { const d = V(b.pos.x - h.x, 0, b.pos.z - h.z); if (d.length() < 0.05) d.set(rand(-1, 1), 0, -1); d.normalize(); b.v.addScaledVector(d, down ? 5.5 : 1.2); b.v.y += b.bounce && down ? 4 : 0; hit = b.bounce ? 'bounce' : 'roll'; } }
    const w = this.ndc(this.tuft.position); if (Math.hypot((w.x - nx) * this.aspect, w.y - 0.15 - ny) < 0.32) { this.wand.tv.x += (w.x - nx) * 30 + rand(-3, 3); this.wand.tv.z += rand(-4, 2); if (down) hit = 'bell'; }
    if (down) this.audio.sfx(hit || 'tap', { pan: nx });
  }
}

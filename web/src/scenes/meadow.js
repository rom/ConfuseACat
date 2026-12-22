import * as THREE from 'three';
import { Scene } from '../stage.js';
import { texture, grassParts } from '../assets.js';
import { photoMesh } from '../photomesh.js';
import { backdrop, motes } from '../sprites.js';
import { rand, pick, clamp, damp, shuffle, angleTo, TAU } from '../util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const KINDS = ['monarch', 'tiger', 'admiral', 'birdwing', 'zebra', 'checkerspot'];

export class Meadow extends Scene {
  async init() {
    const { scene } = this; this.exposure = 1.08;
    this.camera.fov = 30; this.camera.position.set(0, 0.2, 9.5);
    const [bg, grass, g2] = await Promise.all([texture('/assets/backdrops/meadow.webp'), grassParts('grass_medium_01', 0x9fd04e, 1.7), grassParts('grass_medium_02', 0x8cc048, 1.15)]);
    this.bg = backdrop(bg, this.camera, 26, 1.25); scene.add(this.bg);
    this.ambient(0xcfe6ff, 0x6d8a3c, 0.95); this.sun(0xfff0cc, 3.2, [-5, 7, 6], 7);
    const back = new THREE.DirectionalLight(0xfff0b8, 1.8); back.position.set(4, 4, -7); scene.add(back);
    this.grass = [];
    const pool = [...grass, ...g2];
    for (let i = 0; i < 110; i++) {
      const p = pick(pool), m = new THREE.Mesh(p.geometry, p.material); m.receiveShadow = true; m.castShadow = i % 4 === 0;
      const z = rand(-3.4, 2.4); m.userData.fx = rand(-1.15, 1.15); m.position.set(0, -2.9 + z * 0.06 + rand(-0.15, 0.1), z); m.scale.setScalar(rand(4.4, 8)); m.rotation.y = rand(TAU); m.userData.k = rand(TAU); m.userData.shared = true;
      scene.add(m); this.grass.push(m);
    }
    const plan = [['coneflower', -0.74, 0.1, 0.4, 1.3], ['poppy2', -0.4, -0.55, 0.9, 1.05], ['daisy', -0.13, -0.95, 1.3, 0.95], ['cornflower', 0.17, -0.35, 0.2, 0.95], ['coneflower2', 0.55, 0.05, 0.5, 1.35], ['poppy', 0.84, -0.6, 1.0, 1.15], ['daisy', 0.36, -1.25, 1.6, 0.85], ['cornflower2', -0.93, -0.75, 1.2, 0.85],
      ['daisy', -0.58, -1.0, -1.2, 0.8], ['poppy2', 0.02, -0.7, -1.8, 0.85], ['coneflower', 0.7, -0.75, -1.9, 0.9], ['cornflower', -0.26, -1.35, 1.7, 0.7], ['poppy', -0.86, -1.3, 1.7, 0.9]];
    const stemM = new THREE.MeshStandardMaterial({ color: 0x5f8a35, roughness: 0.7 });
    this.flowers = await Promise.all(plan.map(async ([n, x, y, z, s], i) => {
      const g = new THREE.Group(), head = await photoMesh(n, { relief: 0.5, depth: 0.5, roughness: 0.75, shadow: true });
      const side = n === 'coneflower' || n === 'cornflower2';
      head.scale.setScalar(s); head.rotation.x = side ? 0.05 : -0.35; head.rotation.z = rand(-0.3, 0.3); if (i % 2) head.scale.x *= 1; g.add(head);
      const len = y + 3.4, c = new THREE.CatmullRomCurve3([V(0, side ? -s * 0.25 : 0, -0.12 * s), V(rand(-0.05, 0.05), -len * 0.35, -0.2), V(rand(-0.25, 0.25), -len, -0.1)]);
      const st = new THREE.Mesh(new THREE.TubeGeometry(c, 14, 0.028 * Math.sqrt(s), 7), stemM); st.castShadow = st.receiveShadow = true; g.add(st);
      g.position.set(0, y, z); g.userData = { fx: x, k: rand(TAU), push: 0 }; scene.add(g);
      return { g, y, z, s, side, busy: null, head };
    }));
    this.motes = motes(170, [12, 7, 7], 0.05, 0xfff3bf, 0.6); scene.add(this.motes);
    this.bugs = await Promise.all([...KINDS, ...shuffle(KINDS), 'monarch', 'tiger'].map(async (n, i) => {
      const m = await photoMesh(n, { shadow: true, relief: 0.6, roughness: 0.8, glow: 0.12 }); m.rotation.order = 'YXZ'; scene.add(m);
      const size = (n === 'birdwing' ? 1.35 : n === 'checkerspot' ? 0.85 : 1.1) * rand(0.88, 1.08) * (i > 5 ? 0.8 : 1); m.scale.setScalar(size);
      return { m, size, pos: V(rand(-5, 5), rand(-0.5, 2.4), rand(-1, 1.5)), vel: V(), goal: V(), next: 0, ph: rand(TAU), dir: rand(TAU), state: 'fly', flap: 0, on: true, amp: 1, pitch: 0.9 };
    }));
  }

  layout() {
    this.camera.position.z = this.aspect < 1 ? 12 : 9.5; this.half = this.view(this.camera.position.z).w / 2; this.bg.fit(this.view(26), 1.12);
    for (const o of this.grass) o.position.x = o.userData.fx * Math.max(this.half, 3) * (1 + Math.max(0, -o.position.z) * 0.11);
    for (const f of this.flowers) f.g.position.x = f.g.userData.fx * Math.max(this.half, 2.6) * (1 + Math.max(0, -f.z) * 0.1);
    this.bugs.forEach((b) => this.retarget(b));
  }

  setLevel(l) { super.setLevel(l); const n = Math.round(clamp(l.count * 14, 2, 14)); this.bugs.forEach((b, i) => { b.on = i < n; }); }

  retarget(b) {
    b.next = rand(1.5, 4.5); b.flower = null;
    if (Math.random() < 0.62 - this.lv.bold * 0.38) { const f = pick(this.flowers.filter((q) => !q.busy && q.g.position.x > -this.half && q.g.position.x < this.half && q.z > -1.5)); if (f) { b.flower = f; f.busy = b; b.next = 9; return; } }
    b.goal.set(rand(-this.half, this.half), rand(-1.1, 2.3), rand(-2.4, 2));
  }

  release(b) { if (b.flower) { b.flower.busy = null; b.flower = null; } }

  update(dt, t) {
    const L = this.lv; this.bg.place(t, 0.15); this.motes.tick(t);
    this.camera.position.x = Math.sin(t * 0.1) * 0.3; this.camera.lookAt(0, 0, 0);
    const wind = Math.sin(t * 0.5) * 0.5 + Math.sin(t * 1.27) * 0.3;
    for (const g of this.grass) { g.rotation.z = (wind * 0.09 + Math.sin(t * 1.6 + g.userData.k) * 0.05); }
    for (const f of this.flowers) { const u = f.g.userData; u.push = damp(u.push, 0, 1.5, dt); f.g.rotation.z = -(wind * 0.045 + Math.sin(t * 1.2 + u.k) * 0.03) + u.push * Math.sin(t * 9) * 0.12; f.g.rotation.x = Math.sin(t * 0.9 + u.k) * 0.03; }
    for (const b of this.bugs) {
      const out = Math.abs(b.pos.x) > this.half + 1; b.m.visible = b.on || !out;
      if (!b.on) { if (out) continue; this.release(b); b.state = 'fly'; b.goal.set(Math.sign(b.pos.x || 1) * (this.half + 3), 2, 0); b.next = 1; }
      b.next -= dt * L.speed; const u = b.m.u;
      if (b.state === 'sit') {
        const f = b.flower; b.m.position.copy(f.g.localToWorld(b.seat.clone())); b.pos.copy(b.m.position);
        const open = 0.5 + 0.5 * Math.sin(t * (1.1 + L.speed) + b.ph); u.uFlap.value = damp(u.uFlap.value, 0.12 + open * 0.95, 8, dt); u.uLag.value = 0.08;
        if (b.next <= 0) { this.release(b); b.state = 'fly'; b.vel.set(rand(-1, 1), 2, 0.5); this.retarget(b); if (b.flower) this.release(b); b.goal.set(rand(-this.half, this.half), rand(0.5, 2.3), rand(-2, 2)); }
        continue;
      }
      if (b.flower) { b.flower.g.updateMatrixWorld(); b.seat ??= V(); b.seat.set(0, b.flower.s * (b.flower.side ? 0.34 : 0.05), b.flower.s * (b.flower.side ? 0.16 : 0.2)); b.goal.copy(b.flower.g.localToWorld(b.seat.clone())); }
      const d = V().subVectors(b.goal, b.pos), dist = d.length();
      if (b.flower && dist < 0.16) { b.state = 'sit'; b.next = rand(2, 7); b.flower.g.userData.push = 0.5; continue; }
      if (!b.flower && (b.next <= 0 || dist < 0.5) && b.on) this.retarget(b);
      // Bouncy, erratic butterfly flight: lift comes in bursts with each downstroke.
      b.ph += dt * TAU * (4.6 + L.speed * 2.2) * (b.glide > 0 ? 0.12 : 1); b.glide = (b.glide || 0) - dt; if (b.glide < -2 && Math.random() < dt * 0.5) b.glide = rand(0.2, 0.6);
      const sp = (1.1 + 0.9 * L.speed), near = b.flower ? clamp(dist / 1.6, 0.22, 1) : 1;
      d.multiplyScalar(sp * near * 1.5 / (dist + 0.3)); const er = near;
      d.x += Math.sin(t * 3.1 + b.size * 40) * 1.1 * er; d.y += (Math.sin(t * 4.7 + b.size * 70) * 1.2 + Math.sin(b.ph) * 1.3) * er; d.z += Math.cos(t * 2.3 + b.size * 50) * 0.7 * er;
      b.vel.lerp(d, 1 - Math.exp(-4.5 * dt)); b.pos.addScaledVector(b.vel, dt); b.pos.z = clamp(b.pos.z, -3, 3); b.pos.y = Math.max(b.pos.y, -1.9);
      b.dir += angleTo(b.dir, Math.atan2(b.vel.x, b.vel.y * 0.5 + 0.6)) * (1 - Math.exp(-3 * dt));
      u.uFlap.value = b.glide > 0 ? damp(u.uFlap.value, 0.25, 10, dt) : 0.35 + Math.sin(b.ph) * 1.02; u.uLag.value = b.glide > 0 ? 0 : -Math.cos(b.ph) * 0.55;
      b.m.position.copy(b.pos); b.m.rotation.set(-0.72 + Math.sin(t * 2 + b.size * 9) * 0.16, clamp(b.vel.x * 0.16, -0.5, 0.5), -clamp(b.dir, -1.5, 1.5));
    }
  }

  poke(nx, ny, down) {
    let hit = false;
    for (const b of this.bugs) { if (!b.m.visible) continue; const p = this.ndc(b.m.position), d = Math.hypot((p.x - nx) * this.aspect, p.y - ny); if (d < (down ? 0.42 : 0.2)) { hit = true; this.release(b); b.state = 'fly'; b.vel.set((p.x - nx) * 14 + rand(-1, 1), 3 + rand(2), rand(-1, 1)); b.goal.set(clamp(b.pos.x + (p.x - nx) * 12, -this.half, this.half), rand(0.5, 2.4), rand(-2, 1)); b.next = 2; } }
    for (const f of this.flowers) { const p = this.ndc(f.g.position); if (Math.hypot((p.x - nx) * this.aspect, p.y - ny) < 0.35) f.g.userData.push = down ? 1 : 0.5; }
    if (down) this.audio.sfx(hit ? 'flutter' : 'rustle', { pan: nx });
  }
}

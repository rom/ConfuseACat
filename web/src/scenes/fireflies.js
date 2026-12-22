import * as THREE from 'three';
import { Scene } from '../stage.js';
import { texture, grassParts, parts } from '../assets.js';
import { photoMesh } from '../photomesh.js';
import { backdrop, glowTex, motes } from '../sprites.js';
import { rand, pick, clamp, damp, TAU } from '../util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), TRAIL = 22;

export class Fireflies extends Scene {
  async init() {
    const { scene } = this; this.exposure = 1.1; this.bloom = { strength: 0.55, radius: 0.85, threshold: 0.75 };
    this.camera.fov = 32; this.camera.position.set(0, 0, 10);
    const [bg, tufts, ferns, moss] = await Promise.all([texture('/assets/backdrops/night.webp'), grassParts('grass_medium_01', 0x9fc8b8, 1.6), parts('fern_02'), parts('rock_moss_set_01')]);
    this.bg = backdrop(bg, this.camera, 26, 0.9); scene.add(this.bg);
    this.ambient(0x4f74b0, 0x10202c, 0.5); const moon = new THREE.DirectionalLight(0x9dbcf0, 0.9); moon.position.set(3, 6, -3); scene.add(moon);
    this.set = [];
    const add = (p, fx, y, z, s) => { const m = new THREE.Mesh(p.geometry, p.material); m.userData = { shared: true, fx, k: rand(TAU) }; m.position.set(0, y, z); m.scale.setScalar(s); m.rotation.y = rand(TAU); scene.add(m); this.set.push(m); };
    for (let i = 0; i < 80; i++) add(pick(tufts), rand(-1.15, 1.15), -3.15 + rand(-0.2, 0.15), rand(-3, 2.4), rand(4, 8)); for (let i = 0; i < 10; i++) add(pick(ferns), pick([-1, 1]) * rand(0.45, 1.1), -3.05, rand(-1.5, 1.4), rand(2.6, 3.8)); add(moss[0], -0.62, -3.3, 0.6, 1.1); add(moss[3], 0.72, -3.3, 0, 1.3);
    this.lamps = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight(0xc9f04a, 0, 5, 1.7); scene.add(l); return l; });
    const pm = motes(90, [14, 8, 6], 0.03, 0x9ec7ff, 0.25); this.motes = pm; scene.add(pm);
    const tex = glowTex(), N = 26; const tg = new THREE.BufferGeometry(); this.tp = new Float32Array(N * TRAIL * 3); this.ta = new Float32Array(N * TRAIL * 2); tg.setAttribute('position', new THREE.BufferAttribute(this.tp, 3)); tg.setAttribute('a', new THREE.BufferAttribute(this.ta, 2));
    this.trail = new THREE.Points(tg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { m: { value: tex } }, vertexShader: 'attribute vec2 a; varying float v; void main(){ v=a.x; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=a.y*900./-p.z*projectionMatrix[1][1]*.3; }', fragmentShader: 'uniform sampler2D m; varying float v; void main(){ gl_FragColor=vec4(vec3(.78,1.,.22)*v,texture2D(m,gl_PointCoord).a*v); }' })); this.trail.frustumCulled = false; scene.add(this.trail);
    const bodyG = new THREE.CapsuleGeometry(0.014, 0.04, 4, 10).rotateZ(Math.PI / 2), wingG = new THREE.CircleGeometry(0.06, 14); wingG.scale(1.4, 0.6, 1);
    this.flies = Array.from({ length: N }, () => {
      const g = new THREE.Group(), halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xb6e83a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })), core = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xffffff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
      core.material.color.setRGB(3, 3.4, 1.4); core.material.depthTest = false; core.renderOrder = 3; const body = new THREE.Mesh(bodyG, new THREE.MeshStandardMaterial({ color: 0x0c0a08, roughness: 0.6 })); const w = new THREE.Mesh(wingG, new THREE.MeshBasicMaterial({ color: 0xcfe2c0, transparent: true, opacity: 0.05, side: THREE.DoubleSide, depthWrite: false })); w.position.y = 0.045; w.visible = false; g.add(halo, core, body, w); scene.add(g);
      return { g, halo, core, w, body, pos: V(rand(-5, 5), rand(-2, 2.6), rand(-2.5, 2)), v: V(), goal: V(), next: 0, ph: rand(TAU), rate: rand(0.5, 1), b: 0, flash: 0, hist: [], on: true };
    });
    this.moths = await Promise.all([0xd8cdb4, 0xbfae92].map(async (c, i) => { const m = await photoMesh(i ? 'checkerspot' : 'zebra', { roughness: 0.95, relief: 0.4, color: c, glow: 0.04 }); m.material.color.multiplyScalar(0.8); m.scale.setScalar(0.85); scene.add(m); return { m, a: rand(TAU), ph: 0, r: rand(1.6, 2.6) }; }));
    this.next = 2;
  }

  layout() { this.camera.position.z = this.aspect < 1 ? 12.5 : 10; this.half = this.view(this.camera.position.z).w / 2; this.bg.fit(this.view(26), 1.12); for (const m of this.set) m.position.x = m.userData.fx * Math.max(this.half, 3) * (1 + Math.max(0, -m.position.z) * 0.1); for (const f of this.flies) { this.aim(f); f.pos.x = rand(-this.half, this.half); f.hist.length = 0; } }
  setLevel(l) { super.setLevel(l); this.flies.forEach((f, i) => { f.on = i < Math.round(l.count * 26); }); this.moths.forEach((m, i) => { m.on = l.id > 2 + i; }); }
  aim(f) { f.goal.set(rand(-this.half, this.half), rand(-2.3, 2.6), rand(-2.6, 2.4)); f.next = rand(1.5, 4.5); }

  update(dt, t) {
    const L = this.lv; this.bg.place(t, 0.15); this.motes.tick(t); this.camera.position.x = Math.sin(t * 0.1) * 0.3; this.camera.lookAt(0, 0, 0);
    for (const m of this.set) m.rotation.z = Math.sin(t * 0.8 + m.userData.k) * 0.035;
    this.next -= dt; if (this.next < 0) { this.next = rand(3, 8); this.audio.call(Math.random() < 0.7 ? 'cricket' : 'frog', { pan: rand(-0.8, 0.8), vol: 0.5 }); }
    this.flies.forEach((f, i) => {
      f.next -= dt * L.speed; if (f.next < 0) { this.aim(f); if (rand(0, 1) < L.bold * 0.4) f.dash = 0.6; } f.dash = Math.max(0, (f.dash || 0) - dt); f.flash = Math.max(0, f.flash - dt);
      const d = V().subVectors(f.goal, f.pos), l = d.length() + 0.4; d.multiplyScalar((0.75 * L.speed * (f.dash ? 3.6 : 1)) / l * Math.min(1, l)); d.x += Math.sin(t * 1.3 + f.ph) * 0.45; d.y += Math.sin(t * 1.9 + f.ph * 2) * 0.45; f.v.lerp(d, 1 - Math.exp(-2.6 * dt)); f.pos.addScaledVector(f.v, dt);
      const c = Math.sin(t * f.rate * (0.8 + L.speed * 0.7) + f.ph), want = f.on ? Math.max(clamp((c + 0.25) * 1.8, 0.02, 1), f.flash > 0 ? 1.6 : 0) : 0; f.b = damp(f.b, want, 7, dt); f.g.visible = f.b > 0.01;
      f.g.position.copy(f.pos); f.halo.scale.setScalar(0.4 + 0.6 * f.b); f.halo.material.opacity = 0.32 * f.b; f.core.scale.setScalar(0.10 + 0.13 * f.b); f.core.material.opacity = Math.min(1, f.b); f.w.scale.y = Math.sin(t * 90 + i) * 0.5 + 0.7; f.g.rotation.y = f.v.x > 0 ? 0 : Math.PI;
      f.hist.unshift(f.pos.x, f.pos.y, f.pos.z, f.b); if (f.hist.length > TRAIL * 4) f.hist.length = TRAIL * 4;
      for (let k = 0; k < TRAIL; k++) { const j = Math.min(k * 4, f.hist.length - 4), o = (i * TRAIL + k) * 3, q = 1 - k / TRAIL; this.tp[o] = f.hist[j]; this.tp[o + 1] = f.hist[j + 1]; this.tp[o + 2] = f.hist[j + 2]; this.ta[(i * TRAIL + k) * 2] = f.hist[j + 3] * q * q * 0.3; this.ta[(i * TRAIL + k) * 2 + 1] = 0.16 * q; }
    });
    this.trail.geometry.attributes.position.needsUpdate = this.trail.geometry.attributes.a.needsUpdate = true;
    const near = this.flies.slice(0, this.lamps.length); near.forEach((f, i) => { this.lamps[i].position.copy(f.pos); this.lamps[i].intensity = f.b * 5; });
    for (const m of this.moths) { m.k = damp(m.k || 0, m.on ? 1 : 0, 1, dt); m.m.visible = m.k > 0.02; m.a += dt * 0.55 * L.speed; m.ph += dt * TAU * 6; m.m.position.set(Math.sin(m.a * 1.3) * this.half * 0.75, 0.7 + Math.sin(m.a * 2.1) * 1.3 + Math.sin(m.ph * 0.5) * 0.1 + (1 - m.k) * 6, Math.cos(m.a) * 1.6); m.m.u.uFlap.value = 0.3 + Math.sin(m.ph) * 0.95; m.m.rotation.set(-0.6, Math.sin(m.a) * 0.5, -Math.cos(m.a * 1.3) * 0.9); }
  }

  poke(nx, ny, down) {
    let hit = 0; for (const f of this.flies) { const p = this.ndc(f.pos), dx = (p.x - nx) * this.aspect, dy = p.y - ny, d = Math.hypot(dx, dy); if (d < (down ? 0.5 : 0.25)) { hit++; f.flash = 0.8; f.v.x += (dx / (d + 0.05)) * 4; f.v.y += (dy / (d + 0.05)) * 4; f.goal.set(clamp(f.pos.x + dx * 8, -this.half, this.half), clamp(f.pos.y + dy * 6, -2.3, 2.6), f.pos.z); f.next = 1.5; } }
    if (down) this.audio.sfx(hit ? 'chime' : 'rustle', { pan: nx });
  }
}

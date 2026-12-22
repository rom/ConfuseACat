import * as THREE from 'three';
import { Scene } from '../stage.js';
import { surface } from '../assets.js';
import { photoMesh } from '../photomesh.js';
import { rand, clamp, damp, angleTo, pick, TAU } from '../util.js';

// size: length in world units, v: cruising speed, stop: how often it pauses
const KIND = {
  beetle: { size: 1.35, v: 0.8, stop: 0.3, n: 2, z: 0.16 }, ladybird: { size: 0.72, v: 0.6, stop: 0.35, n: 3, z: 0.14 }, tenlined: { size: 1.25, v: 0.6, stop: 0.35, n: 1, z: 0.16 }, eyed: { size: 1.5, v: 0.8, stop: 0.4, n: 1, z: 0.17 },
  fly: { size: 0.62, v: 1.6, stop: 1.4, n: 3, z: 0.1 }, roach: { size: 1.25, v: 2.1, stop: 0.7, n: 2, z: 0.1 }, gecko: { size: 3.3, v: 1.5, stop: 0.9, n: 1, z: 0.14 },
};
const ORDER = ['ladybird', 'gecko', 'beetle', 'fly', 'roach', 'eyed', 'ladybird', 'tenlined', 'fly', 'beetle', 'roach', 'ladybird', 'fly'];

export class Crawlers extends Scene {
  async init() {
    const { scene } = this; this.exposure = 1.05;
    this.camera = new THREE.OrthographicCamera(-5, 5, 3, -3, 0.1, 40); this.camera.position.z = 20;
    const m = await surface('weathered_planks', 1, { color: new THREE.Color(1.5, 1.4, 1.25), roughness: 0.95 }); this.maps = ['map', 'normalMap', 'roughnessMap'];
    for (const k of this.maps) { m[k] = m[k].clone(); m[k].needsUpdate = true; }
    // Dappled leaf shade slides over the boards.
    this.uT = { value: 0 }; m.onBeforeCompile = (sh) => { sh.uniforms.uT = this.uT;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <project_vertex>', '#include <project_vertex>\nvP=(modelMatrix*vec4(transformed,1.)).xy;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vP; uniform float uT; float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y); }`)
        .replace('#include <opaque_fragment>', `vec2 q=vP*.75+vec2(sin(uT*.35),cos(uT*.28))*.16; float n=vn(q)*.55+vn(q*2.3+4.)*.3+vn(q*5.+9.)*.15; outgoingLight*=mix(vec3(.52,.56,.60),vec3(1.12,1.06,.97),smoothstep(.40,.56,n)); outgoingLight*=1.-.2*dot(vP*vec2(.12,.2),vP*vec2(.12,.2));\n#include <opaque_fragment>`); };
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); this.floor.receiveShadow = true; scene.add(this.floor);
    this.ambient(0xdcebff, 0x8a7a5c, 0.75); this.sun(0xfff0d0, 3.0, [-5, 6, 9], 9);
    this.bugs = await Promise.all(ORDER.map(async (n, i) => {
      const k = KIND[n], b = await photoMesh(n, { shadow: true, relief: 0.75, roughness: n === 'gecko' ? 0.6 : 0.42 }); const size = k.size * 1.25 * rand(0.9, 1.1); b.scale.setScalar(size); scene.add(b);
      return { n, k, m: b, size, pos: V2(rand(-5, 5), rand(-3, 3)), dir: rand(TAU), v: 0, wander: 0, t: rand(1, 3), pause: 0, ph: rand(TAU), turn: 0, spine: 0, fear: 0, on: true, fly: 0, h: 0 };
    }));
  }

  layout() {
    const H = this.aspect < 1 ? 8.2 : 6.4, c = this.camera; this.H = H / 2; this.W = this.H * this.aspect; c.left = -this.W; c.right = this.W; c.top = this.H; c.bottom = -this.H; c.updateProjectionMatrix();
    const s = Math.max(this.W, this.H) * 2.02; this.floor.scale.set(s, s, 1); for (const k of this.maps) this.floor.material[k].repeat.setScalar(s * 0.16);
    for (const b of this.bugs) b.pos.set(rand(-this.W, this.W), rand(-this.H, this.H));
  }

  setLevel(l) { super.setLevel(l); const n = Math.round(clamp(l.count * 13, 4, 13)); this.bugs.forEach((b, i) => { b.on = i < n; }); }

  update(dt, t) {
    const L = this.lv; this.uT.value = t; let i = 0;
    for (const b of this.bugs) {
      i++; const k = b.k, mx = this.W + b.size * 0.2, my = this.H + b.size * 0.1, out = Math.abs(b.pos.x) > mx + b.size * 0.6 || Math.abs(b.pos.y) > my + b.size * 0.6;
      b.m.visible = b.on || !out; if (!b.on && out) continue;
      b.t -= dt * (0.6 + L.speed * 0.5); b.fear = Math.max(0, b.fear - dt);
      if (b.t < 0) {
        if (b.pause) { b.pause = 0; b.t = rand(0.8, 3); b.wander = rand(-1.2, 1.2); if (b.n === 'fly' && Math.random() < 0.25 + L.bold * 0.4) this.takeOff(b); else if (b.n === 'gecko' || b.n === 'roach') { b.dash = rand(1, 2.2); if (Math.random() < 0.4) this.audio.sfx('scratch', { pan: b.pos.x / this.W, vol: 0.35 }); } }
        else if (Math.random() < k.stop) { b.pause = 1; b.t = rand(0.3, 2.4); } else { b.t = rand(0.6, 2.5); b.wander = rand(-1.3, 1.3); b.dash = 1; }
      }
      if (b.fly > 0) { // little arcing hops through the air
        b.fly -= dt; const q = clamp(1 - b.fly / b.flyT, 0, 1); b.pos.lerpVectors(b.f0, b.f1, q * q * (3 - 2 * q)); b.pos.x += Math.sin(q * 19 + b.ph) * 0.25 * Math.sin(q * 3.14); b.pos.y += Math.cos(q * 16 + b.ph) * 0.25 * Math.sin(q * 3.14); b.h = Math.sin(q * Math.PI) * 1.6;
        b.m.position.set(b.pos.x, b.pos.y, 0.1 + b.h); b.m.rotation.z = b.dir + Math.sin(t * 9) * 0.2; b.m.scale.setScalar(b.size * (1 + b.h * 0.25)); b.m.u.uAmp.value = 0; continue;
      }
      b.h = 0; b.m.scale.setScalar(b.size);
      if (!b.on || Math.abs(b.pos.x) > this.W * 0.94 || Math.abs(b.pos.y) > this.H * 0.94) { const a = b.on ? Math.atan2(b.pos.x, -b.pos.y) : Math.atan2(b.pos.x < 0 ? 1 : -1, 0); const da = angleTo(b.dir, a); b.wander = clamp(da * 2.2, -3, 3); if (b.pause && b.on) b.pause = 0; }
      const want = b.pause && !b.fear ? 0 : k.v * L.speed * (b.dash || 1) * (b.fear ? 2.6 : 1);
      // Do not run through one another
      for (const o of this.bugs) if (o !== b && o.m.visible && !(o.fly > 0)) { const dx = b.pos.x - o.pos.x, dy = b.pos.y - o.pos.y, d = Math.hypot(dx, dy), r = (b.size + o.size) * 0.42; if (d < r && d > 1e-3) { b.pos.x += (dx / d) * (r - d) * 2.5 * dt; b.pos.y += (dy / d) * (r - d) * 2.5 * dt; } }
      b.v = damp(b.v, want, 12, dt); const wig = b.n === 'gecko' ? 0 : Math.sin(t * 2.1 + b.ph) * 0.35; const w = want ? (b.wander + wig) * (0.5 + 0.5 * L.speed) : 0; b.dir += w * dt; b.turn = damp(b.turn, clamp(w, -1.5, 1.5), 5, dt);
      b.pos.x += -Math.sin(b.dir) * b.v * dt; b.pos.y += Math.cos(b.dir) * b.v * dt;
      b.ph += (b.v / b.size) * dt * (b.n === 'gecko' ? 7 : 26); const u = b.m.u, mv = clamp(b.v / (k.v * 0.6), 0, 1);
      u.uPhase.value = b.ph; u.uAmp.value = mv; u.uTurn.value = b.turn * 0.3; u.uSpine.value = b.n === 'gecko' ? 0.35 + mv * 0.65 : 0;
      b.m.position.set(b.pos.x, b.pos.y, k.z * b.size * 0.55 + i * 0.004); b.m.rotation.z = b.dir + (b.n === 'gecko' ? 0 : Math.sin(b.ph) * 0.02 * mv);
    }
  }

  takeOff(b, away) {
    b.f0 = b.pos.clone(); const a = away ?? rand(TAU), d = rand(1.5, 4.5); b.f1 = V2(clamp(b.pos.x + Math.cos(a) * d, -this.W * 0.9, this.W * 0.9), clamp(b.pos.y + Math.sin(a) * d, -this.H * 0.9, this.H * 0.9));
    b.dir = Math.atan2(-(b.f1.x - b.f0.x), b.f1.y - b.f0.y); b.flyT = b.fly = rand(0.5, 1.1); b.pause = 1; b.t = rand(0.6, 2); this.audio.sfx('buzz', { pan: b.pos.x / this.W, vol: 0.5 });
  }

  poke(nx, ny, down) {
    const x = nx * this.W, y = ny * this.H; let hit = null;
    for (const b of this.bugs) {
      if (!b.m.visible || b.fly > 0) continue; const dx = b.pos.x - x, dy = b.pos.y - y, d = Math.hypot(dx, dy);
      if (d < (down ? 1.1 : 0.5) + b.size * 0.4) { hit = b; if (b.n === 'fly') this.takeOff(b, Math.atan2(dy, dx) + rand(-0.6, 0.6)); else { b.pause = 0; b.fear = rand(0.8, 1.6); b.t = b.fear; const a = Math.atan2(-dx, dy); b.dir += angleTo(b.dir, a) * (down ? 0.8 : 0.3); b.wander = rand(-0.6, 0.6); } }
    }
    if (down) this.audio.sfx(hit ? 'scurry' : 'tap', { pan: nx });
  }
}
const V2 = (x, y) => new THREE.Vector2(x, y);

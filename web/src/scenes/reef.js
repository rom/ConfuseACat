import * as THREE from 'three';
import { Scene } from '../stage.js';
import { parts, surface } from '../assets.js';
import { photoMesh } from '../photomesh.js';
import { motes, Particles, bubbleTex, blobTex } from '../sprites.js';
import { rand, pick, clamp, damp, angleTo, TAU } from '../util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const FISH = [
  ['sohal', 1.75, 1.15], ['emperor', 1.9, 0.8], ['regal', 1.25, 0.9], ['clarkii', 0.95, 1.1], ['teardrop', 1.05, 0.95], ['powderblue', 1.45, 1.05],
  ['raccoon', 1.1, 0.95], ['bicolor', 1.2, 0.9], ['tomato', 0.95, 1.15], ['lined', 1.5, 1.25],
];
const DEEP = 0x06476b;

/** Sunlight focused by surface waves, applied in world space to any material. */
const caustic = { uCT: { value: 0 }, uCK: { value: 1 } };
const CAUSTIC = /* glsl */`
  float cau(vec2 p){ float t=uCT*.55; p=mod(p*2.2,6.28318)-250.; vec2 i=p; float c=1.; for(int n=0;n<4;n++){ float s=t*(1.-(3.5/float(n+1))); i=p+vec2(cos(s-i.x)+sin(s+i.y),sin(s-i.y)+cos(s+i.x)); c+=1./length(vec2(p.x/(sin(i.x+s)/.005),p.y/(cos(i.y+s)/.005))); } c/=4.; c=1.17-pow(c,1.4); return pow(abs(c),8.); }`;
export function addCaustics(sh) {
  Object.assign(sh.uniforms, caustic);
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCW;')
    .replace('#include <project_vertex>', '#include <project_vertex>\nvCW=(modelMatrix*vec4(transformed,1.)).xyz;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vCW; uniform float uCT,uCK;\n${CAUSTIC}`)
    .replace('#include <opaque_fragment>', `vec3 wn=inverseTransformDirection(normal,viewMatrix); float up=clamp(wn.y*.75+.45,0.,1.);
      outgoingLight += diffuseColor.rgb*vec3(.75,1.,.95)*clamp(cau(vCW.xz*.55+vCW.y*.25),0.,1.4)*up*uCK*2.2;\n#include <opaque_fragment>`);
}
addCaustics.key = 'cau';
addCaustics.set = (t) => { caustic.uCT.value = t; };

export class Reef extends Scene {
  async init() {
    const { scene } = this;
    this.exposure = 1.1;
    this.camera.fov = 36; this.camera.position.set(0, 0.2, 9);
    scene.fog = new THREE.Fog(DEEP, 8.5, 23);
    this.ambient(0xbfe6f2, 0x3a5c60, 1.0);
    this.sun(0xd8f6ff, 2.5, [-2, 9, 5], 9).castShadow = false;
    // The water column behind everything
    this.waterU = { t: { value: 0 }, a: { value: 1.78 } };
    this.water = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      depthWrite: false, depthTest: false, uniforms: this.waterU, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }',
      fragmentShader: `uniform float t,a; varying vec2 u;
        float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        void main(){ vec2 p=u; vec3 c=mix(vec3(.002,.022,.06),vec3(.004,.085,.17),smoothstep(-.1,.75,p.y)); c=mix(c,vec3(.03,.32,.42),pow(smoothstep(.35,1.25,p.y+(.12-.25*abs(p.x-.42))),2.));
        float ang=(p.x-.42)*a/(1.75-p.y); float r=n(vec2(ang*9.+t*.09,t*.12))*.6+n(vec2(ang*23.-t*.13,3.+t*.07))*.4; r=pow(smoothstep(.42,.95,r),1.5)*smoothstep(.1,1.,p.y);
        c+=vec3(.05,.19,.22)*r; float d=smoothstep(.27+.10*n(vec2(p.x*a*3.,1.))+.05*n(vec2(p.x*a*11.,2.)),.12,p.y); c=mix(c,vec3(.003,.03,.055),d*.75);
        c+=(h(u*917.+t)-.5)/200.; gl_FragColor=vec4(c,1.); #include <colorspace_fragment>
        }`.replace('#include', '\n#include'),
    }));
    this.water.renderOrder = -20; this.water.frustumCulled = false; scene.add(this.water);

    const under = (m) => { m.onBeforeCompile = addCaustics; m.customProgramCacheKey = () => 'cau'; return m; };
    const sandM = under(await surface('sand_02', 5, { color: 0xfff1d6, roughness: 1 }));
    const sg = new THREE.PlaneGeometry(46, 22, 90, 40); const sp = sg.attributes.position;
    for (let i = 0; i < sp.count; i++) { const x = sp.getX(i), y = sp.getY(i); sp.setZ(i, Math.sin(x * 0.7 + y * 0.3) * 0.12 + Math.sin(y * 1.9 + x * 0.4) * 0.05 + Math.max(0, y - 1) * 0.1); }
    sg.computeVertexNormals();
    const sand = new THREE.Mesh(sg, sandM); sand.rotation.x = -Math.PI / 2; sand.position.set(0, -2.5, -3); sandM.map.offset.set(0.3, 0.1); sandM.envMapIntensity = 1.5; scene.add(sand);

    const [rm] = await parts('coast_rocks_05');
    this.rocks = new THREE.Group(); scene.add(this.rocks);
    const rmat = under(rm.material.clone()); rmat.color.set(0xc9b8b0); rmat.envMapIntensity = 0.8;
    for (const [x, y, z, s, r] of [[-5.6, -3.1, -2.6, 1.15, 0.4], [5.6, -3.1, -2.9, 1.3, 2.4], [-1.6, -3.2, -5.2, 1.25, 4.1], [2.6, -3.0, -1.4, 0.6, 1.1], [-2.7, -2.95, -0.9, 0.55, 5.2], [0.8, -3.1, -7.5, 1.7, 3]]) {
      const m = new THREE.Mesh(rm.geometry, rmat); m.position.set(x, y, z); m.scale.setScalar(s); m.rotation.y = r; this.rocks.add(m);
    }
    this.blobs = []; this.blobG = new THREE.PlaneGeometry(1, 1); this.blobM = new THREE.MeshBasicMaterial({ map: blobTex(), color: 0x061a22, transparent: true, depthWrite: false, opacity: 0.85 });
    // name, x, y, z, size, sway. x is relative to half the visible width.
    const plan = [
      ['coral_finger', -0.92, -1.75, -1.2, 2.3, 0], ['anemone_pink', -0.52, -2.0, 0.6, 1.5, 0.05], ['coral_gold', -0.72, -0.8, -3.0, 2.7, 0], ['coral_blue', 0.62, -1.95, 0.4, 1.6, 0],
      ['coral_table', 0.9, -1.0, -2.3, 3.0, 0], ['anemone_red', 0.98, -1.95, 0.7, 1.6, 0.06], ['sponge', 0.33, -2.05, -0.8, 1.3, 0], ['coral_soft', -0.27, -1.65, -2.4, 1.35, 0.09],
      ['coral_white', 0.12, -1.95, -3.0, 1.9, 0], ['coral_elkhorn', 0.52, -1.0, -4.2, 2.6, 0], ['coral_finger', -0.05, -2.35, 1.6, 1.0, 0], ['coral_blue', -0.98, -2.3, 1.7, 1.3, 0], ['coral_soft', 0.76, -1.5, -1.2, 1.05, 0.08], ['coral_gold', -0.36, -1.35, -5.6, 3.0, 0],
      ['coral_table', -0.55, -0.9, -7.5, 3.6, 0], ['coral_finger', 0.3, -1.1, -7, 2.8, 0], ['coral_elkhorn', 0.92, -0.6, -7.8, 4.2, 0], ['coral_gold', 0.62, -0.9, -9, 4.2, 0], ['coral_elkhorn', -0.95, -0.5, -8.5, 4.6, 0], ['coral_table', 0.02, -1.0, -9.5, 4.4, 0],
      ['anemone_pink', 0.27, -2, 1.5, 0.85, 0.05], ['sponge', -0.72, -2, 1.3, 0.7, 0], ['coral_white', 0.42, -2, 1.9, 0.6, 0],
    ];
    this.corals = await Promise.all(plan.map(async ([n, x, y, z, s, sw], i) => {
      const m = await photoMesh(n, { fragment: addCaustics, relief: 0.8, roughness: 0.85, depth: 0.8 });
      const floor = -2.5 + Math.max(0, -z - 4) * 0.1, base = floor + m.aspect * s * 0.42;
      y = z > -3.5 ? base : Math.max(y, base);
      if (z > -4) { const b = new THREE.Mesh(this.blobG, this.blobM); b.position.set(0, floor + 0.12, z + 0.1); b.scale.set(s * 1.25, s * 0.8, 1); b.rotation.x = -Math.PI / 2; b.userData.fx = x; scene.add(b); this.blobs.push(b); }
      m.position.set(0, y, z); m.scale.setScalar(s); if (i % 3 === 1) m.scale.x *= -1; if (m.scale.x < 0) m.material.side = THREE.DoubleSide;
      m.rotation.y = rand(-0.2, 0.2); m.u.uSway.value = sw; m.userData.fx = x; scene.add(m); return m;
    }));

    this.fish = [];
    const school = [...FISH, ...FISH.slice(3, 5), ...FISH.slice(8), ['powderblue', 1.1, 1.2], ['tomato', 0.8, 1.2], ['sohal', 1.35, 1.2], ['teardrop', 0.85, 1]];
    for (const [n, size, pace] of school) {
      const m = await photoMesh(n, { fragment: addCaustics, relief: 0.35, roughness: 0.42 });
      m.scale.setScalar(size * rand(0.9, 1.08)); scene.add(m);
      this.fish.push({ m, pace, size, pos: V(rand(-6, 6), rand(-1.3, 2), rand(-5, 1)), dir: rand() < 0.5 ? 0 : Math.PI, pitch: 0, v: 0.5, goal: V(), next: 0, ph: rand(TAU), turn: 0, dart: 0, on: false });
    }
    this.motes = motes(260, [15, 8, 9], 0.045, 0xbfeeff, 0.5); scene.add(this.motes);
    const bm = bubbleTex();
    this.bubbles = new Particles(scene, 90, () => new THREE.Sprite(new THREE.SpriteMaterial({ map: bm, transparent: true, depthWrite: false, opacity: 0.85 })));
    this.vents = [V(-3.3, -2.3, -1.4), V(4.2, -2.3, -2.2)]; this.vt = 0;
  }

  layout() {
    this.camera.position.z = this.aspect < 1 ? 11.5 : 9;
    const w = this.view(this.camera.position.z).w / 2; this.half = w; this.waterU.a.value = this.aspect;
    for (const c of [...this.corals, ...this.blobs]) c.position.x = c.userData.fx * Math.max(w, 3) * (1 + Math.max(0, -c.position.z) * 0.09);
    this.rocks.scale.x = clamp(w / 5.8, 0.6, 1.6);
    this.fish.forEach((f) => this.retarget(f));
  }

  setLevel(l) { super.setLevel(l); const n = Math.round(l.count * this.fish.length); this.fish.forEach((f, i) => { f.on = i < n; }); }

  retarget(f, away) {
    const w = this.half + 0.8;
    f.goal.set(rand(-w, w), rand(-1.35, 2.1), rand(-4.6, 1.7)); f.next = rand(2.5, 8);
    if (away) f.goal.set(clamp(f.pos.x + away.x * 5, -w, w), clamp(f.pos.y + away.y * 2, -1.3, 2.2), rand(-4, 0.5));
  }

  bubble(p, s = 1) { const o = this.bubbles.spawn(p, V(rand(-0.1, 0.1), rand(0.9, 1.5), 0), rand(3, 5), { k: rand(TAU) }); o.scale.setScalar(rand(0.05, 0.16) * s); }

  update(dt, t) {
    const L = this.lv;
    caustic.uCT.value = this.waterU.t.value = t;
    this.camera.position.x = Math.sin(t * 0.09) * 0.45; this.camera.position.y = 0.2 + Math.sin(t * 0.13) * 0.12; this.camera.lookAt(0, -0.1, -2);
    this.motes.tick(t);
    for (const c of this.corals) c.u.uTime.value = t;
    this.vt -= dt; if (this.vt < 0) { this.vt = rand(0.05, 0.3); const burst = Math.sin(t * 0.7) > 0.2; if (burst) this.bubble(pick(this.vents).clone().add(V(rand(-0.1, 0.1), 0, rand(-0.1, 0.1)))); }
    this.bubbles.update(dt, (o, p) => { p.v.x = Math.sin(p.life * 5 + p.k) * 0.18; o.scale.multiplyScalar(1 + dt * 0.12); });
    for (const f of this.fish) {
      const out = Math.abs(f.pos.x) > this.half + 1.6;
      f.m.visible = f.on || !out;
      if (!f.on) { if (out) continue; f.goal.set(Math.sign(f.pos.x || 1) * (this.half + 4), f.pos.y, f.pos.z); f.next = 1; }
      f.next -= dt * L.speed;
      if (f.on && (f.next <= 0 || f.pos.distanceTo(f.goal) < 0.7)) { this.retarget(f); if (rand() < L.bold * 0.5) f.dart = rand(0.25, 0.6); }
      f.dart = Math.max(0, f.dart - dt);
      const dx = f.goal.x - f.pos.x, dy = f.goal.y - f.pos.y, dz = f.goal.z - f.pos.z;
      // Heading in the XZ plane. 0 = right. Fish avoid pointing straight at the glass.
      let want = Math.atan2(-dz * 0.55, dx);
      const rate = (f.dart ? 6 : 1.7) * (0.6 + L.speed * 0.5), da = angleTo(f.dir, want), step = clamp(da, -rate * dt, rate * dt);
      f.dir += step; f.turn = damp(f.turn, clamp(da, -1, 1) * 0.55, 5, dt);
      const cruise = f.pace * L.speed * (f.dart ? 3.4 : 0.75) * (0.75 + 0.25 * Math.sin(t * 0.6 + f.ph));
      f.v = damp(f.v, cruise, f.dart ? 9 : 1.6, dt);
      f.pitch = damp(f.pitch, clamp(Math.atan2(dy, Math.hypot(dx, dz) + 0.6), -0.45, 0.45), 1.6, dt);
      f.pos.x += Math.cos(f.dir) * Math.cos(f.pitch) * f.v * dt; f.pos.z += -Math.sin(f.dir) * f.v * dt; f.pos.y += Math.sin(f.pitch) * f.v * dt;
      f.pos.z = clamp(f.pos.z, -5.5, 2.2); f.pos.y = clamp(f.pos.y, -1.75, 2.5);
      for (const g of this.fish) if (g !== f && g.m.visible) { const d = f.pos.distanceToSquared(g.pos); if (d < 2.4 && d > 1e-4) f.pos.addScaledVector(V().subVectors(f.pos, g.pos), dt * 0.32 * (2.4 - d)); }
      f.ph += dt * (3.2 + f.v * 5.5) / Math.sqrt(f.size);
      const u = f.m.u; u.uPhase.value = f.ph; u.uAmp.value = 0.05 + Math.min(0.1, f.v * 0.03); u.uTurn.value = f.turn * 0.55;
      f.m.position.copy(f.pos); f.m.position.y += Math.sin(t * 0.8 + f.ph * 0.05) * 0.05;
      f.m.rotation.set(0, f.dir, 0); f.m.rotateZ(f.pitch); f.m.rotateX(f.turn * 0.12);
    }
  }

  poke(nx, ny, down) {
    const p = this.onPlane(nx, ny, new THREE.Plane(V(0, 0, 1), 0), V()); if (!p) return;
    if (down) { for (let i = 0; i < 9; i++) this.bubble(p.clone().add(V(rand(-0.25, 0.25), rand(-0.2, 0.2), 1.5)), 1.5); this.audio.sfx('bubbles', { pan: nx }); }
    let hit = false;
    for (const f of this.fish) {
      const q = this.ndc(f.pos), d = Math.hypot((q.x - nx) * this.aspect, q.y - ny);
      if (d < (down ? 0.55 : 0.28)) { const a = V((q.x - nx) || 0.1, (q.y - ny) * 0.6, 0).normalize(); this.retarget(f, a); f.dart = rand(0.45, 0.8); hit = true; }
    }
    if (hit && down) this.audio.sfx('swish', { pan: nx });
  }
}

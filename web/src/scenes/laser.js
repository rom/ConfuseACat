import * as THREE from 'three';
import { Scene } from '../stage.js';
import { surface } from '../assets.js';
import { rand, pick, clamp, damp, TAU } from '../util.js';

const V2 = (x = 0, y = 0) => new THREE.Vector2(x, y);
const FLOORS = [['herringbone_parquet', 0.42, 0xd8cfc4, 0.55], ['wood_floor_worn', 0.4, 0xc9b29c, 0.6], ['curly_teddy_natural', 0.6, 0xb8aa9a, 1], ['raw_wooden_floor_01', 0.36, 0xcdbfae, 0.7]];

export class Laser extends Scene {
  async init() {
    const { scene } = this;
    this.bloom = { strength: 0.55, radius: 0.75, threshold: 0.95 }; this.exposure = 1;
    this.camera = new THREE.OrthographicCamera(-5, 5, 3, -3, 0.1, 40); this.camera.position.z = 20;
    const [name, rep, tint, rough] = pick(FLOORS);
    const m = await surface(name, 1, { color: tint, roughness: rough, envMapIntensity: 0.4 });
    for (const k of ['map', 'normalMap', 'roughnessMap']) { m[k] = m[k].clone(); m[k].repeat.set(rep * 5, rep * 5); m[k].needsUpdate = true; }
    // The laser and the evening window light are evaluated per pixel so that the
    // dot really lights up the grain of the floor around it.
    this.u = { uDot: { value: [0, 1, 2].map(() => new THREE.Vector4(99, 99, 0, 0)) }, uCol: { value: [0, 1, 2].map(() => new THREE.Color(1, 0.02, 0.03)) }, uT: { value: 0 } };
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <project_vertex>', '#include <project_vertex>\nvP=(modelMatrix*vec4(transformed,1.)).xy;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec2 vP; uniform vec4 uDot[3]; uniform vec3 uCol[3]; uniform float uT;
        float hs(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        float win(vec2 p){ p=mat2(.94,-.34,.22,.97)*(p-vec2(-1.2,.7)); vec2 c=abs(fract(p*vec2(.62,.42)+.5)-.5); float pane=smoothstep(.47,.42,c.x)*smoothstep(.48,.44,c.y); float area=smoothstep(1.75,1.5,abs(p.x))*smoothstep(2.5,2.2,abs(p.y)); return pane*area; }`)
        .replace('#include <opaque_fragment>', `
        float leaf=.75+.25*sin(vP.x*3.+uT*.7+sin(vP.y*4.+uT*.5)); outgoingLight*=1.0; outgoingLight+=diffuseColor.rgb*vec3(1.,.72,.42)*win(vP)*leaf*(.5+.5*normal.x*-1.+.5*normal.y)*1.5;
        for(int i=0;i<3;i++){ vec4 d=uDot[i]; vec2 k=vP-d.xy; k-=normalize(d.zw+1e-5)*clamp(dot(k,normalize(d.zw+1e-5)),-length(d.zw),0.); float r=length(k);
          float sp=.65+.7*hs(floor(vP*150.)+floor(uT*24.)); float core=smoothstep(.095,.05,r); float halo=exp(-r*7.5)*.55+exp(-r*2.1)*.10;
          float alb=dot(diffuseColor.rgb,vec3(.6,.3,.1)); outgoingLight+=uCol[i]*(halo*(alb*2.4+.12)*(1.+normal.x*k.x*-4.+normal.y*k.y*-4.)+core*sp*7.); outgoingLight+=vec3(1.,.75,.7)*smoothstep(.06,.0,r)*3.2; }
        outgoingLight*=1.-.28*dot(vP*vec2(.13,.22),vP*vec2(.13,.22));
        #include <opaque_fragment>`);
    };
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); scene.add(this.floor);
    this.ambient(0x9db4d8, 0x584638, 0.9);
    const d = new THREE.DirectionalLight(0xffe2bc, 1.1); d.position.set(-6, 5, 4); scene.add(d);
    this.dots = [0, 1, 2].map((i) => ({ p: V2(rand(-2, 2), rand(-1, 1)), v: V2(), g: V2(), mode: 'rest', t: 0, on: i === 0, a: 0, vis: 0, ph: rand(TAU) }));
  }

  layout() {
    const H = this.aspect < 1 ? 7.6 : 6, c = this.camera; this.H = H / 2; this.W = this.H * this.aspect;
    c.left = -this.W; c.right = this.W; c.top = this.H; c.bottom = -this.H; c.updateProjectionMatrix();
    const s = Math.max(this.W, this.H) * 2.02; this.floor.scale.set(s, s, 1);
    for (const k of ['map', 'normalMap', 'roughnessMap']) this.floor.material[k].repeat.setScalar(s * 0.21);
  }

  setLevel(l) { super.setLevel(l); const n = l.id >= 5 ? 3 : l.id >= 4 ? 2 : 1; this.dots.forEach((d, i) => { d.on = i < n; }); }

  plan(d) {
    const L = this.lv, r = Math.random(), w = this.W * 0.92, h = this.H * 0.9;
    d.t = 0; d.from = d.p.clone();
    if (r < 0.34) { d.mode = 'dart'; d.g.set(rand(-w, w), rand(-h, h)); d.dur = clamp(d.p.distanceTo(d.g) / (5.5 * L.speed), 0.16, 1.6); this.audio.sfx('zip', { pan: d.g.x / this.W, vol: 0.35 }); }
    else if (r < 0.56) { d.mode = 'crawl'; d.g.set(clamp(d.p.x + rand(-2.4, 2.4), -w, w), clamp(d.p.y + rand(-1.8, 1.8), -h, h)); d.dur = d.p.distanceTo(d.g) / (0.9 * L.speed) + 0.2; }
    else if (r < 0.72) { d.mode = 'circle'; d.r = rand(0.35, 0.9); d.dir = pick([-1, 1]); d.a0 = rand(TAU); d.c = V2(clamp(d.p.x - Math.cos(d.a0) * d.r, -w + d.r, w - d.r), clamp(d.p.y - Math.sin(d.a0) * d.r, -h + d.r, h - d.r)); d.dur = rand(1, 2.4) / L.speed; }
    else if (r < 0.86) { d.mode = 'jitter'; d.dur = rand(0.5, 1.5); }
    else { d.mode = 'rest'; d.dur = rand(0.5, 2.6) / (0.5 + L.speed); }
  }

  update(dt, t) {
    this.u.uT.value = t; const L = this.lv;
    this.dots.forEach((d, i) => {
      d.vis = damp(d.vis, d.on && !(d.hide > 0) ? 1 : 0, 18, dt); d.hide = Math.max(0, (d.hide || 0) - dt);
      const o = d.p.clone(); d.t += dt;
      if (!d.dur || d.t >= d.dur) this.plan(d);
      const k = clamp(d.t / d.dur, 0, 1), e = k * k * (3 - 2 * k); let x = d.p.x, y = d.p.y;
      if (d.mode === 'dart') { const q = 1 - Math.pow(1 - k, 3); x = d.from.x + (d.g.x - d.from.x) * q; y = d.from.y + (d.g.y - d.from.y) * q + Math.sin(k * Math.PI) * 0.25; }
      else if (d.mode === 'crawl') { x = d.from.x + (d.g.x - d.from.x) * e + Math.sin(t * 7 + d.ph) * 0.07; y = d.from.y + (d.g.y - d.from.y) * e + Math.cos(t * 5.3 + d.ph) * 0.07; }
      else if (d.mode === 'circle') { const a = d.a0 + d.dir * d.t * 5.2 * L.speed; x = damp(d.p.x, d.c.x + Math.cos(a) * d.r, 14, dt); y = damp(d.p.y, d.c.y + Math.sin(a) * d.r, 14, dt); }
      else if (d.mode === 'jitter') { x = d.from.x + Math.sin(t * 31 + d.ph) * 0.14 * Math.sin(k * Math.PI); y = d.from.y + Math.cos(t * 27 + d.ph) * 0.11 * Math.sin(k * Math.PI); }
      // Nobody holds a pointer perfectly still.
      d.p.set(clamp(x, -this.W, this.W), clamp(y, -this.H, this.H));
      const hx = Math.sin(t * 9.1 + d.ph) * 0.007 + Math.sin(t * 23 + d.ph) * 0.004, hy = Math.cos(t * 8.3 + d.ph) * 0.007;
      this.u.uDot.value[i].set(d.p.x + hx + (d.vis < 0.02 ? 99 : 0), d.p.y + hy, (d.p.x - o.x) * 0.9, (d.p.y - o.y) * 0.9);
      const f = d.vis * (0.94 + 0.06 * Math.sin(t * 50)); if (i === 2) this.u.uCol.value[i].setRGB(0.04 * f, 0.9 * f, 0.12 * f); else this.u.uCol.value[i].setRGB(f, 0.015 * f, 0.03 * f);
    });
  }

  poke(nx, ny, down) {
    const x = nx * this.W, y = ny * this.H;
    for (const d of this.dots) {
      if (d.vis < 0.3 || d.hide > 0) continue; const q = Math.hypot(d.p.x - x, d.p.y - y);
      if (q < 0.6 && down) { // Caught! Let the cat "win" for a moment before it escapes.
        d.hide = rand(0.5, 1.1); this.audio.sfx('catch', { pan: nx }); d.mode = 'dart'; d.t = 0; d.from = d.p.clone(); const a = rand(TAU); d.g.set(clamp(x + Math.cos(a) * 3.5, -this.W * 0.9, this.W * 0.9), clamp(y + Math.sin(a) * 2.6, -this.H * 0.9, this.H * 0.9)); d.dur = d.hide + 0.4;
      } else if (q < 1.6 && d.mode !== 'dart') { d.mode = 'dart'; d.t = 0; d.from = d.p.clone(); const k = 2.2 / (q + 0.1); d.g.set(clamp(d.p.x + (d.p.x - x) * k, -this.W * 0.92, this.W * 0.92), clamp(d.p.y + (d.p.y - y) * k, -this.H * 0.9, this.H * 0.9)); d.dur = 0.3; this.audio.sfx('zip', { pan: nx, vol: 0.4 }); }
    }
  }
}

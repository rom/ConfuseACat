/** Small shared procedural sprites and particle helpers. */
import * as THREE from 'three';

const mk = (n, draw) => { const c = document.createElement('canvas'); c.width = c.height = n; draw(c.getContext('2d'), n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const memo = (f) => { let v; return () => (v ??= f()); };

export const glowTex = memo(() => mk(128, (g, n) => {
  const r = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(255,255,255,.62)'); r.addColorStop(0.45, 'rgba(255,255,255,.16)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, n, n);
}));

export const bubbleTex = memo(() => mk(128, (g, n) => {
  const c = n / 2;
  let r = g.createRadialGradient(c, c, n * 0.28, c, c, n * 0.47);
  r.addColorStop(0, 'rgba(180,225,255,.03)'); r.addColorStop(0.75, 'rgba(200,235,255,.28)'); r.addColorStop(0.93, 'rgba(235,250,255,.95)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.beginPath(); g.arc(c, c, n * 0.47, 0, 7); g.fill();
  r = g.createRadialGradient(n * 0.35, n * 0.32, 0, n * 0.35, n * 0.32, n * 0.13);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, n, n);
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; g.beginPath(); g.arc(c, c, n * 0.36, 0.5, 1.3); g.stroke();
}));

export const blobTex = memo(() => mk(64, (g, n) => {
  const r = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
  r.addColorStop(0, 'rgba(0,0,0,.75)'); r.addColorStop(0.5, 'rgba(0,0,0,.35)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, n, n);
}));

/** Pool of physics-lite sprites/meshes: spawn(), update(dt). */
export class Particles {
  constructor(parent, max, make) {
    this.items = [];
    for (let i = 0; i < max; i++) { const o = make(i); o.visible = false; o.userData.p = { life: 0 }; parent.add(o); this.items.push(o); }
    this.i = 0;
  }
  spawn(pos, vel, life, extra = {}) {
    const o = this.items[this.i++ % this.items.length];
    o.visible = true; o.position.copy(pos);
    o.userData.p = { v: vel, life, max: life, ...extra };
    return o;
  }
  update(dt, step) {
    for (const o of this.items) {
      const p = o.userData.p; if (p.life <= 0) continue;
      p.life -= dt; if (p.life <= 0) { o.visible = false; continue; }
      o.position.addScaledVector(p.v, dt); step(o, p, dt);
    }
  }
}

/** Slow drifting motes (pollen, plankton, dust). */
export function motes(count, box, size, color, opacity) {
  const p = new Float32Array(count * 3), s = new Float32Array(count);
  for (let i = 0; i < count; i++) { for (let k = 0; k < 3; k++) p[i * 3 + k] = (Math.random() - 0.5) * box[k]; s[i] = Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1));
  const u = { t: { value: 0 }, m: { value: glowTex() }, c: { value: new THREE.Color(color) }, o: { value: opacity }, sz: { value: size }, b: { value: new THREE.Vector3(...box) } };
  const pts = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float t,sz; uniform vec3 b; attribute float aS; varying float vA;
      void main(){ vec3 p=position; p+=vec3(sin(t*.13+aS*40.),t*(.02+.05*aS),cos(t*.11+aS*70.))*vec3(.6,1.,.6);
      p=mod(p+b*.5,b)-b*.5; vA=.35+.65*sin(t*(.4+aS)+aS*50.)*.5+.3; vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=sz*(.4+aS)*300./-mv.z*projectionMatrix[1][1]*.35; }`,
    fragmentShader: 'uniform sampler2D m; uniform vec3 c; uniform float o; varying float vA; void main(){ gl_FragColor=vec4(c,texture2D(m,gl_PointCoord).a*o*vA); }',
  }));
  pts.frustumCulled = false; pts.tick = (t) => { u.t.value = t; }; return pts;
}

/** Full-frame photographic backdrop that always covers the view at distance z. */
export function backdrop(tex, camera, dist, bright = 1) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: false, depthWrite: false }));
  m.material.color.setScalar(bright); m.renderOrder = -10;
  m.fit = (view, over = 1.08) => {
    const ia = 16 / 9, a = view.w / view.h, h = (a > ia ? view.w / ia : view.h) * over;
    m.scale.set(h * ia, h, 1);
  };
  m.place = (t, amp = 0.15) => { m.position.set(Math.sin(t * 0.07) * amp, Math.cos(t * 0.05) * amp * 0.4, 0).add(camera.position); m.position.z = camera.position.z - dist; };
  return m;
}

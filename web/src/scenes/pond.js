import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { Scene } from '../stage.js';
import { texture, surface } from '../assets.js';
import { photoMesh } from '../photomesh.js';
import { addCaustics } from './reef.js';
import { rand, pick, clamp, damp, angleTo, TAU } from '../util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const VS = 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }';
const KOI = ['koi_kohaku', 'koi_ogon', 'koi_showa', 'koi_sanke', 'koi_tancho', 'koi_asagi', 'koi_kohaku', 'koi_ogon', 'koi_sanke', 'koi_showa'];

/** Looking straight down into a koi pond: the pond is rendered to a texture and
 *  then refracted through a simulated water surface. */
export class Pond extends Scene {
  async init() {
    const { scene } = this;
    this.exposure = 1.05;
    this.camera = new THREE.OrthographicCamera(-5, 5, 3, -3, 0.1, 40); this.camera.position.set(0, 0, 20);
    this.ambient(0xd6ecf2, 0x415a4a, 0.85);
    this.sun(0xfff2d8, 2.6, [-4, 5, 9], 8);
    const floorM = await surface('multicolored_pebble_floor', 1, { color: 0x76907a, roughness: 1 });
    floorM.map = floorM.map.clone(); floorM.normalMap = floorM.normalMap.clone(); floorM.roughnessMap = floorM.roughnessMap.clone();
    for (const m of [floorM.map, floorM.normalMap, floorM.roughnessMap]) { m.repeat.set(4, 2.6); m.needsUpdate = true; }
    // The caustics helper projects on XZ; the pond floor lies in XY.
    floorM.onBeforeCompile = (sh) => { addCaustics(sh); sh.fragmentShader = sh.fragmentShader.replace('vCW.xz*.55+vCW.y*.25', 'vCW.xy*.5').replace('float up=clamp(wn.y*.75+.45,0.,1.)', 'float up=1.').replace('*uCK*2.2', '*uCK*1.7'); }; floorM.customProgramCacheKey = () => 'pondfloor';
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 13), floorM); this.floor.receiveShadow = true; this.floor.position.z = -1.6; scene.add(this.floor);

    this.fish = await Promise.all(KOI.map(async (n, i) => {
      const size = rand(1.7, 2.5) * (i > 5 ? 0.75 : 1);
      const m = await photoMesh(n, { shadow: true, relief: 0.35, roughness: 0.38 });
      m.scale.setScalar(size); scene.add(m);
      return { m, size, pos: V(rand(-5, 5), rand(-3, 3), rand(-0.9, -0.1)), dir: rand(TAU), v: 0.5, goal: V(), next: 0, ph: rand(TAU), turn: 0, dart: 0, on: true, depth: rand(-1.0, -0.15) };
    }));

    // Lily pads float on top and cast shadows to the bottom.
    this.top = new THREE.Scene(); this.top.environment = scene.environment; this.top.environmentIntensity = 0.9;
    const l = new THREE.DirectionalLight(0xfff2d8, 2.8); l.position.set(-4, 5, 9); this.top.add(l);
    const plan = [['lilypad2', -0.86, 0.72, 1.9], ['lilypad', -0.62, 0.95, 1.5], ['lilypad', -1.0, 0.3, 1.35], ['lilypad2', 0.9, -0.78, 2.1], ['lilypad', 0.66, -0.98, 1.6], ['lilypad', 1.02, -0.36, 1.3], ['lilypad2', 0.97, 0.92, 1.2], ['lily', -0.78, 0.55, 0.85], ['lily', 0.8, -0.62, 0.95], ['lilypad', -0.97, -0.95, 1.1]];
    this.pads = await Promise.all(plan.map(async ([n, x, y, s]) => {
      const m = await photoMesh(n, { flat: true, relief: 0.5, roughness: n === 'lily' ? 0.6 : 0.42, depth: n === 'lily' ? 0.7 : 0.08, color: n === 'lily' ? 0xffffff : n === 'lilypad' ? 0x8fc06a : 0xb9d48c });
      m.scale.setScalar(s); m.rotation.z = n === 'lily' ? rand(-0.3, 0.3) : rand(TAU); this.top.add(m);
      const sh = m.clone(); sh.material = new THREE.MeshBasicMaterial({ color: 0x0c1c14, alphaMap: null, map: m.material.map, alphaTest: 0.3, transparent: true, opacity: 0.55 });
      sh.material.color.setRGB(0.008, 0.02, 0.012); sh.scale.multiplyScalar(1.05); sh.renderOrder = -1; scene.add(sh);
      return { m, sh, x, y, ph: rand(TAU), dx: 0, dy: 0, vx: 0, vy: 0, r: m.rotation.z };
    }));

    // Water surface simulation (height, velocity) on the GPU.
    const N = 256, o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    this.a = new THREE.WebGLRenderTarget(N * 2, N, o); this.b = new THREE.WebGLRenderTarget(N * 2, N, o);
    this.simU = { p: { value: null }, d: { value: new THREE.Vector4(0, 0, 0, 0) }, e: { value: new THREE.Vector4(0, 0, 0, 0) }, asp: { value: 1.78 }, px: { value: new THREE.Vector2(1 / (N * 2), 1 / N) } };
    this.simQ = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: this.simU, vertexShader: VS, depthTest: false, depthWrite: false, fragmentShader: `uniform sampler2D p; uniform vec4 d,e; uniform vec2 px; uniform float asp; varying vec2 u;
      float drop(vec4 q){ vec2 k=(u-q.xy)*vec2(asp,1.); return q.w*exp(-dot(k,k)/(q.z*q.z)); }
      void main(){ vec4 c=texture2D(p,u); float n=(texture2D(p,u+vec2(px.x,0.)).x+texture2D(p,u-vec2(px.x,0.)).x+texture2D(p,u+vec2(0.,px.y)).x+texture2D(p,u-vec2(0.,px.y)).x)*.25;
      c.y+=(n-c.x)*1.65; c.y*=.986; c.x+=c.y; c.x*=.9985; c.x+=drop(d)+drop(e); gl_FragColor=vec4(clamp(c.xy,-2.,2.),0.,1.); }` }));
    this.rt = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType, samples: 4 });
    const sky = await texture('/assets/backdrops/pond.webp');
    this.waU = { s: { value: this.rt.texture }, w: { value: null }, sky: { value: sky }, t: { value: 0 }, asp: { value: 1.78 }, px: this.simU.px };
    this.waterQ = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: this.waU, vertexShader: VS, depthTest: false, depthWrite: false, toneMapped: true, fragmentShader: `uniform sampler2D s,w,sky; uniform float t,asp; uniform vec2 px; varying vec2 u;
      float wave(vec2 p){ float h=0.; vec2 d=vec2(1.,.3); float f=3.1,a=.5; for(int i=0;i<5;i++){ h+=a*sin(dot(p,d)*f+t*(.55+.21*float(i))+float(i)*2.1); d=mat2(.62,-.78,.78,.62)*d; f*=1.63; a*=.55; } return h; }
      void main(){ vec2 p=u*vec2(asp,1.); float e=.004;
        vec2 g=vec2(wave(p+vec2(e,0.))-wave(p-vec2(e,0.)),wave(p+vec2(0.,e))-wave(p-vec2(0.,e)))/(2.*e)*.012;
        vec2 r=vec2(texture2D(w,u+vec2(px.x,0.)).x-texture2D(w,u-vec2(px.x,0.)).x,texture2D(w,u+vec2(0.,px.y)).x-texture2D(w,u-vec2(0.,px.y)).x);
        vec2 n=g+r*1.5; vec2 o=clamp(n,-.35,.35)*vec2(1./asp,1.);
        vec3 c=vec3(texture2D(s,u-o*.115).r,texture2D(s,u-o*.12).g,texture2D(s,u-o*.125).b);
        c=mix(c,vec3(.014,.06,.05),.32); c*=vec3(.86,1.,.93);
        vec3 N=normalize(vec3(-n*1.7,1.)); float fr=.035+.55*pow(1.-N.z,1.5)+.05*(u.y);
        vec3 re=texture2D(sky,vec2(.5+(u.x-.5)*.6+N.x*.9,.72+(u.y-.5)*.25+N.y*.6)).rgb; c=mix(c,re*re*1.5,clamp(fr,0.,.65));
        float sp=pow(max(0.,dot(N,normalize(vec3(-.30,.38,.88)))),420.); c+=vec3(1.,.96,.86)*sp*1.6; c+=max(0.,r.x*1.2-r.y*1.2)*.35;
        c*=1.-.35*pow(length((u-.5)*1.25),2.4); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
    this.drops = []; this.rain = 1; this.acc = 0;
  }

  setLevel(l) { super.setLevel(l); const n = Math.round(clamp(l.count * 10, 2, 10)); this.fish.forEach((f, i) => { f.on = i < n; }); }

  layout() {
    const H = this.aspect < 1 ? 8.4 : 6.2, c = this.camera; this.H = H / 2; this.W = this.H * this.aspect;
    c.left = -this.W; c.right = this.W; c.top = this.H; c.bottom = -this.H; c.updateProjectionMatrix();
    this.floor.scale.setScalar(Math.max(this.W / 9, this.H / 5.5, 0.8));
    const s = new THREE.Vector2(); this.stage.renderer.getDrawingBufferSize(s); this.rt.setSize(s.x, s.y);
    this.simU.asp.value = this.waU.asp.value = this.aspect;
    for (const f of this.fish) this.retarget(f);
  }

  retarget(f) { f.goal.set(rand(-this.W, this.W) * 1.05, rand(-this.H, this.H) * 1.0, 0); f.next = rand(2, 7); }
  drop(x, y, r, a) { if (this.drops.length < 40) this.drops.push(new THREE.Vector4((x / this.W + 1) / 2, (y / this.H + 1) / 2, r, a)); }

  update(dt, t) {
    const L = this.lv; this.waU.t.value = t;
    addCaustics.set(t);
    this.rain -= dt; if (this.rain < 0) { this.rain = rand(1.2, 5) / L.speed; this.drop(rand(-this.W, this.W), rand(-this.H, this.H), 0.012, 0.5); }
    for (const f of this.fish) {
      const m = Math.max(Math.abs(f.pos.x) - this.W, Math.abs(f.pos.y) - this.H), out = m > f.size * 0.7;
      f.m.visible = f.on || !out; if (!f.on) { if (out) continue; f.goal.set(Math.sign(f.pos.x || 1) * (this.W + 5), f.pos.y * 1.5, 0); f.next = 1; }
      f.next -= dt * L.speed; const dx = f.goal.x - f.pos.x, dy = f.goal.y - f.pos.y;
      if (f.on && (f.next < 0 || dx * dx + dy * dy < 0.6)) { this.retarget(f); if (rand() < L.bold * 0.5) f.dart = rand(0.3, 0.7); }
      f.dart = Math.max(0, f.dart - dt);
      const da = angleTo(f.dir, Math.atan2(dy, dx)), rate = f.dart ? 5 : 1.1 + L.speed * 0.6;
      f.dir += clamp(da, -rate * dt, rate * dt) * (0.4 + 0.6 * Math.min(1, Math.abs(da))); f.turn = damp(f.turn, clamp(da, -1, 1), 4, dt);
      f.v = damp(f.v, L.speed * (f.dart ? 4 : 0.8) * (0.7 + 0.3 * Math.sin(t * 0.5 + f.ph * 0.02)), f.dart ? 8 : 1.4, dt);
      f.pos.x += Math.cos(f.dir) * f.v * dt; f.pos.y += Math.sin(f.dir) * f.v * dt;
      for (const g of this.fish) if (g !== f && g.m.visible) { const d = f.pos.distanceToSquared(g.pos); if (d < 2.2 && d > 1e-3) { f.pos.x += (f.pos.x - g.pos.x) * dt * 0.3 * (2.2 - d); f.pos.y += (f.pos.y - g.pos.y) * dt * 0.3 * (2.2 - d); } }
      f.ph += dt * (2.6 + f.v * 4.6) / Math.sqrt(f.size);
      f.m.u.uPhase.value = f.ph; f.m.u.uAmp.value = 0.055 + Math.min(0.12, f.v * 0.035); f.m.u.uTurn.value = -f.turn * 0.42;
      f.m.position.set(f.pos.x, f.pos.y, f.depth + (this.fish.indexOf(f)) * 0.012); f.m.rotation.z = f.dir;
      if (f.v > 2.2 && Math.random() < dt * 9) this.drop(f.pos.x - Math.cos(f.dir) * f.size * 0.4, f.pos.y - Math.sin(f.dir) * f.size * 0.4, 0.03, -0.16);
    }
    for (const p of this.pads) {
      p.vx += (-p.dx * 1.5 - p.vx * 1.2) * dt; p.vy += (-p.dy * 1.5 - p.vy * 1.2) * dt; p.dx += p.vx * dt; p.dy += p.vy * dt;
      const x = p.x * this.W + p.dx + Math.sin(t * 0.3 + p.ph) * 0.05, y = p.y * this.H + p.dy + Math.cos(t * 0.27 + p.ph) * 0.05, r = p.r + Math.sin(t * 0.21 + p.ph) * 0.06;
      p.m.position.set(x, y, p.m.meta.kind === 'prop' && p.m.aspect < 0.9 ? 0.4 : 0.2); p.m.rotation.set(Math.sin(t * 0.8 + p.ph) * 0.03, Math.cos(t * 0.7 + p.ph) * 0.03, r);
      p.sh.position.set(x + 0.5, y - 0.6, -1.55); p.sh.rotation.z = r;
    }
  }

  sim(r) {
    const z = this._z || (this._z = new THREE.Vector4()); this.simU.d.value = this.drops.shift() || z; this.simU.e.value = this.drops.shift() || z;
    this.simU.p.value = this.a.texture; r.setRenderTarget(this.b); this.simQ.render(r); r.setRenderTarget(null);
    [this.a, this.b] = [this.b, this.a]; this.waU.w.value = this.a.texture;
  }

  render(r, dt) {
    this.acc = Math.min(this.acc + dt, 0.05); while (this.acc >= 1 / 90) { this.acc -= 1 / 90; this.sim(r); }
    const tm = r.toneMapping; r.toneMapping = THREE.NoToneMapping;
    r.setRenderTarget(this.rt); r.render(this.scene, this.camera); r.setRenderTarget(null); r.toneMapping = tm;
    this.waterQ.render(r); r.autoClear = false; r.clearDepth(); r.render(this.top, this.camera); r.autoClear = true;
  }

  poke(nx, ny, down) {
    const x = nx * this.W, y = ny * this.H;
    this.drop(x, y, down ? 0.05 : 0.022, down ? -0.85 : -0.22);
    if (down) this.audio.sfx('plop', { pan: nx });
    for (const p of this.pads) { const dx = p.x * this.W + p.dx - x, dy = p.y * this.H + p.dy - y, d = Math.hypot(dx, dy); if (d < 1.3) { const k = (down ? 2.2 : 0.4) * (1.3 - d) / (d + 0.1); p.vx += dx * k; p.vy += dy * k; } }
    for (const f of this.fish) { const dx = f.pos.x - x, dy = f.pos.y - y, d = Math.hypot(dx, dy); if (d < (down ? 1.9 : 0.8)) { f.goal.set(f.pos.x + dx / d * 6, f.pos.y + dy / d * 6, 0); f.next = 1.2; f.dart = rand(0.4, 0.8); } }
  }

  dispose() { disposeTop(this.top); this.a.dispose(); this.b.dispose(); this.rt.dispose(); this.simQ.material.dispose(); this.waterQ.material.dispose(); this.simQ.dispose(); this.waterQ.dispose(); }
}
const disposeTop = (s) => s.traverse((o) => o.material?.dispose());

/** Renderer, frame loop, adaptive resolution and paw (pointer) input. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { disposeTree, setAnisotropy } from './assets.js';
import { clamp } from './util.js';
import { level } from './levels.js';

const QUALITY = { low: { px: 1.1e6, shadow: 1024 }, high: { px: 3.7e6, shadow: 2048 }, ultra: { px: 8.4e6, shadow: 4096 } };

export class Stage {
  constructor(canvas, audio) {
    this.canvas = canvas; this.audio = audio;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    const r = this.renderer;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    setAnisotropy(Math.min(8, r.capabilities.getMaxAnisotropy()));
    this.scale = 1; this.quality = 'auto'; this.levelN = 3; this.time = 0; this.running = false;
    this.manual = false; this.onPaw = null;
    this._slow = 0; this._fast = 0; this._last = 0;
    this._frame = this._frame.bind(this);
    addEventListener('resize', () => this.resize());
    canvas.addEventListener('pointerdown', (e) => this._pointer(e, true));
    canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' ? e.buttons : true) this._pointer(e, false); });
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
    canvas.addEventListener('webglcontextrestored', () => this.resize());
  }

  get q() {
    if (this.quality !== 'auto') return QUALITY[this.quality];
    return matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 700 ? { px: 1.8e6, shadow: 1024 } : QUALITY.high;
  }

  async load(SceneClass) {
    const token = (this._token = {});
    const s = new SceneClass(this);
    await s.init();
    if (this._token !== token) { s.destroy(); return false; }
    this.unload(true); this._token = token;
    this.current = s; s.setLevel(level(this.levelN));
    this.composer = null;
    if (s.bloom) {
      const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
      const c = (this.composer = new EffectComposer(this.renderer, rt));
      c.addPass(new RenderPass(s.scene, s.camera));
      this.bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), s.bloom.strength, s.bloom.radius, s.bloom.threshold);
      c.addPass(this.bloomPass); c.addPass(new OutputPass());
    }
    this.renderer.toneMappingExposure = s.exposure || 1;
    this.scale = 1; this.resize();
    if (!this.running) { this.running = true; this._last = performance.now(); if (!this.manual) requestAnimationFrame(this._frame); }
    return true;
  }

  unload(keepRunning) {
    this._token = null;
    this.composer?.dispose(); this.bloomPass?.dispose(); this.composer = this.bloomPass = null;
    this.current?.destroy(); this.current = null;
    if (!keepRunning) this.running = false;
  }

  setLevel(n) { this.levelN = n; this.current?.setLevel(level(n)); }

  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, Math.sqrt(this.q.px / (w * h))) * this.scale;
    this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false);
    this.composer?.setPixelRatio(dpr); this.composer?.setSize(w, h);
    this.w = w; this.h = h;
    this.current?.resize(w / h);
  }

  _frame(now) {
    if (!this.running) return;
    requestAnimationFrame(this._frame);
    const raw = (now - this._last) / 1000; this._last = now;
    if (raw > 0.5) return; // tab was hidden
    this.step(Math.min(raw, 0.05));
    if (this.quality === 'auto') this._adapt(raw);
  }

  _adapt(dt) {
    this._slow = dt > 1 / 38 ? this._slow + dt : Math.max(0, this._slow - dt * 0.5);
    this._fast = dt < 1 / 52 ? this._fast + dt : 0;
    if (this._slow > 1.2 && this.scale > 0.45) { this.scale *= 0.85; this._slow = this._fast = 0; this.resize(); }
    else if (this._fast > 12 && this.scale < 1) { this.scale = Math.min(1, this.scale * 1.1); this._fast = 0; this.resize(); }
  }

  step(dt) {
    const s = this.current; if (!s) return;
    this.time += dt; s.time += dt;
    s.update(dt, s.time);
    if (s.render) s.render(this.renderer, dt);
    else if (this.composer) this.composer.render(dt);
    else this.renderer.render(s.scene, s.camera);
  }

  _pointer(e, down) {
    const r = this.canvas.getBoundingClientRect();
    this.paw((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, down);
  }

  /** x,y in 0..1 from the top left. Used by real paws and by the demo's virtual ones. */
  paw(x, y, down = true) {
    const s = this.current; if (!s) return;
    if (down) { this.onPaw?.(x, y); s.paws++; }
    else if (performance.now() - (this._mv || 0) < 40) return;
    this._mv = performance.now();
    s.poke(clamp(x, 0, 1) * 2 - 1, 1 - clamp(y, 0, 1) * 2, down);
  }
}

/** Base class: owns a THREE scene + camera and common helpers. */
export class Scene {
  constructor(stage) {
    this.stage = stage; this.audio = stage.audio;
    this.scene = new THREE.Scene(); this.time = 0; this.paws = 0; this.lv = level(stage.levelN);
    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    this._ray = new THREE.Raycaster(); this._v2 = new THREE.Vector2();
  }
  async init() {}
  update() {}
  poke() {}
  setLevel(l) { this.lv = l; }
  resize(aspect) { this.aspect = aspect; if (this.camera.isPerspectiveCamera) { this.camera.aspect = aspect; this.camera.updateProjectionMatrix(); } this.layout?.(aspect); }
  destroy() { disposeTree(this.scene); this.scene.environment?.dispose?.(); this.dispose?.(); }

  /** Visible width/height at a given distance in front of the camera. */
  view(dist) { const h = 2 * dist * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); return { w: h * this.aspect, h }; }
  ray(nx, ny) { this._ray.setFromCamera(this._v2.set(nx, ny), this.camera); return this._ray; }
  onPlane(nx, ny, plane, out = new THREE.Vector3()) { return this.ray(nx, ny).ray.intersectPlane(plane, out); }
  ndc(v) { return this._p = (this._p || new THREE.Vector3()).copy(v).project(this.camera); }
  pan(v) { return clamp(this.ndc(v).x, -1, 1); }

  /** Soft studio-like image based light: sky colour above, bounce below. */
  ambient(sky, ground, intensity = 1) {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), new THREE.ShaderMaterial({
      side: THREE.BackSide, uniforms: { a: { value: new THREE.Color(sky) }, b: { value: new THREE.Color(ground) } },
      vertexShader: 'varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'uniform vec3 a,b; varying vec3 d; void main(){ float k=smoothstep(-.35,.5,d.y); float win=smoothstep(.75,.95,dot(normalize(d),normalize(vec3(-.4,.7,.6))))*3.; gl_FragColor=vec4(mix(b,a,k)*(1.+win),1.); }',
    })));
    const p = new THREE.PMREMGenerator(this.stage.renderer);
    const tm = this.stage.renderer.toneMapping; this.stage.renderer.toneMapping = THREE.NoToneMapping;
    this.scene.environment = p.fromScene(s, 0.02).texture; this.stage.renderer.toneMapping = tm;
    this.scene.environmentIntensity = intensity; p.dispose(); disposeTree(s);
  }

  sun(color, intensity, pos, area = 6) {
    const l = new THREE.DirectionalLight(color, intensity);
    l.position.set(...pos); l.castShadow = true;
    const c = l.shadow.camera; c.left = c.bottom = -area; c.right = c.top = area; c.near = 0.5; c.far = 40;
    l.shadow.mapSize.setScalar(this.stage.q.shadow); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.02; l.shadow.radius = 4;
    this.scene.add(l, l.target); return l;
  }
}

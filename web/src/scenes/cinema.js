import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { Scene } from '../stage.js';
import { rand, shuffle } from '../util.js';

const CLIPS = [['squirrel', 'rustle'], ['hummingbird', 'flutter'], ['jellyfish', 'bubbles'], ['turtle', 'bubbles'], ['butterflies', 'flutter'], ['fishschool', 'bubbles']];

/** Real film sequences with cross-fades; paws make the picture ripple. */
export class Cinema extends Scene {
  async init() {
    this.exposure = 1; this.list = shuffle(CLIPS); this.i = -1; this.layers = [];
    this.u = { a: { value: null }, b: { value: null }, mixv: { value: 0 }, asp: { value: 1.78 }, t: { value: 0 }, r: { value: Array.from({ length: 5 }, () => new THREE.Vector4(0, 0, -9, 0)) } };
    this.quad = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: this.u, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `uniform sampler2D a,b; uniform float mixv,asp,t; uniform vec4 r[5]; varying vec2 u;
      vec3 lin(vec3 c){ return pow(c,vec3(2.2)); }
      void main(){ vec2 p=u; float hl=0.; for(int i=0;i<5;i++){ float g=t-r[i].z; if(g<1.8){ vec2 d=(u-r[i].xy)*vec2(asp,1.); float l=length(d),w=l-g*.55; float k=sin(w*48.)*exp(-w*w*160.)*exp(-g*2.1); p+=normalize(d+1e-4)*k*.02/vec2(asp,1.); hl+=k*.16; } }
        vec2 q=p-.5; float A=1.7778; if(asp>A) q.y*=A/asp; else q.x*=asp/A; q=q*.985+.5; vec3 c=mix(texture2D(a,q).rgb,texture2D(b,q).rgb,mixv); c+=hl; vec2 v=u-.5; c*=1.-.32*dot(v,v)*1.6; gl_FragColor=vec4(c,1.); }` }));
    this.fade = 1; this.k = 0; await this.next(true);
  }

  async open([name]) {
    const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.crossOrigin = 'anonymous'; v.poster = `/assets/film/${name}.jpg`;
    v.src = `/assets/film/${name}.${v.canPlayType('video/mp4; codecs="avc1.42E01E"') ? 'mp4' : 'webm'}`; v.playbackRate = this.rate || 1;
    const ok = await new Promise((r) => { const to = setTimeout(() => r(false), 9000); v.oncanplay = () => { clearTimeout(to); r(true); }; v.onerror = () => { clearTimeout(to); r(false); }; v.load(); });
    const poster = ok ? null : await new THREE.TextureLoader().loadAsync(`/assets/film/${name}.jpg`).catch(() => null);
    const tex = ok ? new THREE.VideoTexture(v) : poster; if (tex) { tex.colorSpace = THREE.NoColorSpace; tex.minFilter = tex.magFilter = THREE.LinearFilter; } if (ok) await v.play().catch(() => {}); return { v, tex };
  }

  async next(first) {
    if (this.busy) return; this.busy = true; this.i = (this.i + 1) % this.list.length; const l = await this.open(this.list[this.i]);
    if (this.dead) { this.close(l); return; }
    this.layers.push(l); if (first) { this.u.a.value = this.u.b.value = l.tex; } else { this.u.b.value = l.tex; this.fade = 0; } this.left = 17 / Math.sqrt(this.rate || 1); this.busy = false;
  }
  close(l) { l.v.pause(); l.v.removeAttribute('src'); l.v.load(); l.tex?.dispose(); }

  setLevel(l) { super.setLevel(l); this.rate = [0.6, 0.8, 1, 1.25, 1.5][l.id - 1]; for (const x of this.layers) x.v.playbackRate = this.rate; }
  layout() { this.u.asp.value = this.aspect; }
  update(dt, t) {
    this.u.t.value = t; this.left -= dt; if (this.left < 0) { this.left = 6; this.next(); }
    if (this.fade < 1) { this.fade = Math.min(1, this.fade + dt / 1.4); this.u.mixv.value = this.fade * this.fade * (3 - 2 * this.fade); if (this.fade === 1) { this.u.a.value = this.u.b.value; this.u.mixv.value = 0; while (this.layers.length > 1) this.close(this.layers.shift()); } }
    if (this.layers.at(-1)?.v.paused && !document.hidden) this.layers.at(-1).v.play().catch(() => {});
  }
  render(r) { const tm = r.toneMapping; r.toneMapping = THREE.NoToneMapping; this.quad.render(r); r.toneMapping = tm; }
  poke(nx, ny, down) { if (!down) return; const q = this.u.r.value[(this.k = (this.k + 1) % 5)]; q.set((nx + 1) / 2, (ny + 1) / 2, this.time, 0); this.audio.sfx(this.list[this.i][1], { pan: nx }); }
  dispose() { this.dead = true; this.layers.forEach((l) => this.close(l)); this.quad.material.dispose(); this.quad.dispose(); }
}

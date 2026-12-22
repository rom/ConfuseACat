/** A photoreal bird: perched body mesh + real feathered wings while airborne. */
import * as THREE from 'three';
import { photoMesh, COVERAGE } from './photomesh.js';
import { texture } from './assets.js';
import { rand, pick, lerp, damp, clamp, smooth, TAU } from './util.js';

// Landmarks measured in the source photographs (x right, y down, 0..1).
const K = {
  bluetit: { wing: 'bluetit', call: 'bluetit', size: 1.2, neck: [0.74, 0.37], head: [0.87, 0.2], tail: [0.42, 0.4], leg: 0.66, foot: [0.65, 0.965], sh: [0.62, 0.34] },
  bluetit2: { wing: 'bluetit', call: 'sparrow', size: 1.2, neck: [0.79, 0.34], head: [0.88, 0.16], tail: [0.42, 0.57], leg: 0.7, foot: [0.66, 0.97], sh: [0.7, 0.36] },
  cardinal: { wing: 'cardinal', call: 'cardinal', size: 1.45, neck: [0.76, 0.46], head: [0.87, 0.28], tail: [0.34, 0.69], leg: 0.84, foot: [0.68, 0.965], sh: [0.6, 0.48] },
  goldfinch: { wing: 'goldfinch', call: 'blackbird', size: 1.15, neck: [0.75, 0.32], head: [0.87, 0.15], tail: [0.3, 0.72], leg: 0.74, foot: [0.66, 0.96], sh: [0.64, 0.38] },
  robin: { wing: 'robin', call: 'robin', size: 1.15, neck: [0.68, 0.27], head: [0.78, 0.13], tail: [0.28, 0.74], leg: 0.79, foot: [0.47, 0.97], sh: [0.55, 0.34] },
  bluejay: { wing: 'bluejay', call: 'bluejay', size: 1.75, neck: [0.8, 0.31], head: [0.9, 0.15], tail: [0.4, 0.55], leg: 0.66, foot: [0.58, 0.97], sh: [0.7, 0.38] },
};
export const SPECIES = Object.keys(K);

let wingGeo;
async function makeWing(name, side) {
  const map = await texture(`/assets/creatures/wing_${name}.webp`);
  wingGeo ??= (() => { const g = new THREE.PlaneGeometry(1, 0.625, 18, 6); g.translate(0.5, 0.155 - 0.3125, 0); g.userData.shared = true; return g; })();
  const u = { uF: { value: 0 }, uLag: { value: 0 }, uFold: { value: 0 }, uSide: { value: side } };
  const mat = new THREE.MeshStandardMaterial({ map, roughness: 0.75, side: THREE.DoubleSide, alphaTest: 0.4, ...COVERAGE });
  const inject = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uF,uLag,uFold,uSide;')
      .replace('#include <beginnormal_vertex>', 'float wt=position.x; float wa=uF+uLag*wt*wt; vec3 objectNormal=vec3(0.,cos(wa),-uSide*sin(wa));')
      .replace('#include <begin_vertex>', `float wt2=position.x; float wa2=uF+uLag*wt2*wt2; float sp=wt2*(1.-.42*uFold);
        vec3 transformed=vec3(position.y*(1.-.3*uFold)-uFold*wt2*wt2*.42 , sp*sin(wa2) - position.y*position.y*.25, uSide*sp*cos(wa2));`);
  };
  mat.onBeforeCompile = inject; mat.customProgramCacheKey = () => 'wing';
  const m = new THREE.Mesh(wingGeo, mat); m.frustumCulled = false; m.castShadow = true;
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ map, alphaTest: 0.4, side: THREE.DoubleSide });
  m.customDepthMaterial.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', ''); inject(sh); };
  m.customDepthMaterial.customProgramCacheKey = () => 'wingd';
  m.u = u; return m;
}

const V = () => new THREE.Vector3();

export class Bird {
  static async create(name) {
    const b = new Bird(), k = K[name]; b.k = k; b.name = name;
    const body = (b.body = await photoMesh(name, { shadow: true, relief: 0.7, roughness: 0.78 }));
    const A = body.aspect, P = ([x, y]) => [x - 0.5, (0.5 - y) * A];
    const u = body.u, n = P(k.neck), h = P(k.head), t = P(k.tail), f = P(k.foot), s = P(k.sh);
    u.uNeck.value.set(...n); u.uNeckDir.value.set(h[0] - n[0], h[1] - n[1]).normalize();
    u.uTailP.value.set(...t); u.uLegY.value = (0.5 - k.leg) * A; u.uFootX.value = f[0];
    b.root = new THREE.Group(); b.tilt = new THREE.Group(); b.root.add(b.tilt); b.tilt.add(body);
    body.position.set(-f[0], -f[1], 0);
    b.wings = [await makeWing(k.wing, 1), await makeWing(k.wing, -1)];
    b.wingRoot = new THREE.Group(); b.wingRoot.position.set(s[0] - f[0] + 0.07, s[1] - f[1], 0);
    b.wings.forEach((w, i) => { w.position.z = (i ? -1 : 1) * 0.07; b.wingRoot.add(w); });
    b.wingRoot.visible = false; b.tilt.add(b.wingRoot);
    b.root.scale.setScalar(k.size * rand(0.94, 1.06));
    b.centre = V().set(0, -f[1], 0);
    b.state = 'away'; b.root.visible = false;
    Object.assign(b, { yaw: 0, yawT: 0, face: 1, head: V(), headT: V(), t: 0, next: 0, headNext: 0, flapPh: rand(TAU), wingOpen: 0, tail: 0, tailV: 0, perch: null, peck: 0, fluff: 0 });
    return b;
  }

  /** Start flying from a point to a perch (or to an exit point when perch is null). */
  fly(from, to, perch, speed) {
    this.state = 'fly'; this.root.visible = true; this.perch = perch;
    const d = from.distanceTo(to), up = perch ? 0.45 + d * 0.06 : 0.3;
    const mid1 = V().lerpVectors(from, to, 0.35).add(V().set(rand(-0.3, 0.3), up + rand(0, 0.5), rand(-0.2, 0.8)));
    const mid2 = V().lerpVectors(from, to, 0.8).add(V().set(0, perch ? 0.55 : 0.2, 0));
    this.curve = new THREE.CubicBezierCurve3(from.clone(), mid1, mid2, to.clone());
    this.t = 0; this.dur = clamp(d / (4.2 * speed), 0.35, 3.2); this.face = to.x >= from.x ? 1 : -1;
  }

  settle(p) { this.state = 'idle'; this.root.visible = true; this.root.position.copy(p.pos); this.perch = p; this.next = rand(0.5, 3); }

  get pos() { return V().copy(this.centre).applyMatrix4(this.root.matrixWorld); }

  update(dt, time, speed, onAct) {
    if (this.state === 'away') return;
    const u = this.body.u, r = this.root, tl = this.tilt;
    this.next -= dt * speed; this.headNext -= dt * (0.55 + speed * 0.5);
    u.uBreath.value = Math.sin(time * 5 + this.flapPh);

    if (this.state === 'fly') {
      this.t += dt / this.dur;
      const t = Math.min(1, this.t), e = this.perch ? 1 - Math.pow(1 - t, 1.55) : Math.pow(t, 1.25);
      const p = this.curve.getPoint(e), q = this.curve.getPoint(Math.min(1, e + 0.02));
      r.position.copy(p);
      const v = q.sub(p), flare = this.perch ? smooth(0.7, 0.97, t) : 0, climb = Math.atan2(v.y, Math.hypot(v.x, v.z) + 1e-4);
      this.yawT = Math.atan2(-v.z, Math.abs(v.x) + 0.02) * 0.7 * this.face;
      if (v.lengthSq() < 1e-7) this.yawT = 0;
      tl.rotation.z = damp(tl.rotation.z, clamp(climb * 0.6, -0.5, 0.7) - 0.18 + flare * 0.75, 14, dt);
      this.wingOpen = damp(this.wingOpen, 1, 22, dt);
      this.flapPh += dt * TAU * lerp(9, 13, flare) * (0.8 + 0.2 * speed);
      u.uTuck.value = damp(u.uTuck.value, flare > 0.35 ? 0 : 1, 14, dt);
      u.uTail.value = damp(u.uTail.value, -0.25 * flare, 10, dt);
      this.headT.set(0, -tl.rotation.z * 0.5, 0);
      if (this.t >= 1) {
        if (!this.perch) { this.state = 'away'; r.visible = false; return; }
        this.state = 'idle'; this.next = rand(0.6, 2.5); this.tailV = 6; onAct('land', this);
      }
    } else {
      this.wingOpen = damp(this.wingOpen, 0, 16, dt); this.flapPh += dt * 60 * this.wingOpen;
      u.uTuck.value = damp(u.uTuck.value, 0, 20, dt);
      if (this.state === 'hop') {
        this.t += dt / 0.2; const t = Math.min(1, this.t);
        r.position.lerpVectors(this.a, this.b, t); r.position.y += Math.sin(t * Math.PI) * 0.2;
        tl.rotation.z = Math.sin(t * Math.PI) * 0.14;
        if (t >= 1) { this.state = 'idle'; this.next = rand(0.25, 2.2); this.tailV = 3; }
      } else if (this.state === 'peck') {
        this.t += dt * (1.6 + speed * 0.9); const c = this.t % 1, k = Math.pow(Math.sin(c * Math.PI), 3);
        tl.rotation.z = -k * 0.62; this.headT.set(0, -k * 0.55, 0); this.head.y = this.headT.y;
        if (!this._p && k > 0.95) { this._p = true; onAct('peck', this); } if (k < 0.3) this._p = false;
        if (this.t > this.peck) { this.state = 'idle'; this.next = rand(0.5, 2); this.headT.set(0, 0, 0); }
      } else {
        tl.rotation.z = damp(tl.rotation.z, Math.sin(time * 1.3 + this.flapPh) * 0.015, 9, dt);
        if (this.headNext <= 0) { // saccadic, bird-like head movement
          this.headNext = rand(0.25, 1.9);
          this.headT.set(rand(-0.95, 0.95) * (Math.random() < 0.7 ? 1 : 0.2), rand(-0.3, 0.32), rand(-0.3, 0.3) * (Math.random() < 0.3 ? 1 : 0.2));
        }
        if (this.next <= 0) this.act(speed, onAct);
      }
    }
    // Spring driven tail flicks.
    this.tailV += (-this.tail * 260 - this.tailV * 16) * dt; this.tail += this.tailV * dt;
    if (this.state !== 'fly') u.uTail.value = this.tail;
    this.fluff = damp(this.fluff, 0, 0.9, dt); u.uFluff.value = this.fluff;
    this.head.x = damp(this.head.x, this.headT.x, 26, dt); this.head.y = damp(this.head.y, this.headT.y, 26, dt); this.head.z = damp(this.head.z, this.headT.z, 22, dt);
    u.uHead.value.copy(this.head);
    const goal = (this.face > 0 ? 0 : Math.PI) + this.yawT; // 0 looks right, PI looks left
    this.yaw = damp(this.yaw, goal, 13, dt); r.rotation.y = this.yaw;
    // Wings
    const open = this.wingOpen; this.wingRoot.visible = open > 0.04;
    if (this.wingRoot.visible) {
      const s = Math.sin(this.flapPh), c = Math.cos(this.flapPh);
      this.wingRoot.scale.set(lerp(0.4, 0.92, open), 1, lerp(0.15, 0.98, open));
      for (const w of this.wings) { w.u.uF.value = 0.2 + s * 0.95 * open; w.u.uLag.value = -c * 0.75; w.u.uFold.value = Math.max(0, c) * 0.75 + (1 - open) * 0.5; }
    }
  }

  act(speed, onAct) {
    const r = Math.random();
    if (r < 0.3) { this.state = 'peck'; this.t = 0; this.peck = pick([1, 2, 2, 3]); }
    else if (r < 0.62) { if (!onAct('hop', this)) this.next = 0.6; }
    else if (r < 0.76) { this.face *= -1; this.yawT = rand(-0.4, 0.25) * this.face; this.next = rand(0.6, 2.4); this.tailV = 4; }
    else if (r < 0.88) { onAct('call', this); this.headT.set(0, 0.35, 0); this.headNext = 1; this.next = rand(1.4, 3); this.tailV = 5; }
    else { this.fluff = 1; this.tailV = -5; this.next = rand(1, 2.6); this.yawT = rand(-0.45, 0.25) * this.face; }
  }

  hop(to) { this.state = 'hop'; this.t = 0; this.a = this.root.position.clone(); this.b = to.pos.clone(); if (Math.abs(to.pos.x - this.a.x) > 0.05) this.face = to.pos.x > this.a.x ? 1 : -1; this.perch = to; this.yawT = rand(-0.35, 0.2) * this.face; }
}

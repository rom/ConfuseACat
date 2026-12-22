import * as THREE from 'three';
import { Scene } from '../stage.js';
import { surface, parts, grassParts } from '../assets.js';
import { motes, Particles } from '../sprites.js';
import { makeMouse } from '../mouse.js';
import { rand, pick, clamp, damp, angleTo, TAU } from '../util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export class Mice extends Scene {
  async init() {
    const { scene } = this; this.exposure = 1.1; this.camera.fov = 30;
    const [ground, trunk, stump, rocks, apple, ferns, tufts, twigs] = await Promise.all([surface('forest_ground_06', 11, { roughness: 1, color: 0xa9ad8c }), parts('dead_tree_trunk'), parts('tree_stump_01'), parts('rock_moss_set_01'), parts('food_apple_01'), parts('fern_02'), grassParts('grass_medium_01', 0xb4d070, 1.5), parts('dry_branches_medium_01')]);
    scene.background = new THREE.Color(0x18200f); scene.fog = new THREE.Fog(0x18200f, 9.5, 16.5);
    this.ambient(0xcfe2ea, 0x5a5a38, 0.8); this.sun(0xffe6bb, 3.6, [-6, 8, 3], 9);
    const rim = new THREE.DirectionalLight(0xfff0c8, 1.3); rim.position.set(5, 4, -8); scene.add(rim);
    const geo = new THREE.PlaneGeometry(44, 44, 90, 90); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, this.height(p.getX(i), p.getZ(i))); geo.computeVertexNormals();
    const floor = new THREE.Mesh(geo, ground); floor.receiveShadow = true; scene.add(floor);
    const add = (part, x, z, s, ry = rand(TAU), dy = 0, block = 0) => { const m = new THREE.Mesh(part.geometry, part.material); m.userData.shared = true; m.castShadow = m.receiveShadow = true; m.userData.fx = x; m.position.set(0, this.height(x, z) + dy, z); m.scale.setScalar(s); m.rotation.y = ry; m.userData.r = block; scene.add(m); this.props.push(m); return m; };
    this.props = [];
    const log = add(trunk[0], -0.42, -2.5, 2.4, 0.2, -0.1, 0); log.userData.log = 1;
    add(stump[0], 0.86, -1.3, 1.75, 1.2, -0.1, 1.25);
    add(rocks[0], -0.95, 0.9, 0.8, 0.5, -0.05, 0.95); add(rocks[3], 0.42, -3.4, 1.0, 2, -0.1, 1.0); add(rocks[1], 0.95, 2.0, 0.6, 2.4, -0.05, 0.75); add(rocks[4], 0.2, 0.2, 0.42, 1, -0.05, 0.5);
    this.apple = add(apple[0], -0.3, 0.7, 7.5, 0.6, 0, 0.34); this.apple.rotation.z = 0.25;
    add(twigs[0], 0.5, 1.8, 1.6, 0.4, 0.02); add(twigs[1], -0.7, 2.3, 1.4, 1.9, 0.02);
    for (let i = 0; i < 44; i++) add(pick(ferns), i < 30 ? -1.25 + (i / 29) * 2.5 : pick([-1, 1]) * rand(0.6, 1.2), i < 30 ? rand(-6.5, -4.2) : rand(-4, -2.6), rand(2.4, 3.8), rand(TAU), -0.03);
    for (let i = 0; i < 150; i++) { const back = i < 95; add(pick(tufts), rand(-1.25, 1.25), back ? rand(-7, -1.8) : rand(-1.5, 3.2), back ? rand(3, 5) : rand(1.6, 2.6), rand(TAU), -0.02); }
    this.motes = motes(120, [14, 5, 9], 0.04, 0xffe9b0, 0.5); this.motes.position.y = 2; scene.add(this.motes);
    const lg = new THREE.PlaneGeometry(0.05, 0.03); this.dust = new Particles(scene, 40, (i) => { const m = new THREE.Mesh(lg, new THREE.MeshStandardMaterial({ color: [0x7a5a34, 0x5a4326, 0x8f7a48][i % 3], side: THREE.DoubleSide })); m.scale.setScalar(rand(0.6, 1.6)); return m; });
    this.mice = await Promise.all([0xffffff, 0xd9b48c, 0xc8c8cc, 0xffe2c0, 0xb89a80, 0xffffff, 0xe0d0c0].map(async (c, i) => {
      const m = await makeMouse(new THREE.Color(c).multiplyScalar(1.55)); const size = rand(1.95, 2.35); m.scale.setScalar(size / m.len); scene.add(m);
      return { m, size, pos: V(rand(-3, 3), 0, rand(-2, 2)), dir: rand(TAU), v: 0, state: 'go', t: 0, goal: V(), on: true, yaw: 0, pit: 0, up: 0, speed: 1 };
    }));
  }

  height(x, z) { return 0.1 * Math.sin(x * 0.9 + 1) * Math.cos(z * 0.7) + 0.04 * Math.sin(x * 2.3 + z * 1.9); }

  layout() {
    const c = this.camera, tall = this.aspect < 1; c.position.set(0, tall ? 7.0 : 3.7, tall ? 9.8 : 7.6); this.look = V(0, 0.15, tall ? -0.4 : -0.35); c.lookAt(this.look); this.scene.fog.near = tall ? 14 : 9.5; this.scene.fog.far = tall ? 21 : 16.5;
    this.half = this.view(c.position.distanceTo(this.look)).w / 2; this.obs = [];
    for (const m of this.props) { m.position.x = m.userData.fx * Math.max(this.half * (1 + clamp(-m.position.z, 0, 6) * 0.1), 2.2); if (m.userData.r) this.obs.push({ x: m.position.x, z: m.position.z, r: m.userData.r }); }
    this.mice.forEach((m) => this.choose(m));
  }

  setLevel(l) { super.setLevel(l); const n = Math.round(clamp(l.count * 7, 2, 7)); this.mice.forEach((m, i) => { m.on = i < n; }); }

  choose(m) {
    const r = Math.random(); m.state = 'go'; m.speed = 1;
    if (r < 0.2 && this.mice.filter((q) => q.eat).length < 2) { const a = rand(TAU); m.goal.set(this.apple.position.x + Math.cos(a) * 1.15, 0, this.apple.position.z + Math.sin(a) * 1.15); m.eat = true; }
    else { m.eat = false; m.goal.set(rand(-this.half, this.half) * 0.9, 0, rand(-2.0, 2.7)); if (r > 1 - this.lv.bold * 0.6) { m.speed = 2.1; if (Math.random() < 0.35) m.goal.x = Math.sign(rand(-1, 1)) * (this.half + 2); } }
    m.t = 9;
  }

  update(dt, t) {
    const L = this.lv; this.motes.tick(t); this.dust.update(dt, (o, p, d) => { p.v.y -= 6 * d; o.rotation.x += d * 9; o.rotation.y += d * 6; if (o.position.y < this.height(o.position.x, o.position.z) + 0.02) { p.v.set(0, 0, 0); } });
    this.camera.position.x = Math.sin(t * 0.09) * 0.4; this.camera.lookAt(this.look);
    for (const m of this.mice) {
      const u = m.m.u; u.uT.value += dt; m.t -= dt;
      const out = Math.abs(m.pos.x) > this.half + 1.6; m.m.visible = m.on || !out; if (!m.on) { if (out) continue; if (m.state !== 'go' || Math.abs(m.goal.x) < this.half + 1) { m.state = 'go'; m.goal.set(Math.sign(m.pos.x || 1) * (this.half + 4), 0, m.pos.z); m.t = 20; } }
      let want = 0;
      if (m.state === 'go') {
        const dx = m.goal.x - m.pos.x, dz = m.goal.z - m.pos.z, d = Math.hypot(dx, dz); let sx = dx / (d + 1e-3), sz = dz / (d + 1e-3);
        for (const o of this.obs) { const ox = m.pos.x - o.x, oz = m.pos.z - o.z, q = Math.hypot(ox, oz), lim = o.r + 0.75 * m.size * 0.5; if (q < lim + 0.5) { const k = Math.pow(clamp((lim + 0.5 - q) / 0.7, 0, 2), 1) * 1.5, cr = sx * oz - sz * ox > 0 ? 1 : -1; sx += (ox / q) * k - (oz / q) * -cr * k * 0.7; sz += (oz / q) * k - (ox / q) * cr * k * 0.7; if (q < o.r) { m.pos.x = o.x + (ox / q) * o.r; m.pos.z = o.z + (oz / q) * o.r; } } }
        for (const o of this.mice) if (o !== m && o.m.visible) { const ox = m.pos.x - o.pos.x, oz = m.pos.z - o.pos.z, q = Math.hypot(ox, oz) + 1e-3; if (q < 1.5) { sx += (ox / q) * (1.5 - q) * 1.8; sz += (oz / q) * (1.5 - q) * 1.8; } if (q < 1) { m.pos.x += (ox / q) * (1 - q) * 3 * dt; m.pos.z += (oz / q) * (1 - q) * 3 * dt; } }
        want = 1.9 * L.speed * m.speed * clamp(d / 0.8, 0.3, 1);
        const da = angleTo(m.dir, Math.atan2(sx, sz)), rate = 3.5 + 4 * L.speed; m.dir += clamp(da, -rate * dt, rate * dt); m.turn = damp(m.turn || 0, clamp(da, -1, 1), 8, dt); want *= clamp(1.25 - Math.abs(da) * 0.5, 0.3, 1);
        if (d < 0.25 || m.t < 0) {
          if (!m.on) continue; if (Math.abs(m.pos.x) > this.half + 1) this.choose(m);
          else { m.state = m.eat ? 'eat' : Math.random() < 0.3 ? 'stand' : 'sniff'; m.t = rand(0.6, 3.2) / (0.4 + L.speed * 0.6); if (m.eat) { m.dir = Math.atan2(this.apple.position.x - m.pos.x, this.apple.position.z - m.pos.z); m.t *= 1.8; } if (Math.random() < 0.16) this.audio.sfx('squeak', { pan: this.pan(m.pos), vol: 0.5 }); }
        }
      } else if (m.t < 0) { this.choose(m); if (L.id > 2 && Math.random() < 0.5) this.audio.sfx('scurry', { pan: this.pan(m.pos), vol: 0.5 }); }
      m.v = damp(m.v, want, want > m.v ? 9 : 14, dt); m.pos.x += Math.sin(m.dir) * m.v * dt; m.pos.z += Math.cos(m.dir) * m.v * dt;
      const run = clamp(m.v / 2.2, 0, 1); u.uRun.value = run; u.uPh.value += dt * (4 + m.v * 6.5); u.uTurn.value = -(m.turn || 0) * 0.55; if (!want) m.turn = damp(m.turn || 0, 0, 5, dt);
      m.up = damp(m.up, m.state === 'stand' ? 0.62 : 0, 6, dt); u.uUp.value = m.up; u.uSniff.value = want ? 0.4 : 1.3;
      if (Math.random() < dt * 1.6) { m.yT = m.state === 'eat' ? rand(-0.15, 0.15) : rand(-0.7, 0.7); m.pT = rand(-0.25, 0.3); }
      m.yaw = damp(m.yaw, want ? 0 : m.yT || 0, 9, dt); m.pit = damp(m.pit, m.state === 'eat' ? 0.1 + Math.sin(t * 17) * 0.07 : want ? 0 : m.pT || 0, 9, dt); u.uYaw.value = m.yaw; u.uPitch.value = m.pit;
      const y = this.height(m.pos.x, m.pos.z), f = 0.4; m.m.position.set(m.pos.x - Math.sin(m.dir) * m.size * 0.17, y + 0.0, m.pos.z - Math.cos(m.dir) * m.size * 0.17);
      const y1 = this.height(m.pos.x + Math.sin(m.dir) * f, m.pos.z + Math.cos(m.dir) * f); m.m.rotation.set(-Math.atan2(y1 - y, f), m.dir, 0, 'YXZ');
    }
  }

  poke(nx, ny, down) {
    this.plane ??= new THREE.Plane(V(0, 1, 0), 0); const h = this.onPlane(nx, ny, this.plane); if (!h) return; let hit = false;
    for (const m of this.mice) { if (!m.m.visible) continue; const dx = m.pos.x - h.x, dz = m.pos.z - h.z, d = Math.hypot(dx, dz); if (d < (down ? 1.7 : 0.6)) { hit = true; m.state = 'go'; m.eat = false; m.speed = 2.6; m.t = 2.5; m.goal.set(clamp(m.pos.x + (dx / (d + 0.01)) * 5, -this.half - 2.5, this.half + 2.5), 0, clamp(m.pos.z + (dz / (d + 0.01)) * 3.5, -2.2, 2.7)); m.v = Math.max(m.v, 2.5); } }
    if (down) { this.audio.sfx(hit ? 'squeak' : 'rustle', { pan: nx }); for (let i = 0; i < 9; i++) this.dust.spawn(V(h.x, this.height(h.x, h.z) + 0.05, h.z), V(rand(-1.4, 1.4), rand(1, 2.6), rand(-1.4, 1.4)), rand(0.7, 1.4)); }
  }
}

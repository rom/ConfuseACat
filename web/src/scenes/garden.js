import * as THREE from 'three';
import { Scene } from '../stage.js';
import { texture, parts, grassParts } from '../assets.js';
import { backdrop, motes, Particles } from '../sprites.js';
import { Bird, SPECIES } from '../bird.js';
import { photoMesh } from '../photomesh.js';
import { rand, pick, shuffle, clamp, TAU } from '../util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export class Garden extends Scene {
  async init() {
    const { scene } = this;
    this.exposure = 1.05;
    this.camera.fov = 28; this.camera.position.set(0, 0.35, 10.5);
    const [bg, trunk, ferns, branches, blades] = await Promise.all([
      texture(`/assets/backdrops/${pick(['garden', 'garden', 'garden2'])}.webp`), parts('dead_tree_trunk'), parts('fern_02'), parts('dry_branches_medium_01'), grassParts('grass_medium_01'),
    ]);
    this.bg = backdrop(bg, this.camera, 26, 1.18); scene.add(this.bg);
    this.ambient(0xbfd8e8, 0x55683a, 0.75);
    this.sun(0xfff0d2, 3.4, [-5, 8, 7], 7);
    const rim = new THREE.DirectionalLight(0xfff3c4, 1.6); rim.position.set(6, 5, -6); scene.add(rim);

    this.set = new THREE.Group(); scene.add(this.set);
    const add = (part, cast = true) => { const m = new THREE.Mesh(part.geometry, part.material.clone()); m.castShadow = cast; m.receiveShadow = true; return m; };
    const log = (this.log = add(trunk[0])); log.scale.set(3.9, 3.3, 3.3); log.position.set(0, -1.75, 0); log.rotation.set(0.25, 0.06, 0.02); this.set.add(log);

    // An overhanging branch higher up
    const twig = (this.twig = new THREE.Group());
    const bm = add(branches[2]); bm.rotation.y = Math.PI / 2;
    twig.add(bm); twig.scale.setScalar(5.2); this.set.add(twig);

    // Undergrowth in front of and behind the log
    this.plants = [];
    for (let i = 0; i < 40; i++) {
      const isF = i % 3 === 0, m = add(isF ? pick(ferns) : pick(blades), i % 2 === 0);
      const x = -8 + (i / 39) * 16 + rand(-0.4, 0.4), front = i % 2;
      m.position.set(x, front ? -2.75 : -3.15, front ? rand(1.0, 1.7) : rand(-1.6, -0.9)); m.rotation.set(0, rand(TAU), 0); m.scale.setScalar((isF ? rand(2.6, 3.6) : rand(4, 6.5)) * (front ? 0.95 : 1.35));
      m.userData.sw = rand(TAU); this.set.add(m); this.plants.push(m);
    }
    const flowers = await Promise.all(['daisy', 'daisy', 'cornflower2', 'coneflower'].map((n) => photoMesh(n, { relief: 0.4 })));
    flowers.forEach((f, i) => { f.position.set([-3.3, 2.9, 3.7, -4.3][i], -2.45 + rand(-0.15, 0.2), 1.3); f.scale.setScalar(rand(0.42, 0.55)); f.rotation.set(-0.3, rand(-0.4, 0.4), 0); f.u.uSway.value = 0.05; this.set.add(f); });
    this.flowers = flowers;

    this.motes = motes(140, [12, 7, 6], 0.05, 0xfff2c0, 0.55); this.motes.position.set(0, 0.5, 1); scene.add(this.motes);
    const plume = await texture('/assets/creatures/feather.webp');
    const fg = new THREE.PlaneGeometry(0.1, 0.36);
    this.plumes = new Particles(scene, 14, () => new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map: plume, alphaTest: 0.3, side: THREE.DoubleSide, color: 0xf4ead8 })));
    const seedG = new THREE.SphereGeometry(0.035, 8, 6); seedG.scale(1, 0.55, 0.6); const seedM = new THREE.MeshStandardMaterial({ color: 0xc79a52, roughness: 0.7 });
    this.seeds = new Particles(scene, 40, () => { const m = new THREE.Mesh(seedG, seedM); m.castShadow = true; return m; });

    this.flock = await Promise.all(shuffle(SPECIES).map((n) => Bird.create(n)));
    for (const b of this.flock) scene.add(b.root);
    this.arrive = 0.4;
  }

  layout() {
    const d = this.camera.aspect < 1 ? 13.5 : 10.5; this.camera.position.z = d;
    const v = this.view(d), k = clamp(v.w / 9, 0.62, 1.6);
    this.set.scale.setScalar(1); this.log.scale.x = 3.9 * k; this.half = v.w / 2;
    this.twig.position.set(Math.min(v.w / 2, 5) - 0.55 * 5.2 * 0.62, 1.75, -0.8); this.twig.rotation.z = -0.12;
    this.bg.fit(this.view(26), 1.3);
    this.set.updateMatrixWorld(true);
    // Find real landing spots by casting rays onto the scanned bark.
    const ray = new THREE.Raycaster(), hits = []; this.perches = [];
    const probe = (root, xs, z, y) => { for (const x of xs) { ray.set(V(x, y, z), V(0, -1, 0)); hits.length = 0; ray.intersectObject(root, true, hits); if (hits[0]) this.perches.push({ pos: hits[0].point.clone().add(V(0, -0.02, 0)), root }); } };
    const e = this.half - 0.55, n = Math.max(3, Math.round(e * 1.5)), xs = Array.from({ length: n }, (_, i) => -e + (2 * e * i) / (n - 1));
    probe(this.log, xs, 0.12, 4);
    probe(this.log, xs.map((x) => x + 0.4), 0.5, 4);
    const top = []; for (let x = -e; x < e; x += 0.12) for (const z of [-0.95, -0.85, -0.75, -0.65]) { ray.set(V(x, 5, z), V(0, -1, 0)); hits.length = 0; ray.intersectObject(this.twig, true, hits); if (hits[0]) { top.push(hits[0].point.clone()); break; } }
    for (let i = 3; i < top.length; i += 7) this.perches.push({ pos: top[i].add(V(0, -0.02, 0)), root: this.twig, high: true });
  }

  setLevel(l) { super.setLevel(l); }

  free(near, max = 99) {
    const used = this.flock.filter((b) => b.perch).map((b) => b.perch.pos);
    return this.perches.filter((p) => used.every((u) => Math.abs(u.x - p.pos.x) > 0.95 || Math.abs(u.y - p.pos.y) > 1.6) && (!near || (p.pos.distanceTo(near) < max && p.pos.distanceTo(near) > 0.05)));
  }

  act = (what, b) => {
    const pan = this.pan(b.root.position);
    if (what === 'hop') {
      if (Math.random() < this.lv.bold * 0.4) { const f = this.free(b.root.position).filter((p) => p !== b.perch); if (f.length) { const p = pick(f); b.fly(b.root.position, p.pos, p, this.lv.speed); this.audio.sfx('flap', { pan }); return true; } }
      const f = this.free(b.root.position, 1.15); if (!f.length) {
        const used = this.flock.filter((o) => o !== b && o.perch).map((o) => o.perch.pos), n = this.perches.filter((p) => p !== b.perch && p.pos.distanceTo(b.root.position) < 1.2 && used.every((x) => x.distanceTo(p.pos) > 1));
        if (!n.length) return false; b.hop(pick(n)); return true;
      }
      b.hop(pick(f)); return true;
    }
    if (what === 'call') this.audio.call(b.k.call, { pan });
    if (what === 'land') this.audio.sfx('land', { pan });
    if (what === 'peck') {
      this.audio.sfx('peck', { pan });
      for (let i = 0; i < 2; i++) this.seeds.spawn(V(b.root.position.x + b.face * 0.55, b.root.position.y + 0.12, b.root.position.z + 0.1), V(rand(-0.8, 0.8), rand(0.8, 1.8), rand(0, 0.7)), 1.6);
    }
    return true;
  };

  edge() { return V((Math.random() < 0.5 ? -1 : 1) * (this.half + 1.6), rand(-0.2, 2.8), rand(-1.5, 1.5)); }

  update(dt, t) {
    const L = this.lv;
    this.bg.place(t, 0.12);
    this.camera.position.x = Math.sin(t * 0.11) * 0.22; this.camera.position.y = 0.35 + Math.sin(t * 0.083) * 0.07; this.camera.lookAt(0, 0.1, 0);
    this.motes.tick(t);
    for (const p of this.plants) { p.rotation.z = Math.sin(t * 1.1 + p.userData.sw) * 0.035; p.rotation.x = Math.sin(t * 0.8 + p.userData.sw * 2) * 0.025; }
    for (const f of this.flowers) f.u.uTime.value = t;
    const want = clamp(Math.round(L.count * 6 * clamp(this.half / 3.6, 0.5, 1)), 1, 6);
    const here = this.flock.filter((b) => b.state !== 'away');
    this.arrive -= dt;
    if (here.length < want && this.arrive <= 0) {
      const f = this.free(), b = pick(this.flock.filter((x) => x.state === 'away'));
      if (f.length && b) { const p = pick(f); b.fly(this.edge(), p.pos, p, L.speed); this.audio.sfx('flap', { pan: 0 }); }
      this.arrive = this.time < 5 ? 0.35 : rand(0.8, 4) / L.speed;
    }
    if (here.length > 1 && Math.random() < dt * (0.012 + 0.09 * L.bold * L.speed)) this.leave(pick(here.filter((b) => b.state === 'idle')));
    for (const b of this.flock) b.update(dt, t, L.speed, this.act);
    this.seeds.update(dt, (o, p) => { p.v.y -= 9 * dt; o.rotation.x += dt * 9; });
    this.plumes.update(dt, (o, p) => { p.v.x = Math.sin(p.life * 3 + p.k) * 0.5; p.v.y = -0.55 - Math.abs(Math.cos(p.life * 3 + p.k)) * 0.35; o.rotation.set(Math.sin(p.life * 3) * 0.6, p.life, Math.sin(p.life * 3 + p.k) * 0.9 + 1.2); });
  }

  leave(b) { if (!b) return; b.fly(b.root.position.clone(), this.edge(), null, this.lv.speed * 1.35); this.audio.sfx('flap', { pan: this.pan(b.root.position) }); }

  poke(nx, ny, down) {
    let best = null, bd = 1e9;
    for (const b of this.flock) { if (b.state === 'away') continue; const p = this.ndc(b.pos), d = Math.hypot((p.x - nx) * this.aspect, p.y - ny); if (d < bd) { bd = d; best = b; } }
    if (!best || best.state === 'fly') return;
    if (bd < 0.36 && down) {
      const p = best.pos;
      for (let i = 0; i < 3; i++) this.plumes.spawn(p.clone().add(V(rand(-0.2, 0.2), rand(-0.1, 0.2), 0.3)), V(), rand(3, 5), { k: rand(TAU) }).scale.setScalar(rand(0.5, 1));
      this.audio.call(best.k.call, { pan: nx, rate: 1.12 });
      const f = this.free(best.root.position).filter((q) => q.pos.distanceTo(best.root.position) > 2);
      if (f.length && Math.random() < 0.6) { const q = pick(f); best.fly(best.root.position.clone(), q.pos, q, this.lv.speed * 1.3); this.audio.sfx('flap', { pan: nx }); } else this.leave(best);
    } else if (bd < 0.7) { best.headT.set(0.9, 0, 0); best.headNext = 0.8; if (down && Math.random() < 0.5) this.act('hop', best); }
  }
}

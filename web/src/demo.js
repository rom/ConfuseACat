/** Demo mode: tours scenes and levels while a virtual cat paws at the animals. */
import { pawSvg } from './dom.js';
import { rand, pick, clamp } from './util.js';

const LEVELS = [3, 3, 4, 4, 2, 3, 4, 3, 2, 3];
export class Demo {
  constructor(app) { this.app = app; this.i = -1; this.on = false; this.timers = new Set(); }
  later(ms, f) { const id = setTimeout(() => { this.timers.delete(id); if (this.on) f(); }, ms); this.timers.add(id); }
  start(first = 0) { this.on = true; this.i = first - 1; this.next(); }
  stop() { this.on = false; this.timers.forEach(clearTimeout); this.timers.clear(); }
  async next() {
    this.i++; const ids = this.app.ids, id = ids[this.i % ids.length];
    if (!(await this.app.show(id, LEVELS[this.i % ids.length])) || !this.on) return;
    for (let k = 0; k < 4; k++) this.later(3600 + k * 2700 + rand(700), () => this.paw());
    this.later(15500, () => this.next());
  }
  /** Aim at an animal that is currently on screen. */
  target() {
    const s = this.app.stage.current; if (!s) return null;
    if (s.dots) { const d = s.dots.find((q) => q.vis > 0.5); if (d) return [d.p.x / s.W, d.p.y / s.H]; }
    const c = (s.flock || s.fish || s.bugs || s.mice || s.balls || s.flies || []).map((x) => x.root || x.m || x.g).filter((o) => o?.visible).map((o) => { const v = s.ndc(o.position); return [v.x, v.y]; }).filter(([x, y]) => Math.abs(x) < 0.85 && Math.abs(y) < 0.8);
    return c.length ? pick(c) : null;
  }
  paw() {
    const p = this.target() || [rand(-0.6, 0.6), rand(-0.5, 0.5)], x = (clamp(p[0], -0.9, 0.9) + 1) / 2, y = (1 - clamp(p[1], -0.9, 0.9)) / 2;
    const e = pawSvg(); e.style.left = `${x * 100}%`; e.style.top = `${y * 100}%`; e.style.setProperty('--r', `${rand(-28, 28)}deg`); this.app.ui.append(e); setTimeout(() => e.remove(), 1200);
    this.later(120, () => this.app.stage.paw(x, y, true));
  }
}

/**
 * Everything you hear. Music is composed on the fly: every scene has its own
 * scale, harmony and instruments, every level its own tempo and arrangement.
 * Effects are synthesised; bird, cricket and frog calls are field recordings.
 */
import { level } from './levels.js';
import { rand, pick, clamp } from './util.js';

const SCALES = { major: [0, 2, 4, 7, 9], lydian: [0, 2, 4, 6, 7, 9, 11], insen: [0, 1, 5, 7, 10], minor: [0, 3, 5, 7, 10], dorian: [0, 2, 3, 5, 7, 9, 10], mixo: [0, 2, 4, 5, 7, 9, 10] };
// root: midi note, chords: semitone offsets of the triads, lead/arp: instruments
const STYLE = {
  garden: { root: 62, scale: 'major', chords: [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]], lead: 'guitar', arp: 'guitar', beats: 4, swing: 0.12, wind: 0.05 },
  reef: { root: 57, scale: 'lydian', chords: [[0, 4, 7], [2, 6, 9], [-3, 0, 4], [0, 4, 11]], lead: 'vibes', arp: 'vibes', beats: 4, swing: 0, water: 0.09 },
  laser: { root: 57, scale: 'minor', chords: [[0, 3, 7], [0, 3, 7], [5, 8, 12], [3, 7, 10]], lead: 'vibes', arp: 'pizz', beats: 4, swing: 0.16, bassy: 1 },
  mice: { root: 60, scale: 'major', chords: [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]], lead: 'pizz', arp: 'pizz', beats: 4, swing: 0.2, wind: 0.03 },
  pond: { root: 62, scale: 'insen', chords: [[0, 7, 12], [5, 10, 12], [0, 7, 12], [-2, 5, 10]], lead: 'koto', arp: 'koto', beats: 4, swing: 0, water: 0.05 },
  meadow: { root: 65, scale: 'major', chords: [[0, 4, 7], [5, 9, 12], [2, 5, 9], [7, 11, 14]], lead: 'celesta', arp: 'guitar', beats: 3, swing: 0, wind: 0.045 },
  crawlers: { root: 57, scale: 'dorian', chords: [[0, 3, 7], [5, 9, 12], [0, 3, 7], [-2, 2, 5]], lead: 'marimba', arp: 'marimba', beats: 4, swing: 0.1, bassy: 1 },
  toys: { root: 60, scale: 'major', chords: [[0, 4, 7], [9, 12, 16], [2, 5, 9], [7, 11, 14]], lead: 'celesta', arp: 'pizz', beats: 4, swing: 0.24 },
  fireflies: { root: 57, scale: 'dorian', chords: [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]], lead: 'celesta', arp: 'vibes', beats: 4, swing: 0, night: 0.02 },
  cinema: { root: 60, scale: 'mixo', chords: [[0, 4, 7], [-2, 2, 5], [5, 9, 12], [0, 4, 7]], lead: 'vibes', arp: 'guitar', beats: 4, swing: 0.08 },
};
const hz = (m) => 440 * 2 ** ((m - 69) / 12);

export class Music {
  constructor(ctx, out) { this.ctx = ctx; this.out = out; this.on = false; this.buf = {}; this.noise = noiseBuffer(ctx, 2); this.level = 3; this.live = new Set(); }

  start(style, lvl) {
    this.stop(); this.s = STYLE[style] || STYLE.garden; this.level = lvl; this.bar = 0; this.step = 0; this.next = this.ctx.currentTime + 0.15; this.on = true;
    this.bus = this.ctx.createGain(); this.bus.gain.value = 0; this.bus.gain.linearRampToValueAtTime(1, this.ctx.currentTime + 2.5); this.bus.connect(this.out);
    this.compose(); this.bed();
  }
  stop() { if (!this.bus) return; const b = this.bus, t = this.ctx.currentTime; this.on = false; b.gain.cancelScheduledValues(t); b.gain.setTargetAtTime(0, t, 0.25); this.beds?.forEach((n) => n.stop(t + 1.6)); this.beds = null; if (this.ctx.startRendering === undefined) setTimeout(() => b.disconnect(), 2500); this.bus = null; }
  setLevel(n) { this.level = n; }

  /** Continuous background: wind in leaves, water, night air. */
  bed() {
    const c = this.ctx, s = this.s, mk = (f, q, g, rate, type = 'bandpass') => { const n = c.createBufferSource(); n.buffer = this.noise; n.loop = true; n.playbackRate.value = rate; const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; const a = c.createGain(); a.gain.value = g; const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = rand(0.05, 0.14); lg.gain.value = g * 0.6; l.connect(lg).connect(a.gain); n.connect(b).connect(a).connect(this.bus); n.start(); l.start(); this.beds.push(n, l); };
    this.beds = []; if (s.wind) { mk(420, 0.5, s.wind, 0.5); mk(1800, 0.7, s.wind * 0.35, 0.9); } if (s.water) { mk(260, 0.4, s.water, 0.35, 'lowpass'); mk(900, 1.4, s.water * 0.25, 0.7); } if (s.night) mk(3600, 6, s.night, 1);
  }

  compose() { // an eight-step motif that is varied over the following bars
    const n = this.s.beats * 2, L = this.level, dens = [0.22, 0.32, 0.45, 0.55, 0.62][L - 1]; let d = 4 + Math.floor(rand(3));
    this.motif = Array.from({ length: n }, (_, i) => { d = clamp(d + pick([-2, -1, -1, 0, 1, 1, 2]), 1, 9); return Math.random() < dens + (i % 2 ? -0.08 : 0.2) ? d : null; });
  }

  /** Call regularly; schedules everything that starts before `until`. */
  pump(until = this.ctx.currentTime + 0.35) {
    if (!this.on) return;
    while (this.next < until) {
      const L = this.level, s = this.s, spb = 60 / level(L).bpm, half = spb / 2, i = this.step, n = s.beats * 2;
      this.play(i, this.next + (i % 2 ? half * s.swing : 0), spb, L);
      this.next += half; if (++this.step >= n) { this.step = 0; this.bar++; if (this.bar % 8 === 0) this.compose(); }
    }
  }

  play(i, t, spb, L) {
    const s = this.s, ch = s.chords[(L < 3 ? this.bar >> 1 : this.bar) % s.chords.length], sc = SCALES[s.scale], R = s.root, bar = spb * s.beats, h = (v) => v * rand(0.85, 1.1);
    if (i === 0 && (L > 2 || this.bar % 2 === 0)) this.pad(t, ch.map((c) => R - 12 + c), bar * (L < 3 ? 2 : 1), [0.05, 0.048, 0.04, 0.032, 0.028][L - 1]);
    const m = this.motif[(i + (this.bar % 4 === 3 ? 2 : 0)) % this.motif.length], rest = this.bar % 4 === 2 && L < 4;
    if (m !== null && !rest) { const k = m + (this.bar % 4 === 1 && i > 3 ? 1 : 0); this.note(s.lead, t, R + 12 * Math.floor(k / sc.length) + sc[k % sc.length], h(0.2), rand(-0.3, 0.3)); }
    if (L >= 2 && (i === 0 || (L > 2 && i === s.beats) || (L > 3 && i === n8(s) - 1) || (s.bassy && L > 2 && i === 3))) this.bass(t, R - 24 + ch[i === n8(s) - 1 ? 2 : 0], spb * (L > 3 ? 0.8 : 1.5), h(0.2));
    const arp = L === 1 ? i % 4 === 2 : L === 2 ? i % 2 === 0 : L === 3 ? true : true; if (arp && !(L > 2 && i % 4 === 0 && m !== null)) this.note(s.arp, t, R - 12 + ch[[0, 1, 2, 1][i % 4]] + (L > 3 && i % 4 === 3 ? 12 : 0), h(L < 3 ? 0.09 : 0.075), i % 2 ? 0.45 : -0.45);
    if (L >= 4) this.note(s.arp, t + spb / 4, R + ch[(i + this.bar) % 3], h(0.045), -0.2);
    if (L >= 3) { this.hat(t, h(i % 2 ? 0.035 : 0.018)); if (i === 0 || (L > 3 && i === s.beats)) this.kick(t, h(L > 3 ? 0.32 : 0.2)); if (L > 3 && s.beats === 4 && i % 4 === 2) this.brush(t, h(0.09)); }
    if (L >= 5) { this.hat(t + spb / 4, h(0.02)); if (i === 3 || i === 5) this.kick(t, h(0.2)); if (i === 7) this.brush(t + spb / 4, h(0.05)); }
  }

  // --- instruments -------------------------------------------------------
  /** Karplus-Strong strings and modal mallets, rendered once and re-pitched. */
  sample(kind) {
    if (this.buf[kind]) return this.buf[kind]; const sr = this.ctx.sampleRate, base = 262, N = Math.floor(sr * 2.2), b = this.ctx.createBuffer(1, N, sr), d = b.getChannelData(0);
    if (kind === 'guitar' || kind === 'koto' || kind === 'pizz') {
      const p = Math.round(sr / base), dl = new Float32Array(p), damp = { guitar: 0.9965, koto: 0.9978, pizz: 0.975 }[kind], bright = { guitar: 0.42, koto: 0.72, pizz: 0.3 }[kind]; let lp = 0; for (let i = 0; i < p; i++) { lp += (Math.random() * 2 - 1 - lp) * bright; dl[i] = lp; } const pk = Math.floor(p * 0.18), ex = dl.slice(); for (let i = 0; i < p; i++) dl[i] = ex[i] - ex[(i + p - pk) % p] * 0.8; const avg = dl.reduce((a, v) => a + v, 0) / p; for (let i = 0; i < p; i++) dl[i] -= avg;
      let y = 0; for (let i = 0; i < N; i++) { const k = i % p, a = dl[k], n = dl[(k + 1) % p]; y = a; dl[k] = (a * 0.5 + n * 0.5) * damp; d[i] = y; }
    } else { const M = { vibes: [[1, 1, 1.6], [4, 0.22, 0.5], [9.6, 0.05, 0.12]], celesta: [[1, 1, 1.1], [2, 0.18, 0.7], [4.05, 0.3, 0.3], [6.8, 0.07, 0.1]], marimba: [[1, 1, 0.42], [3.93, 0.3, 0.12], [9.2, 0.12, 0.04]] }[kind]; for (let i = 0; i < N; i++) { const t = i / sr; let v = 0; for (const [r, a, q] of M) v += a * Math.sin(6.28318 * base * r * t) * Math.exp(-t / q); d[i] = v * Math.min(1, t * 900) * (kind === 'vibes' ? 1 + 0.16 * Math.sin(t * 31) : 1); } }
    let mx = 0; for (let i = 0; i < N; i++) mx = Math.max(mx, Math.abs(d[i])); for (let i = 0; i < N; i++) d[i] = (d[i] / mx) * Math.min(1, (N - i) / (sr * 0.2)); return (this.buf[kind] = b);
  }
  note(kind, t, midi, vel, pan) { const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = this.sample(kind); s.playbackRate.value = hz(midi) / 262; g.gain.value = vel * (kind === 'pizz' || kind === 'marimba' ? 1.35 : 1); p.pan.value = pan; s.connect(g).connect(p).connect(this.bus); s.start(t); }
  pad(t, notes, dur, vel) { const c = this.ctx, f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(380, t); f.frequency.linearRampToValueAtTime(950, t + dur * 0.5); f.frequency.linearRampToValueAtTime(420, t + dur + 1); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + Math.min(1.4, dur * 0.4)); g.gain.setValueAtTime(vel, t + dur * 0.8); g.gain.linearRampToValueAtTime(0, t + dur + 1); f.connect(g).connect(this.bus); for (const n of notes) for (const d of [-6, 5]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(n); o.detune.value = d; o.connect(f); o.start(t); o.stop(t + dur + 1.1); } }
  bass(t, m, dur, vel) { const c = this.ctx, g = c.createGain(), o = c.createOscillator(), o2 = c.createOscillator(), g2 = c.createGain(); o.type = 'sine'; o2.type = 'triangle'; o.frequency.value = o2.frequency.value = hz(m + 12); g2.gain.value = 0.35; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 0.015); g.gain.setTargetAtTime(0, t + dur * 0.5, dur * 0.25); o.connect(g); o2.connect(g2).connect(g); g.connect(this.bus); o.start(t); o2.start(t); o.stop(t + dur * 2); o2.stop(t + dur * 2); }
  kick(t, v) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.09); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.26); o.connect(g).connect(this.bus); o.start(t); o.stop(t + 0.3); }
  hit(t, v, f, q, len, type) { const c = this.ctx, n = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); n.buffer = this.noise; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0008, t + len); n.connect(b).connect(g).connect(this.bus); n.start(t, rand(1.2), len + 0.05); }
  hat(t, v) { this.hit(t, v, 7200, 0.8, 0.055, 'highpass'); }
  brush(t, v) { this.hit(t, v, 1900, 0.7, 0.16, 'bandpass'); }
}
const n8 = (s) => s.beats * 2;

function noiseBuffer(ctx, sec) { const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
function hall(ctx, sec = 2.4) { const n = ctx.sampleRate * sec, b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { const t = i / n; lp += (Math.random() * 2 - 1 - lp) * (0.55 - 0.42 * t); d[i] = lp * (1 - t) ** 3.2 * Math.min(1, i / 300); } } return b; }

/** Synthesised effects. f(k, t, v) where k is the toolkit below. */
const FX = {
  flap: (k, t, v) => { for (let i = 0; i < 6; i++) k.n(t + i * 0.075, 0.06, v * (0.5 - i * 0.05), 700 + rand(300), 0.8, 'bandpass', 350); },
  flutter: (k, t, v) => { for (let i = 0; i < 9; i++) k.n(t + i * 0.045, 0.04, v * 0.16, 1500 + rand(700), 1, 'bandpass', 900); },
  land: (k, t, v) => { k.n(t, 0.07, v * 0.4, 1400, 0.8, 'bandpass', 500); k.o(t, 0.06, v * 0.22, 190, 110); },
  peck: (k, t, v) => { for (let i = 0; i < 3; i++) { k.o(t + i * 0.1, 0.03, v * 0.35, 900, 420, 'triangle'); k.n(t + i * 0.1, 0.02, v * 0.3, 2600, 1.2); } },
  bubbles: (k, t, v) => { for (let i = 0; i < 9; i++) { const f = rand(380, 1100); k.o(t + i * rand(0.035, 0.06), 0.07, v * 0.22, f, f * 1.75); } },
  plop: (k, t, v) => { k.o(t, 0.13, v * 0.6, 260, 760); k.o(t + 0.07, 0.1, v * 0.3, 480, 1100); k.n(t, 0.25, v * 0.2, 1300, 0.7, 'bandpass', 500); },
  swish: (k, t, v) => { k.n(t, 0.32, v * 0.4, 500, 1.1, 'bandpass', 1500, 0.1); k.o(t + 0.05, 0.1, v * 0.12, 320, 620); },
  zip: (k, t, v) => { k.o(t, 0.16, v * 0.16, 700, 1900, 'triangle'); k.n(t, 0.14, v * 0.22, 2400, 1.6, 'bandpass', 4200, 0.03); },
  catch: (k, t, v) => { [0, 4, 7, 12].forEach((s, i) => k.bell(t + i * 0.065, 880 * 2 ** (s / 12), v * 0.2, 0.5)); k.n(t, 0.05, v * 0.4, 500, 0.8, 'lowpass'); },
  rustle: (k, t, v) => { for (let i = 0; i < 7; i++) k.n(t + i * rand(0.03, 0.06), rand(0.04, 0.1), v * rand(0.08, 0.24), rand(2200, 5200), 0.8); },
  scurry: (k, t, v) => { for (let i = 0; i < 12; i++) k.n(t + i * 0.042 + rand(0.008), 0.018, v * rand(0.15, 0.32), rand(1500, 3000), 2); },
  scratch: (k, t, v) => { for (let i = 0; i < 4; i++) k.n(t + i * 0.11, 0.09, v * 0.25, 2600, 2.2, 'bandpass', 3800, 0.03); },
  squeak: (k, t, v) => { let u = t; for (let i = 0, n = pick([1, 2, 3]); i < n; i++) { const f = rand(2500, 3300), d = rand(0.05, 0.1); k.o(u, d, v * 0.16, f, f * rand(1.1, 1.35)); k.o(u, d, v * 0.05, f * 2, f * 2.4); u += d + rand(0.03, 0.07); } },
  buzz: (k, t, v) => { k.buzz(t, rand(0.45, 0.8), v * 0.13, rand(180, 215)); },
  tap: (k, t, v) => { k.o(t, 0.07, v * 0.4, 210, 120, 'triangle'); k.n(t, 0.03, v * 0.2, 1200, 1); },
  bounce: (k, t, v) => { k.o(t, 0.09, v * 0.55, 420, 230, 'triangle'); k.n(t, 0.02, v * 0.3, 2000, 1); },
  roll: (k, t, v) => { k.n(t, 0.7, v * 0.35, 260, 0.9, 'lowpass', 160, 0.2); },
  bell: (k, t, v) => { for (let i = 0; i < 4; i++) k.bell(t + i * 0.07 + rand(0.02), rand(2100, 2700), v * 0.13, 0.4); },
  chime: (k, t, v) => { [0, 5, 9, 12, 16].forEach((s, i) => k.bell(t + i * 0.08, 784 * 2 ** (s / 12), v * 0.13, 1.1)); },
  click: (k, t, v) => { k.o(t, 0.05, v * 0.25, 620, 480, 'triangle'); },
};
export const FX_NAMES = Object.keys(FX);

function kit(c, noise, out) {
  return {
    o(t, d, v, f0, f1, type = 'sine') { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(0.008, d * 0.2)); g.gain.exponentialRampToValueAtTime(0.0008, t + d * 1.3); o.connect(g).connect(out); o.start(t); o.stop(t + d * 1.4); },
    n(t, d, v, f, q = 1, type = 'bandpass', f1 = f, att = 0.004) { const n = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); n.buffer = noise; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 2.2, t + att); g.gain.exponentialRampToValueAtTime(0.0008, t + d + att); n.connect(b).connect(g).connect(out); n.start(t, rand(1), d + att + 0.05); },
    bell(t, f, v, d) { for (const [r, a, q] of [[1, 1, 1], [2.76, 0.4, 0.5], [5.4, 0.16, 0.25]]) this.o(t, d * q, v * a, f * r, f * r * 0.999); },
    buzz(t, d, v, f) { const o = c.createOscillator(), b = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * 1.22, t + d * 0.35); o.frequency.linearRampToValueAtTime(f * 0.9, t + d); b.type = 'bandpass'; b.frequency.value = 900; b.Q.value = 0.6; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.06); g.gain.linearRampToValueAtTime(0, t + d); o.connect(b).connect(g).connect(out); o.start(t); o.stop(t + d + 0.02); },
  };
}

/** Play an effect into any context (used live and by the offline test). */
export function playFx(ctx, noise, out, name, t, { pan = 0, vol = 1 } = {}) { const p = ctx.createStereoPanner(); p.pan.value = clamp(pan, -1, 1) * 0.8; p.connect(out); FX[name]?.(kit(ctx, noise, p), t, vol); return p; }

export function mixer(ctx) {
  const master = ctx.createGain(), comp = ctx.createDynamicsCompressor(), music = ctx.createGain(), fx = ctx.createGain(), rev = ctx.createConvolver(), wet = ctx.createGain(), fw = ctx.createGain(), lp = ctx.createBiquadFilter();
  // Cats hear far higher than we do: take the edge off the top end.
  lp.type = 'lowpass'; lp.frequency.value = 11000; comp.threshold.value = -14; comp.ratio.value = 4; rev.buffer = hall(ctx); wet.gain.value = 0.28; fw.gain.value = 0.16;
  music.connect(master); fx.connect(master); music.connect(wet).connect(rev); fx.connect(fw).connect(rev); rev.connect(master); master.connect(lp).connect(comp).connect(ctx.destination);
  return { master, music, fx };
}

export class AudioEngine {
  constructor() { this.vol = { music: 0.35, sfx: 0.45 }; this.muted = false; this.files = new Map(); this.last = {}; }
  /** Must be called from a user gesture; safe to call repeatedly. */
  unlock() {
    if (!this.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; this.ctx = new C({ latencyHint: 'interactive' }); Object.assign(this, mixer(this.ctx)); this.m = new Music(this.ctx, this.music); this.noise = this.m.noise; this.apply(); this.timer = setInterval(() => this.m.pump(this.ctx.currentTime + (document.hidden ? 1.6 : 0.35)), 90); }
    if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
    if (this.want) { const w = this.want; this.want = null; this.play(...w); }
  }
  apply() { if (!this.ctx) return; const t = this.ctx.currentTime, c = (v) => v * v * 2; this.music.gain.setTargetAtTime(c(this.vol.music) * 1.6, t, 0.05); this.fx.gain.setTargetAtTime(c(this.vol.sfx) * 1.9, t, 0.05); this.master.gain.setTargetAtTime(this.muted ? 0 : 1, t, 0.05); }
  play(style, lvl) { if (!this.ctx) { this.want = [style, lvl]; return; } this.m.start(style, lvl); }
  setLevel(n) { if (this.want) this.want[1] = n; this.m?.setLevel(n); }
  stop() { this.want = null; this.m?.stop(); }
  pause(p) { if (this.ctx) (p ? this.ctx.suspend() : this.ctx.resume()).catch(() => {}); }
  get live() { return this.ctx?.state === 'running' && !this.muted && this.vol.sfx > 0; }
  sfx(name, o = {}) {
    if (!this.live) return; const t = this.ctx.currentTime; if (t - (this.last[name] ?? -1) < 0.07) return; this.last[name] = t;
    const p = playFx(this.ctx, this.noise, this.fx, name, t + 0.005, o); setTimeout(() => p.disconnect(), 3000);
  }
  async call(species, { pan = 0, rate = 1, vol = 0.8 } = {}) {
    if (!this.live) return; const url = `/assets/audio/${species}${1 + Math.floor(Math.random() * 2)}.mp3`;
    let b = this.files.get(url); if (!b) { b = fetch(url).then((r) => r.arrayBuffer()).then((d) => this.ctx.decodeAudioData(d)).catch(() => null); this.files.set(url, b); }
    const buf = await b; if (!buf || !this.live) return; const s = this.ctx.createBufferSource(), g = this.ctx.createGain(), p = this.ctx.createStereoPanner(); s.buffer = buf; s.playbackRate.value = rate; g.gain.value = vol * 0.8; p.pan.value = clamp(pan, -1, 1) * 0.8; s.connect(g).connect(p).connect(this.fx); s.start(); s.onended = () => p.disconnect();
  }
}

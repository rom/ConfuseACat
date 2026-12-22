import { Stage } from './stage.js';
import { SCENES } from './scenes/index.js';
import { AudioEngine } from './audio.js';
import { Demo } from './demo.js';
import { LANGS, setLang, t, detect } from './i18n/index.js';
import { h, svg } from './dom.js';
import { FILM, OTHER } from './credits.js';
import { clamp, rand } from './util.js';

const KEY = 'confuseacat', DEF = { lang: '', level: 3, music: 35, sfx: 45, session: 15, rotate: 0, quality: 'auto', lock: true };
const OPT = { session: [5, 10, 15, 30, 0], rotate: [0, 2, 5, 10], quality: ['auto', 'low', 'high', 'ultra'] };
const ids = SCENES.map((s) => s.id), $body = document.body, ui = document.getElementById('ui'), canvas = document.getElementById('stage');
const root = document.documentElement;

function readPrefs() {
  let p = {}; try { p = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* storage blocked or damaged */ }
  const o = { ...DEF }; for (const k in DEF) if (typeof p[k] === typeof DEF[k]) o[k] = p[k];
  o.level = clamp(o.level | 0, 1, 5); o.music = clamp(o.music, 0, 100); o.sfx = clamp(o.sfx, 0, 100); for (const k in OPT) if (!OPT[k].includes(o[k])) o[k] = DEF[k]; return o;
}
const pref = readPrefs(), q = new URLSearchParams(location.search);
if (LANGS.some((l) => l[0] === q.get('lang'))) pref.lang = q.get('lang');
if (/^[1-5]$/.test(q.get('level') || '')) pref.level = +q.get('level');
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(pref)); } catch { /* private mode */ } };
const lang = () => pref.lang || detect();

const audio = new AudioEngine(); let stage = null, play = null, wake = null;
const applyAudio = () => { audio.vol = { music: pref.music / 100, sfx: pref.sfx / 100 }; audio.apply(); };
applyAudio();

// ---- building blocks ----------------------------------------------------
const radio = (items, cur, set, cls, label) => {
  const b = h('div', { class: cls, role: 'radiogroup', 'aria-label': label });
  for (const [v, ...kids] of items) { const e = h('button', { type: 'button', role: 'radio', 'aria-checked': String(v === cur()), onclick: () => { audio.unlock(); audio.sfx('click'); set(v); sync(); } }, kids); e.val = v; if (kids[0]?.alt) { e.title = kids[0].alt; } b.append(e); }
  const sync = () => { for (const e of b.children) e.setAttribute('aria-checked', String(e.val === cur())); }; return b;
};
const flags = () => radio(LANGS.map(([c, n, f]) => [c, h('img', { src: `/flags/${f}.svg`, alt: n, width: 32, height: 24 })]), lang, (l) => { pref.lang = l; save(); relabel(); }, 'flags', t('language'));
const btn = (text, on, cls = '') => h('button', { type: 'button', class: `btn ${cls}`, onclick: () => { audio.unlock(); audio.sfx('click'); on(); } }, text);

// ---- home ---------------------------------------------------------------
let home;
function buildHome() {
  const lv = radio(t('levels').map((n, i) => { const b = h('span', { class: 'sig' }, Array.from({ length: i + 1 }, (_, k) => { const e = h('i'); e.style.height = `${0.3 + k * 0.17}rem`; return e; })); return [i + 1, b, h('em', {}, n)]; }), () => pref.level, (n) => { pref.level = n; save(); now(); }, 'seg', t('intensity'));
  [...lv.children].forEach((b, i) => { b.setAttribute('aria-label', t('levels')[i]); b.dataset.level = i + 1; });
  const cap = h('span', { class: 'now' }, t('intensity')), now = () => { cap.dataset.now = t('levels')[pref.level - 1]; }; now();
  return h('main', { class: 'home' },
    h('header', { class: 'top' }, h('div', { class: 'brand' }, h('img', { src: '/img/icon.svg', alt: '', width: 48, height: 48 }), h('div', {}, h('h1', {}, 'ConfuseACat'), h('p', {}, t('tagline')))), flags()),
    h('div', { class: 'bar' }, h('div', { class: 'levels' }, cap, lv), h('nav', { class: 'acts' }, btn(t('demo'), startDemo, 'go'), btn(t('settings'), () => openDialog(settings)), btn(t('help'), () => openDialog(help)), document.fullscreenEnabled && btn(t('fullscreen'), toggleFull))),
    h('section', { class: 'grid' }, ids.map((id, i) => h('button', { type: 'button', class: 'tile', 'data-scene': id, onclick: () => { audio.unlock(); start(id); } }, h('img', { src: `/img/${id}.webp`, alt: '', loading: i < 6 ? 'eager' : 'lazy' }), h('span', {}, h('b', {}, t('scenes')[id][0]), h('small', {}, t('scenes')[id][1]))))));
}
function relabel() {
  setLang(lang()); root.lang = lang(); const f = document.activeElement?.closest('.home .flags');
  const n = buildHome(); home ? home.replaceWith(n) : ui.append(n); home = n; if (f) home.querySelector('.flags [aria-checked=true]').focus();
  if (dlg.open && dlg.fn) fillDialog(dlg.fn);
}

// ---- dialogs ------------------------------------------------------------
const dlg = h('dialog', { onclose: () => { dlg.fn = null; }, onclick: (e) => { if (e.target === dlg) dlg.close(); } });
function fillDialog(fn) {
  const keep = dlg.querySelector('.body')?.scrollTop, fl = document.activeElement?.closest('dialog .flags'); const [title, ...kids] = fn();
  dlg.replaceChildren(h('header', {}, h('h2', { id: 'dt' }, title), btn(t('close'), () => dlg.close())), h('div', { class: 'body', tabIndex: -1 }, kids)); dlg.setAttribute('aria-labelledby', 'dt');
  if (keep && dlg.fn === fn) dlg.querySelector('.body').scrollTop = keep; if (fl) dlg.querySelector('.flags [aria-checked=true]')?.focus();
}
function openDialog(fn) { fillDialog(fn); dlg.fn = fn; if (!dlg.open) dlg.showModal(); dlg.querySelector('.body').scrollTop = 0; }

const row = (label, ctl, hint, cls = '') => { const id = `f${Math.random().toString(36).slice(2, 8)}`; const target = ctl.matches('input,select,button') ? ctl : ctl.querySelector('input'); if (target) target.id = id; return h('div', { class: `row ${cls}` }, h('label', target ? { htmlFor: id } : {}, label, hint && h('small', {}, hint)), ctl); };
const slider = (k, test) => { const o = h('output', {}, `${pref[k]}%`); return h('div', { class: 'slide' }, h('input', { type: 'range', min: 0, max: 100, step: 5, value: pref[k], oninput: (e) => { pref[k] = +e.target.value; o.textContent = `${pref[k]}%`; applyAudio(); }, onchange: () => { save(); audio.unlock(); test?.(); } }), o); };
const choose = (k, text) => { const s = h('select', { onchange: () => { pref[k] = OPT[k][s.selectedIndex]; save(); if (k === 'quality' && stage) stage.quality = pref.quality; } }, OPT[k].map((v, i) => h('option', { selected: v === pref[k] }, text(v, i)))); return s; };
function settings() {
  const lock = h('button', { type: 'button', class: 'switch', role: 'switch', 'aria-checked': String(pref.lock), onclick: () => { pref.lock = !pref.lock; lock.setAttribute('aria-checked', String(pref.lock)); save(); } });
  const lv = h('select', { onchange: () => { pref.level = lv.selectedIndex + 1; save(); relabel(); } }, t('levels').map((n, i) => h('option', { selected: i + 1 === pref.level }, n)));
  return [t('settings'), row(t('language'), flags()), row(t('intensity'), lv), row(t('music'), slider('music')), row(t('effects'), slider('sfx', () => audio.sfx('chime'))),
    row(t('session'), choose('session', (v) => (v ? t('minutes', { n: v }) : t('endless')))), row(t('rotate'), choose('rotate', (v) => (v ? t('every', { n: v }) : t('never')))), row(t('quality'), choose('quality', (_, i) => t('qualities')[i])),
    row(t('lock'), lock, t('lockHelp'), 'inline'), h('div', { class: 'row' }, h('div', { class: 'acts' }, btn(t('credits'), () => openDialog(credits)), btn(t('reset'), () => { const l = pref.lang; Object.assign(pref, DEF, { lang: l }); save(); applyAudio(); relabel(); })))];
}
const help = () => [t('help'), h('div', { class: 'help' }, h('p', { class: 'lead' }, t('helpIntro')), t('helpItems').map(([a, b]) => [h('h3', {}, a), h('p', {}, b)]))];
const credits = () => { const li = ([n, who, lic, url]) => h('li', {}, h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, n), `, ${who}, ${lic}`); return [t('credits'), h('div', { class: 'help credits' }, h('p', { class: 'lead' }, t('creditsText')), h('ul', {}, FILM.map(li), OTHER.map(li)), h('p', {}, h('a', { href: '/credits.txt', target: '_blank' }, 'credits.txt')))]; };

function toast(text) { const e = h('div', { class: 'toast', role: 'alert' }, text); ui.append(e); setTimeout(() => e.remove(), 6000); }

// ---- playing ------------------------------------------------------------
const wait = h('div', { class: 'wait off', role: 'status' }, h('div')), note = h('div', { class: 'note off' });
const corner = h('button', { type: 'button', class: 'corner', hidden: true }, svg('0 0 24 24', '', 'M5 5 19 19M19 5 5 19'));

function toggleFull() { (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen({ navigationUI: 'hide' })).catch(() => {}); }
async function keepAwake(on) { if (!on) { wake?.release().catch(() => {}); wake = null; return; } try { wake = await navigator.wakeLock?.request('screen'); } catch { /* not allowed right now */ } }
function say(title, text, level, ms) {
  note.replaceChildren(h('b', {}, title), text && h('p', {}, text), ...(level ? [h('div', { class: 'meter' }, [1, 2, 3, 4, 5].map((i) => h('i', { class: i <= level ? 'on' : '' })), h('span', {}, t('levels')[level - 1]))] : [])); note.classList.remove('off'); clearTimeout(say.id); say.id = setTimeout(() => note.classList.add('off'), ms);
}

/** Load a scene into the running stage; true when it is on screen. */
async function show(id, level) {
  if (!play) return false; const mine = (play.token = {});
  wait.classList.remove('off'); wait.setAttribute('aria-label', t('loading')); play.id = id; play.level = level;
  try {
    stage ??= new Stage(canvas, audio); stage.quality = pref.quality; stage.levelN = level; stage.onPaw = null;
    await new Promise((r) => setTimeout(r, 320)); if (!play || play.token !== mine) return false;
    if (!(await stage.load(SCENES[ids.indexOf(id)].cls))) return false;
  } catch (e) { if (play?.token === mine) { console.error(e); const gl = canvas.getContext('webgl2'); leave(); toast(t(gl ? 'failed' : 'noWebgl')); } return false; }
  if (!play || play.token !== mine) return false;
  audio.play(id, level); wait.classList.add('off'); const [n, d] = t('scenes')[id];
  if (play.demo) say(n, d, level, 9000); else say(n, t(pref.lock ? 'hintLock' : 'hintFree'), level, 5000);
  return true;
}
function setLevel(n) { if (!play) return; play.level = n; stage?.setLevel(n); audio.setLevel(n); }

async function start(id, opt = {}) {
  if (play) return; play = { demo: null, t0: performance.now(), down: 0, rot: performance.now() }; if (opt.demo) play.demo = new Demo({ ids, show, ui, get stage() { return stage; } });
  $body.classList.add('playing', 'fresh'); setTimeout(() => $body.classList.remove('fresh'), 5000); corner.hidden = false; corner.setAttribute('aria-label', t('leave'));
  if (dlg.open) dlg.close(); if (!history.state?.play) history.pushState({ play: 1 }, '');
  if (!opt.auto && document.fullscreenEnabled && !document.fullscreenElement) root.requestFullscreen({ navigationUI: 'hide' }).then(() => { if (play) play.full = true; else document.exitFullscreen().catch(() => {}); }).catch(() => {});
  keepAwake(true); play.tick = setInterval(tick, 1000); idle();
  if (play.demo) play.demo.start(ids.indexOf(id)); else await show(id, opt.level || pref.level);
}
const startDemo = () => start(ids[0], { demo: true });

/** Once a second: scene rotation and the gentle end of a session. */
function tick() {
  if (!play || play.demo || play.over) return; const now = performance.now(), el = (now - play.t0) / 1000, len = pref.session * 60;
  if (len) { const left = len - el; if (left < 50 && !play.wind) { play.wind = play.level; } if (play.wind) setLevel(Math.max(1, Math.min(play.wind, Math.ceil((left / 50) * play.wind)))); if (left <= 0) { nap(); return; } }
  if (pref.rotate && now - play.rot > pref.rotate * 60e3 && !play.wind) { play.rot = now; hop(1); }
}
function hop(d) { if (!play || play.demo) return; play.rot = performance.now(); show(ids[(ids.indexOf(play.id) + d + ids.length) % ids.length], play.level); }
function nap() {
  play.over = true; const id = play.id; play.token = null; audio.stop(); stage?.unload(); keepAwake(false); note.classList.add('off'); corner.hidden = true; $body.classList.remove('quiet');
  play.nap = h('div', { class: 'nap', role: 'dialog', 'aria-label': t('napTitle') }, h('h2', {}, t('napTitle')), h('p', {}, t('napText')), h('div', {}, btn(t('home'), leave, 'go'), btn(t('again'), () => { exit(true); start(id); }))); ui.append(play.nap); play.nap.querySelector('button').focus();
}

function leave() { if (history.state?.play) history.back(); else exit(); }
function exit(keep) {
  if (!play) return; const p = play; play = null; p.demo?.stop(); clearInterval(p.tick); p.nap?.remove(); audio.stop(); stage?.unload(); keepAwake(false); clearTimeout(idle.id);
  $body.classList.remove('playing', 'fresh', 'quiet'); corner.hidden = true; note.classList.add('off'); wait.classList.add('off'); hold(false); ui.querySelectorAll('.paw').forEach((e) => e.remove());
  if (!keep) { if (document.fullscreenElement && p.full) document.exitFullscreen().catch(() => {}); home.querySelector(`[data-scene="${p.id}"]`)?.focus({ preventScroll: true }); }
}

// Leaving takes a deliberate two-second hold, which a cat does not manage.
let holdId = 0;
function hold(on) {
  cancelAnimationFrame(holdId); corner.classList.toggle('held', on); corner.style.setProperty('--p', 0); if (!on) return; const t0 = performance.now(), need = pref.lock ? 2000 : 0;
  const f = (n) => { const k = need ? clamp((n - t0) / need, 0, 1) : 1; corner.style.setProperty('--p', k * 100); if (k >= 1) { hold(false); leave(); } else holdId = requestAnimationFrame(f); }; holdId = requestAnimationFrame(f);
}
corner.addEventListener('pointerdown', (e) => { e.preventDefault(); audio.unlock(); if (play?.demo) leave(); else hold(true); });
for (const n of ['pointerup', 'pointerleave', 'pointercancel']) corner.addEventListener(n, () => hold(false));
corner.addEventListener('keydown', (e) => { if (e.key === 'Enter' && play?.demo) leave(); });

function idle() { $body.classList.remove('quiet'); clearTimeout(idle.id); idle.id = setTimeout(() => { if (play && !play.over) $body.classList.add('quiet'); }, 2500); }
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && play) idle(); });
canvas.addEventListener('pointerdown', () => { audio.unlock(); if (play?.demo) leave(); });
for (const n of ['contextmenu', 'gesturestart', 'dragstart']) addEventListener(n, (e) => { if (play) e.preventDefault(); });
canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
canvas.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
addEventListener('popstate', () => { if (dlg.open) dlg.close(); exit(); });
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && play?.full && !(pref.lock && matchMedia('(pointer: coarse)').matches)) leave(); });
document.addEventListener('visibilitychange', () => { audio.pause(document.hidden); if (!document.hidden && play && !play.over) keepAwake(true); });

// ---- keyboard and TV remotes ---------------------------------------------
const DIR = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
function steer(dir) {
  const scope = play?.nap || (dlg.open ? dlg : home), all = [...scope.querySelectorAll('button,select,input,a')].filter((e) => e.offsetParent !== null), cur = all.includes(document.activeElement) ? document.activeElement : null;
  if (!cur) { (scope.querySelector('.tile') || all[0])?.focus(); return; } const a = cur.getBoundingClientRect(); let best = null, bs = 1e9;
  for (const e of all) { if (e === cur) continue; const b = e.getBoundingClientRect(), dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2, along = dx * dir[0] + dy * dir[1]; const gap = dir[0] ? Math.max(0, b.top - a.bottom, a.top - b.bottom) : Math.max(0, b.left - a.right, a.left - b.right), side = dir[0] ? Math.abs(dy) : Math.abs(dx); if (along < 4 || (dir[0] && gap > 0) || (dir[1] && Math.abs(dy) < a.height * 0.4)) continue; const s = along + gap * 4 + side * 0.35; if (s < bs) { bs = s; best = e; } }
  best?.focus(); best?.scrollIntoView({ block: 'nearest' });
}
addEventListener('keydown', (e) => {
  const back = ['Escape', 'GoBack', 'BrowserBack', 'XF86Back'].includes(e.key) || e.keyCode === 10009 || e.keyCode === 461;
  if (play && !play.over) {
    if (back) { e.preventDefault(); leave(); return; } if (play.demo) { if (!e.repeat && e.key !== 'Tab') leave(); return; }
    if (pref.lock) { if (!e.ctrlKey && !e.metaKey && !e.altKey) e.preventDefault(); return; }
    if (/^[1-5]$/.test(e.key)) { setLevel(+e.key); play.wind = 0; pref.level = +e.key; save(); say(t('scenes')[play.id][0], '', +e.key, 2500); } else if (e.key === 'ArrowRight') hop(1); else if (e.key === 'ArrowLeft') hop(-1); else if (e.key === 'm') { audio.muted = !audio.muted; audio.apply(); } else if (e.key === 'f') toggleFull(); return;
  }
  if (back && play?.over) { leave(); return; }
  if (DIR[e.key] && !(e.target.matches?.('input') && DIR[e.key][0]) && !e.target.matches?.('select')) { e.preventDefault(); steer(DIR[e.key]); }
});

// ---- the red dot that lives on the home screen ----------------------------
const dot = h('div', { class: 'dot', 'aria-hidden': 'true' });
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let x = innerWidth * 0.5, y = innerHeight * 0.7, gx = x, gy = y, next = 0, last = 0;
  const run = (n) => {
    requestAnimationFrame(run); if (play || dlg.open) { dot.hidden = true; return; } dot.hidden = false; const dt = Math.min(0.05, (n - last) / 1000); last = n;
    if (n > next) { const f = home.querySelector('.tile:hover,.tile:focus-visible') || home.querySelectorAll('.tile')[Math.floor(rand(ids.length))], b = f.getBoundingClientRect(); gx = b.left + b.width * rand(0.15, 0.85); gy = b.top + b.height * rand(0.12, 0.62); next = n + rand(500, 2600); }
    const k = 1 - Math.exp(-7 * dt); x += (gx - x) * k; y += (gy - y) * k; dot.style.transform = `translate(${x + Math.sin(n / 90) * 1.5}px,${y + Math.cos(n / 70) * 1.5}px)`;
  }; requestAnimationFrame(run);
}

relabel(); ui.append(dlg, wait, note, corner, dot);
if (q.get('demo') === '1') start(ids[0], { demo: true, auto: true }); else if (ids.includes(q.get('scene'))) start(q.get('scene'), { auto: true });

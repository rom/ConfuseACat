/** Tiny element builder. Text only ever goes in as text, never as markup. */
export function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) { if (v == null) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v); }
  e.append(...kids.flat(Infinity).filter((k) => k != null && k !== false)); return e;
}
const NS = 'http://www.w3.org/2000/svg';
export function svg(box, cls, ...d) { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', box); if (cls) s.setAttribute('class', cls); s.setAttribute('aria-hidden', 'true'); for (const x of d) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', x); s.append(p); } return s; }
export const pawSvg = () => svg('0 0 100 100', 'paw', 'M50 47c15 0 27 17 27 31c0 10-9 13-16 11c-7-2-15-2-22 0c-7 2-16-1-16-11c0-14 12-31 27-31z', 'M34 8c7-1 12 7 13 17c1 9-3 16-9 16c-7 1-12-7-13-16c-1-10 3-17 9-17z', 'M66 8c6 0 10 7 9 17c-1 9-6 17-13 16c-6 0-10-7-9-16c1-10 6-18 13-17z', 'M12 33c6-3 13 2 17 10c3 8 2 15-4 18c-6 2-13-3-16-11c-3-7-2-14 3-17z', 'M88 33c5 3 6 10 3 17c-3 8-10 13-16 11c-6-3-7-10-4-18c4-8 11-13 17-10z');

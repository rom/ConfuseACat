import en from './en.js'; import sv from './sv.js'; import nb from './nb.js'; import da from './da.js'; import fi from './fi.js';
import de from './de.js'; import fr from './fr.js'; import es from './es.js'; import it from './it.js'; import ja from './ja.js';

export const LANGS = [['en', 'English', 'gb'], ['sv', 'Svenska', 'se'], ['nb', 'Norsk', 'no'], ['da', 'Dansk', 'dk'], ['fi', 'Suomi', 'fi'], ['de', 'Deutsch', 'de'], ['fr', 'Français', 'fr'], ['es', 'Español', 'es'], ['it', 'Italiano', 'it'], ['ja', '日本語', 'jp']];
export const DICT = { en, sv, nb, da, fi, de, fr, es, it, ja };
let cur = en;
export const setLang = (l) => { cur = DICT[l] || en; };
export const t = (k, v) => { let s = cur[k] ?? en[k]; if (v) for (const n in v) s = s.replace(`{${n}}`, v[n]); return s; };
export const detect = () => { for (const l of navigator.languages || []) { const c = l.toLowerCase().split('-')[0], m = c === 'no' || c === 'nn' ? 'nb' : c; if (DICT[m]) return m; } return 'en'; };

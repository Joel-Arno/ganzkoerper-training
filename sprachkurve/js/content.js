/* Sprachkurve – Inhalte einlesen
   Die Kursinhalte stehen als kompakte Textzeilen in js/data/*.js und werden hier
   in Objekte umgewandelt. Format einer Wortzeile:
     Ziel | Deutsch | n: Notiz | ex: Satz = Übersetzung | alt: Variante; Variante | g: m/f/n/pl
     | w: falsche Antwort -> Hinweis | grp: gruppe | ff (falscher Freund) | cog (Wortverwandter)
   „a / b“ im Ziel bedeutet: beide Formen sind richtig (z. B. encantado / encantada).
   Russisch: Betonung als ' nach dem Vokal (приве'т). */
import { ruStress, stripStress } from './check.js';
import EN from './data/en.js';
import ES from './data/es.js';
import FR from './data/fr.js';
import RU from './data/ru.js';

const RAW = [EN, ES, FR, RU];

function fields(line) { return line.split(/\s+\|\s+|\s+\|$|^\|\s+/).map(s => s.trim()); }
function kv(parts) {
  const o = { flags: new Set(), w: {} };
  for (const p of parts) {
    if (!p) continue;
    const m = p.match(/^([a-z]{1,4}):\s*(.*)$/s);
    if (!m) { o.flags.add(p); continue; }
    const [, k, v] = m;
    if (k === 'w') { const [x, h] = v.split(/\s*->\s*/); o.w[x] = h || ''; }
    else o[k] = v;
  }
  return o;
}
const fixRu = (lang, s) => (lang === 'ru' && s ? ruStress(s) : s);
const lines = txt => String(txt || '').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));

function inferGender(lang, t) {
  const s = t.toLowerCase();
  if (lang === 'es') {
    if (/^(el|un) /.test(s)) return 'm';
    if (/^(la|una) /.test(s)) return 'f';
    if (/^(los|las) /.test(s)) return 'pl';
  }
  if (lang === 'fr') {
    if (/^(le|un) /.test(s)) return 'm';
    if (/^(la|une) /.test(s)) return 'f';
    if (/^les /.test(s)) return 'pl';
  }
  return null;
}

function parseExample(lang, v) {
  if (!v) return null;
  const [s, tr] = v.split(/\s+=\s+/);
  return [fixRu(lang, s), tr || ''];
}

function parseItems(lang, unit, txt, seen) {
  const out = [];
  for (const line of lines(txt)) {
    const [t0, de, ...rest] = fields(line);
    if (!t0 || de == null) continue;
    const o = kv(rest);
    const t = fixRu(lang, t0);
    const answers = t.includes(' / ') ? [t, ...t.split(' / ')] : [t];
    if (o.alt) answers.push(...o.alt.split(/\s*;\s*/).map(x => fixRu(lang, x)));
    let base = lang + ':' + stripStress(t0.replace(/'/g, lang === 'ru' ? '' : "'")).toLowerCase();
    let id = base, k = 2;
    while (seen.has(id)) id = base + '~' + k++;
    seen.add(id);
    const g = o.g || inferGender(lang, t);
    const wrong = {};
    for (const [x, h] of Object.entries(o.w)) wrong[fixRu(lang, x)] = h;
    out.push({
      id, lang, unit: unit.id, t, ans: answers, de,
      n: o.n || '', ex: parseExample(lang, o.ex), g,
      ff: o.flags.has('ff'), cog: o.flags.has('cog'),
      grp: o.grp || unit.grp || null,
      wrong,
      chunk: /\s/.test(stripStress(t).replace(/^(el|la|los|las|un|una|le|les|the|a|an|to) /i, '')),
    });
  }
  return out;
}

function parseExercises(lang, txt) {
  const out = [];
  for (const line of lines(txt)) {
    const m = line.match(/^(mc|type|tiles):\s*(.*)$/);
    if (!m) continue;
    const [prompt, answer, ...rest] = fields(m[2]);
    const o = kv(rest);
    const wrong = {};
    for (const [x, h] of Object.entries(o.w)) wrong[fixRu(lang, x)] = h;
    const ex = {
      type: m[1], prompt: m[1] === 'tiles' ? prompt : fixRu(lang, prompt),
      ans: String(answer).split(/\s*;\s*/).map(a => fixRu(lang, a)),
      opt: o.opt ? o.opt.split(/\s*;\s*/).map(a => fixRu(lang, a)) : [],
      h: o.h || '', de: o.de || '', wrong,
    };
    out.push(ex);
  }
  return out;
}

function parseText(lang, t) {
  const sentences = lines(t.lines).map(l => {
    const [s, tr] = l.split(/\s+=\s+/);
    return [fixRu(lang, s), tr || ''];
  });
  const questions = lines(t.q).map(l => {
    const [q, a, ...rest] = fields(l);
    const o = kv(rest);
    return { q: fixRu(lang, q), a: fixRu(lang, a), opt: (o.opt || '').split(/\s*;\s*/).filter(Boolean).map(x => fixRu(lang, x)) };
  });
  return { id: lang + ':text:' + t.id, lang, title: fixRu(lang, t.title), de: t.de || '', after: t.after || null, sentences, questions };
}

function parsePairs(lang, txt) {
  const contrasts = new Map();
  for (const line of lines(txt)) {
    const [a, b, label] = fields(line);
    if (!a || !b) continue;
    const split = s => { const m = s.match(/^(.*?)\s*\((.*)\)$/); return m ? [fixRu(lang, m[1]), m[2]] : [fixRu(lang, s), '']; };
    const key = label || 'Kontrast';
    if (!contrasts.has(key)) contrasts.set(key, { id: lang + ':mp:' + key, label: key, pairs: [] });
    contrasts.get(key).pairs.push([split(a), split(b)]);
  }
  return [...contrasts.values()];
}

function parseLetters(lang, groups, seen) {
  const out = [];
  for (const g of groups || []) {
    for (const line of lines(g.letters)) {
      const [letter, sound, desc, example] = fields(line);
      const ex = parseExample(lang, example);
      const id = lang + ':abc:' + letter.split(' ')[0];
      seen.add(id);
      out.push({ id, lang, unit: '_abc', kind: 'letter', t: letter, sound, desc: desc || '', ex, group: g.title });
    }
  }
  return out;
}

export function buildCourse(raw) {
  const lang = raw.code;
  const seen = new Set();
  const course = {
    code: lang, name: raw.name, native: raw.native, level: raw.level, tts: raw.tts, ttsAlt: raw.ttsAlt || [],
    accents: raw.accents || '', intro: raw.intro || '', newPerDay: raw.newPerDay || 4,
    units: [], items: [], byId: new Map(), grammar: new Map(), texts: [], contrasts: [], letters: [],
    alphabetGroups: (raw.alphabet || []).map(g => ({ title: g.title, note: g.note || '' })),
    falseFriendsNote: raw.falseFriendsNote || '',
  };
  course.letters = parseLetters(lang, raw.alphabet, seen);
  for (const L of course.letters) course.byId.set(L.id, L);
  for (const u of raw.units) {
    const unit = { id: u.id, title: u.title, de: u.de || '', grp: u.grp || null, grammar: u.grammar || null, items: [] };
    unit.items = parseItems(lang, unit, u.items, seen);
    course.units.push(unit);
    for (const it of unit.items) { course.items.push(it); course.byId.set(it.id, it); }
  }
  for (const [gid, g] of Object.entries(raw.grammar || {})) {
    course.grammar.set(lang + ':g:' + gid, {
      id: lang + ':g:' + gid, key: gid, lang, title: fixRu(lang, g.title), unit: g.unit || null,
      explain: fixRu(lang, g.explain || ''),
      examples: lines(g.examples).map(l => { const [s, tr] = l.split(/\s+=\s+/); return [fixRu(lang, s), tr || '']; }),
      ex: parseExercises(lang, g.ex),
    });
  }
  course.texts = (raw.texts || []).map(t => parseText(lang, t));
  course.contrasts = parsePairs(lang, raw.pairs);
  // Glossar für das Antippen von Wörtern in Texten
  course.gloss = new Map();
  const addGloss = (w, it) => {
    const k = stripStress(w).toLowerCase().replace(/ё/g, 'е');
    if (k && !course.gloss.has(k)) course.gloss.set(k, it);
  };
  for (const it of course.items) {
    for (const a of it.ans) {
      const plain = a.replace(/^(el|la|los|las|un|una|le|les|l'|the|a|an|to)\s*/i, '');
      addGloss(plain, it);
    }
  }
  for (const [w, de] of Object.entries(raw.gloss || {})) addGloss(fixRu(lang, w), { t: fixRu(lang, w), de, gloss: true });
  return course;
}

export const COURSES = {};
for (const r of RAW) COURSES[r.code] = buildCourse(r);
export const LANG_ORDER = ['en', 'es', 'fr', 'ru'];

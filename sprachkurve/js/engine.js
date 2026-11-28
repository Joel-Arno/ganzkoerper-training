/* Sprachkurve – Lernlogik ohne Oberfläche
   Ein einziger Taktgeber (FSRS-6) für alle Lernarten: Die Lernart bestimmt nur, WIE eine
   fällige Karte gezeigt wird – WAS und WANN entscheidet der Algorithmus. */
import * as F from './fsrs.js';
import { COURSES, LANG_ORDER } from './content.js';

export { COURSES, LANG_ORDER };
export const STORAGE_KEY = 'sprachkurve.v1';
export const SCHEMA = 1;
export const METHODS = ['flash', 'mc', 'type', 'listen', 'speak', 'grammar'];
export const METHOD_LABEL = {
  flash: 'Karteikarten', mc: 'Auswahl-Quiz', type: 'Eintippen', listen: 'Hören', speak: 'Sprechen', grammar: 'Grammatik',
};
export const SKILLS = ['vocab', 'write', 'listen', 'speak', 'grammar', 'read'];
export const SKILL_LABEL = { vocab: 'Wortschatz', write: 'Schreiben', listen: 'Hören', speak: 'Sprechen', grammar: 'Grammatik', read: 'Lesen' };
const SEC_PER_CARD = 9;
const LEECH_LAPSES = 8;
const MAX_LOG = 40000; // ca. 1,4 MB – genug für viele Monate, localStorage hat ~5 MB

export function defaultData() {
  const lang = (n, on = true) => ({ on, newPerDay: n, methods: METHODS.slice(), focus: null });
  return {
    v: SCHEMA,
    created: Date.now(),
    settings: {
      onboarded: false,
      goalMin: 10,
      langs: { en: lang(5), es: lang(4), fr: lang(4), ru: lang(3) },
      retention: 0.9,
      maxIvl: { en: 36500, es: 365, fr: 365, ru: 365 },
      flip4: false,
      strictArticle: true,
      autoplay: true,
      rate: 1,
      slowRate: 0.75,
      voices: {},
      variant: { en: 'en-GB', es: 'es-ES', fr: 'fr-FR', ru: 'ru-RU' },
      asr: false,
      cyrKeypad: true,
      translit: true,
      restDays: [],
      lastBackupAt: 0,
      backupNagAt: 0,
    },
    cards: {},
    intro: {},
    log: [],
    cid: [],
    days: {},
    lessons: {},
    texts: {},
    mp: {},
    alphaSkip: {},
  };
}

export function migrate(d) {
  const base = defaultData();
  if (!d || typeof d !== 'object') return base;
  const out = Object.assign(base, d);
  out.settings = Object.assign(base.settings, d.settings || {});
  for (const k of LANG_ORDER) {
    out.settings.langs[k] = Object.assign(defaultData().settings.langs[k], (d.settings && d.settings.langs && d.settings.langs[k]) || {});
    if (!Array.isArray(out.settings.langs[k].methods)) out.settings.langs[k].methods = METHODS.slice();
  }
  out.settings.maxIvl = Object.assign(defaultData().settings.maxIvl, (d.settings && d.settings.maxIvl) || {});
  out.settings.variant = Object.assign(defaultData().settings.variant, (d.settings && d.settings.variant) || {});
  for (const k of ['cards', 'intro', 'days', 'lessons', 'texts', 'mp', 'alphaSkip']) if (!out[k] || typeof out[k] !== 'object') out[k] = {};
  if (!Array.isArray(out.log)) out.log = [];
  if (!Array.isArray(out.cid)) out.cid = [];
  out.v = SCHEMA;
  return out;
}

/* ---------- Hilfen ---------- */
export const today = (now = Date.now()) => F.dayIndex(now);
export const todayKey = (now = Date.now()) => F.dayKey(F.dayIndex(now));
export function dayStats(data, now = Date.now()) {
  const k = todayKey(now);
  if (!data.days[k]) data.days[k] = { sec: 0, n: 0, ok: 0, nw: {}, sk: {}, ls: {} };
  return data.days[k];
}
export function addTime(data, lang, skill, sec, now = Date.now()) {
  if (!(sec > 0)) return;
  const d = dayStats(data, now);
  d.sec += sec;
  d.sk[skill] = (d.sk[skill] || 0) + sec;
  d.ls[lang] = (d.ls[lang] || 0) + sec;
}
const langOf = cardId => cardId.slice(0, 2);
export const itemIdOf = cardId => cardId.slice(0, cardId.lastIndexOf('#'));
export const kindOf = cardId => cardId.slice(cardId.lastIndexOf('#') + 1);
export function fsrsOpts(data, lang) {
  return { retention: data.settings.retention, maxInterval: data.settings.maxIvl[lang] || 36500 };
}
export function shuffle(a, rand = Math.random) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function weighted(options, rand = Math.random) {
  const total = options.reduce((s, o) => s + o[1], 0);
  let r = rand() * total;
  for (const [v, w] of options) { if ((r -= w) <= 0) return v; }
  return options.length ? options[options.length - 1][0] : null;
}

/* ---------- Karten anlegen und freischalten ---------- */
function ensureCard(data, id, dueAt) {
  if (!data.cards[id]) { const c = F.newCard(); c.due = dueAt || 0; data.cards[id] = c; }
  return data.cards[id];
}

// Russisch: Alphabetphase abgeschlossen?
export function alphabetDone(data, lang) {
  const course = COURSES[lang];
  if (!course.letters.length || data.alphaSkip[lang]) return true;
  const total = course.letters.length;
  let ok = 0;
  for (const L of course.letters) {
    const c = data.cards[L.id + '#lr'];
    if (c && c.s === F.State.Review && c.reps >= 3) ok++;
  }
  return ok >= Math.ceil(total * 0.9) && course.letters.every(L => data.intro[L.id]);
}
export function alphabetProgress(data, lang) {
  const course = COURSES[lang];
  const introduced = course.letters.filter(L => data.intro[L.id]).length;
  let ok = 0;
  for (const L of course.letters) { const c = data.cards[L.id + '#lr']; if (c && c.s === F.State.Review && c.reps >= 3) ok++; }
  return { introduced, ok, total: course.letters.length };
}

// Produktive Karte nach dem ersten erfolgreichen rezeptiven Review an einem späteren Tag,
// Lückensatz, sobald die Bedeutung stabil sitzt (S ≥ 7 Tage)
export function unlockCards(data, lang, now = Date.now()) {
  const course = COURSES[lang];
  const t = today(now);
  const tomorrow = F.dayStart(t + 1);
  let created = 0;
  for (const it of [...course.letters, ...course.items]) {
    const introAt = data.intro[it.id];
    if (!introAt) continue;
    const recId = it.id + (it.kind === 'letter' ? '#lr' : '#r');
    const prodId = it.id + (it.kind === 'letter' ? '#lp' : '#p');
    const rec = data.cards[recId];
    if (!rec || rec.S == null) continue;
    if (!data.cards[prodId] && rec.s === F.State.Review && F.dayIndex(rec.last) > F.dayIndex(introAt)) {
      ensureCard(data, prodId, tomorrow); created++;
    }
    if (it.kind !== 'letter' && it.ex && !data.cards[it.id + '#c'] && rec.S >= 7 && clozeFor(it)) {
      ensureCard(data, it.id + '#c', tomorrow); created++;
    }
  }
  return created;
}

// Lückensatz aus dem Beispielsatz bauen, wenn das Zielwort darin vorkommt
export function clozeFor(it) {
  if (!it.ex) return null;
  const sentence = it.ex[0];
  const forms = it.ans.map(a => a.replace(/\s*…\s*/g, ' ').trim().replace(/^(el|la|los|las|un|una|le|les|the|a|an|to)\s+/i, '')).filter(a => a.length >= 2);
  const plain = s => s.normalize('NFD').replace(/́/g, '').normalize('NFC').toLowerCase();
  const ps = plain(sentence);
  for (const f of forms.sort((a, b) => b.length - a.length)) {
    const pf = plain(f);
    const i = ps.indexOf(pf);
    if (i >= 0) {
      // Position im Originalsatz finden (Betonungszeichen verschieben Indizes)
      const chars = [...sentence.normalize('NFC')];
      let plainPos = 0, start = -1, end = -1;
      for (let k = 0; k <= chars.length; k++) {
        if (plainPos === i && start < 0) start = k;
        if (plainPos === i + pf.length && end < 0) { end = k; break; }
        if (k < chars.length && chars[k] !== '́') plainPos += plain(chars[k]).length;
      }
      if (start < 0 || end < 0) continue;
      // Betonungszeichen direkt nach dem Wort mitnehmen
      while (chars[end] === '́') end++;
      return { before: chars.slice(0, start).join(''), answer: chars.slice(start, end).join(''), after: chars.slice(end).join(''), de: it.ex[1] };
    }
  }
  return null;
}

/* ---------- Neue Einträge ---------- */
export function newLimit(data, lang) { return data.settings.langs[lang].newPerDay; }
export function newToday(data, lang, now = Date.now()) { return dayStats(data, now).nw[lang] || 0; }

export function reviewBudget(data) { return Math.round(data.settings.goalMin * 60 / SEC_PER_CARD); }

// Rückstau: neue Einträge pausieren, wenn zu viel fällig ist oder die Behaltensrate einbricht.
// Das Zeitbudget wird nach dem Anteil der neuen Wörter auf die Sprachen verteilt.
export function newPaused(data, lang, now = Date.now()) {
  const active = LANG_ORDER.filter(L => data.settings.langs[L].on);
  const total = active.reduce((a, L) => a + Math.max(1, data.settings.langs[L].newPerDay), 0) || 1;
  const share = Math.max(1, data.settings.langs[lang].newPerDay) / total;
  const limit = Math.max(30, Math.round(reviewBudget(data) * 1.5 * share));
  const due = dueCards(data, lang, now).length;
  if (due > limit) return { paused: true, reason: `${due} Wiederholungen sind fällig – erst den Rückstau abbauen, dann kommen wieder neue Wörter. Mehr Zeit pro Tag oder weniger neue Wörter helfen dauerhaft.` };
  const r = retention(data, lang, now, 7);
  if (r.n >= 25 && r.rate < 0.8) return { paused: true, reason: `Deine Trefferquote der letzten 7 Tage liegt bei ${Math.round(r.rate * 100)} %. Neue Wörter pausieren, bis die Wiederholungen wieder sitzen.` };
  return { paused: false };
}

export function nextNewItems(data, lang, count, now = Date.now(), exclude = new Set()) {
  const course = COURSES[lang];
  const out = [];
  if (count <= 0) return out;
  // Russisch: zuerst das Alphabet
  if (course.letters.length && !alphabetDone(data, lang)) {
    const letters = course.letters.filter(L => !data.intro[L.id] && !exclude.has(L.id));
    const introducedToday = Object.entries(data.intro).filter(([id, ts]) => id.startsWith(lang + ':abc:') && today(ts) === today(now)).length;
    const room = Math.max(0, 8 - introducedToday);
    return letters.slice(0, Math.min(room, Math.max(count, 6)));
  }
  const grpToday = {};
  for (const [id, ts] of Object.entries(data.intro)) {
    if (!id.startsWith(lang + ':') || today(ts) !== today(now)) continue;
    const it = course.byId.get(id);
    if (it && it.grp) grpToday[it.grp] = (grpToday[it.grp] || 0) + 1;
  }
  const focus = data.settings.langs[lang].focus;
  let units = course.units.filter(u => u.items.some(it => !data.intro[it.id] && !exclude.has(it.id)));
  if (focus) units = [...units.filter(u => u.id === focus), ...units.filter(u => u.id !== focus)];
  const windowUnits = units.slice(0, 2);
  for (const u of windowUnits) {
    for (const it of u.items) {
      if (out.length >= count) return out;
      if (data.intro[it.id] || exclude.has(it.id)) continue;
      if (it.grp && (grpToday[it.grp] || 0) >= 2) continue; // enge Bedeutungsgruppen verteilen
      out.push(it);
      if (it.grp) grpToday[it.grp] = (grpToday[it.grp] || 0) + 1;
    }
  }
  return out;
}

export function introduce(data, item, now = Date.now(), { known = false } = {}) {
  data.intro[item.id] = now;
  const ds = dayStats(data, now);
  if (!known) ds.nw[item.lang] = (ds.nw[item.lang] || 0) + 1;
  const recId = item.id + (item.kind === 'letter' ? '#lr' : '#r');
  ensureCard(data, recId, now);
  if (known) {
    applyGrade(data, recId, F.Grade.Easy, now, { dur: 0, fmt: 'known' });
    ensureCard(data, item.id + (item.kind === 'letter' ? '#lp' : '#p'), F.dayStart(today(now) + 1));
  }
  return recId;
}

/* ---------- Fällige Karten ---------- */
export function dueCards(data, lang, now = Date.now()) {
  const t = today(now);
  const out = [];
  const prefix = lang + ':';
  for (const [id, c] of Object.entries(data.cards)) {
    if (!id.startsWith(prefix) || c.sus || c.due > now) continue;
    if (c.s === F.State.New && kindOf(id) === 'r' && !data.intro[itemIdOf(id)]) continue;
    // Geschwisterkarten nie am selben Tag (außer die Karte lernt gerade selbst)
    if (c.s !== F.State.Learning && c.s !== F.State.Relearning) {
      const base = itemIdOf(id), kind = kindOf(id);
      const sibs = kind === 'g' ? [] : (kind === 'lr' || kind === 'lp') ? ['lr', 'lp'] : ['r', 'p', 'c'];
      let blocked = false;
      for (const s of sibs) {
        if (s === kind) continue;
        const sc = data.cards[base + '#' + s];
        if (sc && sc.last != null && F.dayIndex(sc.last) === t) { blocked = true; break; }
      }
      if (blocked) continue;
    }
    out.push(id);
  }
  return out;
}

export function chooseFormat(cardId, methods, rand = Math.random, opts = {}) {
  const k = kindOf(cardId);
  const m = new Set(methods);
  const o = [];
  if (k === 'r') {
    if (m.has('flash')) o.push(['flip-r', 2]);
    if (m.has('mc')) o.push(['mc-r', 3]);
    if (m.has('listen') && opts.tts !== false) o.push(['listen', 2]);
  } else if (k === 'p') {
    if (m.has('type')) o.push(['type-p', 3]);
    if (m.has('speak')) o.push(['speak-p', 1.2]);
    if (m.has('flash')) o.push(['flip-p', 1.5]);
  } else if (k === 'c') {
    if (m.has('type')) o.push(['type-c', 3]);
    if (m.has('flash')) o.push(['flip-c', 1]);
  } else if (k === 'lr' || k === 'lp') {
    if (m.size) o.push(['mc-l', 1]);
  } else if (k === 'g') {
    if (m.has('grammar')) o.push(['gram', 1]);
  }
  return o.length ? weighted(o, rand) : null;
}

/* Sitzung zusammenstellen.
   Ablauf: Aufwärmen mit gut abrufbaren fälligen Karten → gemischte Wiederholungen
   (bei Kappung die am stärksten gefährdeten zuerst) → neue Einträge → Abschluss mit einer leichten Karte */
export function buildSession(data, lang, { size = 'normal', methods, now = Date.now(), rand = Math.random, tts = true } = {}) {
  unlockCards(data, lang, now);
  const ms = methods || data.settings.langs[lang].methods;
  const due = dueCards(data, lang, now);
  const skipped = {};
  const entries = [];
  for (const id of due) {
    const fmt = chooseFormat(id, ms, rand, { tts });
    if (!fmt) { const k = kindOf(id); skipped[k] = (skipped[k] || 0) + 1; continue; }
    const c = data.cards[id];
    entries.push({ type: 'card', id, fmt, R: c.s === F.State.New ? 0.5 : F.retrievability(c, now), learning: c.s === F.State.Learning || c.s === F.State.Relearning });
  }
  const cap = size === 'quick' ? 10 : Math.max(15, Math.round(data.settings.goalMin * 60 / SEC_PER_CARD));
  const learning = entries.filter(e => e.learning);
  let rest = entries.filter(e => !e.learning).sort((a, b) => a.R - b.R);
  const backlog = Math.max(0, learning.length + rest.length - cap);
  rest = rest.slice(0, Math.max(0, cap - learning.length));
  let reviews = shuffle([...learning, ...rest], rand);
  // Aufwärmen: 3 Karten mit hoher Abrufwahrscheinlichkeit nach vorn, eine ans Ende
  const byR = reviews.filter(e => !e.learning && e.R > 0).sort((a, b) => b.R - a.R);
  const warm = byR.slice(0, 3), last = byR[3];
  reviews = [...warm, ...reviews.filter(e => !warm.includes(e) && e !== last)];

  let news = [];
  const paused = newPaused(data, lang, now);
  if (!paused.paused) {
    const room = Math.max(0, newLimit(data, lang) - newToday(data, lang, now));
    const n = size === 'quick' ? Math.min(2, room) : room;
    const letterPhase = COURSES[lang].letters.length && !alphabetDone(data, lang);
    news = nextNewItems(data, lang, letterPhase ? (size === 'quick' ? 3 : 8) : n, now).map(it => ({ type: 'intro', id: it.id }));
  }
  const queue = [...reviews, ...news];
  if (last) queue.push(last);
  return { lang, queue, skipped, backlog, paused, methods: ms };
}

/* ---------- Bewertung anwenden ---------- */
export function applyGrade(data, cardId, G, now = Date.now(), { dur = 0, fmt = '', skill = 'vocab' } = {}) {
  const lang = langOf(cardId);
  const card = data.cards[cardId] || F.newCard();
  const res = F.review(card, G, now, fsrsOpts(data, lang));
  const c = res.card;
  c.S = Math.round(c.S * 1e4) / 1e4;
  c.D = Math.round(c.D * 1e4) / 1e4;
  if (c.lapses >= LEECH_LAPSES && G === 1) c.sus = 'leech';
  data.cards[cardId] = c;
  data.log.push([Math.round(now / 1000), cardIndex(data, cardId), G, res.elapsed, Math.round(dur / 100), fmt]);
  if (data.log.length > MAX_LOG) data.log.splice(0, data.log.length - MAX_LOG);
  if (fmt !== 'known') {
    const ds = dayStats(data, now);
    ds.n += 1;
    if (G > 1) ds.ok += 1;
    addTime(data, lang, skill, Math.min(60, dur / 1000), now);
  }
  return res;
}

export function skillOfFormat(fmt) {
  if (fmt === 'type-p' || fmt === 'type-c') return 'write';
  if (fmt === 'listen') return 'listen';
  if (fmt === 'speak-p') return 'speak';
  if (fmt === 'gram') return 'grammar';
  return 'vocab';
}

// Protokoll kompakt halten: Karten-IDs stehen einmal in data.cid, das Protokoll speichert nur den Index
export function cardIndex(data, cardId) {
  if (!data._cidMap || data._cidMap.size !== data.cid.length) data._cidMap = new Map(data.cid.map((id, i) => [id, i]));
  let i = data._cidMap.get(cardId);
  if (i == null) { i = data.cid.length; data.cid.push(cardId); data._cidMap.set(cardId, i); }
  return i;
}
export function logCardId(data, e) { return typeof e[1] === 'number' ? data.cid[e[1]] : e[1]; }

/* ---------- Statistik ---------- */
export function retention(data, lang, now = Date.now(), days = 30) {
  const since = Math.round(now / 1000) - days * 86400;
  let n = 0, ok = 0;
  for (let i = data.log.length - 1; i >= 0; i--) {
    const e = data.log[i];
    if (e[0] < since) break;
    if (lang && !String(logCardId(data, e)).startsWith(lang + ':')) continue;
    if (e[3] < 1 || e[5] === 'known') continue; // nur echte Wiederholungen nach mindestens einem Tag
    n++; if (e[2] > 1) ok++;
  }
  return { n, ok, rate: n ? ok / n : null };
}

export function langStats(data, lang, now = Date.now()) {
  const course = COURSES[lang];
  let introduced = 0, mature = 0, sumR = 0, cards = 0, leeches = 0;
  for (const it of course.items) if (data.intro[it.id]) introduced++;
  const prefix = lang + ':';
  for (const [id, c] of Object.entries(data.cards)) {
    if (!id.startsWith(prefix)) continue;
    cards++;
    if (c.sus === 'leech') leeches++;
    const k = kindOf(id);
    if (k === 'r') { sumR += F.retrievability(c, now); if (c.S >= 21) mature++; }
  }
  const t = today(now);
  const forecast = new Array(7).fill(0);
  for (const [id, c] of Object.entries(data.cards)) {
    if (!id.startsWith(prefix) || c.sus || c.s === F.State.New) continue;
    const d = Math.max(0, F.dayIndex(c.due) - t);
    if (d < 7) forecast[d]++;
  }
  return {
    introduced, total: course.items.length, mature, recall: Math.round(sumR), cards, leeches,
    due: dueCards(data, lang, now).length, forecast, ret: retention(data, lang, now, 30),
  };
}

export function unitProgress(data, lang) {
  return COURSES[lang].units.map(u => {
    const n = u.items.length;
    const done = u.items.filter(it => data.intro[it.id]).length;
    return { id: u.id, title: u.title, n, done };
  });
}

/* Streak: jeder Tag mit mindestens 10 Wiederholungen oder 2 Minuten zählt (entkoppelt
   vom Tagesziel). Geplante Ruhetage unterbrechen nicht; pro 7 Tage am Stück gibt es
   einen Joker (max. 2), der einen verpassten Tag überbrückt. */
export function isActiveDay(d) { return !!d && (d.n >= 10 || d.sec >= 120); }
export function streakInfo(data, now = Date.now()) {
  const t = today(now);
  const keys = Object.keys(data.days).filter(k => isActiveDay(data.days[k])).sort();
  if (!keys.length) return { streak: 0, freezes: 0, todayDone: false, best: 0 };
  const idxOf = k => Math.round(Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)) / 86400000);
  const first = idxOf(keys[0]);
  const rest = new Set(data.settings.restDays || []);
  let streak = 0, run = 0, freezes = 0, best = 0;
  for (let i = first; i <= t; i++) {
    const d = data.days[F.dayKey(i)];
    if (isActiveDay(d)) {
      streak++; run++;
      if (run % 7 === 0 && freezes < 2) freezes++;
    } else if (i === t) {
      // heute noch offen
    } else if (rest.has(new Date(F.dayStart(i)).getDay())) {
      // geplanter Ruhetag
    } else if (freezes > 0 && streak > 0) {
      freezes--;
    } else {
      streak = 0; run = 0;
    }
    best = Math.max(best, streak);
  }
  return { streak, freezes, todayDone: isActiveDay(data.days[F.dayKey(t)]), best };
}
export function consistency(data, now = Date.now(), n = 30) {
  const t = today(now);
  let active = 0;
  for (let i = t - n + 1; i <= t; i++) if (isActiveDay(data.days[F.dayKey(i)])) active++;
  return { active, n };
}
export function lastDays(data, now = Date.now(), n = 30) {
  const t = today(now);
  const out = [];
  for (let i = t - n + 1; i <= t; i++) {
    const d = data.days[F.dayKey(i)];
    out.push({ key: F.dayKey(i), idx: i, sec: d ? d.sec : 0, n: d ? d.n : 0, active: isActiveDay(d) });
  }
  return out;
}
export function weekSkills(data, now = Date.now()) {
  const t = today(now);
  const s = {};
  for (const k of SKILLS) s[k] = 0;
  for (let i = t - 6; i <= t; i++) {
    const d = data.days[F.dayKey(i)];
    if (!d) continue;
    for (const k of SKILLS) s[k] += (d.sk && d.sk[k]) || 0;
  }
  return s;
}

// Grammatik-Lektionen, die zu bereits eingeführten Einheiten gehören
export function availableLessons(data, lang) {
  const course = COURSES[lang];
  const out = [];
  for (const u of course.units) {
    const started = u.items.some(it => data.intro[it.id]);
    for (const g of course.grammar.values()) {
      if (g.unit === u.id) out.push({ lesson: g, unlocked: started || !!data.lessons[g.id], done: !!data.lessons[g.id] });
    }
  }
  for (const g of course.grammar.values()) if (!g.unit) out.push({ lesson: g, unlocked: true, done: !!data.lessons[g.id] });
  return out;
}

export function finishLesson(data, lessonId, score, now = Date.now()) {
  data.lessons[lessonId] = now;
  const id = lessonId + '#g';
  if (!data.cards[id]) {
    ensureCard(data, id, now);
    const G = score >= 0.8 ? 3 : score >= 0.5 ? 2 : 1;
    applyGrade(data, id, G, now, { dur: 0, fmt: 'lesson', skill: 'grammar' });
  }
}

export function textUnlocked(data, text) {
  if (!text.after) return true;
  const course = COURSES[text.lang];
  const u = course.units.find(x => x.id === text.after);
  if (!u) return true;
  const done = u.items.filter(it => data.intro[it.id]).length;
  return done >= Math.ceil(u.items.length * 0.6);
}

export function leeches(data, lang) {
  return Object.entries(data.cards).filter(([id, c]) => id.startsWith(lang + ':') && c.sus === 'leech').map(([id]) => id);
}

/* Sprachkurve – Lernsitzung
   Bewertung (siehe Recherche-Bericht): Jeder Fehlversuch zählt als „Again“, auch wenn der
   zweite Versuch nach einem Hinweis gelingt. „Hard“ nur für Richtiges mit Makel (Akzent,
   Tippfehler, sehr langsam). Auswahl-Treffer wirken nur auf die rezeptive Karte. */
import * as E from './engine.js';
import * as F from './fsrs.js';
import { COURSES } from './content.js';
import { checkAnswer, diff, translit, norm, levenshtein } from './check.js';
import * as S from './speech.js';
import { store, save, say, hasVoice } from './store.js';
import { $, esc, attr, icon, toast, sheet } from './ui.js';

const LANG_NAME = l => COURSES[l].name;
const GENDER = { m: 'maskulin', f: 'feminin', n: 'neutrum', pl: 'Plural' };
const KEYS_RU = [
  ['й', 'ц', 'у', 'к', 'е', 'н', 'г', 'ш', 'щ', 'з', 'х'],
  ['ф', 'ы', 'в', 'а', 'п', 'р', 'о', 'л', 'д', 'ж', 'э'],
  ['я', 'ч', 'с', 'м', 'и', 'т', 'ь', 'б', 'ю', 'ё', 'ъ'],
];

const D = () => store.data;
const sess = () => store.ui.session;

/* ---------------- Start / Ende ---------------- */
export function startSession(lang, { size = 'normal' } = {}) {
  S.stop();
  const tts = S.ttsAvailable && hasVoice(lang);
  const b = E.buildSession(D(), lang, { size, tts });
  save();
  if (!b.queue.length) {
    const skippedN = Object.values(b.skipped).reduce((a, x) => a + x, 0);
    let text = 'Gerade ist nichts fällig. Komm später wieder – oder erhöhe die neuen Wörter pro Tag.';
    if (b.paused.paused) text = b.paused.reason;
    else if (skippedN) text = `${skippedN} fällige Karten passen zu keiner gewählten Lernart. Schalte z. B. „Karteikarten“ oder „Eintippen“ ein.`;
    sheet({ title: 'Alles erledigt', text, actions: [{ label: 'OK', value: true, kind: 'primary' }] });
    return;
  }
  store.ui.session = {
    lang, size, queue: b.queue, idx: 0, skipped: b.skipped, paused: b.paused, backlog: b.backlog, methods: b.methods,
    started: Date.now(), stats: { n: 0, ok: 0, nw: 0, again: 0, sec: 0 }, appear: {}, cur: null, done: false,
    medians: {},
  };
  prepare();
  store.render();
  autoplay();
}

function finish() {
  const s = sess();
  if (!s) return;
  S.stop();
  s.done = true;
  s.cur = null;
  save();
  store.render();
}

export function closeSession() {
  S.stop();
  store.ui.session = null;
  store.render();
}

/* ---------------- Vorbereiten der aktuellen Karte ---------------- */
function course() { return COURSES[sess().lang]; }
function itemFor(cardId) { return course().byId.get(E.itemIdOf(cardId)) || null; }

function distractors(item, n, field = 'de') {
  const c = course();
  const pool = (item.kind === 'letter' ? c.letters : c.items).filter(x => x.id !== item.id && x[field] && x[field] !== item[field]);
  const introduced = pool.filter(x => D().intro[x.id]);
  const same = (introduced.length >= n ? introduced : pool).filter(x => x.chunk === item.chunk);
  const base = same.length >= n ? same : (introduced.length >= n ? introduced : pool);
  const near = base.filter(x => x.unit === item.unit || x.group === item.group);
  const pick = E.shuffle(near.length >= n ? near.slice() : base.slice()).slice(0, n);
  return pick;
}

function prepare() {
  const s = sess();
  const e = s.queue[s.idx];
  const now = Date.now();
  if (!e) { s.cur = null; return; }
  if (e.type === 'intro') {
    s.cur = { kind: 'intro', item: course().byId.get(e.id), shownAt: now };
    return;
  }
  const id = e.id;
  s.appear[id] = (s.appear[id] || 0) + 1;
  const item = E.kindOf(id) === 'g' ? null : itemFor(id);
  const cur = { kind: 'card', id, fmt: e.fmt, item, phase: 'q', attempts: 0, shownAt: now, input: '' };
  const k = E.kindOf(id);
  if (e.fmt === 'mc-r' || e.fmt === 'listen') {
    const opts = [item, ...distractors(item, 3)];
    cur.options = E.shuffle(opts.map(o => ({ label: o.de, right: o.id === item.id })));
  } else if (e.fmt === 'mc-l') {
    if (k === 'lr') {
      const opts = [item, ...distractors(item, 3, 'sound')];
      cur.options = E.shuffle(opts.map(o => ({ label: o.sound, right: o.id === item.id })));
    } else {
      const opts = [item, ...distractors(item, 3, 't')];
      cur.options = E.shuffle(opts.map(o => ({ label: o.t, right: o.id === item.id })));
    }
  } else if (e.fmt === 'type-c' || e.fmt === 'flip-c') {
    cur.cloze = E.clozeFor(item);
    if (!cur.cloze) { cur.fmt = e.fmt === 'type-c' ? 'type-p' : 'flip-p'; }
  } else if (e.fmt === 'gram') {
    const lesson = course().grammar.get(E.itemIdOf(id));
    cur.lesson = lesson;
    const allowType = s.methods.includes('type');
    let pool = lesson.ex.filter(x => allowType || x.type !== 'type');
    if (!pool.length) pool = lesson.ex;
    cur.ex = pool[Math.floor(Math.random() * pool.length)];
    prepareExercise(cur, cur.ex);
  }
  if (cur.fmt === 'type-p' || cur.fmt === 'type-c' || (cur.fmt === 'gram' && cur.ex.type === 'type')) cur.typing = true;
  s.cur = cur;
}

export function prepareExercise(cur, ex) {
  if (ex.type === 'mc') cur.options = E.shuffle([ex.ans[0], ...ex.opt].map(l => ({ label: l, right: l === ex.ans[0] })));
  if (ex.type === 'tiles') {
    const words = ex.ans[0].split(/\s+/);
    const extra = ex.opt.join(' ').split(/\s+/).filter(Boolean);
    cur.tiles = E.shuffle([...words, ...extra].map((w, i) => ({ w, i })));
    cur.picked = [];
  }
}

function autoplay() {
  const s = sess();
  if (!s || !s.cur || !D().settings.autoplay) return;
  const c = s.cur;
  if (c.kind === 'intro') { playItem(c.item); return; }
  if (c.fmt === 'flip-r' || c.fmt === 'mc-r' || c.fmt === 'listen') playItem(c.item);
}

function playItem(item, slow = false) {
  if (!item) return;
  const lang = sess() ? sess().lang : item.lang;
  if (item.kind === 'letter') { if (item.ex) say(item.ex[0], lang, { slow }); return; }
  say(item.t, lang, { slow });
}

/* ---------------- Bewertung ---------------- */
function median(fmt) {
  const s = sess();
  if (s.medians[fmt] != null) return s.medians[fmt];
  const vals = [];
  const log = D().log;
  for (let i = log.length - 1; i >= 0 && vals.length < 200; i--) if (log[i][5] === fmt && log[i][4] > 0) vals.push(log[i][4] * 100);
  vals.sort((a, b) => a - b);
  s.medians[fmt] = vals.length >= 15 ? vals[Math.floor(vals.length / 2)] : null;
  return s.medians[fmt];
}
function isSlow(fmt, dur) {
  const m = median(fmt);
  return dur > 20000 && (m == null || dur > m * 2.5);
}

function grade(G, info = {}) {
  const s = sess(), cur = s.cur;
  if (cur.graded) return;
  const now = Date.now();
  const dur = Math.min(60000, now - cur.shownAt);
  cur.before = { card: Object.assign({}, D().cards[cur.id]), logLen: D().log.length };
  E.applyGrade(D(), cur.id, G, now, { dur, fmt: cur.fmt, skill: E.skillOfFormat(cur.fmt) });
  cur.graded = G;
  s.stats.n++;
  if (G > 1) s.stats.ok++; else s.stats.again++;
  s.stats.sec += dur / 1000;
  // Fehler-Rückkehr nach 5–10 anderen Karten, Lernschritte später in der Sitzung
  const c = D().cards[cur.id];
  if ((c.s === F.State.Learning || c.s === F.State.Relearning) && (s.appear[cur.id] || 0) < 3) {
    const gap = G === 1 ? 6 : 10;
    const pos = Math.min(s.queue.length, s.idx + 1 + gap);
    s.queue.splice(pos, 0, { type: 'card', id: cur.id, fmt: E.chooseFormat(cur.id, s.methods) || cur.fmt });
    cur.requeuedAt = pos;
  }
  save();
}

// „Meine Antwort war auch richtig“: Bewertung zurücknehmen, als Good werten und Variante merken
function overrideCorrect() {
  const s = sess(), cur = s.cur;
  if (!cur.graded || !cur.before) return;
  const d = D();
  d.cards[cur.id] = cur.before.card;
  d.log.length = cur.before.logLen;
  const ds = E.dayStats(d);
  ds.n = Math.max(0, ds.n - 1);
  s.stats.n--; s.stats.again--;
  if (cur.requeuedAt != null) { s.queue.splice(cur.requeuedAt, 1); cur.requeuedAt = null; }
  cur.graded = null;
  if (cur.item && cur.lastInput) {
    d.extraAns = d.extraAns || {};
    const list = d.extraAns[cur.item.id] = d.extraAns[cur.item.id] || [];
    if (!list.includes(cur.lastInput)) list.push(cur.lastInput);
  }
  grade(3);
  next();
}

function next() {
  const s = sess();
  if (!s) return;
  S.stop();
  s.idx++;
  if (s.idx >= s.queue.length) return finish();
  prepare();
  store.render();
  autoplay();
  focusInput();
}

function focusInput() {
  const el = document.getElementById('ans');
  if (el) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
}

/* ---------------- Antworten prüfen ---------------- */
function answersFor(cur) {
  const item = cur.item;
  if (cur.fmt === 'gram') return cur.ex.ans;
  if (cur.cloze && cur.fmt === 'type-c') return [cur.cloze.answer];
  const extra = (D().extraAns && D().extraAns[item.id]) || [];
  return [...item.ans, ...extra];
}
function getInput() {
  const el = document.getElementById('ans');
  if (el) return el.value;
  return sess().cur.input || '';
}

function submitTyped() {
  const s = sess(), cur = s.cur;
  const val = getInput();
  cur.input = val;
  if (cur.phase === 'retype') {
    if (norm(val, s.lang) === norm(cur.target, s.lang) || checkAnswer(val, [cur.target], s.lang).verdict !== 'wrong') next();
    else { toast('Noch nicht ganz – tippe die Lösung genau ab.'); }
    return;
  }
  if (cur.phase === 'a') return next();
  if (!val.trim()) { toast('Tippe deine Antwort – oder „Weiß nicht“.'); return; }
  const item = cur.item;
  const wrong = cur.fmt === 'gram' ? cur.ex.wrong : (item && item.wrong) || {};
  const res = checkAnswer(val, answersFor(cur), s.lang, { wrong, gender: item && item.g, strictArticle: D().settings.strictArticle });
  cur.attempts++;
  cur.res = res;
  cur.lastInput = val.trim();
  cur.target = res.target || answersFor(cur)[0];
  const dur = Date.now() - cur.shownAt;
  if (res.verdict === 'correct') {
    cur.verdict = cur.attempts > 1 ? 'second' : 'correct';
    grade(cur.attempts > 1 ? 1 : (isSlow(cur.fmt, dur) ? 2 : 3));
    cur.phase = 'a';
  } else if (res.verdict === 'minor') {
    cur.verdict = 'minor';
    const recOnly = E.kindOf(cur.id) === 'r';
    grade(cur.attempts > 1 ? 1 : (recOnly ? 3 : 2));
    cur.phase = 'a';
  } else if (res.hint && cur.attempts === 1) {
    cur.phase = 'hint';
    cur.hint = res.hint;
    store.render();
    const el = document.getElementById('ans');
    if (el) { el.value = val; focusInput(); }
    return;
  } else {
    cur.verdict = 'wrong';
    grade(1);
    cur.phase = 'retype';
    cur.input = '';
  }
  store.render();
  sayTarget(cur);
  if (cur.phase === 'retype') focusInput();
  else { const btn = document.getElementById('next-btn'); if (btn) btn.focus(); }
}

function sayTarget(cur) {
  const lang = sess().lang;
  if (cur.fmt === 'gram') {
    if (cur.ex.type !== 'tiles' && !/_{2,}/.test(cur.ex.prompt)) return;
    const full = cur.ex.type === 'tiles' ? cur.ex.ans[0] : cur.ex.prompt.replace(/_{2,}/, cur.ex.ans[0]);
    say(full.replace(/\s*\(.*?\)\s*$/, ''), lang);
  } else if (cur.cloze && (cur.fmt === 'type-c' || cur.fmt === 'flip-c')) {
    say(cur.cloze.before + cur.cloze.answer + cur.cloze.after, lang);
  } else playItem(cur.item);
}

function dontKnow() {
  const s = sess(), cur = s.cur;
  cur.attempts++;
  cur.verdict = 'wrong';
  cur.res = { verdict: 'wrong', kind: 'empty' };
  cur.target = answersFor(cur)[0];
  cur.lastInput = '';
  grade(1);
  cur.input = '';
  if (cur.typing) cur.phase = 'retype';
  else cur.phase = 'a';
  store.render();
  sayTarget(cur);
  focusInput();
}

function pickOption(i) {
  const s = sess(), cur = s.cur;
  if (cur.phase !== 'q') return;
  const o = cur.options[i];
  cur.picked = i;
  cur.phase = 'a';
  cur.verdict = o.right ? 'correct' : 'wrong';
  grade(o.right ? 3 : 1);
  store.render();
  if (cur.fmt === 'gram') sayTarget(cur);
  else if (cur.fmt === 'listen' || cur.fmt === 'mc-l' || !o.right) playItem(cur.item);
  if (o.right) {
    const myId = cur.id, myIdx = s.idx;
    setTimeout(() => { const t = sess(); if (t && t.idx === myIdx && t.cur && t.cur.id === myId && t.cur.phase === 'a') next(); }, 1100);
  }
}

function checkTiles() {
  const s = sess(), cur = s.cur;
  const val = cur.picked.map(i => cur.tiles[i].w).join(' ');
  cur.lastInput = val;
  const ok = norm(val, s.lang) === norm(cur.ex.ans[0], s.lang);
  cur.attempts++;
  cur.target = cur.ex.ans[0];
  if (ok) { cur.verdict = cur.attempts > 1 ? 'second' : 'correct'; grade(cur.attempts > 1 ? 1 : 3); cur.phase = 'a'; }
  else if (cur.attempts === 1) { cur.phase = 'hint'; cur.hint = 'Noch nicht – prüfe die Wortstellung.'; store.render(); return; }
  else { cur.verdict = 'wrong'; grade(1); cur.phase = 'a'; }
  store.render();
  sayTarget(cur);
}

/* ---------------- Darstellung ---------------- */
function genderTag(g) {
  if (!g || !GENDER[g]) return '';
  return `<span class="gtag ${g}"><i></i>${GENDER[g]}</span>`;
}
function itemTags(item) {
  const t = [];
  if (item.g) t.push(genderTag(item.g));
  if (item.ff) t.push('<span class="chip warn">falscher Freund</span>');
  if (item.cog) t.push('<span class="chip good">wie im Deutschen</span>');
  return t.length ? `<div class="tags">${t.join('')}</div>` : '';
}
function tl(text) {
  const s = sess();
  return s.lang === 'ru' && D().settings.translit ? `<div class="tl">${esc(translit(text))}</div>` : '';
}
function gcls(item) { return item && item.g && item.g !== 'pl' ? 'g-' + item.g : ''; }
function playBtns(extra = '') {
  return `<div class="tools"><button class="icon-btn" data-a="s-play" aria-label="Anhören">${icon('play')}</button><button class="icon-btn" data-a="s-play-slow" aria-label="Langsam anhören">${icon('slow')}</button>${extra}</div>`;
}
function exampleBlock(item) {
  if (!item || !item.ex) return '';
  return `<div class="example"><button class="icon-btn" data-a="s-play-text" data-text="${attr(item.ex[0])}" aria-label="Beispiel anhören" style="width:36px;height:36px">${icon('play', 'ic-sm')}</button>
    <div class="grow"><div>${esc(item.ex[0])}</div><div>${esc(item.ex[1])}</div></div></div>`;
}
function noteBlock(item) { return item && item.n ? `<div class="note-text">${esc(item.n)}</div>` : ''; }

function kindLabel(cur) {
  const map = { 'flip-r': 'Verstehen', 'flip-p': 'Sagen', 'mc-r': 'Auswahl', listen: 'Hören', 'type-p': 'Eintippen', 'type-c': 'Lückensatz',
    'flip-c': 'Lückensatz', 'speak-p': 'Sprechen', 'mc-l': 'Alphabet', gram: 'Grammatik' };
  const st = D().cards[cur.id];
  const isNew = st && st.reps === 0;
  return `<span class="kind chip ${isNew ? 'accent' : ''}">${isNew ? 'Neu · ' : ''}${map[cur.fmt] || ''}</span>`;
}

export function viewSession() {
  const s = sess();
  if (s.done) return viewSummary();
  const cur = s.cur;
  const total = s.queue.length;
  const pct = Math.round((s.idx / Math.max(1, total)) * 100);
  const top = `<div class="sess-top"><button class="icon-btn" data-a="s-close" aria-label="Sitzung beenden">${icon('close')}</button>
    <div class="bar"><i style="width:${pct}%"></i></div><span class="cnt">${Math.min(s.idx + 1, total)}/${total}</span></div>`;
  let body = '', actions = '';
  if (cur.kind === 'intro') [body, actions] = viewIntro(cur);
  else {
    const f = cur.fmt;
    if (f === 'flip-r' || f === 'flip-p' || f === 'flip-c') [body, actions] = viewFlip(cur);
    else if (f === 'mc-r' || f === 'listen' || f === 'mc-l') [body, actions] = viewMC(cur);
    else if (f === 'type-p' || f === 'type-c') [body, actions] = viewType(cur);
    else if (f === 'speak-p') [body, actions] = viewSpeak(cur);
    else if (f === 'gram') [body, actions] = viewGram(cur);
  }
  return `<div class="sess">${top}<div class="sess-body">${body}</div><div class="sess-actions">${actions}</div></div>`;
}

function viewIntro(cur) {
  const it = cur.item;
  const lang = sess().lang;
  if (it.kind === 'letter') {
    const body = `<div class="qcard"><span class="kind chip accent">Neuer Buchstabe</span>${playBtns()}
      <div class="prompt letter">${esc(it.t)}</div>
      <div class="answer"><div class="main">${esc(it.sound)}</div><div class="note-text">${esc(it.desc)}</div>
      ${it.ex ? `<div class="example"><button class="icon-btn" data-a="s-play" style="width:36px;height:36px" aria-label="Beispiel anhören">${icon('play', 'ic-sm')}</button><div class="grow"><div>${esc(it.ex[0])} <span class="faint">· ${esc(translit(it.ex[0]))}</span></div><div>${esc(it.ex[1])}</div></div></div>` : ''}
      <div class="tags"><span class="chip">${esc(it.group)}</span></div></div></div>`;
    return [body, `<button class="btn btn-primary btn-block btn-xl" data-a="s-intro-next">Weiter</button>`];
  }
  const body = `<div class="qcard"><span class="kind chip accent">Neu</span>${playBtns()}
    <div class="prompt"><span class="${gcls(it)}">${esc(it.t)}</span></div>${tl(it.t)}
    <div class="answer"><div class="main">${esc(it.de)}</div>${noteBlock(it)}${itemTags(it)}${exampleBlock(it)}</div></div>`;
  const actions = `<div class="btn-row"><button class="btn btn-secondary" data-a="s-intro-known">Kenne ich schon</button>
    <button class="btn btn-primary" data-a="s-intro-next">Weiter</button></div>`;
  return [body, actions];
}

function viewFlip(cur) {
  const it = cur.item;
  const revealed = cur.phase === 'a';
  let front = '', back = '';
  if (cur.fmt === 'flip-r') {
    front = `<div class="prompt"><span class="${revealed ? gcls(it) : ''}">${esc(it.t)}</span></div>`;
    back = `${tl(it.t)}<div class="answer"><div class="main">${esc(it.de)}</div>${noteBlock(it)}${itemTags(it)}${exampleBlock(it)}</div>`;
  } else if (cur.fmt === 'flip-p') {
    front = `<div class="prompt de">${esc(it.de)}</div>${it.g ? '<div class="sub">mit Artikel</div>' : ''}`;
    back = `<div class="answer"><div class="main"><span class="${gcls(it)}">${esc(it.t)}</span></div>${tl(it.t)}${noteBlock(it)}${itemTags(it)}${exampleBlock(it)}</div>`;
  } else {
    const c = cur.cloze;
    front = `<div class="prompt sentence">${esc(c.before)}<span class="gap"></span>${esc(c.after)}</div><div class="sub">${esc(c.de)}</div>`;
    back = `<div class="answer"><div class="main">${esc(c.answer)}</div>${tl(c.answer)}<div class="note-text">${esc(it.t)} = ${esc(it.de)}</div></div>`;
  }
  const body = `<div class="qcard">${kindLabel(cur)}${cur.fmt === 'flip-r' || revealed ? playBtns() : ''}${front}${revealed ? back : '<div class="sub" style="margin-top:18px">Erst im Kopf beantworten, dann aufdecken.</div>'}</div>`;
  let actions;
  if (!revealed) actions = `<button class="btn btn-primary btn-block btn-xl" data-a="s-reveal">Aufdecken</button>`;
  else if (D().settings.flip4) {
    const p = F.preview(D().cards[cur.id], Date.now(), E.fsrsOpts(D(), sess().lang));
    const b = (G, l, cls) => `<button class="btn ${cls}" data-a="s-grade" data-g="${G}">${l}<small>${F.formatInterval(p[G])}</small></button>`;
    actions = `<div class="btn-row four">${b(1, 'Nochmal', 'btn-bad')}${b(2, 'Schwer', 'btn-secondary')}${b(3, 'Gut', 'btn-secondary')}${b(4, 'Leicht', 'btn-secondary')}</div>`;
  } else {
    actions = `<div class="btn-row"><button class="btn btn-bad" data-a="s-grade" data-g="1">Nicht gewusst</button><button class="btn btn-good" data-a="s-grade" data-g="3">Gewusst</button></div>`;
  }
  return [body, actions];
}

function viewMC(cur) {
  const it = cur.item;
  const answered = cur.phase === 'a';
  let head = '';
  if (cur.fmt === 'mc-r') {
    head = `<div class="prompt"><span class="${answered ? gcls(it) : ''}">${esc(it.t)}</span></div>${answered ? tl(it.t) : ''}`;
  } else if (cur.fmt === 'listen') {
    head = `<button class="play-big" data-a="s-play" aria-label="Nochmal hören">${icon('play')}</button>
      <div><button class="btn btn-plain" data-a="s-play-slow">${icon('slow', 'ic-sm')} Langsam</button></div>
      ${answered ? `<div class="prompt" style="margin-top:6px"><span class="${gcls(it)}">${esc(it.t)}</span></div>${tl(it.t)}` : '<div class="sub">Was hörst du?</div>'}`;
  } else if (E.kindOf(cur.id) === 'lr') {
    head = `<div class="prompt letter">${esc(it.t)}</div><div class="sub">Welcher Laut?</div>`;
  } else {
    head = `<div class="prompt de">${esc(it.sound)}</div><div class="sub">${esc(it.desc)}</div><div class="sub">Welcher Buchstabe?</div>`;
  }
  const opts = cur.options.map((o, i) => {
    let cls = '';
    if (answered) cls = o.right ? 'right' : (cur.picked === i ? 'wrong' : 'dim');
    return `<button class="opt ${cls} ${cur.fmt === 'mc-l' && E.kindOf(cur.id) === 'lp' ? 'two' : ''}" data-a="s-pick" data-i="${i}" ${answered ? 'disabled' : ''}>${esc(o.label)}</button>`;
  }).join('');
  let after = '';
  if (answered && it) {
    if (it.kind === 'letter') after = `<div class="answer"><div class="note-text">${esc(it.t)} = ${esc(it.sound)} · ${esc(it.desc)}</div>${it.ex ? `<div class="note-text">${esc(it.ex[0])} (${esc(translit(it.ex[0]))}) = ${esc(it.ex[1])}</div>` : ''}</div>`;
    else { const inner = noteBlock(it) + itemTags(it) + exampleBlock(it); after = inner ? `<div class="answer" style="text-align:left">${inner}</div>` : ''; }
  }
  const body = `<div class="qcard">${kindLabel(cur)}${cur.fmt === 'mc-r' ? playBtns() : ''}${head}${answered && cur.verdict === 'wrong' ? after : ''}</div>
    <div class="opts ${cur.fmt === 'mc-l' && E.kindOf(cur.id) === 'lp' ? 'grid2' : ''}">${opts}</div>`;
  const actions = answered ? `<button class="btn btn-primary btn-block btn-xl" id="next-btn" data-a="s-next">Weiter</button>` : `<button class="btn btn-plain btn-block" data-a="s-dontknow">Weiß nicht</button>`;
  return [body, actions];
}

function inputBlock(cur) {
  const s = sess();
  const lang = s.lang;
  const useKeypad = lang === 'ru' && D().settings.cyrKeypad && !cur.systemKb;
  const ph = cur.phase === 'retype' ? 'Lösung einmal abtippen' : 'Deine Antwort';
  let field;
  if (useKeypad) {
    field = `<div class="pseudo-input" id="pseudo" aria-label="${ph}">${esc(cur.input)}<span class="caret"></span>${cur.input ? '' : `<span class="faint" style="margin-left:6px">${ph}</span>`}</div>
      <div class="keypad">${KEYS_RU.map(r => `<div class="kr" style="grid-template-columns:repeat(${r.length},1fr)">${r.map(k => `<button data-a="s-key" data-k="${k}" data-keep>${k}</button>`).join('')}</div>`).join('')}
      <div class="kr" style="grid-template-columns:1.2fr 3fr 1.2fr 1.6fr"><button class="wide" data-a="s-kb" data-keep>ABC</button><button class="wide" data-a="s-key" data-k=" " data-keep>Leerzeichen</button>
      <button data-a="s-key" data-k="⌫" data-keep aria-label="Löschen">${icon('backspace')}</button><button class="wide" style="background:var(--accent);color:var(--accent-ink)" data-a="s-submit">${cur.phase === 'retype' ? 'Weiter' : 'Prüfen'}</button></div></div>`;
  } else {
    const cls = cur.phase === 'hint' ? 'wrong' : '';
    field = `<input id="ans" class="answer-input ${cls}" type="text" lang="${lang}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${ph}" value="${attr(cur.phase === 'retype' ? '' : cur.input)}">`;
    const acc = course().accents;
    if (acc) field += `<div class="accent-bar">${acc.split(' ').map(ch => `<button data-a="s-acc" data-k="${ch}" data-keep>${ch}</button>`).join('')}</div>`;
    if (lang === 'ru' && D().settings.cyrKeypad) field += `<button class="btn btn-plain" data-a="s-kb">${icon('keyboard', 'ic-sm')} Kyrillisch-Tastatur der App</button>`;
  }
  return field;
}

function feedbackBlock(cur) {
  if (cur.phase === 'hint') return `<div class="feedback warn"><div class="h">${icon('info', 'ic-sm')} Hinweis</div><div class="b">${esc(cur.hint)}</div>
    ${cur.res && cur.res.kind === 'close' ? `<div class="diff">${diffHtml(cur.lastInput, cur.res.target)}</div>` : ''}</div>`;
  if (cur.phase !== 'a' && cur.phase !== 'retype') return '';
  const target = cur.target;
  if (cur.verdict === 'correct') return `<div class="feedback good"><div class="h">${icon('check', 'ic-sm')} Richtig</div>${cur.lastInput && norm(cur.lastInput, sess().lang) !== norm(target, sess().lang) ? `<div class="b">${esc(target)}</div>` : ''}</div>`;
  if (cur.verdict === 'second') return `<div class="feedback warn"><div class="h">${icon('check', 'ic-sm')} Jetzt stimmt's</div><div class="b">Die Karte kommt gleich noch einmal.</div></div>`;
  if (cur.verdict === 'minor') return `<div class="feedback warn"><div class="h">${icon('check', 'ic-sm')} Fast richtig</div><div class="b">${esc(cur.res.hint || '')}</div><div class="diff">${diffHtml(cur.lastInput, target)}</div></div>`;
  // Zeichenvergleich nur, wenn die Antwort nah dran war – sonst verwirrt er mehr, als er hilft
  const close = cur.lastInput && levenshtein(norm(cur.lastInput, sess().lang), norm(target, sess().lang)) <= Math.max(2, Math.round(target.length * 0.5));
  return `<div class="feedback bad"><div class="h">${icon('x', 'ic-sm')} Richtig wäre</div><div class="diff">${close ? diffHtml(cur.lastInput, target) : esc(target)}</div>
    ${close ? `<div class="b faint small">Grün unterstrichen fehlt, rot durchgestrichen ist zu viel.</div>` : cur.lastInput ? `<div class="b faint small">Deine Antwort: ${esc(cur.lastInput)}</div>` : ''}${cur.res && cur.res.hint ? `<div class="b">${esc(cur.res.hint)}</div>` : ''}</div>`;
}
function diffHtml(a, b) {
  return diff(a, b).filter(p => p.k !== 'extra' || p.t.trim()).map(p => p.k === 'same' ? esc(p.t) : `<span class="${p.k}">${esc(p.t)}</span>`).join('');
}

function viewType(cur) {
  const it = cur.item;
  const done = cur.phase === 'a' || cur.phase === 'retype';
  let head;
  if (cur.fmt === 'type-c') {
    const c = cur.cloze;
    head = `<div class="prompt sentence">${esc(c.before)}<span class="gap">${done ? esc(c.answer) : ''}</span>${esc(c.after)}</div><div class="sub">${esc(c.de)}</div><div class="sub faint">Hinweis: ${esc(it.de)}</div>`;
  } else {
    head = `<div class="prompt de">${esc(it.de)}</div>${it.g ? '<div class="sub">mit Artikel</div>' : ''}<div class="sub faint">auf ${esc(LANG_NAME(sess().lang))}</div>`;
  }
  const solved = done ? `<div class="answer"><div class="main"><span class="${gcls(it)}">${esc(it.t)}</span></div>${tl(it.t)}${noteBlock(it)}${itemTags(it)}${exampleBlock(it)}</div>` : '';
  const body = `<div class="qcard">${kindLabel(cur)}${done ? playBtns() : ''}${head}${solved}</div>${feedbackBlock(cur)}<div style="margin-top:12px">${cur.phase === 'a' ? '' : inputBlock(cur)}</div>`;
  let actions;
  if (cur.phase === 'a') {
    actions = `<button class="btn btn-primary btn-block btn-xl" id="next-btn" data-a="s-next">Weiter</button>`;
  } else if (cur.phase === 'retype') {
    actions = `${usesKeypad(cur) ? '' : `<button class="btn btn-primary btn-block btn-xl" data-a="s-submit">Weiter</button>`}
      <div class="btn-row"><button class="btn btn-plain" data-a="s-next">Überspringen</button>${cur.lastInput ? `<button class="btn btn-plain" data-a="s-override">Meine Antwort stimmt auch</button>` : ''}</div>`;
  } else {
    actions = usesKeypad(cur) ? `<button class="btn btn-plain btn-block" data-a="s-dontknow">Weiß nicht</button>`
      : `<div class="btn-row"><button class="btn btn-secondary" data-a="s-dontknow">Weiß nicht</button><button class="btn btn-primary" data-a="s-submit">Prüfen</button></div>`;
  }
  return [body, actions];
}
function usesKeypad(cur) { return sess().lang === 'ru' && D().settings.cyrKeypad && !cur.systemKb; }

function viewSpeak(cur) {
  const it = cur.item;
  const revealed = cur.phase === 'a';
  const canAsr = D().settings.asr && S.asrAvailable;
  let asr = '';
  if (cur.asrState === 'listening') asr = `<div class="asr-out">Ich höre zu …</div>`;
  else if (cur.asrText) asr = `<div class="asr-out">Verstanden: <b>${esc(cur.asrText)}</b>${cur.asrMatch ? ` <span class="chip good">passt</span>` : ` <span class="chip warn">weicht ab</span>`}</div>`;
  else if (cur.asrError) asr = `<div class="asr-out">${esc(cur.asrError)}</div>`;
  const body = `<div class="qcard">${kindLabel(cur)}${revealed ? playBtns() : ''}
    <div class="prompt de">${esc(it.de)}</div><div class="sub">Sag es laut auf ${esc(LANG_NAME(sess().lang))}.</div>
    ${canAsr && !revealed ? `<button class="play-big" data-a="s-mic" aria-label="Sprechen">${icon('mic')}</button>` : ''}
    ${asr}
    ${revealed ? `<div class="answer"><div class="main"><span class="${gcls(it)}">${esc(it.t)}</span></div>${tl(it.t)}${noteBlock(it)}${itemTags(it)}${exampleBlock(it)}</div>` : ''}</div>`;
  const actions = revealed
    ? `<div class="btn-row"><button class="btn btn-bad" data-a="s-grade" data-g="1">Nicht gewusst</button><button class="btn btn-good" data-a="s-grade" data-g="3">Richtig gesagt</button></div>`
    : `<button class="btn btn-primary btn-block btn-xl" data-a="s-reveal">Lösung anhören</button>`;
  return [body, actions];
}

export function exercisePrompt(ex) {
  if (ex.type === 'tiles') return `<div class="prompt de">${esc(ex.prompt)}</div>`;
  const parts = ex.prompt.split(/_{2,}/);
  const p = parts.length > 1 ? `${esc(parts[0])}<span class="gap"></span>${esc(parts.slice(1).join('___'))}` : esc(ex.prompt);
  return `<div class="prompt sentence">${p}</div>${ex.de ? `<div class="sub">${esc(ex.de)}</div>` : ''}`;
}

function viewGram(cur) {
  const ex = cur.ex;
  const done = cur.phase === 'a' || cur.phase === 'retype';
  let input = '', body;
  const head = `<div class="qcard">${kindLabel(cur)}<div class="sub" style="margin-top:22px">${esc(cur.lesson.title)}</div>${exercisePrompt(ex)}
    ${done && ex.h ? `<div class="answer"><div class="note-text">${esc(ex.h)}</div></div>` : ''}</div>`;
  if (ex.type === 'mc') {
    const answered = cur.phase === 'a';
    input = `<div class="opts">${cur.options.map((o, i) => {
      let cls = '';
      if (answered) cls = o.right ? 'right' : (cur.picked === i ? 'wrong' : 'dim');
      return `<button class="opt ${cls}" data-a="s-pick" data-i="${i}" ${answered ? 'disabled' : ''}>${esc(o.label)}</button>`;
    }).join('')}</div>`;
    body = head + input;
    const actions = answered ? `<button class="btn btn-primary btn-block btn-xl" id="next-btn" data-a="s-next">Weiter</button>` : `<button class="btn btn-plain btn-block" data-a="s-dontknow">Weiß nicht</button>`;
    return [body, actions];
  }
  if (ex.type === 'tiles') {
    const answered = cur.phase === 'a';
    const line = cur.picked.map((ti, k) => `<button class="tile" data-a="s-tile-del" data-k="${k}" ${answered ? 'disabled' : ''}>${esc(cur.tiles[ti].w)}</button>`).join('');
    const pool = cur.tiles.map((t, i) => `<button class="tile ${cur.picked.includes(i) ? 'used' : ''}" data-a="s-tile" data-i="${i}" ${answered ? 'disabled' : ''}>${esc(t.w)}</button>`).join('');
    const fb = cur.phase === 'hint' ? `<div class="feedback warn"><div class="h">${icon('info', 'ic-sm')} Hinweis</div><div class="b">${esc(cur.hint)}</div></div>`
      : answered ? (cur.verdict === 'wrong' ? `<div class="feedback bad"><div class="h">${icon('x', 'ic-sm')} Richtig wäre</div><div class="diff">${esc(ex.ans[0])}</div></div>`
        : `<div class="feedback ${cur.verdict === 'correct' ? 'good' : 'warn'}"><div class="h">${icon('check', 'ic-sm')} ${cur.verdict === 'correct' ? 'Richtig' : "Jetzt stimmt's"}</div><div class="b">${esc(ex.ans[0])}</div></div>`) : '';
    body = `${head}<div class="tiles answer-line">${line}</div>${answered ? '' : `<div class="tiles">${pool}</div>`}${fb}`;
    const actions = answered ? `<button class="btn btn-primary btn-block btn-xl" id="next-btn" data-a="s-next">Weiter</button>`
      : `<div class="btn-row"><button class="btn btn-secondary" data-a="s-dontknow">Weiß nicht</button><button class="btn btn-primary" data-a="s-tiles-check" ${cur.picked.length ? '' : 'disabled'}>Prüfen</button></div>`;
    return [body, actions];
  }
  // type
  body = `${head}${feedbackBlock(cur)}<div style="margin-top:12px">${cur.phase === 'a' ? '' : inputBlock(cur)}</div>`;
  let actions;
  if (cur.phase === 'a') actions = `<button class="btn btn-primary btn-block btn-xl" id="next-btn" data-a="s-next">Weiter</button>`;
  else if (cur.phase === 'retype') actions = `${usesKeypad(cur) ? '' : `<button class="btn btn-primary btn-block btn-xl" data-a="s-submit">Weiter</button>`}<button class="btn btn-plain btn-block" data-a="s-next">Überspringen</button>`;
  else actions = usesKeypad(cur) ? `<button class="btn btn-plain btn-block" data-a="s-dontknow">Weiß nicht</button>` : `<div class="btn-row"><button class="btn btn-secondary" data-a="s-dontknow">Weiß nicht</button><button class="btn btn-primary" data-a="s-submit">Prüfen</button></div>`;
  return [body, actions];
}

function viewSummary() {
  const s = sess();
  const st = s.stats;
  const pct = st.n ? Math.round(st.ok / st.n * 100) : 0;
  const t = E.today();
  const until = F.dayStart(t + 2);
  let tomorrow = 0;
  for (const [id, c] of Object.entries(D().cards)) if (id.startsWith(s.lang + ':') && !c.sus && c.s !== F.State.New && c.due < until && c.due > Date.now()) tomorrow++;
  const streak = E.streakInfo(D());
  const ds = E.dayStats(D());
  const goal = D().settings.goalMin;
  const mins = Math.round(ds.sec / 60);
  const skippedN = Object.values(s.skipped || {}).reduce((a, x) => a + x, 0);
  return `<div class="enter"><div class="done-hero"><div class="eyebrow">${esc(LANG_NAME(s.lang))}</div><div class="big">${st.n ? pct + ' %' : '✓'}</div>
    <p class="muted">${st.n ? 'richtig beim ersten Versuch' : 'Neue Wörter eingeführt'}</p></div>
    <div class="kpis"><div class="kpi"><b>${st.n}</b><span>Abfragen</span></div><div class="kpi"><b>${st.nw}</b><span>neu</span></div><div class="kpi"><b>${Math.max(1, Math.round((Date.now() - s.started) / 60000))}</b><span>Minuten</span></div></div>
    <div class="card" style="margin-top:12px"><div class="row"><span class="flame">${icon('flame')}</span><div class="grow">
      <b>${streak.todayDone ? `Heute zählt – ${streak.streak} ${streak.streak === 1 ? 'Tag' : 'Tage'} in Folge` : 'Noch ein paar Karten, dann zählt der Tag'}</b>
      <div class="small muted">Tagesziel: ${mins} von ${goal} Minuten${mins >= goal ? ' – geschafft!' : ''}</div></div></div>
      <div class="divider"></div><div class="small muted">Morgen fällig: <b>${tomorrow}</b> ${tomorrow === 1 ? 'Karte' : 'Karten'}. Wiederholen am nächsten Tag festigt mehr als langes Pauken heute.</div>
      ${skippedN ? `<div class="divider"></div><div class="small muted">${skippedN} fällige Karten passten zu keiner gewählten Lernart und warten weiter.</div>` : ''}
      ${s.backlog ? `<div class="divider"></div><div class="small muted">${s.backlog} weitere Wiederholungen sind fällig – eine zweite Runde baut den Rückstau ab.</div>` : ''}</div>
    <div class="stack" style="margin-top:18px"><button class="btn btn-primary btn-block btn-xl" data-a="s-again">Noch eine Runde</button>
    <button class="btn btn-secondary btn-block" data-a="s-end">Fertig</button></div></div>`;
}

/* ---------------- Aktionen ---------------- */
export const sessionActions = {
  's-close': async () => {
    const s = sess();
    if (s.done || !s.stats.n) return closeSession();
    const v = await sheet({ title: 'Sitzung beenden?', text: 'Alles, was du beantwortet hast, ist gespeichert.', actions: [{ label: 'Beenden', value: true, kind: 'primary' }, { label: 'Weiterlernen', value: false }] });
    if (v) finish();
  },
  's-end': () => closeSession(),
  's-again': () => { const l = sess().lang; startSession(l, { size: 'normal' }); },
  's-play': () => { const c = sess().cur; if (!c) return; if (c.kind === 'intro' || !c.typing || c.phase !== 'q') playItem(c.item); },
  's-play-slow': () => { const c = sess().cur; if (c) playItem(c.item, true); },
  's-play-text': el => say(el.dataset.text, sess().lang),
  's-reveal': () => {
    const c = sess().cur;
    c.phase = 'a';
    store.render();
    if (c.fmt === 'flip-c') sayTarget(c); else playItem(c.item);
  },
  's-grade': el => { const c = sess().cur; c.verdict = +el.dataset.g > 1 ? 'correct' : 'wrong'; grade(+el.dataset.g); next(); },
  's-pick': el => pickOption(+el.dataset.i),
  's-next': () => {
    const c = sess().cur;
    if (c && c.kind === 'card' && !c.graded) { c.verdict = 'wrong'; grade(1); }
    next();
  },
  's-submit': () => submitTyped(),
  's-dontknow': () => dontKnow(),
  's-override': () => overrideCorrect(),
  's-intro-next': () => {
    const s = sess(), it = s.cur.item;
    const recId = E.introduce(D(), it, Date.now());
    E.addTime(D(), s.lang, 'vocab', Math.min(60, (Date.now() - s.cur.shownAt) / 1000));
    s.stats.nw++;
    const fmt = it.kind === 'letter' ? 'mc-l' : (E.chooseFormat(recId, s.methods.filter(m => m !== 'listen')) || E.chooseFormat(recId, s.methods) || 'flip-r');
    const pos = Math.min(s.queue.length, s.idx + 1 + 3);
    s.queue.splice(pos, 0, { type: 'card', id: recId, fmt });
    save();
    next();
  },
  's-intro-known': () => {
    const s = sess(), it = s.cur.item;
    E.introduce(D(), it, Date.now(), { known: true });
    const exclude = new Set(s.queue.filter(q => q.type === 'intro').map(q => q.id));
    const [repl] = E.nextNewItems(D(), s.lang, 1, Date.now(), exclude);
    if (repl) s.queue.splice(s.idx + 1, 0, { type: 'intro', id: repl.id });
    save();
    toast('Gemerkt – kommt in ein paar Tagen zur Kontrolle.');
    next();
  },
  's-key': el => {
    const c = sess().cur;
    const k = el.dataset.k;
    c.input = k === '⌫' ? [...c.input].slice(0, -1).join('') : c.input + k;
    const p = document.getElementById('pseudo');
    if (p) p.innerHTML = `${esc(c.input)}<span class="caret"></span>`;
  },
  's-kb': () => { const c = sess().cur; c.input = getInput(); c.systemKb = !c.systemKb; store.render(); focusInput(); },
  's-acc': el => {
    const inp = document.getElementById('ans');
    if (!inp) return;
    const st = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? inp.value.length;
    inp.setRangeText(el.dataset.k, st, en, 'end');
    inp.focus();
  },
  's-mic': async () => {
    const s = sess(), c = s.cur;
    c.asrState = 'listening'; c.asrText = ''; c.asrError = '';
    store.render();
    try {
      const alts = await S.listen(store.data.settings.variant[s.lang] || COURSES[s.lang].tts);
      c.asrState = '';
      c.asrText = alts[0];
      c.asrMatch = alts.some(a => checkAnswer(a, c.item.ans, s.lang).verdict !== 'wrong');
    } catch (e) {
      c.asrState = '';
      c.asrError = e.message === 'nomatch' || e.message === 'timeout' ? 'Nichts verstanden – versuch es noch einmal oder hör dir die Lösung an.'
        : e.message === 'not-allowed' ? 'Mikrofon nicht erlaubt. Du kannst die Spracherkennung in den Einstellungen ausschalten.'
        : 'Spracherkennung gerade nicht verfügbar.';
    }
    if (sess() && sess().cur === c) store.render();
  },
  's-tile': el => { const c = sess().cur; const i = +el.dataset.i; if (!c.picked.includes(i)) c.picked.push(i); if (c.phase === 'hint') c.phase = 'q'; store.render(); },
  's-tile-del': el => { const c = sess().cur; c.picked.splice(+el.dataset.k, 1); store.render(); },
  's-tiles-check': () => checkTiles(),
};

// Enter im Eingabefeld = Prüfen / Weiter
export function sessionKeydown(e) {
  const s = sess();
  if (!s || s.done || !s.cur) return;
  if (e.key === 'Enter' && e.target && e.target.id === 'ans') { e.preventDefault(); submitTyped(); return; }
  if (e.key === 'Enter' && s.cur.phase === 'a' && !(e.target && e.target.tagName === 'BUTTON')) { e.preventDefault(); next(); }
}

/* Sprachkurve – App-Hülle: Navigation, Startseite, Sprachseite, Grammatik, Texte,
   Hörtraining, Alphabet, Wortliste, Fortschritt, Einstellungen, Backup */
import * as E from './engine.js';
import * as F from './fsrs.js';
import { COURSES, LANG_ORDER } from './content.js';
import { checkAnswer, translit, norm } from './check.js';
import * as S from './speech.js';
import { store, save, say, hasVoice, langVariant, replaceData, storageSize, APP_NAME, APP_VERSION } from './store.js';
import { $, esc, attr, icon, toast, sheet, md, ring, barChart, fmtMin, plural } from './ui.js';
import { viewSession, startSession, sessionActions, sessionKeydown, exercisePrompt, prepareExercise } from './session.js';

const D = () => store.data;
const ui = store.ui;
const METHOD_DESC = {
  flash: 'umdrehen, selbst bewerten', mc: '4 Antworten zur Wahl', type: 'Wort selbst schreiben',
  listen: 'nur hören, dann wählen', speak: 'laut sagen', grammar: 'Regeln im Wechsel üben',
};
const DAYS_SHORT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

/* ---------------- Navigation ---------------- */
function push(view, params = {}) { ui.stack.push({ view, ...params }); S.stop(); render(); window.scrollTo(0, 0); }
function pop() { ui.stack.pop(); S.stop(); render(); }
function top() { return ui.stack[ui.stack.length - 1]; }
function activeLangs() { return LANG_ORDER.filter(l => D().settings.langs[l].on); }

function render() {
  const app = $('#app');
  let html, key;
  if (!D().settings.onboarded) {
    html = viewOnboarding(); key = 'onb' + (ui.onb || 0);
    document.body.classList.add('no-tabbar');
  } else if (ui.session) {
    html = viewSession(); key = 'sess' + ui.session.idx + (ui.session.done ? 'd' : '');
    document.body.classList.add('no-tabbar');
  } else if (top()) {
    const t = top();
    html = ({ lang: viewLang, lessons: viewLessons, lesson: viewLesson, texts: viewTexts, text: viewText, pairs: viewPairs,
      trainer: viewTrainer, alphabet: viewAlphabet, words: viewWords }[t.view] || viewHome)(t);
    key = 'v-' + t.view + (t.lang || '') + (t.id || '') + (t.phase || '');
    document.body.classList.toggle('no-tabbar', t.view === 'trainer' || (t.view === 'lesson' && t.phase === 'ex'));
  } else {
    document.body.classList.remove('no-tabbar');
    html = ({ learn: viewHome, stats: viewStats, settings: viewSettings }[ui.tab] || viewHome)();
    key = 'tab-' + ui.tab;
  }
  const changed = key !== ui.lastKey;
  app.innerHTML = `<div class="${changed && !ui.session ? 'enter' : ''}">${html}</div>`;
  if (changed && !ui.session) window.scrollTo(0, 0);
  ui.lastKey = key;
  renderTabbar();
}
store.render = render;

function renderTabbar() {
  const tabs = [['learn', 'Lernen', 'learn'], ['stats', 'Fortschritt', 'stats'], ['settings', 'Einstellungen', 'settings']];
  $('#tabbar .tabs').innerHTML = tabs.map(([id, label, ic]) =>
    `<button data-a="tab" data-tab="${id}" ${ui.tab === id && !ui.stack.length ? 'aria-current="page"' : ''}>${icon(ic)}<span>${label}</span></button>`).join('');
}

const backBtn = (label = 'Zurück') => `<button class="back" data-a="back">${icon('back')}${esc(label)}</button>`;

/* ---------------- Onboarding ---------------- */
function viewOnboarding() {
  const step = ui.onb || 0;
  const s = D().settings;
  if (step === 0) {
    return `<div class="page-head" style="padding-top:30px"><div class="eyebrow">Willkommen</div><h1 class="large-title">Sprachkurve</h1>
      <p class="muted" style="margin-top:10px">Vier Sprachen, ein Prinzip: Du rufst Wörter aktiv ab, und die App holt jedes Wort genau dann zurück, kurz bevor du es vergessen würdest.</p></div>
      <div class="group-head">Welche Sprachen lernst du?</div>
      <div class="group">${LANG_ORDER.map(l => `<label class="item"><span class="badge ${l}">${l.toUpperCase()}</span><div class="grow">${esc(COURSES[l].name)}<small>ab ${esc(COURSES[l].level)} · ${COURSES[l].items.length} Wörter & Wendungen</small></div>
        <span class="switch"><input type="checkbox" data-a="onb-lang" data-lang="${l}" ${s.langs[l].on ? 'checked' : ''}><span></span></span></label>`).join('')}</div>
      <div style="margin-top:22px"><button class="btn btn-primary btn-block btn-xl" data-a="onb-next" ${activeLangs().length ? '' : 'disabled'}>Weiter</button></div>`;
  }
  if (step === 1) {
    return `<div class="page-head" style="padding-top:30px"><div class="eyebrow">Schritt 2 von 3</div><h1 class="title-2">Wie viel Zeit am Tag?</h1>
      <p class="muted" style="margin-top:8px">Kurz und täglich schlägt lang und selten. Ein verpasster Tag schadet der Gewohnheit nicht – die Serie hat Joker.</p></div>
      <div class="group">${[5, 10, 15, 20].map(m => `<button class="item" data-a="onb-goal" data-m="${m}"><div class="grow">${m} Minuten<small>${m === 5 ? 'Minimum für jeden Tag' : m === 10 ? 'Empfohlen' : m === 15 ? 'Ehrgeizig' : 'Intensiv'}</small></div>${s.goalMin === m ? icon('check') : ''}</button>`).join('')}</div>
      <p class="group-foot">Neue Wörter pro Tag stellst du je Sprache ein. Start: Englisch 5, Spanisch 4, Französisch 4, Russisch 3 – erst das Alphabet.</p>
      <div style="margin-top:22px" class="btn-row"><button class="btn btn-secondary" data-a="onb-back">Zurück</button><button class="btn btn-primary" data-a="onb-next">Weiter</button></div>`;
  }
  return `<div class="page-head" style="padding-top:30px"><div class="eyebrow">Schritt 3 von 3</div><h1 class="title-2">So holst du am meisten heraus</h1></div>
    <div class="stack">
    <div class="note accent">${icon('target')}<span><strong>Du wählst, wie – die App wählt, was und wann.</strong> Auf jeder Sprachseite schaltest du Lernarten an oder aus: Karteikarten, Auswahl-Quiz, Eintippen, Hören, Sprechen, Grammatik.</span></div>
    <div class="note">${icon('check')}<span><strong>Ehrlich bewerten.</strong> Ein Fehlversuch zählt als „nicht gewusst“ – auch wenn der zweite klappt. Nur so stimmen die Abstände.</span></div>
    <div class="note">${icon('play')}<span><strong>Stimmen:</strong> Die App spricht mit den iPhone-Stimmen. Fehlt eine Sprache: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen.</span></div>
    <div class="note">${icon('keyboard')}<span><strong>Russisch tippen:</strong> Die App hat eine eigene kyrillische Tastatur. Später kannst du in iOS die russische Tastatur hinzufügen.</span></div>
    <div class="note">${icon('shield')}<span><strong>Deine Daten bleiben auf dem Gerät.</strong> Exportiere ab und zu ein Backup (Einstellungen).</span></div></div>
    <div style="margin-top:22px" class="btn-row"><button class="btn btn-secondary" data-a="onb-back">Zurück</button><button class="btn btn-primary" data-a="onb-done">Los geht's</button></div>`;
}

/* ---------------- Start ---------------- */
function langSummary(l) {
  const d = D();
  E.unlockCards(d, l);
  const due = E.dueCards(d, l).length;
  const room = Math.max(0, E.newLimit(d, l) - E.newToday(d, l));
  const c = COURSES[l];
  const alpha = c.letters.length && !E.alphabetDone(d, l);
  let avail = 0;
  if (alpha) avail = c.letters.filter(L => !d.intro[L.id]).length;
  else avail = c.items.filter(it => !d.intro[it.id]).length;
  return { due, newNow: Math.min(alpha ? 8 : room, avail), alpha };
}

function viewHome() {
  const d = D();
  const ds = E.dayStats(d);
  const st = E.streakInfo(d);
  const mins = Math.floor(ds.sec / 60);
  const goal = d.settings.goalMin;
  const date = new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
  const backupDue = d.log.length > 50 && Date.now() - (d.settings.lastBackupAt || d.created) > 14 * 86400000;
  const cards = activeLangs().map(l => {
    const c = COURSES[l];
    const sm = langSummary(l);
    const prog = E.unitProgress(d, l);
    const done = prog.reduce((a, u) => a + u.done, 0), total = prog.reduce((a, u) => a + u.n, 0);
    return `<button class="card tap lang-card" data-a="open-lang" data-lang="${l}"><div class="row"><span class="badge ${l}">${l.toUpperCase()}</span>
      <div class="grow"><div class="title-3">${esc(c.name)}</div><div class="small muted">${esc(c.native)} · ab ${esc(c.level)}</div></div>${icon('chev', 'chev')}</div>
      <div class="meta">${sm.due ? `<span class="chip accent">${sm.due} fällig</span>` : '<span class="chip good">nichts fällig</span>'}
      ${sm.newNow ? `<span class="chip">${sm.newNow} ${sm.alpha ? 'Buchstaben' : 'neu'}</span>` : ''}
      <span class="chip">${done}/${total} eingeführt</span></div>
      <div class="bar"><i style="width:${total ? Math.round(done / total * 100) : 0}%"></i></div></button>`;
  }).join('');
  return `<div class="page-head"><div class="eyebrow">${esc(date)}</div><h1 class="large-title">Heute</h1></div>
    <div class="card"><div class="hero">${ring(mins, goal, String(mins), `von ${goal} Min`)}
      <div class="grow"><div class="streak"><span class="flame">${icon('flame')}</span><span class="big">${st.streak}</span><span class="muted">${st.streak === 1 ? 'Tag' : 'Tage'} in Folge</span></div>
      <div class="small muted" style="margin-top:6px">${st.todayDone ? 'Heute zählt schon.' : 'Ab 10 Karten oder 2 Minuten zählt der Tag.'}${st.freezes ? ` · ${st.freezes} ${st.freezes === 1 ? 'Joker' : 'Joker'}` : ''}</div></div></div></div>
    ${backupDue ? `<div class="note warn" style="margin-top:12px">${icon('alert')}<span>Seit über 14 Tagen kein Backup. <button class="link-btn" data-a="export">Jetzt sichern</button></span></div>` : ''}
    <h2 class="section-title">Deine Sprachen</h2>${cards || '<p class="muted">Keine Sprache aktiv – schalte eine in den Einstellungen ein.</p>'}`;
}

/* ---------------- Sprachseite ---------------- */
function viewLang({ lang }) {
  const d = D();
  const c = COURSES[lang];
  const ls = d.settings.langs[lang];
  const sm = langSummary(lang);
  const paused = E.newPaused(d, lang);
  const tts = S.ttsAvailable && hasVoice(lang);
  const lessons = E.availableLessons(d, lang);
  const openLessons = lessons.filter(x => x.unlocked && !x.done).length;
  const texts = c.texts.filter(t => E.textUnlocked(d, t));
  const ms = new Set(ls.methods);
  const prodLoss = !ms.has('type') ? 'Ohne Eintippen festigst du die Rechtschreibung kaum.' : '';
  const onlyRec = ms.size && !ms.has('type') && !ms.has('speak') && !ms.has('flash') ? 'Nur mit Auswahl und Hören übst du nur das Verstehen – die „Sagen“-Karten warten dann.' : '';
  const alpha = c.letters.length ? E.alphabetProgress(d, lang) : null;
  const leech = E.leeches(d, lang).length;
  return `${backBtn('Sprachen')}
    <div class="page-head" style="padding-top:4px"><div class="row"><span class="badge ${lang}">${lang.toUpperCase()}</span><div class="grow"><h1 class="title-2">${esc(c.name)}</h1><div class="small muted">${esc(c.intro)}</div></div></div></div>
    <div class="card accent"><div class="eyebrow">Empfohlene Sitzung · ca. ${d.settings.goalMin} Min</div>
      <div class="title-3" style="margin-top:4px">${sm.due ? `${sm.due} Wiederholungen` : 'Keine Wiederholungen fällig'}${sm.newNow && !paused.paused ? ` + ${sm.newNow} ${sm.alpha ? 'neue Buchstaben' : 'neue Einträge'}` : ''}</div>
      <p class="small muted" style="margin-top:4px">${sm.due ? 'Jetzt fällig heißt: Die Abrufwahrscheinlichkeit ist auf etwa 90 % gesunken – der beste Moment zum Wiederholen.' : 'Die App sagt dir Bescheid, wenn etwas fällig ist.'}</p>
      <div class="btn-row" style="margin-top:14px"><button class="btn btn-secondary" data-a="start" data-lang="${lang}" data-size="quick">${icon('bolt', 'ic-sm')} Kurz</button>
      <button class="btn btn-primary" data-a="start" data-lang="${lang}" data-size="normal">Starten</button></div></div>
    ${paused.paused ? `<div class="note warn" style="margin-top:12px">${icon('info')}<span>${esc(paused.reason)}</span></div>` : ''}
    ${!tts ? `<div class="note warn" style="margin-top:12px">${icon('alert')}<span>Keine ${esc(c.name.toLowerCase())}e Stimme gefunden. iOS: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → ${esc(c.name)} laden. „Hören“ ist bis dahin aus.</span></div>` : ''}
    ${alpha && !E.alphabetDone(d, lang) ? `<div class="note info" style="margin-top:12px">${icon('abc')}<span><strong>Erst das Alphabet:</strong> ${alpha.introduced}/${alpha.total} Buchstaben eingeführt, ${alpha.ok} sicher. Danach kommen Wörter. <button class="link-btn" data-a="nav" data-view="alphabet" data-lang="${lang}">Übersicht</button></span></div>` : ''}

    <h2 class="section-title">Wie willst du lernen?</h2>
    <div class="methods">${E.METHODS.map(m => `<button class="method" data-a="method" data-lang="${lang}" data-m="${m}" aria-pressed="${ms.has(m)}">${icon(m)}<span>${E.METHOD_LABEL[m]}<br><small class="faint" style="font-weight:500">${METHOD_DESC[m]}</small></span></button>`).join('')}</div>
    ${onlyRec || prodLoss ? `<p class="group-foot" style="padding-left:4px">${esc(onlyRec || prodLoss)}</p>` : ''}
    <p class="group-foot" style="padding-left:4px">Die Lernart ändert nur die Darstellung. Welche Wörter wann drankommen, plant der Algorithmus für alle gleich.</p>

    <h2 class="section-title">Üben</h2>
    <div class="group">
      ${c.letters.length ? navItem('alphabet', lang, 'abc', 'Alphabet', `${alpha.introduced}/${alpha.total} Buchstaben`) : ''}
      ${navItem('lessons', lang, 'grammar', 'Grammatik', `${lessons.filter(x => x.done).length}/${lessons.length} Lektionen${openLessons ? ` · ${openLessons} neu verfügbar` : ''}`)}
      ${navItem('texts', lang, 'text', 'Lesen & Hören', `${texts.length}/${c.texts.length} Texte freigeschaltet`)}
      ${navItem('pairs', lang, 'waves', 'Aussprache-Training', `${c.contrasts.length} Hör-Kontraste${tts ? '' : ' · Stimme fehlt'}`)}
      ${navItem('words', lang, 'list', 'Lektionen & Wörter', `${E.langStats(d, lang).introduced}/${c.items.length} eingeführt${leech ? ` · ${leech} schwierig` : ''}`)}
    </div>
    <div class="group" style="margin-top:12px"><div class="item"><div class="grow">Neue Einträge pro Tag<small>Mehr Neues heißt rund zehnmal so viele Wiederholungen.</small></div>
      <div class="stepper"><button data-a="newper" data-lang="${lang}" data-d="-1" aria-label="weniger">–</button><span class="val">${ls.newPerDay}</span><button data-a="newper" data-lang="${lang}" data-d="1" aria-label="mehr">+</button></div></div></div>`;
}
function navItem(view, lang, ic, title, sub) {
  return `<button class="item" data-a="nav" data-view="${view}" data-lang="${lang}">${icon(ic)}<div class="grow">${esc(title)}<small>${esc(sub)}</small></div>${icon('chev', 'chev')}</button>`;
}

/* ---------------- Grammatik ---------------- */
function viewLessons({ lang }) {
  const list = E.availableLessons(D(), lang);
  return `${backBtn(COURSES[lang].name)}<div class="page-head"><div class="eyebrow">${esc(COURSES[lang].name)}</div><h1 class="title-2">Grammatik</h1>
    <p class="small muted" style="margin-top:6px">Kurze Regel, Beispiele, Übungen mit Hinweisen. Danach kommt jede Lektion als Wiederholungskarte mit wechselnden Sätzen zurück.</p></div>
    <div class="group">${list.map(({ lesson, unlocked, done }) => `<button class="item" data-a="nav" data-view="lesson" data-lang="${lang}" data-id="${attr(lesson.id)}">
      ${done ? `<span class="chip good">${icon('check', 'ic-sm')}</span>` : unlocked ? '<span class="chip accent">neu</span>' : '<span class="chip">später</span>'}
      <div class="grow">${esc(lesson.title)}<small>${lesson.ex.length} Übungen${!unlocked ? ' · passt zu einer späteren Lektion' : ''}</small></div>${icon('chev', 'chev')}</button>`).join('')}</div>`;
}

function viewLesson(t) {
  const lesson = COURSES[t.lang].grammar.get(t.id);
  if (!t.phase || t.phase === 'learn') {
    return `${backBtn('Grammatik')}<div class="page-head"><div class="eyebrow">Grammatik · ${esc(COURSES[t.lang].name)}</div><h1 class="title-2">${esc(lesson.title)}</h1></div>
      <div class="card md">${md(lesson.explain)}</div>
      ${lesson.examples.length ? `<h2 class="section-title">Beispiele</h2><div class="card">${lesson.examples.map(([s, tr]) => `<div class="sentence-row"><button class="icon-btn" data-a="say" data-lang="${t.lang}" data-text="${attr(s)}" style="width:40px;height:40px" aria-label="Anhören">${icon('play', 'ic-sm')}</button><div class="grow"><div class="s">${esc(s)}</div><div class="t">${esc(tr)}</div></div></div>`).join('')}</div>` : ''}
      <div style="margin-top:18px"><button class="btn btn-primary btn-block btn-xl" data-a="lesson-start">${lesson.ex.length} Übungen starten</button></div>`;
  }
  if (t.phase === 'done') {
    const pct = Math.round(t.score * 100);
    return `<div class="done-hero"><div class="eyebrow">${esc(lesson.title)}</div><div class="big">${pct} %</div><p class="muted">beim ersten Versuch richtig</p></div>
      <div class="note accent">${icon('repeat')}<span>Die Übungen dieser Lektion kommen ab jetzt in deinen Wiederholungen – jedes Mal mit einem anderen Satz.</span></div>
      <div class="stack" style="margin-top:18px"><button class="btn btn-secondary btn-block" data-a="lesson-again">Noch einmal üben</button><button class="btn btn-primary btn-block" data-a="back">Fertig</button></div>`;
  }
  // Übungsphase
  const cur = t.cur;
  const ex = cur.ex;
  const answered = cur.phase === 'a';
  let input = '';
  if (ex.type === 'mc') {
    input = `<div class="opts">${cur.options.map((o, i) => {
      let cls = ''; if (answered) cls = o.right ? 'right' : (cur.picked === i ? 'wrong' : 'dim');
      return `<button class="opt ${cls}" data-a="l-pick" data-i="${i}" ${answered ? 'disabled' : ''}>${esc(o.label)}</button>`;
    }).join('')}</div>`;
  } else if (ex.type === 'tiles') {
    input = `<div class="tiles answer-line">${cur.picked.map((ti, k) => `<button class="tile" data-a="l-tile-del" data-k="${k}" ${answered ? 'disabled' : ''}>${esc(cur.tiles[ti].w)}</button>`).join('')}</div>
      ${answered ? '' : `<div class="tiles">${cur.tiles.map((x, i) => `<button class="tile ${cur.picked.includes(i) ? 'used' : ''}" data-a="l-tile" data-i="${i}">${esc(x.w)}</button>`).join('')}</div>`}`;
  } else if (!answered) {
    input = `<input id="lans" class="answer-input ${cur.phase === 'hint' ? 'wrong' : ''}" type="text" lang="${t.lang}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Deine Antwort" value="${attr(cur.input || '')}">
      ${COURSES[t.lang].accents ? `<div class="accent-bar">${COURSES[t.lang].accents.split(' ').map(ch => `<button data-a="l-acc" data-k="${ch}" data-keep>${ch}</button>`).join('')}</div>` : ''}`;
  }
  let fb = '';
  if (cur.phase === 'hint') fb = `<div class="feedback warn"><div class="h">${icon('info', 'ic-sm')} Hinweis</div><div class="b">${esc(cur.hint)}</div></div>`;
  if (answered) {
    const full = ex.type === 'tiles' ? ex.ans[0] : ex.ans[0];
    fb = cur.ok ? `<div class="feedback ${cur.attempts > 1 ? 'warn' : 'good'}"><div class="h">${icon('check', 'ic-sm')} ${cur.attempts > 1 ? "Jetzt stimmt's" : 'Richtig'}</div>${ex.h ? `<div class="b">${esc(ex.h)}</div>` : ''}</div>`
      : `<div class="feedback bad"><div class="h">${icon('x', 'ic-sm')} Richtig wäre</div><div class="diff">${esc(full)}</div>${ex.h ? `<div class="b">${esc(ex.h)}</div>` : ''}</div>`;
  }
  const actions = answered ? `<button class="btn btn-primary btn-block btn-xl" data-a="l-next">Weiter</button>`
    : ex.type === 'mc' ? `<button class="btn btn-plain btn-block" data-a="l-skip">Weiß nicht</button>`
    : `<div class="btn-row"><button class="btn btn-secondary" data-a="l-skip">Weiß nicht</button><button class="btn btn-primary" data-a="l-check">Prüfen</button></div>`;
  const pct = Math.round(t.i / lesson.ex.length * 100);
  return `<div class="sess"><div class="sess-top"><button class="icon-btn" data-a="lesson-quit" aria-label="Beenden">${icon('close')}</button><div class="bar"><i style="width:${pct}%"></i></div><span class="cnt">${t.i + 1}/${lesson.ex.length}</span></div>
    <div class="sess-body"><div class="qcard">${exercisePrompt(ex)}</div>${input}${fb}</div><div class="sess-actions">${actions}</div></div>`;
}

function lessonPrepare(t) {
  const lesson = COURSES[t.lang].grammar.get(t.id);
  const ex = lesson.ex[t.i];
  t.cur = { ex, phase: 'q', attempts: 0, input: '' };
  prepareExercise(t.cur, ex);
}
function lessonEval(t, ok, hint) {
  const cur = t.cur;
  cur.attempts++;
  if (ok) { cur.ok = true; cur.phase = 'a'; if (cur.attempts === 1) t.right++; }
  else if (cur.attempts === 1 && hint) { cur.phase = 'hint'; cur.hint = hint; }
  else { cur.ok = false; cur.phase = 'a'; }
  render();
  if (cur.phase === 'a') {
    const ex = cur.ex;
    const full = ex.type === 'tiles' ? ex.ans[0] : ex.type === 'mc' && !/_{2,}/.test(ex.prompt) ? '' : ex.prompt.replace(/_{2,}/, ex.ans[0]);
    if (full) say(full.replace(/\s*\(.*?\)\s*$/, ''), t.lang);
  } else { const el = $('#lans'); if (el) el.focus(); }
}

/* ---------------- Texte ---------------- */
function viewTexts({ lang }) {
  const c = COURSES[lang];
  return `${backBtn(c.name)}<div class="page-head"><div class="eyebrow">${esc(c.name)}</div><h1 class="title-2">Lesen & Hören</h1>
    <p class="small muted" style="margin-top:6px">Kurze Texte aus Wörtern, die du schon kennst. Wörter antippen zeigt die Bedeutung, Sätze antippen die Übersetzung. Mit „Nachsprechen“ gibt es nach jedem Satz eine Pause zum Nachsprechen.</p></div>
    <div class="group">${c.texts.map(t => {
      const open = E.textUnlocked(D(), t);
      const read = D().texts[t.id];
      return `<button class="item" ${open ? `data-a="nav" data-view="text" data-lang="${lang}" data-id="${attr(t.id)}"` : 'disabled'}>${read ? `<span class="chip good">${icon('check', 'ic-sm')}</span>` : open ? '<span class="chip accent">neu</span>' : '<span class="chip">später</span>'}
        <div class="grow">${esc(t.title)}<small>${esc(t.de)}${open ? '' : ' · nach weiteren Lektionen'}</small></div>${open ? icon('chev', 'chev') : ''}</button>`;
    }).join('')}</div>`;
}

function tokenize(sentence, lang) {
  return sentence.split(/(\s+)/).map(tok => {
    if (/^\s+$/.test(tok)) return tok;
    const m = tok.match(/^([¿¡«"(]*)(.*?)([.,!?;:»")…]*)$/u);
    const [, pre, word, post] = m || ['', '', tok, ''];
    const key = norm(word, lang).replace(/ё/g, 'е');
    const g = COURSES[lang].gloss.get(key) || COURSES[lang].gloss.get(key.replace(/^(l'|d'|j'|qu'|n'|s'|c')/, ''));
    return `${esc(pre)}<span class="w ${g ? 'known' : ''}" data-a="gloss" data-w="${attr(word)}">${esc(word)}</span>${esc(post)}`;
  }).join('');
}

function viewText(t) {
  const c = COURSES[t.lang];
  const text = c.texts.find(x => x.id === t.id);
  t.show = t.show || {};
  t.ans = t.ans || {};
  const rows = text.sentences.map(([s, tr], i) => `<div class="sentence-row ${t.playing === i ? 'playing' : ''}" id="srow-${i}"><button class="icon-btn" data-a="t-say" data-i="${i}" style="width:40px;height:40px" aria-label="Satz anhören">${icon('play', 'ic-sm')}</button>
    <div class="grow"><div class="s">${tokenize(s, t.lang)}</div>${t.lang === 'ru' && D().settings.translit && t.show[i] ? `<div class="tl">${esc(translit(s))}</div>` : ''}
    ${t.show[i] ? `<div class="t">${esc(tr)}</div>` : `<button class="link-btn tiny" data-a="t-show" data-i="${i}" style="min-height:32px">Übersetzung</button>`}</div></div>`).join('');
  const qs = text.questions.map((q, qi) => {
    if (!t.opts) t.opts = {};
    if (!t.opts[qi]) t.opts[qi] = E.shuffle([q.a, ...q.opt]);
    const picked = t.ans[qi];
    return `<div style="margin-top:14px"><div class="small" style="font-weight:650">${esc(q.q)}</div><div class="opts">${t.opts[qi].map(o => {
      const cls = picked == null ? '' : o === q.a ? 'right' : o === picked ? 'wrong' : 'dim';
      return `<button class="opt ${cls}" data-a="t-q" data-q="${qi}" data-o="${attr(o)}" ${picked != null ? 'disabled' : ''}>${esc(o)}</button>`;
    }).join('')}</div></div>`;
  }).join('');
  const playing = t.playing != null;
  return `${backBtn('Texte')}<div class="page-head"><div class="eyebrow">${esc(c.name)} · Lesen & Hören</div><h1 class="title-2">${esc(text.title)}</h1></div>
    <div class="btn-row"><button class="btn ${playing && t.mode === 'read' ? 'btn-primary' : 'btn-secondary'}" data-a="t-play" data-mode="read">${icon(playing && t.mode === 'read' ? 'pause' : 'play', 'ic-sm')} Vorlesen</button>
    <button class="btn ${playing && t.mode === 'shadow' ? 'btn-primary' : 'btn-secondary'}" data-a="t-play" data-mode="shadow">${icon(playing && t.mode === 'shadow' ? 'pause' : 'speak', 'ic-sm')} Nachsprechen</button></div>
    <div class="card" style="margin-top:12px">${rows}</div>
    ${text.questions.length ? `<h2 class="section-title">Verstanden?</h2><div class="card">${qs}</div>` : ''}
    <div style="margin-top:18px"><button class="btn btn-primary btn-block" data-a="t-done">Text gelesen</button></div>`;
}

let textRun = 0;
async function playText(t, mode) {
  const run = ++textRun;
  const text = COURSES[t.lang].texts.find(x => x.id === t.id);
  t.mode = mode;
  const started = Date.now();
  for (let i = 0; i < text.sentences.length; i++) {
    if (run !== textRun || top() !== t) return;
    t.playing = i; render();
    const el = $('#srow-' + i); if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const s = text.sentences[i][0].replace(/^[^:]{1,20}:\s*/, '');
    const t0 = Date.now();
    await say(s, t.lang, { rate: mode === 'shadow' ? D().settings.slowRate + 0.1 : D().settings.rate });
    if (run !== textRun || top() !== t) return;
    if (mode === 'shadow') await new Promise(r => setTimeout(r, Math.max(1200, (Date.now() - t0) * 1.3)));
    else await new Promise(r => setTimeout(r, 350));
  }
  if (run === textRun && top() === t) {
    E.addTime(D(), t.lang, mode === 'shadow' ? 'speak' : 'listen', (Date.now() - started) / 1000);
    save();
    t.playing = null; render();
  }
}

/* ---------------- Aussprache-Training (Minimalpaare) ---------------- */
function mpAccuracy(id) {
  const h = D().mp[id] || [];
  if (!h.length) return null;
  const last = h.slice(-20);
  return { pct: Math.round(last.reduce((a, x) => a + x, 0) / last.length * 100), n: h.length };
}
function viewPairs({ lang }) {
  const c = COURSES[lang];
  const voices = S.voicesFor(langVariant(lang));
  return `${backBtn(c.name)}<div class="page-head"><div class="eyebrow">${esc(c.name)}</div><h1 class="title-2">Aussprache-Training</h1>
    <p class="small muted" style="margin-top:6px">Du hörst ein Wort und wählst, welches es war. Hören lernt man vor dem Sprechen: Wer zwei Laute sicher unterscheidet, spricht sie auch besser aus. Die App wechselt dabei Stimmen und Tempo.</p></div>
    ${voices.length ? `<p class="group-foot" style="padding-left:4px;margin-bottom:10px">${plural(voices.length, 'Stimme', 'Stimmen')} gefunden${voices.length < 3 ? ' – mit mehr Stimmen (iOS-Einstellungen) wird das Training abwechslungsreicher' : ''}.</p>` : `<div class="note warn">${icon('alert')}<span>Keine Stimme für ${esc(c.name)} gefunden. Lade sie in den iOS-Einstellungen unter Bedienungshilfen → Gesprochene Inhalte → Stimmen.</span></div>`}
    <div class="group">${c.contrasts.map(k => {
      const a = mpAccuracy(k.id);
      return `<button class="item" data-a="nav" data-view="trainer" data-lang="${lang}" data-id="${attr(k.id)}" ${voices.length ? '' : 'disabled'}>
        <div class="grow">${esc(k.label)}<small>${esc(k.pairs.slice(0, 3).map(p => p[0][0] + ' – ' + p[1][0]).join(' · '))}</small></div>
        ${a ? `<span class="chip ${a.pct >= 90 ? 'good' : a.pct >= 70 ? 'warn' : 'bad'}">${a.pct} %</span>` : ''}${icon('chev', 'chev')}</button>`;
    }).join('')}</div>
    <p class="group-foot">Ab dauerhaft über 90 % kannst du einen Kontrast ruhen lassen.</p>`;
}

function trainerRound(t) {
  const k = COURSES[t.lang].contrasts.find(x => x.id === t.id);
  const pair = k.pairs[Math.floor(Math.random() * k.pairs.length)];
  const which = Math.random() < 0.5 ? 0 : 1;
  const voices = S.voicesFor(langVariant(t.lang));
  t.round = { pair, which, voice: voices.length ? voices[Math.floor(Math.random() * voices.length)] : null, rate: 0.9 + Math.random() * 0.2, answered: null };
}
function trainerPlay(t, idx = null) {
  const r = t.round;
  const w = r.pair[idx == null ? r.which : idx][0];
  say(w, t.lang, { voice: r.voice, rate: r.rate });
}
function viewTrainer(t) {
  const k = COURSES[t.lang].contrasts.find(x => x.id === t.id);
  if (t.n >= 20) {
    const pct = Math.round(t.right / t.n * 100);
    return `<div class="done-hero"><div class="eyebrow">${esc(k.label)}</div><div class="big">${pct} %</div><p class="muted">${t.right} von ${t.n} richtig gehört</p></div>
      <div class="stack"><button class="btn btn-primary btn-block btn-xl" data-a="tr-again">Noch 20 Runden</button><button class="btn btn-secondary btn-block" data-a="back">Fertig</button></div>`;
  }
  const r = t.round;
  const ans = r.answered;
  const btn = i => {
    const [w, g] = r.pair[i];
    const cls = ans == null ? '' : i === r.which ? 'right' : i === ans ? 'wrong' : 'dim';
    return `<button class="opt two ${cls}" data-a="tr-pick" data-i="${i}" ${ans != null ? 'disabled' : ''}>${esc(w)}${g ? `<br><small class="faint" style="font-size:13px">${esc(g)}</small>` : ''}</button>`;
  };
  return `<div class="sess"><div class="sess-top"><button class="icon-btn" data-a="back" aria-label="Beenden">${icon('close')}</button><div class="bar"><i style="width:${t.n * 5}%"></i></div><span class="cnt">${t.n + 1}/20</span></div>
    <div class="sess-body"><div class="qcard"><span class="kind chip">${esc(k.label)}</span>
      <button class="play-big" data-a="tr-play" aria-label="Nochmal hören">${icon('play')}</button><div class="sub">Welches Wort hörst du?</div>
      ${r.voice ? `<div class="tiny faint" style="margin-top:6px">Stimme: ${esc(r.voice.name || r.voice.lang)}</div>` : ''}</div>
      <div class="opts grid2">${btn(0)}${btn(1)}</div>
      ${ans != null ? `<div class="btn-row" style="margin-top:12px"><button class="btn btn-secondary" data-a="tr-hear" data-i="0">${icon('play', 'ic-sm')} ${esc(r.pair[0][0])}</button><button class="btn btn-secondary" data-a="tr-hear" data-i="1">${icon('play', 'ic-sm')} ${esc(r.pair[1][0])}</button></div>` : ''}</div>
    <div class="sess-actions">${ans != null ? `<button class="btn btn-primary btn-block btn-xl" data-a="tr-next">Weiter</button>` : ''}</div></div>`;
}

/* ---------------- Alphabet ---------------- */
function viewAlphabet({ lang }) {
  const d = D(), c = COURSES[lang];
  const p = E.alphabetProgress(d, lang);
  const groups = c.alphabetGroups.map(g => {
    const letters = c.letters.filter(L => L.group === g.title);
    return `<h2 class="section-title">${esc(g.title)}</h2>${g.note ? `<p class="small muted" style="margin:-6px 2px 10px">${esc(g.note)}</p>` : ''}
      <div class="letter-grid">${letters.map(L => {
        const card = d.cards[L.id + '#lr'];
        const st = !card || card.S == null ? '' : card.s === F.State.Review && card.reps >= 3 ? 'known' : 'learning';
        return `<button class="letter ${st}" data-a="letter" data-lang="${lang}" data-id="${attr(L.id)}"><div><b>${esc(L.t.split(' ')[0])}</b><small>${esc(L.sound)}</small></div></button>`;
      }).join('')}</div>`;
  }).join('');
  return `${backBtn(c.name)}<div class="page-head"><div class="eyebrow">${esc(c.name)}</div><h1 class="title-2">Kyrillisches Alphabet</h1>
    <p class="small muted" style="margin-top:6px">Gelernt wird in Gruppen, nicht nach dem ABC: erst die echten Freunde, dann die falschen Freunde, dann neue Formen. Pro Tag kommen bis zu 8 neue Buchstaben.</p></div>
    <div class="card"><div class="row between"><span>${p.introduced}/${p.total} eingeführt · ${p.ok} sicher</span>${E.alphabetDone(d, lang) ? '<span class="chip good">fertig</span>' : ''}</div>
      <div class="bar" style="margin-top:10px"><i style="width:${Math.round(p.ok / p.total * 100)}%"></i></div>
      <label class="row between" style="margin-top:14px"><span class="small">Alphabet-Phase überspringen<br><span class="faint tiny">Wenn du Kyrillisch schon lesen kannst</span></span><span class="switch"><input type="checkbox" data-a="alpha-skip" data-lang="${lang}" ${d.alphaSkip[lang] ? 'checked' : ''}><span></span></span></label></div>
    ${groups}
    <p class="group-foot" style="padding-left:2px;margin-top:14px">Grüner Rand: sicher · gelber Rand: in Arbeit. Antippen spielt ein Beispielwort ab.</p>`;
}

/* ---------------- Wortliste ---------------- */
function itemStatus(id) {
  const c = D().cards[id + '#r'];
  if (!c) return '';
  if (c.sus === 'leech') return 'leech';
  return c.S >= 21 ? 'known' : 'learning';
}
function viewWords(t) {
  const c = COURSES[t.lang];
  const d = D();
  const focus = d.settings.langs[t.lang].focus;
  const q = (t.q || '').toLowerCase();
  const leech = E.leeches(d, t.lang);
  const units = c.units.map(u => {
    const items = u.items.filter(it => !q || it.t.toLowerCase().includes(q) || it.de.toLowerCase().includes(q));
    if (!items.length) return '';
    const done = u.items.filter(it => d.intro[it.id]).length;
    return `<div class="group-head row between" style="padding-right:4px"><span>${esc(u.title)} · ${done}/${u.items.length}</span>
      ${done < u.items.length ? `<button class="link-btn tiny" data-a="focus" data-lang="${t.lang}" data-u="${attr(u.id)}" style="min-height:32px">${focus === u.id ? 'wird bevorzugt ✓' : 'als Nächstes lernen'}</button>` : ''}</div>
      <div class="group">${items.map(it => `<button class="item wordrow" data-a="say" data-lang="${t.lang}" data-text="${attr(it.t)}"><span class="dot ${itemStatus(it.id)}"></span>
        <div class="grow"><span class="t">${esc(it.t)}</span>${it.ff ? ' <span class="chip warn">falscher Freund</span>' : ''}<small>${esc(it.de)}${t.lang === 'ru' ? ' · ' + esc(translit(it.t)) : ''}</small></div></button>`).join('')}</div>`;
  }).join('');
  return `${backBtn(c.name)}<div class="page-head"><div class="eyebrow">${esc(c.name)}</div><h1 class="title-2">Lektionen & Wörter</h1>
    <p class="small muted" style="margin-top:6px">Neue Wörter kommen in dieser Reihenfolge. Mit „als Nächstes lernen“ ziehst du eine Lektion vor.</p></div>
    <input class="search" type="search" placeholder="Suchen …" value="${attr(t.q || '')}" data-input="word-search" autocomplete="off" autocorrect="off" autocapitalize="off">
    <div class="row wrap" style="margin-top:10px;gap:14px"><span class="tiny faint row" style="gap:6px"><span class="dot"></span>neu</span><span class="tiny faint row" style="gap:6px"><span class="dot learning"></span>in Arbeit</span><span class="tiny faint row" style="gap:6px"><span class="dot known"></span>gefestigt (≥ 3 Wochen)</span></div>
    ${leech.length ? `<div class="note warn" style="margin-top:12px">${icon('alert')}<span><strong>${leech.length} schwierige Karten</strong> sind pausiert (8× vergessen). Tipp: Eselsbrücke ausdenken, Beispielsatz laut lesen – dann wieder aktivieren. <button class="link-btn" data-a="leech-reset" data-lang="${t.lang}">Wieder aktivieren</button></span></div>` : ''}
    <div id="word-units">${units}</div>`;
}

/* ---------------- Fortschritt ---------------- */
function viewStats() {
  const d = D();
  const st = E.streakInfo(d);
  const cons = E.consistency(d);
  const days = E.lastDays(d, Date.now(), 30);
  const goal = d.settings.goalMin;
  const chart = barChart({
    id: 'days', values: days.map(x => Math.round(x.sec / 60)), goal,
    labels: days.map((x, i) => (i % 7 === 2 || i === days.length - 1) ? new Date(F.dayStart(x.idx)).toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' }) : ''),
    tips: days.map(x => `${new Date(F.dayStart(x.idx)).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' })}: ${Math.round(x.sec / 60)} Min, ${x.n} Abfragen`),
  });
  const sk = E.weekSkills(d);
  const maxSk = Math.max(60, ...Object.values(sk));
  const neglected = ['listen', 'speak'].filter(k => sk[k] < 60);
  const langs = activeLangs().map(l => {
    const s = E.langStats(d, l);
    const fc = barChart({
      id: 'fc-' + l, values: s.forecast, height: 70,
      labels: s.forecast.map((_, i) => i === 0 ? 'heute' : DAYS_SHORT[new Date(F.dayStart(E.today() + i)).getDay()]),
      tips: s.forecast.map((v, i) => `${i === 0 ? 'Heute' : i === 1 ? 'Morgen' : 'In ' + i + ' Tagen'}: ${v} fällig`),
      tipIndex: 0,
    });
    return `<div class="card"><div class="row"><span class="badge ${l}">${l.toUpperCase()}</span><div class="grow"><div class="title-3">${esc(COURSES[l].name)}</div><div class="small muted">${s.introduced}/${s.total} eingeführt</div></div></div>
      <div class="stat-grid"><div class="stat"><b>≈ ${s.recall}</b><span>heute abrufbar</span></div><div class="stat"><b>${s.mature}</b><span>gefestigt (≥ 3 Wo.)</span></div>
      <div class="stat"><b>${s.ret.rate == null ? '–' : Math.round(s.ret.rate * 100) + ' %'}</b><span>Behalten (30 Tage)</span></div><div class="stat"><b>${s.due}</b><span>jetzt fällig</span></div></div>
      <div class="small muted" style="margin-top:14px;font-weight:650">Fällig in den nächsten 7 Tagen</div>${fc}</div>`;
  }).join('');
  return `<div class="page-head"><div class="eyebrow">Fortschritt</div><h1 class="large-title">Deine Kurve</h1></div>
    <div class="card"><div class="row between"><div class="streak"><span class="flame">${icon('flame')}</span><span class="big">${st.streak}</span><span class="muted">${st.streak === 1 ? 'Tag' : 'Tage'}</span></div>
      <div class="small muted" style="text-align:right">Bestwert ${st.best}<br>${st.freezes} Joker</div></div>
      <div class="small muted" style="margin-top:8px"><b style="color:var(--text)">${cons.active} von ${cons.n} Tagen</b> gelernt – Regelmäßigkeit zählt mehr als die Serie.</div>
      <div class="small muted" style="margin-top:14px;font-weight:650">Minuten pro Tag (gestrichelt: Tagesziel ${goal} Min)</div>${chart}</div>
    <h2 class="section-title">Diese Woche nach Fertigkeit</h2>
    <div class="card">${E.SKILLS.map(k => `<div class="hbar"><span>${E.SKILL_LABEL[k]}</span><div class="track"><i style="width:${Math.round(sk[k] / maxSk * 100)}%"></i></div><span class="v">${Math.round(sk[k] / 60)} Min</span></div>`).join('')}
      ${neglected.length ? `<p class="small muted" style="margin-top:12px">${neglected.map(k => E.SKILL_LABEL[k]).join(' und ')} kam${neglected.length > 1 ? 'en' : ''} diese Woche kaum vor. Probier das Aussprache-Training oder „Nachsprechen“ bei den Texten.</p>` : ''}</div>
    <h2 class="section-title">Sprachen</h2>${langs || '<p class="muted">Keine Sprache aktiv.</p>'}
    <p class="group-foot">„Heute abrufbar“ ist die Summe der Abrufwahrscheinlichkeiten aller Wörter – also wie viele du jetzt im Schnitt wüsstest. „Behalten“ zählt nur echte Wiederholungen nach mindestens einem Tag; Ziel sind etwa 90 %.</p>`;
}

/* ---------------- Einstellungen ---------------- */
function voiceOptions(l) {
  const vs = S.voicesFor(langVariant(l));
  const sel = D().settings.voices[l] || '';
  return `<option value="">Automatisch</option>${vs.map(v => `<option value="${attr(v.voiceURI)}" ${v.voiceURI === sel ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}`;
}
function viewSettings() {
  const s = D().settings;
  const kb = Math.round(storageSize() / 1024);
  const variants = { en: [['en-GB', 'Britisch'], ['en-US', 'Amerikanisch']], es: [['es-ES', 'Spanien'], ['es-MX', 'Mexiko']], fr: [['fr-FR', 'Frankreich'], ['fr-CA', 'Kanada']], ru: [['ru-RU', 'Russland']] };
  const sw = (key, title, sub) => `<label class="item"><div class="grow">${title}${sub ? `<small>${sub}</small>` : ''}</div><span class="switch"><input type="checkbox" data-a="set-bool" data-k="${key}" ${s[key] ? 'checked' : ''}><span></span></span></label>`;
  return `<div class="page-head"><div class="eyebrow">${APP_NAME} ${APP_VERSION}</div><h1 class="large-title">Einstellungen</h1></div>
    <div class="group-head">Sprachen</div>
    <div class="group">${LANG_ORDER.map(l => `<label class="item"><span class="badge ${l}">${l.toUpperCase()}</span><div class="grow">${esc(COURSES[l].name)}<small>${s.langs[l].newPerDay} neue pro Tag</small></div><span class="switch"><input type="checkbox" data-a="set-lang" data-lang="${l}" ${s.langs[l].on ? 'checked' : ''}><span></span></span></label>`).join('')}</div>
    <div class="group-head">Tagesziel</div>
    <div class="group"><div class="item"><div class="grow">Minuten pro Tag</div><div class="seg" style="width:200px">${[5, 10, 15, 20].map(m => `<button data-a="set-goal" data-m="${m}" aria-pressed="${s.goalMin === m}">${m}</button>`).join('')}</div></div>
      <div class="item" style="flex-wrap:wrap"><div class="grow" style="min-width:100%">Geplante Ruhetage<small>Unterbrechen die Serie nicht</small></div>
      <div class="seg" style="width:100%">${[1, 2, 3, 4, 5, 6, 0].map(dw => `<button data-a="set-rest" data-d="${dw}" aria-pressed="${s.restDays.includes(dw)}">${DAYS_SHORT[dw]}</button>`).join('')}</div></div></div>
    <div class="group-head">Wiederholung</div>
    <div class="group"><div class="item"><div class="grow">Ziel-Behaltensrate<small>90 % ist der beste Kompromiss aus Aufwand und Behalten</small></div><select data-change="retention">${[0.85, 0.9, 0.95].map(r => `<option value="${r}" ${s.retention === r ? 'selected' : ''}>${Math.round(r * 100)} %</option>`).join('')}</select></div>
      ${sw('flip4', 'Vier Bewertungsknöpfe', 'Nochmal / Schwer / Gut / Leicht statt zwei Knöpfen')}
      ${sw('strictArticle', 'Artikel streng prüfen', 'Falscher Artikel zählt als Fehler (empfohlen)')}</div>
    <div class="group-head">Ton & Sprache</div>
    <div class="group">${sw('autoplay', 'Automatisch vorlesen', 'Wörter beim Anzeigen abspielen')}
      <div class="item"><div class="grow">Sprechtempo</div><div class="seg" style="width:200px">${[[0.85, 'ruhig'], [1, 'normal'], [1.1, 'flott']].map(([r, l]) => `<button data-a="set-rate" data-r="${r}" aria-pressed="${s.rate === r}">${l}</button>`).join('')}</div></div>
      ${LANG_ORDER.map(l => `<div class="item"><div class="grow">${esc(COURSES[l].name)}<small>Aussprache-Variante und Stimme</small></div>
        ${variants[l].length > 1 ? `<select data-change="variant" data-lang="${l}" style="max-width:34%">${variants[l].map(([v, n]) => `<option value="${v}" ${s.variant[l] === v ? 'selected' : ''}>${n}</option>`).join('')}</select>` : ''}
        <select data-change="voice" data-lang="${l}" style="max-width:40%">${voiceOptions(l)}</select></div>`).join('')}
      ${sw('asr', 'Spracherkennung (Test)', S.asrAvailable ? 'Beim Sprechen prüft das iPhone, ob es dich verstanden hat. Kann in der Home-Bildschirm-App unzuverlässig sein.' : 'Auf diesem Gerät nicht verfügbar')}
      ${sw('cyrKeypad', 'Kyrillische App-Tastatur', 'Für Russisch ohne iOS-Russisch-Tastatur')}
      ${sw('translit', 'Umschrift für Russisch', 'Lautschrift unter kyrillischen Wörtern (nach dem Aufdecken)')}</div>
    <div class="group-head">Daten</div>
    <div class="group"><button class="item" data-a="export">${icon('download')}<div class="grow">Backup exportieren<small>${s.lastBackupAt ? 'Zuletzt: ' + new Date(s.lastBackupAt).toLocaleDateString('de-DE') : 'Noch nie'}</small></div></button>
      <label class="item" style="cursor:pointer">${icon('upload')}<div class="grow">Backup importieren<small>Ersetzt alle Daten auf diesem Gerät</small></div><input type="file" accept="application/json,.json" data-change="import" hidden></label>
      <div class="item"><div class="grow">Speicher belegt<small>${D().log.length} Einträge im Lernprotokoll</small></div><span class="val">${kb} KB</span></div>
      <button class="item danger" data-a="reset">${icon('trash')}<div class="grow">Alle Daten löschen</div></button></div>
    <p class="group-foot">Alles bleibt auf deinem Gerät (localStorage) – kein Konto, kein Server. Das Backup enthält auch das komplette Lernprotokoll.</p>
    <div class="group-head">So funktioniert die App</div>
    <div class="card small muted md">${md(`**Verteilte Wiederholung (FSRS-6):** Jede Karte hat eine geschätzte Stabilität. Sie ist fällig, wenn die Abrufwahrscheinlichkeit auf das Ziel (90 %) gesunken ist. Jede erfolgreiche Wiederholung verlängert den Abstand.

**Zwei Richtungen:** Erst „Verstehen“ (Fremdsprache → Deutsch). Nach der ersten erfolgreichen Wiederholung an einem späteren Tag kommt „Sagen“ (Deutsch → Fremdsprache) dazu – Verstehen überträgt sich nur teilweise aufs Sprechen.

**Bewertung:** Ein Fehlversuch zählt als „nicht gewusst“, auch wenn der zweite klappt. Akzent- und kleine Tippfehler zählen als „schwer“, nicht als Fehler.

**Lernarten:** Sie ändern nur, wie eine fällige Karte gezeigt wird. Ein Treffer im Auswahl-Quiz zählt nur fürs Verstehen.`)}</div>`;
}

/* ---------------- Backup ---------------- */
async function exportData() {
  const payload = Object.assign({ app: APP_NAME, appVersion: APP_VERSION, exportedAt: new Date().toISOString() }, D());
  const json = JSON.stringify(payload, (k, v) => (k === '_cidMap' ? undefined : v));
  const name = `sprachkurve-backup-${E.todayKey()}.json`;
  let file = null;
  try { file = new File([json], name, { type: 'application/json' }); } catch (e) {}
  if (file && navigator.canShare && navigator.share) {
    try {
      if (navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Sprachkurve-Backup' }); markBackup(); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(file || new Blob([json], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500);
  markBackup();
}
function markBackup() { D().settings.lastBackupAt = Date.now(); save(); toast('Backup exportiert'); render(); }
async function importFile(file) {
  let parsed;
  try { parsed = JSON.parse(await file.text()); } catch (e) { return sheet({ title: 'Import fehlgeschlagen', text: 'Die Datei ist keine gültige JSON-Datei.' }); }
  if (!parsed || parsed.app !== APP_NAME || !parsed.cards) return sheet({ title: 'Import fehlgeschlagen', text: 'Das ist kein Sprachkurve-Backup.' });
  const n = Object.keys(parsed.cards).length;
  const ok = await sheet({ title: 'Backup importieren?', text: `Das Backup vom ${new Date(parsed.exportedAt).toLocaleDateString('de-DE')} mit ${n} Karten ersetzt alle Daten auf diesem Gerät.`, actions: [{ label: 'Importieren', value: true, kind: 'primary' }, { label: 'Abbrechen', value: false }] });
  if (!ok) return;
  delete parsed.app; delete parsed.appVersion; delete parsed.exportedAt;
  replaceData(parsed);
  ui.stack = []; render();
  toast('Backup importiert');
}

/* ---------------- Aktionen ---------------- */
const actions = {
  tab: el => { ui.tab = el.dataset.tab; ui.stack = []; S.stop(); render(); },
  back: () => { textRun++; pop(); },
  nav: el => {
    const p = { lang: el.dataset.lang, id: el.dataset.id };
    if (el.dataset.view === 'trainer') {
      S.stop(); ui.stack.push({ view: 'trainer', ...p, n: 0, right: 0 });
      const t = top(); trainerRound(t); render(); window.scrollTo(0, 0); trainerPlay(t); return;
    }
    push(el.dataset.view, p);
  },
  'open-lang': el => push('lang', { lang: el.dataset.lang }),
  start: el => startSession(el.dataset.lang, { size: el.dataset.size }),
  method: el => {
    const ls = D().settings.langs[el.dataset.lang];
    const m = el.dataset.m;
    const set = new Set(ls.methods);
    if (set.has(m)) { if (set.size === 1) return toast('Mindestens eine Lernart braucht es.'); set.delete(m); } else set.add(m);
    ls.methods = E.METHODS.filter(x => set.has(x));
    save(); render();
  },
  newper: el => {
    const ls = D().settings.langs[el.dataset.lang];
    ls.newPerDay = Math.max(0, Math.min(30, ls.newPerDay + +el.dataset.d));
    save(); render();
  },
  say: el => say(el.dataset.text, el.dataset.lang),
  focus: el => {
    const ls = D().settings.langs[el.dataset.lang];
    ls.focus = ls.focus === el.dataset.u ? null : el.dataset.u;
    save(); render(); toast(ls.focus ? 'Diese Lektion kommt als Nächstes dran.' : 'Normale Reihenfolge');
  },
  'leech-reset': el => {
    for (const id of E.leeches(D(), el.dataset.lang)) { delete D().cards[id].sus; D().cards[id].lapses = 0; }
    save(); render(); toast('Wieder aktiv');
  },
  letter: el => {
    const L = COURSES[el.dataset.lang].byId.get(el.dataset.id);
    if (L.ex) say(L.ex[0], el.dataset.lang);
    toast(`${L.t} = ${L.sound} · ${L.ex ? L.ex[0].normalize('NFC') + ' (' + L.ex[1] + ')' : ''}`, 3200);
  },
  'alpha-skip': el => { D().alphaSkip[el.dataset.lang] = el.checked; save(); render(); },
  // Grammatik-Lektion
  'lesson-start': () => { const t = top(); t.phase = 'ex'; t.i = 0; t.right = 0; lessonPrepare(t); render(); const i = $('#lans'); if (i) i.focus(); },
  'lesson-again': () => { const t = top(); t.phase = 'ex'; t.i = 0; t.right = 0; lessonPrepare(t); render(); },
  'lesson-quit': () => { const t = top(); t.phase = 'learn'; render(); },
  'l-pick': el => {
    const t = top(), cur = t.cur, i = +el.dataset.i, o = cur.options[i];
    cur.picked = i; cur.attempts = 1; cur.ok = o.right; cur.phase = 'a';
    if (o.right) t.right++;
    render();
    if (/_{2,}/.test(cur.ex.prompt)) say(cur.ex.prompt.replace(/_{2,}/, cur.ex.ans[0]), t.lang);
  },
  'l-tile': el => { const c = top().cur; const i = +el.dataset.i; if (!c.picked.includes(i)) c.picked.push(i); render(); },
  'l-tile-del': el => { top().cur.picked.splice(+el.dataset.k, 1); render(); },
  'l-acc': el => { const inp = $('#lans'); if (!inp) return; inp.setRangeText(el.dataset.k, inp.selectionStart ?? inp.value.length, inp.selectionEnd ?? inp.value.length, 'end'); inp.focus(); },
  'l-check': () => {
    const t = top(), cur = t.cur, ex = cur.ex;
    if (ex.type === 'tiles') {
      const val = cur.picked.map(i => cur.tiles[i].w).join(' ');
      return lessonEval(t, norm(val, t.lang) === norm(ex.ans[0], t.lang), 'Noch nicht – prüfe die Wortstellung.');
    }
    const inp = $('#lans'); cur.input = inp ? inp.value : '';
    if (!cur.input.trim()) return toast('Tippe deine Antwort.');
    const res = checkAnswer(cur.input, ex.ans, t.lang, { wrong: ex.wrong });
    lessonEval(t, res.verdict !== 'wrong', res.hint || ex.h || 'Schau dir die Regel noch einmal an.');
  },
  'l-skip': () => { const t = top(); t.cur.attempts = 2; t.cur.ok = false; t.cur.phase = 'a'; render(); },
  'l-next': () => {
    const t = top();
    const lesson = COURSES[t.lang].grammar.get(t.id);
    t.i++;
    if (t.i >= lesson.ex.length) {
      t.score = t.right / lesson.ex.length;
      t.phase = 'done';
      E.finishLesson(D(), t.id, t.score);
      E.addTime(D(), t.lang, 'grammar', lesson.ex.length * 15);
      save(); render(); return;
    }
    lessonPrepare(t); render(); const i = $('#lans'); if (i) i.focus();
  },
  // Texte
  'gloss': el => {
    const t = top(); const c = COURSES[t.lang];
    const key = norm(el.dataset.w, t.lang).replace(/ё/g, 'е');
    const g = c.gloss.get(key) || c.gloss.get(key.replace(/^(l'|d'|j'|qu'|n'|s'|c')/, ''));
    say(el.dataset.w, t.lang);
    if (!g) return toast(`${el.dataset.w} – noch nicht im Kurs`);
    const canLearn = g.id && !D().intro[g.id];
    sheet({ title: el.dataset.w, html: `<p class="title-3" style="margin-top:4px">${esc(g.de)}</p>${g.t && g.t !== el.dataset.w ? `<p class="small muted">Grundform: ${esc(g.t)}</p>` : ''}${t.lang === 'ru' ? `<p class="tl">${esc(translit(el.dataset.w))}</p>` : ''}`,
      actions: canLearn ? [{ label: 'Jetzt lernen', value: 'learn', kind: 'primary' }, { label: 'Schließen', value: null }] : [{ label: 'Schließen', value: null, kind: 'primary' }] })
      .then(v => { if (v === 'learn') { E.introduce(D(), g, Date.now()); save(); toast('Kommt in deiner nächsten Sitzung dran.'); } });
  },
  't-show': el => { const t = top(); t.show[+el.dataset.i] = true; render(); },
  't-say': el => { const t = top(); textRun++; t.playing = null; const s = COURSES[t.lang].texts.find(x => x.id === t.id).sentences[+el.dataset.i][0]; say(s.replace(/^[^:]{1,20}:\s*/, ''), t.lang); },
  't-play': el => {
    const t = top();
    if (t.playing != null && t.mode === el.dataset.mode) { textRun++; S.stop(); t.playing = null; render(); return; }
    S.stop(); playText(t, el.dataset.mode);
  },
  't-q': el => { const t = top(); t.ans[+el.dataset.q] = el.dataset.o; render(); },
  't-done': () => {
    const t = top();
    D().texts[t.id] = Date.now();
    E.addTime(D(), t.lang, 'read', 120);
    save(); toast('Text als gelesen markiert'); textRun++; pop();
  },
  // Minimalpaare
  'tr-play': () => trainerPlay(top()),
  'tr-hear': el => trainerPlay(top(), +el.dataset.i),
  'tr-pick': el => {
    const t = top(); const r = t.round;
    r.answered = +el.dataset.i;
    const ok = r.answered === r.which;
    t.n++; if (ok) t.right++;
    const h = D().mp[t.id] = D().mp[t.id] || [];
    h.push(ok ? 1 : 0); if (h.length > 40) h.splice(0, h.length - 40);
    E.addTime(D(), t.lang, 'listen', 6);
    save(); render();
    if (ok) setTimeout(() => { if (top() === t && t.round === r && t.n < 20) { trainerRound(t); render(); trainerPlay(t); } }, 900);
  },
  'tr-next': () => { const t = top(); if (t.n >= 20) { render(); return; } trainerRound(t); render(); trainerPlay(t); },
  'tr-again': () => { const t = top(); t.n = 0; t.right = 0; trainerRound(t); render(); trainerPlay(t); },
  tip: el => { const box = document.getElementById('tip-' + el.dataset.chart); if (box) box.textContent = el.dataset.tip; },
  // Onboarding
  'onb-lang': el => { D().settings.langs[el.dataset.lang].on = el.checked; save(); render(); },
  'onb-goal': el => { D().settings.goalMin = +el.dataset.m; save(); render(); },
  'onb-next': () => { ui.onb = (ui.onb || 0) + 1; render(); },
  'onb-back': () => { ui.onb = Math.max(0, (ui.onb || 0) - 1); render(); },
  'onb-done': () => {
    D().settings.onboarded = true; save(); render();
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  },
  // Einstellungen
  'set-lang': el => { D().settings.langs[el.dataset.lang].on = el.checked; save(); render(); },
  'set-goal': el => { D().settings.goalMin = +el.dataset.m; save(); render(); },
  'set-rate': el => { D().settings.rate = +el.dataset.r; save(); render(); say('Hola, ¿qué tal?', 'es'); },
  'set-rest': el => {
    const s = D().settings; const dw = +el.dataset.d;
    s.restDays = s.restDays.includes(dw) ? s.restDays.filter(x => x !== dw) : [...s.restDays, dw];
    if (s.restDays.length > 2) { s.restDays.shift(); toast('Höchstens zwei Ruhetage pro Woche'); }
    save(); render();
  },
  'set-bool': el => { D().settings[el.dataset.k] = el.checked; save(); render(); },
  export: () => exportData(),
  reset: async () => {
    const ok = await sheet({ title: 'Alle Daten löschen?', text: 'Fortschritt, Protokoll und Einstellungen werden unwiderruflich gelöscht. Exportiere vorher ein Backup.', actions: [{ label: 'Endgültig löschen', value: true, kind: 'bad' }, { label: 'Abbrechen', value: false }] });
    if (!ok) return;
    replaceData(E.defaultData()); ui.stack = []; ui.tab = 'learn'; ui.onb = 0; render();
  },
  ...sessionActions,
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]');
  if (!el || el.disabled) return;
  const fn = actions[el.dataset.a];
  if (!fn) return;
  if (el.tagName === 'INPUT') { fn(el, e); return; }
  e.preventDefault();
  fn(el, e);
});
// Akzent- und Tastatur-Knöpfe sollen den Fokus im Eingabefeld nicht stehlen
document.addEventListener('pointerdown', e => { if (e.target.closest('[data-keep]')) e.preventDefault(); });
document.addEventListener('mousedown', e => { if (e.target.closest('[data-keep]')) e.preventDefault(); });
document.addEventListener('keydown', e => {
  if (ui.session) return sessionKeydown(e);
  const t = top();
  if (t && t.view === 'lesson' && t.phase === 'ex' && e.key === 'Enter') {
    e.preventDefault();
    if (t.cur.phase === 'a') actions['l-next'](); else if (t.cur.ex.type !== 'mc') actions['l-check']();
  }
});
document.addEventListener('change', e => {
  const el = e.target;
  const k = el.dataset && el.dataset.change;
  if (!k) return;
  const s = D().settings;
  if (k === 'retention') s.retention = +el.value;
  if (k === 'voice') { if (el.value) s.voices[el.dataset.lang] = el.value; else delete s.voices[el.dataset.lang]; say(COURSES[el.dataset.lang].items[0].t, el.dataset.lang); }
  if (k === 'variant') { s.variant[el.dataset.lang] = el.value; delete s.voices[el.dataset.lang]; }
  if (k === 'import') { if (el.files && el.files[0]) importFile(el.files[0]); return; }
  save(); render();
});
let searchTimer = null;
document.addEventListener('input', e => {
  if (e.target.dataset && e.target.dataset.input === 'word-search') {
    const t = top(); t.q = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      const box = $('#word-units');
      if (!box) return;
      const tmp = document.createElement('div');
      tmp.innerHTML = viewWords(t);
      box.innerHTML = tmp.querySelector('#word-units').innerHTML;
    }, 150);
  }
});
S.onVoices(() => { if (!ui.session && (ui.tab === 'settings' || top())) render(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && !ui.session) render(); });

render();

if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !location.search.includes('nosw')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(err => console.warn('Service Worker:', err)));
}

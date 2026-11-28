// Simuliert 90 Lerntage mit allen vier Sprachen und prüft Invarianten der Lernlogik.
// Aufruf: node tests/simulate.mjs
import * as E from '../js/engine.js';
import * as F from '../js/fsrs.js';
import { COURSES, LANG_ORDER } from '../js/content.js';

let seed = 42;
const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const d = E.defaultData();
d.settings.onboarded = true;
let now = new Date(2026, 0, 5, 18, 0).getTime();
const DAY = 86400000;
const fail = (...a) => { console.log('FEHLER', ...a); process.exitCode = 1; };
let reviews = 0, sessions = 0, skippedDays = 0;
for (let day = 0; day < 90; day++) {
  if (day % 11 === 5) { skippedDays++; now += DAY; continue; } // ab und zu einen Tag auslassen
  for (const lang of LANG_ORDER) {
    const s = E.buildSession(d, lang, { now, rand });
    sessions++;
    const q = s.queue.slice();
    const appear = {};
    for (let i = 0; i < q.length && i < 400; i++) {
      const e = q[i];
      if (e.type === 'intro') {
        const it = COURSES[lang].byId.get(e.id);
        const id = E.introduce(d, it, now);
        q.splice(Math.min(q.length, i + 4), 0, { type: 'card', id, fmt: 'mc-r' });
        continue;
      }
      appear[e.id] = (appear[e.id] || 0) + 1;
      const c = d.cards[e.id];
      const R = c.S == null ? 0.7 : F.retrievability(c, now);
      const G = rand() < Math.max(0.55, R) ? (rand() < 0.15 ? 2 : 3) : 1;
      E.applyGrade(d, e.id, G, now, { dur: 6000, fmt: e.fmt, skill: E.skillOfFormat(e.fmt) });
      reviews++;
      const nc = d.cards[e.id];
      if (!isFinite(nc.S) || !isFinite(nc.D) || nc.D < 1 || nc.D > 10) fail('ungültig', e.id, nc);
      if (nc.due <= now - 1000 && !nc.sus) fail('Fälligkeit in der Vergangenheit', e.id);
      if ((nc.s === F.State.Learning || nc.s === F.State.Relearning) && appear[e.id] < 3) q.splice(Math.min(q.length, i + 7), 0, { type: 'card', id: e.id, fmt: e.fmt });
      now += 8000;
    }
  }
  now += DAY - (now % DAY) + 17 * 3600000 + Math.floor(rand() * 4) * 3600000 - new Date().getTimezoneOffset() * 0;
}
for (const lang of LANG_ORDER) {
  const st = E.langStats(d, lang, now);
  const kinds = {};
  for (const id of Object.keys(d.cards)) if (id.startsWith(lang + ':')) kinds[E.kindOf(id)] = (kinds[E.kindOf(id)] || 0) + 1;
  console.log(lang, `eingeführt ${st.introduced}/${st.total}, gefestigt ${st.mature}, ≈abrufbar ${st.recall}, Behalten ${st.ret.rate == null ? '-' : Math.round(st.ret.rate * 100) + '%'} (n=${st.ret.n}), fällig ${st.due}, Karten`, JSON.stringify(kinds), lang === 'ru' ? 'Alphabet fertig: ' + E.alphabetDone(d, lang) : '');
}
const si = E.streakInfo(d, now);
console.log(`Sitzungen ${sessions}, Abfragen ${reviews}, ausgelassene Tage ${skippedDays}, Streak ${si.streak} (Bestwert ${si.best}, Joker ${si.freezes}), Protokoll ${d.log.length}, JSON ${Math.round(JSON.stringify(d, (k, v) => (k === "_cidMap" ? undefined : v)).length / 1024)} KB`);
const ivls = Object.values(d.cards).filter(c => c.s === F.State.Review).map(c => Math.round((c.due - c.last) / DAY)).sort((a, b) => a - b);
console.log('Intervalle (Median, 90%):', ivls[Math.floor(ivls.length / 2)], ivls[Math.floor(ivls.length * 0.9)], 'max', ivls[ivls.length - 1]);

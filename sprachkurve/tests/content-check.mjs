// Prüft die Kursinhalte auf typische Fehler. Aufruf: node tests/content-check.mjs
import { COURSES, LANG_ORDER } from '../js/content.js';
import { clozeFor } from '../js/engine.js';
import { checkAnswer, translit } from '../js/check.js';
let problems = 0;
const warn = (...a) => { problems++; console.log('!', ...a); };
for (const l of LANG_ORDER) {
  const c = COURSES[l];
  const ex = [...c.grammar.values()].reduce((a, g) => a + g.ex.length, 0);
  const cloze = c.items.filter(it => clozeFor(it)).length;
  console.log(`${l}: ${c.items.length} Einträge, ${c.letters.length} Buchstaben, ${c.units.length} Lektionen, ${c.grammar.size} Grammatik (${ex} Übungen), ${c.texts.length} Texte, ${c.contrasts.length} Kontraste, ${cloze} Lückensätze`);
  const unitIds = new Set(c.units.map(u => u.id));
  for (const g of c.grammar.values()) {
    if (g.unit && !unitIds.has(g.unit)) warn(l, 'Grammatik ohne Lektion', g.id, g.unit);
    for (const e of g.ex) {
      if (!e.ans[0]) warn(l, 'Übung ohne Lösung', g.id, e.prompt);
      if (e.type === 'mc' && e.opt.length < 1) warn(l, 'MC ohne Optionen', g.id, e.prompt);
      if (e.type === 'mc' && e.opt.includes(e.ans[0])) warn(l, 'MC Lösung in Optionen', g.id, e.prompt);
      if (e.type === 'type' && !/_{2,}/.test(e.prompt)) warn(l, 'Tippen ohne Lücke', g.id, e.prompt);
      for (const a of e.ans) if (checkAnswer(a, e.ans, l).verdict !== 'correct') warn(l, 'Lösung nicht akzeptiert', a);
    }
    if (g.ex.length < 5) warn(l, 'wenig Übungen', g.id, g.ex.length);
  }
  for (const t of c.texts) if (t.after && !unitIds.has(t.after)) warn(l, 'Text nach unbekannter Lektion', t.id, t.after);
  for (const t of c.texts) for (const q of t.questions) if (q.opt.includes(q.a)) warn(l, 'Frage: Lösung doppelt', q.q);
  for (const it of c.items) {
    if (/'/.test(it.t) && l === 'ru') warn(l, 'Betonungsmarke übrig', it.t);
    if (!it.de) warn(l, 'ohne Deutsch', it.t);
    for (const a of it.ans) if (checkAnswer(a, it.ans, l).verdict !== 'correct') warn(l, 'Antwort nicht akzeptiert', a);
    if (l === 'ru' && /[a-z]/i.test(it.t)) warn(l, 'Latein in Russisch', it.t);
  }
  // doppelte deutsche Bedeutungen innerhalb einer Lektion (verwirrt das Auswahl-Quiz)
  for (const u of c.units) {
    const seen = new Map();
    for (const it of u.items) { if (seen.has(it.de)) warn(l, 'gleiches Deutsch', it.t, '/', seen.get(it.de)); seen.set(it.de, it.t); }
  }
  if (l === 'ru') {
    const sounds = new Set();
    for (const L of c.letters) { if (sounds.has(L.sound)) warn('doppelter Laut', L.sound); sounds.add(L.sound); }
    console.log('  Beispiel Umschrift:', c.items.slice(20, 26).map(it => it.t + ' → ' + translit(it.t)).join(' | '));
  }
}
console.log(problems ? `${problems} Auffälligkeiten` : 'Inhalte OK');

import { COURSES } from '../js/content.js';
import * as E from '../js/engine.js';
import * as F from '../js/fsrs.js';
import { checkAnswer, translit, ruStress, diff } from '../js/check.js';

const es = COURSES.es;
console.log('ES units', es.units.length, 'items', es.items.length, 'grammar', es.grammar.size, 'texts', es.texts.length, 'contrasts', es.contrasts.length);
console.log(es.items.slice(0,3));
console.log([...es.grammar.values()][1].ex.slice(0,2));
// FSRS sequence
let c = F.newCard(); let now = Date.UTC(2026, 10, 2, 9);
const seq = [];
let r = F.review(c, 3, now, {fuzz:false}); c = r.card; seq.push(r.minutes ?? r.ivlDays);
r = F.review(c, 3, now + 600000, {fuzz:false}); c = r.card; seq.push(r.minutes ?? r.ivlDays);
for (let i = 0; i < 4; i++) { now = c.due + 3600000*5; r = F.review(c, 3, now, {fuzz:false}); c = r.card; seq.push(r.ivlDays); }
console.log('Good-Folge', seq.join(' → '));
console.log(checkAnswer('la casa', ['la casa'], 'es'));
console.log(checkAnswer('el casa', ['la casa'], 'es', {gender:'f'}));
console.log(checkAnswer('casa', ['la casa'], 'es', {gender:'f'}));
console.log(checkAnswer('esta', ['está'], 'es'));
console.log(checkAnswer('mañana', ['mañana'], 'es'));
console.log(checkAnswer('manana', ['mañana'], 'es'));
console.log(checkAnswer('tu', ['tú'], 'es'));
console.log(checkAnswer('cervesa', ['la cerveza'], 'es'));
console.log(checkAnswer('la cervesa', ['la cerveza'], 'es'));
console.log(checkAnswer('I have known her', ["I've known her"], 'en'));
console.log(checkAnswer('привет', [ruStress("приве'т")], 'ru'));
console.log(checkAnswer('мои', [ruStress("мой")], 'ru'));
console.log(checkAnswer("j’ai", ["j'ai"], 'fr'));
console.log(translit(ruStress("приве'т")), translit(ruStress("здра'вствуйте")), translit(ruStress("ёж")), translit(ruStress("Москва'")), translit(ruStress("моё")), translit("щи"));
console.log(diff('cervesa', 'cerveza'));
// session
const d = E.defaultData();
const s = E.buildSession(d, 'es', { now: Date.now() });
console.log('Sitzung', s.queue.map(q => q.type + ':' + q.id));
for (const it of s.queue) if (it.type === 'intro') E.introduce(d, es.byId.get(it.id));
console.log(Object.keys(d.cards));
console.log(E.clozeFor(es.byId.get('es:bien')), E.clozeFor(es.byId.get('es:me llamo …')));

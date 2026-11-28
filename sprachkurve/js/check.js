/* Sprachkurve – Antworten prüfen
   Sprachspezifische Normalisierung: Im Russischen nur Betonungszeichen entfernen
   (nie alle kombinierenden Zeichen: й = и + U+0306, ё = е + U+0308), ñ ist ein eigener
   Buchstabe, typografische Apostrophe der iOS-Tastatur werden zu geraden. */

const STRESS = /[́̀]/g;

// Nur Betonungszeichen auf kyrillischen Buchstaben entfernen – spanische und
// französische Akzente (á, é …) bleiben erhalten
export function stripStress(s) {
  return String(s).normalize('NFD').replace(/([\u0400-\u04FF])[\u0301\u0300]/g, '$1').normalize('NFC');
}

// Grundform für den Vergleich
export function norm(s, lang) {
  let t = String(s == null ? '' : s).normalize('NFC');
  t = t.replace(/[’‘ʼ`´]/g, "'")
       .replace(/[   ]/g, ' ')
       .replace(/[“”„«»"]/g, '')
       .replace(/[¿¡]/g, '')
       .replace(/\s+([?!:;.,])/g, '$1')
       .replace(/[.!?,;:…]+$/g, '')
       .replace(/^[.!?,;:…\s]+/g, '')
       .replace(/\s+/g, ' ')
       .trim()
       .toLowerCase();
  if (lang === 'ru') t = stripStress(t).replace(/ё/g, 'е');
  if (lang === 'en') t = expandEnglish(t);
  return t;
}

// Englische Kurzformen vereinheitlichen (I've = I have …)
function expandEnglish(t) {
  return t
    .replace(/\bi'm\b/g, 'i am')
    .replace(/\b(you|we|they)'re\b/g, '$1 are')
    .replace(/\b(he|she|it|that|there|what|who)'s\b/g, '$1 is')
    .replace(/\b(i|you|we|they)'ve\b/g, '$1 have')
    .replace(/\b(i|you|he|she|we|they)'ll\b/g, '$1 will')
    .replace(/\b(i|you|he|she|we|they)'d\b/g, '$1 would')
    .replace(/\bcan't\b/g, 'cannot').replace(/\bcan not\b/g, 'cannot')
    .replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not')
    .replace(/\b(\w+)n't\b/g, '$1 not');
}

// Akzente entfernen, ñ behalten (für die Erkennung reiner Akzentfehler)
export function stripAccents(s) {
  return String(s).replace(/ñ/g, '\u0000').normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC').replace(/\u0000/g, 'ñ');
}

// Wörter, bei denen der Akzent die Bedeutung ändert
const MEANINGFUL = {
  es: [['tu', 'tú'], ['si', 'sí'], ['el', 'él'], ['mi', 'mí'], ['te', 'té'], ['se', 'sé'], ['de', 'dé'], ['mas', 'más'],
       ['esta', 'está'], ['solo', 'sólo'], ['que', 'qué'], ['como', 'cómo'], ['donde', 'dónde'], ['cuando', 'cuándo'],
       ['quien', 'quién'], ['cuanto', 'cuánto'], ['papa', 'papá'], ['hablo', 'habló'], ['ano', 'año']],
  fr: [['a', 'à'], ['ou', 'où'], ['la', 'là'], ['du', 'dû'], ['sur', 'sûr'], ['mur', 'mûr'], ['ete', 'été']],
};
function meaningfulAccentWord(input, target, lang) {
  const list = MEANINGFUL[lang];
  if (!list) return null;
  const a = input.split(' '), b = target.split(' ');
  if (a.length !== b.length) return null;
  for (let i = 0; i < a.length; i++) {
    if (a[i] === b[i]) continue;
    for (const pair of list) {
      if (pair.includes(a[i]) && pair.includes(b[i])) return b[i];
    }
  }
  return null;
}

export function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = new Array(n + 1), cur = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}

// Artikel am Wortanfang erkennen
const ARTICLES = {
  es: /^(el|la|los|las|un|una|unos|unas)\s+/,
  fr: /^(le|la|les|l'|un|une|des|du|de la|de l')\s*/,
  en: /^(the|a|an)\s+/,
};
function splitArticle(s, lang) {
  const re = ARTICLES[lang];
  if (!re) return { art: '', core: s };
  const m = s.match(re);
  return m ? { art: m[1], core: s.slice(m[0].length) } : { art: '', core: s };
}
const GENDER_WORD = { m: 'maskulin', f: 'feminin', n: 'neutrum', pl: 'Plural' };

/* Antwort prüfen.
   answers: [Hauptlösung, ...Varianten]; wrong: { 'falsche antwort': 'Hinweis' }
   Ergebnis: { verdict: 'correct' | 'minor' | 'wrong', kind, hint, target }
     minor  = richtig bis auf Nebensache (Akzent, Tippfehler)
     wrong + hint = diagnostizierbarer Fehler → Hinweis und ein zweiter Versuch */
export function checkAnswer(input, answers, lang, opts = {}) {
  const raw = String(input || '');
  const a = norm(raw, lang);
  const targets = answers.map(x => norm(x, lang));
  const display = answers[0];
  if (!a) return { verdict: 'wrong', kind: 'empty', hint: null, target: display };

  if (targets.includes(a)) return { verdict: 'correct', kind: null, target: display };

  // Typische Falschantworten aus dem Inhalt
  if (opts.wrong) {
    for (const [w, h] of Object.entries(opts.wrong)) {
      if (norm(w, lang) === a) return { verdict: 'wrong', kind: 'known', hint: h, target: display };
    }
  }

  for (let i = 0; i < targets.length; i++) {
    const t = targets[i];
    // reiner Akzentfehler?
    if (lang === 'es' || lang === 'fr') {
      if (stripAccents(a) === stripAccents(t)) {
        const mw = meaningfulAccentWord(a, t, lang);
        if (mw) return { verdict: 'wrong', kind: 'accent-meaning', hint: `Der Akzent ändert hier die Bedeutung: „${mw}“.`, target: answers[i] };
        return { verdict: 'minor', kind: 'accent', hint: `Richtig – achte auf die Akzente: ${answers[i]}`, target: answers[i] };
      }
    }
    // Artikel / Genus
    const ta = splitArticle(t, lang), ia = splitArticle(a, lang);
    if (ta.art && ta.core === ia.core && ta.art !== ia.art) {
      const g = opts.gender ? ` – ${GENDER_WORD[opts.gender] || ''}` : '';
      const hint = ia.art ? `Achte auf den Artikel: „${ta.art}“${g}.` : `Lerne das Nomen mit Artikel: „${ta.art} …“${g}.`;
      if (opts.strictArticle === false) return { verdict: 'minor', kind: 'article', hint, target: answers[i] };
      return { verdict: 'wrong', kind: 'article', hint, target: answers[i] };
    }
    if (ta.art && !ia.art && ta.core.length >= 4 && levenshtein(ta.core, a) <= 1) {
      return { verdict: 'wrong', kind: 'article', hint: `Fast – lerne das Nomen mit Artikel: „${answers[i]}“.`, target: answers[i] };
    }
    if (ta.art && (lang === 'es' || lang === 'fr') && stripAccents(ta.core) === stripAccents(ia.core) && ta.art !== ia.art) {
      return { verdict: 'wrong', kind: 'article', hint: `Achte auf den Artikel „${ta.art}“ und die Akzente.`, target: answers[i] };
    }
  }

  // Tippfehler und knappe Fehler
  let best = Infinity, bestIdx = 0;
  targets.forEach((t, i) => {
    const d = Math.min(levenshtein(a, t), (lang === 'es' || lang === 'fr') ? levenshtein(stripAccents(a), stripAccents(t)) : Infinity);
    if (d < best) { best = d; bestIdx = i; }
  });
  const t = targets[bestIdx];
  if ((best === 1 && t.length >= 5) || (best === 2 && t.length >= 15)) {
    return { verdict: 'minor', kind: 'typo', hint: `Fast perfekt – ein Tippfehler. Richtig: ${answers[bestIdx]}`, target: answers[bestIdx] };
  }
  const limit = Math.max(1, Math.round(t.length * 0.2));
  if (best <= limit && t.length >= 3) {
    return { verdict: 'wrong', kind: 'close', hint: 'Knapp daneben – schau dir die markierte Stelle an und versuch es noch einmal.', target: answers[bestIdx] };
  }
  return { verdict: 'wrong', kind: 'wrong', hint: null, target: display };
}

/* Zeichenvergleich (LCS) für die Anzeige: liefert Segmente
   [{t:'text', k:'same'|'miss'|'extra'}] bezogen auf Eingabe und Ziel */
export function diff(input, target) {
  // nach Graphemen zerlegen, damit Betonungszeichen beim Buchstaben bleiben
  const g = x => String(x).normalize('NFC').match(/\P{M}\p{M}*/gu) || [];
  const a = g(input), b = g(target);
  const la = a.map(c => c.toLowerCase()), lb = b.map(c => c.toLowerCase());
  const m = a.length, n = b.length;
  const L = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--)
    L[i][j] = la[i] === lb[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = [];
  const push = (t, k) => { const last = out[out.length - 1]; if (last && last.k === k) last.t += t; else out.push({ t, k }); };
  let i = 0, j = 0;
  while (i < m && j < n) {
    if (la[i] === lb[j]) { push(b[j], 'same'); i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) { push(a[i], 'extra'); i++; }
    else { push(b[j], 'miss'); j++; }
  }
  while (i < m) push(a[i++], 'extra');
  while (j < n) push(b[j++], 'miss');
  return out;
}

/* ---------- Russisch: Betonung und Umschrift ---------- */
// Im Inhalt wird Betonung als ' nach dem Vokal geschrieben: приве'т → приве́т
export function ruStress(s) { return String(s).replace(/([аеёиоуыэюяАЕЁИОУЫЭЮЯ])'/g, '$1́'); }

const TR = {
  а: 'a', б: 'b', в: 'w', г: 'g', д: 'd', ж: 'zh', з: 's', и: 'i', й: 'j', к: 'k', л: 'l', м: 'm', н: 'n',
  о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'ch', ц: 'z', ч: 'tsch', ш: 'sch', щ: 'schtsch',
  ъ: '', ы: 'y', ь: 'ʼ', э: 'e', ю: 'ju', я: 'ja', е: 'e', ё: 'jo',
};
const RU_VOWELS = 'аеёиоуыэюя';
// Deutsche Lautumschrift mit Betonungsakzent: приве́т → priwét
export function translit(s) {
  const chars = [...String(s).normalize('NFD').replace(/ё/g, 'ё').replace(/й/g, 'й')];
  let out = '';
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (ch === '́') continue;
    const lower = ch.toLowerCase();
    const isUpper = ch !== lower;
    let t = TR[lower];
    if (t == null) { out += ch; continue; }
    const prev = (chars[i - 1] || '').toLowerCase();
    const atStart = !prev || !/[а-яё]/.test(prev);
    if (lower === 'е') t = (atStart || RU_VOWELS.includes(prev) || prev === 'ь' || prev === 'ъ') ? 'je' : 'e';
    if (lower === 'ё' && prev && 'жшчщ'.includes(prev)) t = 'o';
    if (chars[i + 1] === '́') {
      // Akzent auf den (letzten) Vokal der Umschrift setzen
      t = t.replace(/([aeiouy])(?!.*[aeiouy])/, '$1́').normalize('NFC');
    }
    if (isUpper && t) t = t[0].toUpperCase() + t.slice(1);
    out += t;
  }
  return out.normalize('NFC');
}

// Text für die Sprachausgabe: Betonungszeichen weg, Hilfszeichen weg
export function forSpeech(s) {
  return stripStress(String(s)).replace(/[()\[\]…]/g, ' ').replace(/\s*\/\s*/g, ', ').replace(/_{2,}/g, ' … ').replace(/\s+/g, ' ').trim();
}

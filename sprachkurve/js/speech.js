/* Sprachkurve – Sprachausgabe (speechSynthesis) und optionale Spracherkennung
   iOS-Besonderheiten: Safari zeigt nicht alle installierten Stimmen; die Liste kommt
   verzögert und kann sich ändern. Deshalb wird sie mehrfach neu geladen.
   speak() muss beim ersten Mal direkt aus einem Tipp heraus aufgerufen werden. */
import { forSpeech } from './check.js';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
let voices = [];
const listeners = new Set();

function loadVoices() {
  if (!synth) return;
  const v = synth.getVoices() || [];
  if (v.length !== voices.length || v.some((x, i) => x.voiceURI !== (voices[i] && voices[i].voiceURI))) {
    voices = v;
    listeners.forEach(fn => { try { fn(); } catch (e) {} });
  }
}
if (synth) {
  loadVoices();
  if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
  else synth.onvoiceschanged = loadVoices;
  window.addEventListener('pageshow', loadVoices);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') loadVoices(); });
  // In Safari kommt die Liste manchmal erst nach einigen Sekunden
  [300, 1000, 2500, 5000].forEach(ms => setTimeout(loadVoices, ms));
}

export const ttsAvailable = !!synth;
export function onVoices(fn) { listeners.add(fn); }
const normLang = l => String(l || '').replace('_', '-').toLowerCase();

export function voicesFor(prefix) {
  loadVoices();
  const p = normLang(prefix).split('-')[0];
  return voices.filter(v => normLang(v.lang).split('-')[0] === p);
}

// Stimme wählen: gespeicherte Wahl → exakte Sprachvariante → gleiche Sprache (lokal bevorzugt)
export function pickVoice(langCode, preferredURI) {
  const all = voicesFor(langCode);
  if (!all.length) return null;
  if (preferredURI) { const v = all.find(x => x.voiceURI === preferredURI); if (v) return v; }
  const exact = all.filter(v => normLang(v.lang) === normLang(langCode));
  const pool = exact.length ? exact : all.filter(v => !(normLang(langCode) === 'fr-fr' && normLang(v.lang) === 'fr-ca'));
  const list = pool.length ? pool : all;
  return list.find(v => v.localService && v.default) || list.find(v => v.localService) || list[0];
}

let current = null;
export function stop() { if (synth) { try { synth.cancel(); } catch (e) {} } current = null; }

export function speak(text, langCode, opts = {}) {
  return new Promise(resolve => {
    if (!synth || !text) return resolve(false);
    const clean = forSpeech(text);
    if (!clean) return resolve(false);
    try { synth.cancel(); } catch (e) {}
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = opts.voice ? opts.voice.lang : langCode;
    const v = opts.voice || pickVoice(langCode, opts.voiceURI);
    if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = opts.rate || 1;
    u.pitch = 1;
    let done = false;
    const finish = ok => { if (!done) { done = true; clearTimeout(timer); resolve(ok); } };
    u.onend = () => finish(true);
    u.onerror = () => finish(false);
    // Sicherheitsnetz, falls iOS kein onend meldet
    const timer = setTimeout(() => finish(true), 1500 + clean.length * 140 / (opts.rate || 1));
    current = u;
    try { synth.speak(u); } catch (e) { finish(false); }
  });
}

/* ---------- Spracherkennung (optional, nur nach Feature-Detection) ---------- */
const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
export const asrAvailable = !!SR;

export function listen(langCode, { timeout = 8000 } = {}) {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error('unsupported'));
    stop();
    let rec;
    try { rec = new SR(); } catch (e) { return reject(e); }
    rec.lang = langCode;
    rec.continuous = false;
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    let got = null, finished = false;
    const end = (fn, val) => { if (finished) return; finished = true; clearTimeout(timer); try { rec.abort(); } catch (e) {} fn(val); };
    rec.onresult = ev => {
      const res = ev.results && ev.results[0];
      if (!res) return;
      got = [];
      for (let i = 0; i < res.length; i++) got.push(res[i].transcript);
      end(resolve, got);
    };
    rec.onerror = ev => end(reject, new Error(ev.error || 'error'));
    rec.onend = () => { if (got) end(resolve, got); else end(reject, new Error('nomatch')); };
    const timer = setTimeout(() => { try { rec.stop(); } catch (e) {} setTimeout(() => end(reject, new Error('timeout')), 800); }, timeout);
    try { rec.start(); } catch (e) { end(reject, e); }
  });
}

/* Sprachkurve – gemeinsamer Zustand, Speichern, Sprachausgabe mit Einstellungen */
import * as E from './engine.js';
import * as S from './speech.js';
import { toast } from './ui.js';

export const APP_NAME = 'Sprachkurve';
export const APP_VERSION = '1.0.0';

function load() {
  let raw = null;
  try { raw = localStorage.getItem(E.STORAGE_KEY); } catch (e) { /* privat / blockiert */ }
  if (!raw) return E.defaultData();
  try { return E.migrate(JSON.parse(raw)); }
  catch (e) {
    try { localStorage.setItem(E.STORAGE_KEY + '.defekt.' + Date.now(), raw); } catch (_) {}
    return E.defaultData();
  }
}

export const store = {
  data: load(),
  ui: { tab: 'learn', stack: [], session: null, lastKey: '' },
  render: () => {},
};

let failShown = false;
export function save() {
  try {
    localStorage.setItem(E.STORAGE_KEY, JSON.stringify(store.data, (k, v) => (k === '_cidMap' ? undefined : v)));
    failShown = false;
    return true;
  } catch (e) {
    if (!failShown) { failShown = true; toast('Speichern fehlgeschlagen – bitte ein Backup exportieren.', 4000); }
    return false;
  }
}
export function replaceData(d) { store.data = E.migrate(d); save(); }
export function storageSize() {
  try { return (localStorage.getItem(E.STORAGE_KEY) || '').length * 2; } catch (e) { return 0; }
}

// Sprachausgabe mit den Einstellungen der Sprache
export function langVariant(lang) { return store.data.settings.variant[lang] || E.COURSES[lang].tts; }
export function say(text, lang, { slow = false, rate = null, voice = null } = {}) {
  const s = store.data.settings;
  return S.speak(text, langVariant(lang), {
    rate: rate || (slow ? s.slowRate : s.rate),
    voiceURI: s.voices[lang],
    voice,
  });
}
export function hasVoice(lang) { return S.voicesFor(langVariant(lang)).length > 0; }

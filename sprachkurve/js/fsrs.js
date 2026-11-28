/* Sprachkurve – FSRS-6 (Free Spaced Repetition Scheduler)
   Formeln und Standardparameter nach py-fsrs 6.x (open-spaced-repetition).
   Ein Lerntag beginnt um 04:00 Uhr Ortszeit (Anki-Konvention): Wer nach Mitternacht
   noch lernt, lernt für den Vortag, und die erste Wiederholung kommt nach einer Nacht. */

export const DEFAULT_W = [
  0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796,
  1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542,
];

export const State = { New: 0, Learning: 1, Review: 2, Relearning: 3 };
export const Grade = { Again: 1, Hard: 2, Good: 3, Easy: 4 };

const DAY_MS = 86400000;
const MIN_MS = 60000;
export const DAY_START_HOUR = 4;

/* ---------- Lerntage ---------- */
// Index des Lerntags (Tage seit 1970, verschoben um die Tagesgrenze, in Ortszeit)
export function dayIndex(ts) {
  const d = new Date(ts);
  const local = ts - d.getTimezoneOffset() * MIN_MS;
  return Math.floor((local - DAY_START_HOUR * 3600000) / DAY_MS);
}
// Zeitstempel des Beginns eines Lerntags (04:00 Ortszeit), sommerzeitfest
export function dayStart(index) {
  const u = new Date(index * DAY_MS);
  return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), DAY_START_HOUR).getTime();
}
// Kalenderdatum eines Lerntags als 'YYYY-MM-DD'
export function dayKey(index) {
  const u = new Date(index * DAY_MS);
  return u.toISOString().slice(0, 10);
}

/* ---------- Kernformeln ---------- */
export function makeModel(w = DEFAULT_W) {
  const DECAY = -w[20];
  const FACTOR = Math.pow(0.9, 1 / DECAY) - 1;
  const clampD = d => Math.min(10, Math.max(1, d));
  const clampS = s => Math.max(0.001, s);
  const R = (t, S) => Math.pow(1 + FACTOR * t / S, DECAY);
  const interval = (S, r, max) => Math.min(max, Math.max(1, Math.round(S / FACTOR * (Math.pow(r, 1 / DECAY) - 1))));
  const D0 = G => w[4] - Math.exp(w[5] * (G - 1)) + 1; // ungeklemmt (Ziel der Mean Reversion)
  const nextD = (D, G) => {
    const delta = -w[6] * (G - 3);
    const damped = D + (10 - D) * delta / 9;
    return clampD(w[7] * D0(4) + (1 - w[7]) * damped);
  };
  const sRecall = (D, S, r, G) => S * (1 + Math.exp(w[8]) * (11 - D) * Math.pow(S, -w[9]) *
    (Math.exp((1 - r) * w[10]) - 1) * (G === 2 ? w[15] : 1) * (G === 4 ? w[16] : 1));
  const sForget = (D, S, r) => Math.min(
    w[11] * Math.pow(D, -w[12]) * (Math.pow(S + 1, w[13]) - 1) * Math.exp((1 - r) * w[14]),
    S / Math.exp(w[17] * w[18]));
  const sShort = (S, G) => {
    let inc = Math.exp(w[17] * (G - 3 + w[18])) * Math.pow(S, -w[19]);
    if (G >= 3) inc = Math.max(inc, 1);
    return S * inc;
  };
  return { w, DECAY, FACTOR, clampD, clampS, R, interval, D0, nextD, sRecall, sForget, sShort };
}

const MODEL = makeModel();

/* ---------- Zufallsstreuung (Fuzz) wie py-fsrs ---------- */
const FUZZ_RANGES = [
  { start: 2.5, end: 7, factor: 0.15 },
  { start: 7, end: 20, factor: 0.1 },
  { start: 20, end: Infinity, factor: 0.05 },
];
export function fuzzInterval(days, max, rand = Math.random) {
  if (days < 2.5) return days;
  let delta = 1;
  for (const f of FUZZ_RANGES) delta += f.factor * Math.max(Math.min(days, f.end) - f.start, 0);
  let lo = Math.round(days - delta), hi = Math.round(days + delta);
  lo = Math.max(2, lo); hi = Math.min(hi, max); lo = Math.min(lo, hi);
  return Math.min(Math.round(rand() * (hi - lo + 1) + lo), max);
}

/* ---------- Karte ---------- */
export function newCard() {
  return { s: State.New, st: 0, S: null, D: null, due: 0, last: null, reps: 0, lapses: 0 };
}

export const DEFAULT_OPTS = {
  retention: 0.9,
  maxInterval: 36500,
  learningSteps: [1, 10],   // Minuten
  relearningSteps: [10],    // Minuten
  fuzz: true,
};

// Abrufwahrscheinlichkeit jetzt (für Statistik und Sortierung, mit Bruchteilen von Tagen)
export function retrievability(card, now, model = MODEL) {
  if (!card || card.S == null || card.last == null) return 0;
  const t = Math.max(0, (now - card.last) / DAY_MS);
  return model.R(t, card.S);
}

/* Eine Bewertung anwenden. Gibt eine neue Karte zurück (die alte bleibt unverändert)
   sowie Infos fürs Protokoll. G: 1 Again, 2 Hard, 3 Good, 4 Easy */
export function review(card0, G, now, opts = {}, model = MODEL, rand = Math.random) {
  const o = Object.assign({}, DEFAULT_OPTS, opts);
  const c = Object.assign({}, card0);
  const elapsed = c.last != null ? dayIndex(now) - dayIndex(c.last) : 0;

  // 1) Gedächtniszustand (S, D)
  if (c.S == null) {
    c.S = model.w[G - 1];
    c.D = model.clampD(model.D0(G));
  } else if (elapsed < 1) {
    c.S = model.sShort(c.S, G);
    c.D = model.nextD(c.D, G);
  } else {
    const r = model.R(elapsed, c.S);
    c.S = G === 1 ? model.sForget(c.D, c.S, r) : model.sRecall(c.D, c.S, r, G);
    c.D = model.nextD(c.D, G);
  }
  c.S = model.clampS(c.S);

  // 2) Zustandsmaschine
  let state = c.s;
  let minutes = null, days = null;
  if (state === State.New) { state = State.Learning; c.st = 0; }
  if (state === State.Learning || state === State.Relearning) {
    const steps = state === State.Learning ? o.learningSteps : o.relearningSteps;
    const step = c.st || 0;
    if (!steps.length || (step >= steps.length && G >= 2)) {
      state = State.Review; days = 'ivl';
    } else if (G === 1) {
      c.st = 0; minutes = steps[0];
    } else if (G === 2) {
      minutes = step === 0 ? (steps.length === 1 ? steps[0] * 1.5 : (steps[0] + steps[1]) / 2) : steps[step];
    } else if (G === 3) {
      if (step + 1 >= steps.length) { state = State.Review; days = 'ivl'; }
      else { c.st = step + 1; minutes = steps[c.st]; }
    } else {
      state = State.Review; days = 'ivl';
    }
  } else { // Review
    if (G === 1) {
      c.lapses += 1;
      if (o.relearningSteps.length) { state = State.Relearning; c.st = 0; minutes = o.relearningSteps[0]; }
      else days = 'ivl';
    } else days = 'ivl';
  }

  let ivlDays = null;
  if (days === 'ivl') {
    ivlDays = model.interval(c.S, o.retention, o.maxInterval);
    if (o.fuzz) ivlDays = fuzzInterval(ivlDays, o.maxInterval, rand);
    c.st = 0;
    c.due = dayStart(dayIndex(now) + ivlDays);
  } else {
    c.due = now + Math.round(minutes * MIN_MS);
  }
  c.s = state;
  c.last = now;
  c.reps += 1;
  return { card: c, elapsed, ivlDays, minutes };
}

// Vorschau der nächsten Abstände je Bewertung (ohne Zufallsstreuung) für die Knöpfe
export function preview(card, now, opts = {}) {
  const out = {};
  for (const G of [1, 2, 3, 4]) {
    const r = review(card, G, now, Object.assign({}, opts, { fuzz: false }));
    out[G] = r.ivlDays != null ? { days: r.ivlDays } : { minutes: r.minutes };
  }
  return out;
}

export function formatInterval(p) {
  if (!p) return '';
  if (p.minutes != null) return p.minutes < 60 ? `${Math.round(p.minutes)} Min` : `${Math.round(p.minutes / 60)} Std`;
  const d = p.days;
  if (d < 31) return `${d} T`;
  if (d < 365) return `${Math.round(d / 30.4)} Mon`;
  return `${(d / 365).toFixed(1).replace('.', ',')} J`;
}

/* Sprachkurve – kleine UI-Helfer (ohne Framework) */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
export const attr = esc;

const P = {
  learn: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  stats: '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  chev: '<path d="M9 18l6-6-6-6"/>',
  play: '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
  slow: '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M16 9.5c1.3 1.4 1.3 3.6 0 5"/><circle cx="20" cy="12" r="1"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v5"/>',
  close: '<path d="M18 6L6 18M6 6l12 12"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  x: '<circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.3 1.6 1.4 2.8 2.5 2.8z"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  flash: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 2h12a2 2 0 0 1 2 2v12"/>',
  mc: '<circle cx="5" cy="6" r="1.5"/><circle cx="5" cy="12" r="1.5"/><circle cx="5" cy="18" r="1.5"/><path d="M10 6h11M10 12h11M10 18h11"/>',
  type: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  listen: '<path d="M6 8.5a6 6 0 1 1 12 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a3 3 0 1 0-6 0"/>',
  speak: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
  grammar: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M9 7h7M9 11h5"/>',
  text: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
  waves: '<path d="M2 12h2M6 8v8M10 5v14M14 9v6M18 7v10M22 12h-2"/>',
  abc: '<path d="M4 18l4-12 4 12M5.5 14h5"/><path d="M15 6h3.5a2.5 2.5 0 0 1 0 5H15zM15 11h4a3 3 0 0 1 0 6h-4z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  bolt: '<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
  sparkle: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M8 16h8"/>',
  backspace: '<path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><path d="M18 9l-6 6M12 9l6 6"/>',
  repeat: '<path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
};
export function icon(name, cls = '') {
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[name] || ''}</svg>`;
}

let toastTimer = null;
export function toast(msg, ms = 2200) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}

// Unteres Blatt mit Aktionen. Gibt ein Promise mit dem gewählten Wert zurück.
export function sheet({ title = '', html = '', text = '', actions = [{ label: 'OK', value: true, kind: 'primary' }] } = {}) {
  return new Promise(resolve => {
    const root = $('#modal');
    root.innerHTML = `<div class="sheet-back" data-sheet="back"><div class="sheet" role="dialog" aria-modal="true" aria-label="${attr(title)}">
      ${title ? `<h2 class="title-3">${esc(title)}</h2>` : ''}
      ${text ? `<p class="muted small">${esc(text)}</p>` : ''}${html}
      <div class="actions">${actions.map((a, i) => `<button class="btn btn-block btn-${a.kind || 'secondary'}" data-sheet="${i}">${esc(a.label)}</button>`).join('')}</div>
    </div></div>`;
    const onClick = e => {
      const t = e.target.closest('[data-sheet]');
      if (!t) return;
      if (t.dataset.sheet === 'back' && e.target !== t) return;
      e.stopPropagation();
      const v = t.dataset.sheet === 'back' ? null : actions[+t.dataset.sheet].value;
      root.removeEventListener('click', onClick, true);
      root.innerHTML = '';
      resolve(v);
    };
    root.addEventListener('click', onClick, true);
  });
}

// Minimal-Markdown für Grammatik-Erklärungen: Absätze, **fett**, ~~durchgestrichen~~, - Listen, | Tabellen
export function md(src) {
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/~~(.+?)~~/g, '<del>$1</del>').replace(/(^|\s)\*(.+?)\*(?=\s|$|[.,])/g, '$1<em>$2</em>');
  const blocks = String(src).trim().split(/\n\s*\n/);
  return blocks.map(b => {
    const ls = b.split('\n');
    if (ls.every(l => l.trim().startsWith('|'))) {
      return `<table>${ls.map(l => `<tr>${l.trim().replace(/^\|/, '').split('|').map(c => `<td>${inline(c.trim())}</td>`).join('')}</tr>`).join('')}</table>`;
    }
    if (ls.every(l => l.trim().startsWith('- '))) {
      return `<ul>${ls.map(l => `<li>${inline(l.trim().slice(2))}</li>`).join('')}</ul>`;
    }
    return `<p>${ls.map(inline).join('<br>')}</p>`;
  }).join('');
}

// Fortschrittsring
export function ring(value, max, label, sub) {
  const r = 36, c = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(1, max ? value / max : 0));
  return `<div class="ring" role="img" aria-label="${attr(label + ' ' + (sub || ''))}"><svg viewBox="0 0 84 84">
    <circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="8"/>
    <circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linecap="round"
      stroke-dasharray="${(c * p).toFixed(1)} ${c.toFixed(1)}"/></svg>
    <div class="lbl"><div><b>${esc(label)}</b><small>${esc(sub || '')}</small></div></div></div>`;
}

/* Säulendiagramm (eine Reihe, eine Farbe): dünne Säulen mit abgerundetem Kopf,
   2px Abstand, Antippen zeigt den Wert im Tooltip-Feld darunter */
export function barChart({ id, values, labels, tips, goal = null, height = 110, highlightLast = true, tipIndex = null }) {
  const n = values.length;
  const W = 320, H = height, pad = 16;
  const max = Math.max(1, goal || 0, ...values);
  const bw = (W - 4) / n;
  const bars = values.map((v, i) => {
    const h = v > 0 ? Math.max(3, (v / max) * (H - pad - 4)) : 0;
    const x = i * bw + 2, w = Math.max(2, bw - 2);
    const y = H - pad - h;
    const r = Math.min(4, w / 2, h);
    const path = h > 0 ? `M${x},${H - pad} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${H - pad} Z` : '';
    const dim = highlightLast && i !== n - 1 ? '' : '';
    return `${path ? `<path class="barm ${dim}" d="${path}"/>` : ''}<rect class="hit" x="${i * bw}" y="0" width="${bw}" height="${H}" data-a="tip" data-chart="${id}" data-tip="${attr(tips[i])}"/>`;
  }).join('');
  const gy = goal ? H - pad - (goal / max) * (H - pad - 4) : null;
  const lbl = labels.map((l, i) => l ? `<text x="${i * bw + bw / 2}" y="${H - 2}" text-anchor="middle">${esc(l)}</text>` : '').join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagramm">
    <line class="grid" x1="0" x2="${W}" y1="${H - pad}" y2="${H - pad}"/>
    ${gy != null ? `<line class="goal" x1="0" x2="${W}" y1="${gy}" y2="${gy}"/>` : ''}
    ${bars}${lbl}</svg><div class="chart-tip" id="tip-${id}">${esc(tips[tipIndex == null ? tips.length - 1 : tipIndex] || '')}</div>`;
}

export function fmtMin(sec) {
  const m = Math.round(sec / 60);
  if (m < 60) return `${m} Min`;
  return `${Math.floor(m / 60)} Std ${m % 60} Min`;
}
export function plural(n, one, many) { return `${n} ${n === 1 ? one : many}`; }

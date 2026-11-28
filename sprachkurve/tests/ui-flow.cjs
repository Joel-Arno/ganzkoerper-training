// Prüft die Kartenformate mit vorbereiteten Daten (fällige Sagen-, Lücken- und Grammatikkarten).
// Aufruf: python3 -m http.server 8765 (im Projektordner), dann node tests/ui-flow.cjs [Screenshot-Ordner]
const { chromium, devices } = require('playwright');
const out = process.argv[2] || '.';
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['iPhone 13'], colorScheme: 'dark' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto('http://localhost:8765/?nosw');
  await page.evaluate(async () => {
    const { store, save } = await import('/js/store.js');
    const E = await import('/js/engine.js');
    const { COURSES } = await import('/js/content.js');
    const d = store.data;
    d.settings.onboarded = true;
    const now = Date.now();
    for (const lang of ['es', 'fr', 'en', 'ru']) {
      for (const it of COURSES[lang].items.slice(0, 90)) {
        E.introduce(d, it, now - 5 * 864e5);
        d.cards[it.id + '#r'] = { s: 2, st: 0, S: 8, D: 5, due: now - 1000, last: now - 9 * 864e5, reps: 3, lapses: 0 };
        d.cards[it.id + '#p'] = { s: 2, st: 0, S: 4, D: 6, due: now - 1000, last: now - 5 * 864e5, reps: 2, lapses: 0 };
        if (E.clozeFor(it)) d.cards[it.id + '#c'] = { s: 2, st: 0, S: 4, D: 6, due: now - 1000, last: now - 5 * 864e5, reps: 2, lapses: 0 };
      }
      for (const g of COURSES[lang].grammar.values()) E.finishLesson(d, g.id, 0.9, now - 3 * 864e5);
      for (const g of COURSES[lang].grammar.values()) d.cards[g.id + '#g'].due = now - 1000;
    }
    d.alphaSkip.ru = true;
    d.settings.langs.es.methods = ['type', 'grammar'];
    d.settings.langs.ru.methods = ['type', 'grammar'];
    d.settings.langs.fr.methods = ['speak', 'flash'];
    d.settings.langs.en.methods = ['type'];
    save();
  });
  await page.reload();
  await page.waitForTimeout(300);
  await page.screenshot({ path: out + '/20-home-dark.png' });
  const shots = {};
  const has = async sel => (await page.$(sel)) !== null;
  async function run(lang, steps, answer) {
    await page.click(`[data-a="open-lang"][data-lang="${lang}"]`);
    await page.click('[data-a="start"][data-size="normal"]');
    for (let i = 0; i < steps; i++) {
      await page.waitForTimeout(120);
      const kind = await page.$eval('.kind', el => el.textContent).catch(() => '');
      const tag = lang + '-' + kind.replace(/[^A-Za-zäöü]+/g, '');
      if (await has('#ans')) {
        await page.fill('#ans', answer(i));
        await page.click('[data-a="s-submit"]');
        await page.waitForTimeout(100);
        if (!shots[tag + 'fb']) { shots[tag + 'fb'] = 1; await page.screenshot({ path: `${out}/21-${tag}-${i}.png` }); }
        if (await has('#ans')) {
          if (await has('[data-a="s-override"]') || await has('[data-a="s-next"]')) await page.click('[data-a="s-next"]');
          else { await page.fill('#ans', 'x'); await page.click('[data-a="s-submit"]'); await page.waitForTimeout(100); if (await has('[data-a="s-next"]')) await page.click('[data-a="s-next"]'); }
        } else if (await has('[data-a="s-next"]')) await page.click('[data-a="s-next"]');
      } else if (await has('.pseudo-input')) {
        await page.click('[data-a="s-key"][data-k="д"]'); await page.click('[data-a="s-key"][data-k="а"]');
        if (!shots[tag]) { shots[tag] = 1; await page.screenshot({ path: `${out}/22-${tag}-keypad.png` }); }
        await page.click('[data-a="s-submit"]');
        await page.waitForTimeout(100);
        if (!shots[tag + 'fb']) { shots[tag + 'fb'] = 1; await page.screenshot({ path: `${out}/23-${tag}-fb.png` }); }
        if (await has('[data-a="s-next"]')) await page.click('[data-a="s-next"]');
        else if (await has('[data-a="s-submit"]')) { await page.click('[data-a="s-submit"]'); await page.waitForTimeout(100); if (await has('[data-a="s-next"]')) await page.click('[data-a="s-next"]'); }
      } else if (await has('[data-a="s-tile"]')) {
        await page.click('[data-a="s-tile"] >> nth=0'); await page.click('[data-a="s-tile"]:not(.used) >> nth=0');
        if (!shots[tag + 'tiles']) { shots[tag + 'tiles'] = 1; await page.screenshot({ path: `${out}/24-${tag}-tiles.png` }); }
        await page.click('[data-a="s-tiles-check"]');
        if (await has('[data-a="s-tiles-check"]')) await page.click('[data-a="s-dontknow"]');
        await page.click('[data-a="s-next"]');
      } else if (await has('[data-a="s-pick"]:not([disabled])')) {
        await page.click('[data-a="s-pick"] >> nth=1');
        if (!shots[tag]) { shots[tag] = 1; await page.screenshot({ path: `${out}/25-${tag}.png` }); }
        if (await has('[data-a="s-next"]')) await page.click('[data-a="s-next"]');
        await page.waitForTimeout(1200);
      } else if (await has('[data-a="s-reveal"]')) {
        await page.click('[data-a="s-reveal"]');
        if (!shots[tag]) { shots[tag] = 1; await page.screenshot({ path: `${out}/26-${tag}.png` }); }
        await page.click('[data-a="s-grade"][data-g="3"]');
      } else if (await has('[data-a="s-end"]')) { await page.click('[data-a="s-end"]'); break; }
      else if (await has('[data-a="s-next"]')) await page.click('[data-a="s-next"]');
      else if (await has('[data-a="s-intro-next"]')) await page.click('[data-a="s-intro-next"]');
    }
    if (await has('[data-a="s-close"]')) { await page.click('[data-a="s-close"]'); await page.waitForTimeout(100); if (await has('[data-sheet="0"]')) await page.click('[data-sheet="0"]'); await page.waitForTimeout(100); if (await has('[data-a="s-end"]')) await page.click('[data-a="s-end"]'); }
    await page.click('[data-a="back"]');
  }
  await run('es', 18, i => ['la casa', 'el casa', 'esta', 'tengo', 'xyz'][i % 5]);
  await run('ru', 10, () => 'да');
  await run('fr', 8, () => '');
  await run('en', 10, i => ["I've lived here since 2010", 'give up', 'call of'][i % 3]);
  if (await has('[data-sheet="0"]')) await page.click('[data-sheet="0"]');
  await page.click('[data-a="open-lang"][data-lang="ru"]');
  await page.click('[data-a="nav"][data-view="alphabet"]');
  await page.screenshot({ path: out + '/27-alphabet.png', fullPage: true });
  await page.click('[data-a="back"]');
  await page.click('[data-a="nav"][data-view="texts"]');
  await page.click('[data-a="nav"][data-view="text"] >> nth=0');
  await page.click('[data-a="t-show"] >> nth=0');
  await page.screenshot({ path: out + '/28-text.png', fullPage: true });
  await page.click('.w.known >> nth=1');
  await page.waitForTimeout(200);
  await page.screenshot({ path: out + '/29-gloss.png' });
  console.log(errors.length ? errors.join('\n') : 'Keine JS-Fehler');
  await browser.close();
})();

// Klickt sich in iPhone-Größe durch die App und meldet JS-Fehler.
// Aufruf: python3 -m http.server 8765 (im Projektordner), dann node tests/ui-smoke.cjs [Screenshot-Ordner]
const { chromium, devices } = require('playwright');
const out = process.argv[2] || '.';
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto('http://localhost:8765/?nosw');
  await page.waitForTimeout(400);
  await page.screenshot({ path: out + '/01-onboarding.png' });
  await page.click('[data-a="onb-next"]');
  await page.click('[data-a="onb-next"]');
  await page.click('[data-a="onb-done"]');
  await page.waitForTimeout(300);
  await page.screenshot({ path: out + '/02-home.png' });
  await page.click('[data-a="open-lang"][data-lang="es"]');
  await page.waitForTimeout(300);
  await page.screenshot({ path: out + '/03-lang.png', fullPage: true });
  await page.click('[data-a="start"][data-size="normal"]');
  await page.waitForTimeout(300);
  await page.screenshot({ path: out + '/04-intro.png' });
  // durch die Sitzung klicken
  for (let i = 0; i < 40; i++) {
    const has = async sel => (await page.$(sel)) !== null;
    if (await has('[data-a="s-intro-next"]')) await page.click('[data-a="s-intro-next"]');
    else if (await has('[data-a="s-reveal"]')) { await page.click('[data-a="s-reveal"]'); if (i === 5) await page.screenshot({ path: out + '/05-flip.png' }); await page.click('[data-a="s-grade"][data-g="3"]'); }
    else if (await has('[data-a="s-pick"]:not([disabled])')) { await page.click('[data-a="s-pick"] >> nth=0'); await page.screenshot({ path: out + `/06-mc-${i}.png` }); if (await has('[data-a="s-next"]')) await page.click('[data-a="s-next"]'); await page.waitForTimeout(1200); }
    else if (await has('#ans')) { await page.fill('#ans', 'hola'); await page.click('[data-a="s-submit"]'); await page.screenshot({ path: out + `/07-type-${i}.png` }); if (await has('[data-a="s-next"]')) await page.click('[data-a="s-next"]'); }
    else if (await has('[data-a="s-end"]')) { await page.screenshot({ path: out + '/08-summary.png' }); await page.click('[data-a="s-end"]'); break; }
    else if (await has('[data-a="s-next"]')) await page.click('[data-a="s-next"]');
    await page.waitForTimeout(150);
  }
  await page.waitForTimeout(300);
  for (const v of ['lessons', 'texts', 'pairs', 'words']) {
    await page.click(`[data-a="nav"][data-view="${v}"]`);
    await page.waitForTimeout(200);
    await page.screenshot({ path: out + `/09-${v}.png`, fullPage: true });
    if (v === 'lessons') {
      await page.click('[data-a="nav"][data-view="lesson"] >> nth=1');
      await page.waitForTimeout(200);
      await page.screenshot({ path: out + '/10-lesson.png', fullPage: true });
      await page.click('[data-a="lesson-start"]');
      await page.fill('#lans', 'soy'); await page.click('[data-a="l-check"]');
      await page.screenshot({ path: out + '/11-lesson-ex.png' });
      await page.click('[data-a="lesson-quit"]');
      await page.click('[data-a="back"]');
    }
    await page.click('[data-a="back"]');
    await page.waitForTimeout(150);
  }
  await page.click('[data-a="tab"][data-tab="stats"]');
  await page.waitForTimeout(200);
  await page.screenshot({ path: out + '/12-stats.png', fullPage: true });
  await page.click('[data-a="tab"][data-tab="settings"]');
  await page.waitForTimeout(200);
  await page.screenshot({ path: out + '/13-settings.png', fullPage: true });
  console.log(errors.length ? errors.join('\n') : 'Keine JS-Fehler');
  await browser.close();
})();

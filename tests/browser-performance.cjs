'use strict';
// Diagnostic, not a frame-rate guarantee. Run against a local server with playwright-core and Chromium.
const assert = require('node:assert/strict');
const {chromium} = require('playwright-core');
const base = process.env.RUTA_BASE || 'http://127.0.0.1:4190/';
(async () => {
  const browser = await chromium.launch({headless:true, executablePath:process.env.CHROMIUM_PATH, args:['--no-sandbox','--disable-gpu']});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844}, serviceWorkers:'block'});
    for (const route of ['vocab', 'practice/media', 'lesson/a1u1l1']) {
      await page.goto(base + '#/' + route);
      if (route === 'vocab') await page.locator('[data-filter="level"]').selectOption('all');
      const result = await page.evaluate(async () => {
        const cards = document.querySelectorAll('.word-card, .media-hub-lesson').length;
        const nodes = document.querySelectorAll('#page *').length;
        const frames = [];
        let last;
        await new Promise(resolve => {
          let n = 0;
          function tick(ts) {
            if (last !== undefined) frames.push(ts - last);
            last = ts;
            window.scrollBy(0, 160);
            if (++n < 45) requestAnimationFrame(tick); else resolve();
          }
          requestAnimationFrame(tick);
        });
        frames.sort((a,b) => a-b);
        return {cards, nodes, medianMs:frames[Math.floor(frames.length / 2)], p95Ms:frames[Math.floor(frames.length * .95)]};
      });
      if (route === 'vocab') assert.equal(result.cards, 48);
      if (route === 'practice/media') assert.equal(result.cards, 12);
      assert(result.nodes < 1600, `${route}: unexpected DOM growth (${result.nodes})`);
      console.log(route, JSON.stringify(result));
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });

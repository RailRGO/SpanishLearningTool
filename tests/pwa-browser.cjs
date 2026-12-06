'use strict';
// Real service-worker install, offline reload and local progress (requires localhost server).
const assert = require('node:assert/strict');
const {chromium} = require('playwright-core');
const base = process.env.RUTA_BASE || 'http://127.0.0.1:4190/';
(async () => {
  const browser = await chromium.launch({headless:true, executablePath:process.env.CHROMIUM_PATH, args:['--no-sandbox','--disable-gpu']});
  const context = await browser.newContext({viewport:{width:390,height:844}});
  try {
    const page = await context.newPage();
    const errors=[]; page.on('pageerror',e=>errors.push(e.message));
    await page.goto(base);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await page.goto(base+'#/lesson/a1u1l1');
    await page.locator('[data-action="lesson-stage"][data-stage="practice"]').first().click();
    await page.locator('[data-action="lesson-answer"][data-answer="1"]').click();
    const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('ruta_progress')));
    await context.setOffline(true);
    await page.reload();
    await page.locator('.answer-feedback').waitFor();
    assert.equal((await page.evaluate(()=>JSON.parse(localStorage.getItem('ruta_progress')))).progress.a1u1l1.answers[0],before.progress.a1u1l1.answers[0]);
    await page.locator('[data-action="lesson-next-question"]').click();
    assert.equal((await page.evaluate(()=>JSON.parse(localStorage.getItem('ruta_progress')))).progress.a1u1l1.question,1);
    await page.goto(base+'#/practice/speak');
    assert.equal(await page.locator('.speak-studio-card').count(),6);
    assert.deepEqual(errors,[]);
    console.log('PASS: real service worker installs, reloads offline and keeps lesson progress');
  } finally { await context.close(); await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});

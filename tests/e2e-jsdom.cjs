'use strict';
// Headless E2E without a browser binary: plays every lesson through real UI clicks in jsdom.
// Usage: NODE_PATH=/path/to/node_modules (with jsdom) node tests/e2e-jsdom.cjs
const fs = require('fs'), path = require('path');
const { JSDOM } = require('jsdom');
const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
const dom = new JSDOM(html, { url: 'http://localhost:4186/', pretendToBeVisual: true, runScripts: 'outside-only' });
const w = dom.window, d = w.document;
const errors = [];
const scrolls = [];
let SCROLL_Y = 600;
Object.defineProperty(w, 'scrollY', { get: () => SCROLL_Y, configurable: true });
Object.defineProperty(w, 'pageYOffset', { get: () => SCROLL_Y, configurable: true });
w.scrollTo = (a, b) => { const top = typeof a === 'object' ? a.top : b; scrolls.push(top); };
w.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
w.HTMLElement.prototype.scrollIntoView = function () {};
w.console.error = (...a) => errors.push(a.map(String).join(' '));
w.addEventListener('error', e => errors.push('window.onerror ' + e.message));
w.localStorage.setItem('ruta_progress', JSON.stringify({ version: 3, settings: { audio: false } }));
w.eval(fs.readFileSync(path.join(ROOT, 'assets/course-data.js'), 'utf8'));
w.eval(fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8'));
d.dispatchEvent(new w.Event('DOMContentLoaded'));
w.dispatchEvent(new w.Event('load'));

const D = w.RUTA_DATA;
const lessons = D.curriculum.flatMap(c => c.units.flatMap(u => u.lessons));
const tick = (ms = 0) => new Promise(r => setTimeout(r, ms));
const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
const click = el => { if (!el) throw new Error('click target missing'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const state = () => JSON.parse(w.localStorage.getItem('ruta_progress'));
const fails = [];
const check = (cond, msg) => { if (!cond) fails.push(msg); };
const BAD = /\bundefined\b|\[object |\bNaN\b|null null/;
const go = async hash => { w.location.hash = hash; await tick(5); };

(async () => {
  await tick(20);
  check(!!$('#page') && $('#page').textContent.trim().length > 50, 'home renders');

  // Level syllabus for A2
  await go('#/course/A2');
  const a2 = $('#page').textContent;
  check(/120/.test(a2), 'A2 page mentions 120 hours');
  check(/sobremesa/i.test(a2), 'A2 syllabus lists sobremesa');
  check(!BAD.test(a2), 'A2 course page has no bad tokens');
  await go('#/course/B1');
  const b1 = $('#page').textContent;
  check(/120/.test(b1) && /B1\.1/.test(b1) && /B1\.2/.test(b1), 'B1 programme and hours');
  check(/Imperfecto de subjuntivo/i.test(b1) && /гастроном/i.test(b1), 'B1 grammar and culture render');
  await go('#/course/B2');
  const b2 = $('#page').textContent;
  check(/180/.test(b2) && /B2\.1/.test(b2) && /B2\.3/.test(b2), 'B2 programme and hours');
  check(/Pluscuamperfecto de subjuntivo/i.test(b2) && /música|музык/i.test(b2), 'B2 grammar and culture render');
  await go('#/course/C1');
  const c1 = $('#page').textContent;
  check(/C1/.test(c1) && /Leísmo/i.test(c1) && /интонац/i.test(c1), 'C1 programme, grammar and culture render');
  for (const lvl of ['A1', 'C2']) { await go('#/course/' + lvl); check(!BAD.test($('#page').textContent), `course ${lvl} clean`); }

  let morphKept = 0, morphTotal = 0, midScrollTop = 0, labelBars = 0, typeKept = 0, typeTotal = 0, illus = 0;
  for (let li = 0; li < lessons.length; li++) {
    const L = lessons[li];
    await go('#/lesson/' + L.id);
    const text0 = $('#page').textContent;
    check(!/Этот урок пока закрыт/.test(text0), `${L.id} unlocked in sequence`);
    // theory: tabs, traps, media
    for (const t of $$('[data-action="visual-tab"]')) { click(t); }
    for (const t of $$('[data-action="trap-pick"][data-pick="right"]')) { click(t); }
    for (const t of $$('[data-action="reveal-media"]')) { click(t); }
    if ($('.song-badge.is-illustrative')) illus++;
    if (L.writing) check($('#page').textContent.includes(L.writing), `${L.id} writing prompt`);
    check(!BAD.test($('#page').textContent), `${L.id} theory has bad token`);
    check($$('.contrast-card, .formula-piece').length > 0, `${L.id} visual widget empty`);
    for (const stage of ['words', 'speak', 'practice']) {
      const b = $(`[data-action="lesson-stage"][data-stage="${stage}"]`);
      check(!!b, `${L.id} button to ${stage}`);
      if (!b) break;
      click(b); await tick();
      check(!BAD.test($('#page').textContent), `${L.id} ${stage} has bad token`);
      check($('#page').textContent.trim().length > 80, `${L.id} ${stage} empty`);
    }
    // practice
    for (let q = 0; q < L.exercises.length; q++) {
      const s = state().progress[L.id];
      if (!s || s.stage !== 'practice') { fails.push(`${L.id} left practice early at q${q}`); break; }
      const qi = s.question, e = L.exercises[qi], t = e.type || 'choice';
      const bar = $('.lesson-action-bar[data-bar="practice"]');
      if (bar && bar.querySelector('.lbl-long') && /Следующее задание/.test(bar.textContent)) labelBars++;
      const pageChild = $('#page').firstElementChild, qEl = $('.practice-question');
      const last = s.answers.filter(a => a === null).length === 1;
      scrolls.length = 0;
      if (t === 'type') {
        const inp = $('[data-type-input]');
        inp.value = 'ho'; inp.dispatchEvent(new w.Event('input', { bubbles: true }));
        const ch = $('[data-action="type-char"]'); if (ch) click(ch);
        const tv = $('[data-action="visual-tab"]'); // none in practice; force a re-render via reveal toggle
        typeTotal++; if ($('[data-type-input]').value.startsWith('ho')) typeKept++;
        $('[data-type-input]').value = e.answer;
        click($('[data-action="type-submit"]'));
      } else if (t === 'order') {
        for (let i = 0; i < e.words.length; i++) {
          const btn = $$('[data-action="order-pick"]').find(b => Number(b.dataset.word) === i);
          if (!btn) { fails.push(`${L.id} q${qi} order word ${i} missing`); break; }
          click(btn);
          if (!last) check($('#page').firstElementChild === pageChild, `${L.id} q${qi} order-pick replaced page`);
        }
        click($('[data-action="order-check"]'));
      } else if (t === 'match') {
        for (let i = 0; i < e.pairs.length; i++) {
          click($(`[data-action="match-left"][data-left="${i}"]`));
          click($(`[data-action="match-right"][data-right="${i}"]`));
        }
        click($('[data-action="match-check"]'));
      } else {
        click($(`[data-action="lesson-answer"][data-answer="${e.a}"]`));
      }
      await tick();
      const s2 = state().progress[L.id];
      check(s2.answers[qi] !== null, `${L.id} q${qi} (${t}) answer not stored`);
      if (!last) {
        morphTotal++;
        if ($('#page').firstElementChild === pageChild && $('.practice-question') === qEl) morphKept++;
        if (scrolls.some(y => y === 0)) midScrollTop++;
        check(!!$('.answer-feedback'), `${L.id} q${qi} feedback`);
        check(!/Не страшно/.test($('.answer-feedback')?.textContent || ''), `${L.id} q${qi} (${t}) marked wrong with correct answer`);
        const nx = $('[data-action="lesson-next-question"]');
        check(nx && !nx.disabled, `${L.id} q${qi} next enabled`);
        scrolls.length = 0;
        click(nx); await tick();
        if (scrolls.some(y => y === 0)) midScrollTop++;
        check($('#page').firstElementChild === pageChild, `${L.id} q${qi} next replaced page node`);
      }
    }
    const fin = state();
    check(fin.completed.includes(L.id), `${L.id} not completed`);
    check(!!$('.result-card'), `${L.id} result card`);
    check(!BAD.test($('#page').textContent), `${L.id} result has bad token`);
    const nextBtn = $('.result-card [data-action="open-lesson"]');
    if (li < lessons.length - 1) check(nextBtn?.dataset.id === lessons[li + 1].id, `${L.id} next lesson button → ${lessons[li + 1].id}`);
  }
  for (const r of ['#/home', '#/vocab', '#/practice', '#/practice/media', '#/progress', '#/review']) {
    await go(r);
    check(!BAD.test($('#page').textContent), `${r} bad token`);
  }
  const st = state();
  console.log(JSON.stringify({ lessons: lessons.length, completed: st.completed.length, morph: `${morphKept}/${morphTotal}`, midScrollTop, labelBars, typeKept: `${typeKept}/${typeTotal}`, illustrativeBadges: illus, consoleErrors: errors.length }));
  if (errors.length) console.log('errors:', errors.slice(0, 10));
  if (morphKept !== morphTotal) fails.push('morph lost nodes');
  if (midScrollTop) fails.push('scrollTo(0) mid-lesson');
  if (typeKept !== typeTotal) fails.push('type draft lost');
  if (st.completed.length !== lessons.length) fails.push('not all lessons completed');
  console.log(fails.length ? 'FAIL\n - ' + [...new Set(fails)].slice(0, 40).join('\n - ') : 'ALL PASS');
  process.exit(fails.length || errors.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });

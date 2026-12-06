'use strict';
// Real Chromium layout + interaction checks. Usage: NODE_PATH=<playwright-core modules> CHROMIUM_PATH=<browser> node tests/browser-layout.cjs
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {chromium}=require('playwright-core');
const sb={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../assets/course-data.js'),'utf8'),sb);
const lessons=sb.window.RUTA_DATA.curriculum.flatMap(c=>c.units.flatMap(u=>u.lessons));
const base=process.env.RUTA_BASE || 'http://127.0.0.1:4190/';
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-gpu']});
 const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'}), page=await context.newPage(), errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.setItem('ruta_progress',JSON.stringify({version:3,curriculumRevision:4,settings:{freeNav:true,audio:false}}));});
 await page.goto(base);assert(await page.locator('#sync-btn').isVisible());
 // Real CSS/viewport geometry: no vertical wrapping or clipped controls on mobile and desktop.
 for(const width of [320,350,360,380,390,420,560,680,768,1024,1440]){
  await page.setViewportSize({width,height:844});await page.goto(base+'#/lesson/a1u1l1');
  await page.locator('[data-action="lesson-stage"][data-stage="practice"]').first().click();
  const rect=await page.locator('.lesson-action-bar[data-bar="practice"]').evaluate(el=>{const a=el.querySelector('[data-stage="words"]').getBoundingClientRect(),b=el.querySelector('[data-action="lesson-next-question"]').getBoundingClientRect(),bar=el.getBoundingClientRect();return {a:{top:a.top,bottom:a.bottom,left:a.left,right:a.right},b:{top:b.top,bottom:b.bottom,left:b.left,right:b.right},bar:{left:bar.left,right:bar.right},scroll:document.documentElement.scrollWidth,width:innerWidth}});
  assert(rect.scroll<=rect.width,`${width} page overflows: ${JSON.stringify(rect)}`);
  assert(Math.abs(rect.a.top-rect.b.top)<3,`${width} action buttons are not on one row: ${JSON.stringify(rect)}`);
  assert(rect.a.right<=rect.b.left && rect.b.right<=rect.bar.right+1 && rect.a.left>=rect.bar.left-1,`${width} actions overlap or leave container: ${JSON.stringify(rect)}`);
 }
 // Actual lesson data rather than first occurrence in global dictionary.
 await page.setViewportSize({width:390,height:844});await page.goto(base+'#/lesson/c1m1l1');
 await page.locator('[data-action="lesson-stage"][data-stage="words"]').first().click();
 const expected=lessons.find(l=>l.id==='c1m1l1').vocab.find(v=>v.es==='listo');
 const card=page.locator('.word-card').filter({has:page.locator('h3', {hasText:'listo'})}).first();
 assert((await card.textContent()).includes(expected.ru),'lesson vocabulary should retain its context-specific meaning');
 await page.goto(base+'#/course/C1');
 for(const tab of await page.locator('.level-tab').all()){const r=await tab.boundingBox();assert(r && r.x>=0 && r.x+r.width<=390, 'all six course levels should be visible on mobile');}
 await page.locator('details.level-syllabus summary').click();assert((await page.locator('.level-syllabus').textContent()).includes('Leísmo'));
 await page.goto(base+'#/lesson/a1u1l1');await page.locator('[data-action="lesson-stage"][data-stage="practice"]').first().click();
 const before=await page.locator('#page > *').first().evaluate(el=>{window.__first=el;return window.scrollY;});
 await page.locator('.answer-option').first().click();
 assert(await page.evaluate(()=>window.__first===document.querySelector('#page').firstElementChild),'answer preserves main DOM node');
 assert.equal(await page.locator('.answer-feedback').count(),1);
 assert(Math.abs((await page.evaluate(()=>scrollY))-before)<4,'answer unexpectedly scrolled page');
 // All new level routes + mobile bottom navigation must render with no uncaught errors.
 for(const code of ['A1','A2','B1','B2','C1','C2']){await page.goto(base+'#/course/'+code);assert((await page.locator('main').textContent()).includes(code),code);}
 assert(await page.locator('#mobile-bottom-nav').isVisible());
 if(process.env.RUTA_SCREENSHOT) await page.screenshot({path:process.env.RUTA_SCREENSHOT,fullPage:true});
 assert.deepEqual(errors,[]);await browser.close();console.log('PASS: real Chromium at 11 widths, single-row controls, contextual vocabulary, navigation and stable answer DOM');
})().catch(e=>{console.error(e);process.exitCode=1;});

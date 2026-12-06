'use strict';
// Exercise migration through the real UI with jsdom. NODE_PATH=<jsdom modules> node tests/c1/migration.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const {JSDOM} = require('jsdom');
const root = path.join(__dirname,'../..');
const html = fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/<script[\s\S]*?<\/script>/g,'');
const data = fs.readFileSync(path.join(root,'assets/course-data.js'),'utf8');
const app = fs.readFileSync(path.join(root,'app.js'),'utf8');
const oldTail=['c1u1l1','c1u1l2','c1u2l1','c2u1l1','c2u2l1'];
(async()=>{
 for (let i=0;i<oldTail.length;i++) {
   const dom=new JSDOM(html,{url:'http://localhost/',pretendToBeVisual:true,runScripts:'outside-only'}), w=dom.window, d=w.document;
   w.scrollTo=()=>{}; w.HTMLDialogElement.prototype.showModal=function(){this.open=true}; w.HTMLDialogElement.prototype.close=function(){this.open=false}; w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});
   const old={version:3,curriculumRevision:3,startIndex:122+i,completed:['a1u1l1'],xp:123,notes:{c1u1l1:'Моя заметка'},progress:{c1u1l1:{stage:'practice',answers:[1,null,null],orders:[[0,1,2,3],[0,1,2,3],[0,1,2,3]],question:1}}};
   w.localStorage.setItem('ruta_progress',JSON.stringify(old));
   w.eval(data); w.eval(app); d.dispatchEvent(new w.Event('DOMContentLoaded'));
   // Changing a setting triggers normal serialization of the normalized state.
   d.querySelector('[data-action="settings"]').click();
   d.querySelector('[data-action="set-goal"][data-value="30"]').click();
   const saved=JSON.parse(w.localStorage.getItem('ruta_progress'));
   const flat=w.RUTA_DATA.curriculum.flatMap(c=>c.units.flatMap(u=>u.lessons));
   assert.equal(flat[saved.startIndex].id,oldTail[i]);
   assert.equal(saved.curriculumRevision,4); assert(saved.completed.includes('a1u1l1'));
   assert.equal(saved.xp,123); assert.equal(saved.notes.c1u1l1,'Моя заметка');
   assert.equal(saved.progress.c1u1l1.answers[0],1);
   // Re-normalization of the migrated state must not move the placement again.
   const dom2=new JSDOM(html,{url:'http://localhost/',pretendToBeVisual:true,runScripts:'outside-only'}), w2=dom2.window;
   w2.scrollTo=()=>{}; w2.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});
   w2.localStorage.setItem('ruta_progress', JSON.stringify(saved));
   w2.eval(data); w2.eval(app); w2.document.dispatchEvent(new w2.Event('DOMContentLoaded'));
   assert.equal(w2.document.querySelector('.continue-card [data-action="open-lesson"]').dataset.id, oldTail[i]);
   dom2.window.close(); dom.window.close();
 }
 console.log('PASS: 5 C1–C2 v3 placement indexes and existing lesson progress'); process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});

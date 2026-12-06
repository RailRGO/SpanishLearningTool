'use strict';
// Check actual answer feedback including normalization of composed/decomposed Unicode.
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'../..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/<script[\s\S]*?<\/script>/g,'');
const data=fs.readFileSync(path.join(root,'assets/course-data.js'),'utf8'),app=fs.readFileSync(path.join(root,'app.js'),'utf8');
async function check(id,value,correct){
 const dom=new JSDOM(html,{url:'http://localhost/#/lesson/'+id,runScripts:'outside-only',pretendToBeVisual:true}),w=dom.window,d=w.document;
 w.scrollTo=()=>{};w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});
 w.localStorage.setItem('ruta_progress',JSON.stringify({version:3,curriculumRevision:4,settings:{freeNav:true,audio:false},progress:{[id]:{stage:'practice',question:4,answers:[0,0,0,0,null,null,null,null]}}}));
 w.eval(data);w.eval(app);d.dispatchEvent(new w.Event('DOMContentLoaded'));await new Promise(r=>setTimeout(r,20));
 assert.match(d.querySelector('.question-note').textContent,/Ударения и ñ учитываются/);
 let input=d.querySelector('[data-type-input]');input.value=value;input.dispatchEvent(new w.Event('input',{bubbles:true}));d.querySelector('[data-action="type-submit"]').click();
 assert.equal(!d.querySelector('.answer-feedback').classList.contains('is-wrong'),correct,`${id} ${value}`);
 dom.window.close();
}
(async()=>{for(const [id,value,correct] of [['c1m9l2','historico',false],['c1m9l2','histórico',true],['c1m9l2','HISTO\u0301RICO',true],['c1m9l3','que',false],['c1m9l3','qué',true]])await check(id,value,correct);console.log('PASS: orthography exercises distinguish accents and accept NFC/NFD');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});

'use strict';
// Simulate a fresh service-worker install followed by an offline navigation and asset requests.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const urls=[...html.matchAll(/(?:href|src)="((?:styles\.css|assets\/course-data\.js|app\.js)\?v=[^"]+)"/g)].map(m=>'./'+m[1]);
const listeners={}, cache=new Map();
const context={self:{location:{origin:'https://example.test'},addEventListener:(event,cb)=>listeners[event]=cb,skipWaiting:()=>Promise.resolve(),clients:{claim:()=>Promise.resolve()}}, URL, Response:{error:()=>({error:true})}, fetch:()=>Promise.reject(new Error('offline')), caches:{open:async()=>({addAll:async paths=>{for(const p of paths)cache.set(new URL(p,'https://example.test/').href,{cached:p});},put:async()=>{}}),keys:async()=>[],delete:async()=>{},match:async(req,opts)=>{const url=typeof req==='string'?new URL(req,'https://example.test/').href:req.url; const found=[...cache].find(([k])=>opts?.ignoreSearch?k.split('?')[0]===url.split('?')[0]:k===url);return found?.[1];}}};
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),context);
(async()=>{let installation;listeners.install({waitUntil:p=>installation=p});await installation;
for(const p of urls){let result;listeners.fetch({request:{method:'GET',url:new URL(p,'https://example.test/').href,mode:'no-cors'},respondWith:p=>result=p});assert.equal((await result).cached,p,'offline '+p);}
let result;listeners.fetch({request:{method:'GET',url:'https://example.test/nonexistent.js',mode:'no-cors'},respondWith:p=>result=p});assert((await result).error,'missing asset must not return HTML');
console.log('PASS: fresh offline install caches all versioned assets; missing assets do not return HTML');})().catch(e=>{console.error(e);process.exitCode=1});

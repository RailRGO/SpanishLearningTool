'use strict';
// Simulate a fresh service-worker install followed by an offline navigation and asset requests.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const urls=[...html.matchAll(/(?:href|src)="((?:styles\.css|assets\/course-data\.js|app\.js)\?v=[^"]+)"/g)].map(m=>'./'+m[1]);
const listeners={}, cache=new Map(); let requests=0, online=false;
const context={self:{location:{origin:'https://example.test',href:'https://example.test/sw.js'},addEventListener:(event,cb)=>listeners[event]=cb,skipWaiting:()=>Promise.resolve(),clients:{claim:()=>Promise.resolve()}}, URL, Response:{error:()=>({error:true})}, fetch:()=>{requests++;return online ? Promise.resolve({ok:true,network:true,clone(){return this;}}) : Promise.reject(new Error('offline'));}, caches:{open:async()=>({addAll:async paths=>{for(const p of paths)cache.set(new URL(p,'https://example.test/').href,{cached:p});},put:async()=>{}}),keys:async()=>[],delete:async()=>{},match:async(req,opts)=>{const url=typeof req==='string'?new URL(req,'https://example.test/').href:req.url; const found=[...cache].find(([k])=>opts?.ignoreSearch?k.split('?')[0]===url.split('?')[0]:k===url);return found?.[1];}}};
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),context);
(async()=>{let installation;listeners.install({waitUntil:p=>installation=p});await installation;
for(const p of urls){let result;listeners.fetch({request:{method:'GET',url:new URL(p,'https://example.test/').href,mode:'no-cors'},respondWith:p=>result=p});assert.equal((await result).cached,p,'offline '+p);}
online=true; requests=0; let fresh; listeners.fetch({request:{method:'GET',url:new URL(urls[0],'https://example.test/').href,mode:'no-cors'},respondWith:p=>fresh=p});assert((await fresh).cached,'versioned bundles are cache-first');assert.equal(requests,0);
listeners.fetch({request:{method:'GET',url:'https://example.test/index.html',mode:'navigate'},respondWith:p=>fresh=p});assert((await fresh).network,'HTML must check network for updates');assert.equal(requests,1);
let apiIntercepted=false;listeners.fetch({request:{method:'GET',url:'https://example.test/api/sync',mode:'no-cors'},respondWith:()=>apiIntercepted=true});assert(!apiIntercepted,'API must bypass cache');online=false;
let result;listeners.fetch({request:{method:'GET',url:'https://example.test/nonexistent.js',mode:'no-cors'},respondWith:p=>result=p});assert((await result).error,'missing asset must not return HTML');
console.log('PASS: fresh offline install caches all versioned assets; missing assets do not return HTML');})().catch(e=>{console.error(e);process.exitCode=1});

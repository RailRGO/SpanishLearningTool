'use strict';
// Exercise Pages Function contract locally with an in-memory KV substitute, not a deployed service.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
if (!globalThis.crypto) globalThis.crypto=require('node:crypto').webcrypto;
(async()=>{
 const src=fs.readFileSync(path.join(__dirname,'../functions/api/sync.js'),'utf8');
 const api=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));
 const map=new Map(),env={RUTA_KV:{get:async k=>map.get(k)??null,put:async(k,v)=>map.set(k,v)}};
 const post=body=>api.onRequestPost({env,request:new Request('https://example.test/api/sync',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})});
 const options=await api.onRequestOptions();assert.equal(options.headers.get('Access-Control-Allow-Origin'),'*');
 assert.equal((await (await api.onRequestGet({env})).json()).kvBound,true);
 assert.equal((await api.onRequestPost({env:{},request:new Request('https://example.test',{method:'POST'})})).status,501);
 const state={updatedAt:42,completed:['a1u1l1']};
 assert.equal((await post({action:'push',user:'__proto__',token:'secret123',state})).status,200);
 assert.deepEqual((await (await post({action:'pull',user:'__proto__',token:'secret123'})).json()).state,state);
 assert.equal((await post({action:'pull',user:'__proto__',token:'bad-password'})).status,401);
 env.SYNC_MASTER_TOKEN='master-secret';assert.equal((await post({action:'push',user:'new-user',token:'secret123',state})).status,403);
 console.log('PASS: Cloudflare sync function contract with in-memory KV (not a deployed service)');
})().catch(e=>{console.error(e);process.exitCode=1});

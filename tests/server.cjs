'use strict';
// HTTP regression tests use synthetic progress in an isolated temporary directory.
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),http=require('node:http'),{spawn}=require('node:child_process');
const root=path.resolve(__dirname,'..'),dir=fs.mkdtempSync(path.join(os.tmpdir(),'ruta-sync-test-'));
const server=spawn(process.execPath,['server.js'],{cwd:root,env:{...process.env,HOST:'127.0.0.1',PORT:'0',DATA_DIR:dir,TELEGRAM_BOT_TOKEN:'',PUBLIC_APP_URL:'',SYNC_MASTER_TOKEN:''},stdio:['ignore','pipe','pipe']});
let stderr='';server.stderr.on('data',x=>stderr+=x);
const ready=new Promise((resolve,reject)=>{let text='';server.stdout.on('data',b=>{text+=b;const m=text.match(/listening on http:\/\/127\.0\.0\.1:(\d+)/);if(m)resolve(+m[1]);});server.on('error',reject);server.on('exit',code=>reject(new Error('Server exited before readiness: '+code+' '+stderr)));setTimeout(()=>reject(new Error('Server startup timeout')),10000).unref();});
function request(port,url,body,method){return new Promise((resolve,reject)=>{const json=body===undefined?null:JSON.stringify(body);const req=http.request({host:'127.0.0.1',port,path:url,method:method||(json?'POST':'GET'),headers:json?{'content-type':'application/json','content-length':Buffer.byteLength(json)}:{}},res=>{let text='';res.on('data',x=>text+=x);res.on('end',()=>resolve({status:res.statusCode,headers:res.headers,text,json:()=>JSON.parse(text)}));});req.on('error',reject);req.end(json);});}
(async()=>{const port=await ready;
 for(const url of ['/','/index.html','/styles.css','/app.js','/assets/course-data.js','/spanish-app/index.html','/sw.js'])assert.equal((await request(port,url)).status,200,url);
 for(const url of ['/.git/HEAD','/.env','/.data/users.json','/server.js','/tests/audit-data.cjs','/%2e%2e%2fserver.js'])assert.equal((await request(port,url)).status,404,url);
 assert.equal((await request(port,'/%ZZ')).status,400);assert.equal((await request(port,'/healthz')).status,200,'server survives malformed URI');
 const cors=await request(port,'/api/sync',undefined,'OPTIONS');assert.equal(cors.status,200);assert.equal(cors.headers['access-control-allow-origin'],'*');
 const state={version:3,completed:['a1u1l1'],xp:35,updatedAt:1234};
 let r=await request(port,'/api/sync',{action:'push',user:'__proto__',token:'synthetic-password',state});assert.equal(r.status,200);
 r=await request(port,'/api/sync',{action:'pull',user:'__proto__',token:'synthetic-password'});assert.deepEqual(r.json().state,state,'special username in fresh store');
 r=await request(port,'/api/sync',{action:'push',user:'test_user',token:'synthetic-password',state});assert.equal(r.status,200);assert.equal(r.json().saved,true);
 r=await request(port,'/api/sync',{action:'pull',user:'test_user',token:'synthetic-password'});assert.deepEqual(r.json().state,state);
 r=await request(port,'/api/sync',{action:'pull',user:'test_user',token:'wrong-password'});assert.equal(r.status,401);
 r=await request(port,'/api/sync',{action:'push',user:'__proto__',token:'synthetic-password',state});assert.equal(r.status,200);
 r=await request(port,'/api/sync',{action:'pull',user:'__proto__',token:'synthetic-password'});assert.deepEqual(r.json().state,state,'special username');
 fs.writeFileSync(path.join(dir,'users.json'),'{broken');
 r=await request(port,'/api/sync',{action:'push',user:'test_user',token:'synthetic-password',state});assert.equal(r.status,500);assert.equal(fs.readFileSync(path.join(dir,'users.json'),'utf8'),'{broken','corrupted data must not be overwritten');
 console.log('PASS: public files, malformed paths, private-file blocking, sync authentication and safe corrupt-store failure');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{server.kill();fs.rmSync(dir,{recursive:true,force:true});});

'use strict';
// Cloudflare Pages publishes only browser assets, never source files or progress.
const fs = require('node:fs'), path = require('node:path');
const root=path.resolve(__dirname,'..'), out=path.join(root,'public');
const files=['index.html','styles.css','app.js','sw.js','manifest.webmanifest','spanish-app/index.html',
 'assets/course-data.js','assets/favicon.svg','assets/hola-illustration.svg','assets/icon-192.png',
 'assets/icon-512.png','assets/fonts/manrope.ttf','assets/fonts/OFL.txt'];
// Clean just the dedicated build output, not the repository or its data.
fs.rmSync(out,{recursive:true,force:true});
for(const file of files){const dest=path.join(out,file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(root,file),dest);}
console.log('Built public web assets:',files.length);

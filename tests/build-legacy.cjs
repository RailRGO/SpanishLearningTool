// The former URL is the same app, packaged inline so it also works with the old folder as document root.
// Edit the root app, then run this script. No alternate design is maintained.
const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const uri=(p,type)=>`data:${type};base64,${fs.readFileSync(path.join(root,p)).toString('base64')}`;
let html=read('index.html');
const font=uri('assets/fonts/manrope.ttf','font/ttf');
const art=uri('assets/hola-illustration.svg','image/svg+xml');
const favicon=uri('assets/favicon.svg','image/svg+xml');
const touchIcon=uri('assets/icon-192.png','image/png');
const css=read('styles.css').replaceAll("url('assets/fonts/manrope.ttf')",`url('${font}')`);
const app=read('app.js').replaceAll('src="assets/hola-illustration.svg"',`src="${art}"`);
html=html.replace('<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">',`<link rel="icon" type="image/svg+xml" href="${favicon}">`)
 .replace('<link rel="apple-touch-icon" href="assets/icon-192.png">',`<link rel="apple-touch-icon" href="${touchIcon}">`)
 .replace(/  <link rel="manifest"[^\n]+\n/,'')
 .replace(/  <link rel="preload"[^\n]+\n/,'')
 .replace(/  <link rel="stylesheet" href="styles\.css[^"]*">/,`  <style>/*! Manrope font license:\n${read('assets/fonts/OFL.txt')}\n*/\n${css}</style>`)
 .replace(/  <script defer src="assets\/course-data\.js[^"]*"><\/script>/,'')
 .replace(/  <script defer src="app\.js[^"]*"><\/script>/,'')
 .replace('</body>',`<script>${read('assets/course-data.js')}</script>\n<script>${app}</script>\n</body>`);
fs.writeFileSync(path.join(root,'spanish-app/index.html'),html);
console.log('Updated legacy entry: same Ruta application, self-contained.');
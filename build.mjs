// src/ -> docs/ : gabung & kecilkan JS, salin aset, buat service worker.
import {build} from 'esbuild';import fs from 'node:fs';import crypto from 'node:crypto';
const rd=f=>fs.readFileSync(f,'utf8');fs.rmSync('docs',{recursive:true,force:true});fs.rmSync('.build',{recursive:true,force:true});fs.mkdirSync('.build');fs.mkdirSync('docs');
let eng=rd('src/engine.js');if(!eng.includes('const T=THREE,'))throw Error('engine.js: baris "const T=THREE," tidak ditemukan');
fs.writeFileSync('.build/engine.js',"import * as T from 'three';\n"+eng.replace('const T=THREE,','const ').replace('const Engine=','export const Engine='));
fs.writeFileSync('.build/audio.js',rd('src/audio.js').replace('const Audio_=','export const Audio_='));
fs.writeFileSync('.build/templates.js',"import {Engine} from './engine.js';import {Audio_} from './audio.js';\n"+rd('src/templates.js').replace('const TEMPLATES=','export const TEMPLATES='));
fs.writeFileSync('.build/export.js',"import {Engine} from './engine.js';import * as Mp4Muxer from 'mp4-muxer';\n"+rd('src/export.js').replace('const Export=','export const Export='));
fs.writeFileSync('.build/app.js',"import {Engine} from './engine.js';import {Audio_} from './audio.js';import {TEMPLATES} from './templates.js';import {Export} from './export.js';\n"+rd('src/app.js'));
const r=await build({entryPoints:['.build/app.js'],bundle:true,minify:true,format:'esm',target:['es2021','safari15'],write:false,legalComments:'none'});
const js=Buffer.from(r.outputFiles[0].contents),v=crypto.createHash('sha1').update(js).update(rd('src/index.html')).digest('hex').slice(0,8),nama=`app.${v}.js`;
fs.writeFileSync('docs/'+nama,js);for(const d of['f','m','s','aset'])fs.cpSync('src/'+d,'docs/'+d,{recursive:true});fs.copyFileSync('src/t.webp','docs/t.webp');
const URL_=process.env.SITE_URL||'https://yersolid07.github.io/studio-stiker/',desk='Bikin stiker WhatsApp bersuara bergaya meme: pasang fotomu, pilih tokoh, lagu, dan efek suara, lalu simpan. Gratis, langsung di browser.';
let h=rd('src/index.html').replace(/<meta name="claude:search"[^>]*>\n?/,'').replace(/<claude-share><\/claude-share>\n?/,'').replace(/<script src="https:[\s\S]*?<\/script>(?=\n<script|<script|\n<\/body>)/g,'').replace(/<script src="[^"]+"><\/script>\n?/g,'');
h=h.replace('</title>',`</title>
<meta name="description" content="${desk}"><link rel="canonical" href="${URL_}"><meta name="theme-color" content="#ffffff"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Studio stiker">
<meta property="og:type" content="website"><meta property="og:title" content="Studio stiker bersuara"><meta property="og:description" content="${desk}"><meta property="og:url" content="${URL_}"><meta property="og:image" content="${URL_}aset/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" type="image/png" sizes="192x192" href="aset/i192.png"><link rel="apple-touch-icon" href="aset/i180.png"><link rel="modulepreload" href="${nama}"><link rel="preload" as="image" href="t.webp">`);
h=h.replace('</body>',`<script type="module" src="${nama}"></script><script>if(!self.StikerApp&&'serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js'))</script>\n</body>`).replace(/\n+/g,'\n');
fs.writeFileSync('docs/index.html',h);fs.writeFileSync('docs/.nojekyll','');
fs.writeFileSync('docs/manifest.webmanifest',JSON.stringify({name:'Studio stiker bersuara',short_name:'Studio stiker',description:desk,lang:'id',start_url:'./',scope:'./',display:'standalone',background_color:'#f6cfdc',theme_color:'#ffffff',icons:[{src:'aset/i192.png',sizes:'192x192',type:'image/png'},{src:'aset/i512.png',sizes:'512x512',type:'image/png'},{src:'aset/i512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]}));
// Aset lagu/efek/muka disimpan saat pertama dipakai; halaman selalu dicek ke jaringan dulu supaya pembaruan langsung terlihat.
fs.writeFileSync('docs/sw.js',`const V='stiker-${v}',A='stiker-aset-1',INTI=['./','${nama}','t.webp','manifest.webmanifest',...['hitam','rakun','babi','anjing'].flatMap(k=>['f/'+k+'.webp','f/bulu_'+k+'.webp'])];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(INTI)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('stiker-')&&x!=V&&x!=A).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;const huruf=/fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname);if(u.origin!=location.origin&&!huruf)return;
if(r.mode=='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();if(x.ok)caches.open(V).then(k=>k.put('./',c));return x}).catch(()=>caches.match('./')));return}
e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.status==200||x.type=='opaque'){const c=x.clone();caches.open(huruf||/\\/(f|m|s|aset)\\//.test(u.pathname)?A:V).then(k=>k.put(r,c))}return x})))});
`);
const kb=n=>(n/1024).toFixed(0)+' KB';console.log(nama,kb(js.length),'| html',kb(h.length));

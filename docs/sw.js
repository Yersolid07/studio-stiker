const V='stiker-508a8a95',A='stiker-aset-1',INTI=['./','app.508a8a95.js','t.webp','manifest.webmanifest',...['hitam','rakun','babi','anjing'].flatMap(k=>['f/'+k+'.webp','f/bulu_'+k+'.webp'])];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(INTI)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('stiker-')&&x!=V&&x!=A).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;const huruf=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!=location.origin&&!huruf)return;
if(r.mode=='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();if(x.ok)caches.open(V).then(k=>k.put('./',c));return x}).catch(()=>caches.match('./')));return}
e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.status==200||x.type=='opaque'){const c=x.clone();caches.open(huruf||/\/(f|m|s|aset)\//.test(u.pathname)?A:V).then(k=>k.put(r,c))}return x})))});

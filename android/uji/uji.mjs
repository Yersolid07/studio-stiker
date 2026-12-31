// Uji di emulator: buka aplikasi, buat tiga stiker lewat antarmuka, lalu baca paketnya persis seperti WhatsApp.
import {execFileSync as x} from 'node:child_process';import fs from 'node:fs';
const PK='io.github.yersolid07.studiostiker',OT=`content://${PK}.stiker`,adb=(...a)=>x('adb',a,{maxBuffer:1e8}),teks=(...a)=>adb(...a).toString().trim(),tidur=ms=>new Promise(r=>setTimeout(r,ms));
const pasti=(k,p)=>{if(!k)throw Error('GAGAL: '+p);console.log('ok  '+p)};
fs.mkdirSync('hasil',{recursive:true});
try{adb('root')}catch{}await tidur(3000);adb('wait-for-device');
adb('install','-r','studio-stiker-uji.apk');adb('shell','am','start','-n',PK+'/.MainActivity');
let hal;for(let i=0;i<60&&!hal;i++){await tidur(2000);try{const pid=teks('shell','pidof',PK).split(' ')[0];adb('forward','tcp:9333','localabstract:webview_devtools_remote_'+pid);hal=(await(await fetch('http://127.0.0.1:9333/json')).json()).find(p=>p.url.includes('index.html'))}catch{}}
pasti(hal,'WebView terbuka');console.log((await(await fetch('http://127.0.0.1:9333/json/version')).json()).Browser);
const ws=new WebSocket(hal.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});let no=0;const T={};
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){T[m.id](m);delete T[m.id]}else if(m.method=='Runtime.exceptionThrown')console.log('JS',m.params.exceptionDetails.exception?.description)};
const kirim=(method,params={})=>new Promise(r=>{T[++no]=r;ws.send(JSON.stringify({id:no,method,params}))});ws.onclose=()=>{console.log('GAGAL: sambungan ke aplikasi terputus');process.exit(1)};await kirim('Runtime.enable');
const js=async e=>{const r=await kirim('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result.exceptionDetails)throw Error(r.result.exceptionDetails.exception?.description||r.result.exceptionDetails.text);return r.result.result.value};
const foto=n=>fs.writeFileSync(`hasil/${n}.png`,adb('exec-out','screencap','-p'));
const tunggu=async(e,p,s=60)=>{for(let i=0;i<s*2;i++){if(await js(e))return;await tidur(500)}foto('gagal');throw Error('Terlalu lama menunggu: '+p)};
await tunggu("!!(self.__st&&document.querySelector('#save')&&document.querySelector('[data-t=template]'))",'studio siap',120);await tidur(4000);foto('1-studio');
pasti(await js("isSecureContext&&!!self.AudioEncoder&&!!self.VideoEncoder&&!!StikerApp.tambah"),'WebCodecs dan jembatan tersedia');
if(process.env.GH_DIAG||true){await kirim('Page.enable');await kirim('Page.addScriptToEvaluateOnNewDocument',{source:"const G=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){const c=G.call(this,t,o);if(/webgl/.test(t)&&c)self.__gl=c;return c}"});await kirim('Page.reload');await tidur(4000);await tunggu("!!(self.__st&&self.__gl&&document.querySelector('[data-t=template]'))",'muat ulang',120);await tidur(5000);
console.log('DIAG',await js(`(async()=>{const g=__gl,c=g.canvas,o={};const e=g.getExtension('WEBGL_debug_renderer_info');o.r=e&&g.getParameter(e.UNMASKED_RENDERER_WEBGL);o.v=g.getParameter(g.VERSION);o.lost=g.isContextLost();o.err=g.getError();o.wh=[c.width,c.height];
const n=a=>{let k=0;for(let i=3;i<a.length;i+=4)if(a[i]>9)k++;return k};const b=new Uint8Array(c.width*c.height*4);g.readPixels(0,0,c.width,c.height,g.RGBA,g.UNSIGNED_BYTE,b);o.baca=n(b);
for(const w of [true,false]){const d=document.createElement('canvas');d.width=d.height=c.width;const x=d.getContext('2d',{willReadFrequently:w});x.drawImage(c,0,0);o['gambar_'+w]=n(x.getImageData(0,0,d.width,d.height).data)}
{const d=document.createElement('canvas');d.width=d.height=c.width;const x=d.getContext('2d',{willReadFrequently:true});x.drawImage(await createImageBitmap(c),0,0);o.bitmap=n(x.getImageData(0,0,d.width,d.height).data)}
o.layar=[...document.querySelectorAll('canvas')].map(k=>{const x=k.getContext('2d');return [k.width,k.height,x?n(x.getImageData(0,0,k.width,k.height).data):-1]});return JSON.stringify(o)})()`))}
const klik=s=>js(`document.querySelector(${JSON.stringify(s)}).click()`);
for(const [i,t] of ['jepret','goyang','nikah'].entries()){await js("document.querySelector('#dlg').open&&document.querySelector('#dlg').close()");await klik('[data-t=template]');await klik(`[data-a=tpl][data-v=${t}]`);await tidur(500);await klik('#save');await tidur(300);if(!i)foto('2-simpan');const t0=Date.now();await klik('[data-s=wa]');
 await tunggu("!!document.querySelector('[data-s=kirimwa],#dlg [data-s=back]')",'stiker '+t,400);const h=await js("document.querySelector('#dlg').innerText");console.log(t,(Date.now()-t0)/1000+' detik |',h.replace(/\s+/g,' '));pasti(h.includes('masuk paket'),'stiker '+t+' dibuat');
 const id=JSON.parse(await js('StikerApp.daftar()'))[0].id;const q=teks('shell','content','query','--uri',`${OT}/stickers/${id}`);if(i==0)pasti(q.split('\n').length==3&&q.includes('bonus1.webp')&&q.includes('bonus2.webp'),'satu stiker dilengkapi bonus');if(i==2)pasti(q.split('\n').length==3&&!q.includes('bonus'),'tiga stiker tanpa bonus')}
foto('3-jadi');await klik('[data-s=paket]');await tidur(1500);pasti(await js("[...document.querySelectorAll('.pk img')].length==3&&[...document.querySelectorAll('.pk img')].every(i=>i.naturalWidth==512)"),'galeri paket tampil');foto('4-paket');
const meta=teks('shell','content','query','--uri',OT+'/metadata');console.log(meta);pasti(/animated_sticker_pack=1/.test(meta),'metadata paket');
const id=JSON.parse(await js('StikerApp.daftar()'))[0].id,q=teks('shell','content','query','--uri',`${OT}/stickers/${id}`);console.log(q);
const ambil=n=>{const b=adb('exec-out','content','read','--uri',`${OT}/stickers_asset/${id}/${n}`);fs.writeFileSync('hasil/'+n,b);return b};
const ik=ambil('ikon.png');pasti(ik.readUInt32BE(16)==96&&ik.readUInt32BE(20)==96&&ik.length<=51200,'ikon 96×96, '+ik.length+' byte');
for(const b of q.split('\n')){const g=ambil(b.match(/sticker_file_name=([^,]+)/)[1]),s=ambil(b.match(/sticker_sound_file_name=([^,\s]+)/)[1]);
 let o=12,ms=0,min=1e9,n=0;const W=g.readUIntLE(24,3)+1,H=g.readUIntLE(27,3)+1;while(o+8<=g.length){const c=g.toString('latin1',o,o+4),z=g.readUInt32LE(o+4);if(c=='ANMF'){const d=g.readUIntLE(o+20,3);ms+=d;min=Math.min(min,d);n++}o+=8+z+(z&1)}
 pasti(W==512&&H==512&&n>1&&min>=8&&ms<=10000&&g.length<=512000,`gambar ${n} frame, ${ms} ms, ${g.length} byte`);
 const k=s.lastIndexOf('OggS'),d=(Number(s.readBigUInt64LE(k+6))-s.readUInt16LE(38))/48;pasti(s.toString('latin1',0,4)=='OggS'&&s.toString('latin1',28,36)=='OpusHead'&&s[37]==1&&d>0&&d<=10000&&s.length<=262144,`suara Opus ${Math.round(d)} ms, ${s.length} byte`);pasti(Math.abs(d-ms)<250,'gambar dan suara sama panjang')}
pasti(await js(`StikerApp.kirim(${JSON.stringify(id)})`)=='WhatsApp belum terpasang di HP ini.','pesan tanpa WhatsApp');
pasti(await js("StikerApp.unduh('uji.png','image/png',document.createElement('canvas').toDataURL('image/png').split(',')[1])")=='ok','simpan ke galeri');
adb('shell','input','keyevent','4');await tidur(800);
console.log('SEMUA LULUS');process.exit(0);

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
const DIAG=`(async()=>{const o={},R=__st.Engine.gl,g=R.getContext(),c=R.domElement;const n=a=>{let k=0;for(let i=3;i<a.length;i+=4)if(a[i]>9)k++;return k};
const lihat=(q,k)=>{const g=q.getContext?q.getContext('webgl2'):q,b=new Uint8Array(q.width*q.height*4);g.readPixels(0,0,q.width,q.height,g.RGBA,g.UNSIGNED_BYTE,b);const d=document.createElement('canvas');d.width=d.height=q.width;const x=d.getContext('2d',{willReadFrequently:true});x.drawImage(q,0,0);o[k]=[n(b),n(x.getImageData(0,0,d.width,d.height).data)]};
const T=()=>{const d=document.createElement('canvas');d.width=d.height=720;return __st.Engine.shot(__st.st,TPL,1,d).then(()=>n(d.getContext('2d').getImageData(0,0,720,720).data))};
o.info=R.info.render.triangles;o.tek=R.info.memory.textures;o.prog=R.info.programs.map(p=>p.diagnostics?1:0).join('');o.err=g.getError();o.attr=JSON.stringify(g.getContextAttributes());o.fb=g.checkFramebufferStatus(g.FRAMEBUFFER);lihat(c,'awal');
g.disable(g.SCISSOR_TEST);g.bindFramebuffer(g.FRAMEBUFFER,null);g.clearColor(1,0,0,1);g.clear(g.COLOR_BUFFER_BIT);lihat(c,'hapus_merah');g.clearColor(0,0,0,0);
{const q=document.createElement('canvas');q.width=q.height=64;const h=q.getContext('webgl2');h.clearColor(1,0,0,1);h.clear(h.COLOR_BUFFER_BIT);lihat(q,'konteks_baru')}
{const q=document.createElement('canvas');q.width=q.height=64;const h=q.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});h.clearColor(1,0,0,1);h.clear(h.COLOR_BUFFER_BIT);lihat(q,'baru_tanpa_aa')}
R.resetState();R.setSize(300,300,false);R.setSize(230,230,false);await new Promise(r=>setTimeout(r,1500));lihat(c,'setelah_ukur');o.tri2=R.info.render.triangles;return JSON.stringify(o)})()`;
await tidur(3000);console.log('DIAG1',await js(DIAG).catch(e=>e.message));await tidur(3000);console.log('DIAG2',await js(DIAG).catch(e=>e.message));await kirim('Page.reload');await tidur(12000);console.log('DIAG3',await js(DIAG).catch(e=>e.message));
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
 pasti(W==512&&H==512&&n>1&&min>=8&&ms<=10000&&g.length>60000&&g.length<=512000,`gambar ${n} frame, ${ms} ms, ${g.length} byte`);
 const k=s.lastIndexOf('OggS'),d=(Number(s.readBigUInt64LE(k+6))-s.readUInt16LE(38))/48;pasti(s.toString('latin1',0,4)=='OggS'&&s.toString('latin1',28,36)=='OpusHead'&&s[37]==1&&d>0&&d<=10000&&s.length<=262144,`suara Opus ${Math.round(d)} ms, ${s.length} byte`);pasti(Math.abs(d-ms)<250,'gambar dan suara sama panjang')}
pasti(await js(`StikerApp.kirim(${JSON.stringify(id)})`)=='WhatsApp belum terpasang di HP ini.','pesan tanpa WhatsApp');
pasti(await js("StikerApp.unduh('uji.png','image/png',document.createElement('canvas').toDataURL('image/png').split(',')[1])")=='ok','simpan ke galeri');
adb('shell','input','keyevent','4');await tidur(800);
console.log('SEMUA LULUS');process.exit(0);

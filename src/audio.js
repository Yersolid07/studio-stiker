// Suara: rekaman asli (CC0) dan lagu yang dimainkan instrumen sampel, disimpan sebagai MP3 di folder s/ dan m/.
const Audio_=(()=>{
const SR=48000;
const S=Object.fromEntries(`meong|Meong|Kucing
meong2|Meong pendek|Kucing
meong3|Meong panjang|Kucing
meong4|Meong serak|Kucing
meongcepat|Meong tupai|Kucing
meongberat|Meong bapak-bapak|Kucing
boom|Boom|Meme
jeng|Jeng!|Meme
jengjeng|Jeng jeng|Meme
badumtss|Ba dum tss|Meme
trombon|Trombon gagal|Meme
malaikat|Paduan suara|Meme
saxseksi|Sax seksi|Meme
biolasedih|Biola sedih|Meme
jangkrik|Jangkrik krik|Meme
drumroll|Drum roll|Meme
tonjok|Tonjok|Meme
gubrak|Gubrak|Meme
kuika|Kuika|Meme
tawa|Ketawa|Orang
tawa2|Ketawa 2|Orang
tawa3|Ketawa ngik|Orang
tawa4|Ketawa rame|Orang
tawatupai|Ketawa tupai|Orang
nangis|Bayi nangis|Orang
nangis2|Bayi rewel|Orang
nangisberat|Bayi raksasa|Orang
bersin|Bersin|Orang
batuk|Batuk|Orang
ngorok|Ngorok|Orang
napas|Hela napas|Orang
seruput|Seruput|Orang
seruput2|Seruput pendek|Orang
kecup|Kecup|Orang
siul|Siul|Orang
tepuk|Tepuk tangan|Orang
penonton|Penonton|Orang
guk|Guk|Hewan
guk2|Guk kecil|Hewan
kukuruyuk|Kukuruyuk|Hewan
ayam|Ayam|Hewan
babi|Ngok|Hewan
babi2|Ngok 2|Hewan
babi3|Ngok 3|Hewan
babi4|Ngok panjang|Hewan
babilucu|Ngok imut|Hewan
moo|Mooo|Hewan
embek|Embek|Hewan
gagak|Gagak|Hewan
kodok|Kodok|Hewan
burung|Burung|Hewan
jepret|Jepret kamera|Benda
motor|Cetak foto|Benda
klik|Klik|Benda
ngetik|Ngetik|Benda
ketok|Ketok pintu|Benda
tok|Tok|Benda
langkah|Langkah|Benda
derit|Pintu derit|Benda
kaleng|Buka kaleng|Benda
tuang|Tuang air|Benda
tetes|Tetes air|Benda
siram|Siram WC|Benda
pecah|Kaca pecah|Benda
alarm|Alarm|Benda
tiktok|Jam dinding|Benda
klakson|Klakson|Benda
sirene|Sirene|Benda
lonceng|Lonceng|Benda
wus|Wus|Benda
kembangapi|Kembang api|Benda
hujan|Hujan|Benda
petir|Petir|Benda
pesawat|Pesawat|Benda
cling|Cling|Nada
ting|Ting|Nada
harpa|Harpa mimpi|Nada
detak|Deg-degan|Nada`.split('\n').map(l=>{const[k,...r]=l.split('|');return[k,r]}));
const MU=Object.fromEntries(`sax|Sax 80-an|Romantis
jiwang|Slow rock jiwang|Romantis
drakor|Piano drakor|Romantis
baper|Gitar baper|Romantis
canon|Canon in D|Romantis
angsa|Cello The Swan|Romantis
danube|Waltz Blue Danube|Romantis
bossa|Bossa sore|Romantis
nikahan|Mars pengantin|Romantis
keroncong|Keroncong|Romantis
moonlight|Moonlight Sonata|Galau
gymno|Gymnopedie|Galau
swanlake|Swan Lake lebay|Galau
elise|Fur Elise|Galau
sinetron|Zoom sinetron|Galau
funeral|Mars pemakaman|Galau
tuba|Tuba gendut|Usil
gemoy|Gemoy|Usil
habanera|Habanera|Usil
entertainer|Ragtime|Usil
cancan|Can-can|Usil
raja|Mengendap-endap|Usil
koplo|Koplo suling|Joget
dj|DJ jedag-jedug|Joget
ultah|Lagu ultah|Joget
auld|Auld Lang Syne|Joget`.split('\n').map(l=>{const[k,...r]=l.split('|');return[k,r]}));
const buf={},dec=new OfflineAudioContext(1,1,SR);
const get=p=>buf[p]=buf[p]||fetch(p+'.mp3').then(r=>{if(!r.ok)throw Error(p);return r.arrayBuffer()}).then(b=>new Promise((r,j)=>dec.decodeAudioData(b,r,j))).catch(e=>{delete buf[p];throw e});
const sfx=k=>get('s/'+k),mus=k=>get('m/'+k);
async function mix(st,clips,D=st.dur){const need=st.sfx.filter(e=>S[e.s]&&e.t<D),B=await Promise.all(need.map(e=>sfx(e.s).catch(()=>null))),mb=st.mus&&MU[st.mus]&&st.musV>0?await mus(st.mus).catch(()=>null):null;
 const c=new OfflineAudioContext(2,Math.ceil(SR*D),SR),lim=c.createDynamicsCompressor(),M=c.createGain();lim.threshold.value=-10;lim.ratio.value=10;lim.attack.value=.003;lim.release.value=.15;M.connect(lim).connect(c.destination);
 const play=(b,t,v,r=1,o=0,fade)=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.setValueAtTime(v,0);if(fade){g.gain.setValueAtTime(v,Math.max(0,D-.45));g.gain.linearRampToValueAtTime(0,D)}s.connect(g).connect(M);s.start(Math.max(0,t),o)};
 if(mb)play(mb,0,st.musV*.62,1,0,1);need.forEach((e,i)=>B[i]&&play(B[i],e.t,(e.v??.85)*1.0,e.p||1));for(const e of st.clips||[]){const b=clips[e.id];if(b&&e.t<D)play(b,e.t,e.v??1,e.p||1,e.o||0)}
 const b=await c.startRendering();let p=0;for(let k=0;k<2;k++)for(const v of b.getChannelData(k)){const a=v<0?-v:v;if(a>p)p=a}if(p>.001){const q=Math.min(2.4,.94/p);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<d.length;i++)d[i]*=q}}return b}
return{SR,S,MU,sfx,mus,mix}})();

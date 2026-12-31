// Ekspor: MP4 (gambar + suara), WebP bergerak, PNG.
const Export=(()=>{
const FPS=24,S=Engine.S,nap=()=>new Promise(r=>setTimeout(r));
const cv=()=>{const c=document.createElement('canvas');c.width=c.height=S;return c};
async function seek(m,t){if(!m||m.tagName!='VIDEO')return;m.pause();const x=Math.min(t%(m.duration||1),(m.duration||1)-.03);if(Math.abs(m.currentTime-x)<.004)return;await new Promise(r=>{const f=()=>{m.removeEventListener('seeked',f);r()};m.addEventListener('seeked',f);m.currentTime=x;setTimeout(f,1200)})}
const white=(c,src)=>{const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(src,0,0,c.width,c.height)};
async function ok(K,c){try{return typeof self[K]!='undefined'&&(await self[K].isConfigSupported(c)).supported}catch{return false}}
async function mp4(st,tpl,buf,prog,cancel){
 const vc={codec:'avc1.42e01f',width:S,height:S,bitrate:3500000,framerate:FPS,avc:{format:'avc'}},aac={codec:'mp4a.40.2',sampleRate:48000,numberOfChannels:2,bitrate:112000},opus={...aac,codec:'opus'};
 const v=await ok('VideoEncoder',vc),a=await ok('AudioEncoder',aac),rt=typeof MediaRecorder!='undefined'&&['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4;codecs=avc1.42E01E,mp4a.40.2'].find(m=>MediaRecorder.isTypeSupported(m));
 if(v&&a)return codecs(st,tpl,buf,prog,cancel,vc,aac,'aac');
 if(rt)return record(st,tpl,buf,prog,cancel,rt,'mp4');
 if(v&&await ok('AudioEncoder',opus))return codecs(st,tpl,buf,prog,cancel,vc,opus,'opus');
 const g=typeof MediaRecorder!='undefined'&&MediaRecorder.isTypeSupported('video/mp4');if(g)return record(st,tpl,buf,prog,cancel,'video/mp4','mp4');
 const w=typeof MediaRecorder!='undefined'&&['video/webm;codecs=vp9,opus','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));
 if(w)return record(st,tpl,buf,prog,cancel,w,'webm');throw Error('Browser ini belum bisa membuat video. Coba Chrome atau Safari versi terbaru.')}
// Seberapa ramai geraknya: beda rata-rata antar gambar di 8 titik. Adegan tenang cukup bitrate kecil, hujan duit dapat lebih banyak.
async function ramai(st,tpl,fps){const a=document.createElement('canvas');a.width=a.height=180;const d=cv(),y=a.getContext('2d',{willReadFrequently:true}),px=async t=>{await seek(Engine.media,t);await Engine.shot(st,tpl,t,d);y.fillStyle='#fff';y.fillRect(0,0,180,180);y.drawImage(d,0,0,180,180);return y.getImageData(0,0,180,180).data};let s=0;for(let i=0;i<8;i++){const t=(i+.5)/8*st.dur,A=await px(t),B=await px(Math.min(st.dur-.001,t+1/fps));let e=0;for(let k=0;k<A.length;k+=4)e+=Math.abs(A[k]-B[k])+Math.abs(A[k+1]-B[k+1])+Math.abs(A[k+2]-B[k+2]);s+=e/(A.length/4*3)}return s/8}
// Satu gambar unik = satu frame: stiker burik (9 gambar/detik) tidak lagi menyimpan frame kembar.
async function codecs(st,tpl,buf,prog,cancel,vc,ac,kind){
 const Q=Engine.QS[st.mutu],fps=tpl.media&&Engine.media?.tagName=='VIDEO'?Math.max(Q.fps,14):Q.fps,g=await ramai(st,tpl,fps),x=g*fps,rate=Math.round(Math.min(3.5e6,Math.max(4.5e5,3e5+6500*x+Math.max(0,x-150)*6000)));
 const target=new Mp4Muxer.ArrayBufferTarget(),mux=new Mp4Muxer.Muxer({target,fastStart:'in-memory',video:{codec:'avc',width:S,height:S},audio:{codec:kind,numberOfChannels:2,sampleRate:48000}});let err;
 let cfg={...vc,framerate:fps,bitrate:rate,bitrateMode:'variable',latencyMode:'quality'};for(const c of['avc1.64001f','avc1.4d001f',vc.codec])if(await ok('VideoEncoder',{...cfg,codec:c})){cfg.codec=c;break}
 const ve=new VideoEncoder({output:(c,m)=>mux.addVideoChunk(c,m),error:e=>err=e});ve.configure(cfg);
 const c=cv(),d=cv(),N=Math.ceil(st.dur*fps-.001);
 for(let i=0;i<N;i++){if(cancel.stop)throw Error('batal');if(err)throw err;await seek(Engine.media,i/fps);await Engine.shot(st,tpl,i/fps,d);white(c,d);const t0=Math.round(i*1e6/fps),t1=Math.round(Math.min(st.dur,(i+1)/fps)*1e6),f=new VideoFrame(c,{timestamp:t0,duration:t1-t0});ve.encode(f,{keyFrame:i==0});f.close();prog((i+1)/N*.92);if(i%2==0)await nap();while(ve.encodeQueueSize>6)await new Promise(r=>setTimeout(r,8))}
 await ve.flush();const ae=new AudioEncoder({output:(k,m)=>mux.addAudioChunk(k,m),error:e=>err=e});ae.configure(ac);const L=buf.getChannelData(0),R=buf.getChannelData(1),B=4800;
 for(let o=0;o<L.length;o+=B){const n=Math.min(B,L.length-o),p=new Float32Array(n*2);p.set(L.subarray(o,o+n),0);p.set(R.subarray(o,o+n),n);const q=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(o/48000*1e6),data:p});ae.encode(q);q.close()}
 await ae.flush();if(err)throw err;mux.finalize();ve.close();ae.close();prog(1);return{blob:new Blob([target.buffer],{type:'video/mp4'}),ext:'mp4',kind}}
async function record(st,tpl,buf,prog,cancel,mime,ext){const c=cv(),d=cv(),x=d.getContext('2d'),ac=new(self.AudioContext||webkitAudioContext)({sampleRate:48000});await ac.resume();const ds=ac.createMediaStreamDestination(),s=ac.createBufferSource();s.buffer=buf;s.connect(ds);await Engine.shot(st,tpl,0,d);white(c,d);const sm=c.captureStream(FPS);ds.stream.getAudioTracks().forEach(t=>sm.addTrack(t));const mr=new MediaRecorder(sm,{mimeType:mime,videoBitsPerSecond:{burik:1100000,sedang:1600000,hd:3000000}[st.mutu]||1600000,audioBitsPerSecond:112000}),P=[];mr.ondataavailable=e=>e.data.size&&P.push(e.data);const end=new Promise(r=>mr.onstop=r),m=Engine.media,isV=m&&m.tagName=='VIDEO';if(isV){await seek(m,0);m.muted=true;await m.play().catch(()=>{})}
 mr.start();const t0=ac.currentTime+.03;s.start(t0);await new Promise(r=>{const f=async()=>{const t=ac.currentTime-t0;if(cancel.stop||t>=st.dur)return r();await Engine.shot(st,tpl,Math.max(0,t),d);white(c,d);prog(Math.max(0,t/st.dur));requestAnimationFrame(f)};f()});mr.stop();await end;if(isV)m.pause();ac.close();if(cancel.stop)throw Error('batal');return{blob:new Blob(P,{type:mime.split(';')[0]}),ext,kind:'rekam'}}
// ---- WebP bergerak ----
const u24=(a,o,v)=>{a[o]=v&255;a[o+1]=v>>8&255;a[o+2]=v>>16&255};
const chunk=(id,d)=>{const p=d.length+(d.length&1),a=new Uint8Array(8+p);for(let i=0;i<4;i++)a[i]=id.charCodeAt(i);new DataView(a.buffer).setUint32(4,d.length,true);a.set(d,8);return a};
const cat=L=>{const n=L.reduce((s,a)=>s+a.length,0),r=new Uint8Array(n);let o=0;for(const a of L){r.set(a,o);o+=a.length}return r};
async function webp(st,tpl,prog,cancel,LIM=490000){const W=512,c=document.createElement('canvas'),d=cv(),x=d.getContext('2d');c.width=c.height=W;const y=c.getContext('2d');let fps=st.dur>7?8:st.dur>5?10:12,q=.62;fps=Math.min(fps,Engine.QS[st.mutu].fps);
 for(let pass=0;pass<5;pass++){const N=Math.round(st.dur*fps),F=[];let sum=0,al=false,over=false;
  let prev=null,durs=[];const ms=Math.round(1000/fps);
  for(let i=0;i<N;i++){if(cancel.stop)throw Error('batal');await seek(Engine.media,i/fps);await Engine.shot(st,tpl,i/fps,d);y.clearRect(0,0,W,W);y.drawImage(d,0,0,W,W);
   const I=y.getImageData(0,0,W,W).data,u=new Uint32Array(I.buffer);let x0=W,y0=W,x1=-1,y1=-1;if(prev){for(let r=0,p=0;r<W;r++)for(let k=0;k<W;k++,p++)if(u[p]!==prev[p]){const A=p*4;if(Math.abs(I[A]-prevB[A])+Math.abs(I[A+1]-prevB[A+1])+Math.abs(I[A+2]-prevB[A+2])+Math.abs(I[A+3]-prevB[A+3])>6){if(k<x0)x0=k;if(k>x1)x1=k;if(r<y0)y0=r;if(r>y1)y1=r}}}else{x0=y0=0;x1=y1=W-1}
   prev=u;var prevB=I;if(x1<0&&i==N-1&&F.length==1)x0=y0=0,x1=y1=1;if(x1<0){const h=F[F.length-1],v=(h[20]|h[21]<<8|h[22]<<16)+ms;u24(h,20,v);continue}
   x0&=~1;y0&=~1;const w=x1-x0+1,hh=y1-y0+1;let cc=c;if(w<W||hh<W){cc=document.createElement('canvas');cc.width=w;cc.height=hh;cc.getContext('2d').drawImage(c,x0,y0,w,hh,0,0,w,hh)}
   const b=await new Promise(r=>cc.toBlob(r,'image/webp',q));if(!b||b.type!='image/webp')throw Error('Browser ini belum bisa membuat WebP. Pakai MP4 saja, hasilnya sama di WhatsApp.');const a=new Uint8Array(await b.arrayBuffer()),dv=new DataView(a.buffer),K=[];let o=12;while(o+8<=a.length){const id=String.fromCharCode(...a.subarray(o,o+4)),n=dv.getUint32(o+4,true);if(id=='ALPH'||id=='VP8 '||id=='VP8L'){K.push(a.slice(o,o+8+n+(n&1)));if(id!='VP8 ')al=true}o+=8+n+(n&1)}
   const h=new Uint8Array(16);u24(h,0,x0/2);u24(h,3,y0/2);u24(h,6,w-1);u24(h,9,hh-1);u24(h,12,ms);h[15]=2;const f=chunk('ANMF',cat([h,...K]));F.push(f);sum+=f.length;prog((i+1)/N);if(i%3==0)await nap();if(sum>LIM&&i<N*.9&&pass<4){sum=sum/(i+1)*N;over=true;break}}
  if((over||sum>LIM)&&pass<4){const k=LIM/sum;if(k<.6&&fps>6)fps=Math.max(6,Math.round(fps*.75));q=Math.max(.12,q*Math.min(.85,k));continue}
  const X=new Uint8Array(10);X[0]=2|(al?16:0);u24(X,4,W-1);u24(X,7,W-1);const body=cat([chunk('VP8X',X),chunk('ANIM',new Uint8Array([0,0,0,0,0,0])),...F]),H=new Uint8Array(12);H.set([82,73,70,70]);new DataView(H.buffer).setUint32(4,body.length+4,true);H.set([87,69,66,80],8);return{blob:new Blob([H,body],{type:'image/webp'}),ext:'webp',fps,q}}}
async function png(st,tpl,t){const d=cv();await seek(Engine.media,t);await Engine.shot(st,tpl,t,d);const c=document.createElement('canvas');c.width=c.height=512;c.getContext('2d').drawImage(d,0,0,512,512);return{blob:await new Promise(r=>c.toBlob(r,'image/png')),ext:'png'}}
// ---- Suara stiker: Opus mono 48 kHz dalam wadah Ogg, sesuai syarat paket stiker WhatsApp ----
const CRC=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let r=i<<24;for(let k=0;k<8;k++)r=r&0x80000000?(r<<1)^0x04c11db7:r<<1;t[i]=r>>>0}return a=>{let c=0;for(const b of a)c=((c<<8)^t[(c>>>24)^b])>>>0;return c}})();
function halaman(paket,flag,granul,seri,no){const seg=[];for(const p of paket){let n=p.length;while(n>=255){seg.push(255);n-=255}seg.push(n)}const h=new Uint8Array(27+seg.length),v=new DataView(h.buffer);h.set([79,103,103,83,0,flag]);v.setBigUint64(6,BigInt(granul),true);v.setUint32(14,seri,true);v.setUint32(18,no,true);h[26]=seg.length;h.set(seg,27);const a=cat([h,...paket]);new DataView(a.buffer).setUint32(22,CRC(a),true);return a}
async function opus(buf,maks=9.9){const cfg={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:48000};if(!await ok('AudioEncoder',cfg))throw Error('Pembuat suara belum tersedia. Perbarui "Android System WebView" di Play Store, lalu coba lagi.');
 const N=Math.min(buf.length,Math.floor(maks*48000)),L=buf.getChannelData(0),R=buf.numberOfChannels>1?buf.getChannelData(1):L;let head=null,err;const P=[];
 const ae=new AudioEncoder({output:(c,m)=>{const d=new Uint8Array(c.byteLength);c.copyTo(d);P.push(d);const q=m?.decoderConfig?.description;if(q&&!head)head=new Uint8Array(q.buffer?q.buffer.slice(q.byteOffset,q.byteOffset+q.byteLength):q).slice()},error:e=>err=e});ae.configure(cfg);
 const teks=s=>new TextEncoder().encode(s);let skip=312;const total=Math.ceil((N+4800)/960)*960;for(let o=0;o<total;o+=4800){const n=Math.min(4800,total-o),d=new Float32Array(n);for(let i=0;i<n&&o+i<N;i++)d[i]=(L[o+i]+R[o+i])/2;const a=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:n,numberOfChannels:1,timestamp:Math.round(o/48000*1e6),data:d});ae.encode(a);a.close()}
 await ae.flush();ae.close();if(err)throw err;if(!head||head.length<19||String.fromCharCode(...head.slice(0,8))!='OpusHead'){head=new Uint8Array(19);head.set(teks('OpusHead'));head[8]=1;head[9]=1;const v=new DataView(head.buffer);v.setUint16(10,skip,true);v.setUint32(12,48000,true)}skip=head[10]|head[11]<<8;
 const v=teks('studio-stiker'),tag=new Uint8Array(16+v.length);tag.set(teks('OpusTags'));new DataView(tag.buffer).setUint32(8,v.length,true);tag.set(v,12);
 const akhir=skip+N,perlu=Math.ceil(akhir/960),K=P.slice(0,perlu),seri=(Math.random()*4e9)>>>0,out=[halaman([head],2,0,seri,0),halaman([tag],0,0,seri,1)];for(let i=0,no=2;i<K.length;i+=50){const g=K.slice(i,i+50),z=i+50>=K.length;out.push(halaman(g,z?4:0,z?akhir:(i+g.length)*960,seri,no++))}
 return{blob:new Blob(out,{type:'audio/ogg'}),ext:'opus',detik:N/48000}}
async function ikon(st,tpl,t){const d=cv();await seek(Engine.media,t);await Engine.shot(st,tpl,t,d);const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(d,0,0,96,96);return new Promise(r=>c.toBlob(r,'image/png'))}
const bisaOpus=()=>ok('AudioEncoder',{codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:48000});return{mp4,webp,png,opus,bisaOpus,ikon,seek}
})();

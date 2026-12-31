// Mesin adegan 3D: tokoh, properti, latar, partikel. Semua fungsi murni dari waktu t.
const Engine=(()=>{
const T=THREE,S=720,V=(x,y,z)=>new T.Vector3(x,y,z);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,k)=>a+(b-a)*k;
const E=(t,a,b)=>{const k=clamp((t-a)/(b-a));return k*k*(3-2*k)};            // halus
const B=(t,a,b)=>{const k=clamp((t-a)/(b-a))-1;return k<=-1?0:1+2.7*k*k*k+1.7*k*k}; // memantul
const H=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const on=(t,a,b)=>t>=a&&t<b;
const {sin,cos,PI,abs,max,min,floor}=Math;

let gl,scene,camera,key,hemi,rim,envTex;
const QS={burik:{n:'Burik',px:150,q:.16,fps:9,sh:.9,k:1.22},sedang:{n:'Sedang',px:230,q:.34,fps:14,sh:.5,k:1.08},hd:{n:'HD',px:720,q:0,fps:24,sh:0,k:1}};
const out=document.createElement('canvas');out.width=out.height=S;const ox=out.getContext('2d');
const mats={};
const M=(c,r=.5,m=0,o={})=>{const k=[c,r,m,JSON.stringify(o)].join();return mats[k]||(mats[k]=new T.MeshStandardMaterial({color:c,roughness:max(.45,r),metalness:m*.3,...o}))};
const mesh=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o};
const grp=(...a)=>{const g=new T.Group();a.forEach(o=>o&&g.add(o));return g};
const rot=(o,x=0,y=0,z=0)=>(o.rotation.set(x,y,z),o);
const scl=(o,x,y=x,z=x)=>(o.scale.set(x,y,z),o);
const sph=(r,m,x,y,z,a=28)=>mesh(new T.SphereGeometry(r,a,Math.round(a*.7)),m,x,y,z);
const cyl=(a,b,h,m,x,y,z,n=28)=>mesh(new T.CylinderGeometry(a,b,h,n),m,x,y,z);
const tor=(r,q,m,x,y,z,arc=PI*2)=>mesh(new T.TorusGeometry(r,q,10,32,arc),m,x,y,z);
function rr(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
const ext=(s,d,b=.02)=>{const g=new T.ExtrudeGeometry(s,{depth:max(.001,d-2*b),bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:14});g.translate(0,0,-(d-2*b)/2);return g};
const box=(w,h,d,m,x,y,z,r=.04)=>{const b=min(r*.6,d*.3,.03);return mesh(ext(rr(w-2*b,h-2*b,max(.002,r-b)),d,b),m,x,y,z)};
const heartS=()=>{const s=new T.Shape();s.moveTo(0,-.5);s.bezierCurveTo(-.75,.05,-.5,.55,-.22,.5);s.bezierCurveTo(-.08,.48,0,.36,0,.28);s.bezierCurveTo(0,.36,.08,.48,.22,.5);s.bezierCurveTo(.5,.55,.75,.05,0,-.5);return s};
const starS=(n=5,r=.5,q=.24)=>{const s=new T.Shape();for(let i=0;i<n*2;i++){const a=PI/2+i*PI/n,k=i%2?q:r;s[i?'lineTo':'moveTo'](cos(a)*k,sin(a)*k)}s.closePath();return s};
const tube=(pts,r,m,closed=false,n=60)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],p[2]||0)),closed,'catmullrom',.5),n,r,14,closed),m);
function ctex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const flat=(w,h,tex,o={})=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,...o}));

// ---------- wajah foto ----------
// Setiap wajah: gambar + letak mata & mulut (0..1, y dari bawah). Wajahmu sendiri memakai letak standar.
const STD={ex:.3,ey:.6,er:.075,my:.25,mw:.17};
const Kc={ex:.3,ey:.615,er:.09,my:.165,mw:.15,g:.15,ear:'kucing'};
const FACES={
 kucing:{n:'Kucing',c:'#d9d5cf',...Kc,kaki:'#f4efe8'},
 babi:{n:'Babi gemoy',c:'#f7a9ba',ex:.27,ey:.575,er:.066,my:.235,mw:.12,g:1,ear:'babi',sn:'babi',perut:'#ffcad5',kaki:'#d77f95'},
 anjing:{n:'Shiba',c:'#dd9850',ex:.3,ey:.6,er:.052,my:.235,mw:.16,g:.4,ear:'anjing',sn:'anjing',perut:'#fbf1e2',kaki:'#fbf1e2'},
 hamster:{n:'Hamster',c:'#e0a15e',ex:.265,ey:.555,er:.078,my:.35,mw:.09,g:.95,ear:'bulat',e:[.13,.42,.5,'#f3a9a4'],perut:'#fbf1e2',kaki:'#f3a9a4'},
 kelinci:{n:'Kelinci',c:'#f6f1ea',ex:.24,ey:.59,er:.064,my:.345,mw:.09,g:.5,ear:'panjang',kaki:'#ffffff'},
 rakun:{n:'Rakun',c:'#8d8890',ex:.335,ey:.61,er:.055,my:.185,mw:.12,g:.3,ear:'bulat',e:[.16,.44,.46,'#d9d4d6'],kaki:'#3a363a'},
 kapibara:{n:'Kapibara',c:'#a97a4e',ex:.22,ey:.64,er:.047,my:.2,mw:.13,g:.6,ear:'bulat',e:[.09,.4,.52],sn:'kapibara',kaki:'#5b3c26'},
 panda:{n:'Panda',c:'#f7f4ee',ex:.295,ey:.59,er:.05,my:.24,mw:.1,g:.75,ear:'bulat',e:[.17,.45,.46,'','#1c191c'],sn:'panda',lengan:'#211e21',kaki:'#211e21'},
 koala:{n:'Koala',c:'#9aa0a8',ex:.27,ey:.57,er:.042,my:.19,mw:.09,g:.6,ear:'bulat',e:[.24,.55,.34,'#e8e4e4'],sn:'koala',perut:'#dcdcdc',kaki:'#6d727a'},
 monyet:{n:'Monyet',c:'#7a4a2b',ex:.36,ey:.58,er:.062,my:.26,mw:.17,g:.25,ear:'bulat',e:[.17,.64,.05,'#efc09a'],perut:'#efc09a',kaki:'#efc09a'},
 sapi:{n:'Sapi',c:'#f7f3ec',ex:.24,ey:.6,er:.056,my:.2,mw:.14,g:.55,ear:'sapi',sn:'sapi',kaki:'#3a2f2c'},
 harimau:{n:'Harimau',c:'#ee8f2c',ex:.3,ey:.585,er:.062,my:.215,mw:.13,g:.4,ear:'bulat',e:[.15,.43,.48,'#fdf3e4'],sn:'harimau',perut:'#fdf3e4',kaki:'#fdf3e4'},
 bebek:{n:'Bebek',c:'#ffd338',ex:.27,ey:.6,er:.06,my:.36,mw:.12,g:.7,ear:'jambul',sn:'bebek',kaki:'#ff8c1a',nm:1},
 ayam:{n:'Ayam',c:'#fbf8f2',ex:.28,ey:.58,er:.055,my:.36,mw:.1,g:.6,ear:'jengger',sn:'ayam',kaki:'#ff9d2e',nm:1},
 katak:{n:'Katak',c:'#6cb93c',ex:.24,ey:.68,er:.1,my:.31,mw:.3,g:.5,ear:'katak',perut:'#e6efb4',kaki:'#4f9430'},
 emot:{n:'Emot datar',c:'#ffce2e',ex:.31,ey:.6,er:.075,my:.3,mw:.17,g:.1,kaki:'#ffffff'},
 pocong:{n:'Pocong',c:'#ece9e0',ex:.35,ey:.58,er:.05,my:.28,mw:.08,g:.3,ear:'pocong',nk:1},
 kentang:{n:'Kentang',c:'#c99a5b',ex:.33,ey:.58,er:.058,my:.29,mw:.08,g:.9,ear:'tunas',nk:1},
 alien:{n:'Alien',c:'#a9cf9b',ex:.3,ey:.54,er:.11,my:.22,mw:.07,g:0,ear:'antena'},
 f1:{n:'Wajahku',u:1},f2:{n:'Wajah ke-2',u:1}};
const POLA=['hitam','oren','tabby','putih','abu'],PC={hitam:'#1b1a1d',tabby:'#b08a63',oren:'#dd8436',putih:'#d9d5cf',abu:'#868c98'};
const WARNA=['#f79ab4','#ffffff','#ffd338','#ee8f2c','#e5423c','#8fd06a','#3fb6a8','#5b9bf0','#9a78e0','#8a5a38','#8b9099','#2a282d'];
const EKS={biasa:{n:'Biasa'},melas:{n:'Melas',bul:1.45,til:-.75,cur:-1},julid:{n:'Julid',lid:.42,til:.6,cur:-.3},juling:{n:'Juling',crs:1,bul:1.12},melotot:{n:'Melotot',bul:1.75},ngantuk:{n:'Ngantuk',lid:.52,cur:-.2},nyengir:{n:'Nyengir',cur:1.5,squ:.55},manyun:{n:'Manyun',puc:.9,til:.3},panik:{n:'Panik',bul:1.4,opn:.45,cur:-1.2,til:-.4}};
// tokoh lama (warna = muka) diterjemahkan ke bentuk baru
const norm=ch=>{if(POLA.includes(ch.m)){ch.w='@'+ch.m;ch.m='kucing'}if(!FACES[ch.m])ch.m='kucing';return ch};
const texOf=ch=>ch.m!='kucing'?ch.m:ch.w?.[0]=='@'?ch.w.slice(1):ch.w?'putih':'hitam';
const faceTex={},furTex={};
// kualitas khusus foto: '' = ikut stiker
let ver=0;const fotoQ={foto:'',f1:'',f2:''},tk={};
async function lusuh(k,c,done){const q=fotoQ[k],n={burik:60,sedang:130}[q],id=tk[k]=(tk[k]||0)+1;if(!n)return;const s=document.createElement('canvas');s.width=s.height=n;const x=s.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(c,0,0,n,n);crunch(s,QS[q]);let im=s;const b=await new Promise(r=>s.toBlob(r,'image/jpeg',q=='burik'?.18:.4));if(b)try{im=await createImageBitmap(b)}catch{}if(tk[k]!=id)return;const y=c.getContext('2d');y.imageSmoothingQuality='low';y.drawImage(im,0,0,c.width,c.height);im.close?.();done();ver++}
function setFace(k,cv){const t=faceTex[k],c=t.image,x=c.getContext('2d');const F0=FACES[k=='f1'?'babi':'anjing'],F1={ex:F0.ex,ey:F0.ey,er:F0.er,my:F0.my,mw:F0.mw};if(cv){x.drawImage(cv,0,0,384,384);Object.assign(FACES[k],STD,{foto:1,sn:'',ear:'kucing',g:.2,perut:'',kaki:''})}else{const im=faceTex[k=='f1'?'babi':'anjing']?.image;if(im)x.drawImage(im,0,0,384,384);Object.assign(FACES[k],F1,{foto:0,sn:F0.sn,ear:F0.ear,g:F0.g,perut:F0.perut,kaki:F0.kaki})}t.needsUpdate=true;const p=x.getImageData(150,250,84,30).data;let r=0,g=0,b=0,n=p.length/4;for(let i=0;i<p.length;i+=4){r+=p[i];g+=p[i+1];b+=p[i+2]}FACES[k].c='#'+[r,g,b].map(v=>Math.round(v/n).toString(16).padStart(2,'0')).join('');FACES[k].v=(FACES[k].v||0)+1;if(cv)lusuh(k,c,()=>t.needsUpdate=true)}
const loadTex=(u,rep)=>new Promise((r,j)=>new T.TextureLoader().load(u,t=>{t.colorSpace=T.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,2)}r(t)},0,j));
// muka dimuat hanya saat dipakai
const muat={},ambilMuka=k=>muat[k]=muat[k]||Promise.all([loadTex('f/'+k+'.webp'),loadTex('f/bulu_'+k+'.webp',1)]).then(([a,b])=>{faceTex[k]=a;furTex[k]=b}).catch(e=>{delete muat[k];throw e});
const butuh=st=>(st.chars||[]).map(c=>texOf(norm(c))).filter(k=>!FACES[k]?.u&&!faceTex[k]);
async function load(st){for(const k of['f1','f2'])faceTex[k]=ctex(384,384,()=>{});await Promise.all(['hitam','rakun','babi','anjing'].map(ambilMuka));if(st)await Promise.all(butuh(st).map(ambilMuka)).catch(()=>{});for(const k of['f1','f2'])setFace(k);setPhoto(null)}
const FV=`varying vec2 vU;varying float vW;uniform vec4 bx;void main(){vU=(position.xy-bx.xy)/bx.zw*.5+.5;vec4 w=modelMatrix*vec4(position,1.);vW=w.y;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FF=`varying vec2 vU;varying float vW;uniform sampler2D map;uniform vec4 ey;uniform vec4 mo;uniform float bul,squ,opn,cur,til,puc,tee,wav,bl,crs,tn;uniform vec3 bs,tg;uniform vec2 lid,lk;uniform vec3 rim;
vec3 T(vec2 q){q=clamp(q,.004,.996);vec3 c=texture2D(map,q).rgb;if(tn<.5)return c;
 vec2 e=vec2(q.x<.5?ey.x:1.-ey.x,ey.y);float en=smoothstep(1.,1.25,length((q-e)/ey.z));vec3 a=c/(c.r+c.g+c.b+.001),b=bs/(bs.r+bs.g+bs.b);float m=1.-smoothstep(.06,.17,length(a-b));return mix(c,min(vec3(1.),c/bs*tg),m*en);}
void main(){if(vW<-.02)discard;vec2 c=(vU-.5)*2.;float r=length(c);float al=bl>.5?1.-smoothstep(.7,.97,r):1.-step(1.,r);if(al<.01)discard;
 vec2 q=vU;float mx=(q.x-.5)/mo.z;float gm=exp(-mx*mx*.55)*exp(-pow((q.y-mo.y)/.13,2.));
 q.y-=cur*.045*(mx*mx-.35)*gm;q.y+=wav*sin(mx*7.)*.018*gm;q.x=.5+(q.x-.5)*(1.+puc*1.3*gm);q.y=mo.y+(q.y-mo.y)*(1.-puc*.25*gm);
 float s2=sqrt(max(0.,1.-mx*mx*(opn>.0?.8:1.)));float o=opn*.17*s2;bool inside=false;float iy=0.;
 if(opn>.01&&abs(mx)<1.1){float top=mo.y+.012*s2,bot=mo.y-o;if(vU.y<top&&vU.y>bot){inside=true;iy=(vU.y-bot)/max(.001,top-bot);}else if(vU.y<=bot)q.y+=o*(1.-smoothstep(0.,.25,bot-vU.y)*.75);}
 for(int i=0;i<2;i++){float S=i==0?-1.:1.;vec2 e=vec2(.5+S*(.5-ey.x),ey.y);vec2 d=(vU-e)/(ey.z*2.1);float w=exp(-dot(d,d)*1.5);float a=til*S*.55*w;vec2 k=q-e;k=vec2(k.x*cos(a)-k.y*sin(a),k.x*sin(a)+k.y*cos(a));q=mix(q,e+k/vec2(bul,bul*squ),w);q-=lk*ey.z*.42*w;q.x+=S*crs*ey.z*.6*w;}
 vec3 col=T(q);
 for(int i=0;i<2;i++){float S=i==0?-1.:1.,L=i==0?lid.x:lid.y;if(L<.02)continue;vec2 e=vec2(.5+S*(.5-ey.x),ey.y);vec2 d=(vU-e)/(ey.z*vec2(1.35,1.05)*bul);float k=length(d);if(k<1.){float edge=1.-2.*L;if(d.y>edge-.12){vec3 sk=T(vec2(e.x+(vU.x-e.x)*.8,e.y+ey.z*1.75+(vU.y-e.y)*.35));col=d.y<edge+.1?sk*.28:sk*.93;}}}
 if(inside){col=mix(vec3(.16,.01,.02),vec3(.75,.16,.2),smoothstep(.55,.2,iy)*step(iy,.55));if(tee>.5&&(iy>.7||iy<.2))col=vec3(.86,.84,.76);}
 if(bl<.5)col*=1.-.45*smoothstep(.88,1.,r);
 gl_FragColor=vec4(col,al);
 #include <colorspace_fragment>
}`;
// ---------- tokoh ----------
const SPEC={
 polos:{n:'Badan kucing',cols:[]},
 kelinci:{n:'Kelinci',cols:['#f7a8c4','#ffffff','#b9a4e6','#ffe08a']},
 beruang:{n:'Beruang',cols:['#9a5f36','#e8c08d','#f4b6c6','#6b4a3a']},
 bebek:{n:'Bebek',cols:['#ffd21f','#ffffff','#ff9ec0','#8fd3f0']},
 katak:{n:'Katak',cols:['#58b53c','#9bd54a','#3fae9c','#ef8fa8']},
 dino:{n:'Dino',cols:['#3da66b','#7c86dc','#ef7b62','#a673d6']},
 babi:{n:'Babi',cols:['#f49ab0','#f7bccb','#c98a7a']},
 pisang:{n:'Pisang',cols:['#ffd92e','#b6d63a','#ff9f6b']},
 jas:{n:'Pakai jas',cols:['#1e2028','#2b3f73','#5a5f6b','#7a1f2e']},
 gaun:{n:'Pakai gaun',cols:['#ffffff','#f7b4c8','#c9304c','#bcd4f5']},
 kaos:{n:'Pakai kaos',cols:['#ffffff','#e43c3c','#2f7be0','#222222','#ffd21f']}};
const PEOPLE=['jas','gaun','kaos'];
const HR=[.63,.62,.52];
const phong=(o={})=>new T.MeshPhongMaterial({shininess:28,specular:'#333333',...o});
class Rig{
 constructor(sp){const r=this;r.sp=sp;r.org=PEOPLE.includes(sp);r.plain=sp=='polos';
  r.mb=phong();r.ml=phong();r.mk=phong();r.mp=phong();r.md=phong();r.ms=phong({color:'#e8b48c'});r.mw=phong({color:'#fff8ee'});
  r.root=new T.Group();r.g=new T.Group();r.root.add(r.g);
  const E3=(R,x,y,z,m,a=20)=>{const g=new T.SphereGeometry(R,a,14);g.scale(x,y,z);g.computeVertexNormals();return mesh(g,m)};
  const body=r.body=new T.Group();body.position.y=.58;r.g.add(body);
  if(sp=='gaun'){const k=mesh(new T.CylinderGeometry(.17,.6,.78,18),r.mb,0,-.14,0);body.add(k,E3(.25,1,.9,.8,r.mb));body.children[1].position.y=.24}
  else if(r.org){body.add(E3(.33,1,1.12,.72,r.mb));if(sp=='jas'){const w=mesh(new T.ConeGeometry(.13,.36,3),r.mw,0,.12,.2);w.rotation.set(PI-.18,0,0);w.scale.z=.35;const t=box(.055,.3,.03,phong({color:'#c21f35'}),0,.08,.255,.01);t.rotation.x=-.1;body.add(w,t)}}
  else{body.add(E3(.36,.95,1.12,.85,r.mb));const b=r.bel=E3(.27,.95,1.08,.8,r.plain?r.mp:r.mw);b.position.set(0,-.03,.13);body.add(b)}
  const hd=r.head=new T.Group();hd.position.y=1.3;r.g.add(hd);
  const head=E3(1,...HR,r.org?r.md:r.mb,26);hd.add(head);
  const limb=(x,y,L,q,m,h)=>{const p=new T.Group();p.position.set(x,y,0);const g=new T.CapsuleGeometry(q,L,5,10);g.translate(0,-L/2-q*.3,0);p.add(mesh(g,m));if(h)p.add(mesh(new T.SphereGeometry(q*1.12,10,8),h,0,-L-q*.55,0));return p};
  const arm=r.org?r.ms:r.plain?r.mk:null,leg=sp=='gaun'?r.ms:sp=='kaos'?phong({color:'#34507e'}):r.plain?r.ml:r.mb;
  r.aL=limb(-.31,.84,.33,.085,sp=='gaun'?r.ms:r.plain?r.ml:r.mb,arm);r.aR=limb(.31,.84,.33,.085,sp=='gaun'?r.ms:r.plain?r.ml:r.mb,arm);r.lL=limb(-.15,.28,.12,.105,leg,r.org?phong({color:'#17171a'}):r.plain?r.mk:null);r.lR=limb(.15,.28,.12,.105,leg,r.org?phong({color:'#17171a'}):r.plain?r.mk:null);r.g.add(r.aL,r.aR,r.lL,r.lR);
  r.ears=[];const ear=(o,x,y,z,rz)=>{const p=grp(o);p.position.set(x,y,z);p.rotation.z=rz;p.userData.rz=rz;hd.add(p);r.ears.push(p)},pink=phong({color:'#f0899f'});
  for(const s of[-1,1]){
   if(sp=='kelinci'){const g=new T.CapsuleGeometry(.11,.5,5,12);g.scale(1,1,.5);g.translate(0,.36,0);const i=new T.CapsuleGeometry(.06,.42,5,10);i.scale(1,1,.4);i.translate(0,.36,.04);ear(grp(mesh(g,r.mb),mesh(i,pink)),s*.22,.5,0,-s*.14)}
   if(sp=='beruang')ear(grp(E3(.18,1,1,.6,r.mb,14),scl(mesh(new T.SphereGeometry(.11,12,10),r.mw,0,0,.07),1,1,.6)),s*.46,.46,0,-s*.3);
   if(sp=='babi'){const e=mesh(new T.ConeGeometry(.16,.3,10),r.mb,0,.1,0);e.scale.z=.5;ear(e,s*.42,.46,.05,-s*.6)}
   if(sp=='katak'){const w=mesh(new T.SphereGeometry(.13,14,10),r.mw,0,.03,.09);ear(grp(mesh(new T.SphereGeometry(.17,14,10),r.mb),w,mesh(new T.SphereGeometry(.065,10,8),phong({color:'#111'}),0,.03,.18)),s*.33,.56,.08,0)}}
  if(sp=='bebek'){const o=phong({color:'#ff8c1a'});hd.add(scl(mesh(new T.SphereGeometry(.2,16,10),o,0,.5,.42),1.35,.32,1.1));for(const s of[-1,1])hd.add(mesh(new T.SphereGeometry(.05,10,8),phong({color:'#111'}),s*.2,.62,.27))}
  if(sp=='dino'){const y=phong({color:'#ffd21f'});for(let i=0;i<6;i++){const a=i*.42-.1,c=mesh(new T.ConeGeometry(.1,.2,4),y);c.position.set(0,.63*cos(a),-.54*sin(a));c.rotation.x=-a;hd.add(c)}for(let i=-3;i<4;i++){const c=mesh(new T.ConeGeometry(.045,.1,4),r.mw,i*.1,.5-.02*i*i,.36+.0*i);c.rotation.x=PI;hd.add(c)}for(const s of[-1,1])hd.add(mesh(new T.SphereGeometry(.06,10,8),phong({color:'#111'}),s*.3,.56,.2))}
  if(sp=='pisang'){const t=mesh(new T.CylinderGeometry(.05,.17,.36,10),r.mb,.03,.72,0);t.rotation.z=-.2;hd.add(t,mesh(new T.CylinderGeometry(.055,.055,.08,10),phong({color:'#5b3a1a'}),.075,.92,0))}
  if(sp=='gaun'){const v=mesh(new T.SphereGeometry(.72,18,12,PI,PI,0,PI*.62),phong({color:'#fff',transparent:true,opacity:.75,side:2}),0,.02,-.02);v.scale.set(1,1.15,.95);hd.add(v)}
  r.cy=r.org?0:-.05;r.rx=r.org?.6:r.plain?.6:.47;r.ry=r.org?.6:r.plain?.57:.5;
  const pg=new T.SphereGeometry(1.012,40,30,.25,PI-.5,.2,PI-.4);pg.scale(...HR);pg.scale(1,1,1.02);
  const U=r.fu={map:{value:null},ey:{value:new T.Vector4()},mo:{value:new T.Vector4()},bx:{value:new T.Vector4(0,r.cy,r.rx,r.ry)},rim:{value:new T.Vector3()},bl:{value:r.plain?1:0},lid:{value:new T.Vector2()},lk:{value:new T.Vector2()}};for(const k of['bul','squ','opn','cur','til','puc','tee','wav','crs','tn'])U[k]={value:0};U.bs={value:new T.Color()};U.tg={value:new T.Color()};
  const fm=new T.Mesh(pg,new T.ShaderMaterial({uniforms:U,vertexShader:FV,fragmentShader:FF,transparent:true}));fm.renderOrder=2;hd.add(fm);
  r.eyes=[-1,1].map(s=>{const e=new T.Group();const h=mesh(ext(heartS(),.12,.03),new T.MeshBasicMaterial({color:'#f0183f'}));scl(h,.34,.34,.4);const st=mesh(ext(starS(),.12,.03),new T.MeshBasicMaterial({color:'#ffc400'}));scl(st,.36,.36,.4);const bk=new T.MeshBasicMaterial({color:'#0a0a0a'}),x=grp(rot(box(.27,.05,.03,bk,0,0,0,.005),0,0,.75),rot(box(.27,.05,.03,bk,0,0,0,.005),0,0,-.75));e.add(h,st,x);hd.add(e);return{e,h,st,x,s}});
  r.earF=new T.Group();r.snF=new T.Group();hd.add(r.earF,r.snF);r.tail=new T.Group();r.tail.position.set(0,.4,-.28);r.g.add(r.tail);
  if(r.plain);
  else if(sp=='dino'){const g=new T.ConeGeometry(.2,.7,12);g.rotateX(-PI/2-.25);g.translate(0,-.05,-.3);r.tail.add(mesh(g,r.mb))}else if(!r.org&&sp!='katak'&&sp!='pisang')r.tail.add(mesh(new T.SphereGeometry(.12,12,10),r.mw));
  r.acc={};r.accG=new T.Group();hd.add(r.accG);r.p={}}
 look(ch){const r=this;norm(ch);const F=FACES[ch.m],q={...STD,...F},tx=texOf(ch);r.F=q;r.E=EKS[ch.e]||EKS.biasa;r.gm=ch.g??F.g??.15;
  const w=ch.w&&ch.w[0]=='#'?ch.w:'',bs=ch.m=='kucing'?PC[w?'putih':tx]:F.c,U=r.fu,hole=!!F.foto;
  U.map.value=faceTex[tx]||faceTex.hitam;U.ey.value.set(q.ex,q.ey,q.er,0);U.mo.value.set(.5,q.my,q.mw,0);U.tn.value=w&&!hole?1:0;U.bs.value.set(bs);if(w)U.tg.value.set(w);
  const col=w||bs,dk=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString(),lt=(c,k)=>'#'+new T.Color(c).lerp(new T.Color('#fff'),k).getHexString();r.nm=F.nm;
  if(r.plain){const fx=furTex[ch.m=='f1'?(hole?'hitam':'babi'):ch.m=='f2'?(hole?'hitam':'anjing'):tx];r.rx=hole?.47:.6;r.ry=hole?.5:.57;U.bx.value.set(0,r.cy,r.rx,r.ry);U.bl.value=hole?0:1;
   const base=new T.Color('#fff');if(w){const a=new T.Color(w),b=new T.Color(hole?'#ffffff':bs);base.setRGB(min(1.5,a.r/max(.05,b.r)),min(1.5,a.g/max(.05,b.g)),min(1.5,a.b/max(.05,b.b)));}
   r.mb.map=w&&hole?null:fx;r.mb.color.copy(base);
   if(F.lengan){r.ml.map=null;r.ml.color.set(w?dk(w,.35):F.lengan)}else{r.ml.map=r.mb.map;r.ml.color.copy(base)}
   if(F.kaki&&!(ch.m=='kucing'&&['hitam','putih'].includes(tx)&&!w)){r.mk.map=null;r.mk.color.set(w&&!['anjing','kucing','kelinci','harimau','monyet','bebek','ayam','emot'].includes(ch.m)?dk(w,.6):F.kaki)}else{r.mk.map=r.mb.map;r.mk.color.copy(base)}
   r.bel.visible=!!F.perut;if(F.perut)r.mp.color.set(w&&['babi','katak','koala'].includes(ch.m)?lt(w,.5):F.perut);r.mb.emissive.set(col).multiplyScalar(.15);r.ml.emissive.copy(F.lengan?r.ml.color:r.mb.emissive).multiplyScalar(F.lengan?.1:1);r.mk.emissive.copy(r.mk.map?r.mb.emissive:r.mk.color).multiplyScalar(r.mk.map?1:.14);r.mp.emissive.copy(r.mp.color).multiplyScalar(.14);[r.mb,r.ml,r.mk].forEach(m=>m.needsUpdate=true)}
  else{r.mb.color.set(ch.col||SPEC[r.sp].cols[0]);r.ms.color.set(hole?F.c:col)}
  r.fitur(q,ch,col,dk,lt);
  r.md.color.set(hole?'#2b201c':col);r.mb.needsUpdate=true;
  r.eyes.forEach(k=>{const u=.5+k.s*(.5-q.ex),x=(u-.5)*2*r.rx,y=r.cy+(q.ey-.5)*2*r.ry;k.e.position.set(x,y,HR[2]*Math.sqrt(max(0,1-(x/HR[0])**2-(y/HR[1])**2))+.05);k.e.rotation.y=k.s*.35});r.eyY=r.eyes[0].e.position.y;
  r.accG.clear();if(ACC[ch.acc]?.f)r.accG.add(ACC[ch.acc].f(r))}
 // telinga & moncong mengikuti muka yang dipilih
 fitur(F,ch,col,dk,lt){const r=this,e=r.earF,sn=r.snF,A=(...o)=>{o.forEach(x=>e.add(x))};e.clear();sn.clear();r.jaw=null;const mb=r.plain?r.mb:phong({color:col}),ph=(c,s=28)=>phong({color:c,shininess:s,emissive:new T.Color(c).multiplyScalar(.14)}),S2=(R,m,x,y,z,sx=1,sy=1,sz=1,n=18)=>scl(mesh(new T.SphereGeometry(R,n,Math.round(n*.7)),m,x,y,z),sx,sy,sz);
  if(r.plain||r.org){r.ears=r.plain?[]:r.ears;const ear=(o,x,y,z,rz)=>{const p=grp(o);p.position.set(x,y,z);p.rotation.z=rz;p.userData.rz=rz;e.add(p);r.ears.push(p);return p};if(r.org)r.ears=[];
   for(const s of[-1,1]){const t=F.ear;
    if(t=='kucing'||t=='anjing'||t=='babi'){const sh=new T.Shape(),h=t=='kucing'?.4:t=='anjing'?.34:.36;sh.moveTo(-.2,0);sh.quadraticCurveTo(-.12,h*.75,.01,h);sh.quadraticCurveTo(.05,h*1.02,.08,h*.85);sh.quadraticCurveTo(.17,h*.5,.21,0);sh.lineTo(-.2,0);const g=grp(mesh(ext(sh,.1,.03),mb)),i=mesh(ext(sh,.03,.005),ph(t=='anjing'?'#fbeedd':t=='babi'?dk(col,.82):texOf(ch)=='hitam'&&ch.m=='kucing'?'#4a3033':'#e59aa2'),0,.02,.05);scl(i,.6,.68,1);g.add(i);scl(g,s,1,1);const p=ear(g,s*(t=='babi'?.4:.36),t=='babi'?.44:.42,t=='babi'?.12:.02,-s*(t=='babi'?.5:.26));if(t=='babi'){g.rotation.x=.85;g.position.z=.02}}
    if(t=='bulat'){const[R,x,y,c,o]=F.e,g=grp(S2(R,o?ph(o):mb,0,0,0,1,1,.55));if(c)g.add(S2(R*.64,ph(c),0,-R*.05,R*.34,1,1,.5));ear(g,s*x,y,0,-s*.25)}
    if(t=='panjang'){const g=new T.CapsuleGeometry(.11,.5,6,14);g.scale(1,1,.5);g.translate(0,.34,0);const i=new T.CapsuleGeometry(.06,.42,5,10);i.scale(1,1,.4);i.translate(0,.34,.04);ear(grp(mesh(g,mb),mesh(i,ph('#f6a3b2'))),s*.2,.48,0,-s*(s>0?.12:.2))}
    if(t=='sapi'){ear(grp(S2(.17,mb,0,0,0,1.25,.62,.45),S2(.1,ph('#f0a3a8'),0,-.01,.06,1.25,.6,.4)),s*.7,.26,0,-s*.25);const h=mesh(new T.ConeGeometry(.07,.24,12),ph('#e9dcc0'),s*.24,.62,0);h.rotation.z=-s*.3;A(h)}
    if(t=='katak')ear(grp(S2(.19,mb,0,0,0)),s*.31,.42,.12,0);
    if(t=='antena'){const q=cyl(.012,.012,.34,ph('#6f9a62'),s*.2,.7,0,8);q.rotation.z=-s*.3;A(q,S2(.055,ph('#e8f06a',80),s*.255,.87,0))}}
   if(F.ear=='jambul')for(let i=-1;i<2;i++){const c=mesh(new T.ConeGeometry(.04,.22,8),mb,i*.05,.68,0);c.rotation.z=-i*.45;A(c)}
   if(F.ear=='jengger')[[-.13,.6,.09],[0,.67,.115],[.13,.61,.09]].forEach(([z,y,R])=>A(S2(R,ph('#e02b2b'),0,y,-z,.55,1,1)));
   if(F.ear=='tunas'){A(cyl(.015,.02,.16,ph('#5f8f3a'),.05,.68,0,8));for(const s of[-1,1]){const l=S2(.09,ph('#7cc04a'),.05+s*.08,.78,0,1.1,.3,.6);l.rotation.z=s*.5;A(l)}}
   if(F.ear=='pocong'){const c=mesh(new T.ConeGeometry(.17,.34,14),mb,0,.86,0);c.rotation.x=PI;A(c,rot(tor(.075,.03,ph('#cfc9b8'),0,.7,0),PI/2),S2(.12,mb,0,.62,0,1.2,.7,1))}}
  // posisi di permukaan muka
  const P=(u,v,dz=0)=>{const x=(u-.5)*2*r.rx,y=r.cy+(v-.5)*2*r.ry;return[x,y,HR[2]*Math.sqrt(max(.02,1-(x/HR[0])**2-(y/HR[1])**2))+dz]},k=r.rx/.6,B2=(R,m,u,v,dz,sx,sy,sz)=>{const p=P(u,v,dz*k),o=S2(R*k,m,...p,sx,sy,sz);sn.add(o);return o};
  if(F.sn=='babi'){const c=ph(dk(col,.93),50),p=P(.5,.4,.05*k),el=new T.Shape();el.absellipse(0,0,.135*k,.1*k,0,PI*2);const m=mesh(ext(el,.17*k,.035*k),c,...p);m.rotation.x=.04;sn.add(m);for(const s of[-1,1]){const h=S2(.03*k,ph(dk(col,.38),5),p[0]+s*.052*k,p[1]+.004,p[2]+.083*k,.8,1.25,.35);sn.add(h)}}
  if(F.sn=='anjing'){B2(.17,ph('#fbf1e2'),.5,.35,.0,1.05,.72,.8);B2(.058,ph('#17120f',90),.5,.425,.115,1.25,.85,.8);}
  if(F.sn=='kapibara'){const m=B2(.25,ph(dk(col,.92)),.5,.33,-.02,1.02,.8,.95);for(const s of[-1,1])B2(.026,ph('#2a1810'),.5+s*.065,.4,.195,1,.75,.5)}
  if(F.sn=='panda'){B2(.14,ph('#ffffff'),.5,.335,.0,1.1,.75,.7);B2(.052,ph('#17120f',90),.5,.385,.085,1.3,.8,.7)}
  if(F.sn=='koala')B2(.13,ph('#2b272b',70),.5,.42,.02,.72,1.05,.7);
  if(F.sn=='sapi'){const c=ph(ch.w?dk(col,.85):'#f2aeb0',40);B2(.21,c,.5,.33,-.0,1.25,.78,.7);for(const s of[-1,1])B2(.032,ph('#6d3a40',5),.5+s*.09,.365,.135,1,1.2,.5)}
  if(F.sn=='harimau')B2(.05,ph('#e0788a',60),.5,.385,.02,1.35,.85,.7);
  if(F.sn=='bebek'){const o=ph('#ff8c1a',60);B2(.17,o,.5,.42,.05,1.2,.36,1);const j=B2(.15,ph('#e87410',40),.5,.385,.035,1.05,.3,.85);r.jaw=[j,j.position.y]}
  if(F.sn=='ayam'){const o=ph('#ffa62e',60),q=(rx,v,L,c)=>{const p=P(.5,v,.07*k),m=mesh(new T.ConeGeometry(.085*k,L*k,12),c,...p);m.rotation.x=PI/2+rx;m.scale.x=1.15;sn.add(m);return m};q(.12,.43,.26,o);const j=q(-.06,.395,.2,ph('#e88a1a',40));r.jaw=[j,j.position.y];for(const s of[-1,1])B2(.055,ph('#e02b2b'),.5+s*.045,.29,.05,.8,1.35,.6)}
  // ekor
  r.tail.visible=!(r.plain&&F.nk);if(r.plain){r.tail.clear();const t=F.ear,tb=(p,R)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>V(...a))),26,R,8),mb);
   if(t=='kucing')r.tail.add(tb([[0,0,0],[.1,0,-.2],[.34,.14,-.28],[.46,.42,-.22],[.38,.66,-.2]],.05));
   else if(t=='babi'){const p=[];for(let i=0;i<=16;i++)p.push([cos(i*.8)*.055,.06+sin(i*.8)*.055,-.08-i*.013]);r.tail.add(tb(p,.022))}
   else if(t=='anjing'){const p=[];for(let i=0;i<=12;i++)p.push([.02,.12+sin(i*.42-1.2)*.15,-.12-cos(i*.42-1.2)*.13]);r.tail.add(tb(p,.065))}
   else if(['harimau','monyet','rakun','sapi'].includes(ch.m))r.tail.add(tb([[0,0,0],[-.08,-.02,-.22],[-.34,.1,-.3],[-.5,.36,-.24],[-.42,.6,-.2]],ch.m=='rakun'?.085:.042));
   else if(!['katak','emot','alien','pocong','kentang'].includes(ch.m))r.tail.add(S2(ch.m=='kelinci'?.13:.09,mb,0,.02,-.04))}}
 reset(){this.p={hw:1,x:0,y:0,z:0,ry:0,rx:0,rz:0,sq:1,s:1,hx:0,hy:0,hz:0,aL:[.05,.22],aR:[.05,.22],lL:0,lR:0,eye:'buka',lx:0,ly:0,lid:0,mouth:'w',brow:0,blush:1,walk:null,tail:0,ear:0,blink:1}}
 apply(t){const r=this,p=r.p,U=r.fu;let y=p.y,rz=p.rz;let aL=p.aL,aR=p.aR,lL=p.lL,lR=p.lR;
  if(p.walk!=null){const w=p.walk;lL+=sin(w)*.8;lR-=sin(w)*.8;y+=abs(cos(w))*.05;rz+=sin(w)*.09;if(!p.keep){aL=[aL[0]-sin(w)*.5,aL[1]];aR=[aR[0]+sin(w)*.5,aR[1]]}}
  r.root.position.set(p.x,y,p.z);r.root.rotation.set(p.rx,p.ry,rz);r.root.scale.setScalar(p.s);const q=p.sq,G=r.gm,jg=p.walk!=null?sin(p.walk*2)*.035*G:sin(t*7)*.012*G;r.g.scale.set(1/Math.sqrt(q),q,1/Math.sqrt(q));const bg=r.org?.45:1;r.body.scale.set(1+.55*G*bg+jg,1+.04*G-jg,1+.46*G*bg+jg);r.head.scale.set((1+.13*G)*p.hw,1-.02*G-(p.hw-1)*.35,1+.05*G);
  r.head.rotation.set(p.hx,p.hy,p.hz);r.aL.rotation.set(-aL[0],0,-aL[1]);r.aR.rotation.set(-aR[0],0,aR[1]);[[r.aL,aL,-1],[r.aR,aR,1]].forEach(([m,a,q])=>{const k=max(E(a[1],1,2),E(a[0],1.7,2.2));m.position.set(q*(.29+.22*k+.1*G),.84+.07*k-.03*G,.08*k);const th=1+.38*G;m.scale.set(th,1+.6*k,th)});r.lL.position.x=-.15-.06*G;r.lR.position.x=.15+.06*G;for(const l of[r.lL,r.lR])l.scale.set(1+.35*G,1,1+.35*G);r.lL.rotation.x=-lL;r.lR.rotation.x=-lR;
  r.tail.rotation.set(0,sin(t*2.6)*.25+p.tail,0);r.ears.forEach((e,i)=>{e.rotation.z=e.userData.rz+(i?-1:1)*p.ear});
  const e=p.eye,m=p.mouth,bt=(t+.7)%3.1,bl=p.blink&&bt<.16&&e=='buka'?1:0,v=(k,x)=>U[k].value=x;
  const X=r.E,cu={senyum:1.3,buka:.6,lebar:1,sedih:-1.6,mewek:-1.6,gigi:.4}[m]||(e=='senang'?.9:0),op={buka:.55,lebar:1,o:.85,o2:.4,mewek:.6,gigi:.42}[m]||0,pu={cium:1,gembung:.6,o:.35,o2:.6}[m]||0;
  v('bul',(e=='kaget'?1.75:e=='kecil'?.7:1)*(e=='kaget'?min(1.15,X.bul||1):X.bul||1));v('squ',e=='senang'?.42:X.squ||1);v('til',(p.brow||0)*.8+(X.til||0));let l=max(bl,p.lid*.45,X.lid||0,e=='merem'?1:0);if(e=='kaget')l=0;U.lid.value.set(l,e=='kedip'?1:l);U.lk.value.set(p.lx,p.ly);v('crs',X.crs||0);
  const oo=max(op,X.opn||0);v('opn',r.nm?0:oo);if(r.jaw){r.jaw[0].position.y=r.jaw[1]-.075*oo;r.jaw[0].rotation.z=0}v('cur',cu||X.cur||0);v('puc',pu||X.puc||0);v('tee',m=='gigi'||m=='lebar'?1:0);v('wav',m=='ombak'?1:0);
  r.eyes.forEach(k=>{k.h.visible=e=='cinta';k.st.visible=e=='bintang';k.x.visible=e=='silang';const s=1+.13*sin(t*11);k.e.scale.setScalar(s)})}
}
const ACC={
 polos:{n:'Polos'},
 pita:{n:'Pita',f:()=>{const m=M('#ff4f7f',.55);const g=grp(sph(.06,m));for(const s of[-1,1]){const w=mesh(new T.ConeGeometry(.12,.2,20),m,s*.12,0,0);w.rotation.z=s*PI/2;w.scale.z=.55;g.add(w)}g.position.set(.3,.56,.2);g.rotation.set(-.3,.2,-.35);return g}},
 pesta:{n:'Topi pesta',f:()=>{const tx=ctex(256,128,(c,w,h)=>{c.fillStyle='#ff4f7f';c.fillRect(0,0,w,h);const q=['#ffd23f','#ffffff','#3fc1ff'];for(let i=0;i<8;i++){c.fillStyle=q[i%3];c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32+14,0);c.lineTo(i*32+46,h);c.lineTo(i*32+32,h);c.fill()}});const k=mesh(new T.ConeGeometry(.22,.46,32),new T.MeshStandardMaterial({map:tx,roughness:.5}),0,.22,0);const g=grp(k,sph(.07,M('#ffd23f',.8),0,.46,0));g.position.set(.06,.5,.05);g.rotation.z=-.12;return g}},
 mahkota:{n:'Mahkota',f:()=>{const m=M('#ffc53a',.22,.85);const g=grp(mesh(new T.CylinderGeometry(.24,.22,.12,32,1,true),new T.MeshStandardMaterial({color:'#ffc53a',roughness:.22,metalness:.85,side:2})));for(let i=0;i<7;i++){const a=i/7*PI*2;const c=mesh(new T.ConeGeometry(.055,.16,12),m,sin(a)*.235,.12,cos(a)*.235);g.add(c,sph(.028,M(i%2?'#ff3d6e':'#3fb6ff',.1),sin(a)*.235,.21,cos(a)*.235,12))}g.position.set(0,.58,.02);return g}},
 hitam:{n:'Kacamata hitam',f:r=>{const px=M('#050505',.4),w=M('#ffffff',.4),gg=grp(box(1.06,.055,.06,px,0,.1,0,.002));for(const s of[-1,1]){gg.add(box(.38,.055,.06,px,s*.24,.05,0,.002),box(.32,.055,.06,px,s*.24,0,0,.002),box(.2,.055,.06,px,s*.24,-.05,0,.002),box(.055,.055,.065,w,s*.24-.1,.05,0,.002),box(.055,.055,.065,w,s*.24-.045,0,0,.002))}gg.position.set(0,r.eyY,.62);return gg;const m=M('#0b0b10',.06,.3),g=grp();for(const s of[-1,1]){const l=box(.3,.2,.05,m,s*.2,0,0,.08);l.rotation.y=s*.28;g.add(l)}g.add(box(.12,.035,.04,m,0,.05,.03,.01));g.position.set(0,r.sp=='katak'?.42:.04,r.sp=='katak'?.6:.68);return g}},
 bulat:{n:'Kacamata bulat',f:r=>{const m=M('#d19a3a',.2,.9),g=grp();for(const s of[-1,1]){const l=tor(.15,.014,m,s*.22,0,0);l.rotation.y=s*.3;g.add(l)}g.add(cyl(.01,.01,.12,m,0,.03,.03).rotateZ(PI/2));g.position.set(0,r.eyY,.6);return g}},
 headphone:{n:'Headphone',f:()=>{const m=M('#ff5d8a',.35),g=grp(tor(.66,.04,m,0,0,0,PI));for(const s of[-1,1]){const c=cyl(.17,.17,.13,m,s*.68,-.02,0);c.rotation.z=PI/2;const d=cyl(.12,.12,.15,M('#fff',.4),s*.68,-.02,0);d.rotation.z=PI/2;g.add(c,d)}return g}},
 syal:{n:'Syal',f:()=>{const m=M('#e23b4e',.95),w=M('#fff3e4',.95);const a=tor(.33,.1,m,0,-.56,.02);a.rotation.x=PI/2;a.scale.z=.9;const b=box(.17,.36,.08,m,.2,-.74,.33,.03),c=box(.17,.05,.085,w,.2,-.84,.33,.01);return grp(a,b,c)}},
 peci:{n:'Peci',f:()=>{const g=grp(mesh(new T.CylinderGeometry(.4,.43,.3,24),M('#141316',.8)));g.scale.z=.85;g.position.set(0,.6,-.02);g.rotation.x=-.08;return g}},
 helmproyek:{n:'Helm proyek',f:()=>{const m=M('#ffd21f',.35),h=mesh(new T.SphereGeometry(.56,22,10,0,PI*2,0,PI/2),m);h.scale.set(1,.72,.9);const b=mesh(new T.CylinderGeometry(.66,.66,.04,24),m,0,0,.05);b.scale.z=.95;const g=grp(h,b,box(.1,.05,.95,m,0,.4,0,.01));g.position.set(0,.38,0);g.rotation.x=-.14;return g}},
 santa:{n:'Topi Santa',f:()=>{const m=M('#dd2136',.9),w=M('#ffffff',.95);const t=mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(0,0,0),V(.02,.25,0),V(.2,.4,0),V(.42,.28,.03)]),20,.1,14),m);const c=mesh(new T.ConeGeometry(.34,.5,28),m,0,.2,0);const r=tor(.34,.075,w,0,0,0);r.rotation.x=PI/2;const g=grp(c,t,r,sph(.09,w,.45,.24,.03));g.position.set(.02,.5,.02);g.rotation.z=-.1;return g}},
 bunga:{n:'Bunga telinga',f:()=>{const g=grp(sph(.05,M('#ffd23f',.6)));for(let i=0;i<6;i++){const a=i/6*PI*2;const p=sph(.065,M('#fff',.7),cos(a)*.085,sin(a)*.085,0,14);p.scale.z=.45;g.add(p)}g.position.set(.42,.36,.38);g.rotation.set(-.3,.7,0);return g}},
 helm:{n:'Topi kuncup',f:()=>{const m=M('#57a845',.5);const l=(s)=>{const o=sph(.13,m,s*.12,.17,0,18);o.scale.set(1.1,.25,.6);o.rotation.z=s*.5;return o};const g=grp(cyl(.018,.022,.2,m,0,.07,0),l(1),l(-1));g.position.set(0,.56,.02);return g}}
};
// ---------- properti ----------
let photoTex,photoImg,posterTex,kertasTex;
const drawPoster=()=>{const c=posterTex.image,x=c.getContext('2d');x.fillStyle='#d9b77e';x.fillRect(0,0,384,512);x.fillStyle='rgba(120,70,20,.18)';for(let i=0;i<40;i++)x.fillRect(H(i)*384,H(i+9)*512,30*H(i+3),3);x.fillStyle='#2a1708';x.textAlign='center';x.font='900 82px Georgia,serif';x.fillText('DICARI',192,86);x.drawImage(photoTex.image,62,108,260,260);x.globalCompositeOperation='color';x.fillStyle='#a8783c';x.fillRect(62,108,260,260);x.globalCompositeOperation='source-over';x.strokeStyle='#2a1708';x.lineWidth=6;x.strokeRect(62,108,260,260);x.font='700 34px Georgia,serif';x.fillText('PENCURI HATI',192,416);x.font='700 30px Georgia,serif';x.fillText('Hadiah: seblak 1',192,466);posterTex.needsUpdate=true};
const PROPS={
 kamera(){const cr=M('#f6ead0',.42),dk=M('#1c1a20',.35),rd=M('#e5345a',.3),sv=M('#cfd3da',.2,.9);
  const g=grp(box(.62,.4,.26,cr,0,0,0,.07),box(.66,.13,.36,cr,0,-.17,.04,.05),box(.625,.05,.265,rd,0,.02,0,.01));
  const ln=grp(cyl(.15,.16,.1,dk),cyl(.125,.13,.12,sv),cyl(.1,.1,.14,dk),cyl(.075,.075,.145,M('#25305c',.05,.4)),sph(.022,M('#fff',.1,0,{emissive:'#fff'}),-.025,.075,-.025,10));ln.rotation.x=PI/2;ln.position.set(0,.03,.17);
  g.add(ln,box(.14,.09,.04,M('#fff',.15,0,{emissive:'#fff6d0',emissiveIntensity:.35}),.2,.12,.13,.02),box(.1,.07,.04,dk,-.2,.12,.13,.02),cyl(.035,.035,.05,rd,-.22,.22,.02),box(.46,.02,.03,dk,0,-.19,.215,.005),box(.18,.09,.16,cr,.12,.23,-.02,.03));
  return g},
 foto(){const g=grp(box(.62,.74,.03,M('#fffdf7',.6),0,0,0,.02));const p=flat(.52,.52,photoTex);p.position.set(0,.05,.0165);const d=flat(.52,.52,ctex(8,8,c=>{c.fillStyle='#5b7480';c.fillRect(0,0,8,8)}),{transparent:true});d.position.set(0,.05,.0175);g.add(p,d);g.userData.dev=d.material;d.material.userData.foto=1;return g},
 bingkai(){const g=grp(box(.86,.86,.07,M('#7a4a22',.6),0,0,0,.02),box(.74,.74,.08,M('#d8a83c',.5),0,0,0,.01));const p=flat(.66,.66,photoTex);p.position.z=.045;g.add(p);return g},
 hp(){const g=grp(box(.36,.68,.05,M('#24202c',.25),0,0,0,.06));g.userData.scr=flat(.31,.62,ctex(256,512,chatScr));g.userData.scr.position.z=.0265;g.add(g.userData.scr,cyl(.03,.03,.02,M('#111',.1),-.1,.26,-.03).rotateX(PI/2));return g},
 hpfoto(){const g=grp(box(.5,.5*1.75,.05,M('#24202c',.25),0,0,0,.07));const p=flat(.45,.45*1.8,photoTex);const uv=p.geometry.attributes.uv;for(let i=0;i<4;i++)uv.setX(i,.5+(uv.getX(i)-.5)/1.8);p.position.z=.0265;g.add(p);return g},
 buket(){const g=grp(),c=mesh(new T.ConeGeometry(.24,.6,28,1,true),new T.MeshStandardMaterial({color:'#fff2dc',roughness:.8,side:2}),0,-.2,0);c.rotation.x=PI;g.add(c);const cs=['#ff4f7f','#ff8fb0','#ffd23f','#ffffff','#ff6b4a','#c78cff','#ff4f7f'];cs.forEach((k,i)=>{const a=i*2.4,r=i?.13:0,f=grp(sph(.035,M(i==2?'#a86a1c':'#ffd23f',.6),0,.03,0,12));for(let j=0;j<7;j++){const b=j/7*PI*2;const p=sph(.05,M(k,.7),cos(b)*.065,0,sin(b)*.065,12);p.scale.y=.5;f.add(p)}f.position.set(cos(a)*r,.15+(i?0:.06),sin(a)*r);f.rotation.set(sin(a)*.5,0,-cos(a)*.5);g.add(f)});for(let i=0;i<8;i++){const a=i*.8;const l=sph(.07,M('#4fa35a',.7),cos(a)*.2,.09,sin(a)*.2,10);l.scale.set(1,.35,.6);g.add(l)}const p=tor(.1,.02,M('#ff4f7f',.5),0,-.22,0);p.rotation.x=PI/2;g.add(p);return g},
 hati(){return grp(scl(mesh(ext(heartS(),.36,.14),M('#ff2f5e',.18)),1))},
 mangkuk(){const g=grp(),pr=[];for(let i=0;i<=12;i++){const a=i/12*PI/2;pr.push(new T.Vector2(.12+.26*sin(a),-.2+.22*(1-cos(a))))}const b=mesh(new T.LatheGeometry(pr,40),new T.MeshStandardMaterial({color:'#e33e4b',roughness:.25,side:2}));g.add(b,cyl(.13,.15,.05,M('#e33e4b',.25),0,-.21,0),rot(tor(.38,.018,M('#fff',.3),0,.02,0),PI/2));const s=g.userData.isi=grp(cyl(.355,.34,.03,M('#e0a04a',.2),0,-.02,0));for(let i=0;i<9;i++){const q=tor(.09+.03*(i%4),.017,M('#ffe08a',.5),(H(i)-.5)*.25,.01,(H(i+9)-.5)*.25);q.rotation.x=PI/2+(H(i+3)-.5)*.5;s.add(q)}for(let i=0;i<3;i++)s.add(sph(.075,M('#8a5a3c',.7),.14-.12*i,.03,-.15+.03*i,16));const eg=sph(.085,M('#fff',.4),.17,.03,.1,16);eg.scale.y=.5;const y=sph(.05,M('#ffb11f',.3),.17,.055,.1,14);y.scale.y=.5;s.add(eg,y);for(let i=0;i<8;i++)s.add(box(.03,.012,.03,M('#4caf50',.6),(H(i+20)-.5)*.5,.025,(H(i+30)-.5)*.5,.004));g.add(s);return g},
 sumpit(){const g=grp();for(const s of[-1,1]){const c=cyl(.014,.009,.75,M('#8b5a2b',.6),s*.03,.2,0);c.rotation.z=s*.05;g.add(c)}for(let i=0;i<5;i++)g.add(tube([[(i-2)*.018,-.12],[(i-2)*.022+.01,-.3],[(i-2)*.018-.01,-.5]],.011,M('#ffe08a',.5),false,10));return g},
 boba(){const g=grp(mesh(new T.CylinderGeometry(.18,.135,.46,32),new T.MeshPhysicalMaterial({color:'#e7b98a',roughness:.12,transmission:0,clearcoat:1})),cyl(.192,.192,.03,M('#fff',.2),0,.24,0));const d=scl(sph(.185,new T.MeshPhysicalMaterial({color:'#fff',roughness:.05,transparent:true,opacity:.45}),0,.25,0),1,.55,1);d.castShadow=false;g.add(d,rot(cyl(.026,.026,.55,M('#ff4f7f',.3),.04,.42,0),0,0,-.12));for(let i=0;i<18;i++){const a=i*2.4,y=-.19+.045*floor(i/7);g.add(sph(.03,M('#2a1712',.15),cos(a)*(.137+.004*floor(i/7)),y,sin(a)*(.137+.004*floor(i/7)),12))}const hh=mesh(ext(heartS(),.05,.01),M('#fff',.4),0,.05,.165);scl(hh,.14);g.add(hh);return g},
 kopi(){const g=grp(mesh(new T.CylinderGeometry(.17,.14,.28,32),M('#fff6e8',.25)),cyl(.15,.15,.01,M('#4b2a1a',.2),0,.137,0),rot(tor(.09,.025,M('#fff6e8',.25),.2,0,0),0,0,0));const h=mesh(ext(heartS(),.04,.01),M('#ff4f7f',.4),0,0,.158);scl(h,.12);g.add(h);return g},
 kue(){const g=grp(cyl(.62,.62,.03,M('#fff',.2),0,.015,0),cyl(.46,.46,.26,M('#ffc3d2',.6),0,.16,0),cyl(.32,.32,.22,M('#fff3e0',.6),0,.4,0));for(let i=0;i<16;i++){const a=i/16*PI*2;g.add(sph(.055,M('#fff',.5),cos(a)*.44,.29,sin(a)*.44,12));if(i<11){const b=i/11*PI*2;g.add(sph(.045,M('#ff6d92',.5),cos(b)*.3,.51,sin(b)*.3,12))}}for(let i=0;i<6;i++){const a=i/6*PI*2;const s=mesh(new T.ConeGeometry(.045,.09,14),M('#e8243c',.3),cos(a)*.39,.335,sin(a)*.39);s.rotation.x=PI;g.add(s)}g.userData.api=[];for(let i=0;i<3;i++){const x=(i-1)*.15;g.add(cyl(.018,.018,.18,M(['#3fb6ff','#ffd23f','#7ed36b'][i],.4),x,.6,.02));const f=scl(sph(.035,new T.MeshBasicMaterial({color:'#ffb52e'}),x,.73,.02,12),.8,1.6,.8);f.castShadow=false;g.add(f);g.userData.api.push(f)}return g},
 kado(){const g=grp(box(.62,.5,.62,M('#7d5bd6',.45),0,.25,0,.03));g.add(box(.12,.505,.63,M('#ffd23f',.35),0,.25,0,.01),box(.63,.505,.12,M('#ffd23f',.35),0,.25,0,.01));const l=g.userData.tutup=grp(box(.68,.12,.68,M('#8f6fe6',.45),0,0,0,.03),box(.12,.125,.69,M('#ffd23f',.35),0,0,0,.01),box(.69,.125,.12,M('#ffd23f',.35),0,0,0,.01));for(const s of[-1,1]){const t=tor(.1,.032,M('#ffd23f',.35),s*.1,.13,0);t.rotation.z=s*.4;l.add(t)}l.position.y=.55;g.add(l);return g},
 tinju(){const g=grp(),m=M('#e8263d',.25);g.add(scl(sph(.22,m,0,.62,0),1,1.05,.95),scl(sph(.09,m,.19,.56,.06),1,1.4,1),cyl(.13,.13,.12,M('#fff',.5),0,.4,0));const p=[];for(let i=0;i<60;i++)p.push([cos(i*.7)*.08,i/60*.4,sin(i*.7)*.08]);g.add(tube(p,.016,M('#c7ccd4',.2,.9),false,160));return g},
 mik(){const g=grp(cyl(.045,.03,.34,M('#2a2630',.3)),sph(.085,M('#c9ced6',.35,.8),0,.21,0),rot(tor(.075,.014,M('#ff4f7f',.3),0,.17,0),PI/2));return g},
 gitar(){const w=M('#d9893d',.3),s=new T.Shape();s.moveTo(0,-.32);s.bezierCurveTo(-.34,-.32,-.32,-.02,-.17,.02);s.bezierCurveTo(-.1,.06,-.24,.12,-.2,.24);s.bezierCurveTo(-.14,.36,.14,.36,.2,.24);s.bezierCurveTo(.24,.12,.1,.06,.17,.02);s.bezierCurveTo(.32,-.02,.34,-.32,0,-.32);const g=grp(mesh(ext(s,.12,.02),w),rot(cyl(.075,.075,.005,M('#2b1609',.5),0,.05,.062),PI/2),box(.06,.6,.04,M('#4a2b18',.5),0,.62,.05,.01),box(.1,.14,.04,w,0,.96,.05,.02),box(.16,.03,.03,M('#4a2b18',.5),0,-.16,.07,.005));for(let i=0;i<4;i++){const c=cyl(.003,.003,1.08,M('#eee',.2,.8),-.018+i*.012,.38,.082);g.add(c)}return g},
 toa(){const g=grp(mesh(new T.CylinderGeometry(.09,.27,.42,32,1,true),new T.MeshStandardMaterial({color:'#fff',roughness:.3,side:2})),cyl(.1,.1,.16,M('#e8344f',.3),0,.27,0),rot(tor(.27,.025,M('#e8344f',.3),0,-.21,0),PI/2),box(.06,.2,.07,M('#2a2630',.4),0,.22,-.15,.02));g.rotation.x=-PI/2;return grp(g)},
 papan(){const g=grp(box(1.15,.6,.05,M('#f1cf9b',.7),0,0,0,.05),cyl(.028,.028,.7,M('#b97b45',.7),0,-.5,-.02));const c=document.createElement('canvas');c.width=512;c.height=256;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const p=flat(1.05,.525,t,{transparent:true});p.position.z=.028;g.add(p);g.userData.tulis=x=>{if(g.userData.x==x)return;g.userData.x=x;const k=c.getContext('2d');k.clearRect(0,0,512,256);k.fillStyle='#b01f45';k.textAlign='center';k.textBaseline='middle';let s=150;do{k.font=`800 ${s}px "Baloo 2",sans-serif`;s-=6}while(k.measureText(x).width>470&&s>30);k.fillText(x,256,136);t.needsUpdate=true};return g},
 laptop(){const m=M('#c9cfd9',.3,.6);const s=grp(box(.8,.52,.03,m,0,.26,0,.03));const f=flat(.73,.45,ctex(256,160,(c,w,h)=>{c.fillStyle='#1d2440';c.fillRect(0,0,w,h);for(let i=0;i<9;i++){c.fillStyle=['#ff8fb0','#7be0c3','#ffd479','#9db4ff'][i%4];c.fillRect(14+(i%3)*14,14+i*15,40+H(i)*120,7)}}));f.position.set(0,.26,.017);const b=scl(mesh(ext(heartS(),.03,.01),M('#fff',.3)),.12);b.position.set(0,.26,-.018);s.add(f,b);s.position.set(0,.02,-.26);s.rotation.x=-.2;return grp(box(.8,.03,.52,m,0,0,0,.02),box(.7,.012,.26,M('#2c3040',.6),0,.018,-.06,.005),s)},
 meja(){const w=M('#dba56c',.55);const g=grp(box(1.9,.08,.8,w,0,.62,0,.03));for(const x of[-.85,.85])for(const z of[-.3,.3])g.add(cyl(.04,.03,.6,w,x,.3,z));return g},
 bantal(){const g=scl(sph(.42,M('#ffd3de',.95)),1.25,.42,.8);return grp(g)},
 selimut(){const tx=ctex(256,256,(c)=>{c.fillStyle='#8fb7f2';c.fillRect(0,0,256,256);c.fillStyle='#fff';for(let i=0;i<5;i++)for(let j=0;j<5;j++){c.beginPath();c.arc(i*52+(j%2)*26,j*52+14,8,0,7);c.fill()}});const g=new T.SphereGeometry(.7,40,26,0,PI*2,0,PI/2);g.scale(1.15,.72,1.02);return grp(mesh(g,new T.MeshStandardMaterial({map:tx,roughness:.95})),rot(scl(tor(.72,.07,M('#fff',.95),0,.03,0),1.12,1,1),PI/2))},
 payung(){const g=grp(),n=8;for(let i=0;i<n;i++){const q=new T.SphereGeometry(.95,8,10,i/n*PI*2,PI*2/n,0,1.15);q.scale(1,.62,1);g.add(mesh(q,new T.MeshStandardMaterial({color:i%2?'#fff':'#ff5d86',roughness:.5,side:2}),0,-.35,0))}g.add(cyl(.018,.018,1.35,M('#6b4630',.5),0,-.42,0),tor(.07,.018,M('#6b4630',.5),.07,-1.1,0,-PI),sph(.03,M('#6b4630'),0,.26,0));return g},
 terompet(){const g=grp(mesh(new T.CylinderGeometry(.16,.03,.55,28,1,true),new T.MeshStandardMaterial({map:ctex(128,128,(c)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,128,128);c.fillStyle='#e8344f';for(let i=0;i<8;i+=2)c.fillRect(0,i*16,128,16)}),side:2,roughness:.35})));for(let i=0;i<12;i++){const a=i/12*PI*2;const p=box(.03,.12,.01,M(['#3fb6ff','#ff4f7f','#7ed36b'][i%3],.5),cos(a)*.18,.3,sin(a)*.18,.004);p.rotation.z=-cos(a)*.6;p.rotation.x=sin(a)*.6;g.add(p)}g.rotation.x=PI/2;return grp(g)},
 balon(){const g=grp();[['#ff4f7f',-.22,0],['#3fb6ff',.22,.05],['#ffd23f',0,.35]].forEach(([c,x,y])=>{const b=scl(sph(.23,new T.MeshPhysicalMaterial({color:c,roughness:.15,clearcoat:1}),x,y,0),1,1.18,1);g.add(b,tube([[x,y-.27],[x*.5,-.6],[0,-1]],.005,M('#fff',.5),false,10))});return g},
 dompet(){const lt=M('#6b3f22',.8),g=grp(box(.62,.46,.05,lt,0,0,0,.03));const p=flat(.4,.36,photoTex);const uv=p.geometry.attributes.uv;p.position.set(0,0,.03);const f=new T.Group();const k=box(.62,.46,.05,lt,0,.23,.0,.03),i=flat(.5,.34,ctex(64,48,(c)=>{c.fillStyle='#8a5633';c.fillRect(0,0,64,48);c.fillStyle='#e34b5c';c.fillRect(6,8,40,26);c.fillStyle='#4d86d6';c.fillRect(12,14,44,28)}));i.position.set(0,.23,-.03);i.rotation.y=PI;f.add(k,i);f.position.set(0,-.23,.05);g.add(p,f);g.userData.tutup=f;return g},
 kaosfoto(){const g=new T.SphereGeometry(.365,24,16,PI/2-.8,1.6,PI/2-.78,1.56);g.scale(.99,1.14,.9);return grp(new T.Mesh(g,new T.MeshBasicMaterial({map:photoTex})))},
 spanduk(){const g=grp(box(2.7,1.5,.03,M('#e3202f',.8),0,0,0,.01));const p=flat(1.2,1.2,photoTex);p.position.set(-.6,0,.02);const c=ctex(384,384,(x)=>{x.fillStyle='#fff';x.textAlign='center';x.font='900 92px "Arial Black",Arial,sans-serif';['MILIK','SAYA'].forEach((w,i)=>x.fillText(w,192,140+i*96));});const q=flat(1.3,1.3,c,{transparent:true});q.position.set(.66,0,.02);g.add(p,q);for(const s of[-1,1])g.add(cyl(.008,.008,2.4,M('#777'),s*1.3,1.9,0,6));return g},
 kanvas(){const w=M('#b57a45',.8),g=grp(box(1.02,1.02,.06,M('#fff',.8),0,1.0,0,.01));const p=flat(.94,.94,photoTex);p.position.set(0,1,.035);g.add(p);for(const s of[-1,1]){const l=cyl(.03,.03,1.75,w,s*.38,.8,-.08,8);l.rotation.z=-s*.12;g.add(l)}const b=cyl(.03,.03,1.7,w,0,.75,-.4,8);b.rotation.x=.35;g.add(b,box(1.1,.05,.14,w,0,.46,.02,.01));return g},
 kuas(){const g=grp(cyl(.018,.018,.42,M('#d9a05b',.7),0,0,0,8),cyl(.028,.012,.1,M('#e3203f',.8),0,.25,0,8));return g},
 poster(){const g=grp(box(.96,1.28,.02,M('#b9925a',.9),0,0,0,.005));const p=flat(.94,1.26,posterTex);p.position.z=.013;g.add(p);for(const s of[-1,1])g.add(mesh(new T.SphereGeometry(.03,8,6),M('#777'),s*.4,.57,.02));return g},
 palu(){const g=grp(cyl(.028,.028,.5,M('#c98f4e',.8),0,0,0,8));const h=cyl(.07,.07,.26,M('#777b84',.5,.8),0,.26,0,10);h.rotation.x=PI/2;g.add(h);return g},
 tv(){const g=grp(box(1.3,1.05,.7,M('#5a4636',.7),0,.62,-.1,.06),box(.98,.8,.04,M('#1b1b1e',.4),-.1,.64,.26,.08));const p=flat(.84,.68,photoTex);p.position.set(-.1,.64,.285);const nz=ctex(48,40,c=>{for(let i=0;i<1920;i++){const v=H(i)*255|0;c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(i%48,i/48|0,1,1)}});nz.magFilter=T.NearestFilter;nz.wrapS=nz.wrapT=T.RepeatWrapping;const n=flat(.84,.68,nz,{transparent:true});n.position.set(-.1,.64,.29);g.add(p,n);for(const y of[.84,.66])g.add(cyl(.05,.05,.05,M('#c9b37a'),.51,y,.27,12).rotateX(PI/2));for(const s of[-1,1]){const a=cyl(.01,.01,.7,M('#999'),s*.2,1.42,-.1,6);a.rotation.z=-s*.5;g.add(a)}for(const s of[-1,1])g.add(cyl(.03,.02,.2,M('#3a2c20'),s*.5,.05,-.1,8));g.userData.semut=n;n.material.userData.foto=1;return g},
 guling(){const g=new T.CapsuleGeometry(.3,1,6,16);g.scale(1,1,.7);const b=mesh(g,M('#f3f0f7',.95));const p=flat(.5,.72,photoTex);const uv=p.geometry.attributes.uv;for(let i=0;i<4;i++)uv.setX(i,.5+(uv.getX(i)-.5)*.7);p.position.set(0,.08,.215);return grp(b,p)},
 fotokaki(){const g=grp(box(1.1,1.26,.05,M('#fffef8',.8),0,.98,0,.02));const p=flat(.94,.94,photoTex);p.position.set(0,1.06,.03);g.add(p);const sk=M('#e8b48c',.8),bk=M('#1a1a1c',.7),L=(x,y,l)=>{const q=new T.Group();q.position.set(x,y,0);q.add(cyl(.04,.035,l,sk,0,-l/2,0,8));return q};g.userData.kk=[-1,1].map(s=>{const q=L(s*.24,.38,.32);q.add(scl(mesh(new T.SphereGeometry(.08,10,8),bk,0,-.33,.05),1,.6,1.6));g.add(q);return q});g.userData.tt=[-1,1].map(s=>{const q=L(s*.55,.95,.42);q.add(mesh(new T.SphereGeometry(.06,10,8),sk,0,-.44,0));g.add(q);return q});return g},
 balonfoto(){const g=grp();[['#e3203f',-.2,1.5],['#2f7be0',.22,1.55],['#ffd21f',0,1.86]].forEach(([c,x,y])=>g.add(scl(sph(.24,phong({color:c,shininess:60}),x,y,0,16),1,1.16,1),tube([[x,y-.28],[x*.4,.9],[0,.45]],.007,M('#555'),false,8)));const f=grp(box(.72,.84,.03,M('#fffef8',.8),0,0,0,.01));const p=flat(.6,.6,photoTex);p.position.set(0,.05,.018);f.add(p);g.add(f);return g},
 kuefoto(){const g=grp(PROPS.kue());g.userData=g.children[0].userData;const f=grp(box(.52,.52,.03,M('#fff'),0,0,0,.02));const p=flat(.46,.46,photoTex);p.position.z=.018;f.add(p,cyl(.012,.012,.3,M('#ddd'),0,-.38,0,6));f.position.set(0,.98,-.14);g.add(f);return g},
 gerbang(){const g=grp(),w=M('#ffffff',.6);const a=tor(1.25,.06,w,0,1.35,0,PI);g.add(a);for(const s of[-1,1])g.add(cyl(.06,.06,1.35,w,s*1.25,.67,0,10));for(let i=0;i<30;i++){const q=i/29*PI,c=['#e3203f','#ffffff','#f7a8c4'][i%3];g.add(mesh(new T.IcosahedronGeometry(.1+.05*H(i),0),M(c,.9),-cos(q)*1.25+(H(i+2)-.5)*.1,1.35+sin(q)*1.25,.05))}return g},
 donat(){const g=grp(rot(tor(.17,.085,M('#d99a55',.8),0,0,0),0));const i=tor(.17,.088,M('#ff8fb3',.4),0,0,.018);i.scale.z=.82;g.add(i);for(let k=0;k<16;k++){const a=k*2.4,b=box(.03,.011,.011,M(WR[k%6],.6),cos(a)*(.13+.08*H(k)),sin(a)*(.13+.08*H(k)),.092,.003);b.rotation.z=a*2;g.add(b)}return g},
 jariL(){return jari(1)},jariR(){return jari(-1)},
 bantalan(){return grp(box(2.2,.22,1.3,M('#5b9bf0',.8),0,.11,0,.08))},
 kardus(){const m=M('#c99a62',.85),d=M('#b5854e',.85);const g=grp(box(1.3,.75,.05,m,0,.375,.45,.01),box(1.3,.75,.05,m,0,.375,-.45,.01));for(const s of[-1,1]){g.add(box(.05,.75,.9,d,s*.63,.375,0,.01));const f=box(.45,.03,.9,m,s*.84,.7,0,.01);f.rotation.z=-s*.6;g.add(f)}const t=flat(.36,.36,ctex(128,128,c=>{c.strokeStyle='#7a5227';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(40,100);c.lineTo(40,30);c.moveTo(20,50);c.lineTo(40,28);c.lineTo(60,50);c.moveTo(92,100);c.lineTo(92,30);c.moveTo(72,50);c.lineTo(92,28);c.lineTo(112,50);c.stroke()}),{transparent:true});t.position.set(.35,.4,.478);g.add(t);return g},
 pompomL(){return pom('#ff4f7f')},pompomR(){return pom('#ffd23f')},
 angka(){const m=new T.MeshStandardMaterial({color:'#ffc23a',roughness:.14,metalness:.9}),D={2:[[-.26,.28],[-.1,.5],[.16,.48],[.25,.26],[.05,-.06],[-.26,-.45],[-.02,-.46],[.28,-.44]],0:null,7:[[-.27,.44],[0,.46],[.27,.45],[.12,.08],[-.03,-.25],[-.1,-.5]]};const g=grp();[2,0,2,7].forEach((n,i)=>{const o=n?tube(D[n],.115,m):tube([[0,.48],[-.25,.25],[-.26,-.2],[0,-.48],[.26,-.2],[.25,.25]],.115,m,true);if(n){const p=D[n];o.add(sph(.115,m,...p[0],0,16),sph(.115,m,...p.at(-1),0,16))}o.position.x=(i-1.5)*.82;g.add(o)});return g},
 seru(){const m=M('#ff1f3d',.2,0,{emissive:'#c0001c',emissiveIntensity:.35});return grp(cyl(.085,.045,.36,m,0,.26,0),sph(.085,m,0,.26+.18,0),sph(.065,m,0,-.03,0))},
 tanya(){const m=M('#3b6bff',.2,0,{emissive:'#1636c0',emissiveIntensity:.35});return grp(tube([[-.13,.3],[-.08,.43],[.08,.44],[.13,.3],[.02,.18],[0,.08]],.045,m),sph(.055,m,0,-.05,0),sph(.045,m,-.13,.3,0),sph(.045,m,0,.08,0))},
 titik(){const m=M('#3a49c9',.25,0,{emissive:'#1c2a90',emissiveIntensity:.3});return grp(sph(.06,m,-.18,0,0),sph(.06,m,0,0,0),sph(.06,m,.18,0,0))},
 marah(){const m=M('#ff2b3f',.3,0,{emissive:'#c0001c',emissiveIntensity:.3}),g=grp();for(let i=0;i<4;i++){const q=tor(.1,.028,m,0,0,0,PI/2);const a=i*PI/2;q.position.set(cos(a+PI/4)*.19,sin(a+PI/4)*.19,0);q.rotation.z=a+PI;g.add(q)}return g},
 bola(){const m=new T.MeshStandardMaterial({color:'#fff',metalness:1,roughness:.12,flatShading:true});return grp(mesh(new T.IcosahedronGeometry(.32,3),m),cyl(.012,.012,1.4,M('#888',.3,.8),0,1,0))}
};
function jari(s){const k=M('#efc09a',.7),g=grp();const f=(x,y,L,rz,q)=>{const c=mesh(new T.CapsuleGeometry(.075,L,5,10),k,x,y,0);c.rotation.z=rz;g.add(c)};f(-.02,.09,.24,s*1.35);f(-.02,-.09,.2,s*1.8);g.add(scl(mesh(new T.SphereGeometry(.17,14,10),k,s*.26,0,0),1,1.05,.7));const l=cyl(.1,.12,.8,M('#e5423c',.8),s*.72,-.02,0,12);l.rotation.z=PI/2;g.add(l);return g}
function pom(c){const g=grp();for(let i=0;i<46;i++){const y=1-2*(i+.5)/46,a=i*2.4,r=Math.sqrt(1-y*y);const p=mesh(new T.ConeGeometry(.028,.24,5),M(i%3?c:'#fff',.4));p.position.set(cos(a)*r*.13,y*.13,sin(a)*r*.13);p.lookAt(p.position.clone().multiplyScalar(3));p.rotateX(PI/2);g.add(p)}return g}
function chatScr(c,w,h){c.fillStyle='#f8d5e2';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,58);c.fillStyle='#ff8fb0';c.beginPath();c.arc(38,30,17,0,7);c.fill();c.fillStyle='#333';c.fillRect(66,24,90,12);const b=(x,y,q,k,me)=>{c.fillStyle=me?'#ff9dbb':'#fff';c.beginPath();c.roundRect(x,y,q,40,16);c.fill();c.fillStyle=me?'#fff':'#c9b3bd';c.fillRect(x+14,y+16,q-46,8);if(me){c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(x+q-24,y+22);c.lineTo(x+q-18,y+28);c.lineTo(x+q-9,y+15);c.stroke()}};b(14,80,120,40);b(80,140,160,40,1);b(110,196,130,40,1);b(60,252,180,40,1);b(130,308,110,40,1);b(90,364,150,40,1);b(120,420,120,40,1)}
function defPhoto(c,w,h){const f=faceTex.rakun?.image;c.fillStyle='#8a8f98';c.fillRect(0,0,w,h);if(f)c.drawImage(f,0,0,w,h);c.fillStyle='rgba(0,0,0,.62)';c.fillRect(0,h*.8,w,h*.2);c.fillStyle='#fff';c.textAlign='center';c.font=`700 ${h*.1}px Arial,sans-serif`;c.fillText('FOTOMU DI SINI',w/2,h*.935)}
// ---------- partikel ----------
const INS={};
const IG={
 hati:[()=>ext(heartS(),.35,.12),()=>new T.MeshStandardMaterial({roughness:.2,emissive:'#a00018',emissiveIntensity:.5})],
 bintang:[()=>ext(starS(4,.5,.13),.12,.03),()=>new T.MeshBasicMaterial()],
 kertas:[()=>new T.BoxGeometry(.09,.14,.006),()=>new T.MeshStandardMaterial({roughness:.4})],
 titik:[()=>new T.SphereGeometry(.5,18,8),()=>new T.MeshBasicMaterial()],
 air:[()=>{const g=new T.SphereGeometry(.5,14,12),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>0){const k=1-y*1.7;p.setX(i,p.getX(i)*max(.06,k));p.setZ(i,p.getZ(i)*max(.06,k));p.setY(i,y*1.6)}}g.computeVertexNormals();return g},()=>new T.MeshPhysicalMaterial({roughness:.05,clearcoat:1,emissive:'#1f6fd0',emissiveIntensity:.3})],
 z:[()=>{const s=new T.Shape();[[-.4,.5],[.42,.5],[.42,.3],[-.1,-.28],[.42,-.28],[.42,-.5],[-.42,-.5],[-.42,-.3],[.1,.28],[-.4,.28]].forEach((p,i)=>s[i?'lineTo':'moveTo'](...p));return ext(s,.25,.05)},()=>new T.MeshStandardMaterial({roughness:.3})],
 not:[()=>{const a=ext(rr(.1,.8,.03),.14,.03);a.translate(.22,.25,0);const b=new T.SphereGeometry(.25,16,12);b.scale(1.1,.8,.6);b.translate(0,-.2,0);const c=ext(rr(.3,.14,.03),.14,.03);c.rotateZ(-.5);c.translate(.36,.56,0);return merge([a,b,c])},()=>new T.MeshStandardMaterial({roughness:.25})],
 uang:[()=>new T.BoxGeometry(.42,.2,.008),()=>new T.MeshStandardMaterial({roughness:.7,map:ctex(256,128,(c)=>{c.fillStyle='#fff';c.fillRect(0,0,256,128);c.strokeStyle='#b8b8c8';c.lineWidth=6;c.strokeRect(10,10,236,108);c.fillStyle='#d8d8e6';c.beginPath();c.arc(128,64,34,0,7);c.fill();c.fillStyle='#8c8ca8';c.font='800 34px sans-serif';c.textAlign='center';c.fillText('Rp',128,76);c.fillRect(24,24,36,10);c.fillRect(196,94,36,10)})})],
 asap:[()=>new T.SphereGeometry(.5,14,10),()=>new T.MeshStandardMaterial({roughness:1,transparent:true,opacity:.75})],
 uap:[()=>new T.SphereGeometry(.5,14,10),()=>new T.MeshBasicMaterial({transparent:true,opacity:.28,depthWrite:false})],
 hujan:[()=>new T.CylinderGeometry(.006,.006,.3,5),()=>new T.MeshBasicMaterial({transparent:true,opacity:.65})]
};
function merge(gs){let n=0;gs=gs.map(g=>g.index?g.toNonIndexed():g);gs.forEach(g=>n+=g.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;gs.forEach(g=>{P.set(g.attributes.position.array,o);N.set(g.attributes.normal.array,o);o+=g.attributes.position.array.length});const r=new T.BufferGeometry();r.setAttribute('position',new T.BufferAttribute(P,3));r.setAttribute('normal',new T.BufferAttribute(N,3));return r}
const tO=new T.Object3D(),tC=new T.Color();
function put(k,x,y,z,s=.1,col='#fff',rx=0,ry=0,rz=0,sy){if(s<=0.001)return;let I=INS[k];if(!I){const m=new T.InstancedMesh(IG[k][0](),IG[k][1](),420);m.frustumCulled=false;m.castShadow=!['titik','asap','hujan','bintang'].includes(k);m.setColorAt(0,tC);scene.add(m);I=INS[k]={m,n:0}}if(I.n>=420)return;tO.position.set(x,y,z);tO.rotation.set(rx,ry,rz);tO.scale.set(s,sy||s,s);tO.updateMatrix();I.m.setMatrixAt(I.n,tO.matrix);I.m.setColorAt(I.n,tC.set(col));I.n++}
const WR=['#ff4f7f','#ffd23f','#3fb6ff','#7ed36b','#c78cff','#ff8a3d'];
const fx={
 kerlip(){},
 hati(t,t0,n,x,y,z,o={}){for(let i=0;i<n;i++){const a=t-t0-i*(o.gap??.13),L=o.L||1.7;if(a<0||a>L)continue;const k=a/L;put('hati',x+(H(i)-.5)*(o.w||1.2)+sin(a*4+i)*.08,y+k*(o.h||1.3),z+(H(i+5)-.5)*.4,(.1+.12*H(i+2))*min(1,a*7)*(1-E(k,.7,1)),'#f0183f',0,sin(a*3+i)*.7,sin(a*2+i)*.25)}},
 kilau(t,n,x,y,z,w=1.6,h=1.8,col='#ffc93a'){for(let i=0;i<n;i++){const p=(t*.9+H(i))%1,c=floor(t*.9+H(i));put('bintang',x+(H(i+c*7)-.5)*w,y+(H(i+c*3+40)-.5)*h,z+H(i+3)*.3,sin(p*PI)*(.08+.13*H(i+9)),col,0,0,p*.8)}},
 kertas(t,t0,n,o={}){for(let i=0;i<n;i++){const a=t-t0-H(i)*(o.sp??.25);if(a<0)continue;let x,y;if(o.jatuh){const q=(a*.45+H(i+7))%1;x=(H(i)-.5)*4+sin(a*2+i)*.2;y=3.4-q*3.6}else{const v=2.2+H(i+1)*2.6;x=(H(i+3)-.5)*3.6*(1-Math.exp(-a*1.6))+(o.x||0);y=max(.01,(o.y??.6)+v*a*Math.exp(-a*.55)-.95*a*a*.8)}put('kertas',x,y,(H(i+6)-.5)*1.6+(o.z||0),1,WR[i%6],a*5*(y>.02)+i,a*4*(y>.02)+i,i)}},
 api(t,t0,x,y,z,col,r=1){const a=t-t0;if(a<-.55||a>1.5)return;if(a<0){const k=(a+.55)/.55;for(let j=0;j<5;j++)put('titik',x+sin(k*20+j)*.02,lerp(0,y,k)-j*.09,z,.05-.008*j,'#ffe6a0');return}for(let i=0;i<54;i++){const u=1-2*(i+.5)/54,b=i*2.4,q=Math.sqrt(1-u*u),k=(1-Math.exp(-a*3.2))*r,f=1-E(a,.7,1.5);for(let j=0;j<3;j++){const kk=k*(1-j*.09);put('titik',x+cos(b)*q*kk,y+u*kk-a*a*.22,z+sin(b)*q*kk*.6,(.055-.014*j)*f*(a>.5&&H(i+floor(t*18))>.6?.3:1),j?col:'#fff3cf')}}},
 air(t,c,n=14){const p=c.p;for(const s of[-1,1])for(let i=0;i<n/2;i++){const a=(t*1.25+i/(n/2)+(s>0?.09:0))%1;const x=s*(.3+a*.62),y=1.42+a*.75-a*a*1.95;put('air',p.x+x*cos(p.ry)+.55*sin(p.ry),max(.03,y)+p.y,p.z+.55*cos(p.ry)-x*sin(p.ry),.09*(1-a*.3),'#7cc8ff',0,0,-s*(.7-a*1.6))}},
 z(t,x,y,z){for(let i=0;i<3;i++){const a=(t*.42+i/3)%1;put('z',x+a*.55+sin(a*6)*.06,y+a*.9,z,.06+.17*a*(1-E(a,.8,1)),['#5b74ff','#8a6bff','#3fb6ff'][i],0,-.2,sin(a*5)*.25)}},
 not(t,x,y,z,w=1.6,n=5){for(let i=0;i<n;i++){const a=(t*.55+i/n)%1;put('not',x+(i%2?1:-1)*(w*.35+a*.4),y+a*1.1,z,.24*sin(min(1,a*4)*PI/2)*(1-E(a,.75,1)),WR[i%6],0,0,sin(t*6+i)*.3)}},
 uang(t,t0,n){for(let i=0;i<n;i++){const a=t-t0-H(i)*.6;if(a<0)continue;const q=(a*.42+H(i+7))%1;put('uang',(H(i+floor(a*.42+H(i+7))*3)-.5)*3.6+sin(a*2.4+i)*.25,3.3-q*3.4,(H(i+2)-.5)*1.7,1,['#ff8a9c','#8fb4ff','#ff8a9c','#9fe0a8'][i%4],1.2+sin(a*4+i),a*2+i,sin(a*3+i)*.6)}},
 asap(t,t0,x,y,z,n=8,sc=1,col='#fff'){for(let i=0;i<n;i++){const a=(t-t0)*1.5-H(i)*.2;if(a<0||a>1)continue;const b=i/n*PI*2;put('asap',x+cos(b)*.5*a*sc,y+abs(sin(b))*.25*a*sc,z+sin(b)*.3*a,(.34*sin(min(1,a*3)*PI/2)*(1-a))*sc,col)}},
 hujan(t,n=130){for(let i=0;i<n;i++){const q=(t*1.9+H(i))%1;put('hujan',(H(i+3)-.5)*4.6,3.6-q*3.8,(H(i+8)-.5)*3-.2,1,'#d5ecff');if(q>.93)put('titik',(H(i+3)-.5)*4.6,.03,(H(i+8)-.5)*3-.2,.05,'#d5ecff')}},
 gerak(t,x,y,z,n=14,col='#1b1420'){for(let i=0;i<n;i++){const a=i/n*PI*2+H(i+floor(t*14))*.3,r=1.35+H(i+floor(t*14)*3)*.3;put('titik',x+cos(a)*r,y+sin(a)*r,z,.035,col,0,0,a,.035);put('titik',x+cos(a)*(r+.1),y+sin(a)*(r+.1),z,.025,col)}}
};
// ---------- latar ----------
const sky=(a,b,c)=>ctex(16,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.6,b);g.addColorStop(1,c||b);x.fillStyle=g;x.fillRect(0,0,w,h)});
const shFloor=()=>{const f=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.3}));f.rotation.x=-PI/2;f.receiveShadow=true;return f};
const floorM=(m,y=0)=>{const f=new T.Mesh(new T.PlaneGeometry(40,40),m);f.rotation.x=-PI/2;f.position.y=y;f.receiveShadow=true;return f};
const BG={
 putih:{n:'Putih',f:()=>({g:grp(shFloor()),bg:new T.Color('#fff')})},
 bening:{n:'Transparan',f:()=>({g:grp(),bg:null})},
 pink:{n:'Pink',f:()=>({g:grp(shFloor()),bg:new T.Color('#ffd0de')})},
 langit:{n:'Biru',f:()=>({g:grp(shFloor()),bg:new T.Color('#bfe3ff')})},
 kuning:{n:'Kuning',f:()=>({g:grp(shFloor()),bg:new T.Color('#ffe08a')})},
 kamar:{n:'Kamar',f:()=>{const g=grp(),w=M('#ffdfd6',.95),wd=M('#c98f5e',.7);
  const fl=ctex(512,512,(c)=>{for(let i=0;i<8;i++)for(let j=0;j<3;j++){c.fillStyle=['#d9a878','#d09c6b','#e0b286'][(i*2+j)%3];c.fillRect(i*64,j*171-(i%2)*80,63,170);c.fillRect(i*64,j*171-(i%2)*80+513,63,170)}});fl.wrapS=fl.wrapT=T.RepeatWrapping;fl.repeat.set(8,8);g.add(floorM(new T.MeshStandardMaterial({map:fl,roughness:.55})));
  const wt=ctex(256,256,(c)=>{c.fillStyle='#ffe3da';c.fillRect(0,0,256,256);c.fillStyle='#ffd0c6';for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.beginPath();c.arc(32+i*64+(j%2)*32,32+j*64,7,0,7);c.fill()}});wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.repeat.set(7,4);const wl=mesh(new T.PlaneGeometry(14,8),new T.MeshStandardMaterial({map:wt,roughness:.95}),0,4,-2.3);g.add(wl,box(14,.22,.08,M('#fff',.6),0,.11,-2.25,.02));
  const rg=mesh(new T.CylinderGeometry(1.7,1.7,.03,48),M('#fff4ec',1),0,.012,0);rg.castShadow=false;const r2=rot(tor(1.55,.035,M('#ff9db6',1),0,.03,0),PI/2);r2.scale.z=.4;g.add(rg,r2);
  const win=grp(box(1.5,1.5,.1,M('#fff',.5),0,0,0,.05));const vw=flat(1.32,1.32,ctex(256,256,(c)=>{const q=c.createLinearGradient(0,0,0,256);q.addColorStop(0,'#8fd0ff');q.addColorStop(1,'#e4f6ff');c.fillStyle=q;c.fillRect(0,0,256,256);c.fillStyle='#fff';[[70,80,26],[100,74,32],[130,84,24],[190,130,18],[210,126,22]].forEach(p=>{c.beginPath();c.arc(...p,0,7);c.fill()});c.fillStyle='#7cc36a';c.beginPath();c.ellipse(80,270,150,70,0,0,7);c.ellipse(220,275,120,60,0,0,7);c.fill()}));vw.position.z=.055;win.add(vw,box(.06,1.4,.06,M('#fff',.5),0,0,.06,.01),box(1.4,.06,.06,M('#fff',.5),0,0,.06,.01));win.position.set(-1.35,2.35,-2.22);g.add(win);
  for(const s of[-1,1]){for(let i=0;i<4;i++)g.add(cyl(.08,.1,1.8,M(i%2?'#ff8fab':'#ff9fb8',.9),-1.35+s*(.72+i*.1),2.35,-2.1))}
  const sh=grp(box(1.5,.07,.35,wd,0,0,0,.02));['#ff6b8b','#6bb7ff','#ffd166','#7fd1ae','#b48cff'].forEach((c,i)=>{const b=box(.1,.36+.05*(i%3),.24,M(c,.7),-.6+i*.12,.22,0,.01);if(i==4)b.rotation.z=-.2;sh.add(b)});sh.add(cyl(.12,.09,.2,M('#fff',.4),.42,.14,0));for(let i=0;i<9;i++){const l=sph(.09,M('#5fae5a',.7),.42+cos(i*2.4)*.13,.34+H(i)*.2,sin(i*2.4)*.1,10);l.scale.y=1.5;sh.add(l)}sh.position.set(1.4,2.2,-2.1);g.add(sh);
  const lp=grp(cyl(.18,.2,.05,wd,0,.025,0),cyl(.025,.025,1.7,wd,0,.85,0),mesh(new T.CylinderGeometry(.2,.34,.4,28,1,true),new T.MeshStandardMaterial({color:'#fff0c9',emissive:'#ffcf7a',emissiveIntensity:.7,side:2}),0,1.8,0));lp.position.set(2.05,0,-1.6);g.add(lp);
  return{g,bg:new T.Color('#ffe3da'),li:[1.05,.5,'#fff1e2']}}},
 taman:{n:'Taman',f:()=>{const g=grp();const gt=ctex(256,256,c=>{c.fillStyle='#8fd16c';c.fillRect(0,0,256,256);for(let i=0;i<900;i++){c.fillStyle=['#7cc25a','#a0dc7c','#86ca62'][i%3];c.fillRect(H(i)*256,H(i+.5)*256,3,7)}});gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(12,12);g.add(floorM(new T.MeshStandardMaterial({map:gt,roughness:1})));
  [[-4,-7,3.4,'#9bd87c'],[3,-8,4.2,'#8dcf6d'],[0,-11,5.5,'#b1e39a']].forEach(([x,z,r,c])=>g.add(scl(sph(r,M(c,1),x,-.4,z),1.4,.5,.6)));
  const tr=(x,z,s)=>{const t=grp(cyl(.12,.18,1.1,M('#a0714a',.9),0,.55,0));[[0,1.6,0,.6],[-.4,1.35,.1,.42],[.42,1.4,0,.45],[.1,2,.05,.42]].forEach((p,i)=>t.add(mesh(new T.IcosahedronGeometry(p[3],2),M(i%2?'#5fb85c':'#6cc566',.9),p[0],p[1],p[2])));for(let i=0;i<7;i++)t.add(sph(.06,M('#ff5d6c',.4),cos(i*2.4)*.6,1.3+H(i)*.8,.35+H(i+2)*.15,10));t.position.set(x,0,z);t.scale.setScalar(s);return t};g.add(tr(-2,-1.9,1.1),tr(2.3,-2.5,1.35),tr(.6,-4.5,1.2));
  for(let i=0;i<13;i++){const x=-3+i*.5;g.add(box(.2,.62,.05,M('#fff',.7),x,.31,-2.9,.04))}g.add(box(7,.08,.04,M('#fff',.7),0,.42,-2.94,.01),box(7,.08,.04,M('#fff',.7),0,.2,-2.94,.01));
  for(let i=0;i<26;i++){const x=(H(i)-.5)*5.4,z=-.7-H(i+4)*1.9,c=WR[i%5];g.add(cyl(.01,.01,.16,M('#4f9a45'),x,.08,z,6),scl(sph(.055,M(c,.6),x,.18,z,10),1,.6,1),sph(.025,M('#fff3a6',.6),x,.205,z+.01,8))}
  for(const[x,y,z,s]of[[-2,3.3,-6,1],[1.8,3.7,-7,1.3],[.2,2.9,-9,1.1]]){const c=grp();[[0,0,.4],[-.4,-.06,.28],[.42,-.05,.3],[.15,.18,.3]].forEach(p=>c.add(sph(p[2],M('#fff',1,0,{emissive:'#fff',emissiveIntensity:.35}),p[0],p[1],0,16)));c.position.set(x,y,z);c.scale.setScalar(s);c.userData.awan=1;c.traverse(o=>o.castShadow=false);g.add(c)}
  return{g,bg:sky('#7cc9ff','#d8f1ff','#fff'),li:[1.35,.8,'#fff6e2']}}},
 malam:{n:'Kota malam',f:()=>{const g=grp(floorM(M('#38406e',.6)));for(let i=0;i<13;i++){const h=1.2+H(i)*2.3,w=.6+H(i+4)*.35,x=-3.8+i*.63,z=-4.2-H(i+2)*1.6;const tx=ctex(64,128,c=>{c.fillStyle=['#232a55','#2b2f63','#1d2348'][i%3];c.fillRect(0,0,64,128);for(let a=0;a<4;a++)for(let b=0;b<9;b++){c.fillStyle=H(i*50+a*9+b)>.45?['#ffdc82','#ffc466','#ffeeb5'][(a+b)%3]:'#141938';c.fillRect(6+a*14,6+b*14,9,8)}});g.add(mesh(new T.BoxGeometry(w,h,.6),new T.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:'#fff',emissiveIntensity:.55,roughness:.8}),x,h/2,z))}
  g.add(new T.Mesh(new T.CircleGeometry(.38,40),new T.MeshBasicMaterial({color:'#fff1c4'})));g.children.at(-1).position.set(1.7,3.55,-7);for(let i=0;i<70;i++){const s=new T.Mesh(new T.CircleGeometry(.012+.016*H(i),6),new T.MeshBasicMaterial({color:'#fff'}));s.position.set((H(i+1)-.5)*8,1.6+H(i+2)*4,-7.5);g.add(s)}
  for(let i=0;i<12;i++)g.add(cyl(.02,.02,.5,M('#8b93c9',.4,.6),-3.3+i*.6,.25,-1.7));g.add(rot(cyl(.03,.03,7,M('#8b93c9',.4,.6),0,.5,-1.7),0,0,PI/2));return{g,bg:sky('#0e1236','#2b2f6e','#6a4a8c'),li:[.95,.95,'#cfd6ff']}}},
 panggung:{n:'Panggung',f:()=>{const g=grp(floorM(M('#7a2f58',.3)));for(let i=0;i<22;i++)g.add(cyl(.2,.2,6,M(i%2?'#b91f4e':'#cf2a5b',.8),-3.4+i*.33,3,-2.4,14));g.add(cyl(1.5,1.6,.12,M('#3b1b3c',.3),0,-.055,0,48));const cs=['#ff5d86','#ffd23f','#4fc3ff'];[-1.5,0,1.5].forEach((x,i)=>{const m=new T.Mesh(new T.ConeGeometry(.75,4.4,32,1,true),new T.MeshBasicMaterial({color:cs[i],transparent:true,opacity:.17,side:2,depthWrite:false,blending:T.AdditiveBlending}));m.geometry.translate(0,-2.2,0);m.position.set(x*1.1,4.2,-.9);m.userData.sorot=i;g.add(m)});for(let i=0;i<18;i++){const b=sph(.05,new T.MeshBasicMaterial({color:'#fff2b0'}),-1.7+i*.2,.03,.0,10);const a=i/17*PI;b.position.set(-cos(a)*1.56,.02,sin(a)*1.56);b.userData.lampu=i;g.add(b)}return{g,bg:new T.Color('#3a1030'),li:[1.35,.75,'#ffe3ee']}}},
 dapur:{n:'Dapur',f:()=>{const g=grp();const t=ctex(256,256,c=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.fillStyle=(i+j)%2?'#fff':'#bfe8de';c.fillRect(i*64,j*64,64,64)}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(10,10);g.add(floorM(new T.MeshStandardMaterial({map:t,roughness:.35})));const wt=ctex(128,128,c=>{c.fillStyle='#fff';c.fillRect(0,0,128,128);c.fillStyle='#fff1cf';c.fillRect(3,3,122,122)});wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.repeat.set(28,14);g.add(mesh(new T.PlaneGeometry(14,7),new T.MeshStandardMaterial({map:wt,roughness:.35}),0,3.5,-2.4));
  const cb=M('#ff9b85',.5);for(let i=0;i<5;i++){g.add(box(.94,.95,.6,cb,-2+i,.48,-2,.03),cyl(.03,.03,.04,M('#fff',.2,.6),-1.7+i,.7,-1.68).rotateX(PI/2),box(.94,.7,.4,cb,-2+i,3,-2.15,.03))}g.add(box(5.2,.08,.72,M('#fffaf0',.3),0,1,-2,.02));
  const pot=grp(cyl(.24,.22,.28,M('#cfd6df',.2,.8),0,.18,0),rot(tor(.24,.02,M('#cfd6df',.2,.8),0,.32,0),PI/2),cyl(.24,.24,.03,M('#cfd6df',.2,.8),0,.34,0),sph(.04,M('#222'),0,.38,0,12));pot.position.set(-1.2,1.04,-2);g.add(pot);for(let i=0;i<3;i++)g.add(cyl(.08,.08,.26+.05*i,M(['#ff6b6b','#ffd166','#6bcb9b'][i],.35),1+i*.22,1.18,-2.05));return{g,bg:new T.Color('#fff1cf'),li:[1,.48,'#fff4e0']}}},
 bukit:{n:'Senja',f:()=>{const g=grp(floorM(M('#e98a7a',1)));[[-3,-6,3,'#d96f78'],[3.4,-7,3.8,'#c45f7c'],[0,-10,5.5,'#a5558a']].forEach(([x,z,r,c])=>g.add(scl(sph(r,M(c,1),x,-.5,z),1.5,.55,.5)));const s=new T.Mesh(new T.CircleGeometry(1.1,48),new T.MeshBasicMaterial({color:'#fff0b8'}));s.position.set(.9,2.2,-13);g.add(s);for(const x of[-2.1,2.2]){const p=grp(tube([[0,0],[.1,.9],[.35,1.9]],.07,M('#7a3f52',.9)));for(let i=0;i<7;i++){const a=i/7*PI*2,l=sph(.5,M('#7c3f63',.9),.35+cos(a)*.42,1.9,sin(a)*.42,12);l.scale.set(1,.12,.28);l.rotation.set(0,-a,0);l.rotation.z=-.35;p.add(l)}p.position.set(x,0,-2.4);p.scale.x=x>0?-1:1;g.add(p)}return{g,bg:sky('#7a5fc0','#ff9e8c','#ffd9a0'),li:[1.6,1,'#ffd2b0']}}}
};
// ---------- inti ----------
const rigs=[{},{}],props={},bgs={};let qn=S;const ukur=n=>{if(n>qn){qn=n;gl.setSize(n,n,false)}};let bgNow,stage,cf={},flashA=0,tint=null,media=null;
function init(){
 gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});gl.setPixelRatio(1);qn=230;gl.setSize(qn,qn,false);gl.shadowMap.enabled=true;gl.clippingPlanes=[new T.Plane(V(0,1,0),.02)];gl.shadowMap.type=T.BasicShadowMap;gl.outputColorSpace=T.SRGBColorSpace;
 scene=new T.Scene();camera=new T.PerspectiveCamera(30,1,.1,60);stage=new T.Group();scene.add(stage);
 hemi=new T.HemisphereLight('#fff','#ffe3ea',1.5);key=new T.DirectionalLight('#fff',2.1);key.position.set(-2.6,5,3.6);key.castShadow=true;key.shadow.mapSize.set(256,256);Object.assign(key.shadow.camera,{left:-3.4,right:3.4,top:3.8,bottom:-2.4,near:.5,far:14});key.shadow.bias=-.004;key.shadow.normalBias=.05;key.shadow.radius=5;
 rim=new T.DirectionalLight('#fff',1);rim.position.set(3,3,-3.5);scene.add(hemi,key,rim);
 const es=new T.Scene();es.background=new T.Color('#8a8088');[[0,4,0,6,.1,6,3],[-4,1,2,.1,3,3,4],[4,2,1,.1,3,2,2.4],[0,1,5,3,1.6,.1,1.6]].forEach(a=>{const b=new T.Mesh(new T.BoxGeometry(a[3],a[4],a[5]),new T.MeshBasicMaterial({color:new T.Color(a[6],a[6],a[6])}));b.position.set(a[0],a[1],a[2]);es.add(b)});
 const pm=new T.PMREMGenerator(gl);envTex=pm.fromScene(es,.04).texture;scene.environment=envTex;
 posterTex=ctex(384,512,()=>{});photoTex=ctex(512,512,defPhoto);drawPoster();photoImg=photoTex.image}
const rig=(i,sp)=>{let r=rigs[i][sp];if(!r){r=rigs[i][sp]=new Rig(sp);stage.add(r.root)}return r};
const prop=n=>{let p=props[n];if(!p){p=props[n]=PROPS[n]();const w=new T.Group();w.add(p);w.userData=p.userData;props[n]=w;return w}return p};
function place(n,pos,r=[0,0,0],s=1,par){const p=prop(n);(par||stage).add(p);p.visible=true;p.position.set(...pos);p.rotation.set(...r);if(Array.isArray(s))p.scale.set(...s);else p.scale.setScalar(max(.0001,s));return p.userData}
const hold=(c,n,pos,r,s)=>place(n,pos,r,s,c.g);
const cam=o=>Object.assign(cf,o);
// WebView lama kadang memberi kanvas 3D yang mati saat aplikasi baru dibuka: perintah gambar diterima tapi hasilnya kosong.
// Uji dengan satu piksel; kalau mati, alokasikan ulang kanvasnya.
function sehat(){const g=gl.getContext();if(g.isContextLost())return false;const f=g.getParameter(g.FRAMEBUFFER_BINDING),w=g.getParameter(g.COLOR_CLEAR_VALUE),s=g.isEnabled(g.SCISSOR_TEST),p=new Uint8Array(4);g.bindFramebuffer(g.FRAMEBUFFER,null);g.disable(g.SCISSOR_TEST);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,p);g.clearColor(w[0],w[1],w[2],w[3]);if(s)g.enable(g.SCISSOR_TEST);g.bindFramebuffer(g.FRAMEBUFFER,f);return p[3]>250}
function pulih(){for(let i=0;i<3;i++){if(sehat())return true;gl.resetState();gl.setSize(qn+2,qn+2,false);gl.setSize(qn,qn,false)}return sehat()}
let gambarKe=0;
function draw(st,tpl,t,cx=ox){if(gambarKe++<60||gambarKe%150==0)pulih();
 const Q=QS[st.mutu]||QS.sedang,D=st.dur,ks=cx.canvas.width/S;t=min(D-.001,floor(t*Q.fps+.001)/Q.fps);if(!tpl.media)ukur(Q.px);
 flashA=0;tint=null;
 cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cx.canvas.width,cx.canvas.height);cx.setTransform(ks,0,0,ks,0,0);
 if(tpl.media){if(media){const w=media.videoWidth||media.naturalWidth||media.width,h=media.videoHeight||media.naturalHeight||media.height,z=st.zoom||1;if(w&&h){const fit=st.fit=='muat'?min(S/w,S/h):max(S/w,S/h);const k=fit*z,o=st.gerak?.04*sin(t/D*PI*2):0;cx.fillStyle='#fff';cx.fillRect(0,0,S,S);const kk=k*(1+o);cx.drawImage(media,S/2-w*kk/2+(st.mx||0)*S,S/2-h*kk/2+(st.my||0)*S,w*kk,h*kk)}}else{cx.fillStyle='#ffe3ec';cx.fillRect(0,0,S,S);cx.fillStyle='#8f2b4c';cx.textAlign='center';cx.font='700 38px "Baloo 2",sans-serif';cx.fillText('Unggah foto atau video di tab Tokoh',S/2,S/2)}
  caps(cx,st,t);return}
 for(const k in props)props[k].visible=false;for(const o of rigs)for(const k in o)o[k].root.visible=false;for(const k in INS)INS[k].n=0;
 const cs=st.chars.slice(0,tpl.n??1).map((ch,i)=>{const r=rig(i,ch.sp);const k=[ch.sp,ch.col,ch.acc,ch.m,ch.w,ch.e,ch.g,FACES[ch.m]?.v].join();if(r.lk!=k){r.lk=k;r.look(ch)}r.root.visible=true;r.reset();return r});
 if(!bgs[st.bg])bgs[st.bg]=BG[st.bg].f();const bg=bgs[st.bg];if(bgNow!=bg){if(bgNow)scene.remove(bgNow.g);scene.add(bg.g);bgNow=bg;scene.background=bg.bg;const l=bg.li||[1.6,1.15,'#fff'];key.intensity=l[0]*1.25;hemi.intensity=l[1]*.95;key.color.set(l[2]);scene.environment=envTex}
 bg.g.traverse(o=>{if(o.userData.awan){o.userData.x0??=o.position.x;o.position.x=o.userData.x0+sin(t/D*PI*2)*.25}if(o.userData.sorot!=null)o.rotation.set(.15,0,sin(t*2+o.userData.sorot*2)*.3);if(o.userData.lampu!=null)o.material.color.set((o.userData.lampu+floor(t*6))%3?'#a8703a':'#fff6c8')});
 cf={d:6.4,y:.35,x:0,ty:1.12,tz:0,yaw:.13*sin(t/D*PI*2),roll:0,fov:30,shake:0};
 const w=st.w||1;tpl.a(t*w,{A:cs[0],B:cs[1],D:D*w,place,hold,cam,put,fx,st,flash:a=>flashA=max(flashA,a),tint:(c)=>tint=c});
 cs.forEach((c,i)=>c.apply(t*w+i*.9));
 for(const k in INS){const I=INS[k];I.m.count=I.n;I.m.visible=I.n>0;I.m.instanceMatrix.needsUpdate=true;I.m.instanceColor.needsUpdate=true}
 const c=cf,z=st.zoom||1,yaw=c.yaw+(st.yaw||0),d=c.d/z,sx=c.shake*(H(floor(t*24))-.5),sy=c.shake*(H(floor(t*24)+9)-.5);
 const tx=c.x-(st.mx||0)*2,ty=c.ty+(st.my||0)*2;camera.fov=c.fov;camera.position.set(tx+sin(yaw)*d+sx,max(.12,ty+c.y+sy),c.tz+cos(yaw)*d);camera.up.set(sin(c.roll),cos(c.roll),0);camera.lookAt(tx+sx,ty+sy,c.tz);camera.updateProjectionMatrix();
 gl.setViewport(0,0,Q.px,Q.px);gl.render(scene,camera);cx.drawImage(gl.domElement,0,qn-Q.px,Q.px,Q.px,0,0,S,S);
 if(tint){cx.fillStyle=tint;cx.fillRect(0,0,S,S)}if(flashA>0){cx.fillStyle=`rgba(255,255,255,${clamp(flashA)})`;cx.fillRect(0,0,S,S)}
 caps(cx,st,t)}
// ---------- teks ----------
const FONTS={polos:['Polos','400','Arial'],meme:['Meme','400','Anton'],bulat:['Bulat','800','"Baloo 2"'],komik:['Komik','400','"Luckiest Guy"'],tangan:['Tulisan tangan','700','"Gaegu"'],gelembung:['Gelembung','400','"Rubik Bubbles"'],ketik:['Mesin tik','700','"Courier Prime"']};
function capBox(cx,k){const f=FONTS[k.f]||FONTS.polos,sz=k.sz*7.2;cx.font=`${f[1]} ${sz}px ${f[2]},sans-serif`;const L=k.x.split('\n');let w=max(...L.map(l=>cx.measureText(l).width),20),z=sz;if(w>S*.9){z=sz*S*.9/w;w=S*.9;cx.font=`${f[1]} ${z}px ${f[2]},sans-serif`}return{L,sz:z,w,h:z*1.08*L.length}}
function caps(cx,st,t){for(const k of st.caps){if(t<k.a||t>=k.b||!k.x)continue;const b=capBox(cx,k),a=t-k.a,z=k.b-t;let s=1,r=(k.r||0)*PI/180,dy=0,txt=b.L,al=1;
  if(k.an=='pop')s=B(a,0,.28)*(z<.12?z/.12:1);if(k.an=='goyang'){r+=sin(t*14)*.05;s=B(a,0,.2)}if(k.an=='lompat')dy=-abs(sin(t*7))*26;if(k.an=='denyut')s=1+.09*sin(t*11);if(k.an=='pudar')al=min(1,a*4,z*4);if(k.an=='ketik'){let n=floor(a*16);txt=b.L.map(l=>{const q=l.slice(0,max(0,n));n-=l.length;return q})}if(k.an=='getar'){dy=(H(floor(t*30))-.5)*12;r+=(H(floor(t*30)+3)-.5)*.06}
  cx.save();cx.globalAlpha=al;cx.translate(k.px*S,k.py*S+dy);cx.rotate(r);cx.scale(s,s);cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';const lh=b.sz*1.08,y0=-(b.L.length-1)*lh/2;
  if(k.gb){cx.fillStyle=k.s;cx.beginPath();cx.roundRect(-b.w/2-26,-b.h/2-10,b.w+52,b.h+20,min(38,b.h/2));cx.fill()}
  txt.forEach((l,i)=>{const y=y0+i*lh+b.sz*.05;if(!k.gb&&k.s){cx.strokeStyle=k.s;cx.lineWidth=b.sz*(k.f=='polos'?.16:k.f=='meme'?.14:.22);cx.strokeText(l,0,y)}cx.fillStyle=k.c;cx.fillText(l,0,y)});cx.restore()}}
function setPhoto(img){const c=photoTex.image,x=c.getContext('2d');x.clearRect(0,0,512,512);if(img){const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,k=max(512/w,512/h);x.drawImage(img,256-w*k/2,(512-h*k)/2,w*k,h*k)}else defPhoto(x,512,512);photoTex.needsUpdate=true;drawPoster();if(img)lusuh('foto',c,()=>{photoTex.needsUpdate=true;drawPoster()})}
// ---------- burik-kan: tajamkan kasar, lalu kompres JPEG sungguhan ----------
function crunch(c,Q){if(!Q.sh)return;const n=c.width,x=c.getContext('2d',{willReadFrequently:true}),I=x.getImageData(0,0,n,n),d=I.data,s=new Uint8ClampedArray(d),k=Q.sh,g=Q.k;for(let y=0;y<n;y++)for(let i=0;i<n;i++){const p=(y*n+i)*4;if(!s[p+3])continue;const u=y?p-n*4:p,w=y<n-1?p+n*4:p,l=i?p-4:p,r=i<n-1?p+4:p;for(let c=0;c<3;c++){let v=s[p+c]*(1+4*k*.5)-(s[u+c]+s[w+c]+s[l+c]+s[r+c])*k*.5;d[p+c]=(v-128)*g+128+4}if(k>.6)d[p+3]=s[p+3]>120?255:0}x.putImageData(I,0,0)}
const small=st=>{const Q=QS[st.mutu]||QS.sedang,c=small[Q.px]||(small[Q.px]=document.createElement('canvas'));if(c.width!=Q.px)c.width=c.height=Q.px;return c};
// foto lebih tajam dari stikernya: gambar ulang permukaan foto saja, lalu tempel di atas
const lapis=document.createElement('canvas');lapis.width=lapis.height=S;
const slotOf=m=>m.userData.foto||m.map===photoTex||m.map===posterTex?'foto':m.uniforms?.map?.value===faceTex.f1&&FACES.f1.foto?'f1':m.uniforms?.map?.value===faceTex.f2&&FACES.f2.foto?'f2':'';
function fotoTajam(st,t,Q,dst){const lv={};for(const k in fotoQ){const q=fotoQ[k];if(q&&QS[q].px>Q.px)(lv[q]=lv[q]||[]).push(k)}for(const q in lv){const px=QS[q].px,L=new Map();let ada=false;
  scene.traverseVisible(o=>{const m=o.material;if(!m)return;const s=slotOf(m),y=!!s&&lv[q].includes(s);if(y){ada=true;o.renderOrder=max(o.renderOrder,5)}if(!L.has(m)){L.set(m,[m.colorWrite,m.depthWrite]);m.colorWrite=y;if(!y&&m.transparent)m.depthWrite=false}});
  if(ada){ukur(px);const bg=scene.background,au=gl.shadowMap.autoUpdate;scene.background=null;gl.shadowMap.autoUpdate=false;gl.setViewport(0,0,px,px);gl.render(scene,camera);scene.background=bg;gl.shadowMap.autoUpdate=au}
  L.forEach((v,m)=>{m.colorWrite=v[0];m.depthWrite=v[1]});if(!ada)continue;
  const x=lapis.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,S,S);x.imageSmoothingQuality='high';x.drawImage(gl.domElement,0,qn-px,px,px,0,0,S,S);x.globalCompositeOperation='source-atop';if(tint){x.fillStyle=tint;x.fillRect(0,0,S,S)}if(flashA>0){x.fillStyle=`rgba(255,255,255,${clamp(flashA)})`;x.fillRect(0,0,S,S)}x.globalCompositeOperation='destination-out';caps(x,st,min(st.dur-.001,floor(t*Q.fps+.001)/Q.fps));x.globalCompositeOperation='source-over';
  dst.drawImage(lapis,0,0,dst.canvas.width,dst.canvas.height)}}
async function shot(st,tpl,t,dst){if(!pulih())throw Error('Grafis HP sempat terputus, jadi stikernya dibatalkan supaya tidak kosong. Tutup lalu buka lagi studionya, lalu coba sekali lagi.');const kurang=tpl.media?[]:butuh(st);if(kurang.length)await Promise.all(kurang.map(ambilMuka)).catch(()=>{});const Q=QS[st.mutu]||QS.sedang,x=dst.getContext('2d'),al=st.bg=='bening'&&!tpl.media;if(Q.px==S&&dst.width==S){draw(st,tpl,t,x);return}
 const c=small(st);draw(st,tpl,t,c.getContext('2d',{willReadFrequently:true}));let lp=null;if(!tpl.media&&Object.values(fotoQ).some(q=>q&&QS[q].px>Q.px)){lp=document.createElement('canvas');lp.width=lp.height=S;fotoTajam(st,t,Q,lp.getContext('2d'))}crunch(c,Q);let im=c;if(Q.q&&!al){const b=await new Promise(r=>c.toBlob(r,'image/jpeg',Q.q));if(b)try{im=await createImageBitmap(b)}catch{}}
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,dst.width,dst.height);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';x.drawImage(im,0,0,dst.width,dst.height);im.close?.();if(lp)x.drawImage(lp,0,0,dst.width,dst.height)}
return{get ver(){return ver},init,load,draw,shot,fotoQ,QS,FACES,EKS,POLA,WARNA,norm,PEOPLE,setFace,faceTex,out,S,SPEC,ACC,BG,FONTS,capBox,setPhoto,setMedia:m=>media=m,get media(){return media},U:{clamp,lerp,E,B,H,on,WR}}
})();

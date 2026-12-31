var Tu=0,ac=1,Eu=2;var Nh=0,Oh=1,Au=2,yi=3,Fi=0,Tn=1,_i=2;var Di=0,ks=1,aa=2,oc=3,lc=4,Cu=5,$i=100,Ru=101,Pu=102,cc=103,hc=104,ku=200,Lu=201,Iu=202,Uu=203,zo=204,Vo=205,Du=206,Nu=207,Ou=208,Fu=209,Bu=210,zu=211,Vu=212,Gu=213,Hu=214,Wu=0,Xu=1,qu=2,oa=3,$u=4,Yu=5,ju=6,Zu=7,Rl=0,Ju=1,Ku=2,Ni=0,Qu=1,ef=2,tf=3,nf=4,sf=5,rf=6;var Fh=300,Us=301,Ds=302,Go=303,Ho=304,za=306,$n=1e3,Xn=1001,Wo=1002,un=1003,uc=1004;var so=1005;var Dn=1006,af=1007;var cr=1008;var Oi=1009,of=1010,lf=1011,Pl=1012,Bh=1013,Ii=1014,Ui=1015,hr=1016,zh=1017,Vh=1018,ji=1020,cf=1021,qn=1023,hf=1024,uf=1025,Zi=1026,Ns=1027,ff=1028,Gh=1029,df=1030,Hh=1031,Wh=1033,ro=33776,ao=33777,oo=33778,lo=33779,fc=35840,dc=35841,pc=35842,mc=35843,Xh=36196,gc=37492,yc=37496,_c=37808,xc=37809,vc=37810,bc=37811,Mc=37812,Sc=37813,wc=37814,Tc=37815,Ec=37816,Ac=37817,Cc=37818,Rc=37819,Pc=37820,kc=37821,co=36492,Lc=36494,Ic=36495,pf=36283,Uc=36284,Dc=36285,Nc=36286;var la=2300,ca=2301,ho=2302,Oc=2400,Fc=2401,Bc=2402;var qh=3e3,Ji=3001,mf=3200,gf=3201,kl=0,yf=1,Nn="",Wt="srgb",vi="srgb-linear",Ll="display-p3",Va="display-p3-linear",ha="linear",Ot="srgb",ua="rec709",fa="p3";var hs=7680;var zc=519,_f=512,xf=513,vf=514,$h=515,bf=516,Mf=517,Sf=518,wf=519,Vc=35044;var Gc="300 es",Xo=1035,xi=2e3,da=2001,Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,qo=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function an(n,e,t){return Math.max(e,Math.min(t,n))}function Tf(n,e){return(n%e+e)%e}function fo(n,e,t){return(1-t)*n+t*e}function Hc(n){return(n&n-1)===0&&n!==0}function $o(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var De=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class n{constructor(e,t,i,s,r,a,o,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,h)}set(e,t,i,s,r,a,o,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],u=i[4],p=i[7],m=i[2],g=i[5],S=i[8],C=s[0],x=s[3],y=s[6],w=s[1],A=s[4],G=s[7],L=s[2],B=s[5],z=s[8];return r[0]=a*C+o*w+c*L,r[3]=a*x+o*A+c*B,r[6]=a*y+o*G+c*z,r[1]=h*C+u*w+p*L,r[4]=h*x+u*A+p*B,r[7]=h*y+u*G+p*z,r[2]=m*C+g*w+S*L,r[5]=m*x+g*A+S*B,r[8]=m*y+g*G+S*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-i*r*u+i*o*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],p=u*a-o*h,m=o*c-u*r,g=h*r-a*c,S=t*p+i*m+s*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/S;return e[0]=p*C,e[1]=(s*h-u*i)*C,e[2]=(o*i-s*a)*C,e[3]=m*C,e[4]=(u*t-s*c)*C,e[5]=(s*r-o*t)*C,e[6]=g*C,e[7]=(i*c-h*t)*C,e[8]=(a*t-i*r)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(po.makeScale(e,t)),this}rotate(e){return this.premultiply(po.makeRotation(-e)),this}translate(e,t){return this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},po=new bt;function Yh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ef(){let n=ur("canvas");return n.style.display="block",n}var Wc={};function sr(n){n in Wc||(Wc[n]=!0,console.warn(n))}var Xc=new bt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qc=new bt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ir={[vi]:{transfer:ha,primaries:ua,toReference:n=>n,fromReference:n=>n},[Wt]:{transfer:Ot,primaries:ua,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Va]:{transfer:ha,primaries:fa,toReference:n=>n.applyMatrix3(qc),fromReference:n=>n.applyMatrix3(Xc)},[Ll]:{transfer:Ot,primaries:fa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(qc),fromReference:n=>n.applyMatrix3(Xc).convertLinearToSRGB()}},Af=new Set([vi,Va]),Pt={enabled:!0,_workingColorSpace:vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Af.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Ir[e].toReference,s=Ir[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Ir[n].primaries},getTransfer:function(n){return n===Nn?ha:Ir[n].transfer}};function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var us,pa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{us===void 0&&(us=ur("canvas")),us.width=e.width,us.height=e.height;let i=us.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=us}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cf=0,ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Hs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(go(s[a].image)):r.push(go(s[a]))}else r=go(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function go(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rf=0,Rn=class n extends Bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xn,s=Xn,r=Dn,a=cr,o=qn,c=Oi,h=n.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Hs(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ji?Wt:Nn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Wt?Ji:qh}set encoding(e){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ji?Wt:Nn}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Fh;Rn.DEFAULT_ANISOTROPY=1;var Xt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],u=c[4],p=c[8],m=c[1],g=c[5],S=c[9],C=c[2],x=c[6],y=c[10];if(Math.abs(u-m)<.01&&Math.abs(p-C)<.01&&Math.abs(S-x)<.01){if(Math.abs(u+m)<.1&&Math.abs(p+C)<.1&&Math.abs(S+x)<.1&&Math.abs(h+g+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(h+1)/2,G=(g+1)/2,L=(y+1)/2,B=(u+m)/4,z=(p+C)/4,Q=(S+x)/4;return A>G&&A>L?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=B/i,r=z/i):G>L?G<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(G),i=B/s,r=Q/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=z/r,s=Q/r),this.set(i,s,r,t),this}let w=Math.sqrt((x-S)*(x-S)+(p-C)*(p-C)+(m-u)*(m-u));return Math.abs(w)<.001&&(w=1),this.x=(x-S)/w,this.y=(p-C)/w,this.z=(m-u)/w,this.w=Math.acos((h+g+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends Bi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ji?Wt:Nn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ma(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Yo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ga=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jo=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],h=i[s+1],u=i[s+2],p=i[s+3],m=r[a+0],g=r[a+1],S=r[a+2],C=r[a+3];if(o===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=p;return}if(o===1){e[t+0]=m,e[t+1]=g,e[t+2]=S,e[t+3]=C;return}if(p!==C||c!==m||h!==g||u!==S){let x=1-o,y=c*m+h*g+u*S+p*C,w=y>=0?1:-1,A=1-y*y;if(A>Number.EPSILON){let L=Math.sqrt(A),B=Math.atan2(L,y*w);x=Math.sin(x*B)/L,o=Math.sin(o*B)/L}let G=o*w;if(c=c*x+m*G,h=h*x+g*G,u=u*x+S*G,p=p*x+C*G,x===1-o){let L=1/Math.sqrt(c*c+h*h+u*u+p*p);c*=L,h*=L,u*=L,p*=L}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],h=i[s+2],u=i[s+3],p=r[a],m=r[a+1],g=r[a+2],S=r[a+3];return e[t]=o*S+u*p+c*g-h*m,e[t+1]=c*S+u*m+h*p-o*g,e[t+2]=h*S+u*g+o*m-c*p,e[t+3]=u*S-o*p-c*m-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(i/2),u=o(s/2),p=o(r/2),m=c(i/2),g=c(s/2),S=c(r/2);switch(a){case"XYZ":this._x=m*u*p+h*g*S,this._y=h*g*p-m*u*S,this._z=h*u*S+m*g*p,this._w=h*u*p-m*g*S;break;case"YXZ":this._x=m*u*p+h*g*S,this._y=h*g*p-m*u*S,this._z=h*u*S-m*g*p,this._w=h*u*p+m*g*S;break;case"ZXY":this._x=m*u*p-h*g*S,this._y=h*g*p+m*u*S,this._z=h*u*S+m*g*p,this._w=h*u*p-m*g*S;break;case"ZYX":this._x=m*u*p-h*g*S,this._y=h*g*p+m*u*S,this._z=h*u*S-m*g*p,this._w=h*u*p+m*g*S;break;case"YZX":this._x=m*u*p+h*g*S,this._y=h*g*p+m*u*S,this._z=h*u*S-m*g*p,this._w=h*u*p-m*g*S;break;case"XZY":this._x=m*u*p-h*g*S,this._y=h*g*p-m*u*S,this._z=h*u*S+m*g*p,this._w=h*u*p+m*g*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],u=t[6],p=t[10],m=i+o+p;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(u-c)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(i>o&&i>p){let g=2*Math.sqrt(1+i-o-p);this._w=(u-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(o>p){let g=2*Math.sqrt(1+o-i-p);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+p-i-o);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-i*h,this._z=r*u+a*h+i*c-s*o,this._w=a*u-i*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let g=1-t;return this._w=g*a+t*this._w,this._x=g*i+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,o),p=Math.sin((1-t)*u)/h,m=Math.sin(t*u)/h;return this._w=a*p+this._w*m,this._x=i*p+this._x*m,this._y=s*p+this._y*m,this._z=r*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},se=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*i),u=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+c*h+a*p-o*u,this.y=i+c*u+o*h-r*p,this.z=s+c*p+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new se,$c=new zi,Mi=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ur.copy(i.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),Dr.subVectors(this.max,Ks),fs.subVectors(e.a,Ks),ds.subVectors(e.b,Ks),ps.subVectors(e.c,Ks),Ci.subVectors(ds,fs),Ri.subVectors(ps,ds),Gi.subVectors(fs,ps);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Gi.z,Gi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Gi.z,0,-Gi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Gi.y,Gi.x,0];return!_o(t,fs,ds,ps,Dr)||(t=[1,0,0,0,1,0,0,0,1],!_o(t,fs,ds,ps,Dr))?!1:(Nr.crossVectors(Ci,Ri),t=[Nr.x,Nr.y,Nr.z],_o(t,fs,ds,ps,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fi=[new se,new se,new se,new se,new se,new se,new se,new se],Vn=new se,Ur=new Mi,fs=new se,ds=new se,ps=new se,Ci=new se,Ri=new se,Gi=new se,Ks=new se,Dr=new se,Nr=new se,Hi=new se;function _o(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hi.fromArray(n,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=e.dot(Hi),h=t.dot(Hi),u=i.dot(Hi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var Pf=new Mi,Qs=new se,xo=new se,Ki=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(xo)),this.expandByPoint(Qs.copy(e.center).sub(xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new se,vo=new se,Or=new se,Pi=new se,bo=new se,Fr=new se,Mo=new se,Zo=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vo.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Or),o=Pi.dot(this.direction),c=-Pi.dot(Or),h=Pi.lengthSq(),u=Math.abs(1-a*a),p,m,g,S;if(u>0)if(p=a*c-o,m=a*o-c,S=r*u,p>=0)if(m>=-S)if(m<=S){let C=1/u;p*=C,m*=C,g=p*(p+a*m+2*o)+m*(a*p+m+2*c)+h}else m=r,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*c)+h;else m=-r,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*c)+h;else m<=-S?(p=Math.max(0,-(-a*r+o)),m=p>0?-r:Math.min(Math.max(-r,-c),r),g=-p*p+m*(m+2*c)+h):m<=S?(p=0,m=Math.min(Math.max(-r,-c),r),g=m*(m+2*c)+h):(p=Math.max(0,-(a*r+o)),m=p>0?r:Math.min(Math.max(-r,-c),r),g=-p*p+m*(m+2*c)+h);else m=a>0?-r:r,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(vo).addScaledVector(Or,m),g}intersectSphere(e,t){di.subVectors(e.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,m=this.origin;return h>=0?(i=(e.min.x-m.x)*h,s=(e.max.x-m.x)*h):(i=(e.max.x-m.x)*h,s=(e.min.x-m.x)*h),u>=0?(r=(e.min.y-m.y)*u,a=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,a=(e.min.y-m.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-m.z)*p,c=(e.max.z-m.z)*p):(o=(e.max.z-m.z)*p,c=(e.min.z-m.z)*p),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,s,r){bo.subVectors(t,e),Fr.subVectors(i,e),Mo.crossVectors(bo,Fr);let a=this.direction.dot(Mo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pi.subVectors(this.origin,e);let c=o*this.direction.dot(Fr.crossVectors(Pi,Fr));if(c<0)return null;let h=o*this.direction.dot(bo.cross(Pi));if(h<0||c+h>a)return null;let u=-o*Pi.dot(Mo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class n{constructor(e,t,i,s,r,a,o,c,h,u,p,m,g,S,C,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,h,u,p,m,g,S,C,x)}set(e,t,i,s,r,a,o,c,h,u,p,m,g,S,C,x){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=c,y[2]=h,y[6]=u,y[10]=p,y[14]=m,y[3]=g,y[7]=S,y[11]=C,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let m=a*u,g=a*p,S=o*u,C=o*p;t[0]=c*u,t[4]=-c*p,t[8]=h,t[1]=g+S*h,t[5]=m-C*h,t[9]=-o*c,t[2]=C-m*h,t[6]=S+g*h,t[10]=a*c}else if(e.order==="YXZ"){let m=c*u,g=c*p,S=h*u,C=h*p;t[0]=m+C*o,t[4]=S*o-g,t[8]=a*h,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=g*o-S,t[6]=C+m*o,t[10]=a*c}else if(e.order==="ZXY"){let m=c*u,g=c*p,S=h*u,C=h*p;t[0]=m-C*o,t[4]=-a*p,t[8]=S+g*o,t[1]=g+S*o,t[5]=a*u,t[9]=C-m*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let m=a*u,g=a*p,S=o*u,C=o*p;t[0]=c*u,t[4]=S*h-g,t[8]=m*h+C,t[1]=c*p,t[5]=C*h+m,t[9]=g*h-S,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let m=a*c,g=a*h,S=o*c,C=o*h;t[0]=c*u,t[4]=C-m*p,t[8]=S*p+g,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=g*p+S,t[10]=m-C*p}else if(e.order==="XZY"){let m=a*c,g=a*h,S=o*c,C=o*h;t[0]=c*u,t[4]=-p,t[8]=h*u,t[1]=m*p+C,t[5]=a*u,t[9]=g*p-S,t[2]=S*p-g,t[6]=o*u,t[10]=C*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kf,e,Lf)}lookAt(e,t,i){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),ki.crossVectors(i,An),ki.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),ki.crossVectors(i,An)),ki.normalize(),Br.crossVectors(An,ki),s[0]=ki.x,s[4]=Br.x,s[8]=An.x,s[1]=ki.y,s[5]=Br.y,s[9]=An.y,s[2]=ki.z,s[6]=Br.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],u=i[1],p=i[5],m=i[9],g=i[13],S=i[2],C=i[6],x=i[10],y=i[14],w=i[3],A=i[7],G=i[11],L=i[15],B=s[0],z=s[4],Q=s[8],I=s[12],_=s[1],q=s[5],Z=s[9],me=s[13],l=s[2],P=s[6],N=s[10],j=s[14],R=s[3],v=s[7],T=s[11],U=s[15];return r[0]=a*B+o*_+c*l+h*R,r[4]=a*z+o*q+c*P+h*v,r[8]=a*Q+o*Z+c*N+h*T,r[12]=a*I+o*me+c*j+h*U,r[1]=u*B+p*_+m*l+g*R,r[5]=u*z+p*q+m*P+g*v,r[9]=u*Q+p*Z+m*N+g*T,r[13]=u*I+p*me+m*j+g*U,r[2]=S*B+C*_+x*l+y*R,r[6]=S*z+C*q+x*P+y*v,r[10]=S*Q+C*Z+x*N+y*T,r[14]=S*I+C*me+x*j+y*U,r[3]=w*B+A*_+G*l+L*R,r[7]=w*z+A*q+G*P+L*v,r[11]=w*Q+A*Z+G*N+L*T,r[15]=w*I+A*me+G*j+L*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],u=e[2],p=e[6],m=e[10],g=e[14],S=e[3],C=e[7],x=e[11],y=e[15];return S*(+r*c*p-s*h*p-r*o*m+i*h*m+s*o*g-i*c*g)+C*(+t*c*g-t*h*m+r*a*m-s*a*g+s*h*u-r*c*u)+x*(+t*h*p-t*o*g-r*a*p+i*a*g+r*o*u-i*h*u)+y*(-s*o*u-t*c*p+t*o*m+s*a*p-i*a*m+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],p=e[9],m=e[10],g=e[11],S=e[12],C=e[13],x=e[14],y=e[15],w=p*x*h-C*m*h+C*c*g-o*x*g-p*c*y+o*m*y,A=S*m*h-u*x*h-S*c*g+a*x*g+u*c*y-a*m*y,G=u*C*h-S*p*h+S*o*g-a*C*g-u*o*y+a*p*y,L=S*p*c-u*C*c-S*o*m+a*C*m+u*o*x-a*p*x,B=t*w+i*A+s*G+r*L;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return e[0]=w*z,e[1]=(C*m*r-p*x*r-C*s*g+i*x*g+p*s*y-i*m*y)*z,e[2]=(o*x*r-C*c*r+C*s*h-i*x*h-o*s*y+i*c*y)*z,e[3]=(p*c*r-o*m*r-p*s*h+i*m*h+o*s*g-i*c*g)*z,e[4]=A*z,e[5]=(u*x*r-S*m*r+S*s*g-t*x*g-u*s*y+t*m*y)*z,e[6]=(S*c*r-a*x*r-S*s*h+t*x*h+a*s*y-t*c*y)*z,e[7]=(a*m*r-u*c*r+u*s*h-t*m*h-a*s*g+t*c*g)*z,e[8]=G*z,e[9]=(S*p*r-u*C*r-S*i*g+t*C*g+u*i*y-t*p*y)*z,e[10]=(a*C*r-S*o*r+S*i*h-t*C*h-a*i*y+t*o*y)*z,e[11]=(u*o*r-a*p*r-u*i*h+t*p*h+a*i*g-t*o*g)*z,e[12]=L*z,e[13]=(u*C*s-S*p*s+S*i*m-t*C*m-u*i*x+t*p*x)*z,e[14]=(S*o*s-a*C*s-S*i*c+t*C*c+a*i*x-t*o*x)*z,e[15]=(a*p*s-u*o*s+u*i*c-t*p*c-a*i*m+t*o*m)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+i,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,u=a+a,p=o+o,m=r*h,g=r*u,S=r*p,C=a*u,x=a*p,y=o*p,w=c*h,A=c*u,G=c*p,L=i.x,B=i.y,z=i.z;return s[0]=(1-(C+y))*L,s[1]=(g+G)*L,s[2]=(S-A)*L,s[3]=0,s[4]=(g-G)*B,s[5]=(1-(m+y))*B,s[6]=(x+w)*B,s[7]=0,s[8]=(S+A)*z,s[9]=(x-w)*z,s[10]=(1-(m+C))*z,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),a=ms.set(s[4],s[5],s[6]).length(),o=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let h=1/r,u=1/a,p=1/o;return Gn.elements[0]*=h,Gn.elements[1]*=h,Gn.elements[2]*=h,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=p,Gn.elements[9]*=p,Gn.elements[10]*=p,t.setFromRotationMatrix(Gn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=xi){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s),g,S;if(o===xi)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===da)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=xi){let c=this.elements,h=1/(t-e),u=1/(i-s),p=1/(a-r),m=(t+e)*h,g=(i+s)*u,S,C;if(o===xi)S=(a+r)*p,C=-2*p;else if(o===da)S=r*p,C=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=C,c[14]=-S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ms=new se,Gn=new $t,kf=new se(0,0,0),Lf=new se(1,1,1),ki=new se,Br=new se,An=new se,Yc=new $t,jc=new zi,ya=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],p=s[2],m=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ya.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},If=0,Zc=new se,gs=new zi,pi=new $t,zr=new se,er=new se,Uf=new se,Df=new zi,Jc=new se(1,0,0),Kc=new se(0,1,0),Qc=new se(0,0,1),Nf={type:"added"},Of={type:"removed"},fn=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new se,t=new ya,i=new zi,s=new se(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new bt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zr.copy(e):zr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(er,zr,this.up):pi.lookAt(zr,er,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(pi),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Nf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Of)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let p=c[h];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),u=a(e.images),p=a(e.shapes),m=a(e.skeletons),g=a(e.animations),S=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),g.length>0&&(i.animations=g),S.length>0&&(i.nodes=S)}return i.object=s,i;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};fn.DEFAULT_UP=new se(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new se,mi=new se,So=new se,gi=new se,ys=new se,_s=new se,eh=new se,wo=new se,To=new se,Eo=new se,Vr=!1,As=class n{constructor(e=new se,t=new se,i=new se){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hn.subVectors(s,t),mi.subVectors(i,t),So.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(mi),c=Hn.dot(So),h=mi.dot(mi),u=mi.dot(So),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let m=1/p,g=(h*c-o*u)*m,S=(a*u-o*c)*m;return r.set(1-g-S,S,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getUV(e,t,i,s,r,a,o,c){return Vr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vr=!0),this.getInterpolation(e,t,i,s,r,a,o,c)}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(a,gi.y),c.addScaledVector(o,gi.z),c)}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),mi.subVectors(e,t),Hn.cross(mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Hn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Vr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vr=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),_s.subVectors(r,i),wo.subVectors(e,i);let c=ys.dot(wo),h=_s.dot(wo);if(c<=0&&h<=0)return t.copy(i);To.subVectors(e,s);let u=ys.dot(To),p=_s.dot(To);if(u>=0&&p<=u)return t.copy(s);let m=c*p-u*h;if(m<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(ys,a);Eo.subVectors(e,r);let g=ys.dot(Eo),S=_s.dot(Eo);if(S>=0&&g<=S)return t.copy(r);let C=g*h-c*S;if(C<=0&&h>=0&&S<=0)return o=h/(h-S),t.copy(i).addScaledVector(_s,o);let x=u*S-g*p;if(x<=0&&p-u>=0&&g-S>=0)return eh.subVectors(r,s),o=(p-u)/(p-u+(g-S)),t.copy(s).addScaledVector(eh,o);let y=1/(x+C+m);return a=C*y,o=m*y,t.copy(i).addScaledVector(ys,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Ao(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Pt.workingColorSpace){if(e=Tf(e,1),t=an(t,0,1),i=an(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ao(a,r,e+1/3),this.g=Ao(a,r,e),this.b=Ao(a,r,e-1/3)}return Pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=jh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Pt.fromWorkingColorSpace(yn.copy(this),e),Math.round(an(yn.r*255,0,255))*65536+Math.round(an(yn.g*255,0,255))*256+Math.round(an(yn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(yn.copy(this),t);let i=yn.r,s=yn.g,r=yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let p=a-o;switch(h=u<=.5?p/(a+o):p/(2-a-o),a){case i:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-i)/p+2;break;case r:c=(i-s)/p+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Wt){Pt.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,s=yn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Gr);let i=fo(Li.h,Gr.h,t),s=fo(Li.s,Gr.s,t),r=fo(Li.l,Gr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Qe;Qe.NAMES=jh;var Ff=0,Si=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=ks,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vo,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zo&&(i.blendSrc=this.blendSrc),this.blendDst!==Vo&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==oa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zt=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new se,Hr=new De,_n=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vc&&(e.usage=this.usage),e}};var xa=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var va=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Bf=0,Un=new $t,Co=new fn,xs=new se,Cn=new Mi,tr=new Mi,rn=new se,dn=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?va:xa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new bt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Et(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new se,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Cn.min,tr.min),Cn.expandByPoint(rn),rn.addVectors(Cn.max,tr.max),Cn.expandByPoint(rn)):(Cn.expandByPoint(tr.min),Cn.expandByPoint(tr.max))}Cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)rn.fromBufferAttribute(o,h),c&&(xs.fromBufferAttribute(e,h),rn.add(xs)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,h=[],u=[];for(let _=0;_<o;_++)h[_]=new se,u[_]=new se;let p=new se,m=new se,g=new se,S=new De,C=new De,x=new De,y=new se,w=new se;function A(_,q,Z){p.fromArray(s,_*3),m.fromArray(s,q*3),g.fromArray(s,Z*3),S.fromArray(a,_*2),C.fromArray(a,q*2),x.fromArray(a,Z*2),m.sub(p),g.sub(p),C.sub(S),x.sub(S);let me=1/(C.x*x.y-x.x*C.y);isFinite(me)&&(y.copy(m).multiplyScalar(x.y).addScaledVector(g,-C.y).multiplyScalar(me),w.copy(g).multiplyScalar(C.x).addScaledVector(m,-x.x).multiplyScalar(me),h[_].add(y),h[q].add(y),h[Z].add(y),u[_].add(w),u[q].add(w),u[Z].add(w))}let G=this.groups;G.length===0&&(G=[{start:0,count:i.length}]);for(let _=0,q=G.length;_<q;++_){let Z=G[_],me=Z.start,l=Z.count;for(let P=me,N=me+l;P<N;P+=3)A(i[P+0],i[P+1],i[P+2])}let L=new se,B=new se,z=new se,Q=new se;function I(_){z.fromArray(r,_*3),Q.copy(z);let q=h[_];L.copy(q),L.sub(z.multiplyScalar(z.dot(q))).normalize(),B.crossVectors(Q,q);let me=B.dot(u[_])<0?-1:1;c[_*4]=L.x,c[_*4+1]=L.y,c[_*4+2]=L.z,c[_*4+3]=me}for(let _=0,q=G.length;_<q;++_){let Z=G[_],me=Z.start,l=Z.count;for(let P=me,N=me+l;P<N;P+=3)I(i[P+0]),I(i[P+1]),I(i[P+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,g=i.count;m<g;m++)i.setXYZ(m,0,0,0);let s=new se,r=new se,a=new se,o=new se,c=new se,h=new se,u=new se,p=new se;if(e)for(let m=0,g=e.count;m<g;m+=3){let S=e.getX(m+0),C=e.getX(m+1),x=e.getX(m+2);s.fromBufferAttribute(t,S),r.fromBufferAttribute(t,C),a.fromBufferAttribute(t,x),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(i,S),c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,x),o.add(u),c.add(u),h.add(u),i.setXYZ(S,o.x,o.y,o.z),i.setXYZ(C,c.x,c.y,c.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let m=0,g=t.count;m<g;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,c){let h=o.array,u=o.itemSize,p=o.normalized,m=new h.constructor(c.length*u),g=0,S=0;for(let C=0,x=c.length;C<x;C++){o.isInterleavedBufferAttribute?g=c[C]*o.data.stride+o.offset:g=c[C]*u;for(let y=0;y<u;y++)m[S++]=h[g++]}return new _n(m,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=e(c,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,p=h.length;u<p;u++){let m=h[u],g=e(m,i);c.push(g)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let p=0,m=h.length;p<m;p++){let g=h[p];u.push(g.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],p=r[h];for(let m=0,g=p.length;m<g;m++)u.push(p[m].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new $t,Wi=new Zo,Wr=new Ki,nh=new se,vs=new se,bs=new se,Ms=new se,Ro=new se,Xr=new se,qr=new De,$r=new De,Yr=new De,ih=new se,sh=new se,rh=new se,jr=new se,Zr=new se,Gt=class extends fn{constructor(e=new dn,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=o[c],p=r[c];u!==0&&(Ro.fromBufferAttribute(p,e),a?Xr.addScaledVector(Ro,u):Xr.addScaledVector(Ro.sub(t),u))}t.add(Xr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(Wr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Wr,nh)===null||Wi.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(th),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,m=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,C=m.length;S<C;S++){let x=m[S],y=a[x.materialIndex],w=Math.max(x.start,g.start),A=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let G=w,L=A;G<L;G+=3){let B=o.getX(G),z=o.getX(G+1),Q=o.getX(G+2);s=Jr(this,y,e,i,h,u,p,B,z,Q),s&&(s.faceIndex=Math.floor(G/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let S=Math.max(0,g.start),C=Math.min(o.count,g.start+g.count);for(let x=S,y=C;x<y;x+=3){let w=o.getX(x),A=o.getX(x+1),G=o.getX(x+2);s=Jr(this,a,e,i,h,u,p,w,A,G),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let S=0,C=m.length;S<C;S++){let x=m[S],y=a[x.materialIndex],w=Math.max(x.start,g.start),A=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let G=w,L=A;G<L;G+=3){let B=G,z=G+1,Q=G+2;s=Jr(this,y,e,i,h,u,p,B,z,Q),s&&(s.faceIndex=Math.floor(G/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let S=Math.max(0,g.start),C=Math.min(c.count,g.start+g.count);for(let x=S,y=C;x<y;x+=3){let w=x,A=x+1,G=x+2;s=Jr(this,a,e,i,h,u,p,w,A,G),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function zf(n,e,t,i,s,r,a,o){let c;if(e.side===Tn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Fi,o),c===null)return null;Zr.copy(o),Zr.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Zr);return h<t.near||h>t.far?null:{distance:h,point:Zr.clone(),object:n}}function Jr(n,e,t,i,s,r,a,o,c,h){n.getVertexPosition(o,vs),n.getVertexPosition(c,bs),n.getVertexPosition(h,Ms);let u=zf(n,e,t,i,vs,bs,Ms,jr);if(u){s&&(qr.fromBufferAttribute(s,o),$r.fromBufferAttribute(s,c),Yr.fromBufferAttribute(s,h),u.uv=As.getInterpolation(jr,vs,bs,Ms,qr,$r,Yr,new De)),r&&(qr.fromBufferAttribute(r,o),$r.fromBufferAttribute(r,c),Yr.fromBufferAttribute(r,h),u.uv1=As.getInterpolation(jr,vs,bs,Ms,qr,$r,Yr,new De),u.uv2=u.uv1),a&&(ih.fromBufferAttribute(a,o),sh.fromBufferAttribute(a,c),rh.fromBufferAttribute(a,h),u.normal=As.getInterpolation(jr,vs,bs,Ms,ih,sh,rh,new se),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:c,c:h,normal:new se,materialIndex:0};As.getNormal(vs,bs,Ms,p.normal),u.face=p}return u}var ni=class n extends dn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],p=[],m=0,g=0;S("z","y","x",-1,-1,i,t,e,a,r,0),S("z","y","x",1,-1,i,t,-e,a,r,1),S("x","z","y",1,1,e,i,t,s,a,2),S("x","z","y",1,-1,e,i,-t,s,a,3),S("x","y","z",1,-1,e,t,i,s,r,4),S("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(p,2));function S(C,x,y,w,A,G,L,B,z,Q,I){let _=G/z,q=L/Q,Z=G/2,me=L/2,l=B/2,P=z+1,N=Q+1,j=0,R=0,v=new se;for(let T=0;T<N;T++){let U=T*q-me;for(let te=0;te<P;te++){let J=te*_-Z;v[C]=J*w,v[x]=U*A,v[y]=l,h.push(v.x,v.y,v.z),v[C]=0,v[x]=0,v[y]=B>0?1:-1,u.push(v.x,v.y,v.z),p.push(te/z),p.push(1-T/Q),j+=1}}for(let T=0;T<Q;T++)for(let U=0;U<z;U++){let te=m+U+P*T,J=m+U+P*(T+1),ie=m+(U+1)+P*(T+1),ue=m+(U+1)+P*T;c.push(te,J,ue),c.push(J,ie,ue),R+=6}o.addGroup(g,R,I),g+=R,m+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=Os(n[t]);for(let s in i)e[s]=i[s]}return e}function Vf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zh(n){return n.getRenderTarget()===null?n.outputColorSpace:Pt.workingColorSpace}var Gf={clone:Os,merge:Mn},Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ba=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Sn=class extends ba{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/h,s*=a.width/c,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=-90,ws=1,Jo=class extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Ss,ws,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Ss,ws,e,t);r.layers=this.layers,this.add(r);let a=new Sn(Ss,ws,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Ss,ws,e,t);o.layers=this.layers,this.add(o);let c=new Sn(Ss,ws,e,t);c.layers=this.layers,this.add(c);let h=new Sn(Ss,ws,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let h of t)this.remove(h);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let C=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=C,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(p,m,g),e.xr.enabled=S,i.texture.needsPMREMUpdate=!0}},Ma=class extends Rn{constructor(e,t,i,s,r,a,o,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:Us,super(e,t,i,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ji?Wt:Nn),this.texture=new Ma(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ni(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Di});r.uniforms.tEquirect.value=t;let a=new Gt(s,r),o=t.minFilter;return t.minFilter===cr&&(t.minFilter=Dn),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Po=new se,Xf=new se,qf=new bt,Wn=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Po.subVectors(i,t).cross(Xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Po),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qf.getNormalMatrix(e),s=this.coplanarPoint(Po).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Ki,Kr=new se,fr=class{constructor(e=new Wn,t=new Wn,i=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],u=s[5],p=s[6],m=s[7],g=s[8],S=s[9],C=s[10],x=s[11],y=s[12],w=s[13],A=s[14],G=s[15];if(i[0].setComponents(c-r,m-h,x-g,G-y).normalize(),i[1].setComponents(c+r,m+h,x+g,G+y).normalize(),i[2].setComponents(c+a,m+u,x+S,G+w).normalize(),i[3].setComponents(c-a,m-u,x-S,G-w).normalize(),i[4].setComponents(c-o,m-p,x-C,G-A).normalize(),t===xi)i[5].setComponents(c+o,m+p,x+C,G+A).normalize();else if(t===da)i[5].setComponents(o,p,C,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Kr.x=s.normal.x>0?e.max.x:e.min.x,Kr.y=s.normal.y>0?e.max.y:e.min.y,Kr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $f(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,u){let p=h.array,m=h.usage,g=p.byteLength,S=n.createBuffer();n.bindBuffer(u,S),n.bufferData(u,p,m),h.onUploadCallback();let C;if(p instanceof Float32Array)C=n.FLOAT;else if(p instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)C=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else C=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)C=n.SHORT;else if(p instanceof Uint32Array)C=n.UNSIGNED_INT;else if(p instanceof Int32Array)C=n.INT;else if(p instanceof Int8Array)C=n.BYTE;else if(p instanceof Uint8Array)C=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)C=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:C,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:g}}function r(h,u,p){let m=u.array,g=u._updateRange,S=u.updateRanges;if(n.bindBuffer(p,h),g.count===-1&&S.length===0&&n.bufferSubData(p,0,m),S.length!==0){for(let C=0,x=S.length;C<x;C++){let y=S[C];t?n.bufferSubData(p,y.start*m.BYTES_PER_ELEMENT,m,y.start,y.count):n.bufferSubData(p,y.start*m.BYTES_PER_ELEMENT,m.subarray(y.start,y.start+y.count))}u.clearUpdateRanges()}g.count!==-1&&(t?n.bufferSubData(p,g.offset*m.BYTES_PER_ELEMENT,m,g.offset,g.count):n.bufferSubData(p,g.offset*m.BYTES_PER_ELEMENT,m.subarray(g.offset,g.offset+g.count)),g.count=-1),u.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);u&&(n.deleteBuffer(u.buffer),i.delete(h))}function c(h,u){if(h.isGLBufferAttribute){let m=i.get(h);(!m||m.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let p=i.get(h);if(p===void 0)i.set(h,s(h,u));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,u),p.version=h.version}}return{get:a,remove:o,update:c}}var wi=class n extends dn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),h=o+1,u=c+1,p=e/o,m=t/c,g=[],S=[],C=[],x=[];for(let y=0;y<u;y++){let w=y*m-a;for(let A=0;A<h;A++){let G=A*p-r;S.push(G,-w,0),C.push(0,0,1),x.push(A/o),x.push(1-y/c)}}for(let y=0;y<c;y++)for(let w=0;w<o;w++){let A=w+h*y,G=w+h*(y+1),L=w+1+h*(y+1),B=w+1+h*y;g.push(A,G,B),g.push(G,L,B)}this.setIndex(g),this.setAttribute("position",new Et(S,3)),this.setAttribute("normal",new Et(C,3)),this.setAttribute("uv",new Et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ed=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ad=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,od=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ld=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,yd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_d=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Td=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Ed=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$d=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,cp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Lp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Np=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,em=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,tm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,nm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,am=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,om=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,lm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,pm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_m=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Mm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Tm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Em=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_t={alphahash_fragment:Yf,alphahash_pars_fragment:jf,alphamap_fragment:Zf,alphamap_pars_fragment:Jf,alphatest_fragment:Kf,alphatest_pars_fragment:Qf,aomap_fragment:ed,aomap_pars_fragment:td,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:sd,beginnormal_vertex:rd,bsdfs:ad,iridescence_fragment:od,bumpmap_pars_fragment:ld,clipping_planes_fragment:cd,clipping_planes_pars_fragment:hd,clipping_planes_pars_vertex:ud,clipping_planes_vertex:fd,color_fragment:dd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:yd,cube_uv_reflection_fragment:_d,defaultnormal_vertex:xd,displacementmap_pars_vertex:vd,displacementmap_vertex:bd,emissivemap_fragment:Md,emissivemap_pars_fragment:Sd,colorspace_fragment:wd,colorspace_pars_fragment:Td,envmap_fragment:Ed,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Cd,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:Vd,envmap_vertex:Pd,fog_vertex:kd,fog_pars_vertex:Ld,fog_fragment:Id,fog_pars_fragment:Ud,gradientmap_pars_fragment:Dd,lightmap_fragment:Nd,lightmap_pars_fragment:Od,lights_lambert_fragment:Fd,lights_lambert_pars_fragment:Bd,lights_pars_begin:zd,lights_toon_fragment:Gd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Wd,lights_phong_pars_fragment:Xd,lights_physical_fragment:qd,lights_physical_pars_fragment:$d,lights_fragment_begin:Yd,lights_fragment_maps:jd,lights_fragment_end:Zd,logdepthbuf_fragment:Jd,logdepthbuf_pars_fragment:Kd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:ep,map_fragment:tp,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphcolor_vertex:op,morphnormal_vertex:lp,morphtarget_pars_vertex:cp,morphtarget_vertex:hp,normal_fragment_begin:up,normal_fragment_maps:fp,normal_pars_fragment:dp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:yp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:xp,iridescence_pars_fragment:vp,opaque_fragment:bp,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:wp,dithering_fragment:Tp,dithering_pars_fragment:Ep,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Pp,shadowmap_vertex:kp,shadowmask_pars_fragment:Lp,skinbase_vertex:Ip,skinning_pars_vertex:Up,skinning_vertex:Dp,skinnormal_vertex:Np,specularmap_fragment:Op,specularmap_pars_fragment:Fp,tonemapping_fragment:Bp,tonemapping_pars_fragment:zp,transmission_fragment:Vp,transmission_pars_fragment:Gp,uv_pars_fragment:Hp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:qp,background_vert:$p,background_frag:Yp,backgroundCube_vert:jp,backgroundCube_frag:Zp,cube_vert:Jp,cube_frag:Kp,depth_vert:Qp,depth_frag:em,distanceRGBA_vert:tm,distanceRGBA_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:am,meshbasic_vert:om,meshbasic_frag:lm,meshlambert_vert:cm,meshlambert_frag:hm,meshmatcap_vert:um,meshmatcap_frag:fm,meshnormal_vert:dm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:ym,meshphysical_frag:_m,meshtoon_vert:xm,meshtoon_frag:vm,points_vert:bm,points_frag:Mm,shadow_vert:Sm,shadow_frag:wm,sprite_vert:Tm,sprite_frag:Em},Ve={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},ti={basic:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Mn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Mn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Mn([Ve.points,Ve.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Mn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Mn([Ve.common,Ve.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Mn([Ve.sprite,Ve.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Mn([Ve.common,Ve.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Mn([Ve.lights,Ve.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};ti.physical={uniforms:Mn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Qr={r:0,b:0,g:0};function Am(n,e,t,i,s,r,a){let o=new Qe(0),c=r===!0?0:1,h,u,p=null,m=0,g=null;function S(x,y){let w=!1,A=y.isScene===!0?y.background:null;A&&A.isTexture&&(A=(y.backgroundBlurriness>0?t:e).get(A)),A===null?C(o,c):A&&A.isColor&&(C(A,1),w=!0);let G=n.xr.getEnvironmentBlendMode();G==="additive"?i.buffers.color.setClear(0,0,0,1,a):G==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),A&&(A.isCubeTexture||A.mapping===za)?(u===void 0&&(u=new Gt(new ni(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Os(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,B,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=Pt.getTransfer(A.colorSpace)!==Ot,(p!==A||m!==A.version||g!==n.toneMapping)&&(u.material.needsUpdate=!0,p=A,m=A.version,g=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new Gt(new wi(2,2),new Yn({name:"BackgroundMaterial",uniforms:Os(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Pt.getTransfer(A.colorSpace)!==Ot,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(p!==A||m!==A.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,p=A,m=A.version,g=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function C(x,y){x.getRGB(Qr,Zh(n)),i.buffers.color.setClear(Qr.r,Qr.g,Qr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),c=y,C(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,C(o,c)},render:S}}function Cm(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=x(null),h=c,u=!1;function p(l,P,N,j,R){let v=!1;if(a){let T=C(j,N,P);h!==T&&(h=T,g(h.object)),v=y(l,j,N,R),v&&w(l,j,N,R)}else{let T=P.wireframe===!0;(h.geometry!==j.id||h.program!==N.id||h.wireframe!==T)&&(h.geometry=j.id,h.program=N.id,h.wireframe=T,v=!0)}R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(v||u)&&(u=!1,Q(l,P,N,j),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function m(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function g(l){return i.isWebGL2?n.bindVertexArray(l):r.bindVertexArrayOES(l)}function S(l){return i.isWebGL2?n.deleteVertexArray(l):r.deleteVertexArrayOES(l)}function C(l,P,N){let j=N.wireframe===!0,R=o[l.id];R===void 0&&(R={},o[l.id]=R);let v=R[P.id];v===void 0&&(v={},R[P.id]=v);let T=v[j];return T===void 0&&(T=x(m()),v[j]=T),T}function x(l){let P=[],N=[],j=[];for(let R=0;R<s;R++)P[R]=0,N[R]=0,j[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:j,object:l,attributes:{},index:null}}function y(l,P,N,j){let R=h.attributes,v=P.attributes,T=0,U=N.getAttributes();for(let te in U)if(U[te].location>=0){let ie=R[te],ue=v[te];if(ue===void 0&&(te==="instanceMatrix"&&l.instanceMatrix&&(ue=l.instanceMatrix),te==="instanceColor"&&l.instanceColor&&(ue=l.instanceColor)),ie===void 0||ie.attribute!==ue||ue&&ie.data!==ue.data)return!0;T++}return h.attributesNum!==T||h.index!==j}function w(l,P,N,j){let R={},v=P.attributes,T=0,U=N.getAttributes();for(let te in U)if(U[te].location>=0){let ie=v[te];ie===void 0&&(te==="instanceMatrix"&&l.instanceMatrix&&(ie=l.instanceMatrix),te==="instanceColor"&&l.instanceColor&&(ie=l.instanceColor));let ue={};ue.attribute=ie,ie&&ie.data&&(ue.data=ie.data),R[te]=ue,T++}h.attributes=R,h.attributesNum=T,h.index=j}function A(){let l=h.newAttributes;for(let P=0,N=l.length;P<N;P++)l[P]=0}function G(l){L(l,0)}function L(l,P){let N=h.newAttributes,j=h.enabledAttributes,R=h.attributeDivisors;N[l]=1,j[l]===0&&(n.enableVertexAttribArray(l),j[l]=1),R[l]!==P&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](l,P),R[l]=P)}function B(){let l=h.newAttributes,P=h.enabledAttributes;for(let N=0,j=P.length;N<j;N++)P[N]!==l[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function z(l,P,N,j,R,v,T){T===!0?n.vertexAttribIPointer(l,P,N,R,v):n.vertexAttribPointer(l,P,N,j,R,v)}function Q(l,P,N,j){if(i.isWebGL2===!1&&(l.isInstancedMesh||j.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;A();let R=j.attributes,v=N.getAttributes(),T=P.defaultAttributeValues;for(let U in v){let te=v[U];if(te.location>=0){let J=R[U];if(J===void 0&&(U==="instanceMatrix"&&l.instanceMatrix&&(J=l.instanceMatrix),U==="instanceColor"&&l.instanceColor&&(J=l.instanceColor)),J!==void 0){let ie=J.normalized,ue=J.itemSize,Se=t.get(J);if(Se===void 0)continue;let Ae=Se.buffer,ke=Se.type,qe=Se.bytesPerElement,Re=i.isWebGL2===!0&&(ke===n.INT||ke===n.UNSIGNED_INT||J.gpuType===Bh);if(J.isInterleavedBufferAttribute){let $e=J.data,K=$e.stride,Pe=J.offset;if($e.isInstancedInterleavedBuffer){for(let de=0;de<te.locationSize;de++)L(te.location+de,$e.meshPerAttribute);l.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=$e.meshPerAttribute*$e.count)}else for(let de=0;de<te.locationSize;de++)G(te.location+de);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let de=0;de<te.locationSize;de++)z(te.location+de,ue/te.locationSize,ke,ie,K*qe,(Pe+ue/te.locationSize*de)*qe,Re)}else{if(J.isInstancedBufferAttribute){for(let $e=0;$e<te.locationSize;$e++)L(te.location+$e,J.meshPerAttribute);l.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let $e=0;$e<te.locationSize;$e++)G(te.location+$e);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let $e=0;$e<te.locationSize;$e++)z(te.location+$e,ue/te.locationSize,ke,ie,ue*qe,ue/te.locationSize*$e*qe,Re)}}else if(T!==void 0){let ie=T[U];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(te.location,ie);break;case 3:n.vertexAttrib3fv(te.location,ie);break;case 4:n.vertexAttrib4fv(te.location,ie);break;default:n.vertexAttrib1fv(te.location,ie)}}}}B()}function I(){Z();for(let l in o){let P=o[l];for(let N in P){let j=P[N];for(let R in j)S(j[R].object),delete j[R];delete P[N]}delete o[l]}}function _(l){if(o[l.id]===void 0)return;let P=o[l.id];for(let N in P){let j=P[N];for(let R in j)S(j[R].object),delete j[R];delete P[N]}delete o[l.id]}function q(l){for(let P in o){let N=o[P];if(N[l.id]===void 0)continue;let j=N[l.id];for(let R in j)S(j[R].object),delete j[R];delete N[l.id]}}function Z(){me(),u=!0,h!==c&&(h=c,g(h.object))}function me(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:p,reset:Z,resetDefaultState:me,dispose:I,releaseStatesOfGeometry:_,releaseStatesOfProgram:q,initAttributes:A,enableAttribute:G,disableUnusedAttributes:B}}function Rm(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,p){n.drawArrays(r,u,p),t.update(p,r,1)}function c(u,p,m){if(m===0)return;let g,S;if(s)g=n,S="drawArraysInstanced";else if(g=e.get("ANGLE_instanced_arrays"),S="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[S](r,u,p,m),t.update(p,r,m)}function h(u,p,m){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let S=0;S<m;S++)this.render(u[S],p[S]);else{g.multiDrawArraysWEBGL(r,u,0,p,0,m);let S=0;for(let C=0;C<m;C++)S+=p[C];t.update(S,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Pm(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let z=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),S=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),C=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,G=a||e.has("OES_texture_float"),L=A&&G,B=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:S,maxAttributes:C,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:w,vertexTextures:A,floatFragmentTextures:G,floatVertexTextures:L,maxSamples:B}}function km(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Wn,o=new bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let g=p.length!==0||m||i!==0||s;return s=m,i=p.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){t=u(p,m,0)},this.setState=function(p,m,g){let S=p.clippingPlanes,C=p.clipIntersection,x=p.clipShadows,y=n.get(p);if(!s||S===null||S.length===0||r&&!x)r?u(null):h();else{let w=r?0:i,A=w*4,G=y.clippingState||null;c.value=G,G=u(S,m,A,g);for(let L=0;L!==A;++L)G[L]=t[L];y.clippingState=G,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=w}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,m,g,S){let C=p!==null?p.length:0,x=null;if(C!==0){if(x=c.value,S!==!0||x===null){let y=g+C*4,w=m.matrixWorldInverse;o.getNormalMatrix(w),(x===null||x.length<y)&&(x=new Float32Array(y));for(let A=0,G=g;A!==C;++A,G+=4)a.copy(p[A]).applyMatrix4(w,o),a.normal.toArray(x,G),x[G+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,x}}function Lm(n){let e=new WeakMap;function t(a,o){return o===Go?a.mapping=Us:o===Ho&&(a.mapping=Ds),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Go||o===Ho)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Ko(c.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Sa=class extends ba{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cs=4,ah=[.125,.215,.35,.446,.526,.582],Yi=20,ko=new Sa,oh=new Qe,Lo=null,Io=0,Uo=0,qi=(1+Math.sqrt(5))/2,Ts=1/qi,lh=[new se(1,1,1),new se(-1,1,1),new se(1,1,-1),new se(-1,1,-1),new se(0,qi,Ts),new se(0,qi,-Ts),new se(Ts,0,qi),new se(-Ts,0,qi),new se(qi,Ts,0),new se(-qi,Ts,0)],Fs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Io,Uo),e.scissorTest=!1,ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Us||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:hr,format:qn,colorSpace:vi,depthBuffer:!1},s=ch(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Im(r)),this._blurMaterial=Um(r,e,t)}return s}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,ko)}_sceneToCubeUV(e,t,i,s){let o=new Sn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,m=u.toneMapping;u.getClearColor(oh),u.toneMapping=Ni,u.autoClear=!1;let g=new Zt({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),S=new Gt(new ni,g),C=!1,x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,C=!0):(g.color.copy(oh),C=!0);for(let y=0;y<6;y++){let w=y%3;w===0?(o.up.set(0,c[y],0),o.lookAt(h[y],0,0)):w===1?(o.up.set(0,0,c[y]),o.lookAt(0,h[y],0)):(o.up.set(0,c[y],0),o.lookAt(0,0,h[y]));let A=this._cubeSize;ea(s,w*A,y>2?A:0,A,A),u.setRenderTarget(s),C&&u.render(S,o),u.render(e,o)}S.geometry.dispose(),S.material.dispose(),u.toneMapping=m,u.autoClear=p,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Us||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ea(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,ko)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lh[(s-1)%lh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new Gt(this._lodPlanes[s],h),m=h.uniforms,g=this._sizeLods[i]-1,S=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Yi-1),C=r/S,x=isFinite(r)?1+Math.floor(u*C):Yi;x>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Yi}`);let y=[],w=0;for(let z=0;z<Yi;++z){let Q=z/C,I=Math.exp(-Q*Q/2);y.push(I),z===0?w+=I:z<x&&(w+=2*I)}for(let z=0;z<y.length;z++)y[z]=y[z]/w;m.envMap.value=e.texture,m.samples.value=x,m.weights.value=y,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:A}=this;m.dTheta.value=S,m.mipInt.value=A-i;let G=this._sizeLods[s],L=3*G*(s>A-Cs?s-A+Cs:0),B=4*(this._cubeSize-G);ea(t,L,B,3*G,2*G),c.setRenderTarget(t),c.render(p,ko)}};function Im(n){let e=[],t=[],i=[],s=n,r=n-Cs+1+ah.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Cs?c=ah[a-n+Cs-1]:a===0&&(c=0),i.push(c);let h=1/(o-2),u=-h,p=1+h,m=[u,u,p,u,p,p,u,u,p,p,u,p],g=6,S=6,C=3,x=2,y=1,w=new Float32Array(C*S*g),A=new Float32Array(x*S*g),G=new Float32Array(y*S*g);for(let B=0;B<g;B++){let z=B%3*2/3-1,Q=B>2?0:-1,I=[z,Q,0,z+2/3,Q,0,z+2/3,Q+1,0,z,Q,0,z+2/3,Q+1,0,z,Q+1,0];w.set(I,C*S*B),A.set(m,x*S*B);let _=[B,B,B,B,B,B];G.set(_,y*S*B)}let L=new dn;L.setAttribute("position",new _n(w,C)),L.setAttribute("uv",new _n(A,x)),L.setAttribute("faceIndex",new _n(G,y)),e.push(L),s>Cs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ch(n,e,t){let i=new bi(n,e,t);return i.texture.mapping=za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ea(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Um(n,e,t){let i=new Float32Array(Yi),s=new se(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function hh(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function uh(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Il(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Dm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,h=c===Go||c===Ho,u=c===Us||c===Ds;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let p=e.get(o);return t===null&&(t=new Fs(n)),p=h?t.fromEquirectangular(o,p):t.fromCubemap(o,p),e.set(o,p),p.texture}else{if(e.has(o))return e.get(o).texture;{let p=o.image;if(h&&p&&p.height>0||u&&p&&s(p)){t===null&&(t=new Fs(n));let m=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,m),o.addEventListener("dispose",r),m.texture}else return null}}}return o}function s(o){let c=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Nm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Om(n,e,t,i){let s={},r=new WeakMap;function a(p){let m=p.target;m.index!==null&&e.remove(m.index);for(let S in m.attributes)e.remove(m.attributes[S]);for(let S in m.morphAttributes){let C=m.morphAttributes[S];for(let x=0,y=C.length;x<y;x++)e.remove(C[x])}m.removeEventListener("dispose",a),delete s[m.id];let g=r.get(m);g&&(e.remove(g),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(p,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,t.memory.geometries++),m}function c(p){let m=p.attributes;for(let S in m)e.update(m[S],n.ARRAY_BUFFER);let g=p.morphAttributes;for(let S in g){let C=g[S];for(let x=0,y=C.length;x<y;x++)e.update(C[x],n.ARRAY_BUFFER)}}function h(p){let m=[],g=p.index,S=p.attributes.position,C=0;if(g!==null){let w=g.array;C=g.version;for(let A=0,G=w.length;A<G;A+=3){let L=w[A+0],B=w[A+1],z=w[A+2];m.push(L,B,B,z,z,L)}}else if(S!==void 0){let w=S.array;C=S.version;for(let A=0,G=w.length/3-1;A<G;A+=3){let L=A+0,B=A+1,z=A+2;m.push(L,B,B,z,z,L)}}else return;let x=new(Yh(m)?va:xa)(m,1);x.version=C;let y=r.get(p);y&&e.remove(y),r.set(p,x)}function u(p){let m=r.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&h(p)}else h(p);return r.get(p)}return{get:o,update:c,getWireframeAttribute:u}}function Fm(n,e,t,i){let s=i.isWebGL2,r;function a(g){r=g}let o,c;function h(g){o=g.type,c=g.bytesPerElement}function u(g,S){n.drawElements(r,S,o,g*c),t.update(S,r,1)}function p(g,S,C){if(C===0)return;let x,y;if(s)x=n,y="drawElementsInstanced";else if(x=e.get("ANGLE_instanced_arrays"),y="drawElementsInstancedANGLE",x===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[y](r,S,o,g*c,C),t.update(S,r,C)}function m(g,S,C){if(C===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<C;y++)this.render(g[y]/c,S[y]);else{x.multiDrawElementsWEBGL(r,S,0,o,g,0,C);let y=0;for(let w=0;w<C;w++)y+=S[w];t.update(y,r,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=p,this.renderMultiDraw=m}function Bm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zm(n,e){return n[0]-e[0]}function Vm(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Gm(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Xt,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function c(h,u,p){let m=h.morphTargetInfluences;if(e.isWebGL2===!0){let g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,S=g!==void 0?g.length:0,C=r.get(u);if(C===void 0||C.count!==S){let l=function(){Z.dispose(),r.delete(u),u.removeEventListener("dispose",l)};C!==void 0&&C.texture.dispose();let w=u.morphAttributes.position!==void 0,A=u.morphAttributes.normal!==void 0,G=u.morphAttributes.color!==void 0,L=u.morphAttributes.position||[],B=u.morphAttributes.normal||[],z=u.morphAttributes.color||[],Q=0;w===!0&&(Q=1),A===!0&&(Q=2),G===!0&&(Q=3);let I=u.attributes.position.count*Q,_=1;I>e.maxTextureSize&&(_=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let q=new Float32Array(I*_*4*S),Z=new ga(q,I,_,S);Z.type=Ui,Z.needsUpdate=!0;let me=Q*4;for(let P=0;P<S;P++){let N=L[P],j=B[P],R=z[P],v=I*_*4*P;for(let T=0;T<N.count;T++){let U=T*me;w===!0&&(a.fromBufferAttribute(N,T),q[v+U+0]=a.x,q[v+U+1]=a.y,q[v+U+2]=a.z,q[v+U+3]=0),A===!0&&(a.fromBufferAttribute(j,T),q[v+U+4]=a.x,q[v+U+5]=a.y,q[v+U+6]=a.z,q[v+U+7]=0),G===!0&&(a.fromBufferAttribute(R,T),q[v+U+8]=a.x,q[v+U+9]=a.y,q[v+U+10]=a.z,q[v+U+11]=R.itemSize===4?a.w:1)}}C={count:S,texture:Z,size:new De(I,_)},r.set(u,C),u.addEventListener("dispose",l)}let x=0;for(let w=0;w<m.length;w++)x+=m[w];let y=u.morphTargetsRelative?1:1-x;p.getUniforms().setValue(n,"morphTargetBaseInfluence",y),p.getUniforms().setValue(n,"morphTargetInfluences",m),p.getUniforms().setValue(n,"morphTargetsTexture",C.texture,t),p.getUniforms().setValue(n,"morphTargetsTextureSize",C.size)}else{let g=m===void 0?0:m.length,S=i[u.id];if(S===void 0||S.length!==g){S=[];for(let A=0;A<g;A++)S[A]=[A,0];i[u.id]=S}for(let A=0;A<g;A++){let G=S[A];G[0]=A,G[1]=m[A]}S.sort(Vm);for(let A=0;A<8;A++)A<g&&S[A][1]?(o[A][0]=S[A][0],o[A][1]=S[A][1]):(o[A][0]=Number.MAX_SAFE_INTEGER,o[A][1]=0);o.sort(zm);let C=u.morphAttributes.position,x=u.morphAttributes.normal,y=0;for(let A=0;A<8;A++){let G=o[A],L=G[0],B=G[1];L!==Number.MAX_SAFE_INTEGER&&B?(C&&u.getAttribute("morphTarget"+A)!==C[L]&&u.setAttribute("morphTarget"+A,C[L]),x&&u.getAttribute("morphNormal"+A)!==x[L]&&u.setAttribute("morphNormal"+A,x[L]),s[A]=B,y+=B):(C&&u.hasAttribute("morphTarget"+A)===!0&&u.deleteAttribute("morphTarget"+A),x&&u.hasAttribute("morphNormal"+A)===!0&&u.deleteAttribute("morphNormal"+A),s[A]=0)}let w=u.morphTargetsRelative?1:1-y;p.getUniforms().setValue(n,"morphTargetBaseInfluence",w),p.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function Hm(n,e,t,i){let s=new WeakMap;function r(c){let h=i.render.frame,u=c.geometry,p=e.get(c,u);if(s.get(p)!==h&&(e.update(p),s.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return p}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var wa=class extends Rn{constructor(e,t,i,s,r,a,o,c,h,u){if(u=u!==void 0?u:Zi,u!==Zi&&u!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Zi&&(i=Ii),i===void 0&&u===Ns&&(i=ji),super(null,s,r,a,o,c,u,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kh=new Rn,Qh=new wa(1,1);Qh.compareFunction=$h;var eu=new ga,tu=new jo,nu=new Ma,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Ws(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ga(n,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function $m(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Ym(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;gh.set(i),n.uniformMatrix2fv(this.addr,!1,gh),nn(t,i)}}function jm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;mh.set(i),n.uniformMatrix3fv(this.addr,!1,mh),nn(t,i)}}function Zm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;ph.set(i),n.uniformMatrix4fv(this.addr,!1,ph),nn(t,i)}}function Jm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Km(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function Qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function t0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function i0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function s0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function r0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Qh:Kh;t.setTexture2D(e||r,s)}function a0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tu,s)}function o0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||nu,s)}function l0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||eu,s)}function c0(n){switch(n){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return $m;case 35674:return Ym;case 35675:return jm;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Km;case 35668:case 35672:return Qm;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(n,e){n.uniform1fv(this.addr,e)}function u0(n,e){let t=Ws(e,this.size,2);n.uniform2fv(this.addr,t)}function f0(n,e){let t=Ws(e,this.size,3);n.uniform3fv(this.addr,t)}function d0(n,e){let t=Ws(e,this.size,4);n.uniform4fv(this.addr,t)}function p0(n,e){let t=Ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m0(n,e){let t=Ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g0(n,e){let t=Ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y0(n,e){n.uniform1iv(this.addr,e)}function _0(n,e){n.uniform2iv(this.addr,e)}function x0(n,e){n.uniform3iv(this.addr,e)}function v0(n,e){n.uniform4iv(this.addr,e)}function b0(n,e){n.uniform1uiv(this.addr,e)}function M0(n,e){n.uniform2uiv(this.addr,e)}function S0(n,e){n.uniform3uiv(this.addr,e)}function w0(n,e){n.uniform4uiv(this.addr,e)}function T0(n,e,t){let i=this.cache,s=e.length,r=Ga(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kh,r[a])}function E0(n,e,t){let i=this.cache,s=e.length,r=Ga(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tu,r[a])}function A0(n,e,t){let i=this.cache,s=e.length,r=Ga(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||nu,r[a])}function C0(n,e,t){let i=this.cache,s=e.length,r=Ga(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||eu,r[a])}function R0(n){switch(n){case 5126:return h0;case 35664:return u0;case 35665:return f0;case 35666:return d0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return y0;case 35667:case 35671:return _0;case 35668:case 35672:return x0;case 35669:case 35673:return v0;case 5125:return b0;case 36294:return M0;case 36295:return S0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return C0}}var Qo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c0(t.type)}},el=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R0(t.type)}},tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Do=/(\w+)(\])?(\[|\.)?/g;function yh(n,e){n.seq.push(e),n.map[e.id]=e}function P0(n,e,t){let i=n.name,s=i.length;for(Do.lastIndex=0;;){let r=Do.exec(i),a=Do.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){yh(t,h===void 0?new Qo(o,n,e):new el(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new tl(o),yh(t,p)),t=p}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);P0(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function _h(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var k0=37297,L0=0;function I0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function U0(n){let e=Pt.getPrimaries(Pt.workingColorSpace),t=Pt.getPrimaries(n),i;switch(e===t?i="":e===fa&&t===ua?i="LinearDisplayP3ToLinearSRGB":e===ua&&t===fa&&(i="LinearSRGBToLinearDisplayP3"),n){case vi:case Va:return[i,"LinearTransferOETF"];case Wt:case Ll:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function xh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+I0(n.getShaderSource(e),a)}else return s}function D0(n,e){let t=U0(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function N0(n,e){let t;switch(e){case Qu:t="Linear";break;case ef:t="Reinhard";break;case tf:t="OptimizedCineon";break;case nf:t="ACESFilmic";break;case rf:t="AgX";break;case sf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function O0(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Rs).join(`
`)}function F0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Rs).join(`
`)}function B0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function z0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Rs(n){return n!==""}function vh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(n){return n.replace(V0,H0)}var G0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function H0(n,e){let t=_t[e];if(t===void 0){let i=G0.get(e);if(i!==void 0)t=_t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nl(t)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(n){return n.replace(W0,X0)}function X0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function q0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Au?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function $0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Us:case Ds:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y0(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ds&&(e="ENVMAP_MODE_REFRACTION"),e}function j0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Rl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ju:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function Z0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function J0(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=q0(t),h=$0(t),u=Y0(t),p=j0(t),m=Z0(t),g=t.isWebGL2?"":O0(t),S=F0(t),C=B0(r),x=s.createProgram(),y,w,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C].filter(Rs).join(`
`),y.length>0&&(y+=`
`),w=[g,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C].filter(Rs).join(`
`),w.length>0&&(w+=`
`)):(y=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),w=[g,Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?_t.tonemapping_pars_fragment:"",t.toneMapping!==Ni?N0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,D0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),a=nl(a),a=vh(a,t),a=bh(a,t),o=nl(o),o=vh(o,t),o=bh(o,t),a=Mh(a),o=Mh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,y=[S,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,w=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let G=A+y+a,L=A+w+o,B=_h(s,s.VERTEX_SHADER,G),z=_h(s,s.FRAGMENT_SHADER,L);s.attachShader(x,B),s.attachShader(x,z),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function Q(Z){if(n.debug.checkShaderErrors){let me=s.getProgramInfoLog(x).trim(),l=s.getShaderInfoLog(B).trim(),P=s.getShaderInfoLog(z).trim(),N=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,B,z);else{let R=xh(s,B,"vertex"),v=xh(s,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Program Info Log: `+me+`
`+R+`
`+v)}else me!==""?console.warn("THREE.WebGLProgram: Program Info Log:",me):(l===""||P==="")&&(j=!1);j&&(Z.diagnostics={runnable:N,programLog:me,vertexShader:{log:l,prefix:y},fragmentShader:{log:P,prefix:w}})}s.deleteShader(B),s.deleteShader(z),I=new Is(s,x),_=z0(s,x)}let I;this.getUniforms=function(){return I===void 0&&Q(this),I};let _;this.getAttributes=function(){return _===void 0&&Q(this),_};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=s.getProgramParameter(x,k0)),q},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=B,this.fragmentShader=z,this}var K0=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sl(e),t.set(e,i)),i}},sl=class{constructor(e){this.id=K0++,this.code=e,this.usedTimes=0}};function Q0(n,e,t,i,s,r,a){let o=new _a,c=new il,h=[],u=s.isWebGL2,p=s.logarithmicDepthBuffer,m=s.vertexTextures,g=s.precision,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(I){return I===0?"uv":`uv${I}`}function x(I,_,q,Z,me){let l=Z.fog,P=me.geometry,N=I.isMeshStandardMaterial?Z.environment:null,j=(I.isMeshStandardMaterial?t:e).get(I.envMap||N),R=j&&j.mapping===za?j.image.height:null,v=S[I.type];I.precision!==null&&(g=s.getMaxPrecision(I.precision),g!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",g,"instead."));let T=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,U=T!==void 0?T.length:0,te=0;P.morphAttributes.position!==void 0&&(te=1),P.morphAttributes.normal!==void 0&&(te=2),P.morphAttributes.color!==void 0&&(te=3);let J,ie,ue,Se;if(v){let Jt=ti[v];J=Jt.vertexShader,ie=Jt.fragmentShader}else J=I.vertexShader,ie=I.fragmentShader,c.update(I),ue=c.getVertexShaderID(I),Se=c.getFragmentShaderID(I);let Ae=n.getRenderTarget(),ke=me.isInstancedMesh===!0,qe=me.isBatchedMesh===!0,Re=!!I.map,$e=!!I.matcap,K=!!j,Pe=!!I.aoMap,de=!!I.lightMap,we=!!I.bumpMap,ge=!!I.normalMap,Be=!!I.displacementMap,Fe=!!I.emissiveMap,W=!!I.metalnessMap,O=!!I.roughnessMap,re=I.anisotropy>0,Te=I.clearcoat>0,Ee=I.iridescence>0,ve=I.sheen>0,Xe=I.transmission>0,Ne=re&&!!I.anisotropyMap,Ue=Te&&!!I.clearcoatMap,Ye=Te&&!!I.clearcoatNormalMap,at=Te&&!!I.clearcoatRoughnessMap,be=Ee&&!!I.iridescenceMap,ot=Ee&&!!I.iridescenceThicknessMap,Ze=ve&&!!I.sheenColorMap,lt=ve&&!!I.sheenRoughnessMap,Ke=!!I.specularMap,Oe=!!I.specularColorMap,ct=!!I.specularIntensityMap,tt=Xe&&!!I.transmissionMap,St=Xe&&!!I.thicknessMap,mt=!!I.gradientMap,Ce=!!I.alphaMap,ee=I.alphaTest>0,Ge=!!I.alphaHash,He=!!I.extensions,nt=!!P.attributes.uv1,ze=!!P.attributes.uv2,gt=!!P.attributes.uv3,pt=Ni;return I.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(pt=n.toneMapping),{isWebGL2:u,shaderID:v,shaderType:I.type,shaderName:I.name,vertexShader:J,fragmentShader:ie,defines:I.defines,customVertexShaderID:ue,customFragmentShaderID:Se,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:g,batching:qe,instancing:ke,instancingColor:ke&&me.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:Ae===null?n.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:vi,map:Re,matcap:$e,envMap:K,envMapMode:K&&j.mapping,envMapCubeUVHeight:R,aoMap:Pe,lightMap:de,bumpMap:we,normalMap:ge,displacementMap:m&&Be,emissiveMap:Fe,normalMapObjectSpace:ge&&I.normalMapType===yf,normalMapTangentSpace:ge&&I.normalMapType===kl,metalnessMap:W,roughnessMap:O,anisotropy:re,anisotropyMap:Ne,clearcoat:Te,clearcoatMap:Ue,clearcoatNormalMap:Ye,clearcoatRoughnessMap:at,iridescence:Ee,iridescenceMap:be,iridescenceThicknessMap:ot,sheen:ve,sheenColorMap:Ze,sheenRoughnessMap:lt,specularMap:Ke,specularColorMap:Oe,specularIntensityMap:ct,transmission:Xe,transmissionMap:tt,thicknessMap:St,gradientMap:mt,opaque:I.transparent===!1&&I.blending===ks,alphaMap:Ce,alphaTest:ee,alphaHash:Ge,combine:I.combine,mapUv:Re&&C(I.map.channel),aoMapUv:Pe&&C(I.aoMap.channel),lightMapUv:de&&C(I.lightMap.channel),bumpMapUv:we&&C(I.bumpMap.channel),normalMapUv:ge&&C(I.normalMap.channel),displacementMapUv:Be&&C(I.displacementMap.channel),emissiveMapUv:Fe&&C(I.emissiveMap.channel),metalnessMapUv:W&&C(I.metalnessMap.channel),roughnessMapUv:O&&C(I.roughnessMap.channel),anisotropyMapUv:Ne&&C(I.anisotropyMap.channel),clearcoatMapUv:Ue&&C(I.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&C(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&C(I.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&C(I.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&C(I.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&C(I.sheenColorMap.channel),sheenRoughnessMapUv:lt&&C(I.sheenRoughnessMap.channel),specularMapUv:Ke&&C(I.specularMap.channel),specularColorMapUv:Oe&&C(I.specularColorMap.channel),specularIntensityMapUv:ct&&C(I.specularIntensityMap.channel),transmissionMapUv:tt&&C(I.transmissionMap.channel),thicknessMapUv:St&&C(I.thicknessMap.channel),alphaMapUv:Ce&&C(I.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ge||re),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:nt,vertexUv2s:ze,vertexUv3s:gt,pointsUvs:me.isPoints===!0&&!!P.attributes.uv&&(Re||Ce),fog:!!l,useFog:I.fog===!0,fogExp2:l&&l.isFogExp2,flatShading:I.flatShading===!0,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:me.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:te,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:I.dithering,shadowMapEnabled:n.shadowMap.enabled&&q.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Re&&I.map.isVideoTexture===!0&&Pt.getTransfer(I.map.colorSpace)===Ot,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===_i,flipSided:I.side===Tn,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionDerivatives:He&&I.extensions.derivatives===!0,extensionFragDepth:He&&I.extensions.fragDepth===!0,extensionDrawBuffers:He&&I.extensions.drawBuffers===!0,extensionShaderTextureLOD:He&&I.extensions.shaderTextureLOD===!0,extensionClipCullDistance:He&&I.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()}}function y(I){let _=[];if(I.shaderID?_.push(I.shaderID):(_.push(I.customVertexShaderID),_.push(I.customFragmentShaderID)),I.defines!==void 0)for(let q in I.defines)_.push(q),_.push(I.defines[q]);return I.isRawShaderMaterial===!1&&(w(_,I),A(_,I),_.push(n.outputColorSpace)),_.push(I.customProgramCacheKey),_.join()}function w(I,_){I.push(_.precision),I.push(_.outputColorSpace),I.push(_.envMapMode),I.push(_.envMapCubeUVHeight),I.push(_.mapUv),I.push(_.alphaMapUv),I.push(_.lightMapUv),I.push(_.aoMapUv),I.push(_.bumpMapUv),I.push(_.normalMapUv),I.push(_.displacementMapUv),I.push(_.emissiveMapUv),I.push(_.metalnessMapUv),I.push(_.roughnessMapUv),I.push(_.anisotropyMapUv),I.push(_.clearcoatMapUv),I.push(_.clearcoatNormalMapUv),I.push(_.clearcoatRoughnessMapUv),I.push(_.iridescenceMapUv),I.push(_.iridescenceThicknessMapUv),I.push(_.sheenColorMapUv),I.push(_.sheenRoughnessMapUv),I.push(_.specularMapUv),I.push(_.specularColorMapUv),I.push(_.specularIntensityMapUv),I.push(_.transmissionMapUv),I.push(_.thicknessMapUv),I.push(_.combine),I.push(_.fogExp2),I.push(_.sizeAttenuation),I.push(_.morphTargetsCount),I.push(_.morphAttributeCount),I.push(_.numDirLights),I.push(_.numPointLights),I.push(_.numSpotLights),I.push(_.numSpotLightMaps),I.push(_.numHemiLights),I.push(_.numRectAreaLights),I.push(_.numDirLightShadows),I.push(_.numPointLightShadows),I.push(_.numSpotLightShadows),I.push(_.numSpotLightShadowsWithMaps),I.push(_.numLightProbes),I.push(_.shadowMapType),I.push(_.toneMapping),I.push(_.numClippingPlanes),I.push(_.numClipIntersection),I.push(_.depthPacking)}function A(I,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),I.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),I.push(o.mask)}function G(I){let _=S[I.type],q;if(_){let Z=ti[_];q=Gf.clone(Z.uniforms)}else q=I.uniforms;return q}function L(I,_){let q;for(let Z=0,me=h.length;Z<me;Z++){let l=h[Z];if(l.cacheKey===_){q=l,++q.usedTimes;break}}return q===void 0&&(q=new J0(n,_,I,r),h.push(q)),q}function B(I){if(--I.usedTimes===0){let _=h.indexOf(I);h[_]=h[h.length-1],h.pop(),I.destroy()}}function z(I){c.remove(I)}function Q(){c.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:G,acquireProgram:L,releaseProgram:B,releaseShaderCache:z,programs:h,dispose:Q}}function eg(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function tg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Th(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p,m,g,S,C,x){let y=n[e];return y===void 0?(y={id:p.id,object:p,geometry:m,material:g,groupOrder:S,renderOrder:p.renderOrder,z:C,group:x},n[e]=y):(y.id=p.id,y.object=p,y.geometry=m,y.material=g,y.groupOrder=S,y.renderOrder=p.renderOrder,y.z=C,y.group=x),e++,y}function o(p,m,g,S,C,x){let y=a(p,m,g,S,C,x);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(p,m,g,S,C,x){let y=a(p,m,g,S,C,x);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(p,m){t.length>1&&t.sort(p||tg),i.length>1&&i.sort(m||wh),s.length>1&&s.sort(m||wh)}function u(){for(let p=e,m=n.length;p<m;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function ng(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Th,n.set(i,[a])):s>=r.length?(a=new Th,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ig(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new se,color:new Qe};break;case"SpotLight":t={position:new se,direction:new se,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new se,halfWidth:new se,halfHeight:new se};break}return n[e.id]=t,t}}}function sg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rg=0;function ag(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function og(n,e){let t=new ig,i=sg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new se);let r=new se,a=new $t,o=new $t;function c(u,p){let m=0,g=0,S=0;for(let Z=0;Z<9;Z++)s.probe[Z].set(0,0,0);let C=0,x=0,y=0,w=0,A=0,G=0,L=0,B=0,z=0,Q=0,I=0;u.sort(ag);let _=p===!0?Math.PI:1;for(let Z=0,me=u.length;Z<me;Z++){let l=u[Z],P=l.color,N=l.intensity,j=l.distance,R=l.shadow&&l.shadow.map?l.shadow.map.texture:null;if(l.isAmbientLight)m+=P.r*N*_,g+=P.g*N*_,S+=P.b*N*_;else if(l.isLightProbe){for(let v=0;v<9;v++)s.probe[v].addScaledVector(l.sh.coefficients[v],N);I++}else if(l.isDirectionalLight){let v=t.get(l);if(v.color.copy(l.color).multiplyScalar(l.intensity*_),l.castShadow){let T=l.shadow,U=i.get(l);U.shadowBias=T.bias,U.shadowNormalBias=T.normalBias,U.shadowRadius=T.radius,U.shadowMapSize=T.mapSize,s.directionalShadow[C]=U,s.directionalShadowMap[C]=R,s.directionalShadowMatrix[C]=l.shadow.matrix,G++}s.directional[C]=v,C++}else if(l.isSpotLight){let v=t.get(l);v.position.setFromMatrixPosition(l.matrixWorld),v.color.copy(P).multiplyScalar(N*_),v.distance=j,v.coneCos=Math.cos(l.angle),v.penumbraCos=Math.cos(l.angle*(1-l.penumbra)),v.decay=l.decay,s.spot[y]=v;let T=l.shadow;if(l.map&&(s.spotLightMap[z]=l.map,z++,T.updateMatrices(l),l.castShadow&&Q++),s.spotLightMatrix[y]=T.matrix,l.castShadow){let U=i.get(l);U.shadowBias=T.bias,U.shadowNormalBias=T.normalBias,U.shadowRadius=T.radius,U.shadowMapSize=T.mapSize,s.spotShadow[y]=U,s.spotShadowMap[y]=R,B++}y++}else if(l.isRectAreaLight){let v=t.get(l);v.color.copy(P).multiplyScalar(N),v.halfWidth.set(l.width*.5,0,0),v.halfHeight.set(0,l.height*.5,0),s.rectArea[w]=v,w++}else if(l.isPointLight){let v=t.get(l);if(v.color.copy(l.color).multiplyScalar(l.intensity*_),v.distance=l.distance,v.decay=l.decay,l.castShadow){let T=l.shadow,U=i.get(l);U.shadowBias=T.bias,U.shadowNormalBias=T.normalBias,U.shadowRadius=T.radius,U.shadowMapSize=T.mapSize,U.shadowCameraNear=T.camera.near,U.shadowCameraFar=T.camera.far,s.pointShadow[x]=U,s.pointShadowMap[x]=R,s.pointShadowMatrix[x]=l.shadow.matrix,L++}s.point[x]=v,x++}else if(l.isHemisphereLight){let v=t.get(l);v.skyColor.copy(l.color).multiplyScalar(N*_),v.groundColor.copy(l.groundColor).multiplyScalar(N*_),s.hemi[A]=v,A++}}w>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ve.LTC_FLOAT_1,s.rectAreaLTC2=Ve.LTC_FLOAT_2):(s.rectAreaLTC1=Ve.LTC_HALF_1,s.rectAreaLTC2=Ve.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ve.LTC_FLOAT_1,s.rectAreaLTC2=Ve.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ve.LTC_HALF_1,s.rectAreaLTC2=Ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=m,s.ambient[1]=g,s.ambient[2]=S;let q=s.hash;(q.directionalLength!==C||q.pointLength!==x||q.spotLength!==y||q.rectAreaLength!==w||q.hemiLength!==A||q.numDirectionalShadows!==G||q.numPointShadows!==L||q.numSpotShadows!==B||q.numSpotMaps!==z||q.numLightProbes!==I)&&(s.directional.length=C,s.spot.length=y,s.rectArea.length=w,s.point.length=x,s.hemi.length=A,s.directionalShadow.length=G,s.directionalShadowMap.length=G,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=B,s.spotShadowMap.length=B,s.directionalShadowMatrix.length=G,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=B+z-Q,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=Q,s.numLightProbes=I,q.directionalLength=C,q.pointLength=x,q.spotLength=y,q.rectAreaLength=w,q.hemiLength=A,q.numDirectionalShadows=G,q.numPointShadows=L,q.numSpotShadows=B,q.numSpotMaps=z,q.numLightProbes=I,s.version=rg++)}function h(u,p){let m=0,g=0,S=0,C=0,x=0,y=p.matrixWorldInverse;for(let w=0,A=u.length;w<A;w++){let G=u[w];if(G.isDirectionalLight){let L=s.directional[m];L.direction.setFromMatrixPosition(G.matrixWorld),r.setFromMatrixPosition(G.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(y),m++}else if(G.isSpotLight){let L=s.spot[S];L.position.setFromMatrixPosition(G.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(G.matrixWorld),r.setFromMatrixPosition(G.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(y),S++}else if(G.isRectAreaLight){let L=s.rectArea[C];L.position.setFromMatrixPosition(G.matrixWorld),L.position.applyMatrix4(y),o.identity(),a.copy(G.matrixWorld),a.premultiply(y),o.extractRotation(a),L.halfWidth.set(G.width*.5,0,0),L.halfHeight.set(0,G.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),C++}else if(G.isPointLight){let L=s.point[g];L.position.setFromMatrixPosition(G.matrixWorld),L.position.applyMatrix4(y),g++}else if(G.isHemisphereLight){let L=s.hemi[x];L.direction.setFromMatrixPosition(G.matrixWorld),L.direction.transformDirection(y),x++}}}return{setup:c,setupView:h,state:s}}function Eh(n,e){let t=new og(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(p){i.push(p)}function o(p){s.push(p)}function c(p){t.setup(i,p)}function h(p){t.setupView(i,p)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function lg(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),c;return o===void 0?(c=new Eh(n,e),t.set(r,[c])):a>=o.length?(c=new Eh(n,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var rl=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ug(n,e,t){let i=new fr,s=new De,r=new De,a=new Xt,o=new rl({depthPacking:gf}),c=new al,h={},u=t.maxTextureSize,p={[Fi]:Tn,[Tn]:Fi,[_i]:_i},m=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:cg,fragmentShader:hg}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let S=new dn;S.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new Gt(S,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let y=this.type;this.render=function(B,z,Q){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||B.length===0)return;let I=n.getRenderTarget(),_=n.getActiveCubeFace(),q=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Di),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let me=y!==yi&&this.type===yi,l=y===yi&&this.type!==yi;for(let P=0,N=B.length;P<N;P++){let j=B[P],R=j.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let v=R.getFrameExtents();if(s.multiply(v),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/v.x),s.x=r.x*v.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/v.y),s.y=r.y*v.y,R.mapSize.y=r.y)),R.map===null||me===!0||l===!0){let U=this.type!==yi?{minFilter:un,magFilter:un}:{};R.map!==null&&R.map.dispose(),R.map=new bi(s.x,s.y,U),R.map.texture.name=j.name+".shadowMap",R.camera.updateProjectionMatrix()}n.setRenderTarget(R.map),n.clear();let T=R.getViewportCount();for(let U=0;U<T;U++){let te=R.getViewport(U);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),Z.viewport(a),R.updateMatrices(j,U),i=R.getFrustum(),G(z,Q,R.camera,j,this.type)}R.isPointLightShadow!==!0&&this.type===yi&&w(R,Q),R.needsUpdate=!1}y=this.type,x.needsUpdate=!1,n.setRenderTarget(I,_,q)};function w(B,z){let Q=e.update(C);m.defines.VSM_SAMPLES!==B.blurSamples&&(m.defines.VSM_SAMPLES=B.blurSamples,g.defines.VSM_SAMPLES=B.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new bi(s.x,s.y)),m.uniforms.shadow_pass.value=B.map.texture,m.uniforms.resolution.value=B.mapSize,m.uniforms.radius.value=B.radius,n.setRenderTarget(B.mapPass),n.clear(),n.renderBufferDirect(z,null,Q,m,C,null),g.uniforms.shadow_pass.value=B.mapPass.texture,g.uniforms.resolution.value=B.mapSize,g.uniforms.radius.value=B.radius,n.setRenderTarget(B.map),n.clear(),n.renderBufferDirect(z,null,Q,g,C,null)}function A(B,z,Q,I){let _=null,q=Q.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(q!==void 0)_=q;else if(_=Q.isPointLight===!0?c:o,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){let Z=_.uuid,me=z.uuid,l=h[Z];l===void 0&&(l={},h[Z]=l);let P=l[me];P===void 0&&(P=_.clone(),l[me]=P,z.addEventListener("dispose",L)),_=P}if(_.visible=z.visible,_.wireframe=z.wireframe,I===yi?_.side=z.shadowSide!==null?z.shadowSide:z.side:_.side=z.shadowSide!==null?z.shadowSide:p[z.side],_.alphaMap=z.alphaMap,_.alphaTest=z.alphaTest,_.map=z.map,_.clipShadows=z.clipShadows,_.clippingPlanes=z.clippingPlanes,_.clipIntersection=z.clipIntersection,_.displacementMap=z.displacementMap,_.displacementScale=z.displacementScale,_.displacementBias=z.displacementBias,_.wireframeLinewidth=z.wireframeLinewidth,_.linewidth=z.linewidth,Q.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let Z=n.properties.get(_);Z.light=Q}return _}function G(B,z,Q,I,_){if(B.visible===!1)return;if(B.layers.test(z.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&_===yi)&&(!B.frustumCulled||i.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,B.matrixWorld);let me=e.update(B),l=B.material;if(Array.isArray(l)){let P=me.groups;for(let N=0,j=P.length;N<j;N++){let R=P[N],v=l[R.materialIndex];if(v&&v.visible){let T=A(B,v,I,_);B.onBeforeShadow(n,B,z,Q,me,T,R),n.renderBufferDirect(Q,null,me,T,B,R),B.onAfterShadow(n,B,z,Q,me,T,R)}}}else if(l.visible){let P=A(B,l,I,_);B.onBeforeShadow(n,B,z,Q,me,P,null),n.renderBufferDirect(Q,null,me,P,B,null),B.onAfterShadow(n,B,z,Q,me,P,null)}}let Z=B.children;for(let me=0,l=Z.length;me<l;me++)G(Z[me],z,Q,I,_)}function L(B){B.target.removeEventListener("dispose",L);for(let Q in h){let I=h[Q],_=B.target.uuid;_ in I&&(I[_].dispose(),delete I[_])}}}function fg(n,e,t){let i=t.isWebGL2;function s(){let ee=!1,Ge=new Xt,He=null,nt=new Xt(0,0,0,0);return{setMask:function(ze){He!==ze&&!ee&&(n.colorMask(ze,ze,ze,ze),He=ze)},setLocked:function(ze){ee=ze},setClear:function(ze,gt,pt,It,Jt){Jt===!0&&(ze*=It,gt*=It,pt*=It),Ge.set(ze,gt,pt,It),nt.equals(Ge)===!1&&(n.clearColor(ze,gt,pt,It),nt.copy(Ge))},reset:function(){ee=!1,He=null,nt.set(-1,0,0,0)}}}function r(){let ee=!1,Ge=null,He=null,nt=null;return{setTest:function(ze){ze?qe(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(ze){Ge!==ze&&!ee&&(n.depthMask(ze),Ge=ze)},setFunc:function(ze){if(He!==ze){switch(ze){case Wu:n.depthFunc(n.NEVER);break;case Xu:n.depthFunc(n.ALWAYS);break;case qu:n.depthFunc(n.LESS);break;case oa:n.depthFunc(n.LEQUAL);break;case $u:n.depthFunc(n.EQUAL);break;case Yu:n.depthFunc(n.GEQUAL);break;case ju:n.depthFunc(n.GREATER);break;case Zu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}He=ze}},setLocked:function(ze){ee=ze},setClear:function(ze){nt!==ze&&(n.clearDepth(ze),nt=ze)},reset:function(){ee=!1,Ge=null,He=null,nt=null}}}function a(){let ee=!1,Ge=null,He=null,nt=null,ze=null,gt=null,pt=null,It=null,Jt=null;return{setTest:function(it){ee||(it?qe(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(it){Ge!==it&&!ee&&(n.stencilMask(it),Ge=it)},setFunc:function(it,Bt,vn){(He!==it||nt!==Bt||ze!==vn)&&(n.stencilFunc(it,Bt,vn),He=it,nt=Bt,ze=vn)},setOp:function(it,Bt,vn){(gt!==it||pt!==Bt||It!==vn)&&(n.stencilOp(it,Bt,vn),gt=it,pt=Bt,It=vn)},setLocked:function(it){ee=it},setClear:function(it){Jt!==it&&(n.clearStencil(it),Jt=it)},reset:function(){ee=!1,Ge=null,He=null,nt=null,ze=null,gt=null,pt=null,It=null,Jt=null}}}let o=new s,c=new r,h=new a,u=new WeakMap,p=new WeakMap,m={},g={},S=new WeakMap,C=[],x=null,y=!1,w=null,A=null,G=null,L=null,B=null,z=null,Q=null,I=new Qe(0,0,0),_=0,q=!1,Z=null,me=null,l=null,P=null,N=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,v=0,T=n.getParameter(n.VERSION);T.indexOf("WebGL")!==-1?(v=parseFloat(/^WebGL (\d)/.exec(T)[1]),R=v>=1):T.indexOf("OpenGL ES")!==-1&&(v=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),R=v>=2);let U=null,te={},J=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),ue=new Xt().fromArray(J),Se=new Xt().fromArray(ie);function Ae(ee,Ge,He,nt){let ze=new Uint8Array(4),gt=n.createTexture();n.bindTexture(ee,gt),n.texParameteri(ee,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ee,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pt=0;pt<He;pt++)i&&(ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY)?n.texImage3D(Ge,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,ze):n.texImage2D(Ge+pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ze);return gt}let ke={};ke[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ke[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),qe(n.DEPTH_TEST),c.setFunc(oa),Fe(!1),W(ac),qe(n.CULL_FACE),ge(Di);function qe(ee){m[ee]!==!0&&(n.enable(ee),m[ee]=!0)}function Re(ee){m[ee]!==!1&&(n.disable(ee),m[ee]=!1)}function $e(ee,Ge){return g[ee]!==Ge?(n.bindFramebuffer(ee,Ge),g[ee]=Ge,i&&(ee===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=Ge),ee===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=Ge)),!0):!1}function K(ee,Ge){let He=C,nt=!1;if(ee)if(He=S.get(Ge),He===void 0&&(He=[],S.set(Ge,He)),ee.isWebGLMultipleRenderTargets){let ze=ee.texture;if(He.length!==ze.length||He[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,pt=ze.length;gt<pt;gt++)He[gt]=n.COLOR_ATTACHMENT0+gt;He.length=ze.length,nt=!0}}else He[0]!==n.COLOR_ATTACHMENT0&&(He[0]=n.COLOR_ATTACHMENT0,nt=!0);else He[0]!==n.BACK&&(He[0]=n.BACK,nt=!0);nt&&(t.isWebGL2?n.drawBuffers(He):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(He))}function Pe(ee){return x!==ee?(n.useProgram(ee),x=ee,!0):!1}let de={[$i]:n.FUNC_ADD,[Ru]:n.FUNC_SUBTRACT,[Pu]:n.FUNC_REVERSE_SUBTRACT};if(i)de[cc]=n.MIN,de[hc]=n.MAX;else{let ee=e.get("EXT_blend_minmax");ee!==null&&(de[cc]=ee.MIN_EXT,de[hc]=ee.MAX_EXT)}let we={[ku]:n.ZERO,[Lu]:n.ONE,[Iu]:n.SRC_COLOR,[zo]:n.SRC_ALPHA,[Bu]:n.SRC_ALPHA_SATURATE,[Ou]:n.DST_COLOR,[Du]:n.DST_ALPHA,[Uu]:n.ONE_MINUS_SRC_COLOR,[Vo]:n.ONE_MINUS_SRC_ALPHA,[Fu]:n.ONE_MINUS_DST_COLOR,[Nu]:n.ONE_MINUS_DST_ALPHA,[zu]:n.CONSTANT_COLOR,[Vu]:n.ONE_MINUS_CONSTANT_COLOR,[Gu]:n.CONSTANT_ALPHA,[Hu]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(ee,Ge,He,nt,ze,gt,pt,It,Jt,it){if(ee===Di){y===!0&&(Re(n.BLEND),y=!1);return}if(y===!1&&(qe(n.BLEND),y=!0),ee!==Cu){if(ee!==w||it!==q){if((A!==$i||B!==$i)&&(n.blendEquation(n.FUNC_ADD),A=$i,B=$i),it)switch(ee){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case aa:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case aa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}G=null,L=null,z=null,Q=null,I.set(0,0,0),_=0,w=ee,q=it}return}ze=ze||Ge,gt=gt||He,pt=pt||nt,(Ge!==A||ze!==B)&&(n.blendEquationSeparate(de[Ge],de[ze]),A=Ge,B=ze),(He!==G||nt!==L||gt!==z||pt!==Q)&&(n.blendFuncSeparate(we[He],we[nt],we[gt],we[pt]),G=He,L=nt,z=gt,Q=pt),(It.equals(I)===!1||Jt!==_)&&(n.blendColor(It.r,It.g,It.b,Jt),I.copy(It),_=Jt),w=ee,q=!1}function Be(ee,Ge){ee.side===_i?Re(n.CULL_FACE):qe(n.CULL_FACE);let He=ee.side===Tn;Ge&&(He=!He),Fe(He),ee.blending===ks&&ee.transparent===!1?ge(Di):ge(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),c.setFunc(ee.depthFunc),c.setTest(ee.depthTest),c.setMask(ee.depthWrite),o.setMask(ee.colorWrite);let nt=ee.stencilWrite;h.setTest(nt),nt&&(h.setMask(ee.stencilWriteMask),h.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),h.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),re(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?qe(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(ee){Z!==ee&&(ee?n.frontFace(n.CW):n.frontFace(n.CCW),Z=ee)}function W(ee){ee!==Tu?(qe(n.CULL_FACE),ee!==me&&(ee===ac?n.cullFace(n.BACK):ee===Eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),me=ee}function O(ee){ee!==l&&(R&&n.lineWidth(ee),l=ee)}function re(ee,Ge,He){ee?(qe(n.POLYGON_OFFSET_FILL),(P!==Ge||N!==He)&&(n.polygonOffset(Ge,He),P=Ge,N=He)):Re(n.POLYGON_OFFSET_FILL)}function Te(ee){ee?qe(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function Ee(ee){ee===void 0&&(ee=n.TEXTURE0+j-1),U!==ee&&(n.activeTexture(ee),U=ee)}function ve(ee,Ge,He){He===void 0&&(U===null?He=n.TEXTURE0+j-1:He=U);let nt=te[He];nt===void 0&&(nt={type:void 0,texture:void 0},te[He]=nt),(nt.type!==ee||nt.texture!==Ge)&&(U!==He&&(n.activeTexture(He),U=He),n.bindTexture(ee,Ge||ke[ee]),nt.type=ee,nt.texture=Ge)}function Xe(){let ee=te[U];ee!==void 0&&ee.type!==void 0&&(n.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function Ne(){try{n.compressedTexImage2D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ue(){try{n.compressedTexImage3D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ye(){try{n.texSubImage2D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function at(){try{n.texSubImage3D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function be(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ze(){try{n.texStorage2D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ke(){try{n.texImage2D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Oe(){try{n.texImage3D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ct(ee){ue.equals(ee)===!1&&(n.scissor(ee.x,ee.y,ee.z,ee.w),ue.copy(ee))}function tt(ee){Se.equals(ee)===!1&&(n.viewport(ee.x,ee.y,ee.z,ee.w),Se.copy(ee))}function St(ee,Ge){let He=p.get(Ge);He===void 0&&(He=new WeakMap,p.set(Ge,He));let nt=He.get(ee);nt===void 0&&(nt=n.getUniformBlockIndex(Ge,ee.name),He.set(ee,nt))}function mt(ee,Ge){let nt=p.get(Ge).get(ee);u.get(Ge)!==nt&&(n.uniformBlockBinding(Ge,nt,ee.__bindingPointIndex),u.set(Ge,nt))}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),m={},U=null,te={},g={},S=new WeakMap,C=[],x=null,y=!1,w=null,A=null,G=null,L=null,B=null,z=null,Q=null,I=new Qe(0,0,0),_=0,q=!1,Z=null,me=null,l=null,P=null,N=null,ue.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:qe,disable:Re,bindFramebuffer:$e,drawBuffers:K,useProgram:Pe,setBlending:ge,setMaterial:Be,setFlipSided:Fe,setCullFace:W,setLineWidth:O,setPolygonOffset:re,setScissorTest:Te,activeTexture:Ee,bindTexture:ve,unbindTexture:Xe,compressedTexImage2D:Ne,compressedTexImage3D:Ue,texImage2D:Ke,texImage3D:Oe,updateUBOMapping:St,uniformBlockBinding:mt,texStorage2D:Ze,texStorage3D:lt,texSubImage2D:Ye,texSubImage3D:at,compressedTexSubImage2D:be,compressedTexSubImage3D:ot,scissor:ct,viewport:tt,reset:Ce}}function dg(n,e,t,i,s,r,a){let o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,p,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(W,O){return g?new OffscreenCanvas(W,O):ur("canvas")}function C(W,O,re,Te){let Ee=1;if((W.width>Te||W.height>Te)&&(Ee=Te/Math.max(W.width,W.height)),Ee<1||O===!0)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap){let ve=O?$o:Math.floor,Xe=ve(Ee*W.width),Ne=ve(Ee*W.height);p===void 0&&(p=S(Xe,Ne));let Ue=re?S(Xe,Ne):p;return Ue.width=Xe,Ue.height=Ne,Ue.getContext("2d").drawImage(W,0,0,Xe,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+Xe+"x"+Ne+")."),Ue}else return"data"in W&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),W;return W}function x(W){return Hc(W.width)&&Hc(W.height)}function y(W){return o?!1:W.wrapS!==Xn||W.wrapT!==Xn||W.minFilter!==un&&W.minFilter!==Dn}function w(W,O){return W.generateMipmaps&&O&&W.minFilter!==un&&W.minFilter!==Dn}function A(W){n.generateMipmap(W)}function G(W,O,re,Te,Ee=!1){if(o===!1)return O;if(W!==null){if(n[W]!==void 0)return n[W];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let ve=O;if(O===n.RED&&(re===n.FLOAT&&(ve=n.R32F),re===n.HALF_FLOAT&&(ve=n.R16F),re===n.UNSIGNED_BYTE&&(ve=n.R8)),O===n.RED_INTEGER&&(re===n.UNSIGNED_BYTE&&(ve=n.R8UI),re===n.UNSIGNED_SHORT&&(ve=n.R16UI),re===n.UNSIGNED_INT&&(ve=n.R32UI),re===n.BYTE&&(ve=n.R8I),re===n.SHORT&&(ve=n.R16I),re===n.INT&&(ve=n.R32I)),O===n.RG&&(re===n.FLOAT&&(ve=n.RG32F),re===n.HALF_FLOAT&&(ve=n.RG16F),re===n.UNSIGNED_BYTE&&(ve=n.RG8)),O===n.RGBA){let Xe=Ee?ha:Pt.getTransfer(Te);re===n.FLOAT&&(ve=n.RGBA32F),re===n.HALF_FLOAT&&(ve=n.RGBA16F),re===n.UNSIGNED_BYTE&&(ve=Xe===Ot?n.SRGB8_ALPHA8:n.RGBA8),re===n.UNSIGNED_SHORT_4_4_4_4&&(ve=n.RGBA4),re===n.UNSIGNED_SHORT_5_5_5_1&&(ve=n.RGB5_A1)}return(ve===n.R16F||ve===n.R32F||ve===n.RG16F||ve===n.RG32F||ve===n.RGBA16F||ve===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function L(W,O,re){return w(W,re)===!0||W.isFramebufferTexture&&W.minFilter!==un&&W.minFilter!==Dn?Math.log2(Math.max(O.width,O.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?O.mipmaps.length:1}function B(W){return W===un||W===uc||W===so?n.NEAREST:n.LINEAR}function z(W){let O=W.target;O.removeEventListener("dispose",z),I(O),O.isVideoTexture&&u.delete(O)}function Q(W){let O=W.target;O.removeEventListener("dispose",Q),q(O)}function I(W){let O=i.get(W);if(O.__webglInit===void 0)return;let re=W.source,Te=m.get(re);if(Te){let Ee=Te[O.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&_(W),Object.keys(Te).length===0&&m.delete(re)}i.remove(W)}function _(W){let O=i.get(W);n.deleteTexture(O.__webglTexture);let re=W.source,Te=m.get(re);delete Te[O.__cacheKey],a.memory.textures--}function q(W){let O=W.texture,re=i.get(W),Te=i.get(O);if(Te.__webglTexture!==void 0&&(n.deleteTexture(Te.__webglTexture),a.memory.textures--),W.depthTexture&&W.depthTexture.dispose(),W.isWebGLCubeRenderTarget)for(let Ee=0;Ee<6;Ee++){if(Array.isArray(re.__webglFramebuffer[Ee]))for(let ve=0;ve<re.__webglFramebuffer[Ee].length;ve++)n.deleteFramebuffer(re.__webglFramebuffer[Ee][ve]);else n.deleteFramebuffer(re.__webglFramebuffer[Ee]);re.__webglDepthbuffer&&n.deleteRenderbuffer(re.__webglDepthbuffer[Ee])}else{if(Array.isArray(re.__webglFramebuffer))for(let Ee=0;Ee<re.__webglFramebuffer.length;Ee++)n.deleteFramebuffer(re.__webglFramebuffer[Ee]);else n.deleteFramebuffer(re.__webglFramebuffer);if(re.__webglDepthbuffer&&n.deleteRenderbuffer(re.__webglDepthbuffer),re.__webglMultisampledFramebuffer&&n.deleteFramebuffer(re.__webglMultisampledFramebuffer),re.__webglColorRenderbuffer)for(let Ee=0;Ee<re.__webglColorRenderbuffer.length;Ee++)re.__webglColorRenderbuffer[Ee]&&n.deleteRenderbuffer(re.__webglColorRenderbuffer[Ee]);re.__webglDepthRenderbuffer&&n.deleteRenderbuffer(re.__webglDepthRenderbuffer)}if(W.isWebGLMultipleRenderTargets)for(let Ee=0,ve=O.length;Ee<ve;Ee++){let Xe=i.get(O[Ee]);Xe.__webglTexture&&(n.deleteTexture(Xe.__webglTexture),a.memory.textures--),i.remove(O[Ee])}i.remove(O),i.remove(W)}let Z=0;function me(){Z=0}function l(){let W=Z;return W>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+W+" texture units while this GPU supports only "+s.maxTextures),Z+=1,W}function P(W){let O=[];return O.push(W.wrapS),O.push(W.wrapT),O.push(W.wrapR||0),O.push(W.magFilter),O.push(W.minFilter),O.push(W.anisotropy),O.push(W.internalFormat),O.push(W.format),O.push(W.type),O.push(W.generateMipmaps),O.push(W.premultiplyAlpha),O.push(W.flipY),O.push(W.unpackAlignment),O.push(W.colorSpace),O.join()}function N(W,O){let re=i.get(W);if(W.isVideoTexture&&Be(W),W.isRenderTargetTexture===!1&&W.version>0&&re.__version!==W.version){let Te=W.image;if(Te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(re,W,O);return}}t.bindTexture(n.TEXTURE_2D,re.__webglTexture,n.TEXTURE0+O)}function j(W,O){let re=i.get(W);if(W.version>0&&re.__version!==W.version){ue(re,W,O);return}t.bindTexture(n.TEXTURE_2D_ARRAY,re.__webglTexture,n.TEXTURE0+O)}function R(W,O){let re=i.get(W);if(W.version>0&&re.__version!==W.version){ue(re,W,O);return}t.bindTexture(n.TEXTURE_3D,re.__webglTexture,n.TEXTURE0+O)}function v(W,O){let re=i.get(W);if(W.version>0&&re.__version!==W.version){Se(re,W,O);return}t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture,n.TEXTURE0+O)}let T={[$n]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},U={[un]:n.NEAREST,[uc]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[af]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},te={[_f]:n.NEVER,[wf]:n.ALWAYS,[xf]:n.LESS,[$h]:n.LEQUAL,[vf]:n.EQUAL,[Sf]:n.GEQUAL,[bf]:n.GREATER,[Mf]:n.NOTEQUAL};function J(W,O,re){if(re?(n.texParameteri(W,n.TEXTURE_WRAP_S,T[O.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,T[O.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,T[O.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,U[O.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,U[O.minFilter])):(n.texParameteri(W,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(W,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(O.wrapS!==Xn||O.wrapT!==Xn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(W,n.TEXTURE_MAG_FILTER,B(O.magFilter)),n.texParameteri(W,n.TEXTURE_MIN_FILTER,B(O.minFilter)),O.minFilter!==un&&O.minFilter!==Dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),O.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,te[O.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Te=e.get("EXT_texture_filter_anisotropic");if(O.magFilter===un||O.minFilter!==so&&O.minFilter!==cr||O.type===Ui&&e.has("OES_texture_float_linear")===!1||o===!1&&O.type===hr&&e.has("OES_texture_half_float_linear")===!1)return;(O.anisotropy>1||i.get(O).__currentAnisotropy)&&(n.texParameterf(W,Te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,s.getMaxAnisotropy())),i.get(O).__currentAnisotropy=O.anisotropy)}}function ie(W,O){let re=!1;W.__webglInit===void 0&&(W.__webglInit=!0,O.addEventListener("dispose",z));let Te=O.source,Ee=m.get(Te);Ee===void 0&&(Ee={},m.set(Te,Ee));let ve=P(O);if(ve!==W.__cacheKey){Ee[ve]===void 0&&(Ee[ve]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,re=!0),Ee[ve].usedTimes++;let Xe=Ee[W.__cacheKey];Xe!==void 0&&(Ee[W.__cacheKey].usedTimes--,Xe.usedTimes===0&&_(O)),W.__cacheKey=ve,W.__webglTexture=Ee[ve].texture}return re}function ue(W,O,re){let Te=n.TEXTURE_2D;(O.isDataArrayTexture||O.isCompressedArrayTexture)&&(Te=n.TEXTURE_2D_ARRAY),O.isData3DTexture&&(Te=n.TEXTURE_3D);let Ee=ie(W,O),ve=O.source;t.bindTexture(Te,W.__webglTexture,n.TEXTURE0+re);let Xe=i.get(ve);if(ve.version!==Xe.__version||Ee===!0){t.activeTexture(n.TEXTURE0+re);let Ne=Pt.getPrimaries(Pt.workingColorSpace),Ue=O.colorSpace===Nn?null:Pt.getPrimaries(O.colorSpace),Ye=O.colorSpace===Nn||Ne===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,O.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,O.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let at=y(O)&&x(O.image)===!1,be=C(O.image,at,!1,s.maxTextureSize);be=Fe(O,be);let ot=x(be)||o,Ze=r.convert(O.format,O.colorSpace),lt=r.convert(O.type),Ke=G(O.internalFormat,Ze,lt,O.colorSpace,O.isVideoTexture);J(Te,O,ot);let Oe,ct=O.mipmaps,tt=o&&O.isVideoTexture!==!0&&Ke!==Xh,St=Xe.__version===void 0||Ee===!0,mt=L(O,be,ot);if(O.isDepthTexture)Ke=n.DEPTH_COMPONENT,o?O.type===Ui?Ke=n.DEPTH_COMPONENT32F:O.type===Ii?Ke=n.DEPTH_COMPONENT24:O.type===ji?Ke=n.DEPTH24_STENCIL8:Ke=n.DEPTH_COMPONENT16:O.type===Ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),O.format===Zi&&Ke===n.DEPTH_COMPONENT&&O.type!==Pl&&O.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),O.type=Ii,lt=r.convert(O.type)),O.format===Ns&&Ke===n.DEPTH_COMPONENT&&(Ke=n.DEPTH_STENCIL,O.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),O.type=ji,lt=r.convert(O.type))),St&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Ke,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,Ke,be.width,be.height,0,Ze,lt,null));else if(O.isDataTexture)if(ct.length>0&&ot){tt&&St&&t.texStorage2D(n.TEXTURE_2D,mt,Ke,ct[0].width,ct[0].height);for(let Ce=0,ee=ct.length;Ce<ee;Ce++)Oe=ct[Ce],tt?t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,Oe.width,Oe.height,Ze,lt,Oe.data):t.texImage2D(n.TEXTURE_2D,Ce,Ke,Oe.width,Oe.height,0,Ze,lt,Oe.data);O.generateMipmaps=!1}else tt?(St&&t.texStorage2D(n.TEXTURE_2D,mt,Ke,be.width,be.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,Ze,lt,be.data)):t.texImage2D(n.TEXTURE_2D,0,Ke,be.width,be.height,0,Ze,lt,be.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){tt&&St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ke,ct[0].width,ct[0].height,be.depth);for(let Ce=0,ee=ct.length;Ce<ee;Ce++)Oe=ct[Ce],O.format!==qn?Ze!==null?tt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,0,Oe.width,Oe.height,be.depth,Ze,Oe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ce,Ke,Oe.width,Oe.height,be.depth,0,Oe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,0,Oe.width,Oe.height,be.depth,Ze,lt,Oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ce,Ke,Oe.width,Oe.height,be.depth,0,Ze,lt,Oe.data)}else{tt&&St&&t.texStorage2D(n.TEXTURE_2D,mt,Ke,ct[0].width,ct[0].height);for(let Ce=0,ee=ct.length;Ce<ee;Ce++)Oe=ct[Ce],O.format!==qn?Ze!==null?tt?t.compressedTexSubImage2D(n.TEXTURE_2D,Ce,0,0,Oe.width,Oe.height,Ze,Oe.data):t.compressedTexImage2D(n.TEXTURE_2D,Ce,Ke,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,Oe.width,Oe.height,Ze,lt,Oe.data):t.texImage2D(n.TEXTURE_2D,Ce,Ke,Oe.width,Oe.height,0,Ze,lt,Oe.data)}else if(O.isDataArrayTexture)tt?(St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ke,be.width,be.height,be.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ze,lt,be.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ke,be.width,be.height,be.depth,0,Ze,lt,be.data);else if(O.isData3DTexture)tt?(St&&t.texStorage3D(n.TEXTURE_3D,mt,Ke,be.width,be.height,be.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ze,lt,be.data)):t.texImage3D(n.TEXTURE_3D,0,Ke,be.width,be.height,be.depth,0,Ze,lt,be.data);else if(O.isFramebufferTexture){if(St)if(tt)t.texStorage2D(n.TEXTURE_2D,mt,Ke,be.width,be.height);else{let Ce=be.width,ee=be.height;for(let Ge=0;Ge<mt;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,Ke,Ce,ee,0,Ze,lt,null),Ce>>=1,ee>>=1}}else if(ct.length>0&&ot){tt&&St&&t.texStorage2D(n.TEXTURE_2D,mt,Ke,ct[0].width,ct[0].height);for(let Ce=0,ee=ct.length;Ce<ee;Ce++)Oe=ct[Ce],tt?t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,Ze,lt,Oe):t.texImage2D(n.TEXTURE_2D,Ce,Ke,Ze,lt,Oe);O.generateMipmaps=!1}else tt?(St&&t.texStorage2D(n.TEXTURE_2D,mt,Ke,be.width,be.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ze,lt,be)):t.texImage2D(n.TEXTURE_2D,0,Ke,Ze,lt,be);w(O,ot)&&A(Te),Xe.__version=ve.version,O.onUpdate&&O.onUpdate(O)}W.__version=O.version}function Se(W,O,re){if(O.image.length!==6)return;let Te=ie(W,O),Ee=O.source;t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+re);let ve=i.get(Ee);if(Ee.version!==ve.__version||Te===!0){t.activeTexture(n.TEXTURE0+re);let Xe=Pt.getPrimaries(Pt.workingColorSpace),Ne=O.colorSpace===Nn?null:Pt.getPrimaries(O.colorSpace),Ue=O.colorSpace===Nn||Xe===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,O.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,O.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Ye=O.isCompressedTexture||O.image[0].isCompressedTexture,at=O.image[0]&&O.image[0].isDataTexture,be=[];for(let Ce=0;Ce<6;Ce++)!Ye&&!at?be[Ce]=C(O.image[Ce],!1,!0,s.maxCubemapSize):be[Ce]=at?O.image[Ce].image:O.image[Ce],be[Ce]=Fe(O,be[Ce]);let ot=be[0],Ze=x(ot)||o,lt=r.convert(O.format,O.colorSpace),Ke=r.convert(O.type),Oe=G(O.internalFormat,lt,Ke,O.colorSpace),ct=o&&O.isVideoTexture!==!0,tt=ve.__version===void 0||Te===!0,St=L(O,ot,Ze);J(n.TEXTURE_CUBE_MAP,O,Ze);let mt;if(Ye){ct&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Oe,ot.width,ot.height);for(let Ce=0;Ce<6;Ce++){mt=be[Ce].mipmaps;for(let ee=0;ee<mt.length;ee++){let Ge=mt[ee];O.format!==qn?lt!==null?ct?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ee,0,0,Ge.width,Ge.height,lt,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ee,Oe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ee,0,0,Ge.width,Ge.height,lt,Ke,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ee,Oe,Ge.width,Ge.height,0,lt,Ke,Ge.data)}}}else{mt=O.mipmaps,ct&&tt&&(mt.length>0&&St++,t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Oe,be[0].width,be[0].height));for(let Ce=0;Ce<6;Ce++)if(at){ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,be[Ce].width,be[Ce].height,lt,Ke,be[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Oe,be[Ce].width,be[Ce].height,0,lt,Ke,be[Ce].data);for(let ee=0;ee<mt.length;ee++){let He=mt[ee].image[Ce].image;ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ee+1,0,0,He.width,He.height,lt,Ke,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ee+1,Oe,He.width,He.height,0,lt,Ke,He.data)}}else{ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,lt,Ke,be[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Oe,lt,Ke,be[Ce]);for(let ee=0;ee<mt.length;ee++){let Ge=mt[ee];ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ee+1,0,0,lt,Ke,Ge.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ee+1,Oe,lt,Ke,Ge.image[Ce])}}}w(O,Ze)&&A(n.TEXTURE_CUBE_MAP),ve.__version=Ee.version,O.onUpdate&&O.onUpdate(O)}W.__version=O.version}function Ae(W,O,re,Te,Ee,ve){let Xe=r.convert(re.format,re.colorSpace),Ne=r.convert(re.type),Ue=G(re.internalFormat,Xe,Ne,re.colorSpace);if(!i.get(O).__hasExternalTextures){let at=Math.max(1,O.width>>ve),be=Math.max(1,O.height>>ve);Ee===n.TEXTURE_3D||Ee===n.TEXTURE_2D_ARRAY?t.texImage3D(Ee,ve,Ue,at,be,O.depth,0,Xe,Ne,null):t.texImage2D(Ee,ve,Ue,at,be,0,Xe,Ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,W),ge(O)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,Ee,i.get(re).__webglTexture,0,we(O)):(Ee===n.TEXTURE_2D||Ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Te,Ee,i.get(re).__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(W,O,re){if(n.bindRenderbuffer(n.RENDERBUFFER,W),O.depthBuffer&&!O.stencilBuffer){let Te=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(re||ge(O)){let Ee=O.depthTexture;Ee&&Ee.isDepthTexture&&(Ee.type===Ui?Te=n.DEPTH_COMPONENT32F:Ee.type===Ii&&(Te=n.DEPTH_COMPONENT24));let ve=we(O);ge(O)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,Te,O.width,O.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,Te,O.width,O.height)}else n.renderbufferStorage(n.RENDERBUFFER,Te,O.width,O.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,W)}else if(O.depthBuffer&&O.stencilBuffer){let Te=we(O);re&&ge(O)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,n.DEPTH24_STENCIL8,O.width,O.height):ge(O)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,n.DEPTH24_STENCIL8,O.width,O.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,W)}else{let Te=O.isWebGLMultipleRenderTargets===!0?O.texture:[O.texture];for(let Ee=0;Ee<Te.length;Ee++){let ve=Te[Ee],Xe=r.convert(ve.format,ve.colorSpace),Ne=r.convert(ve.type),Ue=G(ve.internalFormat,Xe,Ne,ve.colorSpace),Ye=we(O);re&&ge(O)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Ue,O.width,O.height):ge(O)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye,Ue,O.width,O.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,O.width,O.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(W,O){if(O&&O.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,W),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(O.depthTexture).__webglTexture||O.depthTexture.image.width!==O.width||O.depthTexture.image.height!==O.height)&&(O.depthTexture.image.width=O.width,O.depthTexture.image.height=O.height,O.depthTexture.needsUpdate=!0),N(O.depthTexture,0);let Te=i.get(O.depthTexture).__webglTexture,Ee=we(O);if(O.depthTexture.format===Zi)ge(O)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Te,0,Ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Te,0);else if(O.depthTexture.format===Ns)ge(O)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Te,0,Ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Te,0);else throw new Error("Unknown depthTexture format")}function Re(W){let O=i.get(W),re=W.isWebGLCubeRenderTarget===!0;if(W.depthTexture&&!O.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");qe(O.__webglFramebuffer,W)}else if(re){O.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)t.bindFramebuffer(n.FRAMEBUFFER,O.__webglFramebuffer[Te]),O.__webglDepthbuffer[Te]=n.createRenderbuffer(),ke(O.__webglDepthbuffer[Te],W,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,O.__webglFramebuffer),O.__webglDepthbuffer=n.createRenderbuffer(),ke(O.__webglDepthbuffer,W,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(W,O,re){let Te=i.get(W);O!==void 0&&Ae(Te.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),re!==void 0&&Re(W)}function K(W){let O=W.texture,re=i.get(W),Te=i.get(O);W.addEventListener("dispose",Q),W.isWebGLMultipleRenderTargets!==!0&&(Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture()),Te.__version=O.version,a.memory.textures++);let Ee=W.isWebGLCubeRenderTarget===!0,ve=W.isWebGLMultipleRenderTargets===!0,Xe=x(W)||o;if(Ee){re.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(o&&O.mipmaps&&O.mipmaps.length>0){re.__webglFramebuffer[Ne]=[];for(let Ue=0;Ue<O.mipmaps.length;Ue++)re.__webglFramebuffer[Ne][Ue]=n.createFramebuffer()}else re.__webglFramebuffer[Ne]=n.createFramebuffer()}else{if(o&&O.mipmaps&&O.mipmaps.length>0){re.__webglFramebuffer=[];for(let Ne=0;Ne<O.mipmaps.length;Ne++)re.__webglFramebuffer[Ne]=n.createFramebuffer()}else re.__webglFramebuffer=n.createFramebuffer();if(ve)if(s.drawBuffers){let Ne=W.texture;for(let Ue=0,Ye=Ne.length;Ue<Ye;Ue++){let at=i.get(Ne[Ue]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&W.samples>0&&ge(W)===!1){let Ne=ve?O:[O];re.__webglMultisampledFramebuffer=n.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Ne.length;Ue++){let Ye=Ne[Ue];re.__webglColorRenderbuffer[Ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,re.__webglColorRenderbuffer[Ue]);let at=r.convert(Ye.format,Ye.colorSpace),be=r.convert(Ye.type),ot=G(Ye.internalFormat,at,be,Ye.colorSpace,W.isXRRenderTarget===!0),Ze=we(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,ot,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,re.__webglColorRenderbuffer[Ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(re.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(re.__webglDepthRenderbuffer,W,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(n.TEXTURE_CUBE_MAP,Te.__webglTexture),J(n.TEXTURE_CUBE_MAP,O,Xe);for(let Ne=0;Ne<6;Ne++)if(o&&O.mipmaps&&O.mipmaps.length>0)for(let Ue=0;Ue<O.mipmaps.length;Ue++)Ae(re.__webglFramebuffer[Ne][Ue],W,O,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ue);else Ae(re.__webglFramebuffer[Ne],W,O,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);w(O,Xe)&&A(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){let Ne=W.texture;for(let Ue=0,Ye=Ne.length;Ue<Ye;Ue++){let at=Ne[Ue],be=i.get(at);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),J(n.TEXTURE_2D,at,Xe),Ae(re.__webglFramebuffer,W,at,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,0),w(at,Xe)&&A(n.TEXTURE_2D)}t.unbindTexture()}else{let Ne=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(o?Ne=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ne,Te.__webglTexture),J(Ne,O,Xe),o&&O.mipmaps&&O.mipmaps.length>0)for(let Ue=0;Ue<O.mipmaps.length;Ue++)Ae(re.__webglFramebuffer[Ue],W,O,n.COLOR_ATTACHMENT0,Ne,Ue);else Ae(re.__webglFramebuffer,W,O,n.COLOR_ATTACHMENT0,Ne,0);w(O,Xe)&&A(Ne),t.unbindTexture()}W.depthBuffer&&Re(W)}function Pe(W){let O=x(W)||o,re=W.isWebGLMultipleRenderTargets===!0?W.texture:[W.texture];for(let Te=0,Ee=re.length;Te<Ee;Te++){let ve=re[Te];if(w(ve,O)){let Xe=W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ne=i.get(ve).__webglTexture;t.bindTexture(Xe,Ne),A(Xe),t.unbindTexture()}}}function de(W){if(o&&W.samples>0&&ge(W)===!1){let O=W.isWebGLMultipleRenderTargets?W.texture:[W.texture],re=W.width,Te=W.height,Ee=n.COLOR_BUFFER_BIT,ve=[],Xe=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(W),Ue=W.isWebGLMultipleRenderTargets===!0;if(Ue)for(let Ye=0;Ye<O.length;Ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ye=0;Ye<O.length;Ye++){ve.push(n.COLOR_ATTACHMENT0+Ye),W.depthBuffer&&ve.push(Xe);let at=Ne.__ignoreDepthValues!==void 0?Ne.__ignoreDepthValues:!1;if(at===!1&&(W.depthBuffer&&(Ee|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&(Ee|=n.STENCIL_BUFFER_BIT)),Ue&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ye]),at===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Xe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Xe])),Ue){let be=i.get(O[Ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,be,0)}n.blitFramebuffer(0,0,re,Te,0,0,re,Te,Ee,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ue)for(let Ye=0;Ye<O.length;Ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ye]);let at=i.get(O[Ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.TEXTURE_2D,at,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}}function we(W){return Math.min(s.maxSamples,W.samples)}function ge(W){let O=i.get(W);return o&&W.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function Be(W){let O=a.render.frame;u.get(W)!==O&&(u.set(W,O),W.update())}function Fe(W,O){let re=W.colorSpace,Te=W.format,Ee=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||W.format===Xo||re!==vi&&re!==Nn&&(Pt.getTransfer(re)===Ot?o===!1?e.has("EXT_sRGB")===!0&&Te===qn?(W.format=Xo,W.minFilter=Dn,W.generateMipmaps=!1):O=pa.sRGBToLinear(O):(Te!==qn||Ee!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),O}this.allocateTextureUnit=l,this.resetTextureUnits=me,this.setTexture2D=N,this.setTexture2DArray=j,this.setTexture3D=R,this.setTextureCube=v,this.rebindTextures=$e,this.setupRenderTarget=K,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ge}function pg(n,e,t){let i=t.isWebGL2;function s(r,a=Nn){let o,c=Pt.getTransfer(a);if(r===Oi)return n.UNSIGNED_BYTE;if(r===zh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Vh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===of)return n.BYTE;if(r===lf)return n.SHORT;if(r===Pl)return n.UNSIGNED_SHORT;if(r===Bh)return n.INT;if(r===Ii)return n.UNSIGNED_INT;if(r===Ui)return n.FLOAT;if(r===hr)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===cf)return n.ALPHA;if(r===qn)return n.RGBA;if(r===hf)return n.LUMINANCE;if(r===uf)return n.LUMINANCE_ALPHA;if(r===Zi)return n.DEPTH_COMPONENT;if(r===Ns)return n.DEPTH_STENCIL;if(r===Xo)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ff)return n.RED;if(r===Gh)return n.RED_INTEGER;if(r===df)return n.RG;if(r===Hh)return n.RG_INTEGER;if(r===Wh)return n.RGBA_INTEGER;if(r===ro||r===ao||r===oo||r===lo)if(c===Ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ro)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ro)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ao)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===oo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===lo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fc||r===dc||r===pc||r===mc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===fc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===mc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===gc||r===yc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===gc)return c===Ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===yc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_c||r===xc||r===vc||r===bc||r===Mc||r===Sc||r===wc||r===Tc||r===Ec||r===Ac||r===Cc||r===Rc||r===Pc||r===kc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===_c)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===bc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Sc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Tc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ec)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ac)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Cc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Pc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===kc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===co||r===Lc||r===Ic)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===co)return c===Ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Lc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ic)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===pf||r===Uc||r===Dc||r===Nc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===co)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Uc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Dc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ji?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ol=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qt=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let C of e.hand.values()){let x=t.getJointPose(C,i),y=this._getHandJoint(h,C);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}let u=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],m=u.position.distanceTo(p.position),g=.02,S=.005;h.inputState.pinching&&m>g+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=g-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ll=class extends Bi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,p=null,m=null,g=null,S=null,C=t.getContextAttributes(),x=null,y=null,w=[],A=[],G=new De,L=null,B=new Sn;B.layers.enable(1),B.viewport=new Xt;let z=new Sn;z.layers.enable(2),z.viewport=new Xt;let Q=[B,z],I=new ol;I.layers.enable(1),I.layers.enable(2);let _=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ie=w[J];return ie===void 0&&(ie=new rr,w[J]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(J){let ie=w[J];return ie===void 0&&(ie=new rr,w[J]=ie),ie.getGripSpace()},this.getHand=function(J){let ie=w[J];return ie===void 0&&(ie=new rr,w[J]=ie),ie.getHandSpace()};function Z(J){let ie=A.indexOf(J.inputSource);if(ie===-1)return;let ue=w[ie];ue!==void 0&&(ue.update(J.inputSource,J.frame,h||a),ue.dispatchEvent({type:J.type,data:J.inputSource}))}function me(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",me),s.removeEventListener("inputsourceschange",l);for(let J=0;J<w.length;J++){let ie=A[J];ie!==null&&(A[J]=null,w[J].disconnect(ie))}_=null,q=null,e.setRenderTarget(x),g=null,m=null,p=null,s=null,y=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(G.width,G.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return p},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",me),s.addEventListener("inputsourceschange",l),C.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(G),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ie={antialias:s.renderState.layers===void 0?C.antialias:!0,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new bi(g.framebufferWidth,g.framebufferHeight,{format:qn,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil})}else{let ie=null,ue=null,Se=null;C.depth&&(Se=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=C.stencil?Ns:Zi,ue=C.stencil?ji:Ii);let Ae={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};p=new XRWebGLBinding(s,t),m=p.createProjectionLayer(Ae),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new bi(m.textureWidth,m.textureHeight,{format:qn,type:Oi,depthTexture:new wa(m.textureWidth,m.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0});let ke=e.properties.get(y);ke.__ignoreDepthValues=m.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function l(J){for(let ie=0;ie<J.removed.length;ie++){let ue=J.removed[ie],Se=A.indexOf(ue);Se>=0&&(A[Se]=null,w[Se].disconnect(ue))}for(let ie=0;ie<J.added.length;ie++){let ue=J.added[ie],Se=A.indexOf(ue);if(Se===-1){for(let ke=0;ke<w.length;ke++)if(ke>=A.length){A.push(ue),Se=ke;break}else if(A[ke]===null){A[ke]=ue,Se=ke;break}if(Se===-1)break}let Ae=w[Se];Ae&&Ae.connect(ue)}}let P=new se,N=new se;function j(J,ie,ue){P.setFromMatrixPosition(ie.matrixWorld),N.setFromMatrixPosition(ue.matrixWorld);let Se=P.distanceTo(N),Ae=ie.projectionMatrix.elements,ke=ue.projectionMatrix.elements,qe=Ae[14]/(Ae[10]-1),Re=Ae[14]/(Ae[10]+1),$e=(Ae[9]+1)/Ae[5],K=(Ae[9]-1)/Ae[5],Pe=(Ae[8]-1)/Ae[0],de=(ke[8]+1)/ke[0],we=qe*Pe,ge=qe*de,Be=Se/(-Pe+de),Fe=Be*-Pe;ie.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Fe),J.translateZ(Be),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let W=qe+Be,O=Re+Be,re=we-Fe,Te=ge+(Se-Fe),Ee=$e*Re/O*W,ve=K*Re/O*W;J.projectionMatrix.makePerspective(re,Te,Ee,ve,W,O),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function R(J,ie){ie===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ie.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;I.near=z.near=B.near=J.near,I.far=z.far=B.far=J.far,(_!==I.near||q!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),_=I.near,q=I.far);let ie=J.parent,ue=I.cameras;R(I,ie);for(let Se=0;Se<ue.length;Se++)R(ue[Se],ie);ue.length===2?j(I,B,z):I.projectionMatrix.copy(B.projectionMatrix),v(J,I,ie)};function v(J,ie,ue){ue===null?J.matrix.copy(ie.matrixWorld):(J.matrix.copy(ue.matrixWorld),J.matrix.invert(),J.matrix.multiply(ie.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(m===null&&g===null))return c},this.setFoveation=function(J){c=J,m!==null&&(m.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)};let T=null;function U(J,ie){if(u=ie.getViewerPose(h||a),S=ie,u!==null){let ue=u.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let Se=!1;ue.length!==I.cameras.length&&(I.cameras.length=0,Se=!0);for(let Ae=0;Ae<ue.length;Ae++){let ke=ue[Ae],qe=null;if(g!==null)qe=g.getViewport(ke);else{let $e=p.getViewSubImage(m,ke);qe=$e.viewport,Ae===0&&(e.setRenderTargetTextures(y,$e.colorTexture,m.ignoreDepthValues?void 0:$e.depthStencilTexture),e.setRenderTarget(y))}let Re=Q[Ae];Re===void 0&&(Re=new Sn,Re.layers.enable(Ae),Re.viewport=new Xt,Q[Ae]=Re),Re.matrix.fromArray(ke.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(ke.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(qe.x,qe.y,qe.width,qe.height),Ae===0&&(I.matrix.copy(Re.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Se===!0&&I.cameras.push(Re)}}for(let ue=0;ue<w.length;ue++){let Se=A[ue],Ae=w[ue];Se!==null&&Ae!==void 0&&Ae.update(Se,ie,h||a)}T&&T(J,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),S=null}let te=new Jh;te.setAnimationLoop(U),this.setAnimationLoop=function(J){T=J},this.dispose=function(){}}};function gg(n,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function i(x,y){y.color.getRGB(x.fogColor.value,Zh(n)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function s(x,y,w,A,G){y.isMeshBasicMaterial||y.isMeshLambertMaterial?r(x,y):y.isMeshToonMaterial?(r(x,y),p(x,y)):y.isMeshPhongMaterial?(r(x,y),u(x,y)):y.isMeshStandardMaterial?(r(x,y),m(x,y),y.isMeshPhysicalMaterial&&g(x,y,G)):y.isMeshMatcapMaterial?(r(x,y),S(x,y)):y.isMeshDepthMaterial?r(x,y):y.isMeshDistanceMaterial?(r(x,y),C(x,y)):y.isMeshNormalMaterial?r(x,y):y.isLineBasicMaterial?(a(x,y),y.isLineDashedMaterial&&o(x,y)):y.isPointsMaterial?c(x,y,w,A):y.isSpriteMaterial?h(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Tn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Tn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);let w=e.get(y).envMap;if(w&&(x.envMap.value=w,x.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap){x.lightMap.value=y.lightMap;let A=n._useLegacyLights===!0?Math.PI:1;x.lightMapIntensity.value=y.lightMapIntensity*A,t(y.lightMap,x.lightMapTransform)}y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function a(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function o(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function c(x,y,w,A){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*w,x.scale.value=A*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function h(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function u(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function p(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function m(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),e.get(y).envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function g(x,y,w){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Tn&&x.clearcoatNormalScale.value.negate())),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function S(x,y){y.matcap&&(x.matcap.value=y.matcap)}function C(x,y){let w=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yg(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(w,A){let G=A.program;i.uniformBlockBinding(w,G)}function h(w,A){let G=s[w.id];G===void 0&&(S(w),G=u(w),s[w.id]=G,w.addEventListener("dispose",x));let L=A.program;i.updateUBOMapping(w,L);let B=e.render.frame;r[w.id]!==B&&(m(w),r[w.id]=B)}function u(w){let A=p();w.__bindingPointIndex=A;let G=n.createBuffer(),L=w.__size,B=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,G),n.bufferData(n.UNIFORM_BUFFER,L,B),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,G),G}function p(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(w){let A=s[w.id],G=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let B=0,z=G.length;B<z;B++){let Q=Array.isArray(G[B])?G[B]:[G[B]];for(let I=0,_=Q.length;I<_;I++){let q=Q[I];if(g(q,B,I,L)===!0){let Z=q.__offset,me=Array.isArray(q.value)?q.value:[q.value],l=0;for(let P=0;P<me.length;P++){let N=me[P],j=C(N);typeof N=="number"||typeof N=="boolean"?(q.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,Z+l,q.__data)):N.isMatrix3?(q.__data[0]=N.elements[0],q.__data[1]=N.elements[1],q.__data[2]=N.elements[2],q.__data[3]=0,q.__data[4]=N.elements[3],q.__data[5]=N.elements[4],q.__data[6]=N.elements[5],q.__data[7]=0,q.__data[8]=N.elements[6],q.__data[9]=N.elements[7],q.__data[10]=N.elements[8],q.__data[11]=0):(N.toArray(q.__data,l),l+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Z,q.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(w,A,G,L){let B=w.value,z=A+"_"+G;if(L[z]===void 0)return typeof B=="number"||typeof B=="boolean"?L[z]=B:L[z]=B.clone(),!0;{let Q=L[z];if(typeof B=="number"||typeof B=="boolean"){if(Q!==B)return L[z]=B,!0}else if(Q.equals(B)===!1)return Q.copy(B),!0}return!1}function S(w){let A=w.uniforms,G=0,L=16;for(let z=0,Q=A.length;z<Q;z++){let I=Array.isArray(A[z])?A[z]:[A[z]];for(let _=0,q=I.length;_<q;_++){let Z=I[_],me=Array.isArray(Z.value)?Z.value:[Z.value];for(let l=0,P=me.length;l<P;l++){let N=me[l],j=C(N),R=G%L;R!==0&&L-R<j.boundary&&(G+=L-R),Z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=G,G+=j.storage}}}let B=G%L;return B>0&&(G+=L-B),w.__size=G,w.__cache={},this}function C(w){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),A}function x(w){let A=w.target;A.removeEventListener("dispose",x);let G=a.indexOf(A.__bindingPointIndex);a.splice(G,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function y(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:h,dispose:y}}var dr=class{constructor(e={}){let{canvas:t=Ef(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let m;i!==null?m=i.getContextAttributes().alpha:m=a;let g=new Uint32Array(4),S=new Int32Array(4),C=null,x=null,y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this._useLegacyLights=!1,this.toneMapping=Ni,this.toneMappingExposure=1;let A=this,G=!1,L=0,B=0,z=null,Q=-1,I=null,_=new Xt,q=new Xt,Z=null,me=new Qe(0),l=0,P=t.width,N=t.height,j=1,R=null,v=null,T=new Xt(0,0,P,N),U=new Xt(0,0,P,N),te=!1,J=new fr,ie=!1,ue=!1,Se=null,Ae=new $t,ke=new De,qe=new se,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $e(){return z===null?j:1}let K=i;function Pe(H,he){for(let fe=0;fe<H.length;fe++){let pe=H[fe],le=t.getContext(pe,he);if(le!==null)return le}return null}try{let H={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",ee,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),K===null){let he=["webgl2","webgl","experimental-webgl"];if(A.isWebGL1Renderer===!0&&he.shift(),K=Pe(he,H),K===null)throw Pe(he)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&K instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),K.getShaderPrecisionFormat===void 0&&(K.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let de,we,ge,Be,Fe,W,O,re,Te,Ee,ve,Xe,Ne,Ue,Ye,at,be,ot,Ze,lt,Ke,Oe,ct,tt;function St(){de=new Nm(K),we=new Pm(K,de,e),de.init(we),Oe=new pg(K,de,we),ge=new fg(K,de,we),Be=new Bm(K),Fe=new eg,W=new dg(K,de,ge,Fe,we,Oe,Be),O=new Lm(A),re=new Dm(A),Te=new $f(K,we),ct=new Cm(K,de,Te,we),Ee=new Om(K,Te,Be,ct),ve=new Hm(K,Ee,Te,Be),Ze=new Gm(K,we,W),at=new km(Fe),Xe=new Q0(A,O,re,de,we,ct,at),Ne=new gg(A,Fe),Ue=new ng,Ye=new lg(de,we),ot=new Am(A,O,re,ge,ve,m,c),be=new ug(A,ve,we),tt=new yg(K,Be,we,ge),lt=new Rm(K,de,Be,we),Ke=new Fm(K,de,Be,we),Be.programs=Xe.programs,A.capabilities=we,A.extensions=de,A.properties=Fe,A.renderLists=Ue,A.shadowMap=be,A.state=ge,A.info=Be}St();let mt=new ll(A,K);this.xr=mt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let H=de.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=de.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(H){H!==void 0&&(j=H,this.setSize(P,N,!1))},this.getSize=function(H){return H.set(P,N)},this.setSize=function(H,he,fe=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=H,N=he,t.width=Math.floor(H*j),t.height=Math.floor(he*j),fe===!0&&(t.style.width=H+"px",t.style.height=he+"px"),this.setViewport(0,0,H,he)},this.getDrawingBufferSize=function(H){return H.set(P*j,N*j).floor()},this.setDrawingBufferSize=function(H,he,fe){P=H,N=he,j=fe,t.width=Math.floor(H*fe),t.height=Math.floor(he*fe),this.setViewport(0,0,H,he)},this.getCurrentViewport=function(H){return H.copy(_)},this.getViewport=function(H){return H.copy(T)},this.setViewport=function(H,he,fe,pe){H.isVector4?T.set(H.x,H.y,H.z,H.w):T.set(H,he,fe,pe),ge.viewport(_.copy(T).multiplyScalar(j).floor())},this.getScissor=function(H){return H.copy(U)},this.setScissor=function(H,he,fe,pe){H.isVector4?U.set(H.x,H.y,H.z,H.w):U.set(H,he,fe,pe),ge.scissor(q.copy(U).multiplyScalar(j).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(H){ge.setScissorTest(te=H)},this.setOpaqueSort=function(H){R=H},this.setTransparentSort=function(H){v=H},this.getClearColor=function(H){return H.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(H=!0,he=!0,fe=!0){let pe=0;if(H){let le=!1;if(z!==null){let We=z.texture.format;le=We===Wh||We===Hh||We===Gh}if(le){let We=z.texture.type,Ie=We===Oi||We===Ii||We===Pl||We===ji||We===zh||We===Vh,st=ot.getClearColor(),Je=ot.getClearAlpha(),ut=st.r,ft=st.g,dt=st.b;Ie?(g[0]=ut,g[1]=ft,g[2]=dt,g[3]=Je,K.clearBufferuiv(K.COLOR,0,g)):(S[0]=ut,S[1]=ft,S[2]=dt,S[3]=Je,K.clearBufferiv(K.COLOR,0,S))}else pe|=K.COLOR_BUFFER_BIT}he&&(pe|=K.DEPTH_BUFFER_BIT),fe&&(pe|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",ee,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Ue.dispose(),Ye.dispose(),Fe.dispose(),O.dispose(),re.dispose(),ve.dispose(),ct.dispose(),tt.dispose(),Xe.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Jt),mt.removeEventListener("sessionend",it),Se&&(Se.dispose(),Se=null),Bt.stop()};function Ce(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function ee(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let H=Be.autoReset,he=be.enabled,fe=be.autoUpdate,pe=be.needsUpdate,le=be.type;St(),Be.autoReset=H,be.enabled=he,be.autoUpdate=fe,be.needsUpdate=pe,be.type=le}function Ge(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function He(H){let he=H.target;he.removeEventListener("dispose",He),nt(he)}function nt(H){ze(H),Fe.remove(H)}function ze(H){let he=Fe.get(H).programs;he!==void 0&&(he.forEach(function(fe){Xe.releaseProgram(fe)}),H.isShaderMaterial&&Xe.releaseShaderCache(H))}this.renderBufferDirect=function(H,he,fe,pe,le,We){he===null&&(he=Re);let Ie=le.isMesh&&le.matrixWorld.determinant()<0,st=In(H,he,fe,pe,le);ge.setMaterial(pe,Ie);let Je=fe.index,ut=1;if(pe.wireframe===!0){if(Je=Ee.getWireframeAttribute(fe),Je===void 0)return;ut=2}let ft=fe.drawRange,dt=fe.attributes.position,Rt=ft.start*ut,en=(ft.start+ft.count)*ut;We!==null&&(Rt=Math.max(Rt,We.start*ut),en=Math.min(en,(We.start+We.count)*ut)),Je!==null?(Rt=Math.max(Rt,0),en=Math.min(en,Je.count)):dt!=null&&(Rt=Math.max(Rt,0),en=Math.min(en,dt.count));let zt=en-Rt;if(zt<0||zt===1/0)return;ct.setup(le,pe,st,fe,Je);let bn,Ct=lt;if(Je!==null&&(bn=Te.get(Je),Ct=Ke,Ct.setIndex(bn)),le.isMesh)pe.wireframe===!0?(ge.setLineWidth(pe.wireframeLinewidth*$e()),Ct.setMode(K.LINES)):Ct.setMode(K.TRIANGLES);else if(le.isLine){let yt=pe.linewidth;yt===void 0&&(yt=1),ge.setLineWidth(yt*$e()),le.isLineSegments?Ct.setMode(K.LINES):le.isLineLoop?Ct.setMode(K.LINE_LOOP):Ct.setMode(K.LINE_STRIP)}else le.isPoints?Ct.setMode(K.POINTS):le.isSprite&&Ct.setMode(K.TRIANGLES);if(le.isBatchedMesh)Ct.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else if(le.isInstancedMesh)Ct.renderInstances(Rt,zt,le.count);else if(fe.isInstancedBufferGeometry){let yt=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,ei=Math.min(fe.instanceCount,yt);Ct.renderInstances(Rt,zt,ei)}else Ct.render(Rt,zt)};function gt(H,he,fe){H.transparent===!0&&H.side===_i&&H.forceSinglePass===!1?(H.side=Tn,H.needsUpdate=!0,Qn(H,he,fe),H.side=Fi,H.needsUpdate=!0,Qn(H,he,fe),H.side=_i):Qn(H,he,fe)}this.compile=function(H,he,fe=null){fe===null&&(fe=H),x=Ye.get(fe),x.init(),w.push(x),fe.traverseVisible(function(le){le.isLight&&le.layers.test(he.layers)&&(x.pushLight(le),le.castShadow&&x.pushShadow(le))}),H!==fe&&H.traverseVisible(function(le){le.isLight&&le.layers.test(he.layers)&&(x.pushLight(le),le.castShadow&&x.pushShadow(le))}),x.setupLights(A._useLegacyLights);let pe=new Set;return H.traverse(function(le){let We=le.material;if(We)if(Array.isArray(We))for(let Ie=0;Ie<We.length;Ie++){let st=We[Ie];gt(st,fe,le),pe.add(st)}else gt(We,fe,le),pe.add(We)}),w.pop(),x=null,pe},this.compileAsync=function(H,he,fe=null){let pe=this.compile(H,he,fe);return new Promise(le=>{function We(){if(pe.forEach(function(Ie){Fe.get(Ie).currentProgram.isReady()&&pe.delete(Ie)}),pe.size===0){le(H);return}setTimeout(We,10)}de.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let pt=null;function It(H){pt&&pt(H)}function Jt(){Bt.stop()}function it(){Bt.start()}let Bt=new Jh;Bt.setAnimationLoop(It),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(H){pt=H,mt.setAnimationLoop(H),H===null?Bt.stop():Bt.start()},mt.addEventListener("sessionstart",Jt),mt.addEventListener("sessionend",it),this.render=function(H,he){if(he!==void 0&&he.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),he.parent===null&&he.matrixWorldAutoUpdate===!0&&he.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(he),he=mt.getCamera()),H.isScene===!0&&H.onBeforeRender(A,H,he,z),x=Ye.get(H,w.length),x.init(),w.push(x),Ae.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),J.setFromProjectionMatrix(Ae),ue=this.localClippingEnabled,ie=at.init(this.clippingPlanes,ue),C=Ue.get(H,y.length),C.init(),y.push(C),vn(H,he,0,A.sortObjects),C.finish(),A.sortObjects===!0&&C.sort(R,v),this.info.render.frame++,ie===!0&&at.beginShadows();let fe=x.state.shadowsArray;if(be.render(fe,H,he),ie===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset(),ot.render(C,H),x.setupLights(A._useLegacyLights),he.isArrayCamera){let pe=he.cameras;for(let le=0,We=pe.length;le<We;le++){let Ie=pe[le];Fn(C,H,Ie,Ie.viewport)}}else Fn(C,H,he);z!==null&&(W.updateMultisampleRenderTarget(z),W.updateRenderTargetMipmap(z)),H.isScene===!0&&H.onAfterRender(A,H,he),ct.resetDefaultState(),Q=-1,I=null,w.pop(),w.length>0?x=w[w.length-1]:x=null,y.pop(),y.length>0?C=y[y.length-1]:C=null};function vn(H,he,fe,pe){if(H.visible===!1)return;if(H.layers.test(he.layers)){if(H.isGroup)fe=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(he);else if(H.isLight)x.pushLight(H),H.castShadow&&x.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||J.intersectsSprite(H)){pe&&qe.setFromMatrixPosition(H.matrixWorld).applyMatrix4(Ae);let Ie=ve.update(H),st=H.material;st.visible&&C.push(H,Ie,st,fe,qe.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||J.intersectsObject(H))){let Ie=ve.update(H),st=H.material;if(pe&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),qe.copy(H.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),qe.copy(Ie.boundingSphere.center)),qe.applyMatrix4(H.matrixWorld).applyMatrix4(Ae)),Array.isArray(st)){let Je=Ie.groups;for(let ut=0,ft=Je.length;ut<ft;ut++){let dt=Je[ut],Rt=st[dt.materialIndex];Rt&&Rt.visible&&C.push(H,Ie,Rt,fe,qe.z,dt)}}else st.visible&&C.push(H,Ie,st,fe,qe.z,null)}}let We=H.children;for(let Ie=0,st=We.length;Ie<st;Ie++)vn(We[Ie],he,fe,pe)}function Fn(H,he,fe,pe){let le=H.opaque,We=H.transmissive,Ie=H.transparent;x.setupLightsView(fe),ie===!0&&at.setGlobalState(A.clippingPlanes,fe),We.length>0&&ci(le,We,he,fe),pe&&ge.viewport(_.copy(pe)),le.length>0&&Ut(le,he,fe),We.length>0&&Ut(We,he,fe),Ie.length>0&&Ut(Ie,he,fe),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ci(H,he,fe,pe){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;let We=we.isWebGL2;Se===null&&(Se=new bi(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")?hr:Oi,minFilter:cr,samples:We?4:0})),A.getDrawingBufferSize(ke),We?Se.setSize(ke.x,ke.y):Se.setSize($o(ke.x),$o(ke.y));let Ie=A.getRenderTarget();A.setRenderTarget(Se),A.getClearColor(me),l=A.getClearAlpha(),l<1&&A.setClearColor(16777215,.5),A.clear();let st=A.toneMapping;A.toneMapping=Ni,Ut(H,fe,pe),W.updateMultisampleRenderTarget(Se),W.updateRenderTargetMipmap(Se);let Je=!1;for(let ut=0,ft=he.length;ut<ft;ut++){let dt=he[ut],Rt=dt.object,en=dt.geometry,zt=dt.material,bn=dt.group;if(zt.side===_i&&Rt.layers.test(pe.layers)){let Ct=zt.side;zt.side=Tn,zt.needsUpdate=!0,hi(Rt,fe,pe,en,zt,bn),zt.side=Ct,zt.needsUpdate=!0,Je=!0}}Je===!0&&(W.updateMultisampleRenderTarget(Se),W.updateRenderTargetMipmap(Se)),A.setRenderTarget(Ie),A.setClearColor(me,l),A.toneMapping=st}function Ut(H,he,fe){let pe=he.isScene===!0?he.overrideMaterial:null;for(let le=0,We=H.length;le<We;le++){let Ie=H[le],st=Ie.object,Je=Ie.geometry,ut=pe===null?Ie.material:pe,ft=Ie.group;st.layers.test(fe.layers)&&hi(st,he,fe,Je,ut,ft)}}function hi(H,he,fe,pe,le,We){H.onBeforeRender(A,he,fe,pe,le,We),H.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),le.onBeforeRender(A,he,fe,pe,H,We),le.transparent===!0&&le.side===_i&&le.forceSinglePass===!1?(le.side=Tn,le.needsUpdate=!0,A.renderBufferDirect(fe,he,pe,le,H,We),le.side=Fi,le.needsUpdate=!0,A.renderBufferDirect(fe,he,pe,le,H,We),le.side=_i):A.renderBufferDirect(fe,he,pe,le,H,We),H.onAfterRender(A,he,fe,pe,le,We)}function Qn(H,he,fe){he.isScene!==!0&&(he=Re);let pe=Fe.get(H),le=x.state.lights,We=x.state.shadowsArray,Ie=le.state.version,st=Xe.getParameters(H,le.state,We,he,fe),Je=Xe.getProgramCacheKey(st),ut=pe.programs;pe.environment=H.isMeshStandardMaterial?he.environment:null,pe.fog=he.fog,pe.envMap=(H.isMeshStandardMaterial?re:O).get(H.envMap||pe.environment),ut===void 0&&(H.addEventListener("dispose",He),ut=new Map,pe.programs=ut);let ft=ut.get(Je);if(ft!==void 0){if(pe.currentProgram===ft&&pe.lightsStateVersion===Ie)return Bn(H,st),ft}else st.uniforms=Xe.getUniforms(H),H.onBuild(fe,st,A),H.onBeforeCompile(st,A),ft=Xe.acquireProgram(st,Je),ut.set(Je,ft),pe.uniforms=st.uniforms;let dt=pe.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(dt.clippingPlanes=at.uniform),Bn(H,st),pe.needsLights=ui(H),pe.lightsStateVersion=Ie,pe.needsLights&&(dt.ambientLightColor.value=le.state.ambient,dt.lightProbe.value=le.state.probe,dt.directionalLights.value=le.state.directional,dt.directionalLightShadows.value=le.state.directionalShadow,dt.spotLights.value=le.state.spot,dt.spotLightShadows.value=le.state.spotShadow,dt.rectAreaLights.value=le.state.rectArea,dt.ltc_1.value=le.state.rectAreaLTC1,dt.ltc_2.value=le.state.rectAreaLTC2,dt.pointLights.value=le.state.point,dt.pointLightShadows.value=le.state.pointShadow,dt.hemisphereLights.value=le.state.hemi,dt.directionalShadowMap.value=le.state.directionalShadowMap,dt.directionalShadowMatrix.value=le.state.directionalShadowMatrix,dt.spotShadowMap.value=le.state.spotShadowMap,dt.spotLightMatrix.value=le.state.spotLightMatrix,dt.spotLightMap.value=le.state.spotLightMap,dt.pointShadowMap.value=le.state.pointShadowMap,dt.pointShadowMatrix.value=le.state.pointShadowMatrix),pe.currentProgram=ft,pe.uniformsList=null,ft}function Ln(H){if(H.uniformsList===null){let he=H.currentProgram.getUniforms();H.uniformsList=Is.seqWithValue(he.seq,H.uniforms)}return H.uniformsList}function Bn(H,he){let fe=Fe.get(H);fe.outputColorSpace=he.outputColorSpace,fe.batching=he.batching,fe.instancing=he.instancing,fe.instancingColor=he.instancingColor,fe.skinning=he.skinning,fe.morphTargets=he.morphTargets,fe.morphNormals=he.morphNormals,fe.morphColors=he.morphColors,fe.morphTargetsCount=he.morphTargetsCount,fe.numClippingPlanes=he.numClippingPlanes,fe.numIntersection=he.numClipIntersection,fe.vertexAlphas=he.vertexAlphas,fe.vertexTangents=he.vertexTangents,fe.toneMapping=he.toneMapping}function In(H,he,fe,pe,le){he.isScene!==!0&&(he=Re),W.resetTextureUnits();let We=he.fog,Ie=pe.isMeshStandardMaterial?he.environment:null,st=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:vi,Je=(pe.isMeshStandardMaterial?re:O).get(pe.envMap||Ie),ut=pe.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ft=!!fe.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),dt=!!fe.morphAttributes.position,Rt=!!fe.morphAttributes.normal,en=!!fe.morphAttributes.color,zt=Ni;pe.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(zt=A.toneMapping);let bn=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Ct=bn!==void 0?bn.length:0,yt=Fe.get(pe),ei=x.state.lights;if(ie===!0&&(ue===!0||H!==I)){let X=H===I&&pe.id===Q;at.setState(pe,H,X)}let Dt=!1;pe.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==ei.state.version||yt.outputColorSpace!==st||le.isBatchedMesh&&yt.batching===!1||!le.isBatchedMesh&&yt.batching===!0||le.isInstancedMesh&&yt.instancing===!1||!le.isInstancedMesh&&yt.instancing===!0||le.isSkinnedMesh&&yt.skinning===!1||!le.isSkinnedMesh&&yt.skinning===!0||le.isInstancedMesh&&yt.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&yt.instancingColor===!1&&le.instanceColor!==null||yt.envMap!==Je||pe.fog===!0&&yt.fog!==We||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==at.numPlanes||yt.numIntersection!==at.numIntersection)||yt.vertexAlphas!==ut||yt.vertexTangents!==ft||yt.morphTargets!==dt||yt.morphNormals!==Rt||yt.morphColors!==en||yt.toneMapping!==zt||we.isWebGL2===!0&&yt.morphTargetsCount!==Ct)&&(Dt=!0):(Dt=!0,yt.__version=pe.version);let mn=yt.currentProgram;Dt===!0&&(mn=Qn(pe,he,le));let Ei=!1,d=!1,b=!1,f=mn.getUniforms(),M=yt.uniforms;if(ge.useProgram(mn.program)&&(Ei=!0,d=!0,b=!0),pe.id!==Q&&(Q=pe.id,d=!0),Ei||I!==H){f.setValue(K,"projectionMatrix",H.projectionMatrix),f.setValue(K,"viewMatrix",H.matrixWorldInverse);let X=f.map.cameraPosition;X!==void 0&&X.setValue(K,qe.setFromMatrixPosition(H.matrixWorld)),we.logarithmicDepthBuffer&&f.setValue(K,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&f.setValue(K,"isOrthographic",H.isOrthographicCamera===!0),I!==H&&(I=H,d=!0,b=!0)}if(le.isSkinnedMesh){f.setOptional(K,le,"bindMatrix"),f.setOptional(K,le,"bindMatrixInverse");let X=le.skeleton;X&&(we.floatVertexTextures?(X.boneTexture===null&&X.computeBoneTexture(),f.setValue(K,"boneTexture",X.boneTexture,W)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}le.isBatchedMesh&&(f.setOptional(K,le,"batchingTexture"),f.setValue(K,"batchingTexture",le._matricesTexture,W));let D=fe.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0&&we.isWebGL2===!0)&&Ze.update(le,fe,mn),(d||yt.receiveShadow!==le.receiveShadow)&&(yt.receiveShadow=le.receiveShadow,f.setValue(K,"receiveShadow",le.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(M.envMap.value=Je,M.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),d&&(f.setValue(K,"toneMappingExposure",A.toneMappingExposure),yt.needsLights&&zn(M,b),We&&pe.fog===!0&&Ne.refreshFogUniforms(M,We),Ne.refreshMaterialUniforms(M,pe,j,N,Se),Is.upload(K,Ln(yt),M,W)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Is.upload(K,Ln(yt),M,W),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&f.setValue(K,"center",le.center),f.setValue(K,"modelViewMatrix",le.modelViewMatrix),f.setValue(K,"normalMatrix",le.normalMatrix),f.setValue(K,"modelMatrix",le.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){let X=pe.uniformsGroups;for(let $=0,oe=X.length;$<oe;$++)if(we.isWebGL2){let E=X[$];tt.update(E,mn),tt.bind(E,mn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return mn}function zn(H,he){H.ambientLightColor.needsUpdate=he,H.lightProbe.needsUpdate=he,H.directionalLights.needsUpdate=he,H.directionalLightShadows.needsUpdate=he,H.pointLights.needsUpdate=he,H.pointLightShadows.needsUpdate=he,H.spotLights.needsUpdate=he,H.spotLightShadows.needsUpdate=he,H.rectAreaLights.needsUpdate=he,H.hemisphereLights.needsUpdate=he}function ui(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(H,he,fe){Fe.get(H.texture).__webglTexture=he,Fe.get(H.depthTexture).__webglTexture=fe;let pe=Fe.get(H);pe.__hasExternalTextures=!0,pe.__hasExternalTextures&&(pe.__autoAllocateDepthBuffer=fe===void 0,pe.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(H,he){let fe=Fe.get(H);fe.__webglFramebuffer=he,fe.__useDefaultFramebuffer=he===void 0},this.setRenderTarget=function(H,he=0,fe=0){z=H,L=he,B=fe;let pe=!0,le=null,We=!1,Ie=!1;if(H){let Je=Fe.get(H);Je.__useDefaultFramebuffer!==void 0?(ge.bindFramebuffer(K.FRAMEBUFFER,null),pe=!1):Je.__webglFramebuffer===void 0?W.setupRenderTarget(H):Je.__hasExternalTextures&&W.rebindTextures(H,Fe.get(H.texture).__webglTexture,Fe.get(H.depthTexture).__webglTexture);let ut=H.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Ie=!0);let ft=Fe.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(ft[he])?le=ft[he][fe]:le=ft[he],We=!0):we.isWebGL2&&H.samples>0&&W.useMultisampledRTT(H)===!1?le=Fe.get(H).__webglMultisampledFramebuffer:Array.isArray(ft)?le=ft[fe]:le=ft,_.copy(H.viewport),q.copy(H.scissor),Z=H.scissorTest}else _.copy(T).multiplyScalar(j).floor(),q.copy(U).multiplyScalar(j).floor(),Z=te;if(ge.bindFramebuffer(K.FRAMEBUFFER,le)&&we.drawBuffers&&pe&&ge.drawBuffers(H,le),ge.viewport(_),ge.scissor(q),ge.setScissorTest(Z),We){let Je=Fe.get(H.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+he,Je.__webglTexture,fe)}else if(Ie){let Je=Fe.get(H.texture),ut=he||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Je.__webglTexture,fe||0,ut)}Q=-1},this.readRenderTargetPixels=function(H,he,fe,pe,le,We,Ie){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=Fe.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Ie!==void 0&&(st=st[Ie]),st){ge.bindFramebuffer(K.FRAMEBUFFER,st);try{let Je=H.texture,ut=Je.format,ft=Je.type;if(ut!==qn&&Oe.convert(ut)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let dt=ft===hr&&(de.has("EXT_color_buffer_half_float")||we.isWebGL2&&de.has("EXT_color_buffer_float"));if(ft!==Oi&&Oe.convert(ft)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ft===Ui&&(we.isWebGL2||de.has("OES_texture_float")||de.has("WEBGL_color_buffer_float")))&&!dt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}he>=0&&he<=H.width-pe&&fe>=0&&fe<=H.height-le&&K.readPixels(he,fe,pe,le,Oe.convert(ut),Oe.convert(ft),We)}finally{let Je=z!==null?Fe.get(z).__webglFramebuffer:null;ge.bindFramebuffer(K.FRAMEBUFFER,Je)}}},this.copyFramebufferToTexture=function(H,he,fe=0){let pe=Math.pow(2,-fe),le=Math.floor(he.image.width*pe),We=Math.floor(he.image.height*pe);W.setTexture2D(he,0),K.copyTexSubImage2D(K.TEXTURE_2D,fe,0,0,H.x,H.y,le,We),ge.unbindTexture()},this.copyTextureToTexture=function(H,he,fe,pe=0){let le=he.image.width,We=he.image.height,Ie=Oe.convert(fe.format),st=Oe.convert(fe.type);W.setTexture2D(fe,0),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,fe.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,fe.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,fe.unpackAlignment),he.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,pe,H.x,H.y,le,We,Ie,st,he.image.data):he.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,pe,H.x,H.y,he.mipmaps[0].width,he.mipmaps[0].height,Ie,he.mipmaps[0].data):K.texSubImage2D(K.TEXTURE_2D,pe,H.x,H.y,Ie,st,he.image),pe===0&&fe.generateMipmaps&&K.generateMipmap(K.TEXTURE_2D),ge.unbindTexture()},this.copyTextureToTexture3D=function(H,he,fe,pe,le=0){if(A.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let We=H.max.x-H.min.x+1,Ie=H.max.y-H.min.y+1,st=H.max.z-H.min.z+1,Je=Oe.convert(pe.format),ut=Oe.convert(pe.type),ft;if(pe.isData3DTexture)W.setTexture3D(pe,0),ft=K.TEXTURE_3D;else if(pe.isDataArrayTexture||pe.isCompressedArrayTexture)W.setTexture2DArray(pe,0),ft=K.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,pe.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,pe.unpackAlignment);let dt=K.getParameter(K.UNPACK_ROW_LENGTH),Rt=K.getParameter(K.UNPACK_IMAGE_HEIGHT),en=K.getParameter(K.UNPACK_SKIP_PIXELS),zt=K.getParameter(K.UNPACK_SKIP_ROWS),bn=K.getParameter(K.UNPACK_SKIP_IMAGES),Ct=fe.isCompressedTexture?fe.mipmaps[le]:fe.image;K.pixelStorei(K.UNPACK_ROW_LENGTH,Ct.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ct.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,H.min.x),K.pixelStorei(K.UNPACK_SKIP_ROWS,H.min.y),K.pixelStorei(K.UNPACK_SKIP_IMAGES,H.min.z),fe.isDataTexture||fe.isData3DTexture?K.texSubImage3D(ft,le,he.x,he.y,he.z,We,Ie,st,Je,ut,Ct.data):fe.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),K.compressedTexSubImage3D(ft,le,he.x,he.y,he.z,We,Ie,st,Je,Ct.data)):K.texSubImage3D(ft,le,he.x,he.y,he.z,We,Ie,st,Je,ut,Ct),K.pixelStorei(K.UNPACK_ROW_LENGTH,dt),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Rt),K.pixelStorei(K.UNPACK_SKIP_PIXELS,en),K.pixelStorei(K.UNPACK_SKIP_ROWS,zt),K.pixelStorei(K.UNPACK_SKIP_IMAGES,bn),le===0&&pe.generateMipmaps&&K.generateMipmap(ft),ge.unbindTexture()},this.initTexture=function(H){H.isCubeTexture?W.setTextureCube(H,0):H.isData3DTexture?W.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?W.setTexture2DArray(H,0):W.setTexture2D(H,0),ge.unbindTexture()},this.resetState=function(){L=0,B=0,z=null,ge.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ll?"display-p3":"srgb",t.unpackColorSpace=Pt.workingColorSpace===Va?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Wt?Ji:qh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ji?Wt:vi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},cl=class extends dr{};cl.prototype.isWebGL1Renderer=!0;var pr=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Ta=class extends _n{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new $t,Ah=new $t,ta=[],Ch=new Mi,_g=new $t,nr=new Gt,ir=new Ki,Ea=class extends Gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ta(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),Ch.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),ir.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(i),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Ah.multiplyMatrices(i,Es),nr.matrixWorld=Ah,nr.raycast(e,ta);for(let a=0,o=ta.length;a<o;a++){let c=ta[a];c.instanceId=r,c.object=this,t.push(c)}ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ta(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var mr=class extends Rn{constructor(e,t,i,s,r,a,o,c,h){super(e,t,i,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],m=i[s+1]-u,g=(a-u)/m;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new De:new se);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new se,s=[],r=[],a=[],o=new se,c=new $t;for(let g=0;g<=e;g++){let S=g/e;s[g]=this.getTangentAt(S,new se)}r[0]=new se,a[0]=new se;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),p<=h&&(h=p,i.set(0,1,0)),m<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(an(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(o,S))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(an(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let S=1;S<=e;S++)r[S].applyMatrix4(c.makeRotationAxis(s[S],g*S)),a[S].crossVectors(s[S],r[S])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},gr=class extends On{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new De,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=c-this.aX,g=h-this.aY;c=m*u-g*p+this.aX,h=m*p+g*u+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends gr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ul(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,u,p){let m=(a-r)/h-(o-r)/(h+u)+(o-a)/u,g=(o-a)/u-(c-a)/(u+p)+(c-o)/p;m*=u,g*=u,s(a,o,m,g)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var na=new se,No=new Ul,Oo=new Ul,Fo=new Ul,Qi=class extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new se){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),h=na);let p=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=na),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,S=Math.pow(h.distanceToSquared(p),g),C=Math.pow(p.distanceToSquared(m),g),x=Math.pow(m.distanceToSquared(u),g);C<1e-4&&(C=1),S<1e-4&&(S=C),x<1e-4&&(x=C),No.initNonuniformCatmullRom(h.x,p.x,m.x,u.x,S,C,x),Oo.initNonuniformCatmullRom(h.y,p.y,m.y,u.y,S,C,x),Fo.initNonuniformCatmullRom(h.z,p.z,m.z,u.z,S,C,x)}else this.curveType==="catmullrom"&&(No.initCatmullRom(h.x,p.x,m.x,u.x,this.tension),Oo.initCatmullRom(h.y,p.y,m.y,u.y,this.tension),Fo.initCatmullRom(h.z,p.z,m.z,u.z,this.tension));return i.set(No.calc(c),Oo.calc(c),Fo.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function xg(n,e){let t=1-n;return t*t*e}function vg(n,e){return 2*(1-n)*n*e}function bg(n,e){return n*n*e}function ar(n,e,t,i){return xg(n,e)+vg(n,t)+bg(n,i)}function Mg(n,e){let t=1-n;return t*t*t*e}function Sg(n,e){let t=1-n;return 3*t*t*n*e}function wg(n,e){return 3*(1-n)*n*n*e}function Tg(n,e){return n*n*n*e}function or(n,e,t,i,s){return Mg(n,e)+Sg(n,t)+wg(n,i)+Tg(n,s)}var Aa=class extends On{constructor(e=new De,t=new De,i=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new De){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends On{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y),or(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends On{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends On{constructor(e=new se,t=new se){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends On{constructor(e=new De,t=new De,i=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new De){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends On{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y),ar(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Rh(o,c.x,h.x,u.x,p.x),Rh(o,c.y,h.y,u.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},La=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Qi,CubicBezierCurve:Aa,CubicBezierCurve3:ul,EllipseCurve:gr,LineCurve:Ca,LineCurve3:fl,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Pa,SplineCurve:ka}),dl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let h=0;h<c.length;h++){let u=c[h];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new La[s.type]().fromJSON(s))}return this}},yr=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ca(this.currentPoint.clone(),new De(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ra(this.currentPoint.clone(),new De(e,t),new De(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Aa(this.currentPoint.clone(),new De(e,t),new De(i,s),new De(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ka(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let h=new gr(e,t,i,s,r,a,o,c);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_r=class n extends dn{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=an(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],h=[],u=1/t,p=new se,m=new De,g=new se,S=new se,C=new se,x=0,y=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:x=e[w+1].x-e[w].x,y=e[w+1].y-e[w].y,g.x=y*1,g.y=-x,g.z=y*0,C.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:c.push(C.x,C.y,C.z);break;default:x=e[w+1].x-e[w].x,y=e[w+1].y-e[w].y,g.x=y*1,g.y=-x,g.z=y*0,S.copy(g),g.x+=C.x,g.y+=C.y,g.z+=C.z,g.normalize(),c.push(g.x,g.y,g.z),C.copy(S)}for(let w=0;w<=t;w++){let A=i+w*u*s,G=Math.sin(A),L=Math.cos(A);for(let B=0;B<=e.length-1;B++){p.x=e[B].x*G,p.y=e[B].y,p.z=e[B].x*L,a.push(p.x,p.y,p.z),m.x=w/t,m.y=B/(e.length-1),o.push(m.x,m.y);let z=c[3*B+0]*G,Q=c[3*B+1],I=c[3*B+0]*L;h.push(z,Q,I)}}for(let w=0;w<t;w++)for(let A=0;A<e.length-1;A++){let G=A+w*e.length,L=G,B=G+e.length,z=G+e.length+1,Q=G+1;r.push(L,B,Q),r.push(z,Q,B)}this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("uv",new Et(o,2)),this.setAttribute("normal",new Et(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ii=class n extends _r{constructor(e=1,t=1,i=4,s=8){let r=new yr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Bs=class n extends dn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],h=new se,u=new De;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,m=3;p<=t;p++,m+=3){let g=i+p/t*s;h.x=e*Math.cos(g),h.y=e*Math.sin(g),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[m]/e+1)/2,u.y=(a[m+1]/e+1)/2,c.push(u.x,u.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},on=class n extends dn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],m=[],g=[],S=0,C=[],x=i/2,y=0;w(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(m,3)),this.setAttribute("uv",new Et(g,2));function w(){let G=new se,L=new se,B=0,z=(t-e)/i;for(let Q=0;Q<=r;Q++){let I=[],_=Q/r,q=_*(t-e)+e;for(let Z=0;Z<=s;Z++){let me=Z/s,l=me*c+o,P=Math.sin(l),N=Math.cos(l);L.x=q*P,L.y=-_*i+x,L.z=q*N,p.push(L.x,L.y,L.z),G.set(P,z,N).normalize(),m.push(G.x,G.y,G.z),g.push(me,1-_),I.push(S++)}C.push(I)}for(let Q=0;Q<s;Q++)for(let I=0;I<r;I++){let _=C[I][Q],q=C[I+1][Q],Z=C[I+1][Q+1],me=C[I][Q+1];u.push(_,q,me),u.push(q,Z,me),B+=6}h.addGroup(y,B,0),y+=B}function A(G){let L=S,B=new De,z=new se,Q=0,I=G===!0?e:t,_=G===!0?1:-1;for(let Z=1;Z<=s;Z++)p.push(0,x*_,0),m.push(0,_,0),g.push(.5,.5),S++;let q=S;for(let Z=0;Z<=s;Z++){let l=Z/s*c+o,P=Math.cos(l),N=Math.sin(l);z.x=I*N,z.y=x*_,z.z=I*P,p.push(z.x,z.y,z.z),m.push(0,_,0),B.x=P*.5+.5,B.y=N*.5*_+.5,g.push(B.x,B.y),S++}for(let Z=0;Z<s;Z++){let me=L+Z,l=q+Z;G===!0?u.push(l,l+1,me):u.push(l+1,l,me),Q+=3}h.addGroup(y,Q,G===!0?1:2),y+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qt=class n extends on{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pl=class n extends dn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),u(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let A=new se,G=new se,L=new se;for(let B=0;B<t.length;B+=3)g(t[B+0],A),g(t[B+1],G),g(t[B+2],L),c(A,G,L,w)}function c(w,A,G,L){let B=L+1,z=[];for(let Q=0;Q<=B;Q++){z[Q]=[];let I=w.clone().lerp(G,Q/B),_=A.clone().lerp(G,Q/B),q=B-Q;for(let Z=0;Z<=q;Z++)Z===0&&Q===B?z[Q][Z]=I:z[Q][Z]=I.clone().lerp(_,Z/q)}for(let Q=0;Q<B;Q++)for(let I=0;I<2*(B-Q)-1;I++){let _=Math.floor(I/2);I%2===0?(m(z[Q][_+1]),m(z[Q+1][_]),m(z[Q][_])):(m(z[Q][_+1]),m(z[Q+1][_+1]),m(z[Q+1][_]))}}function h(w){let A=new se;for(let G=0;G<r.length;G+=3)A.x=r[G+0],A.y=r[G+1],A.z=r[G+2],A.normalize().multiplyScalar(w),r[G+0]=A.x,r[G+1]=A.y,r[G+2]=A.z}function u(){let w=new se;for(let A=0;A<r.length;A+=3){w.x=r[A+0],w.y=r[A+1],w.z=r[A+2];let G=x(w)/2/Math.PI+.5,L=y(w)/Math.PI+.5;a.push(G,1-L)}S(),p()}function p(){for(let w=0;w<a.length;w+=6){let A=a[w+0],G=a[w+2],L=a[w+4],B=Math.max(A,G,L),z=Math.min(A,G,L);B>.9&&z<.1&&(A<.2&&(a[w+0]+=1),G<.2&&(a[w+2]+=1),L<.2&&(a[w+4]+=1))}}function m(w){r.push(w.x,w.y,w.z)}function g(w,A){let G=w*3;A.x=e[G+0],A.y=e[G+1],A.z=e[G+2]}function S(){let w=new se,A=new se,G=new se,L=new se,B=new De,z=new De,Q=new De;for(let I=0,_=0;I<r.length;I+=9,_+=6){w.set(r[I+0],r[I+1],r[I+2]),A.set(r[I+3],r[I+4],r[I+5]),G.set(r[I+6],r[I+7],r[I+8]),B.set(a[_+0],a[_+1]),z.set(a[_+2],a[_+3]),Q.set(a[_+4],a[_+5]),L.copy(w).add(A).add(G).divideScalar(3);let q=x(L);C(B,_+0,w,q),C(z,_+2,A,q),C(Q,_+4,G,q)}}function C(w,A,G,L){L<0&&w.x===1&&(a[A]=w.x-1),G.x===0&&G.z===0&&(a[A]=L/2/Math.PI+.5)}function x(w){return Math.atan2(w.z,-w.x)}function y(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var jn=class extends yr{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new yr().fromJSON(s))}return this}},Eg={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=iu(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h,u,p,m,g;if(i&&(r=kg(n,e,r,t)),n.length>80*t){o=h=n[0],c=u=n[1];for(let S=t;S<s;S+=t)p=n[S],m=n[S+1],p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m);g=Math.max(h-o,u-c),g=g!==0?32767/g:0}return xr(r,a,t,o,c,g,0),a}};function iu(n,e,t,i,s){let r,a;if(s===Gg(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Ph(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Ph(r,n[r],n[r+1],a);return a&&Ha(a,a.next)&&(br(a),a=a.next),a}function es(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ha(t,t.next)||Ht(t.prev,t,t.next)===0)){if(br(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Ng(n,i,s,r);let o=n,c,h;for(;n.prev!==n.next;){if(c=n.prev,h=n.next,r?Cg(n,i,s,r):Ag(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),br(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=Rg(es(n),e,t),xr(n,e,t,i,s,r,2)):a===2&&Pg(n,e,t,i,s,r):xr(es(n),e,t,i,s,r,1);break}}}function Ag(n){let e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,h=i.y,u=s<r?s<a?s:a:r<a?r:a,p=o<c?o<h?o:h:c<h?c:h,m=s>r?s>a?s:a:r>a?r:a,g=o>c?o>h?o:h:c>h?c:h,S=i.next;for(;S!==e;){if(S.x>=u&&S.x<=m&&S.y>=p&&S.y<=g&&Ps(s,o,r,c,a,h,S.x,S.y)&&Ht(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function Cg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,u=s.y,p=r.y,m=a.y,g=o<c?o<h?o:h:c<h?c:h,S=u<p?u<m?u:m:p<m?p:m,C=o>c?o>h?o:h:c>h?c:h,x=u>p?u>m?u:m:p>m?p:m,y=ml(g,S,e,t,i),w=ml(C,x,e,t,i),A=n.prevZ,G=n.nextZ;for(;A&&A.z>=y&&G&&G.z<=w;){if(A.x>=g&&A.x<=C&&A.y>=S&&A.y<=x&&A!==s&&A!==a&&Ps(o,u,c,p,h,m,A.x,A.y)&&Ht(A.prev,A,A.next)>=0||(A=A.prevZ,G.x>=g&&G.x<=C&&G.y>=S&&G.y<=x&&G!==s&&G!==a&&Ps(o,u,c,p,h,m,G.x,G.y)&&Ht(G.prev,G,G.next)>=0))return!1;G=G.nextZ}for(;A&&A.z>=y;){if(A.x>=g&&A.x<=C&&A.y>=S&&A.y<=x&&A!==s&&A!==a&&Ps(o,u,c,p,h,m,A.x,A.y)&&Ht(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;G&&G.z<=w;){if(G.x>=g&&G.x<=C&&G.y>=S&&G.y<=x&&G!==s&&G!==a&&Ps(o,u,c,p,h,m,G.x,G.y)&&Ht(G.prev,G,G.next)>=0)return!1;G=G.nextZ}return!0}function Rg(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ha(s,r)&&su(s,i,i.next,r)&&vr(s,r)&&vr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),br(i),br(i.next),i=n=r),i=i.next}while(i!==n);return es(i)}function Pg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bg(a,o)){let c=ru(a,o);a=es(a,a.next),c=es(c,c.next),xr(a,e,t,i,s,r,0),xr(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function kg(n,e,t,i){let s=[],r,a,o,c,h;for(r=0,a=e.length;r<a;r++)o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,h=iu(n,o,c,i,!1),h===h.next&&(h.steiner=!0),s.push(Fg(h));for(s.sort(Lg),r=0;r<s.length;r++)t=Ig(s[r],t);return t}function Lg(n,e){return n.x-e.x}function Ig(n,e){let t=Ug(n,e);if(!t)return e;let i=ru(t,n);return es(i,i.next),es(t,t.next)}function Ug(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let m=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=r&&m>i&&(i=m,s=t.x<t.next.x?t:t.next,m===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,h=s.y,u=1/0,p;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Ps(a<h?r:i,a,c,h,a<h?i:r,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(r-t.x),vr(t,n)&&(p<u||p===u&&(t.x>s.x||t.x===s.x&&Dg(s,t)))&&(s=t,u=p)),t=t.next;while(t!==o);return s}function Dg(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function Ng(n,e,t,i){let s=n;do s.z===0&&(s.z=ml(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Og(s)}function Og(n){let e,t,i,s,r,a,o,c,h=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<h&&(o++,i=i.nextZ,!!i);e++);for(c=h;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,h*=2}while(a>1);return n}function ml(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ps(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Bg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zg(n,e)&&(vr(n,e)&&vr(e,n)&&Vg(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||Ha(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ha(n,e){return n.x===e.x&&n.y===e.y}function su(n,e,t,i){let s=sa(Ht(n,e,t)),r=sa(Ht(n,e,i)),a=sa(Ht(t,i,n)),o=sa(Ht(t,i,e));return!!(s!==r&&a!==o||s===0&&ia(n,t,e)||r===0&&ia(n,i,e)||a===0&&ia(t,n,i)||o===0&&ia(t,e,i))}function ia(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function sa(n){return n>0?1:n<0?-1:0}function zg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&su(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function vr(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function Vg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ru(n,e){let t=new gl(n.i,n.x,n.y),i=new gl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ph(n,e,t,i){let s=new gl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function br(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var lr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];kh(e),Lh(i,e);let a=e.length;t.forEach(kh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Lh(i,t[c]);let o=Eg.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function kh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Lh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ia=class n extends dn{constructor(e=new jn([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let h=e[o];a(h)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function a(o){let c=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:g-.1,C=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Hg,A,G=!1,L,B,z,Q;y&&(A=y.getSpacedPoints(u),G=!0,m=!1,L=y.computeFrenetFrames(u,!1),B=new se,z=new se,Q=new se),m||(x=0,g=0,S=0,C=0);let I=o.extractPoints(h),_=I.shape,q=I.holes;if(!lr.isClockWise(_)){_=_.reverse();for(let K=0,Pe=q.length;K<Pe;K++){let de=q[K];lr.isClockWise(de)&&(q[K]=de.reverse())}}let me=lr.triangulateShape(_,q),l=_;for(let K=0,Pe=q.length;K<Pe;K++){let de=q[K];_=_.concat(de)}function P(K,Pe,de){return Pe||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(Pe,de)}let N=_.length,j=me.length;function R(K,Pe,de){let we,ge,Be,Fe=K.x-Pe.x,W=K.y-Pe.y,O=de.x-K.x,re=de.y-K.y,Te=Fe*Fe+W*W,Ee=Fe*re-W*O;if(Math.abs(Ee)>Number.EPSILON){let ve=Math.sqrt(Te),Xe=Math.sqrt(O*O+re*re),Ne=Pe.x-W/ve,Ue=Pe.y+Fe/ve,Ye=de.x-re/Xe,at=de.y+O/Xe,be=((Ye-Ne)*re-(at-Ue)*O)/(Fe*re-W*O);we=Ne+Fe*be-K.x,ge=Ue+W*be-K.y;let ot=we*we+ge*ge;if(ot<=2)return new De(we,ge);Be=Math.sqrt(ot/2)}else{let ve=!1;Fe>Number.EPSILON?O>Number.EPSILON&&(ve=!0):Fe<-Number.EPSILON?O<-Number.EPSILON&&(ve=!0):Math.sign(W)===Math.sign(re)&&(ve=!0),ve?(we=-W,ge=Fe,Be=Math.sqrt(Te)):(we=Fe,ge=W,Be=Math.sqrt(Te/2))}return new De(we/Be,ge/Be)}let v=[];for(let K=0,Pe=l.length,de=Pe-1,we=K+1;K<Pe;K++,de++,we++)de===Pe&&(de=0),we===Pe&&(we=0),v[K]=R(l[K],l[de],l[we]);let T=[],U,te=v.concat();for(let K=0,Pe=q.length;K<Pe;K++){let de=q[K];U=[];for(let we=0,ge=de.length,Be=ge-1,Fe=we+1;we<ge;we++,Be++,Fe++)Be===ge&&(Be=0),Fe===ge&&(Fe=0),U[we]=R(de[we],de[Be],de[Fe]);T.push(U),te=te.concat(U)}for(let K=0;K<x;K++){let Pe=K/x,de=g*Math.cos(Pe*Math.PI/2),we=S*Math.sin(Pe*Math.PI/2)+C;for(let ge=0,Be=l.length;ge<Be;ge++){let Fe=P(l[ge],v[ge],we);Ae(Fe.x,Fe.y,-de)}for(let ge=0,Be=q.length;ge<Be;ge++){let Fe=q[ge];U=T[ge];for(let W=0,O=Fe.length;W<O;W++){let re=P(Fe[W],U[W],we);Ae(re.x,re.y,-de)}}}let J=S+C;for(let K=0;K<N;K++){let Pe=m?P(_[K],te[K],J):_[K];G?(z.copy(L.normals[0]).multiplyScalar(Pe.x),B.copy(L.binormals[0]).multiplyScalar(Pe.y),Q.copy(A[0]).add(z).add(B),Ae(Q.x,Q.y,Q.z)):Ae(Pe.x,Pe.y,0)}for(let K=1;K<=u;K++)for(let Pe=0;Pe<N;Pe++){let de=m?P(_[Pe],te[Pe],J):_[Pe];G?(z.copy(L.normals[K]).multiplyScalar(de.x),B.copy(L.binormals[K]).multiplyScalar(de.y),Q.copy(A[K]).add(z).add(B),Ae(Q.x,Q.y,Q.z)):Ae(de.x,de.y,p/u*K)}for(let K=x-1;K>=0;K--){let Pe=K/x,de=g*Math.cos(Pe*Math.PI/2),we=S*Math.sin(Pe*Math.PI/2)+C;for(let ge=0,Be=l.length;ge<Be;ge++){let Fe=P(l[ge],v[ge],we);Ae(Fe.x,Fe.y,p+de)}for(let ge=0,Be=q.length;ge<Be;ge++){let Fe=q[ge];U=T[ge];for(let W=0,O=Fe.length;W<O;W++){let re=P(Fe[W],U[W],we);G?Ae(re.x,re.y+A[u-1].y,A[u-1].x+de):Ae(re.x,re.y,p+de)}}}ie(),ue();function ie(){let K=s.length/3;if(m){let Pe=0,de=N*Pe;for(let we=0;we<j;we++){let ge=me[we];ke(ge[2]+de,ge[1]+de,ge[0]+de)}Pe=u+x*2,de=N*Pe;for(let we=0;we<j;we++){let ge=me[we];ke(ge[0]+de,ge[1]+de,ge[2]+de)}}else{for(let Pe=0;Pe<j;Pe++){let de=me[Pe];ke(de[2],de[1],de[0])}for(let Pe=0;Pe<j;Pe++){let de=me[Pe];ke(de[0]+N*u,de[1]+N*u,de[2]+N*u)}}i.addGroup(K,s.length/3-K,0)}function ue(){let K=s.length/3,Pe=0;Se(l,Pe),Pe+=l.length;for(let de=0,we=q.length;de<we;de++){let ge=q[de];Se(ge,Pe),Pe+=ge.length}i.addGroup(K,s.length/3-K,1)}function Se(K,Pe){let de=K.length;for(;--de>=0;){let we=de,ge=de-1;ge<0&&(ge=K.length-1);for(let Be=0,Fe=u+x*2;Be<Fe;Be++){let W=N*Be,O=N*(Be+1),re=Pe+we+W,Te=Pe+ge+W,Ee=Pe+ge+O,ve=Pe+we+O;qe(re,Te,Ee,ve)}}}function Ae(K,Pe,de){c.push(K),c.push(Pe),c.push(de)}function ke(K,Pe,de){Re(K),Re(Pe),Re(de);let we=s.length/3,ge=w.generateTopUV(i,s,we-3,we-2,we-1);$e(ge[0]),$e(ge[1]),$e(ge[2])}function qe(K,Pe,de,we){Re(K),Re(Pe),Re(we),Re(Pe),Re(de),Re(we);let ge=s.length/3,Be=w.generateSideWallUV(i,s,ge-6,ge-3,ge-2,ge-1);$e(Be[0]),$e(Be[1]),$e(Be[3]),$e(Be[1]),$e(Be[2]),$e(Be[3])}function Re(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function $e(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Wg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new La[s.type]().fromJSON(s)),new n(i,e.options)}},Hg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],h=e[s*3],u=e[s*3+1];return[new De(r,a),new De(o,c),new De(h,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],h=e[i*3],u=e[i*3+1],p=e[i*3+2],m=e[s*3],g=e[s*3+1],S=e[s*3+2],C=e[r*3],x=e[r*3+1],y=e[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new De(a,1-c),new De(h,1-p),new De(m,1-S),new De(C,1-y)]:[new De(o,1-c),new De(u,1-p),new De(g,1-S),new De(x,1-y)]}};function Wg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zs=class n extends pl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var At=class n extends dn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),h=0,u=[],p=new se,m=new se,g=[],S=[],C=[],x=[];for(let y=0;y<=i;y++){let w=[],A=y/i,G=0;y===0&&a===0?G=.5/t:y===i&&c===Math.PI&&(G=-.5/t);for(let L=0;L<=t;L++){let B=L/t;p.x=-e*Math.cos(s+B*r)*Math.sin(a+A*o),p.y=e*Math.cos(a+A*o),p.z=e*Math.sin(s+B*r)*Math.sin(a+A*o),S.push(p.x,p.y,p.z),m.copy(p).normalize(),C.push(m.x,m.y,m.z),x.push(B+G,1-A),w.push(h++)}u.push(w)}for(let y=0;y<i;y++)for(let w=0;w<t;w++){let A=u[y][w+1],G=u[y][w],L=u[y+1][w],B=u[y+1][w+1];(y!==0||a>0)&&g.push(A,G,B),(y!==i-1||c<Math.PI)&&g.push(G,L,B)}this.setIndex(g),this.setAttribute("position",new Et(S,3)),this.setAttribute("normal",new Et(C,3)),this.setAttribute("uv",new Et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ua=class n extends dn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],h=[],u=new se,p=new se,m=new se;for(let g=0;g<=i;g++)for(let S=0;S<=s;S++){let C=S/s*r,x=g/i*Math.PI*2;p.x=(e+t*Math.cos(x))*Math.cos(C),p.y=(e+t*Math.cos(x))*Math.sin(C),p.z=t*Math.sin(x),o.push(p.x,p.y,p.z),u.x=e*Math.cos(C),u.y=e*Math.sin(C),m.subVectors(p,u).normalize(),c.push(m.x,m.y,m.z),h.push(S/s),h.push(g/i)}for(let g=1;g<=i;g++)for(let S=1;S<=s;S++){let C=(s+1)*g+S-1,x=(s+1)*(g-1)+S-1,y=(s+1)*(g-1)+S,w=(s+1)*g+S;a.push(C,x,w),a.push(x,y,w)}this.setIndex(a),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vs=class n extends dn{constructor(e=new Pa(new se(-1,-1,0),new se(-1,1,0),new se(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new se,c=new se,h=new De,u=new se,p=[],m=[],g=[],S=[];C(),this.setIndex(S),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(m,3)),this.setAttribute("uv",new Et(g,2));function C(){for(let A=0;A<t;A++)x(A);x(r===!1?t:0),w(),y()}function x(A){u=e.getPointAt(A/t,u);let G=a.normals[A],L=a.binormals[A];for(let B=0;B<=s;B++){let z=B/s*Math.PI*2,Q=Math.sin(z),I=-Math.cos(z);c.x=I*G.x+Q*L.x,c.y=I*G.y+Q*L.y,c.z=I*G.z+Q*L.z,c.normalize(),m.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,p.push(o.x,o.y,o.z)}}function y(){for(let A=1;A<=t;A++)for(let G=1;G<=s;G++){let L=(s+1)*(A-1)+(G-1),B=(s+1)*A+(G-1),z=(s+1)*A+G,Q=(s+1)*(A-1)+G;S.push(L,B,Q),S.push(B,z,Q)}}function w(){for(let A=0;A<=t;A++)for(let G=0;G<=s;G++)h.x=A/t,h.y=G/s,g.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new La[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Da=class extends Si{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var kt=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ts=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Na=class extends Si{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Qe(16777215),this.specular=new Qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ra(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Gs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Gs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,o=2*t-i;break;case Bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fc:a=e,c=2*i-t;break;case Bc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,u=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,g=this._weightNext,S=(i-t)/(s-t),C=S*S,x=C*S,y=-m*x+2*m*C-m*S,w=(1+m)*x+(-1.5-2*m)*C+(-.5+m)*S+1,A=(-1-g)*x+(1.5+g)*C+.5*S,G=g*x-g*C;for(let L=0;L!==o;++L)r[L]=y*a[u+L]+w*a[h+L]+A*a[c+L]+G*a[p+L];return r}},_l=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,u=(i-t)/(s-t),p=1-u;for(let m=0;m!==o;++m)r[m]=a[h+m]*p+a[c+m]*u;return r}},xl=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case ca:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Xg(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ho,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)c=!0;else{let p=o*i,m=p-i,g=p+i;for(let S=0;S!==i;++S){let C=t[p+S];if(C!==t[m+S]||C!==t[g+S]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*i,m=a*i;for(let g=0;g!==i;++g)t[m+g]=t[p+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,h=0;h!==i;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=ca;var ns=class extends Zn{};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=la;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Zn{};vl.prototype.ValueTypeName="color";var bl=class extends Zn{};bl.prototype.ValueTypeName="number";var Ml=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),h=e*o;for(let u=h+o;h!==u;h+=4)zi.slerpFlat(r,0,a,h-o,a,h,c);return r}},Mr=class extends Zn{InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.DefaultInterpolation=ca;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Zn{};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=la;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Zn{};Sl.prototype.ValueTypeName="vector";var Ih={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},wl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return h.push(u,p),this},this.removeHandler=function(u){let p=h.indexOf(u);return p!==-1&&h.splice(p,2),this},this.getHandler=function(u){for(let p=0,m=h.length;p<m;p+=2){let g=h[p],S=h[p+1];if(g.global&&(g.lastIndex=0),g.test(u))return S}return null}}},qg=new wl,Sr=class{constructor(e){this.manager=e!==void 0?e:qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tl=class extends Sr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ih.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ur("img");function c(){u(),Ih.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(p){u(),s&&s(p),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Oa=class extends Sr{constructor(e){super(e)}load(e,t,i,s){let r=new Rn,a=new Tl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Fa=class extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ba=class extends Fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bo=new $t,Uh=new se,Dh=new se,El=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uh),Dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dh),t.updateMatrixWorld(),Bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Al=class extends El{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Dl="\\[\\]\\.:\\/",$g=new RegExp("["+Dl+"]","g"),Nl="[^"+Dl+"]",Yg="[^"+Dl.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Nl),Zg=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),Qg=new RegExp("^"+jg+Zg+Jg+Kg+"$"),e1=["material","materials","bones","map"],Cl=class{constructor(e,t,i){let s=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Cl;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var xt=(()=>{let e=(d,b,f)=>new se(d,b,f),t=(d,b=0,f=1)=>Math.max(b,Math.min(f,d)),i=(d,b,f)=>d+(b-d)*f,s=(d,b,f)=>{let M=t((d-b)/(f-b));return M*M*(3-2*M)},r=(d,b,f)=>{let M=t((d-b)/(f-b))-1;return M<=-1?0:1+2.7*M*M*M+1.7*M*M},a=d=>{let b=Math.sin(d*127.1+11.7)*43758.5453;return b-Math.floor(b)},o=(d,b,f)=>d>=b&&d<f,{sin:c,cos:h,PI:u,abs:p,max:m,min:g,floor:S}=Math,C,x,y,w,A,G,L,B={burik:{n:"Burik",px:150,q:.16,fps:9,sh:.9,k:1.22},sedang:{n:"Sedang",px:230,q:.34,fps:14,sh:.5,k:1.08},hd:{n:"HD",px:720,q:0,fps:24,sh:0,k:1}},z=document.createElement("canvas");z.width=z.height=720;let Q=z.getContext("2d"),I={},_=(d,b=.5,f=0,M={})=>{let D=[d,b,f,JSON.stringify(M)].join();return I[D]||(I[D]=new kt({color:d,roughness:m(.45,b),metalness:f*.3,...M}))},q=(d,b,f=0,M=0,D=0)=>{let X=new Gt(d,b);return X.position.set(f,M,D),X.castShadow=!0,X.receiveShadow=!0,X},Z=(...d)=>{let b=new qt;return d.forEach(f=>f&&b.add(f)),b},me=(d,b=0,f=0,M=0)=>(d.rotation.set(b,f,M),d),l=(d,b,f=b,M=b)=>(d.scale.set(b,f,M),d),P=(d,b,f,M,D,X=28)=>q(new At(d,X,Math.round(X*.7)),b,f,M,D),N=(d,b,f,M,D,X,$,oe=28)=>q(new on(d,b,f,oe),M,D,X,$),j=(d,b,f,M,D,X,$=u*2)=>q(new Ua(d,b,10,32,$),f,M,D,X);function R(d,b,f){let M=new jn,D=-d/2,X=-b/2;return M.moveTo(D+f,X),M.lineTo(D+d-f,X),M.quadraticCurveTo(D+d,X,D+d,X+f),M.lineTo(D+d,X+b-f),M.quadraticCurveTo(D+d,X+b,D+d-f,X+b),M.lineTo(D+f,X+b),M.quadraticCurveTo(D,X+b,D,X+b-f),M.lineTo(D,X+f),M.quadraticCurveTo(D,X,D+f,X),M}let v=(d,b,f=.02)=>{let M=new Ia(d,{depth:m(.001,b-2*f),bevelThickness:f,bevelSize:f,bevelSegments:3,curveSegments:14});return M.translate(0,0,-(b-2*f)/2),M},T=(d,b,f,M,D,X,$,oe=.04)=>{let E=g(oe*.6,f*.3,.03);return q(v(R(d-2*E,b-2*E,m(.002,oe-E)),f,E),M,D,X,$)},U=()=>{let d=new jn;return d.moveTo(0,-.5),d.bezierCurveTo(-.75,.05,-.5,.55,-.22,.5),d.bezierCurveTo(-.08,.48,0,.36,0,.28),d.bezierCurveTo(0,.36,.08,.48,.22,.5),d.bezierCurveTo(.5,.55,.75,.05,0,-.5),d},te=(d=5,b=.5,f=.24)=>{let M=new jn;for(let D=0;D<d*2;D++){let X=u/2+D*u/d,$=D%2?f:b;M[D?"lineTo":"moveTo"](h(X)*$,c(X)*$)}return M.closePath(),M},J=(d,b,f,M=!1,D=60)=>q(new Vs(new Qi(d.map(X=>e(X[0],X[1],X[2]||0)),M,"catmullrom",.5),D,b,14,M),f);function ie(d,b,f){let M=document.createElement("canvas");M.width=d,M.height=b,f(M.getContext("2d"),d,b);let D=new mr(M);return D.colorSpace=Wt,D.anisotropy=4,D}let ue=(d,b,f,M={})=>new Gt(new wi(d,b),new Zt({map:f,...M})),Se={ex:.3,ey:.6,er:.075,my:.25,mw:.17},ke={kucing:{n:"Kucing",c:"#d9d5cf",...{ex:.3,ey:.615,er:.09,my:.165,mw:.15,g:.15,ear:"kucing"},kaki:"#f4efe8"},babi:{n:"Babi gemoy",c:"#f7a9ba",ex:.27,ey:.575,er:.066,my:.235,mw:.12,g:1,ear:"babi",sn:"babi",perut:"#ffcad5",kaki:"#d77f95"},anjing:{n:"Shiba",c:"#dd9850",ex:.3,ey:.6,er:.052,my:.235,mw:.16,g:.4,ear:"anjing",sn:"anjing",perut:"#fbf1e2",kaki:"#fbf1e2"},hamster:{n:"Hamster",c:"#e0a15e",ex:.265,ey:.555,er:.078,my:.35,mw:.09,g:.95,ear:"bulat",e:[.13,.42,.5,"#f3a9a4"],perut:"#fbf1e2",kaki:"#f3a9a4"},kelinci:{n:"Kelinci",c:"#f6f1ea",ex:.24,ey:.59,er:.064,my:.345,mw:.09,g:.5,ear:"panjang",kaki:"#ffffff"},rakun:{n:"Rakun",c:"#8d8890",ex:.335,ey:.61,er:.055,my:.185,mw:.12,g:.3,ear:"bulat",e:[.16,.44,.46,"#d9d4d6"],kaki:"#3a363a"},kapibara:{n:"Kapibara",c:"#a97a4e",ex:.22,ey:.64,er:.047,my:.2,mw:.13,g:.6,ear:"bulat",e:[.09,.4,.52],sn:"kapibara",kaki:"#5b3c26"},panda:{n:"Panda",c:"#f7f4ee",ex:.295,ey:.59,er:.05,my:.24,mw:.1,g:.75,ear:"bulat",e:[.17,.45,.46,"","#1c191c"],sn:"panda",lengan:"#211e21",kaki:"#211e21"},koala:{n:"Koala",c:"#9aa0a8",ex:.27,ey:.57,er:.042,my:.19,mw:.09,g:.6,ear:"bulat",e:[.24,.55,.34,"#e8e4e4"],sn:"koala",perut:"#dcdcdc",kaki:"#6d727a"},monyet:{n:"Monyet",c:"#7a4a2b",ex:.36,ey:.58,er:.062,my:.26,mw:.17,g:.25,ear:"bulat",e:[.17,.64,.05,"#efc09a"],perut:"#efc09a",kaki:"#efc09a"},sapi:{n:"Sapi",c:"#f7f3ec",ex:.24,ey:.6,er:.056,my:.2,mw:.14,g:.55,ear:"sapi",sn:"sapi",kaki:"#3a2f2c"},harimau:{n:"Harimau",c:"#ee8f2c",ex:.3,ey:.585,er:.062,my:.215,mw:.13,g:.4,ear:"bulat",e:[.15,.43,.48,"#fdf3e4"],sn:"harimau",perut:"#fdf3e4",kaki:"#fdf3e4"},bebek:{n:"Bebek",c:"#ffd338",ex:.27,ey:.6,er:.06,my:.36,mw:.12,g:.7,ear:"jambul",sn:"bebek",kaki:"#ff8c1a",nm:1},ayam:{n:"Ayam",c:"#fbf8f2",ex:.28,ey:.58,er:.055,my:.36,mw:.1,g:.6,ear:"jengger",sn:"ayam",kaki:"#ff9d2e",nm:1},katak:{n:"Katak",c:"#6cb93c",ex:.24,ey:.68,er:.1,my:.31,mw:.3,g:.5,ear:"katak",perut:"#e6efb4",kaki:"#4f9430"},emot:{n:"Emot datar",c:"#ffce2e",ex:.31,ey:.6,er:.075,my:.3,mw:.17,g:.1,kaki:"#ffffff"},pocong:{n:"Pocong",c:"#ece9e0",ex:.35,ey:.58,er:.05,my:.28,mw:.08,g:.3,ear:"pocong",nk:1},kentang:{n:"Kentang",c:"#c99a5b",ex:.33,ey:.58,er:.058,my:.29,mw:.08,g:.9,ear:"tunas",nk:1},alien:{n:"Alien",c:"#a9cf9b",ex:.3,ey:.54,er:.11,my:.22,mw:.07,g:0,ear:"antena"},f1:{n:"Wajahku",u:1},f2:{n:"Wajah ke-2",u:1}},qe=["hitam","oren","tabby","putih","abu"],Re={hitam:"#1b1a1d",tabby:"#b08a63",oren:"#dd8436",putih:"#d9d5cf",abu:"#868c98"},$e=["#f79ab4","#ffffff","#ffd338","#ee8f2c","#e5423c","#8fd06a","#3fb6a8","#5b9bf0","#9a78e0","#8a5a38","#8b9099","#2a282d"],K={biasa:{n:"Biasa"},melas:{n:"Melas",bul:1.45,til:-.75,cur:-1},julid:{n:"Julid",lid:.42,til:.6,cur:-.3},juling:{n:"Juling",crs:1,bul:1.12},melotot:{n:"Melotot",bul:1.75},ngantuk:{n:"Ngantuk",lid:.52,cur:-.2},nyengir:{n:"Nyengir",cur:1.5,squ:.55},manyun:{n:"Manyun",puc:.9,til:.3},panik:{n:"Panik",bul:1.4,opn:.45,cur:-1.2,til:-.4}},Pe=d=>(qe.includes(d.m)&&(d.w="@"+d.m,d.m="kucing"),ke[d.m]||(d.m="kucing"),d),de=d=>d.m!="kucing"?d.m:d.w?.[0]=="@"?d.w.slice(1):d.w?"putih":"hitam",we={},ge={},Be=0,Fe={foto:"",f1:"",f2:""},W={};async function O(d,b,f){let M=Fe[d],D={burik:60,sedang:130}[M],X=W[d]=(W[d]||0)+1;if(!D)return;let $=document.createElement("canvas");$.width=$.height=D;let oe=$.getContext("2d",{willReadFrequently:!0});oe.imageSmoothingQuality="high",oe.drawImage(b,0,0,D,D),Ct($,B[M]);let E=$,k=await new Promise(V=>$.toBlob(V,"image/jpeg",M=="burik"?.18:.4));if(k)try{E=await createImageBitmap(k)}catch{}if(W[d]!=X)return;let F=b.getContext("2d");F.imageSmoothingQuality="low",F.drawImage(E,0,0,b.width,b.height),E.close?.(),f(),Be++}function re(d,b){let f=we[d],M=f.image,D=M.getContext("2d"),X=ke[d=="f1"?"babi":"anjing"],$={ex:X.ex,ey:X.ey,er:X.er,my:X.my,mw:X.mw};if(b)D.drawImage(b,0,0,384,384),Object.assign(ke[d],Se,{foto:1,sn:"",ear:"kucing",g:.2,perut:"",kaki:""});else{let Y=we[d=="f1"?"babi":"anjing"]?.image;Y&&D.drawImage(Y,0,0,384,384),Object.assign(ke[d],$,{foto:0,sn:X.sn,ear:X.ear,g:X.g,perut:X.perut,kaki:X.kaki})}f.needsUpdate=!0;let oe=D.getImageData(150,250,84,30).data,E=0,k=0,F=0,V=oe.length/4;for(let Y=0;Y<oe.length;Y+=4)E+=oe[Y],k+=oe[Y+1],F+=oe[Y+2];ke[d].c="#"+[E,k,F].map(Y=>Math.round(Y/V).toString(16).padStart(2,"0")).join(""),ke[d].v=(ke[d].v||0)+1,b&&O(d,M,()=>f.needsUpdate=!0)}let Te=(d,b)=>new Promise((f,M)=>new Oa().load(d,D=>{D.colorSpace=Wt,b&&(D.wrapS=D.wrapT=$n,D.repeat.set(3,2)),f(D)},0,M)),Ee={},ve=d=>Ee[d]=Ee[d]||Promise.all([Te("f/"+d+".webp"),Te("f/bulu_"+d+".webp",1)]).then(([b,f])=>{we[d]=b,ge[d]=f}).catch(b=>{throw delete Ee[d],b}),Xe=d=>(d.chars||[]).map(b=>de(Pe(b))).filter(b=>!ke[b]?.u&&!we[b]);async function Ne(d){for(let b of["f1","f2"])we[b]=ie(384,384,()=>{});await Promise.all(["hitam","rakun","babi","anjing"].map(ve)),d&&await Promise.all(Xe(d).map(ve)).catch(()=>{});for(let b of["f1","f2"])re(b);bn(null)}let Ue="varying vec2 vU;varying float vW;uniform vec4 bx;void main(){vU=(position.xy-bx.xy)/bx.zw*.5+.5;vec4 w=modelMatrix*vec4(position,1.);vW=w.y;gl_Position=projectionMatrix*viewMatrix*w;}",Ye=`varying vec2 vU;varying float vW;uniform sampler2D map;uniform vec4 ey;uniform vec4 mo;uniform float bul,squ,opn,cur,til,puc,tee,wav,bl,crs,tn;uniform vec3 bs,tg;uniform vec2 lid,lk;uniform vec3 rim;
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
}`,at={polos:{n:"Badan kucing",cols:[]},kelinci:{n:"Kelinci",cols:["#f7a8c4","#ffffff","#b9a4e6","#ffe08a"]},beruang:{n:"Beruang",cols:["#9a5f36","#e8c08d","#f4b6c6","#6b4a3a"]},bebek:{n:"Bebek",cols:["#ffd21f","#ffffff","#ff9ec0","#8fd3f0"]},katak:{n:"Katak",cols:["#58b53c","#9bd54a","#3fae9c","#ef8fa8"]},dino:{n:"Dino",cols:["#3da66b","#7c86dc","#ef7b62","#a673d6"]},babi:{n:"Babi",cols:["#f49ab0","#f7bccb","#c98a7a"]},pisang:{n:"Pisang",cols:["#ffd92e","#b6d63a","#ff9f6b"]},jas:{n:"Pakai jas",cols:["#1e2028","#2b3f73","#5a5f6b","#7a1f2e"]},gaun:{n:"Pakai gaun",cols:["#ffffff","#f7b4c8","#c9304c","#bcd4f5"]},kaos:{n:"Pakai kaos",cols:["#ffffff","#e43c3c","#2f7be0","#222222","#ffd21f"]}},be=["jas","gaun","kaos"],ot=[.63,.62,.52],Ze=(d={})=>new Na({shininess:28,specular:"#333333",...d});class lt{constructor(b){let f=this;f.sp=b,f.org=be.includes(b),f.plain=b=="polos",f.mb=Ze(),f.ml=Ze(),f.mk=Ze(),f.mp=Ze(),f.md=Ze(),f.ms=Ze({color:"#e8b48c"}),f.mw=Ze({color:"#fff8ee"}),f.root=new qt,f.g=new qt,f.root.add(f.g);let M=(ce,ye,Me,xe,Le,et=20)=>{let Tt=new At(ce,et,14);return Tt.scale(ye,Me,xe),Tt.computeVertexNormals(),q(Tt,Le)},D=f.body=new qt;if(D.position.y=.58,f.g.add(D),b=="gaun"){let ce=q(new on(.17,.6,.78,18),f.mb,0,-.14,0);D.add(ce,M(.25,1,.9,.8,f.mb)),D.children[1].position.y=.24}else if(f.org){if(D.add(M(.33,1,1.12,.72,f.mb)),b=="jas"){let ce=q(new Qt(.13,.36,3),f.mw,0,.12,.2);ce.rotation.set(u-.18,0,0),ce.scale.z=.35;let ye=T(.055,.3,.03,Ze({color:"#c21f35"}),0,.08,.255,.01);ye.rotation.x=-.1,D.add(ce,ye)}}else{D.add(M(.36,.95,1.12,.85,f.mb));let ce=f.bel=M(.27,.95,1.08,.8,f.plain?f.mp:f.mw);ce.position.set(0,-.03,.13),D.add(ce)}let X=f.head=new qt;X.position.y=1.3,f.g.add(X);let $=M(1,...ot,f.org?f.md:f.mb,26);X.add($);let oe=(ce,ye,Me,xe,Le,et)=>{let Tt=new qt;Tt.position.set(ce,ye,0);let Nt=new ii(xe,Me,5,10);return Nt.translate(0,-Me/2-xe*.3,0),Tt.add(q(Nt,Le)),et&&Tt.add(q(new At(xe*1.12,10,8),et,0,-Me-xe*.55,0)),Tt},E=f.org?f.ms:f.plain?f.mk:null,k=b=="gaun"?f.ms:b=="kaos"?Ze({color:"#34507e"}):f.plain?f.ml:f.mb;f.aL=oe(-.31,.84,.33,.085,b=="gaun"?f.ms:f.plain?f.ml:f.mb,E),f.aR=oe(.31,.84,.33,.085,b=="gaun"?f.ms:f.plain?f.ml:f.mb,E),f.lL=oe(-.15,.28,.12,.105,k,f.org?Ze({color:"#17171a"}):f.plain?f.mk:null),f.lR=oe(.15,.28,.12,.105,k,f.org?Ze({color:"#17171a"}):f.plain?f.mk:null),f.g.add(f.aL,f.aR,f.lL,f.lR),f.ears=[];let F=(ce,ye,Me,xe,Le)=>{let et=Z(ce);et.position.set(ye,Me,xe),et.rotation.z=Le,et.userData.rz=Le,X.add(et),f.ears.push(et)},V=Ze({color:"#f0899f"});for(let ce of[-1,1]){if(b=="kelinci"){let ye=new ii(.11,.5,5,12);ye.scale(1,1,.5),ye.translate(0,.36,0);let Me=new ii(.06,.42,5,10);Me.scale(1,1,.4),Me.translate(0,.36,.04),F(Z(q(ye,f.mb),q(Me,V)),ce*.22,.5,0,-ce*.14)}if(b=="beruang"&&F(Z(M(.18,1,1,.6,f.mb,14),l(q(new At(.11,12,10),f.mw,0,0,.07),1,1,.6)),ce*.46,.46,0,-ce*.3),b=="babi"){let ye=q(new Qt(.16,.3,10),f.mb,0,.1,0);ye.scale.z=.5,F(ye,ce*.42,.46,.05,-ce*.6)}if(b=="katak"){let ye=q(new At(.13,14,10),f.mw,0,.03,.09);F(Z(q(new At(.17,14,10),f.mb),ye,q(new At(.065,10,8),Ze({color:"#111"}),0,.03,.18)),ce*.33,.56,.08,0)}}if(b=="bebek"){let ce=Ze({color:"#ff8c1a"});X.add(l(q(new At(.2,16,10),ce,0,.5,.42),1.35,.32,1.1));for(let ye of[-1,1])X.add(q(new At(.05,10,8),Ze({color:"#111"}),ye*.2,.62,.27))}if(b=="dino"){let ce=Ze({color:"#ffd21f"});for(let ye=0;ye<6;ye++){let Me=ye*.42-.1,xe=q(new Qt(.1,.2,4),ce);xe.position.set(0,.63*h(Me),-.54*c(Me)),xe.rotation.x=-Me,X.add(xe)}for(let ye=-3;ye<4;ye++){let Me=q(new Qt(.045,.1,4),f.mw,ye*.1,.5-.02*ye*ye,.36+0*ye);Me.rotation.x=u,X.add(Me)}for(let ye of[-1,1])X.add(q(new At(.06,10,8),Ze({color:"#111"}),ye*.3,.56,.2))}if(b=="pisang"){let ce=q(new on(.05,.17,.36,10),f.mb,.03,.72,0);ce.rotation.z=-.2,X.add(ce,q(new on(.055,.055,.08,10),Ze({color:"#5b3a1a"}),.075,.92,0))}if(b=="gaun"){let ce=q(new At(.72,18,12,u,u,0,u*.62),Ze({color:"#fff",transparent:!0,opacity:.75,side:2}),0,.02,-.02);ce.scale.set(1,1.15,.95),X.add(ce)}f.cy=f.org?0:-.05,f.rx=f.org||f.plain?.6:.47,f.ry=f.org?.6:f.plain?.57:.5;let Y=new At(1.012,40,30,.25,u-.5,.2,u-.4);Y.scale(...ot),Y.scale(1,1,1.02);let ae=f.fu={map:{value:null},ey:{value:new Xt},mo:{value:new Xt},bx:{value:new Xt(0,f.cy,f.rx,f.ry)},rim:{value:new se},bl:{value:f.plain?1:0},lid:{value:new De},lk:{value:new De}};for(let ce of["bul","squ","opn","cur","til","puc","tee","wav","crs","tn"])ae[ce]={value:0};ae.bs={value:new Qe},ae.tg={value:new Qe};let _e=new Gt(Y,new Yn({uniforms:ae,vertexShader:Ue,fragmentShader:Ye,transparent:!0}));if(_e.renderOrder=2,X.add(_e),f.eyes=[-1,1].map(ce=>{let ye=new qt,Me=q(v(U(),.12,.03),new Zt({color:"#f0183f"}));l(Me,.34,.34,.4);let xe=q(v(te(),.12,.03),new Zt({color:"#ffc400"}));l(xe,.36,.36,.4);let Le=new Zt({color:"#0a0a0a"}),et=Z(me(T(.27,.05,.03,Le,0,0,0,.005),0,0,.75),me(T(.27,.05,.03,Le,0,0,0,.005),0,0,-.75));return ye.add(Me,xe,et),X.add(ye),{e:ye,h:Me,st:xe,x:et,s:ce}}),f.earF=new qt,f.snF=new qt,X.add(f.earF,f.snF),f.tail=new qt,f.tail.position.set(0,.4,-.28),f.g.add(f.tail),!f.plain)if(b=="dino"){let ce=new Qt(.2,.7,12);ce.rotateX(-u/2-.25),ce.translate(0,-.05,-.3),f.tail.add(q(ce,f.mb))}else!f.org&&b!="katak"&&b!="pisang"&&f.tail.add(q(new At(.12,12,10),f.mw));f.acc={},f.accG=new qt,X.add(f.accG),f.p={}}look(b){let f=this;Pe(b);let M=ke[b.m],D={...Se,...M},X=de(b);f.F=D,f.E=K[b.e]||K.biasa,f.gm=b.g??M.g??.15;let $=b.w&&b.w[0]=="#"?b.w:"",oe=b.m=="kucing"?Re[$?"putih":X]:M.c,E=f.fu,k=!!M.foto;E.map.value=we[X]||we.hitam,E.ey.value.set(D.ex,D.ey,D.er,0),E.mo.value.set(.5,D.my,D.mw,0),E.tn.value=$&&!k?1:0,E.bs.value.set(oe),$&&E.tg.value.set($);let F=$||oe,V=(ae,_e)=>"#"+new Qe(ae).multiplyScalar(_e).getHexString(),Y=(ae,_e)=>"#"+new Qe(ae).lerp(new Qe("#fff"),_e).getHexString();if(f.nm=M.nm,f.plain){let ae=ge[b.m=="f1"?k?"hitam":"babi":b.m=="f2"?k?"hitam":"anjing":X];f.rx=k?.47:.6,f.ry=k?.5:.57,E.bx.value.set(0,f.cy,f.rx,f.ry),E.bl.value=k?0:1;let _e=new Qe("#fff");if($){let ce=new Qe($),ye=new Qe(k?"#ffffff":oe);_e.setRGB(g(1.5,ce.r/m(.05,ye.r)),g(1.5,ce.g/m(.05,ye.g)),g(1.5,ce.b/m(.05,ye.b)))}f.mb.map=$&&k?null:ae,f.mb.color.copy(_e),M.lengan?(f.ml.map=null,f.ml.color.set($?V($,.35):M.lengan)):(f.ml.map=f.mb.map,f.ml.color.copy(_e)),M.kaki&&!(b.m=="kucing"&&["hitam","putih"].includes(X)&&!$)?(f.mk.map=null,f.mk.color.set($&&!["anjing","kucing","kelinci","harimau","monyet","bebek","ayam","emot"].includes(b.m)?V($,.6):M.kaki)):(f.mk.map=f.mb.map,f.mk.color.copy(_e)),f.bel.visible=!!M.perut,M.perut&&f.mp.color.set($&&["babi","katak","koala"].includes(b.m)?Y($,.5):M.perut),f.mb.emissive.set(F).multiplyScalar(.15),f.ml.emissive.copy(M.lengan?f.ml.color:f.mb.emissive).multiplyScalar(M.lengan?.1:1),f.mk.emissive.copy(f.mk.map?f.mb.emissive:f.mk.color).multiplyScalar(f.mk.map?1:.14),f.mp.emissive.copy(f.mp.color).multiplyScalar(.14),[f.mb,f.ml,f.mk].forEach(ce=>ce.needsUpdate=!0)}else f.mb.color.set(b.col||at[f.sp].cols[0]),f.ms.color.set(k?M.c:F);f.fitur(D,b,F,V,Y),f.md.color.set(k?"#2b201c":F),f.mb.needsUpdate=!0,f.eyes.forEach(ae=>{let _e=.5+ae.s*(.5-D.ex),ce=(_e-.5)*2*f.rx,ye=f.cy+(D.ey-.5)*2*f.ry;ae.e.position.set(ce,ye,ot[2]*Math.sqrt(m(0,1-(ce/ot[0])**2-(ye/ot[1])**2))+.05),ae.e.rotation.y=ae.s*.35}),f.eyY=f.eyes[0].e.position.y,f.accG.clear(),Ke[b.acc]?.f&&f.accG.add(Ke[b.acc].f(f))}fitur(b,f,M,D,X){let $=this,oe=$.earF,E=$.snF,k=(...ye)=>{ye.forEach(Me=>oe.add(Me))};oe.clear(),E.clear(),$.jaw=null;let F=$.plain?$.mb:Ze({color:M}),V=(ye,Me=28)=>Ze({color:ye,shininess:Me,emissive:new Qe(ye).multiplyScalar(.14)}),Y=(ye,Me,xe,Le,et,Tt=1,Nt=1,En=1,Yt=18)=>l(q(new At(ye,Yt,Math.round(Yt*.7)),Me,xe,Le,et),Tt,Nt,En);if($.plain||$.org){$.ears=$.plain?[]:$.ears;let ye=(Me,xe,Le,et,Tt)=>{let Nt=Z(Me);return Nt.position.set(xe,Le,et),Nt.rotation.z=Tt,Nt.userData.rz=Tt,oe.add(Nt),$.ears.push(Nt),Nt};$.org&&($.ears=[]);for(let Me of[-1,1]){let xe=b.ear;if(xe=="kucing"||xe=="anjing"||xe=="babi"){let Le=new jn,et=xe=="kucing"?.4:xe=="anjing"?.34:.36;Le.moveTo(-.2,0),Le.quadraticCurveTo(-.12,et*.75,.01,et),Le.quadraticCurveTo(.05,et*1.02,.08,et*.85),Le.quadraticCurveTo(.17,et*.5,.21,0),Le.lineTo(-.2,0);let Tt=Z(q(v(Le,.1,.03),F)),Nt=q(v(Le,.03,.005),V(xe=="anjing"?"#fbeedd":xe=="babi"?D(M,.82):de(f)=="hitam"&&f.m=="kucing"?"#4a3033":"#e59aa2"),0,.02,.05);l(Nt,.6,.68,1),Tt.add(Nt),l(Tt,Me,1,1);let En=ye(Tt,Me*(xe=="babi"?.4:.36),xe=="babi"?.44:.42,xe=="babi"?.12:.02,-Me*(xe=="babi"?.5:.26));xe=="babi"&&(Tt.rotation.x=.85,Tt.position.z=.02)}if(xe=="bulat"){let[Le,et,Tt,Nt,En]=b.e,Yt=Z(Y(Le,En?V(En):F,0,0,0,1,1,.55));Nt&&Yt.add(Y(Le*.64,V(Nt),0,-Le*.05,Le*.34,1,1,.5)),ye(Yt,Me*et,Tt,0,-Me*.25)}if(xe=="panjang"){let Le=new ii(.11,.5,6,14);Le.scale(1,1,.5),Le.translate(0,.34,0);let et=new ii(.06,.42,5,10);et.scale(1,1,.4),et.translate(0,.34,.04),ye(Z(q(Le,F),q(et,V("#f6a3b2"))),Me*.2,.48,0,-Me*(Me>0?.12:.2))}if(xe=="sapi"){ye(Z(Y(.17,F,0,0,0,1.25,.62,.45),Y(.1,V("#f0a3a8"),0,-.01,.06,1.25,.6,.4)),Me*.7,.26,0,-Me*.25);let Le=q(new Qt(.07,.24,12),V("#e9dcc0"),Me*.24,.62,0);Le.rotation.z=-Me*.3,k(Le)}if(xe=="katak"&&ye(Z(Y(.19,F,0,0,0)),Me*.31,.42,.12,0),xe=="antena"){let Le=N(.012,.012,.34,V("#6f9a62"),Me*.2,.7,0,8);Le.rotation.z=-Me*.3,k(Le,Y(.055,V("#e8f06a",80),Me*.255,.87,0))}}if(b.ear=="jambul")for(let Me=-1;Me<2;Me++){let xe=q(new Qt(.04,.22,8),F,Me*.05,.68,0);xe.rotation.z=-Me*.45,k(xe)}if(b.ear=="jengger"&&[[-.13,.6,.09],[0,.67,.115],[.13,.61,.09]].forEach(([Me,xe,Le])=>k(Y(Le,V("#e02b2b"),0,xe,-Me,.55,1,1))),b.ear=="tunas"){k(N(.015,.02,.16,V("#5f8f3a"),.05,.68,0,8));for(let Me of[-1,1]){let xe=Y(.09,V("#7cc04a"),.05+Me*.08,.78,0,1.1,.3,.6);xe.rotation.z=Me*.5,k(xe)}}if(b.ear=="pocong"){let Me=q(new Qt(.17,.34,14),F,0,.86,0);Me.rotation.x=u,k(Me,me(j(.075,.03,V("#cfc9b8"),0,.7,0),u/2),Y(.12,F,0,.62,0,1.2,.7,1))}}let ae=(ye,Me,xe=0)=>{let Le=(ye-.5)*2*$.rx,et=$.cy+(Me-.5)*2*$.ry;return[Le,et,ot[2]*Math.sqrt(m(.02,1-(Le/ot[0])**2-(et/ot[1])**2))+xe]},_e=$.rx/.6,ce=(ye,Me,xe,Le,et,Tt,Nt,En)=>{let Yt=ae(xe,Le,et*_e),Zs=Y(ye*_e,Me,...Yt,Tt,Nt,En);return E.add(Zs),Zs};if(b.sn=="babi"){let ye=V(D(M,.93),50),Me=ae(.5,.4,.05*_e),xe=new jn;xe.absellipse(0,0,.135*_e,.1*_e,0,u*2);let Le=q(v(xe,.17*_e,.035*_e),ye,...Me);Le.rotation.x=.04,E.add(Le);for(let et of[-1,1]){let Tt=Y(.03*_e,V(D(M,.38),5),Me[0]+et*.052*_e,Me[1]+.004,Me[2]+.083*_e,.8,1.25,.35);E.add(Tt)}}if(b.sn=="anjing"&&(ce(.17,V("#fbf1e2"),.5,.35,0,1.05,.72,.8),ce(.058,V("#17120f",90),.5,.425,.115,1.25,.85,.8)),b.sn=="kapibara"){let ye=ce(.25,V(D(M,.92)),.5,.33,-.02,1.02,.8,.95);for(let Me of[-1,1])ce(.026,V("#2a1810"),.5+Me*.065,.4,.195,1,.75,.5)}if(b.sn=="panda"&&(ce(.14,V("#ffffff"),.5,.335,0,1.1,.75,.7),ce(.052,V("#17120f",90),.5,.385,.085,1.3,.8,.7)),b.sn=="koala"&&ce(.13,V("#2b272b",70),.5,.42,.02,.72,1.05,.7),b.sn=="sapi"){let ye=V(f.w?D(M,.85):"#f2aeb0",40);ce(.21,ye,.5,.33,-0,1.25,.78,.7);for(let Me of[-1,1])ce(.032,V("#6d3a40",5),.5+Me*.09,.365,.135,1,1.2,.5)}if(b.sn=="harimau"&&ce(.05,V("#e0788a",60),.5,.385,.02,1.35,.85,.7),b.sn=="bebek"){let ye=V("#ff8c1a",60);ce(.17,ye,.5,.42,.05,1.2,.36,1);let Me=ce(.15,V("#e87410",40),.5,.385,.035,1.05,.3,.85);$.jaw=[Me,Me.position.y]}if(b.sn=="ayam"){let ye=V("#ffa62e",60),Me=(Le,et,Tt,Nt)=>{let En=ae(.5,et,.07*_e),Yt=q(new Qt(.085*_e,Tt*_e,12),Nt,...En);return Yt.rotation.x=u/2+Le,Yt.scale.x=1.15,E.add(Yt),Yt};Me(.12,.43,.26,ye);let xe=Me(-.06,.395,.2,V("#e88a1a",40));$.jaw=[xe,xe.position.y];for(let Le of[-1,1])ce(.055,V("#e02b2b"),.5+Le*.045,.29,.05,.8,1.35,.6)}if($.tail.visible=!($.plain&&b.nk),$.plain){$.tail.clear();let ye=b.ear,Me=(xe,Le)=>q(new Vs(new Qi(xe.map(et=>e(...et))),26,Le,8),F);if(ye=="kucing")$.tail.add(Me([[0,0,0],[.1,0,-.2],[.34,.14,-.28],[.46,.42,-.22],[.38,.66,-.2]],.05));else if(ye=="babi"){let xe=[];for(let Le=0;Le<=16;Le++)xe.push([h(Le*.8)*.055,.06+c(Le*.8)*.055,-.08-Le*.013]);$.tail.add(Me(xe,.022))}else if(ye=="anjing"){let xe=[];for(let Le=0;Le<=12;Le++)xe.push([.02,.12+c(Le*.42-1.2)*.15,-.12-h(Le*.42-1.2)*.13]);$.tail.add(Me(xe,.065))}else["harimau","monyet","rakun","sapi"].includes(f.m)?$.tail.add(Me([[0,0,0],[-.08,-.02,-.22],[-.34,.1,-.3],[-.5,.36,-.24],[-.42,.6,-.2]],f.m=="rakun"?.085:.042)):["katak","emot","alien","pocong","kentang"].includes(f.m)||$.tail.add(Y(f.m=="kelinci"?.13:.09,F,0,.02,-.04))}}reset(){this.p={hw:1,x:0,y:0,z:0,ry:0,rx:0,rz:0,sq:1,s:1,hx:0,hy:0,hz:0,aL:[.05,.22],aR:[.05,.22],lL:0,lR:0,eye:"buka",lx:0,ly:0,lid:0,mouth:"w",brow:0,blush:1,walk:null,tail:0,ear:0,blink:1}}apply(b){let f=this,M=f.p,D=f.fu,X=M.y,$=M.rz,oe=M.aL,E=M.aR,k=M.lL,F=M.lR;if(M.walk!=null){let jt=M.walk;k+=c(jt)*.8,F-=c(jt)*.8,X+=p(h(jt))*.05,$+=c(jt)*.09,M.keep||(oe=[oe[0]-c(jt)*.5,oe[1]],E=[E[0]+c(jt)*.5,E[1]])}f.root.position.set(M.x,X,M.z),f.root.rotation.set(M.rx,M.ry,$),f.root.scale.setScalar(M.s);let V=M.sq,Y=f.gm,ae=M.walk!=null?c(M.walk*2)*.035*Y:c(b*7)*.012*Y;f.g.scale.set(1/Math.sqrt(V),V,1/Math.sqrt(V));let _e=f.org?.45:1;f.body.scale.set(1+.55*Y*_e+ae,1+.04*Y-ae,1+.46*Y*_e+ae),f.head.scale.set((1+.13*Y)*M.hw,1-.02*Y-(M.hw-1)*.35,1+.05*Y),f.head.rotation.set(M.hx,M.hy,M.hz),f.aL.rotation.set(-oe[0],0,-oe[1]),f.aR.rotation.set(-E[0],0,E[1]),[[f.aL,oe,-1],[f.aR,E,1]].forEach(([jt,Ai,wu])=>{let Lr=m(s(Ai[1],1,2),s(Ai[0],1.7,2.2));jt.position.set(wu*(.29+.22*Lr+.1*Y),.84+.07*Lr-.03*Y,.08*Lr);let rc=1+.38*Y;jt.scale.set(rc,1+.6*Lr,rc)}),f.lL.position.x=-.15-.06*Y,f.lR.position.x=.15+.06*Y;for(let jt of[f.lL,f.lR])jt.scale.set(1+.35*Y,1,1+.35*Y);f.lL.rotation.x=-k,f.lR.rotation.x=-F,f.tail.rotation.set(0,c(b*2.6)*.25+M.tail,0),f.ears.forEach((jt,Ai)=>{jt.rotation.z=jt.userData.rz+(Ai?-1:1)*M.ear});let ce=M.eye,ye=M.mouth,Me=(b+.7)%3.1,xe=M.blink&&Me<.16&&ce=="buka"?1:0,Le=(jt,Ai)=>D[jt].value=Ai,et=f.E,Tt={senyum:1.3,buka:.6,lebar:1,sedih:-1.6,mewek:-1.6,gigi:.4}[ye]||(ce=="senang"?.9:0),Nt={buka:.55,lebar:1,o:.85,o2:.4,mewek:.6,gigi:.42}[ye]||0,En={cium:1,gembung:.6,o:.35,o2:.6}[ye]||0;Le("bul",(ce=="kaget"?1.75:ce=="kecil"?.7:1)*(ce=="kaget"?g(1.15,et.bul||1):et.bul||1)),Le("squ",ce=="senang"?.42:et.squ||1),Le("til",(M.brow||0)*.8+(et.til||0));let Yt=m(xe,M.lid*.45,et.lid||0,ce=="merem"?1:0);ce=="kaget"&&(Yt=0),D.lid.value.set(Yt,ce=="kedip"?1:Yt),D.lk.value.set(M.lx,M.ly),Le("crs",et.crs||0);let Zs=m(Nt,et.opn||0);Le("opn",f.nm?0:Zs),f.jaw&&(f.jaw[0].position.y=f.jaw[1]-.075*Zs,f.jaw[0].rotation.z=0),Le("cur",Tt||et.cur||0),Le("puc",En||et.puc||0),Le("tee",ye=="gigi"||ye=="lebar"?1:0),Le("wav",ye=="ombak"?1:0),f.eyes.forEach(jt=>{jt.h.visible=ce=="cinta",jt.st.visible=ce=="bintang",jt.x.visible=ce=="silang";let Ai=1+.13*c(b*11);jt.e.scale.setScalar(Ai)})}}let Ke={polos:{n:"Polos"},pita:{n:"Pita",f:()=>{let d=_("#ff4f7f",.55),b=Z(P(.06,d));for(let f of[-1,1]){let M=q(new Qt(.12,.2,20),d,f*.12,0,0);M.rotation.z=f*u/2,M.scale.z=.55,b.add(M)}return b.position.set(.3,.56,.2),b.rotation.set(-.3,.2,-.35),b}},pesta:{n:"Topi pesta",f:()=>{let d=ie(256,128,(M,D,X)=>{M.fillStyle="#ff4f7f",M.fillRect(0,0,D,X);let $=["#ffd23f","#ffffff","#3fc1ff"];for(let oe=0;oe<8;oe++)M.fillStyle=$[oe%3],M.beginPath(),M.moveTo(oe*32,0),M.lineTo(oe*32+14,0),M.lineTo(oe*32+46,X),M.lineTo(oe*32+32,X),M.fill()}),b=q(new Qt(.22,.46,32),new kt({map:d,roughness:.5}),0,.22,0),f=Z(b,P(.07,_("#ffd23f",.8),0,.46,0));return f.position.set(.06,.5,.05),f.rotation.z=-.12,f}},mahkota:{n:"Mahkota",f:()=>{let d=_("#ffc53a",.22,.85),b=Z(q(new on(.24,.22,.12,32,1,!0),new kt({color:"#ffc53a",roughness:.22,metalness:.85,side:2})));for(let f=0;f<7;f++){let M=f/7*u*2,D=q(new Qt(.055,.16,12),d,c(M)*.235,.12,h(M)*.235);b.add(D,P(.028,_(f%2?"#ff3d6e":"#3fb6ff",.1),c(M)*.235,.21,h(M)*.235,12))}return b.position.set(0,.58,.02),b}},hitam:{n:"Kacamata hitam",f:d=>{let b=_("#050505",.4),f=_("#ffffff",.4),M=Z(T(1.06,.055,.06,b,0,.1,0,.002));for(let $ of[-1,1])M.add(T(.38,.055,.06,b,$*.24,.05,0,.002),T(.32,.055,.06,b,$*.24,0,0,.002),T(.2,.055,.06,b,$*.24,-.05,0,.002),T(.055,.055,.065,f,$*.24-.1,.05,0,.002),T(.055,.055,.065,f,$*.24-.045,0,0,.002));return M.position.set(0,d.eyY,.62),M;let D=_("#0b0b10",.06,.3),X=Z();for(let $ of[-1,1]){let oe=T(.3,.2,.05,D,$*.2,0,0,.08);oe.rotation.y=$*.28,X.add(oe)}return X.add(T(.12,.035,.04,D,0,.05,.03,.01)),X.position.set(0,d.sp=="katak"?.42:.04,d.sp=="katak"?.6:.68),X}},bulat:{n:"Kacamata bulat",f:d=>{let b=_("#d19a3a",.2,.9),f=Z();for(let M of[-1,1]){let D=j(.15,.014,b,M*.22,0,0);D.rotation.y=M*.3,f.add(D)}return f.add(N(.01,.01,.12,b,0,.03,.03).rotateZ(u/2)),f.position.set(0,d.eyY,.6),f}},headphone:{n:"Headphone",f:()=>{let d=_("#ff5d8a",.35),b=Z(j(.66,.04,d,0,0,0,u));for(let f of[-1,1]){let M=N(.17,.17,.13,d,f*.68,-.02,0);M.rotation.z=u/2;let D=N(.12,.12,.15,_("#fff",.4),f*.68,-.02,0);D.rotation.z=u/2,b.add(M,D)}return b}},syal:{n:"Syal",f:()=>{let d=_("#e23b4e",.95),b=_("#fff3e4",.95),f=j(.33,.1,d,0,-.56,.02);f.rotation.x=u/2,f.scale.z=.9;let M=T(.17,.36,.08,d,.2,-.74,.33,.03),D=T(.17,.05,.085,b,.2,-.84,.33,.01);return Z(f,M,D)}},peci:{n:"Peci",f:()=>{let d=Z(q(new on(.4,.43,.3,24),_("#141316",.8)));return d.scale.z=.85,d.position.set(0,.6,-.02),d.rotation.x=-.08,d}},helmproyek:{n:"Helm proyek",f:()=>{let d=_("#ffd21f",.35),b=q(new At(.56,22,10,0,u*2,0,u/2),d);b.scale.set(1,.72,.9);let f=q(new on(.66,.66,.04,24),d,0,0,.05);f.scale.z=.95;let M=Z(b,f,T(.1,.05,.95,d,0,.4,0,.01));return M.position.set(0,.38,0),M.rotation.x=-.14,M}},santa:{n:"Topi Santa",f:()=>{let d=_("#dd2136",.9),b=_("#ffffff",.95),f=q(new Vs(new Qi([e(0,0,0),e(.02,.25,0),e(.2,.4,0),e(.42,.28,.03)]),20,.1,14),d),M=q(new Qt(.34,.5,28),d,0,.2,0),D=j(.34,.075,b,0,0,0);D.rotation.x=u/2;let X=Z(M,f,D,P(.09,b,.45,.24,.03));return X.position.set(.02,.5,.02),X.rotation.z=-.1,X}},bunga:{n:"Bunga telinga",f:()=>{let d=Z(P(.05,_("#ffd23f",.6)));for(let b=0;b<6;b++){let f=b/6*u*2,M=P(.065,_("#fff",.7),h(f)*.085,c(f)*.085,0,14);M.scale.z=.45,d.add(M)}return d.position.set(.42,.36,.38),d.rotation.set(-.3,.7,0),d}},helm:{n:"Topi kuncup",f:()=>{let d=_("#57a845",.5),b=M=>{let D=P(.13,d,M*.12,.17,0,18);return D.scale.set(1.1,.25,.6),D.rotation.z=M*.5,D},f=Z(N(.018,.022,.2,d,0,.07,0),b(1),b(-1));return f.position.set(0,.56,.02),f}}},Oe,ct,tt,St,mt=()=>{let d=tt.image,b=d.getContext("2d");b.fillStyle="#d9b77e",b.fillRect(0,0,384,512),b.fillStyle="rgba(120,70,20,.18)";for(let f=0;f<40;f++)b.fillRect(a(f)*384,a(f+9)*512,30*a(f+3),3);b.fillStyle="#2a1708",b.textAlign="center",b.font="900 82px Georgia,serif",b.fillText("DICARI",192,86),b.drawImage(Oe.image,62,108,260,260),b.globalCompositeOperation="color",b.fillStyle="#a8783c",b.fillRect(62,108,260,260),b.globalCompositeOperation="source-over",b.strokeStyle="#2a1708",b.lineWidth=6,b.strokeRect(62,108,260,260),b.font="700 34px Georgia,serif",b.fillText("PENCURI HATI",192,416),b.font="700 30px Georgia,serif",b.fillText("Hadiah: seblak 1",192,466),tt.needsUpdate=!0},Ce={kamera(){let d=_("#f6ead0",.42),b=_("#1c1a20",.35),f=_("#e5345a",.3),M=_("#cfd3da",.2,.9),D=Z(T(.62,.4,.26,d,0,0,0,.07),T(.66,.13,.36,d,0,-.17,.04,.05),T(.625,.05,.265,f,0,.02,0,.01)),X=Z(N(.15,.16,.1,b),N(.125,.13,.12,M),N(.1,.1,.14,b),N(.075,.075,.145,_("#25305c",.05,.4)),P(.022,_("#fff",.1,0,{emissive:"#fff"}),-.025,.075,-.025,10));return X.rotation.x=u/2,X.position.set(0,.03,.17),D.add(X,T(.14,.09,.04,_("#fff",.15,0,{emissive:"#fff6d0",emissiveIntensity:.35}),.2,.12,.13,.02),T(.1,.07,.04,b,-.2,.12,.13,.02),N(.035,.035,.05,f,-.22,.22,.02),T(.46,.02,.03,b,0,-.19,.215,.005),T(.18,.09,.16,d,.12,.23,-.02,.03)),D},foto(){let d=Z(T(.62,.74,.03,_("#fffdf7",.6),0,0,0,.02)),b=ue(.52,.52,Oe);b.position.set(0,.05,.0165);let f=ue(.52,.52,ie(8,8,M=>{M.fillStyle="#5b7480",M.fillRect(0,0,8,8)}),{transparent:!0});return f.position.set(0,.05,.0175),d.add(b,f),d.userData.dev=f.material,f.material.userData.foto=1,d},bingkai(){let d=Z(T(.86,.86,.07,_("#7a4a22",.6),0,0,0,.02),T(.74,.74,.08,_("#d8a83c",.5),0,0,0,.01)),b=ue(.66,.66,Oe);return b.position.z=.045,d.add(b),d},hp(){let d=Z(T(.36,.68,.05,_("#24202c",.25),0,0,0,.06));return d.userData.scr=ue(.31,.62,ie(256,512,He)),d.userData.scr.position.z=.0265,d.add(d.userData.scr,N(.03,.03,.02,_("#111",.1),-.1,.26,-.03).rotateX(u/2)),d},hpfoto(){let d=Z(T(.5,.875,.05,_("#24202c",.25),0,0,0,.07)),b=ue(.45,.45*1.8,Oe),f=b.geometry.attributes.uv;for(let M=0;M<4;M++)f.setX(M,.5+(f.getX(M)-.5)/1.8);return b.position.z=.0265,d.add(b),d},buket(){let d=Z(),b=q(new Qt(.24,.6,28,1,!0),new kt({color:"#fff2dc",roughness:.8,side:2}),0,-.2,0);b.rotation.x=u,d.add(b),["#ff4f7f","#ff8fb0","#ffd23f","#ffffff","#ff6b4a","#c78cff","#ff4f7f"].forEach((D,X)=>{let $=X*2.4,oe=X?.13:0,E=Z(P(.035,_(X==2?"#a86a1c":"#ffd23f",.6),0,.03,0,12));for(let k=0;k<7;k++){let F=k/7*u*2,V=P(.05,_(D,.7),h(F)*.065,0,c(F)*.065,12);V.scale.y=.5,E.add(V)}E.position.set(h($)*oe,.15+(X?0:.06),c($)*oe),E.rotation.set(c($)*.5,0,-h($)*.5),d.add(E)});for(let D=0;D<8;D++){let X=D*.8,$=P(.07,_("#4fa35a",.7),h(X)*.2,.09,c(X)*.2,10);$.scale.set(1,.35,.6),d.add($)}let M=j(.1,.02,_("#ff4f7f",.5),0,-.22,0);return M.rotation.x=u/2,d.add(M),d},hati(){return Z(l(q(v(U(),.36,.14),_("#ff2f5e",.18)),1))},mangkuk(){let d=Z(),b=[];for(let $=0;$<=12;$++){let oe=$/12*u/2;b.push(new De(.12+.26*c(oe),-.2+.22*(1-h(oe))))}let f=q(new _r(b,40),new kt({color:"#e33e4b",roughness:.25,side:2}));d.add(f,N(.13,.15,.05,_("#e33e4b",.25),0,-.21,0),me(j(.38,.018,_("#fff",.3),0,.02,0),u/2));let M=d.userData.isi=Z(N(.355,.34,.03,_("#e0a04a",.2),0,-.02,0));for(let $=0;$<9;$++){let oe=j(.09+.03*($%4),.017,_("#ffe08a",.5),(a($)-.5)*.25,.01,(a($+9)-.5)*.25);oe.rotation.x=u/2+(a($+3)-.5)*.5,M.add(oe)}for(let $=0;$<3;$++)M.add(P(.075,_("#8a5a3c",.7),.14-.12*$,.03,-.15+.03*$,16));let D=P(.085,_("#fff",.4),.17,.03,.1,16);D.scale.y=.5;let X=P(.05,_("#ffb11f",.3),.17,.055,.1,14);X.scale.y=.5,M.add(D,X);for(let $=0;$<8;$++)M.add(T(.03,.012,.03,_("#4caf50",.6),(a($+20)-.5)*.5,.025,(a($+30)-.5)*.5,.004));return d.add(M),d},sumpit(){let d=Z();for(let b of[-1,1]){let f=N(.014,.009,.75,_("#8b5a2b",.6),b*.03,.2,0);f.rotation.z=b*.05,d.add(f)}for(let b=0;b<5;b++)d.add(J([[(b-2)*.018,-.12],[(b-2)*.022+.01,-.3],[(b-2)*.018-.01,-.5]],.011,_("#ffe08a",.5),!1,10));return d},boba(){let d=Z(q(new on(.18,.135,.46,32),new ts({color:"#e7b98a",roughness:.12,transmission:0,clearcoat:1})),N(.192,.192,.03,_("#fff",.2),0,.24,0)),b=l(P(.185,new ts({color:"#fff",roughness:.05,transparent:!0,opacity:.45}),0,.25,0),1,.55,1);b.castShadow=!1,d.add(b,me(N(.026,.026,.55,_("#ff4f7f",.3),.04,.42,0),0,0,-.12));for(let M=0;M<18;M++){let D=M*2.4,X=-.19+.045*S(M/7);d.add(P(.03,_("#2a1712",.15),h(D)*(.137+.004*S(M/7)),X,c(D)*(.137+.004*S(M/7)),12))}let f=q(v(U(),.05,.01),_("#fff",.4),0,.05,.165);return l(f,.14),d.add(f),d},kopi(){let d=Z(q(new on(.17,.14,.28,32),_("#fff6e8",.25)),N(.15,.15,.01,_("#4b2a1a",.2),0,.137,0),me(j(.09,.025,_("#fff6e8",.25),.2,0,0),0,0,0)),b=q(v(U(),.04,.01),_("#ff4f7f",.4),0,0,.158);return l(b,.12),d.add(b),d},kue(){let d=Z(N(.62,.62,.03,_("#fff",.2),0,.015,0),N(.46,.46,.26,_("#ffc3d2",.6),0,.16,0),N(.32,.32,.22,_("#fff3e0",.6),0,.4,0));for(let b=0;b<16;b++){let f=b/16*u*2;if(d.add(P(.055,_("#fff",.5),h(f)*.44,.29,c(f)*.44,12)),b<11){let M=b/11*u*2;d.add(P(.045,_("#ff6d92",.5),h(M)*.3,.51,c(M)*.3,12))}}for(let b=0;b<6;b++){let f=b/6*u*2,M=q(new Qt(.045,.09,14),_("#e8243c",.3),h(f)*.39,.335,c(f)*.39);M.rotation.x=u,d.add(M)}d.userData.api=[];for(let b=0;b<3;b++){let f=(b-1)*.15;d.add(N(.018,.018,.18,_(["#3fb6ff","#ffd23f","#7ed36b"][b],.4),f,.6,.02));let M=l(P(.035,new Zt({color:"#ffb52e"}),f,.73,.02,12),.8,1.6,.8);M.castShadow=!1,d.add(M),d.userData.api.push(M)}return d},kado(){let d=Z(T(.62,.5,.62,_("#7d5bd6",.45),0,.25,0,.03));d.add(T(.12,.505,.63,_("#ffd23f",.35),0,.25,0,.01),T(.63,.505,.12,_("#ffd23f",.35),0,.25,0,.01));let b=d.userData.tutup=Z(T(.68,.12,.68,_("#8f6fe6",.45),0,0,0,.03),T(.12,.125,.69,_("#ffd23f",.35),0,0,0,.01),T(.69,.125,.12,_("#ffd23f",.35),0,0,0,.01));for(let f of[-1,1]){let M=j(.1,.032,_("#ffd23f",.35),f*.1,.13,0);M.rotation.z=f*.4,b.add(M)}return b.position.y=.55,d.add(b),d},tinju(){let d=Z(),b=_("#e8263d",.25);d.add(l(P(.22,b,0,.62,0),1,1.05,.95),l(P(.09,b,.19,.56,.06),1,1.4,1),N(.13,.13,.12,_("#fff",.5),0,.4,0));let f=[];for(let M=0;M<60;M++)f.push([h(M*.7)*.08,M/60*.4,c(M*.7)*.08]);return d.add(J(f,.016,_("#c7ccd4",.2,.9),!1,160)),d},mik(){return Z(N(.045,.03,.34,_("#2a2630",.3)),P(.085,_("#c9ced6",.35,.8),0,.21,0),me(j(.075,.014,_("#ff4f7f",.3),0,.17,0),u/2))},gitar(){let d=_("#d9893d",.3),b=new jn;b.moveTo(0,-.32),b.bezierCurveTo(-.34,-.32,-.32,-.02,-.17,.02),b.bezierCurveTo(-.1,.06,-.24,.12,-.2,.24),b.bezierCurveTo(-.14,.36,.14,.36,.2,.24),b.bezierCurveTo(.24,.12,.1,.06,.17,.02),b.bezierCurveTo(.32,-.02,.34,-.32,0,-.32);let f=Z(q(v(b,.12,.02),d),me(N(.075,.075,.005,_("#2b1609",.5),0,.05,.062),u/2),T(.06,.6,.04,_("#4a2b18",.5),0,.62,.05,.01),T(.1,.14,.04,d,0,.96,.05,.02),T(.16,.03,.03,_("#4a2b18",.5),0,-.16,.07,.005));for(let M=0;M<4;M++){let D=N(.003,.003,1.08,_("#eee",.2,.8),-.018+M*.012,.38,.082);f.add(D)}return f},toa(){let d=Z(q(new on(.09,.27,.42,32,1,!0),new kt({color:"#fff",roughness:.3,side:2})),N(.1,.1,.16,_("#e8344f",.3),0,.27,0),me(j(.27,.025,_("#e8344f",.3),0,-.21,0),u/2),T(.06,.2,.07,_("#2a2630",.4),0,.22,-.15,.02));return d.rotation.x=-u/2,Z(d)},papan(){let d=Z(T(1.15,.6,.05,_("#f1cf9b",.7),0,0,0,.05),N(.028,.028,.7,_("#b97b45",.7),0,-.5,-.02)),b=document.createElement("canvas");b.width=512,b.height=256;let f=new mr(b);f.colorSpace=Wt;let M=ue(1.05,.525,f,{transparent:!0});return M.position.z=.028,d.add(M),d.userData.tulis=D=>{if(d.userData.x==D)return;d.userData.x=D;let X=b.getContext("2d");X.clearRect(0,0,512,256),X.fillStyle="#b01f45",X.textAlign="center",X.textBaseline="middle";let $=150;do X.font=`800 ${$}px "Baloo 2",sans-serif`,$-=6;while(X.measureText(D).width>470&&$>30);X.fillText(D,256,136),f.needsUpdate=!0},d},laptop(){let d=_("#c9cfd9",.3,.6),b=Z(T(.8,.52,.03,d,0,.26,0,.03)),f=ue(.73,.45,ie(256,160,(D,X,$)=>{D.fillStyle="#1d2440",D.fillRect(0,0,X,$);for(let oe=0;oe<9;oe++)D.fillStyle=["#ff8fb0","#7be0c3","#ffd479","#9db4ff"][oe%4],D.fillRect(14+oe%3*14,14+oe*15,40+a(oe)*120,7)}));f.position.set(0,.26,.017);let M=l(q(v(U(),.03,.01),_("#fff",.3)),.12);return M.position.set(0,.26,-.018),b.add(f,M),b.position.set(0,.02,-.26),b.rotation.x=-.2,Z(T(.8,.03,.52,d,0,0,0,.02),T(.7,.012,.26,_("#2c3040",.6),0,.018,-.06,.005),b)},meja(){let d=_("#dba56c",.55),b=Z(T(1.9,.08,.8,d,0,.62,0,.03));for(let f of[-.85,.85])for(let M of[-.3,.3])b.add(N(.04,.03,.6,d,f,.3,M));return b},bantal(){let d=l(P(.42,_("#ffd3de",.95)),1.25,.42,.8);return Z(d)},selimut(){let d=ie(256,256,f=>{f.fillStyle="#8fb7f2",f.fillRect(0,0,256,256),f.fillStyle="#fff";for(let M=0;M<5;M++)for(let D=0;D<5;D++)f.beginPath(),f.arc(M*52+D%2*26,D*52+14,8,0,7),f.fill()}),b=new At(.7,40,26,0,u*2,0,u/2);return b.scale(1.15,.72,1.02),Z(q(b,new kt({map:d,roughness:.95})),me(l(j(.72,.07,_("#fff",.95),0,.03,0),1.12,1,1),u/2))},payung(){let d=Z(),b=8;for(let f=0;f<b;f++){let M=new At(.95,8,10,f/b*u*2,u*2/b,0,1.15);M.scale(1,.62,1),d.add(q(M,new kt({color:f%2?"#fff":"#ff5d86",roughness:.5,side:2}),0,-.35,0))}return d.add(N(.018,.018,1.35,_("#6b4630",.5),0,-.42,0),j(.07,.018,_("#6b4630",.5),.07,-1.1,0,-u),P(.03,_("#6b4630"),0,.26,0)),d},terompet(){let d=Z(q(new on(.16,.03,.55,28,1,!0),new kt({map:ie(128,128,b=>{b.fillStyle="#ffd23f",b.fillRect(0,0,128,128),b.fillStyle="#e8344f";for(let f=0;f<8;f+=2)b.fillRect(0,f*16,128,16)}),side:2,roughness:.35})));for(let b=0;b<12;b++){let f=b/12*u*2,M=T(.03,.12,.01,_(["#3fb6ff","#ff4f7f","#7ed36b"][b%3],.5),h(f)*.18,.3,c(f)*.18,.004);M.rotation.z=-h(f)*.6,M.rotation.x=c(f)*.6,d.add(M)}return d.rotation.x=u/2,Z(d)},balon(){let d=Z();return[["#ff4f7f",-.22,0],["#3fb6ff",.22,.05],["#ffd23f",0,.35]].forEach(([b,f,M])=>{let D=l(P(.23,new ts({color:b,roughness:.15,clearcoat:1}),f,M,0),1,1.18,1);d.add(D,J([[f,M-.27],[f*.5,-.6],[0,-1]],.005,_("#fff",.5),!1,10))}),d},dompet(){let d=_("#6b3f22",.8),b=Z(T(.62,.46,.05,d,0,0,0,.03)),f=ue(.4,.36,Oe),M=f.geometry.attributes.uv;f.position.set(0,0,.03);let D=new qt,X=T(.62,.46,.05,d,0,.23,0,.03),$=ue(.5,.34,ie(64,48,oe=>{oe.fillStyle="#8a5633",oe.fillRect(0,0,64,48),oe.fillStyle="#e34b5c",oe.fillRect(6,8,40,26),oe.fillStyle="#4d86d6",oe.fillRect(12,14,44,28)}));return $.position.set(0,.23,-.03),$.rotation.y=u,D.add(X,$),D.position.set(0,-.23,.05),b.add(f,D),b.userData.tutup=D,b},kaosfoto(){let d=new At(.365,24,16,u/2-.8,1.6,u/2-.78,1.56);return d.scale(.99,1.14,.9),Z(new Gt(d,new Zt({map:Oe})))},spanduk(){let d=Z(T(2.7,1.5,.03,_("#e3202f",.8),0,0,0,.01)),b=ue(1.2,1.2,Oe);b.position.set(-.6,0,.02);let f=ie(384,384,D=>{D.fillStyle="#fff",D.textAlign="center",D.font='900 92px "Arial Black",Arial,sans-serif',["MILIK","SAYA"].forEach((X,$)=>D.fillText(X,192,140+$*96))}),M=ue(1.3,1.3,f,{transparent:!0});M.position.set(.66,0,.02),d.add(b,M);for(let D of[-1,1])d.add(N(.008,.008,2.4,_("#777"),D*1.3,1.9,0,6));return d},kanvas(){let d=_("#b57a45",.8),b=Z(T(1.02,1.02,.06,_("#fff",.8),0,1,0,.01)),f=ue(.94,.94,Oe);f.position.set(0,1,.035),b.add(f);for(let D of[-1,1]){let X=N(.03,.03,1.75,d,D*.38,.8,-.08,8);X.rotation.z=-D*.12,b.add(X)}let M=N(.03,.03,1.7,d,0,.75,-.4,8);return M.rotation.x=.35,b.add(M,T(1.1,.05,.14,d,0,.46,.02,.01)),b},kuas(){return Z(N(.018,.018,.42,_("#d9a05b",.7),0,0,0,8),N(.028,.012,.1,_("#e3203f",.8),0,.25,0,8))},poster(){let d=Z(T(.96,1.28,.02,_("#b9925a",.9),0,0,0,.005)),b=ue(.94,1.26,tt);b.position.z=.013,d.add(b);for(let f of[-1,1])d.add(q(new At(.03,8,6),_("#777"),f*.4,.57,.02));return d},palu(){let d=Z(N(.028,.028,.5,_("#c98f4e",.8),0,0,0,8)),b=N(.07,.07,.26,_("#777b84",.5,.8),0,.26,0,10);return b.rotation.x=u/2,d.add(b),d},tv(){let d=Z(T(1.3,1.05,.7,_("#5a4636",.7),0,.62,-.1,.06),T(.98,.8,.04,_("#1b1b1e",.4),-.1,.64,.26,.08)),b=ue(.84,.68,Oe);b.position.set(-.1,.64,.285);let f=ie(48,40,D=>{for(let X=0;X<1920;X++){let $=a(X)*255|0;D.fillStyle=`rgb(${$},${$},${$})`,D.fillRect(X%48,X/48|0,1,1)}});f.magFilter=un,f.wrapS=f.wrapT=$n;let M=ue(.84,.68,f,{transparent:!0});M.position.set(-.1,.64,.29),d.add(b,M);for(let D of[.84,.66])d.add(N(.05,.05,.05,_("#c9b37a"),.51,D,.27,12).rotateX(u/2));for(let D of[-1,1]){let X=N(.01,.01,.7,_("#999"),D*.2,1.42,-.1,6);X.rotation.z=-D*.5,d.add(X)}for(let D of[-1,1])d.add(N(.03,.02,.2,_("#3a2c20"),D*.5,.05,-.1,8));return d.userData.semut=M,M.material.userData.foto=1,d},guling(){let d=new ii(.3,1,6,16);d.scale(1,1,.7);let b=q(d,_("#f3f0f7",.95)),f=ue(.5,.72,Oe),M=f.geometry.attributes.uv;for(let D=0;D<4;D++)M.setX(D,.5+(M.getX(D)-.5)*.7);return f.position.set(0,.08,.215),Z(b,f)},fotokaki(){let d=Z(T(1.1,1.26,.05,_("#fffef8",.8),0,.98,0,.02)),b=ue(.94,.94,Oe);b.position.set(0,1.06,.03),d.add(b);let f=_("#e8b48c",.8),M=_("#1a1a1c",.7),D=(X,$,oe)=>{let E=new qt;return E.position.set(X,$,0),E.add(N(.04,.035,oe,f,0,-oe/2,0,8)),E};return d.userData.kk=[-1,1].map(X=>{let $=D(X*.24,.38,.32);return $.add(l(q(new At(.08,10,8),M,0,-.33,.05),1,.6,1.6)),d.add($),$}),d.userData.tt=[-1,1].map(X=>{let $=D(X*.55,.95,.42);return $.add(q(new At(.06,10,8),f,0,-.44,0)),d.add($),$}),d},balonfoto(){let d=Z();[["#e3203f",-.2,1.5],["#2f7be0",.22,1.55],["#ffd21f",0,1.86]].forEach(([M,D,X])=>d.add(l(P(.24,Ze({color:M,shininess:60}),D,X,0,16),1,1.16,1),J([[D,X-.28],[D*.4,.9],[0,.45]],.007,_("#555"),!1,8)));let b=Z(T(.72,.84,.03,_("#fffef8",.8),0,0,0,.01)),f=ue(.6,.6,Oe);return f.position.set(0,.05,.018),b.add(f),d.add(b),d},kuefoto(){let d=Z(Ce.kue());d.userData=d.children[0].userData;let b=Z(T(.52,.52,.03,_("#fff"),0,0,0,.02)),f=ue(.46,.46,Oe);return f.position.z=.018,b.add(f,N(.012,.012,.3,_("#ddd"),0,-.38,0,6)),b.position.set(0,.98,-.14),d.add(b),d},gerbang(){let d=Z(),b=_("#ffffff",.6),f=j(1.25,.06,b,0,1.35,0,u);d.add(f);for(let M of[-1,1])d.add(N(.06,.06,1.35,b,M*1.25,.67,0,10));for(let M=0;M<30;M++){let D=M/29*u,X=["#e3203f","#ffffff","#f7a8c4"][M%3];d.add(q(new zs(.1+.05*a(M),0),_(X,.9),-h(D)*1.25+(a(M+2)-.5)*.1,1.35+c(D)*1.25,.05))}return d},donat(){let d=Z(me(j(.17,.085,_("#d99a55",.8),0,0,0),0)),b=j(.17,.088,_("#ff8fb3",.4),0,0,.018);b.scale.z=.82,d.add(b);for(let f=0;f<16;f++){let M=f*2.4,D=T(.03,.011,.011,_(Bt[f%6],.6),h(M)*(.13+.08*a(f)),c(M)*(.13+.08*a(f)),.092,.003);D.rotation.z=M*2,d.add(D)}return d},jariL(){return ee(1)},jariR(){return ee(-1)},bantalan(){return Z(T(2.2,.22,1.3,_("#5b9bf0",.8),0,.11,0,.08))},kardus(){let d=_("#c99a62",.85),b=_("#b5854e",.85),f=Z(T(1.3,.75,.05,d,0,.375,.45,.01),T(1.3,.75,.05,d,0,.375,-.45,.01));for(let D of[-1,1]){f.add(T(.05,.75,.9,b,D*.63,.375,0,.01));let X=T(.45,.03,.9,d,D*.84,.7,0,.01);X.rotation.z=-D*.6,f.add(X)}let M=ue(.36,.36,ie(128,128,D=>{D.strokeStyle="#7a5227",D.lineWidth=8,D.lineCap="round",D.beginPath(),D.moveTo(40,100),D.lineTo(40,30),D.moveTo(20,50),D.lineTo(40,28),D.lineTo(60,50),D.moveTo(92,100),D.lineTo(92,30),D.moveTo(72,50),D.lineTo(92,28),D.lineTo(112,50),D.stroke()}),{transparent:!0});return M.position.set(.35,.4,.478),f.add(M),f},pompomL(){return Ge("#ff4f7f")},pompomR(){return Ge("#ffd23f")},angka(){let d=new kt({color:"#ffc23a",roughness:.14,metalness:.9}),b={2:[[-.26,.28],[-.1,.5],[.16,.48],[.25,.26],[.05,-.06],[-.26,-.45],[-.02,-.46],[.28,-.44]],0:null,7:[[-.27,.44],[0,.46],[.27,.45],[.12,.08],[-.03,-.25],[-.1,-.5]]},f=Z();return[2,0,2,7].forEach((M,D)=>{let X=M?J(b[M],.115,d):J([[0,.48],[-.25,.25],[-.26,-.2],[0,-.48],[.26,-.2],[.25,.25]],.115,d,!0);if(M){let $=b[M];X.add(P(.115,d,...$[0],0,16),P(.115,d,...$.at(-1),0,16))}X.position.x=(D-1.5)*.82,f.add(X)}),f},seru(){let d=_("#ff1f3d",.2,0,{emissive:"#c0001c",emissiveIntensity:.35});return Z(N(.085,.045,.36,d,0,.26,0),P(.085,d,0,.26+.18,0),P(.065,d,0,-.03,0))},tanya(){let d=_("#3b6bff",.2,0,{emissive:"#1636c0",emissiveIntensity:.35});return Z(J([[-.13,.3],[-.08,.43],[.08,.44],[.13,.3],[.02,.18],[0,.08]],.045,d),P(.055,d,0,-.05,0),P(.045,d,-.13,.3,0),P(.045,d,0,.08,0))},titik(){let d=_("#3a49c9",.25,0,{emissive:"#1c2a90",emissiveIntensity:.3});return Z(P(.06,d,-.18,0,0),P(.06,d,0,0,0),P(.06,d,.18,0,0))},marah(){let d=_("#ff2b3f",.3,0,{emissive:"#c0001c",emissiveIntensity:.3}),b=Z();for(let f=0;f<4;f++){let M=j(.1,.028,d,0,0,0,u/2),D=f*u/2;M.position.set(h(D+u/4)*.19,c(D+u/4)*.19,0),M.rotation.z=D+u,b.add(M)}return b},bola(){let d=new kt({color:"#fff",metalness:1,roughness:.12,flatShading:!0});return Z(q(new zs(.32,3),d),N(.012,.012,1.4,_("#888",.3,.8),0,1,0))}};function ee(d){let b=_("#efc09a",.7),f=Z(),M=(X,$,oe,E,k)=>{let F=q(new ii(.075,oe,5,10),b,X,$,0);F.rotation.z=E,f.add(F)};M(-.02,.09,.24,d*1.35),M(-.02,-.09,.2,d*1.8),f.add(l(q(new At(.17,14,10),b,d*.26,0,0),1,1.05,.7));let D=N(.1,.12,.8,_("#e5423c",.8),d*.72,-.02,0,12);return D.rotation.z=u/2,f.add(D),f}function Ge(d){let b=Z();for(let f=0;f<46;f++){let M=1-2*(f+.5)/46,D=f*2.4,X=Math.sqrt(1-M*M),$=q(new Qt(.028,.24,5),_(f%3?d:"#fff",.4));$.position.set(h(D)*X*.13,M*.13,c(D)*X*.13),$.lookAt($.position.clone().multiplyScalar(3)),$.rotateX(u/2),b.add($)}return b}function He(d,b,f){d.fillStyle="#f8d5e2",d.fillRect(0,0,b,f),d.fillStyle="#fff",d.fillRect(0,0,b,58),d.fillStyle="#ff8fb0",d.beginPath(),d.arc(38,30,17,0,7),d.fill(),d.fillStyle="#333",d.fillRect(66,24,90,12);let M=(D,X,$,oe,E)=>{d.fillStyle=E?"#ff9dbb":"#fff",d.beginPath(),d.roundRect(D,X,$,40,16),d.fill(),d.fillStyle=E?"#fff":"#c9b3bd",d.fillRect(D+14,X+16,$-46,8),E&&(d.strokeStyle="#fff",d.lineWidth=3,d.beginPath(),d.moveTo(D+$-24,X+22),d.lineTo(D+$-18,X+28),d.lineTo(D+$-9,X+15),d.stroke())};M(14,80,120,40),M(80,140,160,40,1),M(110,196,130,40,1),M(60,252,180,40,1),M(130,308,110,40,1),M(90,364,150,40,1),M(120,420,120,40,1)}function nt(d,b,f){let M=we.rakun?.image;d.fillStyle="#8a8f98",d.fillRect(0,0,b,f),M&&d.drawImage(M,0,0,b,f),d.fillStyle="rgba(0,0,0,.62)",d.fillRect(0,f*.8,b,f*.2),d.fillStyle="#fff",d.textAlign="center",d.font=`700 ${f*.1}px Arial,sans-serif`,d.fillText("FOTOMU DI SINI",b/2,f*.935)}let ze={},gt={hati:[()=>v(U(),.35,.12),()=>new kt({roughness:.2,emissive:"#a00018",emissiveIntensity:.5})],bintang:[()=>v(te(4,.5,.13),.12,.03),()=>new Zt],kertas:[()=>new ni(.09,.14,.006),()=>new kt({roughness:.4})],titik:[()=>new At(.5,18,8),()=>new Zt],air:[()=>{let d=new At(.5,14,12),b=d.attributes.position;for(let f=0;f<b.count;f++){let M=b.getY(f);if(M>0){let D=1-M*1.7;b.setX(f,b.getX(f)*m(.06,D)),b.setZ(f,b.getZ(f)*m(.06,D)),b.setY(f,M*1.6)}}return d.computeVertexNormals(),d},()=>new ts({roughness:.05,clearcoat:1,emissive:"#1f6fd0",emissiveIntensity:.3})],z:[()=>{let d=new jn;return[[-.4,.5],[.42,.5],[.42,.3],[-.1,-.28],[.42,-.28],[.42,-.5],[-.42,-.5],[-.42,-.3],[.1,.28],[-.4,.28]].forEach((b,f)=>d[f?"lineTo":"moveTo"](...b)),v(d,.25,.05)},()=>new kt({roughness:.3})],not:[()=>{let d=v(R(.1,.8,.03),.14,.03);d.translate(.22,.25,0);let b=new At(.25,16,12);b.scale(1.1,.8,.6),b.translate(0,-.2,0);let f=v(R(.3,.14,.03),.14,.03);return f.rotateZ(-.5),f.translate(.36,.56,0),pt([d,b,f])},()=>new kt({roughness:.25})],uang:[()=>new ni(.42,.2,.008),()=>new kt({roughness:.7,map:ie(256,128,d=>{d.fillStyle="#fff",d.fillRect(0,0,256,128),d.strokeStyle="#b8b8c8",d.lineWidth=6,d.strokeRect(10,10,236,108),d.fillStyle="#d8d8e6",d.beginPath(),d.arc(128,64,34,0,7),d.fill(),d.fillStyle="#8c8ca8",d.font="800 34px sans-serif",d.textAlign="center",d.fillText("Rp",128,76),d.fillRect(24,24,36,10),d.fillRect(196,94,36,10)})})],asap:[()=>new At(.5,14,10),()=>new kt({roughness:1,transparent:!0,opacity:.75})],uap:[()=>new At(.5,14,10),()=>new Zt({transparent:!0,opacity:.28,depthWrite:!1})],hujan:[()=>new on(.006,.006,.3,5),()=>new Zt({transparent:!0,opacity:.65})]};function pt(d){let b=0;d=d.map($=>$.index?$.toNonIndexed():$),d.forEach($=>b+=$.attributes.position.count);let f=new Float32Array(b*3),M=new Float32Array(b*3),D=0;d.forEach($=>{f.set($.attributes.position.array,D),M.set($.attributes.normal.array,D),D+=$.attributes.position.array.length});let X=new dn;return X.setAttribute("position",new _n(f,3)),X.setAttribute("normal",new _n(M,3)),X}let It=new fn,Jt=new Qe;function it(d,b,f,M,D=.1,X="#fff",$=0,oe=0,E=0,k){if(D<=.001)return;let F=ze[d];if(!F){let V=new Ea(gt[d][0](),gt[d][1](),420);V.frustumCulled=!1,V.castShadow=!["titik","asap","hujan","bintang"].includes(d),V.setColorAt(0,Jt),x.add(V),F=ze[d]={m:V,n:0}}F.n>=420||(It.position.set(b,f,M),It.rotation.set($,oe,E),It.scale.set(D,k||D,D),It.updateMatrix(),F.m.setMatrixAt(F.n,It.matrix),F.m.setColorAt(F.n,Jt.set(X)),F.n++)}let Bt=["#ff4f7f","#ffd23f","#3fb6ff","#7ed36b","#c78cff","#ff8a3d"],vn={kerlip(){},hati(d,b,f,M,D,X,$={}){for(let oe=0;oe<f;oe++){let E=d-b-oe*($.gap??.13),k=$.L||1.7;if(E<0||E>k)continue;let F=E/k;it("hati",M+(a(oe)-.5)*($.w||1.2)+c(E*4+oe)*.08,D+F*($.h||1.3),X+(a(oe+5)-.5)*.4,(.1+.12*a(oe+2))*g(1,E*7)*(1-s(F,.7,1)),"#f0183f",0,c(E*3+oe)*.7,c(E*2+oe)*.25)}},kilau(d,b,f,M,D,X=1.6,$=1.8,oe="#ffc93a"){for(let E=0;E<b;E++){let k=(d*.9+a(E))%1,F=S(d*.9+a(E));it("bintang",f+(a(E+F*7)-.5)*X,M+(a(E+F*3+40)-.5)*$,D+a(E+3)*.3,c(k*u)*(.08+.13*a(E+9)),oe,0,0,k*.8)}},kertas(d,b,f,M={}){for(let D=0;D<f;D++){let X=d-b-a(D)*(M.sp??.25);if(X<0)continue;let $,oe;if(M.jatuh){let E=(X*.45+a(D+7))%1;$=(a(D)-.5)*4+c(X*2+D)*.2,oe=3.4-E*3.6}else{let E=2.2+a(D+1)*2.6;$=(a(D+3)-.5)*3.6*(1-Math.exp(-X*1.6))+(M.x||0),oe=m(.01,(M.y??.6)+E*X*Math.exp(-X*.55)-.95*X*X*.8)}it("kertas",$,oe,(a(D+6)-.5)*1.6+(M.z||0),1,Bt[D%6],X*5*(oe>.02)+D,X*4*(oe>.02)+D,D)}},api(d,b,f,M,D,X,$=1){let oe=d-b;if(!(oe<-.55||oe>1.5)){if(oe<0){let E=(oe+.55)/.55;for(let k=0;k<5;k++)it("titik",f+c(E*20+k)*.02,i(0,M,E)-k*.09,D,.05-.008*k,"#ffe6a0");return}for(let E=0;E<54;E++){let k=1-2*(E+.5)/54,F=E*2.4,V=Math.sqrt(1-k*k),Y=(1-Math.exp(-oe*3.2))*$,ae=1-s(oe,.7,1.5);for(let _e=0;_e<3;_e++){let ce=Y*(1-_e*.09);it("titik",f+h(F)*V*ce,M+k*ce-oe*oe*.22,D+c(F)*V*ce*.6,(.055-.014*_e)*ae*(oe>.5&&a(E+S(d*18))>.6?.3:1),_e?X:"#fff3cf")}}}},air(d,b,f=14){let M=b.p;for(let D of[-1,1])for(let X=0;X<f/2;X++){let $=(d*1.25+X/(f/2)+(D>0?.09:0))%1,oe=D*(.3+$*.62),E=1.42+$*.75-$*$*1.95;it("air",M.x+oe*h(M.ry)+.55*c(M.ry),m(.03,E)+M.y,M.z+.55*h(M.ry)-oe*c(M.ry),.09*(1-$*.3),"#7cc8ff",0,0,-D*(.7-$*1.6))}},z(d,b,f,M){for(let D=0;D<3;D++){let X=(d*.42+D/3)%1;it("z",b+X*.55+c(X*6)*.06,f+X*.9,M,.06+.17*X*(1-s(X,.8,1)),["#5b74ff","#8a6bff","#3fb6ff"][D],0,-.2,c(X*5)*.25)}},not(d,b,f,M,D=1.6,X=5){for(let $=0;$<X;$++){let oe=(d*.55+$/X)%1;it("not",b+($%2?1:-1)*(D*.35+oe*.4),f+oe*1.1,M,.24*c(g(1,oe*4)*u/2)*(1-s(oe,.75,1)),Bt[$%6],0,0,c(d*6+$)*.3)}},uang(d,b,f){for(let M=0;M<f;M++){let D=d-b-a(M)*.6;if(D<0)continue;let X=(D*.42+a(M+7))%1;it("uang",(a(M+S(D*.42+a(M+7))*3)-.5)*3.6+c(D*2.4+M)*.25,3.3-X*3.4,(a(M+2)-.5)*1.7,1,["#ff8a9c","#8fb4ff","#ff8a9c","#9fe0a8"][M%4],1.2+c(D*4+M),D*2+M,c(D*3+M)*.6)}},asap(d,b,f,M,D,X=8,$=1,oe="#fff"){for(let E=0;E<X;E++){let k=(d-b)*1.5-a(E)*.2;if(k<0||k>1)continue;let F=E/X*u*2;it("asap",f+h(F)*.5*k*$,M+p(c(F))*.25*k*$,D+c(F)*.3*k,.34*c(g(1,k*3)*u/2)*(1-k)*$,oe)}},hujan(d,b=130){for(let f=0;f<b;f++){let M=(d*1.9+a(f))%1;it("hujan",(a(f+3)-.5)*4.6,3.6-M*3.8,(a(f+8)-.5)*3-.2,1,"#d5ecff"),M>.93&&it("titik",(a(f+3)-.5)*4.6,.03,(a(f+8)-.5)*3-.2,.05,"#d5ecff")}},gerak(d,b,f,M,D=14,X="#1b1420"){for(let $=0;$<D;$++){let oe=$/D*u*2+a($+S(d*14))*.3,E=1.35+a($+S(d*14)*3)*.3;it("titik",b+h(oe)*E,f+c(oe)*E,M,.035,X,0,0,oe,.035),it("titik",b+h(oe)*(E+.1),f+c(oe)*(E+.1),M,.025,X)}}},Fn=(d,b,f)=>ie(16,512,(M,D,X)=>{let $=M.createLinearGradient(0,0,0,X);$.addColorStop(0,d),$.addColorStop(.6,b),$.addColorStop(1,f||b),M.fillStyle=$,M.fillRect(0,0,D,X)}),ci=()=>{let d=new Gt(new wi(30,30),new Da({opacity:.3}));return d.rotation.x=-u/2,d.receiveShadow=!0,d},Ut=(d,b=0)=>{let f=new Gt(new wi(40,40),d);return f.rotation.x=-u/2,f.position.y=b,f.receiveShadow=!0,f},hi={putih:{n:"Putih",f:()=>({g:Z(ci()),bg:new Qe("#fff")})},bening:{n:"Transparan",f:()=>({g:Z(),bg:null})},pink:{n:"Pink",f:()=>({g:Z(ci()),bg:new Qe("#ffd0de")})},langit:{n:"Biru",f:()=>({g:Z(ci()),bg:new Qe("#bfe3ff")})},kuning:{n:"Kuning",f:()=>({g:Z(ci()),bg:new Qe("#ffe08a")})},kamar:{n:"Kamar",f:()=>{let d=Z(),b=_("#ffdfd6",.95),f=_("#c98f5e",.7),M=ie(512,512,Y=>{for(let ae=0;ae<8;ae++)for(let _e=0;_e<3;_e++)Y.fillStyle=["#d9a878","#d09c6b","#e0b286"][(ae*2+_e)%3],Y.fillRect(ae*64,_e*171-ae%2*80,63,170),Y.fillRect(ae*64,_e*171-ae%2*80+513,63,170)});M.wrapS=M.wrapT=$n,M.repeat.set(8,8),d.add(Ut(new kt({map:M,roughness:.55})));let D=ie(256,256,Y=>{Y.fillStyle="#ffe3da",Y.fillRect(0,0,256,256),Y.fillStyle="#ffd0c6";for(let ae=0;ae<4;ae++)for(let _e=0;_e<4;_e++)Y.beginPath(),Y.arc(32+ae*64+_e%2*32,32+_e*64,7,0,7),Y.fill()});D.wrapS=D.wrapT=$n,D.repeat.set(7,4);let X=q(new wi(14,8),new kt({map:D,roughness:.95}),0,4,-2.3);d.add(X,T(14,.22,.08,_("#fff",.6),0,.11,-2.25,.02));let $=q(new on(1.7,1.7,.03,48),_("#fff4ec",1),0,.012,0);$.castShadow=!1;let oe=me(j(1.55,.035,_("#ff9db6",1),0,.03,0),u/2);oe.scale.z=.4,d.add($,oe);let E=Z(T(1.5,1.5,.1,_("#fff",.5),0,0,0,.05)),k=ue(1.32,1.32,ie(256,256,Y=>{let ae=Y.createLinearGradient(0,0,0,256);ae.addColorStop(0,"#8fd0ff"),ae.addColorStop(1,"#e4f6ff"),Y.fillStyle=ae,Y.fillRect(0,0,256,256),Y.fillStyle="#fff",[[70,80,26],[100,74,32],[130,84,24],[190,130,18],[210,126,22]].forEach(_e=>{Y.beginPath(),Y.arc(..._e,0,7),Y.fill()}),Y.fillStyle="#7cc36a",Y.beginPath(),Y.ellipse(80,270,150,70,0,0,7),Y.ellipse(220,275,120,60,0,0,7),Y.fill()}));k.position.z=.055,E.add(k,T(.06,1.4,.06,_("#fff",.5),0,0,.06,.01),T(1.4,.06,.06,_("#fff",.5),0,0,.06,.01)),E.position.set(-1.35,2.35,-2.22),d.add(E);for(let Y of[-1,1])for(let ae=0;ae<4;ae++)d.add(N(.08,.1,1.8,_(ae%2?"#ff8fab":"#ff9fb8",.9),-1.35+Y*(.72+ae*.1),2.35,-2.1));let F=Z(T(1.5,.07,.35,f,0,0,0,.02));["#ff6b8b","#6bb7ff","#ffd166","#7fd1ae","#b48cff"].forEach((Y,ae)=>{let _e=T(.1,.36+.05*(ae%3),.24,_(Y,.7),-.6+ae*.12,.22,0,.01);ae==4&&(_e.rotation.z=-.2),F.add(_e)}),F.add(N(.12,.09,.2,_("#fff",.4),.42,.14,0));for(let Y=0;Y<9;Y++){let ae=P(.09,_("#5fae5a",.7),.42+h(Y*2.4)*.13,.34+a(Y)*.2,c(Y*2.4)*.1,10);ae.scale.y=1.5,F.add(ae)}F.position.set(1.4,2.2,-2.1),d.add(F);let V=Z(N(.18,.2,.05,f,0,.025,0),N(.025,.025,1.7,f,0,.85,0),q(new on(.2,.34,.4,28,1,!0),new kt({color:"#fff0c9",emissive:"#ffcf7a",emissiveIntensity:.7,side:2}),0,1.8,0));return V.position.set(2.05,0,-1.6),d.add(V),{g:d,bg:new Qe("#ffe3da"),li:[1.05,.5,"#fff1e2"]}}},taman:{n:"Taman",f:()=>{let d=Z(),b=ie(256,256,M=>{M.fillStyle="#8fd16c",M.fillRect(0,0,256,256);for(let D=0;D<900;D++)M.fillStyle=["#7cc25a","#a0dc7c","#86ca62"][D%3],M.fillRect(a(D)*256,a(D+.5)*256,3,7)});b.wrapS=b.wrapT=$n,b.repeat.set(12,12),d.add(Ut(new kt({map:b,roughness:1}))),[[-4,-7,3.4,"#9bd87c"],[3,-8,4.2,"#8dcf6d"],[0,-11,5.5,"#b1e39a"]].forEach(([M,D,X,$])=>d.add(l(P(X,_($,1),M,-.4,D),1.4,.5,.6)));let f=(M,D,X)=>{let $=Z(N(.12,.18,1.1,_("#a0714a",.9),0,.55,0));[[0,1.6,0,.6],[-.4,1.35,.1,.42],[.42,1.4,0,.45],[.1,2,.05,.42]].forEach((oe,E)=>$.add(q(new zs(oe[3],2),_(E%2?"#5fb85c":"#6cc566",.9),oe[0],oe[1],oe[2])));for(let oe=0;oe<7;oe++)$.add(P(.06,_("#ff5d6c",.4),h(oe*2.4)*.6,1.3+a(oe)*.8,.35+a(oe+2)*.15,10));return $.position.set(M,0,D),$.scale.setScalar(X),$};d.add(f(-2,-1.9,1.1),f(2.3,-2.5,1.35),f(.6,-4.5,1.2));for(let M=0;M<13;M++){let D=-3+M*.5;d.add(T(.2,.62,.05,_("#fff",.7),D,.31,-2.9,.04))}d.add(T(7,.08,.04,_("#fff",.7),0,.42,-2.94,.01),T(7,.08,.04,_("#fff",.7),0,.2,-2.94,.01));for(let M=0;M<26;M++){let D=(a(M)-.5)*5.4,X=-.7-a(M+4)*1.9,$=Bt[M%5];d.add(N(.01,.01,.16,_("#4f9a45"),D,.08,X,6),l(P(.055,_($,.6),D,.18,X,10),1,.6,1),P(.025,_("#fff3a6",.6),D,.205,X+.01,8))}for(let[M,D,X,$]of[[-2,3.3,-6,1],[1.8,3.7,-7,1.3],[.2,2.9,-9,1.1]]){let oe=Z();[[0,0,.4],[-.4,-.06,.28],[.42,-.05,.3],[.15,.18,.3]].forEach(E=>oe.add(P(E[2],_("#fff",1,0,{emissive:"#fff",emissiveIntensity:.35}),E[0],E[1],0,16))),oe.position.set(M,D,X),oe.scale.setScalar($),oe.userData.awan=1,oe.traverse(E=>E.castShadow=!1),d.add(oe)}return{g:d,bg:Fn("#7cc9ff","#d8f1ff","#fff"),li:[1.35,.8,"#fff6e2"]}}},malam:{n:"Kota malam",f:()=>{let d=Z(Ut(_("#38406e",.6)));for(let b=0;b<13;b++){let f=1.2+a(b)*2.3,M=.6+a(b+4)*.35,D=-3.8+b*.63,X=-4.2-a(b+2)*1.6,$=ie(64,128,oe=>{oe.fillStyle=["#232a55","#2b2f63","#1d2348"][b%3],oe.fillRect(0,0,64,128);for(let E=0;E<4;E++)for(let k=0;k<9;k++)oe.fillStyle=a(b*50+E*9+k)>.45?["#ffdc82","#ffc466","#ffeeb5"][(E+k)%3]:"#141938",oe.fillRect(6+E*14,6+k*14,9,8)});d.add(q(new ni(M,f,.6),new kt({map:$,emissiveMap:$,emissive:"#fff",emissiveIntensity:.55,roughness:.8}),D,f/2,X))}d.add(new Gt(new Bs(.38,40),new Zt({color:"#fff1c4"}))),d.children.at(-1).position.set(1.7,3.55,-7);for(let b=0;b<70;b++){let f=new Gt(new Bs(.012+.016*a(b),6),new Zt({color:"#fff"}));f.position.set((a(b+1)-.5)*8,1.6+a(b+2)*4,-7.5),d.add(f)}for(let b=0;b<12;b++)d.add(N(.02,.02,.5,_("#8b93c9",.4,.6),-3.3+b*.6,.25,-1.7));return d.add(me(N(.03,.03,7,_("#8b93c9",.4,.6),0,.5,-1.7),0,0,u/2)),{g:d,bg:Fn("#0e1236","#2b2f6e","#6a4a8c"),li:[.95,.95,"#cfd6ff"]}}},panggung:{n:"Panggung",f:()=>{let d=Z(Ut(_("#7a2f58",.3)));for(let f=0;f<22;f++)d.add(N(.2,.2,6,_(f%2?"#b91f4e":"#cf2a5b",.8),-3.4+f*.33,3,-2.4,14));d.add(N(1.5,1.6,.12,_("#3b1b3c",.3),0,-.055,0,48));let b=["#ff5d86","#ffd23f","#4fc3ff"];[-1.5,0,1.5].forEach((f,M)=>{let D=new Gt(new Qt(.75,4.4,32,1,!0),new Zt({color:b[M],transparent:!0,opacity:.17,side:2,depthWrite:!1,blending:aa}));D.geometry.translate(0,-2.2,0),D.position.set(f*1.1,4.2,-.9),D.userData.sorot=M,d.add(D)});for(let f=0;f<18;f++){let M=P(.05,new Zt({color:"#fff2b0"}),-1.7+f*.2,.03,0,10),D=f/17*u;M.position.set(-h(D)*1.56,.02,c(D)*1.56),M.userData.lampu=f,d.add(M)}return{g:d,bg:new Qe("#3a1030"),li:[1.35,.75,"#ffe3ee"]}}},dapur:{n:"Dapur",f:()=>{let d=Z(),b=ie(256,256,X=>{for(let $=0;$<4;$++)for(let oe=0;oe<4;oe++)X.fillStyle=($+oe)%2?"#fff":"#bfe8de",X.fillRect($*64,oe*64,64,64)});b.wrapS=b.wrapT=$n,b.repeat.set(10,10),d.add(Ut(new kt({map:b,roughness:.35})));let f=ie(128,128,X=>{X.fillStyle="#fff",X.fillRect(0,0,128,128),X.fillStyle="#fff1cf",X.fillRect(3,3,122,122)});f.wrapS=f.wrapT=$n,f.repeat.set(28,14),d.add(q(new wi(14,7),new kt({map:f,roughness:.35}),0,3.5,-2.4));let M=_("#ff9b85",.5);for(let X=0;X<5;X++)d.add(T(.94,.95,.6,M,-2+X,.48,-2,.03),N(.03,.03,.04,_("#fff",.2,.6),-1.7+X,.7,-1.68).rotateX(u/2),T(.94,.7,.4,M,-2+X,3,-2.15,.03));d.add(T(5.2,.08,.72,_("#fffaf0",.3),0,1,-2,.02));let D=Z(N(.24,.22,.28,_("#cfd6df",.2,.8),0,.18,0),me(j(.24,.02,_("#cfd6df",.2,.8),0,.32,0),u/2),N(.24,.24,.03,_("#cfd6df",.2,.8),0,.34,0),P(.04,_("#222"),0,.38,0,12));D.position.set(-1.2,1.04,-2),d.add(D);for(let X=0;X<3;X++)d.add(N(.08,.08,.26+.05*X,_(["#ff6b6b","#ffd166","#6bcb9b"][X],.35),1+X*.22,1.18,-2.05));return{g:d,bg:new Qe("#fff1cf"),li:[1,.48,"#fff4e0"]}}},bukit:{n:"Senja",f:()=>{let d=Z(Ut(_("#e98a7a",1)));[[-3,-6,3,"#d96f78"],[3.4,-7,3.8,"#c45f7c"],[0,-10,5.5,"#a5558a"]].forEach(([f,M,D,X])=>d.add(l(P(D,_(X,1),f,-.5,M),1.5,.55,.5)));let b=new Gt(new Bs(1.1,48),new Zt({color:"#fff0b8"}));b.position.set(.9,2.2,-13),d.add(b);for(let f of[-2.1,2.2]){let M=Z(J([[0,0],[.1,.9],[.35,1.9]],.07,_("#7a3f52",.9)));for(let D=0;D<7;D++){let X=D/7*u*2,$=P(.5,_("#7c3f63",.9),.35+h(X)*.42,1.9,c(X)*.42,12);$.scale.set(1,.12,.28),$.rotation.set(0,-X,0),$.rotation.z=-.35,M.add($)}M.position.set(f,0,-2.4),M.scale.x=f>0?-1:1,d.add(M)}return{g:d,bg:Fn("#7a5fc0","#ff9e8c","#ffd9a0"),li:[1.6,1,"#ffd2b0"]}}}},Qn=[{},{}],Ln={},Bn={},In=720,zn=d=>{d>In&&(In=d,C.setSize(d,d,!1))},ui,H,he={},fe=0,pe=null,le=null;function We(){C=new dr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),C.setPixelRatio(1),In=230,C.setSize(In,In,!1),C.shadowMap.enabled=!0,C.clippingPlanes=[new Wn(e(0,1,0),.02)],C.shadowMap.type=Nh,C.outputColorSpace=Wt,x=new pr,y=new Sn(30,1,.1,60),H=new qt,x.add(H),A=new Ba("#fff","#ffe3ea",1.5),w=new wr("#fff",2.1),w.position.set(-2.6,5,3.6),w.castShadow=!0,w.shadow.mapSize.set(256,256),Object.assign(w.shadow.camera,{left:-3.4,right:3.4,top:3.8,bottom:-2.4,near:.5,far:14}),w.shadow.bias=-.004,w.shadow.normalBias=.05,w.shadow.radius=5,G=new wr("#fff",1),G.position.set(3,3,-3.5),x.add(A,w,G);let d=new pr;d.background=new Qe("#8a8088"),[[0,4,0,6,.1,6,3],[-4,1,2,.1,3,3,4],[4,2,1,.1,3,2,2.4],[0,1,5,3,1.6,.1,1.6]].forEach(f=>{let M=new Gt(new ni(f[3],f[4],f[5]),new Zt({color:new Qe(f[6],f[6],f[6])}));M.position.set(f[0],f[1],f[2]),d.add(M)}),L=new Fs(C).fromScene(d,.04).texture,x.environment=L,tt=ie(384,512,()=>{}),Oe=ie(512,512,nt),mt(),ct=Oe.image}let Ie=(d,b)=>{let f=Qn[d][b];return f||(f=Qn[d][b]=new lt(b),H.add(f.root)),f},st=d=>{let b=Ln[d];if(!b){b=Ln[d]=Ce[d]();let f=new qt;return f.add(b),f.userData=b.userData,Ln[d]=f,f}return b};function Je(d,b,f=[0,0,0],M=1,D){let X=st(d);return(D||H).add(X),X.visible=!0,X.position.set(...b),X.rotation.set(...f),Array.isArray(M)?X.scale.set(...M):X.scale.setScalar(m(1e-4,M)),X.userData}let ut=(d,b,f,M,D)=>Je(b,f,M,D,d.g),ft=d=>Object.assign(he,d);function dt(d,b,f,M=Q){let D=B[d.mutu]||B.sedang,X=d.dur,$=M.canvas.width/720;if(f=g(X-.001,S(f*D.fps+.001)/D.fps),b.media||zn(D.px),fe=0,pe=null,M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,M.canvas.width,M.canvas.height),M.setTransform($,0,0,$,0,0),b.media){if(le){let xe=le.videoWidth||le.naturalWidth||le.width,Le=le.videoHeight||le.naturalHeight||le.height,et=d.zoom||1;if(xe&&Le){let Nt=(d.fit=="muat"?g(720/xe,720/Le):m(720/xe,720/Le))*et,En=d.gerak?.04*c(f/X*u*2):0;M.fillStyle="#fff",M.fillRect(0,0,720,720);let Yt=Nt*(1+En);M.drawImage(le,720/2-xe*Yt/2+(d.mx||0)*720,720/2-Le*Yt/2+(d.my||0)*720,xe*Yt,Le*Yt)}}else M.fillStyle="#ffe3ec",M.fillRect(0,0,720,720),M.fillStyle="#8f2b4c",M.textAlign="center",M.font='700 38px "Baloo 2",sans-serif',M.fillText("Unggah foto atau video di tab Tokoh",720/2,720/2);zt(M,d,f);return}for(let xe in Ln)Ln[xe].visible=!1;for(let xe of Qn)for(let Le in xe)xe[Le].root.visible=!1;for(let xe in ze)ze[xe].n=0;let oe=d.chars.slice(0,b.n??1).map((xe,Le)=>{let et=Ie(Le,xe.sp),Tt=[xe.sp,xe.col,xe.acc,xe.m,xe.w,xe.e,xe.g,ke[xe.m]?.v].join();return et.lk!=Tt&&(et.lk=Tt,et.look(xe)),et.root.visible=!0,et.reset(),et});Bn[d.bg]||(Bn[d.bg]=hi[d.bg].f());let E=Bn[d.bg];if(ui!=E){ui&&x.remove(ui.g),x.add(E.g),ui=E,x.background=E.bg;let xe=E.li||[1.6,1.15,"#fff"];w.intensity=xe[0]*1.25,A.intensity=xe[1]*.95,w.color.set(xe[2]),x.environment=L}E.g.traverse(xe=>{xe.userData.awan&&(xe.userData.x0??=xe.position.x,xe.position.x=xe.userData.x0+c(f/X*u*2)*.25),xe.userData.sorot!=null&&xe.rotation.set(.15,0,c(f*2+xe.userData.sorot*2)*.3),xe.userData.lampu!=null&&xe.material.color.set((xe.userData.lampu+S(f*6))%3?"#a8703a":"#fff6c8")}),he={d:6.4,y:.35,x:0,ty:1.12,tz:0,yaw:.13*c(f/X*u*2),roll:0,fov:30,shake:0};let k=d.w||1;b.a(f*k,{A:oe[0],B:oe[1],D:X*k,place:Je,hold:ut,cam:ft,put:it,fx:vn,st:d,flash:xe=>fe=m(fe,xe),tint:xe=>pe=xe}),oe.forEach((xe,Le)=>xe.apply(f*k+Le*.9));for(let xe in ze){let Le=ze[xe];Le.m.count=Le.n,Le.m.visible=Le.n>0,Le.m.instanceMatrix.needsUpdate=!0,Le.m.instanceColor.needsUpdate=!0}let F=he,V=d.zoom||1,Y=F.yaw+(d.yaw||0),ae=F.d/V,_e=F.shake*(a(S(f*24))-.5),ce=F.shake*(a(S(f*24)+9)-.5),ye=F.x-(d.mx||0)*2,Me=F.ty+(d.my||0)*2;y.fov=F.fov,y.position.set(ye+c(Y)*ae+_e,m(.12,Me+F.y+ce),F.tz+h(Y)*ae),y.up.set(c(F.roll),h(F.roll),0),y.lookAt(ye+_e,Me+ce,F.tz),y.updateProjectionMatrix(),C.setViewport(0,0,D.px,D.px),C.render(x,y),M.drawImage(C.domElement,0,In-D.px,D.px,D.px,0,0,720,720),pe&&(M.fillStyle=pe,M.fillRect(0,0,720,720)),fe>0&&(M.fillStyle=`rgba(255,255,255,${t(fe)})`,M.fillRect(0,0,720,720)),zt(M,d,f)}let Rt={polos:["Polos","400","Arial"],meme:["Meme","400","Anton"],bulat:["Bulat","800",'"Baloo 2"'],komik:["Komik","400",'"Luckiest Guy"'],tangan:["Tulisan tangan","700",'"Gaegu"'],gelembung:["Gelembung","400",'"Rubik Bubbles"'],ketik:["Mesin tik","700",'"Courier Prime"']};function en(d,b){let f=Rt[b.f]||Rt.polos,M=b.sz*7.2;d.font=`${f[1]} ${M}px ${f[2]},sans-serif`;let D=b.x.split(`
`),X=m(...D.map(oe=>d.measureText(oe).width),20),$=M;return X>720*.9&&($=M*720*.9/X,X=720*.9,d.font=`${f[1]} ${$}px ${f[2]},sans-serif`),{L:D,sz:$,w:X,h:$*1.08*D.length}}function zt(d,b,f){for(let M of b.caps){if(f<M.a||f>=M.b||!M.x)continue;let D=en(d,M),X=f-M.a,$=M.b-f,oe=1,E=(M.r||0)*u/180,k=0,F=D.L,V=1;if(M.an=="pop"&&(oe=r(X,0,.28)*($<.12?$/.12:1)),M.an=="goyang"&&(E+=c(f*14)*.05,oe=r(X,0,.2)),M.an=="lompat"&&(k=-p(c(f*7))*26),M.an=="denyut"&&(oe=1+.09*c(f*11)),M.an=="pudar"&&(V=g(1,X*4,$*4)),M.an=="ketik"){let _e=S(X*16);F=D.L.map(ce=>{let ye=ce.slice(0,m(0,_e));return _e-=ce.length,ye})}M.an=="getar"&&(k=(a(S(f*30))-.5)*12,E+=(a(S(f*30)+3)-.5)*.06),d.save(),d.globalAlpha=V,d.translate(M.px*720,M.py*720+k),d.rotate(E),d.scale(oe,oe),d.textAlign="center",d.textBaseline="middle",d.lineJoin="round";let Y=D.sz*1.08,ae=-(D.L.length-1)*Y/2;M.gb&&(d.fillStyle=M.s,d.beginPath(),d.roundRect(-D.w/2-26,-D.h/2-10,D.w+52,D.h+20,g(38,D.h/2)),d.fill()),F.forEach((_e,ce)=>{let ye=ae+ce*Y+D.sz*.05;!M.gb&&M.s&&(d.strokeStyle=M.s,d.lineWidth=D.sz*(M.f=="polos"?.16:M.f=="meme"?.14:.22),d.strokeText(_e,0,ye)),d.fillStyle=M.c,d.fillText(_e,0,ye)}),d.restore()}}function bn(d){let b=Oe.image,f=b.getContext("2d");if(f.clearRect(0,0,512,512),d){let M=d.naturalWidth||d.width,D=d.naturalHeight||d.height,X=m(512/M,512/D);f.drawImage(d,256-M*X/2,(512-D*X)/2,M*X,D*X)}else nt(f,512,512);Oe.needsUpdate=!0,mt(),d&&O("foto",b,()=>{Oe.needsUpdate=!0,mt()})}function Ct(d,b){if(!b.sh)return;let f=d.width,M=d.getContext("2d",{willReadFrequently:!0}),D=M.getImageData(0,0,f,f),X=D.data,$=new Uint8ClampedArray(X),oe=b.sh,E=b.k;for(let k=0;k<f;k++)for(let F=0;F<f;F++){let V=(k*f+F)*4;if(!$[V+3])continue;let Y=k?V-f*4:V,ae=k<f-1?V+f*4:V,_e=F?V-4:V,ce=F<f-1?V+4:V;for(let ye=0;ye<3;ye++){let Me=$[V+ye]*(1+4*oe*.5)-($[Y+ye]+$[ae+ye]+$[_e+ye]+$[ce+ye])*oe*.5;X[V+ye]=(Me-128)*E+128+4}oe>.6&&(X[V+3]=$[V+3]>120?255:0)}M.putImageData(D,0,0)}let yt=d=>{let b=B[d.mutu]||B.sedang,f=yt[b.px]||(yt[b.px]=document.createElement("canvas"));return f.width!=b.px&&(f.width=f.height=b.px),f},ei=document.createElement("canvas");ei.width=ei.height=720;let Dt=d=>d.userData.foto||d.map===Oe||d.map===tt?"foto":d.uniforms?.map?.value===we.f1&&ke.f1.foto?"f1":d.uniforms?.map?.value===we.f2&&ke.f2.foto?"f2":"";function mn(d,b,f,M){let D={};for(let X in Fe){let $=Fe[X];$&&B[$].px>f.px&&(D[$]=D[$]||[]).push(X)}for(let X in D){let $=B[X].px,oe=new Map,E=!1;if(x.traverseVisible(F=>{let V=F.material;if(!V)return;let Y=Dt(V),ae=!!Y&&D[X].includes(Y);ae&&(E=!0,F.renderOrder=m(F.renderOrder,5)),oe.has(V)||(oe.set(V,[V.colorWrite,V.depthWrite]),V.colorWrite=ae,!ae&&V.transparent&&(V.depthWrite=!1))}),E){zn($);let F=x.background,V=C.shadowMap.autoUpdate;x.background=null,C.shadowMap.autoUpdate=!1,C.setViewport(0,0,$,$),C.render(x,y),x.background=F,C.shadowMap.autoUpdate=V}if(oe.forEach((F,V)=>{V.colorWrite=F[0],V.depthWrite=F[1]}),!E)continue;let k=ei.getContext("2d");k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.clearRect(0,0,720,720),k.imageSmoothingQuality="high",k.drawImage(C.domElement,0,In-$,$,$,0,0,720,720),k.globalCompositeOperation="source-atop",pe&&(k.fillStyle=pe,k.fillRect(0,0,720,720)),fe>0&&(k.fillStyle=`rgba(255,255,255,${t(fe)})`,k.fillRect(0,0,720,720)),k.globalCompositeOperation="destination-out",zt(k,d,g(d.dur-.001,S(b*f.fps+.001)/f.fps)),k.globalCompositeOperation="source-over",M.drawImage(ei,0,0,M.canvas.width,M.canvas.height)}}async function Ei(d,b,f,M){if(C.getContext().isContextLost())throw Error("Grafis HP sempat terputus, jadi stikernya dibatalkan supaya tidak kosong. Tutup lalu buka lagi studionya, lalu coba sekali lagi.");let D=b.media?[]:Xe(d);D.length&&await Promise.all(D.map(ve)).catch(()=>{});let X=B[d.mutu]||B.sedang,$=M.getContext("2d"),oe=d.bg=="bening"&&!b.media;if(X.px==720&&M.width==720){dt(d,b,f,$);return}let E=yt(d);dt(d,b,f,E.getContext("2d",{willReadFrequently:!0}));let k=null;!b.media&&Object.values(Fe).some(V=>V&&B[V].px>X.px)&&(k=document.createElement("canvas"),k.width=k.height=720,mn(d,f,X,k.getContext("2d"))),Ct(E,X);let F=E;if(X.q&&!oe){let V=await new Promise(Y=>E.toBlob(Y,"image/jpeg",X.q));if(V)try{F=await createImageBitmap(V)}catch{}}$.setTransform(1,0,0,1,0,0),$.clearRect(0,0,M.width,M.height),$.imageSmoothingEnabled=!0,$.imageSmoothingQuality="low",$.drawImage(F,0,0,M.width,M.height),F.close?.(),k&&$.drawImage(k,0,0,M.width,M.height)}return{get ver(){return Be},get gl(){return C},init:We,load:Ne,draw:dt,shot:Ei,fotoQ:Fe,QS:B,FACES:ke,EKS:K,POLA:qe,WARNA:$e,norm:Pe,PEOPLE:be,setFace:re,faceTex:we,out:z,S:720,SPEC:at,ACC:Ke,BG:hi,FONTS:Rt,capBox:en,setPhoto:bn,setMedia:d=>le=d,get media(){return le},U:{clamp:t,lerp:i,E:s,B:r,H:a,on:o,WR:Bt}}})();var xn=(()=>{let e=Object.fromEntries(`meong|Meong|Kucing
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
detak|Deg-degan|Nada`.split(`
`).map(h=>{let[u,...p]=h.split("|");return[u,p]})),t=Object.fromEntries(`sax|Sax 80-an|Romantis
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
auld|Auld Lang Syne|Joget`.split(`
`).map(h=>{let[u,...p]=h.split("|");return[u,p]})),i={},s=new OfflineAudioContext(1,1,48e3),r=h=>i[h]=i[h]||fetch(h+".mp3").then(u=>{if(!u.ok)throw Error(h);return u.arrayBuffer()}).then(u=>new Promise((p,m)=>s.decodeAudioData(u,p,m))).catch(u=>{throw delete i[h],u}),a=h=>r("s/"+h),o=h=>r("m/"+h);async function c(h,u,p=h.dur){let m=h.sfx.filter(L=>e[L.s]&&L.t<p),g=await Promise.all(m.map(L=>a(L.s).catch(()=>null))),S=h.mus&&t[h.mus]&&h.musV>0?await o(h.mus).catch(()=>null):null,C=new OfflineAudioContext(2,Math.ceil(48e3*p),48e3),x=C.createDynamicsCompressor(),y=C.createGain();x.threshold.value=-10,x.ratio.value=10,x.attack.value=.003,x.release.value=.15,y.connect(x).connect(C.destination);let w=(L,B,z,Q=1,I=0,_)=>{let q=C.createBufferSource(),Z=C.createGain();q.buffer=L,q.playbackRate.value=Q,Z.gain.setValueAtTime(z,0),_&&(Z.gain.setValueAtTime(z,Math.max(0,p-.45)),Z.gain.linearRampToValueAtTime(0,p)),q.connect(Z).connect(y),q.start(Math.max(0,B),I)};S&&w(S,0,h.musV*.62,1,0,1),m.forEach((L,B)=>g[B]&&w(g[B],L.t,(L.v??.85)*1,L.p||1));for(let L of h.clips||[]){let B=u[L.id];B&&L.t<p&&w(B,L.t,L.v??1,L.p||1,L.o||0)}let A=await C.startRendering(),G=0;for(let L=0;L<2;L++)for(let B of A.getChannelData(L)){let z=B<0?-B:B;z>G&&(G=z)}if(G>.001){let L=Math.min(2.4,.94/G);for(let B=0;B<2;B++){let z=A.getChannelData(B);for(let Q=0;Q<z.length;Q++)z[Q]*=L}}return A}return{SR:48e3,S:e,MU:t,sfx:a,mus:o,mix:c}})();var si=(()=>{let{clamp:n,lerp:e,E:t,B:i,H:s,on:r}=xt.U,{sin:a,cos:o,PI:c,abs:h,max:u,min:p,floor:m}=Math,g=(l,P,N="polos",j="hitam")=>({sp:l,col:P,acc:N,m:j}),S=(l,P,N,j,R,v=13,T={})=>({x:l,a:P,b:N,px:j,py:R,sz:v,f:"bulat",c:"#ffffff",s:"#c81e56",an:"pop",r:0,...T}),C={c:"#1d1420",s:"#ffffff"},x=(l,P,N)=>r(l,P,N)&&a(l*22)>-.2?"buka":"w",y=(l,P=8,N=.08)=>h(a(l*P))*N,w=[{id:"jepret",nm:"Nemu kamera",k:"Sayang",dur:9,bg:"putih",chars:[g("kucing","#17161a")],mus:"usil",musV:.45,foto:1,th:8.2,sfx:[["langkah",.9],["jreng",1.15],["langkah",1.9],["langkah",2.15],["langkah",2.4],["pop",2.75],["hmm",3.5],["jepret",5,1],["motor",5.5,.8],["swoosh",6.6],["kerlip",7.35],["meong",7.9]],caps:[],a(l,{A:P,place:N,hold:j,cam:R,fx:v,flash:T}){let U=P.p,te=t(l,1.7,2.7),J=l>=2.7;if(U.x=e(.75,-.05,te),U.lid=.55*(l<1?1:0),U.brow=.5,U.mouth=l>7.4?"w":"datar",U.blush=l>7.4?1:.35,l<1&&(U.lx=0),r(l,1,2.7)&&(U.lx=-1,U.ly=-.35,U.y=h(a(t(l,1.05,1.4)*c))*.22,U.hy=-.45,U.ear=-.1),r(l,1.7,2.7)&&(U.walk=l*16,U.ry=-.9*a(te*c)),r(l,1.05,2)&&N("seru",[U.x,2.33+.03*a(l*20),0],[0,0,0],i(l,1.05,1.3)*1.05),!J)N("kamera",[-.95,.24,.35],[0,.5,0],.95);else{let Se=l>6.5?t(l,6.5,6.9):0;j(P,"kamera",[e(0,-.2,Se),e(.72,.62,Se)+.06*(1-i(l,2.7,3)),.82],[r(l,3.1,4.2)?.5*a((l-3.1)*2.85):0,r(l,3.1,4.2)?.7*a((l-3.1)*5.7):.05,-.06-.12*Se],.98),U.aL=[1.28,-.12+.12*Se],U.aR=[e(1.28,1.15,Se),e(-.12,.75,Se)],r(l,3,4.3)&&(U.hx=.28,U.ly=-1,U.lid=.35,U.hy=.25*a(l*3),N("titik",[U.x,2.5,.1],[0,0,0],i(l,3.05,3.3)*(1+.05*a(l*12))))}r(l,4.3,5.05)&&(U.ly=.1,U.mouth="gembung");let ie=l-5.02;ie>0&&T(1-ie/.42),r(l,5,5.3)&&(U.sq=.93);let ue=t(l,4.4,5);if(R({d:e(6.6,4.9,ue)-.25*t(l,6.8,8.5),ty:e(1.18,1.08,ue),x:e(0,.12,t(l,6.6,7)),yaw:e(0,-.12,ue)+.18*t(l,6.5,8)}),l>5.45){let Se=t(l,5.5,6.4),Ae=t(l,6.55,7),ke=e(.62,1.12,Ae),qe=j(P,"foto",[e(0,.88,Ae),e(e(.56,.27,Se),1.02,Ae),e(.98,.78,Ae)],[0,-.12*Ae,-.13*Ae+(l>7?a((l-7)*22)*.09*u(0,1-(l-7)*1.6):0)],ke);qe.dev.opacity=1-t(l,7.1,7.7),r(l,5.5,6.4)&&(U.ly=-.8),l>6.6&&(U.lx=.7,U.hy=.15),l>7.6&&(U.lx=.1,U.hy=0,U.mouth="buka",U.hz=.07*a((l-7.6)*7),U.brow=0,v.kerlip(l,7,.85,1.05,1.1,1.1,1.1))}}},{id:"bunga",nm:"Buat kamu",k:"Sayang",dur:5,bg:"pink",chars:[g("beruang","#e2b07a","pita")],mus:"manis",musV:.5,th:3.2,sfx:[["langkah",.2],["langkah",.45],["langkah",.7],["swoosh",1.4],["ting",1.75],["celoteh",2,.8,"buat kamu"],["kerlip",3]],caps:[S("buat kamuuu",1.9,4.9,.5,.13,15)],a(l,{A:P,hold:N,cam:j,fx:R}){let v=P.p,T=t(l,0,1);v.z=e(-1.6,0,T),l<1&&(v.walk=l*17);let U=i(l,1.4,1.9),te=l<1.4;v.keep=1,v.aL=te?[-.9,.1]:[1.35*U,-.12],v.aR=te?[-.9,.1]:[1.35*U,-.12],v.eye=l>2.2?"senang":"buka",v.mouth=l<1.4?"w":x(l,2,2.9)=="buka"?"buka":"senyum",v.blush=1.2,v.hz=.1*a(l*3.4),v.rz=.05*a(l*3.4),te&&(v.lx=.7,v.ly=.4),te||N(P,"buket",[0,.78+.02*a(l*5),.5+.42*U],[.28,a(l*2)*.3,.06],.35+.72*U),j({d:e(6.6,5.4,t(l,1.2,2.4)),ty:1.2,yaw:.2*a(l*1.1)}),R.hati(l,2,12,0,1.1,.1,{w:2.2,gap:.2})}},{id:"cium",nm:"Mwah!",k:"Sayang",dur:4,bg:"pink",chars:[g("kelinci","#fbf4f1","pita")],mus:"manis",musV:.45,th:2.05,sfx:[["swoosh",1],["kecup",1.75,1],["kerlip",2.1],["ting",2.6]],caps:[S("MWAH!",1.75,3.8,.5,.86,21,{f:"komik",an:"goyang",r:-6})],a(l,{A:P,cam:N,fx:j,put:R}){let v=P.p,T=t(l,.9,1.75)*(1-t(l,2.3,2.8));v.z=T*1.5,v.rx=.18*T,v.eye=r(l,1.2,2.5)?"merem":"senang",v.mouth=r(l,1,2.4)?"cium":"buka",v.aL=[.5+T*.6,.5],v.aR=[.5+T*.6,.5],v.blush=1.3,v.hz=.12*a(l*4)*(1-T),v.y=h(a(l*6))*.06*(1-T),N({d:6,ty:1.25-.22*T,yaw:.1*a(l*2)}),j.hati(l,1.8,20,0,1.1,1.2,{w:2.4,gap:.06,h:1.2})}},{id:"peluk",nm:"Pelukaaan",k:"Sayang",dur:5,bg:"taman",n:2,chars:[g("beruang","#a8693f","syal"),g("kelinci","#f7bfd0","bunga")],mus:"manis",musV:.5,th:3,sfx:[["langkah",.2],["langkah",.4],["langkah",.6],["langkah",.8],["langkah",1],["boing",1.45,1],["kerlip",1.8],["detak",2.4,.7]],caps:[S("kangen bgttt",1.8,4.9,.5,.12,14)],a(l,{A:P,B:N,cam:j,fx:R}){let v=t(l,0,1.4),T=t(l,1.25,1.5);[[P,-1],[N,1]].forEach(([U,te])=>{let J=U.p;J.x=te*e(2.3,.52,v),J.ry=-te*e(1.2,1.05,T),l<1.4?(J.walk=l*20,J.mouth="buka",J.aL=[1.5,.3],J.aR=[1.5,.3],J.keep=1):(J.aL=[1.5,-.1],J.aR=[1.5,-.1],J.eye="senang",J.mouth="senyum",J.sq=1+.09*a((l-1.4)*14)*u(0,1-(l-1.4)*1.5),J.rz=.07*a(l*3),J.hz=-te*.02),J.blush=1.2}),j({d:e(7.4,5.6,t(l,.8,2)),ty:1.15,yaw:e(-.25,.25,l/5)}),R.hati(l,1.5,18,0,1.5,.2,{w:1.4,gap:.14})}},{id:"kangen",nm:"Kangen kamu",k:"Sayang",dur:6,bg:"kamar",chars:[g("kucing","#f7f1e8","pita")],mus:"sedih",musV:.45,foto:1,th:3.4,sfx:[["hmm",.7],["hela",1.8],["meong",3.6],["detak",4.4,.7]],caps:[S("kangen...",.8,5.8,.5,.9,14,{an:"pudar"})],a(l,{A:P,hold:N,cam:j,fx:R}){let v=P.p,T=t(l,3.1,3.7);N(P,"bingkai",[0,e(.72,.66,T),e(.95,.72,T)],[-.12+.1*T,.1*a(l*1.5),.08*a(l*2.2)],e(.86,.86,T)),v.aL=[1.25,-.05+.1*T],v.aR=[1.25,-.05+.1*T],v.hx=.12,v.hz=.13*a(l*1.6),v.rz=.05*a(l*1.6),v.ly=-.8,v.eye=T>.5?"merem":"buka",v.mouth=T>.5?"w":"sedih",v.brow=-.8*(1-T),v.blush=1,j({d:e(6.2,5,t(l,.3,3.5)),ty:1.12,yaw:e(.25,-.1,l/6)}),R.hati(l,3.5,10,0,1.6,.4,{w:1.5,gap:.22})}},{id:"ciluk",nm:"Ciluk baa!",k:"Usil",dur:5,bg:"langit",chars:[g("beruang","#f3a9bd","polos")],mus:"usil",musV:.45,th:2.75,sfx:[["ketuk",.5],["ketuk",.75],["hmm",1.3],["boing",2.4,1],["ta-da",2.5,.8],["kerlip",3]],caps:[S("ciluk...",.5,2.2,.5,.13,13,C),S("BAAA!",2.45,4.8,.5,.12,22,{f:"komik",an:"goyang"})],a(l,{A:P,place:N,cam:j,fx:R}){let v=P.p,T=i(l,2.35,2.75),U=r(l,1,2.2)?t(l,1,1.3)*(1-t(l,1.9,2.2)):0;v.y=-1.5+U*.95+T*1.6,v.lx=r(l,1.35,1.65)?-1:r(l,1.65,1.9)?1:0,v.aL=T>.1?[.6,2.5]:[1.2,.1],v.aR=T>.1?[.6,2.5]:[1.2,.1],v.mouth=T>.1?"lebar":"datar",v.eye=T>.6?"senang":"buka",v.hz=T>.5?.1*a(l*7):0;let te=r(l,.5,1)?.04*a(l*50):0;N("kardus",[te,0,0],[0,te,0],[1.25,1.2*(1+.12*a((l-2.35)*20)*u(0,1-(l-2.35)*2)*(l>2.35)),1.5]),j({d:6.6,ty:1.2,yaw:.22*a(l*1.2)}),l>2.4&&R.kertas(l,2.4,50,{y:1})}},{id:"ngakak",nm:"Ngakak guling",k:"Usil",dur:4,bg:"kuning",chars:[g("kapibara","#a9744a")],mus:"usil",musV:.4,th:2,sfx:[["tawa",.15,1],["gubrak",.95,.7],["tawa",1.3,1],["tawa",2.6,1]],caps:[S("WKWKWK",.2,3.9,.5,.13,19,{f:"komik",an:"getar"})],a(l,{A:P,cam:N,fx:j}){let R=P.p,v=i(l,.7,1.1);R.rz=1.45*v+(l>1?.13*a(l*13):0),R.y=.42*p(1,v)+(l>1?h(a(l*13))*.05:0),R.x=.75*v,R.hz=.1*a(l*26),R.eye="senang",R.mouth="lebar",R.aL=[1.2+.35*a(l*26),-.1],R.aR=[1.2+.35*o(l*26),-.1],l>1?(R.lL=.9*a(l*22),R.lR=-.9*a(l*22)):R.hx=-.3,j.air(l,{p:{...R,ry:0,x:-.15,y:-.5}},12),N({d:6,ty:e(1.1,.85,v),yaw:.15*a(l*2),roll:.03*a(l*6)})}},{id:"kaget",nm:"HAH?!",k:"Usil",dur:3.5,bg:"putih",chars:[g("kucing","#f0a24e")],mus:"",musV:.5,th:1.9,sfx:[["tik",.2],["tik",.55],["jeng",1.05,1],["meongkaget",1.15]],caps:[S("HAHH?!",1.1,3.4,.5,.88,21,{f:"komik",an:"getar"})],a(l,{A:P,cam:N,fx:j,flash:R}){let v=P.p;if(l<1.05)v.lx=a(l*5),v.mouth="w";else{let U=l-1.05;v.y=.55*u(0,a(p(1,U/.45)*c)),v.eye="kaget",v.mouth="o",v.aL=[.5,2.3+.1*a(l*40)],v.aR=[.5,2.3+.1*a(l*40)],v.ear=-.15,v.tail=.3,v.sq=U>.45?1+.16*a((U-.45)*22)*u(0,1-(U-.45)*2):1.1,j.gerak(l,0,1.3,-.8,22,"#e5345a"),U<.12&&R(.7-U*6)}let T=t(l,1.05,1.25)+.35*t(l,1.9,2);N({d:6.4-1.7*T,ty:1.2,shake:l>1.05?.1*u(0,1-(l-1.05)*.8):0,roll:l>1.9?-.12:0,yaw:0})}},{id:"zonk",nm:"Kado zonk",k:"Usil",dur:5,bg:"pink",chars:[g("bebek","#ffd84a","pesta")],mus:"usil",musV:.45,th:2.75,sfx:[["hmm",.5],["drum",1,.8],["boing",2.3,1],["gubrak",2.4,.9],["sedihtrompet",3.1,.9]],caps:[S("ZONK!",2.5,4.8,.5,.12,22,{f:"komik",an:"goyang"})],a(l,{A:P,place:N,cam:j,fx:R}){let v=P.p,T=t(l,2.2,2.32);v.x=.62,v.ry=-.35;let U=N("kado",[-.95,0,.35],[0,.3,0],r(l,1,2.2)?1+.03*a(l*40):1);if(U.tutup.position.set(-.1*T-(l>2.3?p(.9,(l-2.3)*1.6):0),.55+T*.5+(l>2.3?u(-1,(l-2.3)*3-(l-2.3)**2*7):0),0),U.tutup.rotation.z=T*1.2,l>2.25){let te=i(l,2.25,2.5);N("tinju",[-.95+.35*te,.4,.35],[0,0,-.75-.1*a(l*16)*u(0,1-(l-2.5))],1.35*te)}if(l<2.35)v.aL=[1.1,.3],v.aR=[1.1,-.1],v.lx=-.8,v.ly=-.6,v.eye="bintang",v.mouth="buka",v.y=h(a(l*9))*.08;else{let te=l-2.35;if(v.rz=-1.35*i(l,2.35,2.75),v.x=e(.62,.1,t(l,2.35,2.7)),v.y=.35,v.z=-.3,v.eye="silang",v.mouth="o",v.aL=[0,1.8],v.aR=[0,1.8],v.lL=.5*a(l*10)*u(0,1-te),te>.3)for(let J=0;J<4;J++){let ie=l*3+J*c/2;R.kerlip(l+J,1,v.x+1.05+o(ie)*.45,1+a(ie)*.15,.4,.05,.05)}}j({d:7,ty:1.1,yaw:.12*a(l),shake:r(l,2.3,2.7)?.09:0,x:.12})}},{id:"nangis",nm:"Nangis kejer",k:"Drama",dur:5,bg:"langit",chars:[g("kelinci","#c9a789")],mus:"sedih",musV:.5,th:2.6,sfx:[["nangis",.3,1],["nangis",1.9,1],["nangis",3.5,1]],caps:[S("huwaaaa",.4,4.8,.5,.13,17,{an:"getar",s:"#2c5fd0"})],a(l,{A:P,put:N,cam:j,fx:R}){let v=P.p;v.eye="merem",v.mouth="mewek",v.brow=-1,v.hx=-.22+.05*a(l*16),v.hz=.06*a(l*8),v.aL=[.2,.5+.3*a(l*16)],v.aR=[.2,.5-.3*a(l*16)],v.sq=1+.025*a(l*16),v.ear=.25,v.lL=1.3,v.lR=1.3,v.y=-.2,R.air(l,P,24);let T=.5+1.1*t(l,0,4.6);N("titik",0,0,.35,T*2,"#8fd2ff",0,0,0,.03),N("titik",.1,.006,.4,T*1.5,"#b4e3ff",0,0,0,.03),j({d:e(6.4,5.4,l/5),ty:.98,yaw:.12*a(l*1.3)})}},{id:"ngambek",nm:"Ngambek",k:"Drama",dur:6,bg:"putih",chars:[g("kucing","#8c8f98","pita")],mus:"usil",musV:.35,th:1.2,sfx:[["hmph",.4,1],["ketuk",.9],["ketuk",1.2],["swoosh",2],["hmm",3.6],["hmph",4.8,1]],caps:[S("au ah gelap",.5,2.1,.5,.13,14),S("...bujuk dong",3.6,5.9,.5,.13,13,{...C,an:"ketik"})],a(l,{A:P,place:N,cam:j,fx:R,hold:v}){let T=P.p,U=t(l,2,2.5),te=r(l,3.4,4.7)?t(l,3.4,3.8)*(1-t(l,4.45,4.7)):0;T.ry=U*c*.94-te*1.05,T.hy=te*-1.2,T.lx=te>.3?-1:0,T.aL=[1.15,-.55],T.aR=[1.15,-.55],T.brow=1,T.lid=.5,T.mouth=l<2?"gembung":"datar",T.blush=1.2,r(l,.8,1.5)&&(T.lR=u(0,a(l*20))*.5,T.sq=1-.04*u(0,-a(l*20))),T.tail=.6*a(l*7),(l<2||l>4.7)&&N("marah",[.72,2.15,.3],[0,0,.2],(1+.13*a(l*12))*(l<2?i(l,.3,.6):i(l,4.7,5))),r(l,.4,1.6)&&R.asap(l%.8,0,-.7,2,0,6,.7),j({d:6,ty:1.2,yaw:.1*a(l)+te*-.35})}},{id:"maaf",nm:"Maafin aku",k:"Drama",dur:5,bg:"pink",chars:[g("panda","#fbfaf6")],mus:"sedih",musV:.45,papan:"MAAF YA",th:2.6,sfx:[["hela",.4],["celoteh",1.1,.8,"maaf ya sayang"],["hiks",2.8],["ting",3.8]],caps:[S("janji ga lagi",2.8,4.9,.5,.92,12,{an:"pudar"})],a(l,{A:P,hold:N,st:j,cam:R,fx:v}){let T=P.p,U=t(l,.2,.7);T.y=-.24*U,T.lL=-1.2*U,T.lR=-1.2*U,N(P,"papan",[0,.72+.03*a(l*3),.86],[-.08,.08*a(l*1.6),.05*a(l*2.3)],1.02).tulis(j.papan||"MAAF"),T.aL=[1.3,.12],T.aR=[1.3,.12],T.brow=-1,T.ly=.5,T.mouth="sedih",T.hz=.12*a(l*1.8),T.hx=.05,R({d:5.8,ty:1,yaw:.15*a(l*1.2)}),l>3.6&&v.hati(l,3.6,7,0,1.5,.2,{w:1.6})}},{id:"php",nm:"Nunggu balasan",k:"Drama",dur:6,bg:"kamar",chars:[g("kapibara","#c39466","headphone")],mus:"sedih",musV:.4,th:2.6,sfx:[["ketik",.3],["kirim",1.3],["tik",2],["tik",2.6],["tik",3.2],["tik",3.8],["hela",4.3]],caps:[S("dibaca doang...",1.6,5.9,.5,.9,13,{an:"ketik"})],a(l,{A:P,hold:N,cam:j,fx:R,place:v}){let T=P.p;N(P,"hp",[0,.72,.85],[-.35,c+.25*a(l*.8)-.55,0],.92),T.aL=[1.25,-.12],T.aR=[1.25,-.12+(l<1.3?.1*a(l*40):0)],T.hx=.2,T.ly=-1;let U=m(l*2)%4;T.lx=l>2?[-.3,0,.3,0][U]:0,T.mouth=l<1.5?"senyum":l<3.6?"datar":"sedih",T.brow=l>2?-.8:0,T.lid=l>2.4?.4:0,T.hz=l>4?.18*t(l,4,4.8):0,T.sq=1-.07*t(l,4.2,5),r(l,1.7,4.2)&&v("titik",[0,2.35,.1],[0,0,0],1+.08*a(l*10)),j({d:e(6,4.9,l/6),ty:1.15,yaw:e(-.35,.15,l/6)})}},{id:"cintaprtm",nm:"Klepek-klepek",k:"Sayang",dur:5,bg:"taman",chars:[g("katak","#79c255","mahkota")],mus:"manis",musV:.5,th:2.7,sfx:[["ribbit",.4],["jreng",1.05],["detak",1.4,1],["detak",2.1,1],["detak",2.8,1],["gubrak",3.9,.8]],caps:[S("meleleh akuuu",1.3,4.9,.5,.12,13)],a(l,{A:P,hold:N,cam:j,fx:R}){let v=P.p,T=u(0,a(l*8.97));l<1.05?(v.lx=-.5,v.hy=-.2):l<3.8?(v.eye="cinta",v.mouth="lebar",v.aL=[1.2,-.2],v.aR=[1.2,-.2],N(P,"hati",[0,.8,.55+.35*T],[0,.2*a(l*3),0],.42+.3*T),v.y=.05*T,v.sq=1+.04*T,v.hz=.08*a(l*4.5)):(v.eye="cinta",v.mouth="ombak",v.rx=-1.4*i(l,3.8,4.2),v.y=.3,v.lL=.6+.2*a(l*14),v.lR=.6-.2*a(l*14),v.aL=[0,1.3],v.aR=[0,1.3]),v.blush=1.4,j({d:e(6.2,5.4,t(l,1,2)),ty:1.1,yaw:.25*a(l*1.1)}),l>1.05&&R.hati(l,1.1,20,0,1.5,.2,{w:2.2,gap:.16})}},{id:"koplo",nm:"Joget koplo",k:"Joget",dur:6.4,bg:"panggung",chars:[g("kucing","#f0a24e","hitam")],mus:"koplo",musV:.9,th:2.3,sfx:[["tepuk",5.2,.7]],caps:[S("AWEEE TARIK SIS",3.2,6.3,.5,.9,12,{f:"komik",an:"denyut"})],a(l,{A:P,cam:N,fx:j,put:R}){let v=P.p,T=l*2.5*c,U=a(T),te=m(l/1.6)%4;v.y=h(a(T))*.09,v.sq=1-.05*o(T*2),v.rz=.12*U,v.hz=-.18*U,v.x=.18*U,v.mouth="lebar",te==0&&(v.aL=[1.6,1.1+.5*U],v.aR=[1.6,1.1-.5*U]),te==1&&(v.aL=[.4,2.3+.4*U],v.aR=[1,.5],v.lR=.5*u(0,U)),te==2&&(v.ry=l%1.6/1.6*c*2,v.aL=[.2,1.7],v.aR=[.2,1.7]),te==3&&(v.aL=[1.3+.5*U,.2],v.aR=[1.3-.5*U,.2],v.lL=.5*u(0,-U),v.lR=.5*u(0,U)),j.not(l,0,1,.2,2.2,5),N({d:6-.25*h(U),ty:1.15,yaw:.35*a(l/6.4*c*2),roll:.04*U}),l>4.8&&j.kertas(l,4.8,60,{y:.4})}},{id:"jedag",nm:"Jedag-jedug foto",k:"Joget",dur:6,bg:"malam",chars:[g("panda","#fbfaf6","headphone")],mus:"jedag",musV:.95,foto:1,th:3.1,sfx:[["swoosh",2.8,.7]],caps:[S("CAKEP BGT",3,5.9,.5,.1,16,{f:"tebal",an:"denyut",c:"#ffe14a",s:"#1c1240"})],a(l,{A:P,hold:N,cam:j,fx:R,flash:v,tint:T}){let U=P.p,te=l*2,J=te%1,ie=m(te),ue=Math.exp(-J*5);U.sq=1-.12*ue,U.hx=.18*ue,U.y=.12*a(p(1,J*1.4)*c);let Se=t(l,2.8,3.1);U.aL=[e(1.2,1.6,Se),e(.5,.5,Se)],U.aR=[e(1.2,1.6,Se),e(.5,.5,Se)],U.mouth=ie%2?"buka":"lebar",U.eye=ie%4==3?"senang":"buka",U.rz=(ie%2?1:-1)*.1*ue,l>2.8&&N(P,"bingkai",[0,.78,1],[0,(1-Se)*3+.12*a(l*4),(ie%2?1:-1)*.08*ue],e(.2,1.05,Se)*(1+.12*ue)),j({d:e(6.2,5,Se)-ue*.7,ty:1.2,roll:(ie%2?1:-1)*.1*ue,yaw:(ie%2?1:-1)*.2,shake:.06*ue}),v(ue*.3-.05);let Ae=["255,60,130","60,140,255","255,210,60","130,90,255"][ie%4];T(`rgba(${Ae},${.22*ue})`),l>2.9&&R.kerlip(l,9,0,1.2,1.2,2.8,2.2)}},{id:"nyanyi",nm:"Konser gitar",k:"Joget",dur:7,bg:"panggung",chars:[g("beruang","#a8693f","hitam")],mus:"akustik",musV:.85,th:3,sfx:[["celoteh",1,.7,"aku sayang kamu"],["celoteh",3.4,.7,"selamanya selamanya"],["tepuk",5.4,.8]],caps:[S("spesial buat kamu",.8,5.3,.5,.12,13)],a(l,{A:P,hold:N,place:j,cam:R,fx:v,put:T}){let U=P.p,te=a(l*5);N(P,"gitar",[-.05,.62,.55],[-.1,0,-1.05+.03*te],1),U.aL=[1+.3*a(l*20)*(a(l*5)>-.3),.05],U.aR=[1.15,.45+.07*a(l*2)],U.rz=.07*te,U.hz=.12*a(l*2.5),U.y=h(te)*.04,U.mouth=(r(l,1,2.8)||r(l,3.4,5.2))&&a(l*19)>-.3?"buka":"senyum",j("mik",[-.62,1.18,1],[.4,.6,-.7],1.1),j("bola",[1.05,2.35,-.6],[0,l*1.2,0],.8),v.not(l,0,1.1,.3,2.4,6),R({d:e(6.4,5.3,t(l,0,4)),ty:1.2,yaw:.38*a(l/7*c*2)}),l>5.3&&v.kertas(l,5.3,60,{y:.5})}},{id:"semangat",nm:"Semangat!",k:"Ucapan",dur:5,bg:"taman",chars:[g("kelinci","#ffe3a8","pita")],mus:"ceria",musV:.7,th:1.35,sfx:[["tepuk",.2,.6],["boing",1.2],["boing",2.2],["boing",3.2],["ta-da",4]],caps:[S("SEMANGAT!",.2,4.9,.5,.89,17,{f:"komik",an:"lompat"})],a(l,{A:P,hold:N,cam:j,fx:R}){let v=P.p,T=h(a(l*c)),U=a(l*c*4);v.y=T*.42,v.sq=1+.1*(T-.4);let te=m(l)%2;v.aL=te?[.3,2.5+.25*U]:[1.4,.5+.3*U],v.aR=te?[.3,2.5-.25*U]:[1.4,.5-.3*U],v.eye="senang",v.mouth="lebar",v.lL=-.3*T,v.lR=.4*T;let J=(ie,ue)=>{let Se=t(ie[1],1,2),Ae=.55+.33*Se,ke=ie[0],qe=ie[1];return[ue*(.31+.2*Se+a(qe)*Ae),.84-o(qe)*o(ke)*Ae+.05,o(qe)*a(ke)*Ae+.12]};N(P,"pompomL",J(v.aL,-1),[l*4,l*3,0],1.15),N(P,"pompomR",J(v.aR,1),[l*4,-l*3,0],1.15),j({d:6.6,ty:1.3,yaw:.22*a(l*1.3)}),R.kertas(l,.2,40,{jatuh:1})}},{id:"siap",nm:"Siap bos!",k:"Ucapan",dur:3.5,bg:"kuning",chars:[g("bebek","#ffd84a","helm")],mus:"ceria",musV:.5,th:1.6,sfx:[["langkah",.15],["langkah",.35],["langkah",.55],["kwek",.95,1],["ting",1.05,1]],caps:[S("SIAP BOS!",.95,3.4,.5,.12,18,{f:"komik"})],a(l,{A:P,cam:N,fx:j,put:R}){let v=P.p,T=t(l,0,.75);if(v.x=e(-2.4,0,T),l<.75)v.walk=l*24,v.ry=1.1;else{let U=i(l,.85,1.1);v.aR=[2.25*U,.5*U],v.aL=[0,.08],v.sq=1+.1*a((l-.85)*20)*u(0,1-(l-.85)*2)*(l>.85),v.mouth=r(l,.95,1.4)?"buka":"w",v.eye=r(l,1.5,2.3)?"kedip":"buka",v.hz=-.06*U}l>1&&R("bintang",.75,1.85,.5,.65*a(n((l-1)/.6)*c),"#fff",0,0,l*2),N({d:e(6.6,5.3,t(l,.8,1.2)),ty:1.2,yaw:.1*a(l*2)})}},{id:"makasih",nm:"Makasih ya",k:"Ucapan",dur:4.4,bg:"langit",chars:[g("panda","#fbfaf6","bunga")],mus:"manis",musV:.55,th:.8,sfx:[["ting",.3],["celoteh",.6,.8,"makasih yaa"],["swoosh",1.6,.5],["kerlip",2.8]],caps:[S("makasiii",.3,4.3,.5,.12,17)],a(l,{A:P,cam:N,fx:j}){let R=P.p,v=a(n((l-1.5)/1.2)*c);R.rx=.75*v,R.z=-.25*v,R.aL=[1.45,-.42],R.aR=[1.45,-.42],R.eye=r(l,1.4,2.8)?"merem":"senang",R.mouth=r(l,.6,1.5)&&a(l*22)>-.2?"buka":"senyum",R.hz=.1*a(l*5)*(1-v),R.blush=1.2,N({d:5.8,ty:1.15,yaw:.18*a(l*1.4)}),j.hati(l,2.6,12,0,1.4,.2,{w:2,gap:.1})}},{id:"ultah",nm:"Selamat ulang tahun",k:"Ucapan",dur:7,bg:"kamar",chars:[g("beruang","#f6ead9","pesta")],mus:"kotak",musV:.7,th:5.1,sfx:[["tepuk",1,.5],["hirup",3.2],["tiup",3.8,1],["ta-da",4.4],["terompet",4.7,.7],["tepuk",5,.8]],caps:[S("Selamat ultah!",4.4,6.9,.5,.11,14)],a(l,{A:P,place:N,cam:j,fx:R,put:v}){let T=P.p;if(T.z=-.55,N("kue",[0,0,.55],[0,.35*a(l*.7),0],.98).api.forEach((te,J)=>{let ie=l<3.9+J*.06;te.visible=ie,te.scale.set(.8,1.6+.35*a(l*22+J*2)-(r(l,3.75,3.95)?.8:0),.8)}),N("balon",[-1.25,2.05+.06*a(l*1.6),-.6],[0,0,.05*a(l*1.3)],1),l<3){T.mouth="buka",T.hz=.13*a(l*5),T.rz=.05*a(l*5);let te=h(a(l*10));T.aL=[1.4,-.5+.35*te],T.aR=[1.4,-.5+.35*te],T.eye=l>1.6?"senang":"buka"}else l<3.75?(T.hx=-.22*t(l,3,3.5),T.mouth="gembung",T.sq=1+.06*t(l,3,3.6)):l<4.3?(T.hx=.3,T.mouth="o2",T.eye="merem"):(T.y=h(a(l*8))*.14,T.aL=[.4,2.3],T.aR=[.4,2.3],T.eye="senang",T.mouth="lebar");r(l,3.95,4.7)&&R.asap(l,3.95,0,.78,.55,5,.4),l>4.35&&R.kertas(l,4.35,90,{y:.5}),j({d:e(6.5,5.6,t(l,2.8,3.8)),ty:1.12,yaw:e(-.28,.2,l/7)})}},{id:"taunbaru",nm:"Tahun Baru 2027",k:"Ucapan",dur:8,bg:"malam",chars:[g("kucing","#17161a","pesta")],mus:"pesta",musV:.7,baru:1,th:4.35,sfx:[["tik",.2],["tik",.9],["tik",1.6],["luncur",1.9],["ledak",2.45,1],["terompet",2.7,.9],["luncur",3.1],["ledak",3.65,.9],["ledak",4.3,.8],["terompet",4.7,.8],["ledak",5.1,.9],["tepuk",5.4,.6],["ledak",6.2,.9]],caps:[S("3",.1,.8,.5,.2,30,{f:"komik"}),S("2",.8,1.5,.5,.2,30,{f:"komik"}),S("1",1.5,2.3,.5,.2,30,{f:"komik"}),S("Selamat Tahun Baru!",2.7,7.9,.5,.92,11,{c:"#ffe58a",s:"#2b1458"})],a(l,{A:P,hold:N,place:j,cam:R,fx:v}){let T=P.p,U=l>2.4;T.y=U?h(a(l*6))*.12:0,T.aL=U?[.3,2.2+.25*a(l*12)]:[.1,.3],T.aR=[1.55,-.15],T.eye=U&&a(l*1.6)>0?"senang":"buka",T.lx=U?0:.5*a(l*4),T.ly=U?.4:0;let te=r(l,2.7,3.5)||r(l,4.7,5.5);T.mouth=te?"o2":U?"lebar":"w",T.hx=U?-.08:0,N(P,"terompet",[.05,te?.98:.75,te?.98:.8],[te?-.15:.15,.15,0],te?.95+.04*a(l*60):.85),U&&j("angka",[0,2.72,-1],[0,.1*a(l*2),0],.72*i(l,2.4,2.9)*(1+.03*a(l*8))),[[2.45,-1.3,3,"#ff4f7f"],[3.65,1.35,2.8,"#4fc3ff"],[4.3,-.7,3.6,"#ffd23f"],[5.1,1.2,3.5,"#7dffa8"],[6.2,-1.35,2.7,"#c78cff"],[6.7,.9,3.1,"#ff8a3d"]].forEach(([J,ie,ue,Se])=>v.api(l,J,ie,ue,-2.6,Se,1.05)),U&&v.kertas(l,2.5,70,{jatuh:1}),R({d:e(6,7.6,t(l,2,2.7)),ty:e(1.2,1.62,t(l,2,2.7)),y:.1,yaw:.2*a(l/8*c*2),shake:r(l,2.45,2.8)?.06:0})}},{id:"tidur",nm:"Met bobo",k:"Harian",dur:6,bg:"kamar",chars:[g("kapibara","#a9744a")],mus:"nina",musV:.6,th:3,sfx:[["ngorok",.8,.7],["ngorok",2.9,.7],["ngorok",5,.6]],caps:[S("met boboo",.4,5.9,.5,.12,15,{an:"pudar",s:"#4753c9"})],a(l,{A:P,place:N,cam:j,fx:R,tint:v,put:T}){let U=P.p,te=a(l*c*2/2.1);U.rx=-1.25,U.y=.22,U.z=.6,U.hx=.5,U.eye="merem",U.mouth=te>0?"o2":"w",U.brow=0,N("bantal",[0,.18,-.72],[.3,0,0],[1.6,1.2,1.2]),N("selimut",[0,.02,.42],[0,0,0],[1.08,1.32+.08*te,1.05]);let J=.12+.12*u(0,te);T("air",.17,.86,.08,J,"#cfeaff",0,0,-.6),R.z(l,.45,1.25,-.4),v("rgba(38,30,110,.27)"),j({d:5,ty:.72,y:2.3,yaw:.3*a(l/6*c*2),tz:-.1})}},{id:"mie",nm:"Makan mie",k:"Harian",dur:5,bg:"dapur",chars:[g("panda","#fde3ea")],mus:"usil",musV:.4,th:1.7,sfx:[["slurp",1.1,1],["kunyah",2.2],["slurp",3.1,1],["ting",4.2]],caps:[S("nyam nyam",2.1,4.9,.5,.11,14)],a(l,{A:P,place:N,hold:j,cam:R,fx:v,put:T}){let U=P.p,te=l%2,J=t(te,.5,1)*(1-t(te,1.6,1.95));U.z=-.3,N("meja",[0,-.12,.5],[0,0,0],[1.05,1,.9]),N("mangkuk",[0,.76,.55],[0,.2,0],.98),N("sumpit",[.22,e(.98,1.2,J),e(.6,.52,J)],[-.5,.2,-.55],[.95,e(1,.95,J),.95]),U.aR=[1.25+.35*J,-.1],U.aL=[1.1,.1],U.hx=.12+.1*J,U.ly=-.7,U.mouth=J>.4?"o2":l>2?a(l*18)>0?"gembung":"w":"buka",U.eye=J>.8||l>4?"senang":"buka",U.blush=1.2;for(let ie=0;ie<6;ie++){let ue=(l*.6+ie/6)%1;T("uap",(s(ie)-.5)*.5+a(ue*5+ie)*.06,.95+ue*.8,.8,.15*a(ue*c),"#fff")}R({d:5.2,ty:1.15,y:.55,yaw:.22*a(l*1.25)})}},{id:"boba",nm:"Jajan boba",k:"Harian",dur:5,bg:"pink",chars:[g("bebek","#ffb0c4","bunga")],mus:"ceria",musV:.5,th:3.1,sfx:[["kocok",.3],["tusuk",1.1],["slurp",1.8,1],["ahh",3],["kerlip",3.2]],caps:[S("jajan duluuu",3,4.9,.5,.12,14)],a(l,{A:P,hold:N,cam:j,fx:R}){let v=P.p,T=t(l,1.4,1.8)*(1-t(l,2.8,3.05)),U=r(l,.2,1)?a(l*40)*.09:0;N(P,"boba",[0,.62+.12*T+U,.86],[-.06,.3*a(l*2),U*.6],1.05),v.aL=[1.25+U,-.1],v.aR=[1.25+U,-.1],v.hx=.13*T,v.eye=l>3?"bintang":T>.5?"merem":"buka",v.ly=-.5,v.mouth=l>3?"buka":"w",v.sq=1-.04*T*a(l*16),v.y=l>3?h(a(l*7))*.13:0,v.blush=1.2,j({d:e(6,5.1,t(l,1,2)),ty:1.12,yaw:.22*a(l*1.2)}),l>3&&R.kerlip(l,12,0,1.4,.5,2.4,2)}},{id:"pagi",nm:"Selamat pagi",k:"Harian",dur:5,bg:"dapur",chars:[g("kucing","#d9b48a","bulat")],mus:"santai",musV:.6,th:3.4,sfx:[["nguap",.3,1],["tuang",1.8,.6],["ahh",3],["meong",3.7]],caps:[S("pagiii",2.8,4.9,.5,.12,17)],a(l,{A:P,hold:N,cam:j,fx:R,put:v}){let T=P.p;if(l<1.7){let U=a(n(l/1.6)*c);T.aL=[.2,.3+2.3*U],T.aR=[.2,.3+2.3*U],T.eye="merem",T.mouth="o",T.hx=-.2*U,T.sq=1+.09*U}else{let U=t(l,2.4,2.8)*(1-t(l,3.1,3.3));N(P,"kopi",[0,.66+.17*U,.88],[-.35*U,-.3,0],1.1*i(l,1.7,2)),T.aL=[1.3,-.12],T.aR=[1.3,-.12],T.eye=l>3.2?"senang":"buka",T.lid=l<2.4?.6:0,T.mouth=l>3.2?"buka":"w",T.hz=l>3.2?.1*a(l*6):0;for(let te=0;te<5;te++){let J=(l*.7+te/5)%1;v("uap",a(J*6+te)*.05,.85+J*.6,1.05,.12*a(J*c),"#fff")}}j({d:e(6.4,5.3,t(l,1.5,3)),ty:1.2,yaw:e(-.25,.2,l/5)})}},{id:"lembur",nm:"Lembur tugas",k:"Harian",dur:5,bg:"kamar",chars:[g("dino","#5fbf9a","headphone")],mus:"tegang",musV:.55,th:2.6,sfx:[["ketik",.2,1],["ketik",1.2,1],["ketik",2.2,1],["alarm",3.2,.7],["gubrak",4.2,1]],caps:[S("DEADLINE!!",.3,4,.5,.12,15,{f:"komik",an:"getar"}),S("udah lah...",4.1,5,.5,.12,14,C)],a(l,{A:P,place:N,cam:j,fx:R,tint:v}){let T=P.p,U=t(l,4.05,4.25);T.z=-.35,N("meja",[0,-.1,.45],[0,0,0],1),N("laptop",[0,.62,.5],[0,c,0],.82),N("kopi",[.72,.72,.35],[0,.4,0],.75);let te=a(l*46);T.aL=[1.3+.17*te*(1-U),.05],T.aR=[1.3-.17*te*(1-U),.05],T.hx=.1+.55*U,T.y=-.02-.12*U,T.eye=U>.5?"silang":l>2.4?"kaget":"buka",T.ly=-.7,T.lx=.4*a(l*9),T.mouth=U>.5?"ombak":"gigi",T.hz=.04*a(l*30)*(1-U),r(l,1.5,4.1)&&R.asap(l%.7,0,.5*a(m(l/.7)*2),1.95,0,6,.8,"#ddd"),r(l,3.1,4.1)&&v(`rgba(255,20,40,${.16+.14*a(l*18)})`),j({d:5.4,ty:1.1,y:.5,yaw:.3*a(l*1.1),shake:r(l,4.15,4.5)?.08:r(l,3,4.1)?.03:0})}},{id:"gajian",nm:"Hujan duit",k:"Harian",dur:5,bg:"kuning",chars:[g("kapibara","#7d5236","hitam")],mus:"santai",musV:.75,th:2.6,sfx:[["koin",.3,1],["koin",.9],["koin",1.5],["koin",2.4],["koin",3.3],["ta-da",.6]],caps:[S("GAJIAN COY",.4,4.9,.5,.9,17,{f:"komik",an:"denyut"})],a(l,{A:P,cam:N,fx:j}){let R=P.p,v=a(l*6.3);R.rz=.1*v,R.hz=-.12*v,R.y=h(v)*.07,R.aL=[.4,2.1+.3*v],R.aR=[.4,2.1-.3*v],R.mouth="lebar",R.ry=.25*v,j.uang(l,0,70),N({d:5.9,ty:1.2,y:e(-.4,.5,l/5),yaw:.3*a(l*1.25)})}},{id:"hujan",nm:"Sepayung berdua",k:"Sayang",dur:6,bg:"langit",n:2,chars:[g("katak","#79c255"),g("bebek","#fffaf0","syal")],mus:"santai",musV:.55,th:3.2,sfx:[["hujan",0,.7],["petir",.5,.6],["ribbit",2.3],["kwek",3.2,.7],["detak",4.4,.7]],caps:[S("berdua aja",2.4,5.9,.5,.92,13)],a(l,{A:P,B:N,place:j,cam:R,fx:v,tint:T}){let U=t(l,.7,2),te=P.p,J=N.p;J.x=.52,J.ry=-.2,te.x=e(-2.6,-.5,U),l<2?(te.walk=l*15,te.ry=.9*(1-t(l,1.8,2.1)),te.keep=1,J.sq=1-.02*a(l*40),J.brow=-1,J.eye=l<1.6?"merem":"buka",J.mouth="sedih"):(te.eye="senang",J.eye=l>2.6?"cinta":"buka",te.mouth="senyum",J.hz=.12*t(l,2.4,3),te.hz=-.12*t(l,2.4,3)),te.aR=[1.35,.25],te.aL=[.3,.3],j("payung",[te.x+.45,2.72+.03*a(l*4),.12],[.05,l*.12,-.04],1.38),v.hujan(l,150),T(r(l,.5,.58)||r(l,.66,.72)?"rgba(255,255,255,.6)":"rgba(50,70,130,.18)"),R({d:7.4,ty:1.45,yaw:.2*a(l*1.05)}),l>2.6&&v.hati(l,2.6,10,0,1.4,.5,{w:.8,gap:.3})}},{id:"dadah",nm:"Dadaah",k:"Ucapan",dur:5,bg:"bukit",chars:[g("dino","#f59a86","syal")],mus:"santai",musV:.6,th:1.2,sfx:[["celoteh",.3,.8,"dadah"],["langkah",2.4],["langkah",2.7],["langkah",3],["langkah",3.3],["langkah",3.6],["langkah",3.9]],caps:[S("dadaaah",.3,4.9,.5,.12,17)],a(l,{A:P,cam:N,fx:j}){let R=P.p,v=t(l,2,2.4),T=t(l,2.2,5);R.aR=[.3,2.4+.45*a(l*13)],R.eye=l<2?"senang":"buka",R.mouth=r(l,.3,1.6)?"buka":"w",R.ry=v*c*.93,R.z=-T*3.1,R.x=.5*T,l>2.3&&(R.walk=l*12,R.keep=1,R.hy=r(l,3.2,4.2)?-.9*a((l-3.2)*c):0),N({d:6,ty:1.15,yaw:.15*a(l*1.2)})}},{id:"goyang",nm:"Goyang gemoy",dur:6.4,n:1,th:1.15,a(l,{A:P,cam:N,fx:j}){let R=P.p,v=l*1.87*c,T=a(v),U=m(l/1.6)%4;R.x=.12*T,R.rz=.15*T,R.hz=-.2*T,R.sq=1-.07*h(o(v)),R.y=h(T)*.05,(U==1||U==3)&&(R.ry=c*t(l%1.6,0,.3)*(1-t(l%1.6,1.3,1.6))),R.aL=U==2?[.3,2.1+.4*T]:[.9,.5+.3*T],R.aR=U==2?[.3,2.1-.4*T]:[.9,.5-.3*T],R.mouth=U==2?"lebar":"senyum",R.eye=U==2?"senang":"buka",R.lL=.4*u(0,T),R.lR=.4*u(0,-T),N({d:5.7,ty:1.05,yaw:0})}},{id:"mental",nm:"Mental-mental",dur:4.8,n:1,th:.95,a(l,{A:P,place:N,cam:j}){let R=P.p,v=.8,T=l%v/v,U=4*T*(1-T),te=m(l/v);N("bantalan",[0,-.02-.05*u(0,1-U*6),-0],[0,0,0],[1,1-.5*u(0,1-U*5),1]),R.y=.2+U*1.15,R.sq=U<.18?.68+U*1.8:1+.12*(1-h(T-.5)*2),R.rz=te%3==2?-T*c*2:.08*a(l*5),te%3==2&&(R.x=a(R.rz),R.y+=1-o(R.rz)),R.aL=[.2,1.2+U],R.aR=[.2,1.2+U],R.mouth=U>.5?"lebar":"w",R.eye=U>.5?"senang":"buka",R.lL=.4*U,R.lR=.4*U,j({d:7.2,ty:1.6,yaw:0})}},{id:"cubit",nm:"Cubit pipi",dur:5,n:1,th:1.9,a(l,{A:P,place:N,cam:j}){let R=P.p,v=t(l,.5,.9)*(1-t(l,3.7,3.85)),T=v*(.75+.25*a(l*9)),U=P.gm*.1+.66+.3*T;R.hw=1+.42*T+(l>3.75?.14*a((l-3.75)*26)*u(0,1-(l-3.75)*1.2):0);let te=l<.5?1-t(l,0,.5):t(l,3.8,4.3);N("jariL",[U-.06+te*1.6,1.18,.46],[0,-.2,0],1.35),N("jariR",[-U+.06-te*1.6,1.18,.46],[0,.2,0],1.35),R.mouth=v>.5?"datar":l>3.9?"sedih":"w",R.brow=v>.5?-.8:l>3.9?.6:0,R.eye=r(l,2.4,3.2)?"senang":"buka",R.aL=[.3+.4*v*h(a(l*12)),.5],R.aR=[.3+.4*v*h(o(l*12)),.5],R.hz=.06*a(l*7)*v,j({d:4.9,ty:1.22,yaw:0})}},{id:"gelinding",nm:"Gelinding",dur:5,n:1,th:2.55,a(l,{A:P,cam:N,fx:j}){let R=P.p,v=l/5,T=e(-3,3,v),U=-(T+3)*1.55;R.rz=U,R.x=T-a(U)*-.95,R.y=1.2-o(U)*.95+.04*h(a(l*9)),R.aL=[.4,1.5],R.aR=[.4,1.5],R.lL=.3,R.lR=.3,R.mouth="datar",R.blink=0,N({d:6.6,ty:1.05,yaw:0})}},{id:"lari",nm:"Lari nyamperin",dur:4.5,n:1,th:2.5,a(l,{A:P,cam:N,fx:j}){let R=P.p,v=l<2.9?t(l,-.8,3.4):1,T=l>2.9;if(R.z=e(-11,3.35,p(1,l/2.9)**1.25),R.x=(1-p(1,l/2.9))*.7*a(l*4),!T)R.walk=l*21,R.keep=1,R.aL=[.4,1.5+.5*a(l*21)],R.aR=[.4,1.5-.5*a(l*21)],R.mouth="lebar";else{let U=l-2.9;R.sq=1+.16*a(U*20)*u(0,1-U*1.6),R.hw=1+.22*u(0,1-U*4),R.mouth="cium",R.eye=U<.7?"merem":"senang",R.aL=[1.3,.7],R.aR=[1.3,.7]}N({d:7.1,ty:e(1,1.18,t(l,1.5,2.9)),yaw:0,shake:T?.07*u(0,1-(l-2.9)*3):0}),T&&j.hati(l,3,10,0,1.2,3.5,{w:1.4,gap:.09,h:.7})}},{id:"ngemil",nm:"Ngemil terus",dur:5,n:1,th:1.5,a(l,{A:P,hold:N,cam:j,put:R}){let v=P.p,T=l%1.25,U=t(T,.15,.45)*(1-t(T,.75,.95)),te=T>.45&&T<1.15;if(N(P,"donat",[.02,e(.62,.98,U),e(.95,.86,U)],[0,0,m(l/1.25)*.7],1.25*(1-.12*(m(l/1.25)%4))),v.aL=[1.25+.3*U,-.1],v.aR=[1.25+.3*U,-.1],v.hx=.08*U,v.mouth=U>.5?"lebar":te&&a(l*24)>0?"gembung":"w",v.eye=te?"senang":"buka",v.hw=1+(te?.05*h(a(l*24)):0),v.ly=-.6*(1-U),T>.5)for(let J=0;J<7;J++){let ie=T-.5;R("kertas",(s(J)-.5)*.5*(1+ie),.95-ie*ie*2.2+ie*(.5+s(J+3)*.5),1,.4,"#d99a55",ie*7+J,ie*5,J)}j({d:5.2,ty:1.1,yaw:0})}},{id:"dompet",nm:"Isi dompet",foto:1,dur:6,n:1,th:4.2,a(l,{A:P,hold:N,cam:j}){let R=P.p,v=t(l,1.5,2.1),T=t(l,2.4,3),U=N(P,"dompet",[0,e(.68,.86,T),e(.62,.95,T)],[-.1,0,.03*a(l*3)],e(1.15,1.75,T));U.tutup.rotation.x=v*2.7,R.aL=[1.25+.25*T,-.05],R.aR=[1.25+.25*T,-.05+.25*a(n((l-1.4)/.7)*c)],R.ly=l<2.4?-.9:0,R.hx=l<2.4?.2:-.05,R.hz=l>3?.12*a((l-3)*5):0,R.lx=l>4.4?.8*a(l*3):0,R.eye=l>3&&l<4.4?"senang":"buka",R.mouth=l>3?"senyum":"datar",j({d:e(6.2,5,T),ty:1.2,yaw:0})}},{id:"tunjukhp",nm:"Nih calon aku",foto:1,dur:6,n:1,th:3.8,a(l,{A:P,hold:N,cam:j}){let R=P.p,v=t(l,2,2.35),T=r(l,.6,1.8)?.12*a(l*30):0;N(P,"hpfoto",[e(0,.42,v),e(.72,1,v),.95],[e(-.3,0,v),c*(1-v),e(0,-.08,v)],e(1,1.75,v)),R.aL=[1.2+T*(1-v),e(0,.1,v)],R.aR=[e(1.2,1.5,v),e(-.05,.3,v)],R.ly=l<2?-1:0,R.hx=l<2?.2:0,R.lx=l>2.6?.7:0,R.x=-.35*v,R.eye=r(l,3.4,4.6)?"senang":"buka",R.mouth=l<2?"datar":l>3.3?"lebar":"w",R.hz=l>3.3?.1*a(l*9):0,R.brow=l<2?.5:0,j({d:e(6,5.7,v),ty:1.2,yaw:0})}},{id:"kaosfoto",nm:"Kaos muka dia",foto:1,dur:6.4,n:1,th:2.2,a(l,{A:P,hold:N,cam:j,put:R}){let v=P.p,T=l*2.2*c,U=a(T),te=m(l/1.6)%4;N(P,"kaosfoto",[0,.59,P.org?-.06:.02],[0,0,0],[1.02+.44*P.gm*(P.org?.45:1),1.02+.04*P.gm,1.02+.4*P.gm*(P.org?.45:1)]),v.rz=.13*U,v.x=.14*U,v.y=h(U)*.06,v.hz=-.16*U,v.aL=te%2?[.3,2.2+.3*U]:[.2,.95+.3*U],v.aR=te%2?[.3,2.2-.3*U]:[.2,.95-.3*U],v.lL=.5*u(0,U),v.lR=.5*u(0,-U),v.mouth="datar",v.ry=te==2?a(l%1.6/1.6*c*2)*.5:0,j({d:e(6.2,4.6,t(l,3.2,3.4)*(1-t(l,4.8,5))),ty:e(1.1,.85,t(l,3.2,3.4)*(1-t(l,4.8,5))),yaw:0})}},{id:"spanduk",nm:"Milik saya",foto:1,dur:5.5,n:1,th:3.6,a(l,{A:P,place:N,cam:j}){let R=P.p,v=i(l,.9,1.35);N("spanduk",[0,e(5,2.02,v),-.75],[0,0,.02*a((l-1.3)*9)*u(0,1-(l-1.3)*.5)*(l>1.3)],1.12),R.y=0,R.s=.78,R.x=.78,R.z=.4,l<.9?(R.ly=1,R.hx=-.15):l<1.7?(R.eye="kaget",R.mouth="o",R.aL=[.2,1.4],R.aR=[.2,1.4]):(R.aL=[.3,2.35+.1*a(l*16)],R.aR=[1.15,-.5],R.mouth="senyum",R.brow=.7,R.hz=.05*a(l*5)),j({d:6.5,ty:1.35,yaw:0,shake:r(l,1.15,1.5)?.1:0})}},{id:"lukis",nm:"Lukisan mahakarya",foto:1,dur:7,n:1,th:5.4,a(l,{A:P,place:N,hold:j,cam:R}){let v=P.p,T=t(l,3.6,4.1);if(N("kanvas",[e(.72,.62,T),0,e(.2,.35,T)],[0,e(-2.35,-.12,T),0],e(1,1.12,T)),v.x=e(-.62,-.72,T),v.ry=e(.75,.1,T),l<3.6){let U=a(l*11);v.aR=[1.55+.22*U,.35+.2*o(l*7)],j(P,"kuas",[.55+.1*o(l*7),1.12+.16*U,.62],[-1.1,0,-.5],1),v.lx=.6,v.brow=.5,v.mouth="gembung",v.hz=.07*a(l*2.5),v.aL=[.6,.6]}else j(P,"kuas",[-.5,.62,.4],[-.6,0,.4],1),v.aL=[.7,.4],v.aR=[.25,1.5],v.mouth="lebar",v.eye=l>4.8?"senang":"buka",v.y=h(a(l*7))*.07*(l>4.6);R({d:6.3,ty:1.12,yaw:0,x:0})}},{id:"buronan",nm:"Dicari! Pencuri hati",foto:1,dur:6.5,n:1,th:4.8,a(l,{A:P,place:N,hold:j,cam:R}){let v=P.p,T=t(l,3.6,4.3),U=r(l,.6,3)?u(0,a(l*9.4)):0;N("poster",[.6,1.42,-.35],[0,0,-.03+.02*U],1.32),v.x=-.62,v.z=.2,l<3.2?(v.ry=.9,v.aR=[1.5+.9*U,.35],j(P,"palu",[.5,.98+.42*U,.62-.1*U],[-.3-1.1*(1-U)+.4,0,-.3],1),v.lx=.4,v.brow=.8,v.mouth="gigi"):(v.ry=e(.9,0,t(l,3.2,3.5)),v.aR=[1.15,-.45],v.aL=[1.15,-.45],v.mouth="datar",v.lid=.6,v.brow=.8,v.lx=.5*a(l*1.5)),R({d:e(6.5,5.2,T),x:e(0,.12,T),ty:1.25,yaw:0,shake:U>.95?.04:0})}},{id:"tv",nm:"Nonton kamu doang",foto:1,dur:6.5,n:1,th:4.6,a(l,{A:P,place:N,cam:j,fx:R}){let v=P.p,T=l>1.4,U=N("tv",[.48,0,-.1],[0,-.22,0],1.22);U.semut.visible=!T||r(l,1.75,1.85),U.semut.material.map.offset.set(s(m(l*20)),s(m(l*20)+7)),v.x=-.82,v.z=.35,v.ry=e(1.05,.5,t(l,2.6,3)),v.lL=1.35,v.lR=1.35,v.y=-.22,v.lx=.8,T?l<2.6?(v.eye="kaget",v.mouth="o"):(v.eye="cinta",v.mouth="lebar",v.aL=[1.3,-.2],v.aR=[1.3,-.1],v.hz=.1*a(l*5)):(v.lid=.6,v.mouth="datar",v.aR=[.9+.5*u(0,a(l*18)),.5]),j({d:e(6.4,5.8,t(l,2,4)),ty:1,yaw:0,x:-.02}),l>2.8&&R.hati(l,2.8,8,-.7,1.6,.3,{w:.8,gap:.4})}},{id:"guling",nm:"Bobo sama guling",foto:1,dur:6,n:1,th:3,a(l,{A:P,place:N,cam:j,fx:R}){let v=P.p,T=a(l*3);v.rz=1.5,v.x=.55,v.y=.46,v.z=0,v.ry=0,v.aL=[1.25,-.3],v.aR=[1.35,-.2],v.lL=.7,v.lR=.5,v.eye=l<1?"buka":"merem",v.lid=l<1?.8:0,v.mouth=T>.3&&l>1?"o2":"senyum",v.sq=1+.025*T,v.hx=.12,N("guling",[.72,.42,.6],[0,0,1.52+.03*T],.86),N("bantal",[-1.05,.16,-.1],[0,0,0],[1.35,1.2,1.1]),R.z(l,-.9,1.25,.2),j({d:6,ty:.85,yaw:0,y:.5})}},{id:"jalan",nm:"Foto jalan kaki",foto:1,dur:5.5,n:0,th:3,a(l,{place:P,cam:N,fx:j}){let R=t(l,0,2.2),v=l*13,T=l<2.2,U=r(l,2.3,3.1)?h(a((l-2.3)*c/.4))*.35:0,te=e(-3,0,R),J=P("fotokaki",[te,(T?h(a(v))*.06:0)+U,0],[0,T?.35:l>3.2?.1*a(l*4):0,(T?.07*a(v):0)+(l>3.2?.09*a(l*8):0)],1.12);J.kk.forEach((ie,ue)=>ie.rotation.x=T?(ue?1:-1)*a(v)*.8:0),J.tt.forEach((ie,ue)=>{let Se=ue?1:-1;ie.rotation.z=Se*(l>3.2?2.2+.35*a(l*16):.35),ie.rotation.x=T?-Se*a(v)*.7:0}),N({d:6.2,ty:1.05,yaw:0}),l>3.2&&j.hati(l,3.2,8,0,1.5,.3,{w:2.2,gap:.22})}},{id:"balonfoto",nm:"Jangan pergi",foto:1,dur:6.5,n:1,th:2.6,a(l,{A:P,place:N,cam:j}){let R=P.p,v=t(l,1.6,6.4);if(N("balonfoto",[e(.45,.75,v)+.06*a(l*2),e(1.05,3.6,v),.25],[0,.12*a(l*1.7),.06*a(l*1.9)],1.1),R.x=-.5,R.ly=e(.2,1,t(l,1.6,2.4)),R.lx=.7,R.hx=-.22*t(l,1.6,2.4),R.hz=-.12,l<1.5)R.aR=[.6,1.5],R.mouth="senyum";else if(l<4.4){let T=h(a((l-1.5)*5.4));R.y=T*.42,R.aL=[.3,2.5],R.aR=[.3,2.4],R.mouth="mewek",R.brow=-1}else{let T=t(l,4.4,4.8);R.lL=1.35*T,R.lR=1.35*T,R.y=-.22*T,R.hx=.3*T,R.hz=0,R.ly=-1,R.mouth="sedih",R.brow=-1,R.sq=.95}j({d:7,ty:1.45,yaw:0})}},{id:"figura",nm:"Mandangin foto kamu",foto:1,dur:6.5,n:1,th:3.4,a(l,{A:P,place:N,cam:j}){let R=P.p,v=t(l,1,4);N("bingkai",[.55,1.62,-.6],[0,0,.025*a(l*1.4)],1.45),R.x=-.62,R.z=.35,R.ry=e(.55,.75,v),R.hx=-.12,R.hz=.13*a(l*1.1),R.lx=.6,R.ly=.5,R.aL=[1.4,-.35],R.aR=[1.5,-.3],R.mouth=l>2.4?"sedih":"datar",R.brow=-.9,R.lid=.4,R.sq=1-.05*t(l,3,3.5),j({d:e(6.6,5.8,v),ty:1.25,yaw:0})}},{id:"dansa",nm:"Dansa berdua",muka:2,dur:7,n:2,th:2.1,a(l,{A:P,B:N,cam:j,fx:R}){let v=l*1.35,T=a(l*5.6);[[P,0],[N,c]].forEach(([U,te])=>{let J=U.p,ie=v+te;J.x=o(ie)*.6,J.z=a(ie)*.6,J.ry=-ie-c/2+0,J.ry=Math.atan2(-o(ie),-a(ie)),J.aL=[1.45,.1],J.aR=[1.45,.45],J.y=h(T)*.06,J.rz=.05*T,J.hz=.08*T,J.mouth="senyum",J.eye=l>3.5?"merem":"buka"}),j({d:e(6.6,5.6,t(l,2,5)),ty:1.15,yaw:0}),R.hati(l,2,12,0,1.8,0,{w:2.6,gap:.4})}},{id:"nikah",nm:"Saaah!",muka:2,dur:7,n:2,th:4.6,a(l,{A:P,B:N,place:j,cam:R,fx:v}){let T=t(l,0,2.2),U=l>3.4;j("gerbang",[0,0,-.8],[0,0,0],1.15),[[P,-1],[N,1]].forEach(([te,J])=>{let ie=te.p;ie.x=J*e(1.9,.56,T),l<2.2?(ie.walk=l*9,ie.ry=-J*.9):ie.ry=-J*e(.9,U?.12:.75,t(l,2.2,U?3.5:2.5)),ie.mouth=U?"lebar":"datar",ie.eye=U&&l>4.4?"senang":"buka",ie.lx=U?0:-J*.8,ie.aL=J<0?[.2,U?2.3+.2*a(l*14):.2]:[.9,.1],ie.aR=J>0?[.2,U?2.3+.2*a(l*14):.2]:[.9,.1],U&&(ie.y=h(a(l*7+J))*.08)}),R({d:e(7,6.2,t(l,2.4,3.6)),ty:1.3,yaw:0}),U&&v.kertas(l,3.4,90,{y:1.2})}},{id:"muter",nm:"Muter terus",muka:1,dur:5,n:1,th:.6,a(l,{A:P,cam:N}){let j=P.p,R=l<1?l*l*4:4+(l-1)*(l<3.2,9);j.ry=l<4.2?R*c*.5:Math.round((4+3.2*9)*.5/2)*2*c,j.aL=[0,1.65],j.aR=[0,1.65],j.mouth=l>4.2?"ombak":"datar",j.eye=l>4.2?"silang":"buka",j.rz=l>4.2?.2*a(l*7):0,j.blink=0,N({d:e(6.4,4.3,t(l,1,3.6)),ty:e(1.1,1.25,t(l,1,3.6)),yaw:0,shake:.05*t(l,2,3.5)})}},{id:"zoommuka",nm:"Zoom muka pelan",muka:1,dur:5,n:1,th:3.6,a(l,{A:P,cam:N}){let j=P.p,R=t(l,.4,4.4);j.blink=0,j.mouth="datar",j.eye=l>4.5?"kaget":"buka",j.hz=.02*a(l*20)*R,N({d:e(6.6,1.95,R*R),ty:e(1.1,1.3,R),y:0,yaw:0,tz:.2})}},{id:"media",nm:"Foto/video sendiri",k:"Punyaku",media:1,dur:5,bg:"putih",chars:[g("kucing","#17161a")],mus:"usil",musV:.5,th:0,sfx:[["ting",.3]],caps:[S("tulis di sini",.3,4.9,.5,.88,14)],a(){}}],A=g("polos","","polos"),G=(l,P="tabby",N="polos",j)=>g(l,j||xt.SPEC[l].cols[0]||"",N,P),L=(l,P="polos",N={})=>({...G("polos",l,P),...N}),B=(l,P)=>({...l,e:P}),z=(l,P,N,j,R,v=9)=>S(l,P,N,j,R,v,{f:"polos",c:"#111111",s:"",an:"diam"}),Q=(l,P,N,j=.9,R=13,v="diam")=>S(l,P,N,.5,j,R,{f:"meme",c:"#ffffff",s:"#000000",an:v}),I={goyang:[[L("babi")],"tuba",1,"babi.3 babilucu3.3 babi24.9",[]],mental:[[L("babi","polos",{g:1.3})],"gemoy",1,"kuika0 kuika.8 kuika1.6 kuika2.4 kuika3.2 kuika4 babilucu2",[]],cubit:[[L("babi","polos",{e:"melas"})],"gemoy",.85,"babilucu.9 babi31.9 tonjok3.8 babi4.2",[]],gelinding:[[L("babi","polos",{g:1.4})],"tuba",.9,"babilucu.6 babi22 babilucu3.6",[]],lari:[[L("anjing")],"cancan",.9,"langkah.2 langkah.6 langkah1 langkah1.4 langkah1.8 langkah2.2 langkah2.6 boom2.85 kecup3.1 guk3.6",[]],ngemil:[[L("hamster")],"tuba",.85,"seruput2.4 seruput21.65 seruput22.9 seruput24.15",[]],jepret:[[L("hitam")],"sax",.85,"jeng1.05 pop?meong4@2.6 klik4.4 jepret5 motor5.45 wus6.6 meong7.7",[]],bunga:[[L("babi","pita")],"drakor",.85,"wus1.4 cling1.8",[z(`buat kamu
yg paling
cantik`,2,5,.81,.17,6.4)]],cium:[[L("babi")],"baper",.8,"wus1 kecup1.72 kecup1.95 babilucu2.5",[]],peluk:[[G("beruang","f1"),G("kelinci","f2")],"canon",.85,"wus.8 tonjok1.4 kecup2",[z(`kangen
bgt woi`,1.7,5,.5,.09,8)]],kangen:[[B(L("hamster"),"melas")],"gymno",.9,"napas1.8 kecup3.5",[]],ciluk:[[L("pocong")],"entertainer",.7,"ketok.4 derit1 boom2.35 jeng2.4",[]],ngakak:[[L("monyet")],"",.6,"tawa3.1 tawa4.9 gubrak.95 tawatupai3",[]],kaget:[[L("ayam")],"",.6,"tiktok0 boom1.05 ayam1.3",[]],zonk:[[L("bebek","pesta")],"entertainer",.6,"drumroll.7 tonjok2.35 gubrak2.6 trombon2.75",[Q("ZONK",2.6,5,.14,18)]],nangis:[[B(L("babi"),"melas")],"biola",0,"nangis.2 babi42.6 nangis22.9 biolasedih1.4",[]],ngambek:[[B(L("abu"),"julid")],"",.5,"napas.4 ketok.8 jangkrik2.2 meong43.7",[z("dah lah",2.3,3.6,.5,.12,9),z("bujuk kek",4,6,.5,.12,9)]],maaf:[[B(L("anjing"),"melas")],"swanlake",.85,"guk22.6 napas3.6",[]],php:[[L("emot","headphone")],"moonlight",.9,"ngetik.2 klik1.4 tiktok2 napas4.4",[z(`2 jam
bls "oh"`,1.7,6,.82,.14,8)]],koplo:[[L("ayam","hitam")],"koplo",1,"",[]],jedag:[[L("katak","hitam")],"dj",1,"wus2.8",[]],nyanyi:[[G("jas","f1","hitam")],"jiwang",1,"penonton5.2",[]],siap:[[L("kapibara","helmproyek")],"",.5,"langkah.2 langkah.5 tok.95",[Q("SIAP NDAN",1,3.5)]],ultah:[[G("kaos","f1","pesta","#e43c3c")],"ultah",1,"tepuk4.5 penonton4.8 wus3.8",[]],taunbaru:[[L("hitam","pesta")],"auld",.9,"kembangapi2.4 kembangapi4.6 penonton2.7 meong6.6",[Q("3",.1,.8,.2,26),Q("2",.8,1.5,.2,26),Q("1",1.5,2.3,.2,26)]],tidur:[[L("kapibara")],"gymno",.7,"ngorok.6 ngorok2.7 ngorok4.6",[]],mie:[[L("babi")],"keroncong",.8,"seruput1 seruput23 babilucu4.2",[]],gajian:[[L("sapi","hitam")],"koplo",1,"penonton.3",[Q("GAJIAN",.3,5)]],dadah:[[L("alien")],"cancan",.8,"pesawat1.8 siul.3",[z(`dah ya
w cabut`,.3,2.2,.8,.16,8)]],pagi:[[B(L("koala","bulat"),"ngantuk")],"bossa",.9,"tuang1.5 seruput2.5 napas.4",[]],lembur:[[B(L("panda","headphone"),"panik")],"raja",1,"ngetik.1 ngetik1.5 ngetik2.7 alarm3 tonjok4.15",[]],dompet:[[L("hitam")],"sax",.9,"derit1.5 malaikat2.3",[Q("INI PACAR GW",2.6,6,.93,11)]],tunjukhp:[[L("monyet")],"drakor",.85,"ngetik.4 wus2 malaikat2.4 tawa3.6",[z(`mah, ini
calonku`,2.5,6,.2,.14,8)]],kaosfoto:[[G("kaos","babi","hitam")],"koplo",1,"",[]],spanduk:[[L("harimau","hitam")],"nikahan",0,"wus.8 boom1.2 klakson2 klakson2.7 penonton2.4",[]],lukis:[[L("kapibara","peci")],"habanera",.9,"jeng4 tepuk4.5",[]],buronan:[[L("rakun")],"raja",.8,"ketok.6 ketok1.8 jengjeng3.7",[]],tv:[[L("hamster")],"drakor",.85,"klik.3 klik.6 klik1.4 boom1.75 detak2.7",[]],guling:[[L("anjing")],"angsa",.85,"guk2.3 ngorok2 ngorok4",[z(`met bobo
sayang`,.6,6,.76,.14,8)]],jalan:[[],"entertainer",.85,"langkah.2 langkah.7 langkah1.2 langkah1.7 meong2.3 cling3.2",[z(`paket
buat kamu`,3,5.5,.5,.09,8)]],balonfoto:[[B(L("babi"),"melas")],"swanlake",.95,"wus1.5 babilucu1.8 babi22.7 babi33.6 nangis24.7",[]],figura:[[B(L("pocong"),"melas")],"moonlight",.95,"jangkrik.5 napas3.4",[z(`lg apa ya
dia skrg`,2.2,6.5,.24,.12,7.5)]],dansa:[[G("jas","f1"),G("gaun","f2")],"danube",1,"",[]],nikah:[[G("jas","f1","peci"),G("gaun","f2")],"nikahan",.95,"lonceng.1 penonton3.4 tepuk4",[Q("SAH!",3.4,7,.13,18)]],muter:[[L("kentang")],"dj",1,"gubrak4.2",[]],zoommuka:[[L("hitam")],"moonlight",.8,"boom4.45",[]]},_=Object.keys(xn.S).sort((l,P)=>P.length-l.length),q={Gemoy:["goyang","mental","cubit","gelinding","lari","ngemil"],"Pakai foto":["jepret","dompet","tunjukhp","tv","spanduk","kaosfoto","jalan","buronan","lukis","guling","balonfoto","figura","kangen","jedag"],"Pakai wajah":["bunga","peluk","nikah","dansa","nyanyi","ultah","zoommuka","muter"],Reaksi:["kaget","ngakak","nangis","ngambek","cium","ciluk","zonk","maaf","siap"],Harian:["koplo","php","tidur","mie","pagi","lembur","gajian","dadah","taunbaru"]},Z=[];for(let l in q)for(let P of q[l]){let N=w.find(R=>R.id==P),j=I[P];N.k=l,N.chars=j[0].length?j[0]:[L("hitam")],N.mus=j[1]=="biola"?"":j[1],N.musV=j[2],N.sfx=j[3].split(" ").filter(Boolean).map(R=>{R=R.split("?").pop();let v=_.find(T=>R.startsWith(T)&&/^@?\d*\.?\d+$/.test(R.slice(T.length)));return[v,+R.slice(v.length).replace("@",""),.85]}),N.caps=j[4],N.bg=["taunbaru"].includes(P)?"malam":["nyanyi"].includes(P)?"panggung":"putih",N.muka==null&&l=="Pakai wajah"&&(N.muka=N.n||1),Z.push(N)}let me=w.find(l=>l.id=="media");return me.mus="",me.sfx=[],me.caps=[Q("tulis di sini",0,5)],Z.push(me),Z})();var $l=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},ne=(n,e,t)=>($l(n,e,"read from private field"),t?t.call(n):e.get(n)),vt=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},hn=(n,e,t,i)=>($l(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),n1=(n,e,t,i)=>({set _(s){hn(n,e,s,t)},get _(){return ne(n,e,i)}}),Mt=(n,e,t)=>($l(n,e,"access private method"),t),wt=new Uint8Array(8),li=new DataView(wt.buffer),cn=n=>[(n%256+256)%256],Lt=n=>(li.setUint16(0,n,!1),[wt[0],wt[1]]),i1=n=>(li.setInt16(0,n,!1),[wt[0],wt[1]]),ou=n=>(li.setUint32(0,n,!1),[wt[1],wt[2],wt[3]]),je=n=>(li.setUint32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),s1=n=>(li.setInt32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),cs=n=>(li.setUint32(0,Math.floor(n/2**32),!1),li.setUint32(4,n,!1),[wt[0],wt[1],wt[2],wt[3],wt[4],wt[5],wt[6],wt[7]]),Yl=n=>(li.setInt16(0,2**8*n,!1),[wt[0],wt[1]]),ai=n=>(li.setInt32(0,2**16*n,!1),[wt[0],wt[1],wt[2],wt[3]]),Ol=n=>(li.setInt32(0,2**30*n,!1),[wt[0],wt[1],wt[2],wt[3]]),Jn=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},Za=n=>n&&n[n.length-1],jl=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},oi=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},lu=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},cu=lu(0),hu=n=>[ai(n[0]),ai(n[1]),Ol(n[2]),ai(n[3]),ai(n[4]),Ol(n[5]),ai(n[6]),ai(n[7]),Ol(n[8])],Er=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Er):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Er(t)])),Ys=n=>n>=0&&n<2**32,sn=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Ft=(n,e,t,i,s)=>sn(n,[cn(e),ou(t),i??[]],s),r1=n=>{let e=512;return n.fragmented?sn("ftyp",[Jn("iso5"),je(e),Jn("iso5"),Jn("iso6"),Jn("mp41")]):sn("ftyp",[Jn("isom"),je(e),Jn("isom"),n.holdsAvc?Jn("avc1"):[],Jn("mp41")])},Fl=n=>({type:"mdat",largeSize:n}),a1=n=>({type:"free",size:n}),Wa=(n,e,t=!1)=>sn("moov",null,[o1(e,n),...n.map(i=>l1(i,e)),t?D1(n):null]),o1=(n,e)=>{let t=oi(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=jl(a.samples);return o.presentationTimestamp+o.duration})),Vl),i=Math.max(...e.map(a=>a.id))+1,s=!Ys(n)||!Ys(t),r=s?cs:je;return Ft("mvhd",+s,0,[r(n),r(n),je(Vl),r(t),ai(1),Yl(1),Array(10).fill(0),hu(cu),Array(24).fill(0),je(i)])},l1=(n,e)=>sn("trak",null,[c1(n,e),h1(n,e)]),c1=(n,e)=>{let t=jl(n.samples),i=oi(t?t.presentationTimestamp+t.duration:0,Vl),s=!Ys(e)||!Ys(i),r=s?cs:je,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?lu(n.info.rotation):n.info.rotation:a=cu,Ft("tkhd",+s,3,[r(e),r(e),je(n.id),je(0),r(i),Array(8).fill(0),Lt(0),Lt(0),Yl(n.info.type==="audio"?1:0),Lt(0),hu(a),ai(n.info.type==="video"?n.info.width:0),ai(n.info.type==="video"?n.info.height:0)])},h1=(n,e)=>sn("mdia",null,[u1(n,e),f1(n.info.type==="video"?"vide":"soun"),d1(n)]),u1=(n,e)=>{let t=jl(n.samples),i=oi(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!Ys(e)||!Ys(i),r=s?cs:je;return Ft("mdhd",+s,0,[r(e),r(e),je(n.timescale),r(i),Lt(21956),Lt(0)])},f1=n=>Ft("hdlr",0,0,[Jn("mhlr"),Jn(n),je(0),je(0),je(0),Jn("mp4-muxer-hdlr",!0)]),d1=n=>sn("minf",null,[n.info.type==="video"?p1():m1(),g1(),x1(n)]),p1=()=>Ft("vmhd",0,1,[Lt(0),Lt(0),Lt(0),Lt(0)]),m1=()=>Ft("smhd",0,0,[Lt(0),Lt(0)]),g1=()=>sn("dinf",null,[y1()]),y1=()=>Ft("dref",0,0,[je(1)],[_1()]),_1=()=>Ft("url ",0,1),x1=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return sn("stbl",null,[v1(n),R1(n),P1(n),k1(n),L1(n),I1(n),e?U1(n):null])},v1=n=>Ft("stsd",0,0,[je(1)],[n.info.type==="video"?b1(X1[n.info.codec],n):E1($1[n.info.codec],n)]),b1=(n,e)=>sn(n,[Array(6).fill(0),Lt(1),Lt(0),Lt(0),Array(12).fill(0),Lt(e.info.width),Lt(e.info.height),je(4718592),je(4718592),je(0),Lt(1),Array(32).fill(0),Lt(24),i1(65535)],[q1[e.info.codec](e)]),M1=n=>n.info.decoderConfig&&sn("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),S1=n=>n.info.decoderConfig&&sn("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),w1=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Ft("vpcC",1,0,[cn(i),cn(s),cn(o),cn(2),cn(2),cn(2),Lt(0)])},T1=()=>{let t=(1<<7)+1;return sn("av1C",[t,0,0,0])},E1=(n,e)=>sn(n,[Array(6).fill(0),Lt(1),Lt(0),Lt(0),je(0),Lt(e.info.numberOfChannels),Lt(16),Lt(0),Lt(0),ai(e.info.sampleRate)],[Y1[e.info.codec](e)]),A1=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return Ft("esds",0,0,[je(58753152),cn(32+e.byteLength),Lt(1),cn(0),je(75530368),cn(18+e.byteLength),cn(64),cn(21),ou(0),je(130071),je(130071),je(92307584),cn(e.byteLength),...e,je(109084800),cn(1),cn(2)])},C1=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),t=s.getInt16(14,!0)}return sn("dOps",[cn(0),cn(n.info.numberOfChannels),Lt(e),je(n.info.sampleRate),Yl(t),cn(0)])},R1=n=>Ft("stts",0,0,[je(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[je(e.sampleCount),je(e.sampleDelta)])]),P1=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Ft("stss",0,0,[je(e.length),e.map(([t])=>je(t+1))])},k1=n=>Ft("stsc",0,0,[je(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[je(e.firstChunk),je(e.samplesPerChunk),je(1)])]),L1=n=>Ft("stsz",0,0,[je(0),je(n.samples.length),n.samples.map(e=>je(e.size))]),I1=n=>n.finalizedChunks.length>0&&Za(n.finalizedChunks).offset>=2**32?Ft("co64",0,0,[je(n.finalizedChunks.length),n.finalizedChunks.map(e=>cs(e.offset))]):Ft("stco",0,0,[je(n.finalizedChunks.length),n.finalizedChunks.map(e=>je(e.offset))]),U1=n=>Ft("ctts",0,0,[je(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[je(e.sampleCount),je(e.sampleCompositionTimeOffset)])]),D1=n=>sn("mvex",null,n.map(N1)),N1=n=>Ft("trex",0,0,[je(n.id),je(1),je(0),je(0),je(0)]),au=(n,e)=>sn("moof",null,[O1(n),...e.map(F1)]),O1=n=>Ft("mfhd",0,0,[je(n)]),uu=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},F1=n=>sn("traf",null,[B1(n),z1(n),V1(n)]),B1=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:uu(t)};return Ft("tfhd",0,e,[je(n.id),je(i.duration),je(i.size),je(i.flags)])},z1=n=>Ft("tfdt",1,0,[cs(oi(n.currentChunk.startTimestamp,n.timescale))]),V1=n=>{let e=n.currentChunk.samples.map(C=>C.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(C=>C.size),i=n.currentChunk.samples.map(uu),s=n.currentChunk.samples.map(C=>oi(C.presentationTimestamp-C.decodeTimestamp,n.timescale)),r=new Set(e),a=new Set(t),o=new Set(i),c=new Set(s),h=o.size===2&&i[0]!==i[1],u=r.size>1,p=a.size>1,m=!h&&o.size>1,g=c.size>1||[...c].some(C=>C!==0),S=0;return S|=1,S|=4*+h,S|=256*+u,S|=512*+p,S|=1024*+m,S|=2048*+g,Ft("trun",1,S,[je(n.currentChunk.samples.length),je(n.currentChunk.offset-n.currentChunk.moofOffset||0),h?je(i[0]):[],n.currentChunk.samples.map((C,x)=>[u?je(e[x]):[],p?je(t[x]):[],m?je(i[x]):[],g?s1(s[x]):[]])])},G1=n=>sn("mfra",null,[...n.map(H1),W1()]),H1=(n,e)=>Ft("tfra",1,0,[je(n.id),je(63),je(n.finalizedChunks.length),n.finalizedChunks.map(i=>[cs(oi(i.startTimestamp,n.timescale)),cs(i.moofOffset),je(e+1),je(1),je(1)])]),W1=()=>Ft("mfro",0,0,[je(0)]),X1={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},q1={avc:M1,hevc:S1,vp9:w1,av1:T1},$1={aac:"mp4a",opus:"Opus"},Y1={aac:A1,opus:C1};var io=class{},Zl=class extends io{constructor(){super(...arguments),this.buffer=null}},fu=class extends io{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer.")}},j1=class extends io{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},ss,Xs,Jl=class{constructor(){this.pos=0,vt(this,ss,new Uint8Array(8)),vt(this,Xs,new DataView(ne(this,ss).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){ne(this,Xs).setUint32(0,n,!1),this.write(ne(this,ss).subarray(0,4))}writeU64(n){ne(this,Xs).setUint32(0,Math.floor(n/2**32),!1),ne(this,Xs).setUint32(4,n,!1),this.write(ne(this,ss).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)ne(this,Xs).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(ne(this,ss));n.length%8!==0&&this.write(ne(this,ss).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};ss=new WeakMap;Xs=new WeakMap;var Xa,ls,Pr,Tr,qa,Bl,Z1=class extends Jl{constructor(n){super(),vt(this,qa),vt(this,Xa,void 0),vt(this,ls,new ArrayBuffer(2**16)),vt(this,Pr,new Uint8Array(ne(this,ls))),vt(this,Tr,0),hn(this,Xa,n)}write(n){Mt(this,qa,Bl).call(this,this.pos+n.byteLength),ne(this,Pr).set(n,this.pos),this.pos+=n.byteLength,hn(this,Tr,Math.max(ne(this,Tr),this.pos))}finalize(){Mt(this,qa,Bl).call(this,this.pos),ne(this,Xa).buffer=ne(this,ls).slice(0,Math.max(ne(this,Tr),this.pos))}};Xa=new WeakMap;ls=new WeakMap;Pr=new WeakMap;Tr=new WeakMap;qa=new WeakSet;Bl=function(n){let e=ne(this,ls).byteLength;for(;e<n;)e*=2;if(e===ne(this,ls).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(ne(this,Pr),0),hn(this,ls,t),hn(this,Pr,i)};var $a,rs,du=class extends Jl{constructor(n){super(),vt(this,$a,void 0),vt(this,rs,[]),hn(this,$a,n)}write(n){ne(this,rs).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(ne(this,rs).length===0)return;let n=[],e=[...ne(this,rs)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],s=e[t];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of ne(this,rs))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);ne(this,$a).options.onData?.(t.data,t.start)}ne(this,rs).length=0}finalize(){}};$a=new WeakMap;rs=new WeakMap;var J1=2**24,K1=2,Ja,Kn,kn,Ka,zl,Kl,pu,Ql,mu,Ar,Qa,gu=class extends Jl{constructor(n){if(super(),vt(this,Ka),vt(this,Kl),vt(this,Ql),vt(this,Ar),vt(this,Ja,void 0),vt(this,Kn,void 0),vt(this,kn,[]),hn(this,Ja,n),hn(this,Kn,n.options?.chunkSize??J1),!Number.isInteger(ne(this,Kn))||ne(this,Kn)<2**10)throw new Error("Invalid StreamTarget options: chunkSize must be an integer not smaller than 1024.")}write(n){Mt(this,Ka,zl).call(this,n,this.pos),Mt(this,Ar,Qa).call(this),this.pos+=n.byteLength}finalize(){Mt(this,Ar,Qa).call(this,!0)}};Ja=new WeakMap;Kn=new WeakMap;kn=new WeakMap;Ka=new WeakSet;zl=function(n,e){let t=ne(this,kn).findIndex(o=>o.start<=e&&e<o.start+ne(this,Kn));t===-1&&(t=Mt(this,Ql,mu).call(this,e));let i=ne(this,kn)[t],s=e-i.start,r=n.subarray(0,Math.min(ne(this,Kn)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(Mt(this,Kl,pu).call(this,i,a),i.written[0].start===0&&i.written[0].end===ne(this,Kn)&&(i.shouldFlush=!0),ne(this,kn).length>K1){for(let o=0;o<ne(this,kn).length-1;o++)ne(this,kn)[o].shouldFlush=!0;Mt(this,Ar,Qa).call(this)}r.byteLength<n.byteLength&&Mt(this,Ka,zl).call(this,n.subarray(r.byteLength),e+r.byteLength)};Kl=new WeakSet;pu=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Ql=new WeakSet;mu=function(n){let t={start:Math.floor(n/ne(this,Kn))*ne(this,Kn),data:new Uint8Array(ne(this,Kn)),written:[],shouldFlush:!1};return ne(this,kn).push(t),ne(this,kn).sort((i,s)=>i.start-s.start),ne(this,kn).indexOf(t)};Ar=new WeakSet;Qa=function(n=!1){for(let e=0;e<ne(this,kn).length;e++){let t=ne(this,kn)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)ne(this,Ja).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);ne(this,kn).splice(e--,1)}}};var Q1=class extends gu{constructor(n){super(new fu({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunkSize:n.options?.chunkSize}))}},Vl=1e3,ey=["avc","hevc","vp9","av1"],ty=["aac","opus"],ny=2082844800,iy=["strict","offset","cross-track-offset"],rt,ht,eo,Pn,pn,ln,qs,$s,ec,as,os,Cr,Gl,yu,Hl,_u,tc,xu,Wl,vu,nc,bu,Ya,Xl,ri,Ti,ic,Mu,Rr,to,no,sc,js,kr,ja,ql,Su=class{constructor(n){if(vt(this,Gl),vt(this,Hl),vt(this,tc),vt(this,Wl),vt(this,nc),vt(this,Ya),vt(this,ri),vt(this,ic),vt(this,Rr),vt(this,no),vt(this,js),vt(this,ja),vt(this,rt,void 0),vt(this,ht,void 0),vt(this,eo,void 0),vt(this,Pn,void 0),vt(this,pn,null),vt(this,ln,null),vt(this,qs,Math.floor(Date.now()/1e3)+ny),vt(this,$s,[]),vt(this,ec,1),vt(this,as,[]),vt(this,os,[]),vt(this,Cr,!1),Mt(this,Gl,yu).call(this,n),n.video=Er(n.video),n.audio=Er(n.audio),n.fastStart=Er(n.fastStart),this.target=n.target,hn(this,rt,{firstTimestampBehavior:"strict",...n}),n.target instanceof Zl)hn(this,ht,new Z1(n.target));else if(n.target instanceof fu)hn(this,ht,n.target.options?.chunked?new gu(n.target):new du(n.target));else if(n.target instanceof j1)hn(this,ht,new Q1(n.target));else throw new Error(`Invalid target: ${n.target}`);Mt(this,Wl,vu).call(this),Mt(this,Hl,_u).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(Mt(this,ja,ql).call(this),!ne(this,rt).video)throw new Error("No video track declared.");if(typeof ne(this,rt).fastStart=="object"&&ne(this,pn).samples.length===ne(this,rt).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${ne(this,rt).fastStart.expectedVideoChunks}).`);let a=Mt(this,Ya,Xl).call(this,ne(this,pn),n,e,t,i,s,r);if(ne(this,rt).fastStart==="fragmented"&&ne(this,ln)){for(;ne(this,os).length>0&&ne(this,os)[0].decodeTimestamp<=a.decodeTimestamp;){let o=ne(this,os).shift();Mt(this,ri,Ti).call(this,ne(this,ln),o)}a.decodeTimestamp<=ne(this,ln).lastDecodeTimestamp?Mt(this,ri,Ti).call(this,ne(this,pn),a):ne(this,as).push(a)}else Mt(this,ri,Ti).call(this,ne(this,pn),a)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(Mt(this,ja,ql).call(this),!ne(this,rt).audio)throw new Error("No audio track declared.");if(typeof ne(this,rt).fastStart=="object"&&ne(this,ln).samples.length===ne(this,rt).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${ne(this,rt).fastStart.expectedAudioChunks}).`);let r=Mt(this,Ya,Xl).call(this,ne(this,ln),n,e,t,i,s);if(ne(this,rt).fastStart==="fragmented"&&ne(this,pn)){for(;ne(this,as).length>0&&ne(this,as)[0].decodeTimestamp<=r.decodeTimestamp;){let a=ne(this,as).shift();Mt(this,ri,Ti).call(this,ne(this,pn),a)}r.decodeTimestamp<=ne(this,pn).lastDecodeTimestamp?Mt(this,ri,Ti).call(this,ne(this,ln),r):ne(this,os).push(r)}else Mt(this,ri,Ti).call(this,ne(this,ln),r)}finalize(){if(ne(this,Cr))throw new Error("Cannot finalize a muxer more than once.");if(ne(this,rt).fastStart==="fragmented"){for(let e of ne(this,as))Mt(this,ri,Ti).call(this,ne(this,pn),e);for(let e of ne(this,os))Mt(this,ri,Ti).call(this,ne(this,ln),e);Mt(this,no,sc).call(this,!1)}else ne(this,pn)&&Mt(this,Rr,to).call(this,ne(this,pn)),ne(this,ln)&&Mt(this,Rr,to).call(this,ne(this,ln));let n=[ne(this,pn),ne(this,ln)].filter(Boolean);if(ne(this,rt).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=Wa(n,ne(this,qs)),r=ne(this,ht).measureBox(s);e=ne(this,ht).measureBox(ne(this,Pn));let a=ne(this,ht).pos+r+e;for(let o of ne(this,$s)){o.offset=a;for(let{data:c}of o.samples)a+=c.byteLength,e+=c.byteLength}if(a<2**32)break;e>=2**32&&(ne(this,Pn).largeSize=!0)}let t=Wa(n,ne(this,qs));ne(this,ht).writeBox(t),ne(this,Pn).size=e,ne(this,ht).writeBox(ne(this,Pn));for(let i of ne(this,$s))for(let s of i.samples)ne(this,ht).write(s.data),s.data=null}else if(ne(this,rt).fastStart==="fragmented"){let e=ne(this,ht).pos,t=G1(n);ne(this,ht).writeBox(t);let i=ne(this,ht).pos-e;ne(this,ht).seek(ne(this,ht).pos-4),ne(this,ht).writeU32(i)}else{let e=ne(this,ht).offsets.get(ne(this,Pn)),t=ne(this,ht).pos-e;ne(this,Pn).size=t,ne(this,Pn).largeSize=t>=2**32,ne(this,ht).patchBox(ne(this,Pn));let i=Wa(n,ne(this,qs));if(typeof ne(this,rt).fastStart=="object"){ne(this,ht).seek(ne(this,eo)),ne(this,ht).writeBox(i);let s=e-ne(this,ht).pos;ne(this,ht).writeBox(a1(s))}else ne(this,ht).writeBox(i)}Mt(this,js,kr).call(this),ne(this,ht).finalize(),hn(this,Cr,!0)}};rt=new WeakMap;ht=new WeakMap;eo=new WeakMap;Pn=new WeakMap;pn=new WeakMap;ln=new WeakMap;qs=new WeakMap;$s=new WeakMap;ec=new WeakMap;as=new WeakMap;os=new WeakMap;Cr=new WeakMap;Gl=new WeakSet;yu=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof io))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!ey.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!ty.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!iy.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.")};Hl=new WeakSet;_u=function(){if(ne(this,ht).writeBox(r1({holdsAvc:ne(this,rt).video?.codec==="avc",fragmented:ne(this,rt).fastStart==="fragmented"})),hn(this,eo,ne(this,ht).pos),ne(this,rt).fastStart==="in-memory")hn(this,Pn,Fl(!1));else if(ne(this,rt).fastStart!=="fragmented"){if(typeof ne(this,rt).fastStart=="object"){let n=Mt(this,tc,xu).call(this);ne(this,ht).seek(ne(this,ht).pos+n)}hn(this,Pn,Fl(!0)),ne(this,ht).writeBox(ne(this,Pn))}Mt(this,js,kr).call(this)};tc=new WeakSet;xu=function(){if(typeof ne(this,rt).fastStart!="object")return;let n=0,e=[ne(this,rt).fastStart.expectedVideoChunks,ne(this,rt).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};Wl=new WeakSet;vu=function(){if(ne(this,rt).video&&hn(this,pn,{id:1,info:{type:"video",codec:ne(this,rt).video.codec,width:ne(this,rt).video.width,height:ne(this,rt).video.height,rotation:ne(this,rt).video.rotation??0,decoderConfig:null},timescale:ne(this,rt).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),ne(this,rt).audio&&(hn(this,ln,{id:ne(this,rt).video?2:1,info:{type:"audio",codec:ne(this,rt).audio.codec,numberOfChannels:ne(this,rt).audio.numberOfChannels,sampleRate:ne(this,rt).audio.sampleRate,decoderConfig:null},timescale:ne(this,rt).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),ne(this,rt).audio.codec==="aac")){let n=Mt(this,nc,bu).call(this,2,ne(this,rt).audio.sampleRate,ne(this,rt).audio.numberOfChannels);ne(this,ln).info.decoderConfig={codec:ne(this,rt).audio.codec,description:n,numberOfChannels:ne(this,rt).audio.numberOfChannels,sampleRate:ne(this,rt).audio.sampleRate}}};nc=new WeakSet;bu=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=e.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let c=new Uint8Array(a.length/8);for(let h=0;h<a.length;h+=8)c[h/8]=parseInt(a.slice(h,h+8),2);return c};Ya=new WeakSet;Xl=function(n,e,t,i,s,r,a){let o=i/1e6,c=(i-(a??0))/1e6,h=s/1e6,u=Mt(this,ic,Mu).call(this,o,c,n);return o=u.presentationTimestamp,c=u.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:c,duration:h,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:oi(h,n.timescale)}};ri=new WeakSet;Ti=function(n,e){ne(this,rt).fastStart!=="fragmented"&&n.samples.push(e);let t=oi(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=oi(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,ne(this,rt).fastStart!=="fragmented"){let a=Za(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=Za(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,ne(this,rt).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:oi(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(ne(this,rt).fastStart==="fragmented"){let r=ne(this,pn)??ne(this,ln);n===r&&e.type==="key"&&s>=1&&(i=!0,Mt(this,no,sc).call(this))}else i=s>=.5}i&&(n.currentChunk&&Mt(this,Rr,to).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};ic=new WeakSet;Mu=function(n,e,t){let i=ne(this,rt).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(ne(this,rt).firstTimestampBehavior==="offset"||ne(this,rt).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let a;ne(this,rt).firstTimestampBehavior==="offset"?a=t.firstDecodeTimestamp:a=Math.min(ne(this,pn)?.firstDecodeTimestamp??1/0,ne(this,ln)?.firstDecodeTimestamp??1/0),e-=a,n-=a}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Rr=new WeakSet;to=function(n){if(ne(this,rt).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),ne(this,$s).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Za(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),ne(this,rt).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=ne(this,ht).pos;for(let e of n.currentChunk.samples)ne(this,ht).write(e.data),e.data=null;Mt(this,js,kr).call(this)}};no=new WeakSet;sc=function(n=!0){if(ne(this,rt).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[ne(this,pn),ne(this,ln)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=n1(this,ec)._++;if(t===1){let o=Wa(e,ne(this,qs),!0);ne(this,ht).writeBox(o)}let i=ne(this,ht).pos,s=au(t,e);ne(this,ht).writeBox(s);{let o=Fl(!1),c=0;for(let u of e)for(let p of u.currentChunk.samples)c+=p.size;let h=ne(this,ht).measureBox(o)+c;h>=2**32&&(o.largeSize=!0,h=ne(this,ht).measureBox(o)+c),o.size=h,ne(this,ht).writeBox(o)}for(let o of e){o.currentChunk.offset=ne(this,ht).pos,o.currentChunk.moofOffset=i;for(let c of o.currentChunk.samples)ne(this,ht).write(c.data),c.data=null}let r=ne(this,ht).pos;ne(this,ht).seek(ne(this,ht).offsets.get(s));let a=au(t,e);ne(this,ht).writeBox(a),ne(this,ht).seek(r);for(let o of e)o.finalizedChunks.push(o.currentChunk),ne(this,$s).push(o.currentChunk),o.currentChunk=null;n&&Mt(this,js,kr).call(this)};js=new WeakSet;kr=function(){ne(this,ht)instanceof du&&ne(this,ht).flush()};ja=new WeakSet;ql=function(){if(ne(this,Cr))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Vi=(()=>{let e=xt.S,t=()=>new Promise(L=>setTimeout(L)),i=()=>{let L=document.createElement("canvas");return L.width=L.height=e,L};async function s(L,B){if(!L||L.tagName!="VIDEO")return;L.pause();let z=Math.min(B%(L.duration||1),(L.duration||1)-.03);Math.abs(L.currentTime-z)<.004||await new Promise(Q=>{let I=()=>{L.removeEventListener("seeked",I),Q()};L.addEventListener("seeked",I),L.currentTime=z,setTimeout(I,1200)})}let r=(L,B)=>{let z=L.getContext("2d");z.fillStyle="#fff",z.fillRect(0,0,L.width,L.height),z.drawImage(B,0,0,L.width,L.height)};async function a(L,B){try{return typeof self[L]<"u"&&(await self[L].isConfigSupported(B)).supported}catch{return!1}}async function o(L,B,z,Q,I){let _={codec:"avc1.42e01f",width:e,height:e,bitrate:35e5,framerate:24,avc:{format:"avc"}},q={codec:"mp4a.40.2",sampleRate:48e3,numberOfChannels:2,bitrate:112e3},Z={...q,codec:"opus"},me=await a("VideoEncoder",_),l=await a("AudioEncoder",q),P=typeof MediaRecorder<"u"&&["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4;codecs=avc1.42E01E,mp4a.40.2"].find(R=>MediaRecorder.isTypeSupported(R));if(me&&l)return h(L,B,z,Q,I,_,q,"aac");if(P)return u(L,B,z,Q,I,P,"mp4");if(me&&await a("AudioEncoder",Z))return h(L,B,z,Q,I,_,Z,"opus");if(typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported("video/mp4"))return u(L,B,z,Q,I,"video/mp4","mp4");let j=typeof MediaRecorder<"u"&&["video/webm;codecs=vp9,opus","video/webm"].find(R=>MediaRecorder.isTypeSupported(R));if(j)return u(L,B,z,Q,I,j,"webm");throw Error("Browser ini belum bisa membuat video. Coba Chrome atau Safari versi terbaru.")}async function c(L,B,z){let Q=document.createElement("canvas");Q.width=Q.height=180;let I=i(),_=Q.getContext("2d",{willReadFrequently:!0}),q=async me=>(await s(xt.media,me),await xt.shot(L,B,me,I),_.fillStyle="#fff",_.fillRect(0,0,180,180),_.drawImage(I,0,0,180,180),_.getImageData(0,0,180,180).data),Z=0;for(let me=0;me<8;me++){let l=(me+.5)/8*L.dur,P=await q(l),N=await q(Math.min(L.dur-.001,l+1/z)),j=0;for(let R=0;R<P.length;R+=4)j+=Math.abs(P[R]-N[R])+Math.abs(P[R+1]-N[R+1])+Math.abs(P[R+2]-N[R+2]);Z+=j/(P.length/4*3)}return Z/8}async function h(L,B,z,Q,I,_,q,Z){let me=xt.QS[L.mutu],l=B.media&&xt.media?.tagName=="VIDEO"?Math.max(me.fps,14):me.fps,P=await c(L,B,l),N=P*l,j=Math.round(Math.min(35e5,Math.max(45e4,3e5+6500*N+Math.max(0,N-150)*6e3))),R=new Zl,v=new Su({target:R,fastStart:"in-memory",video:{codec:"avc",width:e,height:e},audio:{codec:Z,numberOfChannels:2,sampleRate:48e3}}),T,U={..._,framerate:l,bitrate:j,bitrateMode:"variable",latencyMode:"quality"};for(let Re of["avc1.64001f","avc1.4d001f",_.codec])if(await a("VideoEncoder",{...U,codec:Re})){U.codec=Re;break}let te=new VideoEncoder({output:(Re,$e)=>v.addVideoChunk(Re,$e),error:Re=>T=Re});te.configure(U);let J=i(),ie=i(),ue=Math.ceil(L.dur*l-.001);for(let Re=0;Re<ue;Re++){if(I.stop)throw Error("batal");if(T)throw T;await s(xt.media,Re/l),await xt.shot(L,B,Re/l,ie),r(J,ie);let $e=Math.round(Re*1e6/l),K=Math.round(Math.min(L.dur,(Re+1)/l)*1e6),Pe=new VideoFrame(J,{timestamp:$e,duration:K-$e});for(te.encode(Pe,{keyFrame:Re==0}),Pe.close(),Q((Re+1)/ue*.92),Re%2==0&&await t();te.encodeQueueSize>6;)await new Promise(de=>setTimeout(de,8))}await te.flush();let Se=new AudioEncoder({output:(Re,$e)=>v.addAudioChunk(Re,$e),error:Re=>T=Re});Se.configure(q);let Ae=z.getChannelData(0),ke=z.getChannelData(1),qe=4800;for(let Re=0;Re<Ae.length;Re+=qe){let $e=Math.min(qe,Ae.length-Re),K=new Float32Array($e*2);K.set(Ae.subarray(Re,Re+$e),0),K.set(ke.subarray(Re,Re+$e),$e);let Pe=new AudioData({format:"f32-planar",sampleRate:48e3,numberOfFrames:$e,numberOfChannels:2,timestamp:Math.round(Re/48e3*1e6),data:K});Se.encode(Pe),Pe.close()}if(await Se.flush(),T)throw T;return v.finalize(),te.close(),Se.close(),Q(1),{blob:new Blob([R.buffer],{type:"video/mp4"}),ext:"mp4",kind:Z}}async function u(L,B,z,Q,I,_,q){let Z=i(),me=i(),l=me.getContext("2d"),P=new(self.AudioContext||webkitAudioContext)({sampleRate:48e3});await P.resume();let N=P.createMediaStreamDestination(),j=P.createBufferSource();j.buffer=z,j.connect(N),await xt.shot(L,B,0,me),r(Z,me);let R=Z.captureStream(24);N.stream.getAudioTracks().forEach(ue=>R.addTrack(ue));let v=new MediaRecorder(R,{mimeType:_,videoBitsPerSecond:{burik:11e5,sedang:16e5,hd:3e6}[L.mutu]||16e5,audioBitsPerSecond:112e3}),T=[];v.ondataavailable=ue=>ue.data.size&&T.push(ue.data);let U=new Promise(ue=>v.onstop=ue),te=xt.media,J=te&&te.tagName=="VIDEO";J&&(await s(te,0),te.muted=!0,await te.play().catch(()=>{})),v.start();let ie=P.currentTime+.03;if(j.start(ie),await new Promise(ue=>{let Se=async()=>{let Ae=P.currentTime-ie;if(I.stop||Ae>=L.dur)return ue();await xt.shot(L,B,Math.max(0,Ae),me),r(Z,me),Q(Math.max(0,Ae/L.dur)),requestAnimationFrame(Se)};Se()}),v.stop(),await U,J&&te.pause(),P.close(),I.stop)throw Error("batal");return{blob:new Blob(T,{type:_.split(";")[0]}),ext:q,kind:"rekam"}}let p=(L,B,z)=>{L[B]=z&255,L[B+1]=z>>8&255,L[B+2]=z>>16&255},m=(L,B)=>{let z=B.length+(B.length&1),Q=new Uint8Array(8+z);for(let I=0;I<4;I++)Q[I]=L.charCodeAt(I);return new DataView(Q.buffer).setUint32(4,B.length,!0),Q.set(B,8),Q},g=L=>{let B=L.reduce((I,_)=>I+_.length,0),z=new Uint8Array(B),Q=0;for(let I of L)z.set(I,Q),Q+=I.length;return z};async function S(L,B,z,Q,I=49e4){let q=document.createElement("canvas"),Z=i(),me=Z.getContext("2d");q.width=q.height=512;let l=q.getContext("2d"),P=L.dur>7?8:L.dur>5?10:12,N=.62;P=Math.min(P,xt.QS[L.mutu].fps);for(let R=0;R<5;R++){let v=Math.round(L.dur*P),T=[],U=0,te=!1,J=!1,ie=null,ue=[],Se=Math.round(1e3/P);for(let Re=0;Re<v;Re++){if(Q.stop)throw Error("batal");await s(xt.media,Re/P),await xt.shot(L,B,Re/P,Z),l.clearRect(0,0,512,512),l.drawImage(Z,0,0,512,512);let $e=l.getImageData(0,0,512,512).data,K=new Uint32Array($e.buffer),Pe=512,de=512,we=-1,ge=-1;if(ie){for(let Ue=0,Ye=0;Ue<512;Ue++)for(let at=0;at<512;at++,Ye++)if(K[Ye]!==ie[Ye]){let be=Ye*4;Math.abs($e[be]-j[be])+Math.abs($e[be+1]-j[be+1])+Math.abs($e[be+2]-j[be+2])+Math.abs($e[be+3]-j[be+3])>6&&(at<Pe&&(Pe=at),at>we&&(we=at),Ue<de&&(de=Ue),Ue>ge&&(ge=Ue))}}else Pe=de=0,we=ge=511;ie=K;var j=$e;if(we<0&&Re==v-1&&T.length==1&&(Pe=de=0,we=ge=1),we<0){let Ue=T[T.length-1],Ye=(Ue[20]|Ue[21]<<8|Ue[22]<<16)+Se;p(Ue,20,Ye);continue}Pe&=-2,de&=-2;let Be=we-Pe+1,Fe=ge-de+1,W=q;(Be<512||Fe<512)&&(W=document.createElement("canvas"),W.width=Be,W.height=Fe,W.getContext("2d").drawImage(q,Pe,de,Be,Fe,0,0,Be,Fe));let O=await new Promise(Ue=>W.toBlob(Ue,"image/webp",N));if(!O||O.type!="image/webp")throw Error("Browser ini belum bisa membuat WebP. Pakai MP4 saja, hasilnya sama di WhatsApp.");let re=new Uint8Array(await O.arrayBuffer()),Te=new DataView(re.buffer),Ee=[],ve=12;for(;ve+8<=re.length;){let Ue=String.fromCharCode(...re.subarray(ve,ve+4)),Ye=Te.getUint32(ve+4,!0);(Ue=="ALPH"||Ue=="VP8 "||Ue=="VP8L")&&(Ee.push(re.slice(ve,ve+8+Ye+(Ye&1))),Ue!="VP8 "&&(te=!0)),ve+=8+Ye+(Ye&1)}let Xe=new Uint8Array(16);p(Xe,0,Pe/2),p(Xe,3,de/2),p(Xe,6,Be-1),p(Xe,9,Fe-1),p(Xe,12,Se),Xe[15]=2;let Ne=m("ANMF",g([Xe,...Ee]));if(T.push(Ne),U+=Ne.length,z((Re+1)/v),Re%3==0&&await t(),U>I&&Re<v*.9&&R<4){U=U/(Re+1)*v,J=!0;break}}if((J||U>I)&&R<4){let Re=I/U;Re<.6&&P>6&&(P=Math.max(6,Math.round(P*.75))),N=Math.max(.12,N*Math.min(.85,Re));continue}let Ae=new Uint8Array(10);Ae[0]=2|(te?16:0),p(Ae,4,511),p(Ae,7,511);let ke=g([m("VP8X",Ae),m("ANIM",new Uint8Array([0,0,0,0,0,0])),...T]),qe=new Uint8Array(12);return qe.set([82,73,70,70]),new DataView(qe.buffer).setUint32(4,ke.length+4,!0),qe.set([87,69,66,80],8),{blob:new Blob([qe,ke],{type:"image/webp"}),ext:"webp",fps:P,q:N}}}async function C(L,B,z){let Q=i();await s(xt.media,z),await xt.shot(L,B,z,Q);let I=document.createElement("canvas");return I.width=I.height=512,I.getContext("2d").drawImage(Q,0,0,512,512),{blob:await new Promise(_=>I.toBlob(_,"image/png")),ext:"png"}}let x=(()=>{let L=new Uint32Array(256);for(let B=0;B<256;B++){let z=B<<24;for(let Q=0;Q<8;Q++)z=z&2147483648?z<<1^79764919:z<<1;L[B]=z>>>0}return B=>{let z=0;for(let Q of B)z=(z<<8^L[z>>>24^Q])>>>0;return z}})();function y(L,B,z,Q,I){let _=[];for(let l of L){let P=l.length;for(;P>=255;)_.push(255),P-=255;_.push(P)}let q=new Uint8Array(27+_.length),Z=new DataView(q.buffer);q.set([79,103,103,83,0,B]),Z.setBigUint64(6,BigInt(z),!0),Z.setUint32(14,Q,!0),Z.setUint32(18,I,!0),q[26]=_.length,q.set(_,27);let me=g([q,...L]);return new DataView(me.buffer).setUint32(22,x(me),!0),me}async function w(L,B=9.9){let z={codec:"opus",sampleRate:48e3,numberOfChannels:1,bitrate:48e3};if(!await a("AudioEncoder",z))throw Error('Pembuat suara belum tersedia. Perbarui "Android System WebView" di Play Store, lalu coba lagi.');let Q=Math.min(L.length,Math.floor(B*48e3)),I=L.getChannelData(0),_=L.numberOfChannels>1?L.getChannelData(1):I,q=null,Z,me=[],l=new AudioEncoder({output:(ue,Se)=>{let Ae=new Uint8Array(ue.byteLength);ue.copyTo(Ae),me.push(Ae);let ke=Se?.decoderConfig?.description;ke&&!q&&(q=new Uint8Array(ke.buffer?ke.buffer.slice(ke.byteOffset,ke.byteOffset+ke.byteLength):ke).slice())},error:ue=>Z=ue});l.configure(z);let P=ue=>new TextEncoder().encode(ue),N=312,j=Math.ceil((Q+4800)/960)*960;for(let ue=0;ue<j;ue+=4800){let Se=Math.min(4800,j-ue),Ae=new Float32Array(Se);for(let qe=0;qe<Se&&ue+qe<Q;qe++)Ae[qe]=(I[ue+qe]+_[ue+qe])/2;let ke=new AudioData({format:"f32-planar",sampleRate:48e3,numberOfFrames:Se,numberOfChannels:1,timestamp:Math.round(ue/48e3*1e6),data:Ae});l.encode(ke),ke.close()}if(await l.flush(),l.close(),Z)throw Z;if(!q||q.length<19||String.fromCharCode(...q.slice(0,8))!="OpusHead"){q=new Uint8Array(19),q.set(P("OpusHead")),q[8]=1,q[9]=1;let ue=new DataView(q.buffer);ue.setUint16(10,N,!0),ue.setUint32(12,48e3,!0)}N=q[10]|q[11]<<8;let R=P("studio-stiker"),v=new Uint8Array(16+R.length);v.set(P("OpusTags")),new DataView(v.buffer).setUint32(8,R.length,!0),v.set(R,12);let T=N+Q,U=Math.ceil(T/960),te=me.slice(0,U),J=Math.random()*4e9>>>0,ie=[y([q],2,0,J,0),y([v],0,0,J,1)];for(let ue=0,Se=2;ue<te.length;ue+=50){let Ae=te.slice(ue,ue+50),ke=ue+50>=te.length;ie.push(y(Ae,ke?4:0,ke?T:(ue+Ae.length)*960,J,Se++))}return{blob:new Blob(ie,{type:"audio/ogg"}),ext:"opus",detik:Q/48e3}}async function A(L,B,z){let Q=i();await s(xt.media,z),await xt.shot(L,B,z,Q);let I=document.createElement("canvas");I.width=I.height=96;let _=I.getContext("2d");return _.imageSmoothingQuality="high",_.drawImage(Q,0,0,96,96),new Promise(q=>I.toBlob(q,"image/png"))}return{mp4:o,webp:S,png:C,opus:w,bisaOpus:()=>a("AudioEncoder",{codec:"opus",sampleRate:48e3,numberOfChannels:1,bitrate:48e3}),ikon:A,seek:s}})();{let lt=function(E){if(requestAnimationFrame(lt),!Xe||te||document.hidden){ve=E;return}if(E-ve<30)return;let k=Math.min(.1,(E-ve)/1e3);ve=E,v&&(P?U=(l.currentTime-R)%w.dur:U=(U+k)%w.dur,U<0&&(U=0)),j&&!tt&&T&&at();let F=xt.media,V=ke(w);if(V.media&&F&&F.tagName=="VIDEO"){let _e=U%(F.duration||1);v?(F.paused&&F.play().catch(()=>{}),Math.abs(F.currentTime-_e)>.25&&(F.currentTime=_e)):(F.paused||F.pause(),Math.abs(F.currentTime-_e)>.05&&!F.seeking&&(F.currentTime=_e))}let Y=V.media&&F?.tagName=="VIDEO"?E:Math.floor(U*o[w.mutu].fps+.001)+JSON.stringify([w,xt.ver,Ye]);!Ne&&Y!==Ue&&(Ue=Y,Ne=!0,xt.shot(w,V,U,ot).catch(console.error).finally(()=>Ne=!1));let ae=n("ph");ae&&(ae.style.left=U/w.dur*100+"%"),Ge()},Ke=function(){n("snd").innerHTML=y(T?"v1":"v0"),n("snd").setAttribute("aria-label",T?"Matikan suara":"Nyalakan suara"),n("pl").innerHTML=y(v?"ps":"pl")},St=function(){let E=w.dur,k="";for(let V=0;V<E;V++)k+=`<i style="left:${V/E*100}%"><b>${V?V+"d":""}</b></i>`;w.caps.forEach((V,Y)=>k+=`<div class="cp${L?.k=="caps"&&L.i==Y?" s":""}" data-k="caps" data-i="${Y}" style="left:${V.a/E*100}%;width:${(Math.min(V.b,E)-V.a)/E*100}%">${S(V.x)}</div>`);let F={};w.sfx.map((V,Y)=>[V.t,Y]).sort((V,Y)=>V[0]-Y[0]).forEach(([,V],Y)=>F[V]=Y%2),w.sfx.forEach((V,Y)=>V.t<E&&(k+=`<div class="fxm${F[Y]?" l1":""}${L?.k=="sfx"&&L.i==Y?" s":""}" data-k="sfx" data-i="${Y}" style="left:${V.t/E*100}%">${S(xn.S[V.s][0])}</div>`)),w.clips.forEach((V,Y)=>k+=`<div class="fxm kl l1${L?.k=="clips"&&L.i==Y?" s":""}" data-k="clips" data-i="${Y}" style="left:${V.t/E*100}%">${S(V.n)}</div>`),n("tl").innerHTML=k+'<div id="ph"></div>'},Ge=function(){let E=n("sel"),k=L?.k=="caps"&&w.caps[L.i];if(!k||U<k.a||U>=k.b){E.style.display="none";return}let F=xt.capBox(Ze,k);Object.assign(E.style,{display:"block",left:(k.px-F.w/2/e-.02)*100+"%",top:(k.py-F.h/2/e-.01)*100+"%",width:(F.w/e+.04)*100+"%",height:(F.h/e+.02)*100+"%",transform:`rotate(${k.r||0}deg)`})},it=function(){n("pn").innerHTML=Jt[A](),A=="template"&&Bt(),A=="tokoh"&&ui(),A=="teks"&&$(1),he()},ci=function(E){let k=w,F=Pe(Fn(qe(E)));J&&!ke(F).media&&(F.chars=F.chars.map((V,Y)=>Y==0?g(k.chars[0]):V)),q=xn.MU[F.mus]?.[1]||q,w=F,L=null,U=0,re(),N=null,v||(v=!0,Ke()),Be()},zn=function(E){let k=z[E];Ye++,xt.fotoQ[E]=k?.q||"",k?.im&&In(Bn.getContext("2d"),512,k);let F=k?.im?Bn:null;E=="foto"?xt.setPhoto(F):xt.setFace(E,F),we(),ui()},ui=function(){document.querySelectorAll("[data-ed]").forEach(E=>{let k=E.dataset.ed,F=z[k];if(!F?.im)return;let V=E.getContext("2d"),Y=E.width;if(In(V,Y,F),k=="foto")return;V.fillStyle="rgba(251,230,237,.8)",V.beginPath(),V.rect(0,0,Y,Y),V.moveTo(Y*.99,Y/2),V.ellipse(Y/2,Y/2,Y*.49,Y*.49,0,0,7,!0),V.fill(),V.strokeStyle="#fff",V.lineWidth=5;let ae=()=>{V.beginPath();for(let _e of[.3,.7])V.moveTo(Y*(_e+.085),Y*.4),V.ellipse(Y*_e,Y*.4,Y*.085,Y*.055,0,0,7);V.moveTo(Y*.35,Y*.75),V.lineTo(Y*.65,Y*.75),V.stroke()};ae(),V.strokeStyle="#c81e56",V.lineWidth=2.5,ae()})},en=function(E){let k=Je.kirim(E||Rt);if(k!="ok"){let F=n("gm");F?F.textContent=k:de(k)}},bn=function(){let E=JSON.parse(Je.daftar());le.innerHTML=`<h2>Paket stikerku</h2>${E.length?E.map(k=>`<h2 style="font-size:17px;margin:14px 0 4px">${S(k.nama)} (${k.stiker.length})</h2>${k.stiker.length<3?'<p class="n" style="margin:0 0 6px">WhatsApp butuh minimal 3 stiker, jadi sementara dilengkapi stiker bonus.</p>':""}<div class="pk">${k.stiker.map(F=>`<div><img src="paket/${k.id}/${F.berkas}" alt="${S(F.nama)}"><button class="ic" data-s="buang" data-p="${k.id}" data-f="${F.berkas}" aria-label="Hapus ${S(F.nama)}">${y("x")}</button></div>`).join("")}</div><button class="b h" style="width:100%" data-s="kirimwa" data-p="${k.id}">Tambah atau perbarui di WhatsApp</button>`).join(""):'<p class="n">Belum ada stiker. Buat satu, lalu pilih Tambah ke WhatsApp.</p>'}<p class="n" id="gm"></p><button class="b" data-s="back">Kembali</button>`,le.open||le.showModal()},d=function(){mn=[...si],Ei||M()},n=E=>document.getElementById(E),e=xt.S,{SPEC:t,ACC:i,BG:s,FONTS:r,FACES:a,QS:o,EKS:c,POLA:h,WARNA:u,norm:p}=xt,{clamp:m}=xt.U,g=E=>JSON.parse(JSON.stringify(E)),S=E=>String(E).replace(/[&<>"']/g,k=>"&#"+k.charCodeAt(0)+";"),C="studio-stiker-v2",x={v1:'<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',v0:'<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>',pl:'<path d="M8 5v14l11-7z" fill="currentColor"/>',ps:'<path d="M8 5v14M16 5v14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',pv:'<path d="M8 5v14l11-7z"/>',mic:'<path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3zM6 12a6 6 0 0 0 12 0M12 18v3"/>',up:'<path d="M12 16V5M7 10l5-5 5 5M5 19h14"/>',plus:'<path d="M12 5v14M5 12h14"/>'},y=E=>`<svg class="i" viewBox="0 0 24 24">${x[E]}</svg>`,w,A="template",G="Semua",L=null,B={},z={},Q="sedang",I=!1,_=!0,q="Romantis",Z=[],me=[],l=null,P=null,N=null,j=!0,R=0,v=!0,T=!1,U=0,te=!1,J=!1,ie="Semua",ue=!1,Se=null,Ae="",ke=E=>si.find(k=>k.id==E.tpl),qe=E=>{let k=si.find(F=>F.id==E);return{mutu:Q,tpl:E,dur:k.dur,chars:g(k.chars).map(p),bg:k.bg,mus:k.mus,musV:k.musV,sfx:k.sfx.map(([F,V,Y,ae])=>({s:F,t:V,v:Y??.8,...ae?{x:ae}:{}})),caps:g(k.caps),clips:[],zoom:1,yaw:0,mx:0,my:0,papan:k.papan||"",fit:"penuh",gerak:0}},Re="https://github.com/Yersolid07/studio-stiker/releases/latest/download/studio-stiker.apk",$e=4.95,K=(E,k)=>{let F=ke(E);if(k=Math.round(m(k,2,self.StikerApp?9.9:10)*20)/20,F.media)return E.dur=k,E.caps.forEach(ae=>{ae.b=Math.min(ae.b,k),ae.a=Math.min(ae.a,Math.max(0,k-.2))}),E;let V=k/E.dur,Y=ae=>Math.round(ae*V*100)/100;for(let ae of E.sfx)ae.t=Y(ae.t);for(let ae of E.caps)ae.a=Y(ae.a),ae.b=Y(ae.b);for(let ae of E.clips)ae.t=Y(ae.t);return E.dur=k,E.w=F.dur/k,E},Pe=E=>_&&E.dur>$e?K(E,$e):E,de=E=>{let k=n("ts");k.textContent=E,k.classList.add("on"),clearTimeout(de.t),de.t=setTimeout(()=>k.classList.remove("on"),2600)},we=()=>{try{localStorage.setItem(C,JSON.stringify({st:{...w,clips:[]},lock:J,mutu:Q,utama:I,pas5:_,ph:Object.fromEntries(Object.entries(z).map(([E,k])=>[E,{u:k.u,x:k.x,y:k.y,z:k.z,r:k.r,q:k.q||""}]))}))}catch{}},ge="",Be=()=>{let E=JSON.stringify(w);E!=ge&&(ge&&(Z.push(ge),Z.length>60&&Z.shift(),me=[]),ge=E,j=!0,we(),Fe(),St(),he(),Xe&&$())},Fe=()=>{n("undo").disabled=!Z.length,n("redo").disabled=!me.length},W=(E,k)=>{E.length&&(k.push(ge),ge=E.pop(),w=JSON.parse(ge),L=null,j=!0,we(),Fe(),St(),it())};n("undo").onclick=()=>W(Z,me),n("redo").onclick=()=>W(me,Z);let O=()=>(l=l||new(self.AudioContext||webkitAudioContext)({latencyHint:"interactive"}),l.state!="running"&&l.resume(),l),re=()=>{if(P){try{P.stop()}catch{}P=null}},Te=()=>{re(),!(!T||!v||!N||te)&&(P=l.createBufferSource(),P.buffer=N,P.loop=!0,P.connect(l.destination),R=l.currentTime-U,P.start(0,U%N.duration))},Ee=!1,ve=0,Xe=!1,Ne=!1,Ue="",Ye=0;async function at(){if(!Ee){Ee=!0,j=!1;try{N=await xn.mix(g(w),B),T&&Te()}catch(E){console.error(E)}Ee=!1}}let be=()=>P?(l.currentTime-R)%w.dur:U,ot=n("cv"),Ze=ot.getContext("2d");n("snd").onclick=()=>{T=!T,T?(O(),v||(v=!0),U=0,Te()):re(),Ke()},n("pl").onclick=()=>{v=!v,v?Te():(U=be(),re()),Ke()};let Oe=E=>{U=m(E,0,w.dur-.01),P&&Te()};async function ct(E){O();try{let k=await xn.sfx(E);if(ct.s)try{ct.s.stop()}catch{}let F=l.createBufferSource();F.buffer=k,F.connect(l.destination),ct.s=F,P&&(re(),F.onended=()=>Te()),F.start()}catch{de("Suara belum termuat, coba lagi")}}let tt=null;n("tl").onpointerdown=E=>{let k=n("tl").getBoundingClientRect(),F=E.target.closest("[data-k]");if(n("tl").setPointerCapture(E.pointerId),F){let V=F.dataset.k,Y=+F.dataset.i,ae=w[V][Y];tt={k:V,i:Y,x:E.clientX,o:g(ae),w:k.width,mv:0},L={k:V,i:Y},St()}else tt={sc:1,w:k.width,l:k.left},re(),Oe((E.clientX-k.left)/k.width*w.dur)},n("tl").onpointermove=E=>{if(!tt)return;if(tt.sc){Oe((E.clientX-tt.l)/tt.w*w.dur);return}let k=(E.clientX-tt.x)/tt.w*w.dur;if(Math.abs(E.clientX-tt.x)>4&&(tt.mv=1),!tt.mv)return;let F=w[tt.k][tt.i],V=Y=>Math.round(Y*20)/20;if(tt.k=="caps"){let Y=tt.o.b-tt.o.a,ae=V(m(tt.o.a+k,0,Math.max(0,w.dur-Y)));F.a=ae,F.b=V(ae+Y)}else F.t=V(m(tt.o.t+k,0,w.dur-.1));St()},n("tl").onpointerup=n("tl").onpointercancel=()=>{let E=tt;if(tt=null,!E)return;if(E.sc){Te();return}Be(),A=E.k=="caps"?"teks":"suara",nt(),it(),document.querySelector(`[data-li="${E.k}${E.i}"]`)?.scrollIntoView({block:"nearest"})};let mt=E=>{let k=ot.getBoundingClientRect();return[(E.clientX-k.left)/k.width,(E.clientY-k.top)/k.height]},Ce=null,ee=new Map;ot.onpointerdown=E=>{ot.setPointerCapture(E.pointerId),ee.set(E.pointerId,[E.clientX,E.clientY]);let[k,F]=mt(E);if(ee.size==2){let[V,Y]=[...ee.values()];Ce={z:w.zoom,d:Math.hypot(V[0]-Y[0],V[1]-Y[1])};return}for(let V=w.caps.length-1;V>=0;V--){let Y=w.caps[V];if(U<Y.a||U>=Y.b)continue;let ae=xt.capBox(Ze,Y);if(Math.abs(k-Y.px)<ae.w/2/e+.03&&Math.abs(F-Y.py)<ae.h/2/e+.03){L={k:"caps",i:V},Ce={c:Y,x:k,y:F,px:Y.px,py:Y.py},St(),A="teks",nt(),it();return}}L?.k=="caps"&&(L=null,St()),Ce={g:1,x:k,y:F,mx:w.mx,my:w.my}},ot.onpointermove=E=>{if(!Ce)return;if(ee.has(E.pointerId)&&ee.set(E.pointerId,[E.clientX,E.clientY]),Ce.d){if(ee.size<2)return;let[V,Y]=[...ee.values()];w.zoom=m(Ce.z*Math.hypot(V[0]-Y[0],V[1]-Y[1])/Ce.d,.5,2.5);return}let[k,F]=mt(E);Ce.c?(Ce.c.px=m(Ce.px+k-Ce.x,.05,.95),Ce.c.py=m(Ce.py+F-Ce.y,.05,.95)):Math.abs(k-Ce.x)+Math.abs(F-Ce.y)>.02&&(w.mx=m(Ce.mx+k-Ce.x,-.6,.6),w.my=m(Ce.my+F-Ce.y,-.6,.6))},ot.onpointerup=ot.onpointercancel=E=>{ee.delete(E.pointerId),Ce&&!ee.size&&(Ce=null,Be(),A=="latar"&&it())};let He={template:"Template",tokoh:"Tokoh",teks:"Teks",suara:"Suara",latar:"Gaya"},nt=()=>n("nav").innerHTML=Object.entries(He).map(([E,k])=>`<button role="tab" aria-selected="${E==A}" data-t="${E}">${k}</button>`).join("");n("nav").onclick=E=>{let k=E.target.closest("[data-t]");k&&(A=k.dataset.t,nt(),it(),n("pn").scrollTop=0)};let ze=(E,k,F,V)=>`<button class="c" data-a="${E}" data-v="${S(k)}" aria-pressed="${!!V}">${S(F)}</button>`,gt=(E,k,F,V,Y,ae,_e,ce=ye=>ye)=>`<label class="f">${k}<input type="range" id="${E}" data-r="${_e}" min="${V}" max="${Y}" step="${ae}" value="${F}"><output>${ce(+F)}</output></label>`,pt={pct:E=>Math.round(E*100)+"%",dt:E=>E.toFixed(1)+"d",n:E=>E,x:E=>E.toFixed(2)+"x",dg:E=>Math.round(E)+"\xB0"},It={},Jt={template(){return`<div class="row" style="margin-bottom:8px"><button class="b k" data-a="acakt">Acak tokohnya</button></div><div class="row sc">${["Semua",...new Set(si.map(k=>k.k))].map(k=>ze("kat",k,k,k==G)).join("")}<button class="c" data-a="acak">Acak</button></div>${z.f1?`<div class="row" style="margin-top:8px">${ze("utama",1,"Wajahku jadi pemeran utama",I)}</div>`:""}<div class="gt" style="margin-top:10px">${si.filter(k=>G=="Semua"||k.k==G).map(k=>`<button class="t" data-a="tpl" data-v="${k.id}" aria-pressed="${k.id==w.tpl}"><canvas width="200" height="200" data-th="${k.id}"></canvas>${S(k.nm)}</button>`).join("")}</div>`},tokoh(){let E=ke(w);if(E.media)return`<h2>Foto atau video</h2><p class="n">${Ae?S(Ae):"Yang diambil bagian awalnya, sesuai durasi di tab Gaya. Suara aslinya ikut dipakai. File tetap di perangkatmu."}</p><div class="row"><button class="b k" data-a="fmed">${y("up")}${Ae?"Ganti file":"Pilih file"}</button>${ze("fit","penuh","Penuhi kotak",w.fit!="muat")}${ze("fit","muat","Tampil utuh",w.fit=="muat")}${ze("gerak",1,"Goyang pelan",w.gerak)}</div><p class="n">Geser gambar di pratinjau untuk mengatur posisi, cubit untuk memperbesar.</p>`;let k=(Y,ae,_e)=>{let ce=z[Y];return`<h2>${ae}</h2>${ce?`<div class="ed"><canvas width="264" height="264" data-ed="${Y}" aria-label="Geser untuk mengatur posisi foto"></canvas>${gt("z"+Y,"Zoom",ce.z,.5,4,.02,`@${Y}.z:n`,pt.n)}${gt("r"+Y,"Putar",ce.r,-45,45,1,`@${Y}.r:n`,pt.n)}<div style="grid-column:1/-1"><p class="n" style="margin:8px 0 6px">Kualitas ${_e?"wajah":"foto"} ini</p><div class="row pq">${[["","Ikut stiker"],...Object.entries(o).map(([ye,Me])=>[ye,Me.n])].map(([ye,Me])=>ze("pq",Y+":"+ye,Me,(ce.q||"")==ye)).join("")}</div></div><div class="row" style="grid-column:1/-1;margin-top:8px"><button class="b" data-a="ffoto" data-v="${Y}">Ganti</button><button class="b" data-a="xfoto" data-v="${Y}">Hapus</button></div></div>${_e?'<p class="n">Paskan mata dan mulut ke garis. Dari situ wajahmu bisa kedip, melotot, dan mangap.</p>':""}`:`<div class="row"><button class="b k" data-a="ffoto" data-v="${Y}">${y("up")}${_e?"Pasang wajah":"Pasang foto"}</button></div>`}`},F=w.chars.slice(0,E.n??1).map(Y=>Y.m),V="";return E.foto&&(V+=k("foto","Foto di dalam stiker")),V+=k("f1","Wajahku",1),(F.includes("f2")||z.f2||E.n==2)&&(V+=k("f2","Wajah ke-2",1)),E.papan&&(V+=`<h2>Tulisan di papan</h2><input type="text" id="papan" maxlength="18" value="${S(w.papan)}">`),w.chars.slice(0,E.n??1).forEach((Y,ae)=>{let _e=t[Y.sp];V+=`<h2>${E.n>1?"Tokoh "+(ae+1):"Tokoh"}</h2><p class="n" style="margin:0 0 4px">Muka</p><div class="fg sc2">${Object.entries(a).map(([ce,ye])=>`<button class="fc" data-a="m${ae}" data-v="${ce}" aria-pressed="${ce==Y.m}"><i style="background-image:url(${ye.u?z[ce]?Qn(ce):"":`f/${ce=="kucing"?"tabby":ce}.webp`})"></i>${ye.n}</button>`).join("")}</div><p class="n" style="margin:10px 0 4px">Warna</p><div class="row sc">${ze("w"+ae,"","Asli",!Y.w)}${Y.m=="kucing"?h.map(ce=>`<button class="sw" data-a="w${ae}" data-v="@${ce}" style="background:url(f/bulu_${ce}.webp) center/90px" aria-label="Kucing ${ce}" aria-pressed="${Y.w=="@"+ce}"></button>`).join(""):""}${u.map(ce=>`<button class="sw" data-a="w${ae}" data-v="${ce}" style="background:${ce}" aria-label="Warna ${ce}" aria-pressed="${ce==Y.w}"></button>`).join("")}<input type="color" id="cw${ae}" data-w="${ae}" value="${Y.w?.[0]=="#"?Y.w:"#f79ab4"}" aria-label="Warna bebas"></div><p class="n" style="margin:10px 0 4px">Ekspresi</p><div class="row sc">${Object.entries(c).map(([ce,ye])=>ze("e"+ae,ce,ye.n,ce==(Y.e||"biasa"))).join("")}</div>${gt("gm"+ae,"Gemoy",Y.g??a[Y.m].g??.15,0,1.6,.05,`chars.${ae}.g:pct`,pt.pct)}<p class="n" style="margin:8px 0 6px">Kostum</p><div class="row sc">${Object.entries(t).map(([ce,ye])=>ze("sp"+ae,ce,ye.n,ce==Y.sp)).join("")}</div>${_e.cols.length?`<div class="row sc" style="margin-top:8px">${_e.cols.map(ce=>`<button class="sw" data-a="col${ae}" data-v="${ce}" style="background:${ce}" aria-label="Warna ${ce}" aria-pressed="${ce==Y.col}"></button>`).join("")}<input type="color" id="cc${ae}" data-c="${ae}" value="${Y.col||_e.cols[0]}" aria-label="Warna lain"></div>`:""}<p class="n" style="margin:8px 0 6px">Aksesori</p><div class="row sc">${Object.entries(i).map(([ce,ye])=>ze("acc"+ae,ce,ye.n,ce==Y.acc)).join("")}</div>`}),V+(E.n??1?`<h2>Saat ganti template</h2><div class="row">${ze("lock",1,"Tetap pakai tokoh ini",J)}</div>`:"")},teks(){return`<button class="b k" data-a="addcap">${y("plus")}Tambah teks</button><p class="n">Geser teks langsung di pratinjau, atau geser bloknya di garis waktu.</p>`+w.caps.map((E,k)=>{let F=L?.k=="caps"&&L.i==k;return`<div class="li" data-li="caps${k}"><div class="row"><button style="flex:1;text-align:left;min-height:44px;display:flex;align-items:center;gap:8px" data-a="sel" data-k="caps" data-v="${k}"><strong>${S(E.x)||"(kosong)"}</strong><small>${E.a.toFixed(1)}-${E.b.toFixed(1)}d</small></button><button class="ic" data-a="del" data-k="caps" data-v="${k}" aria-label="Hapus teks">${y("x")}</button></div>${F?`<textarea id="cx${k}" data-p="caps.${k}.x">${S(E.x)}</textarea><div class="row sc" style="margin:8px -12px 0;padding-inline:12px">${Object.entries(r).map(([V,Y])=>`<button class="c" data-a="cf" data-v="${V}" aria-pressed="${V==E.f}" style='font-family:${Y[2]};font-weight:${Y[1]}'>${Y[0]}</button>`).join("")}</div><div class="row sc" style="margin:8px -12px 0;padding-inline:12px">${Object.entries({pop:"Muncul",goyang:"Goyang",lompat:"Lompat",denyut:"Denyut",getar:"Getar",ketik:"Ketik",pudar:"Pudar",diam:"Diam"}).map(([V,Y])=>ze("can",V,Y,V==E.an)).join("")}</div><div class="row" style="margin-top:8px"><input type="color" id="c1${k}" data-p="caps.${k}.c" value="${E.c}" aria-label="Warna huruf"><span>Huruf</span><input type="color" id="c2${k}" data-p="caps.${k}.s" value="${E.s}" aria-label="Warna garis tepi"><span>Tepi</span>${ze("cgb",1,"Gelembung",E.gb)}</div>${gt("cs"+k,"Ukuran",E.sz,6,34,1,`caps.${k}.sz:n`,pt.n)}${gt("cr"+k,"Miring",E.r||0,-30,30,1,`caps.${k}.r:dg`,pt.dg)}${gt("ca"+k,"Mulai",E.a,0,w.dur-.2,.1,`caps.${k}.a:dt`,pt.dt)}${gt("cb"+k,"Selesai",Math.min(E.b,w.dur),.2,w.dur,.1,`caps.${k}.b:dt`,pt.dt)}`:""}</div>`}).join("")},suara(){let E=["Semua",...new Set(Object.values(xn.S).map(F=>F[1]))],k=(F,V,Y,ae)=>{let _e=L?.k==F&&L.i==Y;return`<div class="li" data-li="${F}${Y}"><div class="row"><button style="flex:1;text-align:left;min-height:44px;display:flex;align-items:center;gap:8px" data-a="sel" data-k="${F}" data-v="${Y}"><strong>${S(ae)}</strong><small>${V.t.toFixed(2)}d</small></button><button class="ic" data-a="del" data-k="${F}" data-v="${Y}" aria-label="Hapus suara">${y("x")}</button></div>${_e?`${gt("sv"+Y,"Volume",V.v,0,1.5,.05,`${F}.${Y}.v:pct`,pt.pct)}${gt("stt"+Y,"Waktu",V.t,0,w.dur-.1,.05,`${F}.${Y}.t:dt`,pt.dt)}${gt("sp"+Y,"Tinggi suara",V.p||1,.5,2,.05,`${F}.${Y}.p:x`,pt.x)}${F=="clips"?gt("so"+Y,"Potong awal",V.o||0,0,Math.max(.1,Math.min(60,(B[V.id]?.duration||1)-.1)),.1,`${F}.${Y}.o:dt`,pt.dt):""}`:""}</div>`};return`<h2>Lagu</h2><div class="row sc">${["Romantis","Galau","Usil","Joget"].map(F=>ze("kmus",F,F,F==q)).join("")}</div><div class="row" style="margin-top:8px">${ze("mus","","Tanpa lagu",!w.mus)}${Object.entries(xn.MU).filter(([F,V])=>V[1]==q||F==w.mus).map(([F,V])=>ze("mus",F,V[0],F==w.mus)).join("")}</div>${gt("mv","Volume lagu",w.musV,0,1,.05,"musV:pct",pt.pct)}
<h2>Lagu atau suaramu sendiri</h2><p class="n">Mau lagu yang lagi viral? Pilih file lagu, atau video yang ada lagunya. Suaranya langsung diambil.</p><div class="row"><button class="b k" data-a="faud">${y("up")}Ambil dari audio atau video</button>${ue?"":`<button class="b ${Se?"h":""}" data-a="mic">${y("mic")}${Se?"Berhenti":"Rekam"}</button>`}</div>
<h2>Tambah efek suara</h2><p class="n">Ketuk untuk memasang di posisi garis waktu sekarang.</p><div class="row sc">${E.map(F=>ze("gfx",F,F,F==ie)).join("")}</div><div class="row" style="margin-top:8px">${Object.entries(xn.S).filter(([,F])=>ie=="Semua"||F[1]==ie).map(([F,V])=>ze("addfx",F,V[0])).join("")}</div>
<h2>Terpasang</h2>${w.clips.map((F,V)=>k("clips",F,V,F.n)).join("")}${w.sfx.map((F,V)=>[F,V]).sort((F,V)=>F[0].t-V[0].t).map(([F,V])=>k("sfx",F,V,xn.S[F.s][0])).join("")||(w.clips.length?"":'<p class="n">Belum ada efek.</p>')}<p class="n" style="margin-top:18px">Efek: rekaman CC0 dari koleksi ESC-50 (Freesound). Lagu: karya domain publik dan aransemen baru, dimainkan dengan GeneralUser GS.</p>`},latar(){let E=ke(w);return`<h2>Kualitas gambar</h2><div class="row">${Object.entries(o).map(([k,F])=>ze("mutu",k,F.n,k==w.mutu)).join("")}</div><h2>Durasi</h2><div class="row">${ze("d5",1,"Pas WhatsApp, 5 detik",_)}${ze("d5",0,E.media?"Sampai 10 detik":"Asli, "+E.dur+" detik",!_)}</div>${gt("du","Durasi",w.dur,2,10,.1,"@dur:dt",pt.dt)}<p class="n">${Je?"Lewat aplikasi ini, stiker bersuara bisa sampai 10 detik.":w.dur>5?"Lebih dari 5 detik akan dipotong oleh pembuat stiker bawaan WhatsApp. Supaya utuh sampai 10 detik, pakai aplikasi Android studio ini.":"Seluruh adegan muat di batas 5 detik WhatsApp."}</p>`+(E.media?"":`<h2>Latar</h2><div class="row">${Object.entries(s).map(([k,F])=>ze("bg",k,F.n,k==w.bg)).join("")}</div>${w.bg=="bening"?'<p class="n">Transparan hanya berlaku untuk WebP dan PNG. Di MP4, latarnya menjadi putih.</p>':""}`)+`<h2>Kamera</h2>${gt("zm","Perbesar",w.zoom,.5,2.5,.05,"zoom:x",pt.x)}${E.media?"":gt("yw","Putar",w.yaw,-1.2,1.2,.05,"yaw:dr",k=>Math.round(k*57.3)+"\xB0")}<div class="row"><button class="b" data-a="rcam">Reset kamera</button><button class="b" data-a="rtpl">Reset template</button></div><p class="n">Kamera juga bisa digeser dan dicubit langsung di pratinjau.</p>`}};pt.dr=E=>Math.round(E*57.3)+"\xB0";let Bt=()=>document.querySelectorAll("[data-th]").forEach(E=>{let k=It[E.dataset.th];k&&!E.done&&(E.getContext("2d").drawImage(k,0,0),E.done=1)}),vn=(E,k)=>{let F=E.split("."),V=F.pop();F.reduce((Y,ae)=>Y[ae],w)[V]=k};n("pn").addEventListener("input",E=>{let k=E.target;if(k.dataset.r){let[F,V]=k.dataset.r.split(":"),Y=+k.value;if(F=="@dur"){K(w,Y),k.nextElementSibling.textContent=pt[V](Y),St();return}if(F[0]=="@"){let[_e,ce]=F.slice(1).split(".");z[_e][ce]=Y,zn(_e);return}vn(F,Y);let ae=F.match(/caps\.(\d+)\.(a|b)/);if(ae){let _e=w.caps[ae[1]];_e.b<_e.a+.2&&(ae[2]=="a"?_e.b=Math.min(w.dur,_e.a+.2):_e.a=Math.max(0,_e.b-.2))}k.nextElementSibling.textContent=pt[V](Y),St()}else k.dataset.p?(vn(k.dataset.p,k.value),St(),k.tagName=="TEXTAREA"&&(k.closest(".li").querySelector("strong").textContent=k.value)):k.dataset.w!=null?w.chars[k.dataset.w].w=k.value:k.dataset.c!=null?w.chars[k.dataset.c].col=k.value:k.id=="papan"&&(w.papan=k.value.toUpperCase())}),n("pn").addEventListener("change",E=>{E.target.id=="du"?(_=w.dur<=5,U=Math.min(U,w.dur-.05),re(),N=null,Be(),Ut()):E.target.dataset.r?.[0]=="@"?d():E.target.matches("input,textarea")&&Be()});let Fn=E=>(I&&z.f1&&!E.chars.slice(0,2).some(k=>k.m=="f1")&&(E.chars[0].m="f1"),E);n("pn").addEventListener("click",async E=>{let k=E.target.closest("[data-a]");if(!k)return;let F=k.dataset.a,V=k.dataset.v,Y=k.dataset.k,ae=L?.k=="caps"?w.caps[L.i]:null,_e;if(F=="kat")return G=V,it();if(F=="gfx")return ie=V,Ut();if(F=="d5")return _=V=="1",_?Pe(w):ke(w).media||K(w,ke(w).dur),U=0,re(),N=null,Be(),Ut();if(F=="pq"){let[ce,ye]=V.split(":");return z[ce].q=ye,zn(ce),Ut()}if(F=="kmus")return q=V,Ut();if(F=="mutu")return Q=w.mutu=V,Be(),Ut();if(F=="utama")return I=!I,I&&Fn(w),Be(),d(),Ut();if(F=="acakt"){let ce=Me=>{let xe=Object.keys(Me).filter(Le=>!a[Le]?.u||z[Le]);return xe[Math.floor(Math.random()*xe.length)]},ye=ke(w);w.chars.slice(0,ye.n??1).forEach(Me=>{Me.m=ce(a),Me.w=Math.random()<.35?u[Math.floor(Math.random()*u.length)]:Me.m=="kucing"?"@"+h[Math.floor(Math.random()*5)]:"",Me.e=ce(c),delete Me.g,Math.random()<.5?(Me.sp=ce(t),Me.col=t[Me.sp].cols[0]||""):Me.sp="polos",Me.acc=Math.random()<.5?ce(i):"polos"}),Be();return}if(F=="tpl"||F=="acak"){ci(F=="tpl"?V:si[Math.floor(Math.random()*(si.length-1))].id),document.querySelectorAll(".t").forEach(ce=>ce.setAttribute("aria-pressed",ce.dataset.v==w.tpl)),w.tpl=="media"&&(A="tokoh",nt(),it());return}if(_e=F.match(/^(sp|col|acc|m|w|e)(\d)$/)){let ce=w.chars[_e[2]];ce[_e[1]]=V,_e[1]=="sp"&&(ce.col=t[V].cols[0]||""),_e[1]=="m"&&(ce.w="",delete ce.g),_e[1]=="m"&&a[V].u&&!z[V]&&de("Pasang "+a[V].n.toLowerCase()+" dulu di atas")}else if(F=="lock")J=!J;else if(F=="bg")w.bg=V;else if(F=="fit")w.fit=V;else if(F=="gerak")w.gerak=w.gerak?0:1;else if(F=="mus")w.mus=V,V&&!w.musV&&(w.musV=.6),!T&&V&&(T=!0,O(),Ke());else if(F=="addfx"){let ce={s:V,t:Math.round(Math.min(be(),w.dur-.1)*20)/20,v:.85};w.sfx.push(ce),L={k:"sfx",i:w.sfx.length-1},ct(V),de(xn.S[V][0]+" dipasang di "+ce.t.toFixed(1)+" detik")}else if(F=="addcap"){let ce=Math.min(be(),w.dur-1);w.caps.push({x:"teks baru",a:Math.round(ce*10)/10,b:w.dur,px:.5,py:.12,sz:9,f:"polos",c:"#111111",s:"#ffffff",an:"diam",r:0}),L={k:"caps",i:w.caps.length-1},Oe(ce+.35)}else if(F=="sel"){let ce=+V;if(L?.k==Y&&L.i==ce)L=null;else{L={k:Y,i:ce};let ye=w[Y][ce];Y=="caps"&&(be()<ye.a||be()>=ye.b)&&Oe(ye.a+.35),Y=="sfx"&&ct(ye.s)}return St(),Ut()}else if(F=="del")w[Y].splice(+V,1),L=null;else if(F=="cf")ae.f=V;else if(F=="can")ae.an=V;else if(F=="cgb")ae.gb=!ae.gb;else if(F=="rcam")Object.assign(w,{zoom:1,yaw:0,mx:0,my:0});else if(F=="rtpl")ci(w.tpl);else if(F=="ffoto")return Ln=V,n("fFoto").click();if(F=="fmed")return n("fMed").click();if(F=="faud")return O(),n("fAud").click();if(F=="xfoto")delete z[V],V=="f1"&&(I=!1),zn(V),d();else if(F=="mic")return pe();Be(),Ut()});let Ut=()=>{let E=n("pn").scrollTop,k=[...document.querySelectorAll(".sc,.sc2")].map(F=>F.scrollLeft);it(),n("pn").scrollTop=E,document.querySelectorAll(".sc,.sc2").forEach((F,V)=>F.scrollLeft=k[V]||0)},hi=E=>new Promise((k,F)=>{let V=new Image;V.onload=()=>k(V),V.onerror=()=>F(Error("gambar")),V.src=E}),Qn=E=>xt.faceTex[E].image.toDataURL("image/jpeg",.7),Ln="foto",Bn=document.createElement("canvas");Bn.width=Bn.height=512;let In=(E,k,F)=>{let V=F.im,Y=Math.max(k/V.width,k/V.height)*F.z;E.save(),E.fillStyle="#888",E.fillRect(0,0,k,k),E.translate(k/2+F.x*k,k/2+F.y*k),E.rotate(F.r*Math.PI/180),E.drawImage(V,-V.width*Y/2,-V.height*Y/2,V.width*Y,V.height*Y),E.restore()},H=null;n("pn").addEventListener("pointerdown",E=>{let k=E.target.dataset?.ed;k&&(E.target.setPointerCapture(E.pointerId),H={k,x:E.clientX,y:E.clientY,w:E.target.clientWidth,p:{...z[k]}})}),n("pn").addEventListener("pointermove",E=>{H&&(z[H.k].x=m(H.p.x+(E.clientX-H.x)/H.w,-1.5,1.5),z[H.k].y=m(H.p.y+(E.clientY-H.y)/H.w,-1.5,1.5),zn(H.k))});for(let E of["pointerup","pointercancel"])n("pn").addEventListener(E,()=>{H&&(H=null,d())});n("fFoto").onchange=async E=>{let k=E.target.files[0],F=Ln;if(E.target.value="",!!k)try{let V=URL.createObjectURL(k),Y=await hi(V),ae=document.createElement("canvas"),_e=Math.min(1,720/Math.max(Y.naturalWidth,Y.naturalHeight));ae.width=Math.round(Y.naturalWidth*_e),ae.height=Math.round(Y.naturalHeight*_e),ae.getContext("2d").drawImage(Y,0,0,ae.width,ae.height),URL.revokeObjectURL(V),z[F]={q:z[F]?.q||"",im:ae,u:ae.toDataURL("image/jpeg",.82),x:0,y:0,z:1,r:0},zn(F),F!="foto"&&ke(w).n!==0&&!w.chars.slice(0,ke(w).n??1).some(ce=>ce.m==F)&&(w.chars[F=="f2"&&ke(w).n==2?1:0].m=F,Be()),A="tokoh",nt(),it(),n("pn").scrollTop=0,d(),de(F=="foto"?"Foto terpasang":"Wajah terpasang, tinggal dipaskan")}catch(V){console.error(V),de("Foto ini tidak bisa dibuka. Coba JPG atau PNG.")}},n("pf").onclick=()=>{Ln=n("pf").dataset.k,n("fFoto").click()};let he=()=>{let E=ke(w),k=w.chars.slice(0,E.n??1).map(V=>V.m),F=E.foto&&!z.foto?"foto":k.includes("f1")&&!z.f1?"f1":k.includes("f2")&&!z.f2?"f2":"";n("pf").hidden=!F,n("pf").dataset.k=F,n("pf").textContent=F=="foto"?"Pasang fotomu":F=="f1"?"Pasang wajahmu":"Pasang wajah ke-2"};n("fMed").onchange=async E=>{let k=E.target.files[0];if(E.target.value="",!k)return;let F=URL.createObjectURL(k);try{if(k.type.startsWith("video")){let V=document.createElement("video");V.muted=!0,V.playsInline=!0,V.preload="auto",V.src=F,await new Promise((Y,ae)=>{V.onloadeddata=Y,V.onerror=ae,setTimeout(ae,15e3)}),xt.setMedia(V),w.dur=Math.round(m(V.duration||5,1,_?$e:10)*10)/10,_&&V.duration>$e+.3&&setTimeout(()=>de("Diambil 5 detik pertama, sesuai batas WhatsApp"),2700),w.caps.forEach(Y=>Y.b=Math.min(Y.b,w.dur)),w.mus="",O();try{let Y=await l.decodeAudioData(await k.arrayBuffer());B.asli=Y,w.clips=w.clips.filter(ae=>ae.id!="asli"),w.clips.push({id:"asli",n:"Suara asli",t:0,v:1,p:1})}catch{de("Video terpasang, tapi suaranya tidak terbaca")}}else xt.setMedia(await hi(F));Ae=k.name,U=0,Be(),Ut()}catch{de("File ini tidak bisa dibuka. Coba MP4, JPG, atau PNG.")}};async function fe(E,k){let F=await O().decodeAudioData(E),V="k"+Date.now();B[V]=F,w.clips.push({id:V,n:k,t:0,v:1,p:1,o:0}),L={k:"clips",i:w.clips.length-1},T||(T=!0,Ke()),Be(),Ut()}n("fAud").onchange=async E=>{let k=E.target.files[0];if(E.target.value="",!!k)try{await fe(await k.arrayBuffer(),k.name.replace(/\.\w+$/,"").slice(0,18)),de("Audio terpasang")}catch{de("Audio ini tidak terbaca. Coba MP3, M4A, atau WAV.")}};async function pe(){if(Se){Se.stop();return}try{let E=await navigator.mediaDevices.getUserMedia({audio:!0}),k=new MediaRecorder(E),F=[];re(),k.ondataavailable=V=>F.push(V.data),k.onstop=async()=>{E.getTracks().forEach(V=>V.stop()),Se=null,clearTimeout(k.tm);try{await fe(await new Blob(F,{type:k.mimeType}).arrayBuffer(),"Rekaman")}catch{de("Rekaman kosong, coba lagi")}Ut()},k.start(),Se=k,k.tm=setTimeout(()=>Se&&Se.stop(),1e4),Ut(),de("Merekam, maksimal 10 detik")}catch{ue=!0,Ut(),de("Mikrofon tidak tersedia di sini. Rekam di perekam HP, lalu unggah audionya.")}}let le=n("dlg"),We={},Ie=null,st=null,Je=self.StikerApp||null,ut=async E=>{let k=new Uint8Array(await E.arrayBuffer()),F="";for(let V=0;V<k.length;V+=8190)F+=btoa(String.fromCharCode(...k.subarray(V,V+8190)));return F},ft=self.claude;ft?.use&&ft.use("downloads").then(E=>st=E).catch(()=>{}),n("save").onclick=()=>{te||(le.innerHTML=`<h2>Simpan stiker</h2><p class="n" style="margin:0 0 6px">Kualitas gambar</p><div class="row" style="margin-bottom:14px">${Object.entries(o).map(([E,k])=>`<button class="c" style="${E==w.mutu?"":"background:var(--pink2)"}" data-q="${E}" aria-pressed="${E==w.mutu}">${k.n}</button>`).join("")}</div><p class="n" style="margin:0 0 6px">Durasi</p><div class="row" style="margin-bottom:14px">${[[1,"5 detik"],[0,ke(w).media?"Sampai 10 detik":"Asli, "+ke(w).dur+" detik"]].map(([E,k])=>`<button class="c" style="${_==!!E?"":"background:var(--pink2)"}" data-d="${E}" aria-pressed="${_==!!E}">${k}</button>`).join("")}</div><p class="n" style="margin:-6px 0 14px">${Je?"Lewat aplikasi ini, stiker bersuara bisa sampai 10 detik.":w.dur>5?`WhatsApp bawaan akan memotongnya jadi 5 detik. Supaya utuh, pakai <a href="${Re}">aplikasi Android studio ini</a>.`:"Muat penuh di pembuat stiker bawaan WhatsApp."}</p><div class="op">${Je?'<button class="b h" data-s="wa">Tambah ke WhatsApp<small>bersuara</small></button><button class="b" data-s="paket">Paket stikerku<small>lihat, kirim, hapus</small></button>':""}<button class="b ${Je?"":"h"}" data-s="mp4">MP4 bersuara<small>${Je?"video ke galeri":"untuk stiker WhatsApp"}</small></button><button class="b" data-s="webp">WebP bergerak<small>tanpa suara, di bawah 500 KB</small></button><button class="b" data-s="png">PNG diam<small>gambar pada posisi sekarang</small></button><button class="b" data-s="x" style="justify-content:center;background:none">Tutup</button></div>`,le.open||le.showModal())},le.addEventListener("cancel",()=>{We.stop=!0}),le.onclick=async E=>{let k=E.target.closest("[data-d]")?.dataset.d;if(k)return _=k=="1",_?Pe(w):ke(w).media||K(w,ke(w).dur),U=0,re(),N=null,Be(),A=="latar"&&it(),n("save").onclick();let F=E.target.closest("[data-q]")?.dataset.q;if(F){Q=w.mutu=F,Be(),A=="latar"&&it(),le.querySelectorAll("[data-q]").forEach(Y=>{Y.setAttribute("aria-pressed",Y.dataset.q==F),Y.style.cssText=Y.dataset.q==F?"":"background:var(--pink2)"});return}let V=E.target.closest("[data-s]")?.dataset.s;if(V){if(V=="x"){We.stop=!0,le.close();return}if(V=="get")return Dt();if(V=="kirim")return ei();if(V=="paket")return bn();if(V=="kirimwa")return en(E.target.closest("[data-p]")?.dataset.p);if(V=="buang"){let Y=E.target.closest("[data-f]");return Je.hapus(Y.dataset.p,Y.dataset.f),bn()}if(V=="wa")return zt();if(V=="back")return n("save").onclick();dt(V)}};async function dt(E){let k=be(),F=ke(w),V=g(w);te=!0,re(),We={};let Y=We;le.innerHTML='<h2>Merender stiker</h2><div class="pg"><div id="pg"></div></div><p class="n" id="pt">Biarkan halaman ini tetap terbuka.</p><button class="b" data-s="x">Batal</button>';let ae=_e=>{let ce=n("pg");ce&&(ce.style.width=_e*100+"%")};try{if(await $(),await document.fonts?.ready,E=="mp4"){let ye=await xn.mix(V,B);Ie=await Vi.mp4(V,F,ye,ae,Y)}else E=="webp"?Ie=await Vi.webp(V,F,ae,Y):Ie=await Vi.png(V,F,k);if(Y.stop)throw Error("batal");Ie.name="stiker-"+(E=="mp4","")+F.nm.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+"."+Ie.ext,Ie.url&&URL.revokeObjectURL(Ie.url),Ie.url=URL.createObjectURL(Ie.blob);let _e=E=="mp4",ce=Ie.blob.size/1024;le.innerHTML=`<h2>Stiker siap</h2>${_e?`<video src="${Ie.url}" controls playsinline loop></video>`:`<img src="${Ie.url}" alt="Hasil stiker">`}<button class="b h" style="width:100%" data-s="get">Simpan (${ce>1024?(ce/1024).toFixed(1)+" MB":Math.round(ce)+" KB"})</button>${yt()?'<button class="b k" style="width:100%;margin-top:8px" data-s="kirim">Bagikan ke WhatsApp atau aplikasi lain</button>':""}<p class="n" id="gm">${Ie.ext=="webm"?"Browser ini hanya bisa membuat WebM. Buka studio di Chrome atau Safari terbaru untuk MP4.":Ie.kind=="opus"?"Suara di file ini memakai format Opus. Kalau di WhatsApp tidak berbunyi, buka studio lewat Chrome di Android atau Safari di iPhone.":""}</p>${_e&&V.dur>5?`<p class="n">Stiker ini ${V.dur} detik. Di pembuat stiker bawaan WhatsApp hanya 5 detik pertama yang terpakai. Supaya utuh, buat stikernya lewat <a href="${Re}">aplikasi Android studio ini</a>.</p>`:_e?"<ol><li>Pastikan videonya ada di galeri. Di iPhone, pilih Simpan Video.</li><li>Di WhatsApp, buka chat, buka panel stiker, lalu pilih Buat stiker.</li><li>Pilih video ini, ketuk ikon audio, lalu pakai suara asli video.</li><li>Kirim. Penerima mengetuk ikon speaker untuk mendengarnya.</li></ol>":E=="webp"?'<p class="n">WebP dipasang lewat aplikasi pembuat paket stiker. Untuk stiker bersuara, pakai MP4.</p>':""}<button class="b" data-s="back">Format lain</button>`}catch(_e){_e.message=="batal"||Y.stop||(console.error(_e),le.innerHTML=`<h2>Belum berhasil</h2><p class="n">${S(_e.message||_e)}</p><button class="b k" data-s="back">Coba format lain</button>`)}te=!1,ve=0,U=k,Te()}let Rt="";self.hasilWA=(E,k)=>{let F=n("gm"),V=E=="ok"?"Paket sudah ada di WhatsApp. Buka panel stiker untuk memakainya.":k?"WhatsApp menolak paketnya: "+k:"Belum jadi ditambahkan. Ketuk Buka WhatsApp untuk mencoba lagi.";F&&le.open?F.textContent=V:de(V)};async function zt(){let E=ke(w),k=g(w);k.dur=Math.min(9.9,k.dur),te=!0,re(),We={};let F=We,V=be();le.innerHTML='<h2>Membuat stiker</h2><div class="pg"><div id="pg"></div></div><p class="n">Biarkan aplikasi tetap terbuka.</p><button class="b" data-s="x">Batal</button>';let Y=ae=>{let _e=n("pg");_e&&(_e.style.width=ae*100+"%")};try{if(!await Vi.bisaOpus())throw Error("Android System WebView di HP ini terlalu lama. Perbarui lewat Play Store, lalu buka lagi aplikasinya.");await $();let ae=await Vi.webp(k,E,xe=>Y(xe*.9),F,48e4),_e=await xn.mix(k,B),ce=await Vi.opus(_e),ye=await Vi.ikon(k,E,(E.th||k.dur/2)/(k.w||1));if(F.stop)throw Error("batal");Y(1);let Me=JSON.parse(Je.tambah(E.nm,await ut(ae.blob),await ut(ce.blob),await ut(ye)));if(Me.galat)throw Error(Me.galat);Rt=Me.paket,Ie?.url&&URL.revokeObjectURL(Ie.url),Ie={blob:ae.blob,ext:"webp",url:URL.createObjectURL(ae.blob)},le.innerHTML=`<h2>Stiker masuk paket</h2><img src="${Ie.url}" alt="Hasil stiker"><button class="b h" style="width:100%" data-s="kirimwa">Buka WhatsApp</button><p class="n" id="gm">Setujui penambahan paket di WhatsApp. Suaranya diputar saat stikernya diketuk.</p><div class="row"><button class="b" style="background:var(--pink2)" data-s="paket">Paket stikerku</button><button class="b" data-s="x">Tutup</button></div>`,en(Me.paket)}catch(ae){ae.message=="batal"||F.stop||(console.error(ae),le.innerHTML=`<h2>Belum berhasil</h2><p class="n">${S(ae.message||ae)}</p><button class="b k" data-s="back">Kembali</button>`)}te=!1,ve=0,U=V,Te()}let Ct=()=>new File([Ie.blob],Ie.name,{type:Ie.blob.type}),yt=()=>{if(Je)return!0;try{return!self.claude&&!!navigator.canShare?.({files:[Ct()]})}catch{return!1}};async function ei(){if(Je){let E=Je.bagikan(Ie.name,Ie.blob.type,await ut(Ie.blob));E!="ok"&&(n("gm").textContent="Belum bisa dibagikan: "+E);return}try{await navigator.share({files:[Ct()]})}catch(E){E.name!="AbortError"&&(n("gm").textContent="Belum bisa dibagikan dari browser ini. Simpan dulu, lalu kirim dari galeri.")}}async function Dt(){let E=n("gm");if(Je){try{let k=Je.unduh(Ie.name,Ie.blob.type,await ut(Ie.blob));E.textContent=k=="ok"?"Tersimpan di galeri, folder Studio Stiker.":"Belum bisa menyimpan: "+k}catch(k){E.textContent="Belum bisa menyimpan: "+k.message}return}if(!st){let k=document.createElement("a");k.href=Ie.url,k.download=Ie.name,k.click(),E.textContent="Tersimpan di folder unduhan. Di iPhone, tekan Bagikan lalu Simpan Video supaya masuk galeri.";return}try{await st.save({filename:Ie.name,data:Ie.blob}),E.textContent="Tersimpan sebagai "+Ie.name}catch(k){E.textContent=k?.code=="declined"?"Penyimpanan dibatalkan. Ketuk lagi kalau mau menyimpan.":k?.code=="rate_limited"?"Tunggu sebentar, lalu ketuk lagi.":k?.code=="host_unavailable"?"Aplikasi ini belum bisa menyimpan file. Buka studio ini lewat browser di HP, lalu simpan dari sana.":"Belum bisa menyimpan di sini. Coba buka studio ini lewat browser."}}let mn=[],Ei=!1,b=new Image;b.src="t.webp";let f=(E,k)=>E.foto&&z.foto||k.chars.slice(0,E.n??1).some(F=>a[F.m].u&&z[F.m])||I&&z.f1&&(E.n??1);async function M(){Ei=!0,await b.decode?.().catch(()=>{});let E=document.createElement("canvas");E.width=E.height=240;let k=b.naturalWidth>100;for(let F of mn){let V=Fn(qe(F.id));if(F.q=!k||f(F,V),!F.q){let Y=si.indexOf(F),ae=document.createElement("canvas");ae.width=ae.height=200,ae.getContext("2d").drawImage(b,Y%8*200,Math.floor(Y/8)*200,200,200,0,0,200,200),D(F,ae)}}for(mn=mn.filter(F=>F.q);mn.length;){if(te||Ne){await new Promise(ae=>setTimeout(ae,12));continue}let F=mn.shift(),V=document.createElement("canvas");V.width=V.height=200;let Y=V.getContext("2d");Ne=!0;try{await xt.shot({...Fn(qe(F.id)),mutu:"sedang"},F,F.th,E),Y.drawImage(E,0,0,200,200)}catch(ae){console.error(ae)}Ne=!1,Ue="",D(F,V),await new Promise(ae=>setTimeout(ae,20))}Ei=!1}let D=(E,k)=>{It[E.id]=k;let F=document.querySelector(`[data-th="${E.id}"]`);F&&(F.done=0,Bt())},X=0;async function $(E){let k=new Set(w.caps.map(Y=>Y.f)),F={meme:"Anton",komik:"Luckiest+Guy",tangan:"Gaegu:wght@700",gelembung:"Rubik+Bubbles",ketik:"Courier+Prime:wght@700"},V=Object.keys(F).filter(Y=>(E||k.has(Y))&&!$[Y]);if(V.length)for(let Y of V){$[Y]=1;let ae=document.createElement("link");ae.rel="stylesheet",ae.href="https://fonts.googleapis.com/css2?family="+F[Y]+"&display=swap",document.head.append(ae),await new Promise(ce=>{ae.onload=ae.onerror=ce,setTimeout(ce,4e3)});let _e=r[Y];await document.fonts?.load(`${_e[1]} 40px ${_e[2]}`).catch(()=>{}),Ye++}}async function oe(E){let k=E?.st,F={};try{F=JSON.parse(localStorage.getItem(C))||{}}catch{}J=!!F.lock,Q=o[F.mutu]?F.mutu:"sedang",I=!!F.utama,_=self.StikerApp?!1:F.pas5!==!1,k=k||F.st,w=k&&si.some(V=>V.id==k.tpl)?{...qe(k.tpl),...k}:qe("jepret"),Pe(w),w.clips=(w.clips||[]).filter(V=>B[V.id]),w.sfx=w.sfx.filter(V=>xn.S[V.s]),w.chars.forEach(V=>{t[V.sp]||(V.sp="polos"),p(V)}),s[w.bg]||(w.bg="putih"),o[w.mutu]||(w.mutu=Q),q=xn.MU[w.mus]?.[1]||q,nt(),it(),Ke(),Be();try{xt.init(),await xt.load(w)}catch(V){throw n("wr").innerHTML='<p style="padding:20px;background:#fff;border-radius:12px">Gambar belum bisa dimuat. Muat ulang halaman, atau buka lewat Chrome atau Safari terbaru.</p>',V}for(let V of["foto","f1","f2"]){let Y=F.ph?.[V];if(Y?.u)try{let ae=await hi(Y.u);z[V]={...Y,im:ae}}catch{}}for(let V in z)zn(V);it(),$(),Xe=!0,requestAnimationFrame(lt),d()}self.claude?.hot?.snapshot?.(()=>({st:{...w,clips:[]}})),self.claude?.hot?.ready?self.claude.hot.ready(oe):oe(self.claude?.hot?.data),addEventListener("keydown",E=>{E.target.matches("input,textarea")||le.open||(E.code=="Space"&&E.target==document.body&&(E.preventDefault(),n("pl").click()),(E.ctrlKey||E.metaKey)&&E.key=="z"&&(E.preventDefault(),n(E.shiftKey?"redo":"undo").click()))}),self.__st={get st(){return w},clips:B,ph:z,Engine:xt}}

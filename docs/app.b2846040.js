var Tu=0,ac=1,Eu=2;var Nh=0,Oh=1,Au=2,gi=3,Ni=0,An=1,yi=2;var Ii=0,Ps=1,ra=2,oc=3,lc=4,Cu=5,qi=100,Ru=101,Pu=102,cc=103,hc=104,ku=200,Lu=201,Iu=202,Uu=203,zo=204,Vo=205,Du=206,Nu=207,Ou=208,Fu=209,Bu=210,zu=211,Vu=212,Gu=213,Hu=214,Wu=0,Xu=1,qu=2,aa=3,$u=4,Yu=5,ju=6,Zu=7,Rl=0,Ju=1,Ku=2,Ui=0,Qu=1,ef=2,tf=3,nf=4,sf=5,rf=6;var Fh=300,Is=301,Us=302,Go=303,Ho=304,Ba=306,$n=1e3,Xn=1001,Wo=1002,pn=1003,uc=1004;var so=1005;var On=1006,af=1007;var lr=1008;var Di=1009,of=1010,lf=1011,Pl=1012,Bh=1013,ki=1014,Li=1015,cr=1016,zh=1017,Vh=1018,Yi=1020,cf=1021,qn=1023,hf=1024,uf=1025,ji=1026,Ds=1027,ff=1028,Gh=1029,df=1030,Hh=1031,Wh=1033,ro=33776,ao=33777,oo=33778,lo=33779,fc=35840,dc=35841,pc=35842,mc=35843,Xh=36196,gc=37492,yc=37496,_c=37808,xc=37809,vc=37810,bc=37811,Mc=37812,Sc=37813,wc=37814,Tc=37815,Ec=37816,Ac=37817,Cc=37818,Rc=37819,Pc=37820,kc=37821,co=36492,Lc=36494,Ic=36495,pf=36283,Uc=36284,Dc=36285,Nc=36286;var oa=2300,la=2301,ho=2302,Oc=2400,Fc=2401,Bc=2402;var qh=3e3,Zi=3001,mf=3200,gf=3201,kl=0,yf=1,Fn="",Xt="srgb",xi="srgb-linear",Ll="display-p3",za="display-p3-linear",ca="linear",Ft="srgb",ha="rec709",ua="p3";var cs=7680;var zc=519,_f=512,xf=513,vf=514,$h=515,bf=516,Mf=517,Sf=518,wf=519,Vc=35044;var Gc="300 es",Xo=1035,_i=2e3,fa=2001,Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,qo=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function ln(n,e,t){return Math.max(e,Math.min(t,n))}function Tf(n,e){return(n%e+e)%e}function fo(n,e,t){return(1-t)*n+t*e}function Hc(n){return(n&n-1)===0&&n!==0}function $o(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function En(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ke=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class n{constructor(e,t,i,s,r,a,o,h,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,h,u)}set(e,t,i,s,r,a,o,h,u){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=h,d[6]=i,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],h=i[6],u=i[1],d=i[4],y=i[7],_=i[2],b=i[5],E=i[8],R=s[0],v=s[3],x=s[6],M=s[1],A=s[4],D=s[7],F=s[2],z=s[5],V=s[8];return r[0]=a*R+o*M+h*F,r[3]=a*v+o*A+h*z,r[6]=a*x+o*D+h*V,r[1]=u*R+d*M+y*F,r[4]=u*v+d*A+y*z,r[7]=u*x+d*D+y*V,r[2]=_*R+b*M+E*F,r[5]=_*v+b*A+E*z,r[8]=_*x+b*D+E*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],d=e[8];return t*a*d-t*o*u-i*r*d+i*o*h+s*r*u-s*a*h}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],d=e[8],y=d*a-o*u,_=o*h-d*r,b=u*r-a*h,E=t*y+i*_+s*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=y*R,e[1]=(s*u-d*i)*R,e[2]=(o*i-s*a)*R,e[3]=_*R,e[4]=(d*t-s*h)*R,e[5]=(s*r-o*t)*R,e[6]=b*R,e[7]=(i*h-u*t)*R,e[8]=(a*t-i*r)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let h=Math.cos(r),u=Math.sin(r);return this.set(i*h,i*u,-i*(h*a+u*o)+a+e,-s*u,s*h,-s*(-u*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(po.makeScale(e,t)),this}rotate(e){return this.premultiply(po.makeRotation(-e)),this}translate(e,t){return this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},po=new xt;function Yh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ef(){let n=hr("canvas");return n.style.display="block",n}var Wc={};function ir(n){n in Wc||(Wc[n]=!0,console.warn(n))}var Xc=new xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qc=new xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Lr={[xi]:{transfer:ca,primaries:ha,toReference:n=>n,fromReference:n=>n},[Xt]:{transfer:Ft,primaries:ha,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[za]:{transfer:ca,primaries:ua,toReference:n=>n.applyMatrix3(qc),fromReference:n=>n.applyMatrix3(Xc)},[Ll]:{transfer:Ft,primaries:ua,toReference:n=>n.convertSRGBToLinear().applyMatrix3(qc),fromReference:n=>n.applyMatrix3(Xc).convertLinearToSRGB()}},Af=new Set([xi,za]),Rt={enabled:!0,_workingColorSpace:xi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Af.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Lr[e].toReference,s=Lr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Lr[n].primaries},getTransfer:function(n){return n===Fn?ca:Lr[n].transfer}};function ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hs,da=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hs===void 0&&(hs=hr("canvas")),hs.width=e.width,hs.height=e.height;let i=hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ks(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ks(t[i]/255)*255):t[i]=ks(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cf=0,pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Gs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(go(s[a].image)):r.push(go(s[a]))}else r=go(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function go(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?da.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rf=0,Ln=class n extends Oi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xn,s=Xn,r=On,a=lr,o=qn,h=Di,u=n.DEFAULT_ANISOTROPY,d=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Gs(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(ir("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===Zi?Xt:Fn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ir("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Xt?Zi:qh}set encoding(e){ir("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Zi?Xt:Fn}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Fh;Ln.DEFAULT_ANISOTROPY=1;var qt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,h=e.elements,u=h[0],d=h[4],y=h[8],_=h[1],b=h[5],E=h[9],R=h[2],v=h[6],x=h[10];if(Math.abs(d-_)<.01&&Math.abs(y-R)<.01&&Math.abs(E-v)<.01){if(Math.abs(d+_)<.1&&Math.abs(y+R)<.1&&Math.abs(E+v)<.1&&Math.abs(u+b+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(u+1)/2,D=(b+1)/2,F=(x+1)/2,z=(d+_)/4,V=(y+R)/4,J=(E+v)/4;return A>D&&A>F?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=z/i,r=V/i):D>F?D<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),i=z/s,r=J/s):F<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),i=V/r,s=J/r),this.set(i,s,r,t),this}let M=Math.sqrt((v-E)*(v-E)+(y-R)*(y-R)+(_-d)*(_-d));return Math.abs(M)<.001&&(M=1),this.x=(v-E)/M,this.y=(y-R)/M,this.z=(_-d)/M,this.w=Math.acos((u+b+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends Oi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(ir("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Zi?Xt:Fn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Yo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ma=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jo=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let h=i[s+0],u=i[s+1],d=i[s+2],y=i[s+3],_=r[a+0],b=r[a+1],E=r[a+2],R=r[a+3];if(o===0){e[t+0]=h,e[t+1]=u,e[t+2]=d,e[t+3]=y;return}if(o===1){e[t+0]=_,e[t+1]=b,e[t+2]=E,e[t+3]=R;return}if(y!==R||h!==_||u!==b||d!==E){let v=1-o,x=h*_+u*b+d*E+y*R,M=x>=0?1:-1,A=1-x*x;if(A>Number.EPSILON){let F=Math.sqrt(A),z=Math.atan2(F,x*M);v=Math.sin(v*z)/F,o=Math.sin(o*z)/F}let D=o*M;if(h=h*v+_*D,u=u*v+b*D,d=d*v+E*D,y=y*v+R*D,v===1-o){let F=1/Math.sqrt(h*h+u*u+d*d+y*y);h*=F,u*=F,d*=F,y*=F}}e[t]=h,e[t+1]=u,e[t+2]=d,e[t+3]=y}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],h=i[s+1],u=i[s+2],d=i[s+3],y=r[a],_=r[a+1],b=r[a+2],E=r[a+3];return e[t]=o*E+d*y+h*b-u*_,e[t+1]=h*E+d*_+u*y-o*b,e[t+2]=u*E+d*b+o*_-h*y,e[t+3]=d*E-o*y-h*_-u*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,u=o(i/2),d=o(s/2),y=o(r/2),_=h(i/2),b=h(s/2),E=h(r/2);switch(a){case"XYZ":this._x=_*d*y+u*b*E,this._y=u*b*y-_*d*E,this._z=u*d*E+_*b*y,this._w=u*d*y-_*b*E;break;case"YXZ":this._x=_*d*y+u*b*E,this._y=u*b*y-_*d*E,this._z=u*d*E-_*b*y,this._w=u*d*y+_*b*E;break;case"ZXY":this._x=_*d*y-u*b*E,this._y=u*b*y+_*d*E,this._z=u*d*E+_*b*y,this._w=u*d*y-_*b*E;break;case"ZYX":this._x=_*d*y-u*b*E,this._y=u*b*y+_*d*E,this._z=u*d*E-_*b*y,this._w=u*d*y+_*b*E;break;case"YZX":this._x=_*d*y+u*b*E,this._y=u*b*y+_*d*E,this._z=u*d*E-_*b*y,this._w=u*d*y-_*b*E;break;case"XZY":this._x=_*d*y-u*b*E,this._y=u*b*y-_*d*E,this._z=u*d*E+_*b*y,this._w=u*d*y+_*b*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],u=t[2],d=t[6],y=t[10],_=i+o+y;if(_>0){let b=.5/Math.sqrt(_+1);this._w=.25/b,this._x=(d-h)*b,this._y=(r-u)*b,this._z=(a-s)*b}else if(i>o&&i>y){let b=2*Math.sqrt(1+i-o-y);this._w=(d-h)/b,this._x=.25*b,this._y=(s+a)/b,this._z=(r+u)/b}else if(o>y){let b=2*Math.sqrt(1+o-i-y);this._w=(r-u)/b,this._x=(s+a)/b,this._y=.25*b,this._z=(h+d)/b}else{let b=2*Math.sqrt(1+y-i-o);this._w=(a-s)/b,this._x=(r+u)/b,this._y=(h+d)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,u=t._z,d=t._w;return this._x=i*d+a*o+s*u-r*h,this._y=s*d+a*h+r*o-i*u,this._z=r*d+a*u+i*h-s*o,this._w=a*d-i*o-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let b=1-t;return this._w=b*a+t*this._w,this._x=b*i+t*this._x,this._y=b*s+t*this._y,this._z=b*r+t*this._z,this.normalize(),this}let u=Math.sqrt(h),d=Math.atan2(u,o),y=Math.sin((1-t)*d)/u,_=Math.sin(t*d)/u;return this._w=a*y+this._w*_,this._x=i*y+this._x*_,this._y=s*y+this._y*_,this._z=r*y+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ee=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,u=2*(a*s-o*i),d=2*(o*t-r*s),y=2*(r*i-a*t);return this.x=t+h*u+a*y-o*d,this.y=i+h*d+o*u-r*y,this.z=s+h*y+r*d-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-i*h,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new ee,$c=new Fi,bi=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),Ur.subVectors(this.max,Js),us.subVectors(e.a,Js),fs.subVectors(e.b,Js),ds.subVectors(e.c,Js),Ei.subVectors(fs,us),Ai.subVectors(ds,fs),Vi.subVectors(us,ds);let t=[0,-Ei.z,Ei.y,0,-Ai.z,Ai.y,0,-Vi.z,Vi.y,Ei.z,0,-Ei.x,Ai.z,0,-Ai.x,Vi.z,0,-Vi.x,-Ei.y,Ei.x,0,-Ai.y,Ai.x,0,-Vi.y,Vi.x,0];return!_o(t,us,fs,ds,Ur)||(t=[1,0,0,0,1,0,0,0,1],!_o(t,us,fs,ds,Ur))?!1:(Dr.crossVectors(Ei,Ai),t=[Dr.x,Dr.y,Dr.z],_o(t,us,fs,ds,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ui=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],Vn=new ee,Ir=new bi,us=new ee,fs=new ee,ds=new ee,Ei=new ee,Ai=new ee,Vi=new ee,Js=new ee,Ur=new ee,Dr=new ee,Gi=new ee;function _o(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Gi.fromArray(n,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),h=e.dot(Gi),u=t.dot(Gi),d=i.dot(Gi);if(Math.max(-Math.max(h,u,d),Math.min(h,u,d))>o)return!1}return!0}var Pf=new bi,Ks=new ee,xo=new ee,Ji=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ks,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(xo)),this.expandByPoint(Ks.copy(e.center).sub(xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new ee,vo=new ee,Nr=new ee,Ci=new ee,bo=new ee,Or=new ee,Mo=new ee,Zo=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vo.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Nr),o=Ci.dot(this.direction),h=-Ci.dot(Nr),u=Ci.lengthSq(),d=Math.abs(1-a*a),y,_,b,E;if(d>0)if(y=a*h-o,_=a*o-h,E=r*d,y>=0)if(_>=-E)if(_<=E){let R=1/d;y*=R,_*=R,b=y*(y+a*_+2*o)+_*(a*y+_+2*h)+u}else _=r,y=Math.max(0,-(a*_+o)),b=-y*y+_*(_+2*h)+u;else _=-r,y=Math.max(0,-(a*_+o)),b=-y*y+_*(_+2*h)+u;else _<=-E?(y=Math.max(0,-(-a*r+o)),_=y>0?-r:Math.min(Math.max(-r,-h),r),b=-y*y+_*(_+2*h)+u):_<=E?(y=0,_=Math.min(Math.max(-r,-h),r),b=_*(_+2*h)+u):(y=Math.max(0,-(a*r+o)),_=y>0?r:Math.min(Math.max(-r,-h),r),b=-y*y+_*(_+2*h)+u);else _=a>0?-r:r,y=Math.max(0,-(a*_+o)),b=-y*y+_*(_+2*h)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,y),s&&s.copy(vo).addScaledVector(Nr,_),b}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,h=i+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,h,u=1/this.direction.x,d=1/this.direction.y,y=1/this.direction.z,_=this.origin;return u>=0?(i=(e.min.x-_.x)*u,s=(e.max.x-_.x)*u):(i=(e.max.x-_.x)*u,s=(e.min.x-_.x)*u),d>=0?(r=(e.min.y-_.y)*d,a=(e.max.y-_.y)*d):(r=(e.max.y-_.y)*d,a=(e.min.y-_.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),y>=0?(o=(e.min.z-_.z)*y,h=(e.max.z-_.z)*y):(o=(e.max.z-_.z)*y,h=(e.min.z-_.z)*y),i>h||o>s)||((o>i||i!==i)&&(i=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,i,s,r){bo.subVectors(t,e),Or.subVectors(i,e),Mo.crossVectors(bo,Or);let a=this.direction.dot(Mo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,e);let h=o*this.direction.dot(Or.crossVectors(Ci,Or));if(h<0)return null;let u=o*this.direction.dot(bo.cross(Ci));if(u<0||h+u>a)return null;let d=-o*Ci.dot(Mo);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class n{constructor(e,t,i,s,r,a,o,h,u,d,y,_,b,E,R,v){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,h,u,d,y,_,b,E,R,v)}set(e,t,i,s,r,a,o,h,u,d,y,_,b,E,R,v){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=h,x[2]=u,x[6]=d,x[10]=y,x[14]=_,x[3]=b,x[7]=E,x[11]=R,x[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),h=Math.cos(s),u=Math.sin(s),d=Math.cos(r),y=Math.sin(r);if(e.order==="XYZ"){let _=a*d,b=a*y,E=o*d,R=o*y;t[0]=h*d,t[4]=-h*y,t[8]=u,t[1]=b+E*u,t[5]=_-R*u,t[9]=-o*h,t[2]=R-_*u,t[6]=E+b*u,t[10]=a*h}else if(e.order==="YXZ"){let _=h*d,b=h*y,E=u*d,R=u*y;t[0]=_+R*o,t[4]=E*o-b,t[8]=a*u,t[1]=a*y,t[5]=a*d,t[9]=-o,t[2]=b*o-E,t[6]=R+_*o,t[10]=a*h}else if(e.order==="ZXY"){let _=h*d,b=h*y,E=u*d,R=u*y;t[0]=_-R*o,t[4]=-a*y,t[8]=E+b*o,t[1]=b+E*o,t[5]=a*d,t[9]=R-_*o,t[2]=-a*u,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let _=a*d,b=a*y,E=o*d,R=o*y;t[0]=h*d,t[4]=E*u-b,t[8]=_*u+R,t[1]=h*y,t[5]=R*u+_,t[9]=b*u-E,t[2]=-u,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let _=a*h,b=a*u,E=o*h,R=o*u;t[0]=h*d,t[4]=R-_*y,t[8]=E*y+b,t[1]=y,t[5]=a*d,t[9]=-o*d,t[2]=-u*d,t[6]=b*y+E,t[10]=_-R*y}else if(e.order==="XZY"){let _=a*h,b=a*u,E=o*h,R=o*u;t[0]=h*d,t[4]=-y,t[8]=u*d,t[1]=_*y+R,t[5]=a*d,t[9]=b*y-E,t[2]=E*y-b,t[6]=o*d,t[10]=R*y+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kf,e,Lf)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ri.crossVectors(i,Pn),Ri.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ri.crossVectors(i,Pn)),Ri.normalize(),Fr.crossVectors(Pn,Ri),s[0]=Ri.x,s[4]=Fr.x,s[8]=Pn.x,s[1]=Ri.y,s[5]=Fr.y,s[9]=Pn.y,s[2]=Ri.z,s[6]=Fr.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],h=i[8],u=i[12],d=i[1],y=i[5],_=i[9],b=i[13],E=i[2],R=i[6],v=i[10],x=i[14],M=i[3],A=i[7],D=i[11],F=i[15],z=s[0],V=s[4],J=s[8],O=s[12],S=s[1],W=s[5],X=s[9],le=s[13],c=s[2],k=s[6],N=s[10],H=s[14],P=s[3],w=s[7],C=s[11],I=s[15];return r[0]=a*z+o*S+h*c+u*P,r[4]=a*V+o*W+h*k+u*w,r[8]=a*J+o*X+h*N+u*C,r[12]=a*O+o*le+h*H+u*I,r[1]=d*z+y*S+_*c+b*P,r[5]=d*V+y*W+_*k+b*w,r[9]=d*J+y*X+_*N+b*C,r[13]=d*O+y*le+_*H+b*I,r[2]=E*z+R*S+v*c+x*P,r[6]=E*V+R*W+v*k+x*w,r[10]=E*J+R*X+v*N+x*C,r[14]=E*O+R*le+v*H+x*I,r[3]=M*z+A*S+D*c+F*P,r[7]=M*V+A*W+D*k+F*w,r[11]=M*J+A*X+D*N+F*C,r[15]=M*O+A*le+D*H+F*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],u=e[13],d=e[2],y=e[6],_=e[10],b=e[14],E=e[3],R=e[7],v=e[11],x=e[15];return E*(+r*h*y-s*u*y-r*o*_+i*u*_+s*o*b-i*h*b)+R*(+t*h*b-t*u*_+r*a*_-s*a*b+s*u*d-r*h*d)+v*(+t*u*y-t*o*b-r*a*y+i*a*b+r*o*d-i*u*d)+x*(-s*o*d-t*h*y+t*o*_+s*a*y-i*a*_+i*h*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],d=e[8],y=e[9],_=e[10],b=e[11],E=e[12],R=e[13],v=e[14],x=e[15],M=y*v*u-R*_*u+R*h*b-o*v*b-y*h*x+o*_*x,A=E*_*u-d*v*u-E*h*b+a*v*b+d*h*x-a*_*x,D=d*R*u-E*y*u+E*o*b-a*R*b-d*o*x+a*y*x,F=E*y*h-d*R*h-E*o*_+a*R*_+d*o*v-a*y*v,z=t*M+i*A+s*D+r*F;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return e[0]=M*V,e[1]=(R*_*r-y*v*r-R*s*b+i*v*b+y*s*x-i*_*x)*V,e[2]=(o*v*r-R*h*r+R*s*u-i*v*u-o*s*x+i*h*x)*V,e[3]=(y*h*r-o*_*r-y*s*u+i*_*u+o*s*b-i*h*b)*V,e[4]=A*V,e[5]=(d*v*r-E*_*r+E*s*b-t*v*b-d*s*x+t*_*x)*V,e[6]=(E*h*r-a*v*r-E*s*u+t*v*u+a*s*x-t*h*x)*V,e[7]=(a*_*r-d*h*r+d*s*u-t*_*u-a*s*b+t*h*b)*V,e[8]=D*V,e[9]=(E*y*r-d*R*r-E*i*b+t*R*b+d*i*x-t*y*x)*V,e[10]=(a*R*r-E*o*r+E*i*u-t*R*u-a*i*x+t*o*x)*V,e[11]=(d*o*r-a*y*r-d*i*u+t*y*u+a*i*b-t*o*b)*V,e[12]=F*V,e[13]=(d*R*s-E*y*s+E*i*_-t*R*_-d*i*v+t*y*v)*V,e[14]=(E*o*s-a*R*s-E*i*h+t*R*h+a*i*v-t*o*v)*V,e[15]=(a*y*s-d*o*s+d*i*h-t*y*h-a*i*_+t*o*_)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,h=e.z,u=r*a,d=r*o;return this.set(u*a+i,u*o-s*h,u*h+s*o,0,u*o+s*h,d*o+i,d*h-s*a,0,u*h-s*o,d*h+s*a,r*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,u=r+r,d=a+a,y=o+o,_=r*u,b=r*d,E=r*y,R=a*d,v=a*y,x=o*y,M=h*u,A=h*d,D=h*y,F=i.x,z=i.y,V=i.z;return s[0]=(1-(R+x))*F,s[1]=(b+D)*F,s[2]=(E-A)*F,s[3]=0,s[4]=(b-D)*z,s[5]=(1-(_+x))*z,s[6]=(v+M)*z,s[7]=0,s[8]=(E+A)*V,s[9]=(v-M)*V,s[10]=(1-(_+R))*V,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),o=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let u=1/r,d=1/a,y=1/o;return Gn.elements[0]*=u,Gn.elements[1]*=u,Gn.elements[2]*=u,Gn.elements[4]*=d,Gn.elements[5]*=d,Gn.elements[6]*=d,Gn.elements[8]*=y,Gn.elements[9]*=y,Gn.elements[10]*=y,t.setFromRotationMatrix(Gn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=_i){let h=this.elements,u=2*r/(t-e),d=2*r/(i-s),y=(t+e)/(t-e),_=(i+s)/(i-s),b,E;if(o===_i)b=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(o===fa)b=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=y,h[12]=0,h[1]=0,h[5]=d,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=b,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=_i){let h=this.elements,u=1/(t-e),d=1/(i-s),y=1/(a-r),_=(t+e)*u,b=(i+s)*d,E,R;if(o===_i)E=(a+r)*y,R=-2*y;else if(o===fa)E=r*y,R=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-_,h[1]=0,h[5]=2*d,h[9]=0,h[13]=-b,h[2]=0,h[6]=0,h[10]=R,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ps=new ee,Gn=new Yt,kf=new ee(0,0,0),Lf=new ee(1,1,1),Ri=new ee,Fr=new ee,Pn=new ee,Yc=new Yt,jc=new Fi,ga=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],u=s[5],d=s[9],y=s[2],_=s[6],b=s[10];switch(t){case"XYZ":this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,b),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(_,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,b),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-y,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-y,b),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-ln(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(_,b),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ln(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-y,r)):(this._x=0,this._y=Math.atan2(o,b));break;case"XZY":this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ga.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},If=0,Zc=new ee,ms=new Fi,di=new Yt,Br=new ee,Qs=new ee,Uf=new ee,Df=new Fi,Jc=new ee(1,0,0),Kc=new ee(0,1,0),Qc=new ee(0,0,1),Nf={type:"added"},Of={type:"removed"},mn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ee,t=new ga,i=new Fi,s=new ee(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new xt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Br.copy(e):Br.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Qs,Br,this.up):di.lookAt(Br,Qs,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(di),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Nf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Of)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let y=h[u];r(e.shapes,y)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,u=this.material.length;h<u;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),u=a(e.textures),d=a(e.images),y=a(e.shapes),_=a(e.skeletons),b=a(e.animations),E=a(e.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),y.length>0&&(i.shapes=y),_.length>0&&(i.skeletons=_),b.length>0&&(i.animations=b),E.length>0&&(i.nodes=E)}return i.object=s,i;function a(o){let h=[];for(let u in o){let d=o[u];delete d.metadata,h.push(d)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};mn.DEFAULT_UP=new ee(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new ee,pi=new ee,So=new ee,mi=new ee,gs=new ee,ys=new ee,eh=new ee,wo=new ee,To=new ee,Eo=new ee,zr=!1,Es=class n{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hn.subVectors(s,t),pi.subVectors(i,t),So.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(pi),h=Hn.dot(So),u=pi.dot(pi),d=pi.dot(So),y=a*u-o*o;if(y===0)return r.set(0,0,0),null;let _=1/y,b=(u*h-o*d)*_,E=(a*d-o*h)*_;return r.set(1-b-E,E,b)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getUV(e,t,i,s,r,a,o,h){return zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zr=!0),this.getInterpolation(e,t,i,s,r,a,o,h)}static getInterpolation(e,t,i,s,r,a,o,h){return this.getBarycoord(e,t,i,s,mi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,mi.x),h.addScaledVector(a,mi.y),h.addScaledVector(o,mi.z),h)}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),pi.subVectors(e,t),Hn.cross(pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Hn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zr=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,i),ys.subVectors(r,i),wo.subVectors(e,i);let h=gs.dot(wo),u=ys.dot(wo);if(h<=0&&u<=0)return t.copy(i);To.subVectors(e,s);let d=gs.dot(To),y=ys.dot(To);if(d>=0&&y<=d)return t.copy(s);let _=h*y-d*u;if(_<=0&&h>=0&&d<=0)return a=h/(h-d),t.copy(i).addScaledVector(gs,a);Eo.subVectors(e,r);let b=gs.dot(Eo),E=ys.dot(Eo);if(E>=0&&b<=E)return t.copy(r);let R=b*u-h*E;if(R<=0&&u>=0&&E<=0)return o=u/(u-E),t.copy(i).addScaledVector(ys,o);let v=d*E-b*y;if(v<=0&&y-d>=0&&b-E>=0)return eh.subVectors(r,s),o=(y-d)/(y-d+(b-E)),t.copy(s).addScaledVector(eh,o);let x=1/(v+R+_);return a=R*x,o=_*x,t.copy(i).addScaledVector(gs,a).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Ao(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Rt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Rt.workingColorSpace){if(e=Tf(e,1),t=ln(t,0,1),i=ln(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ao(a,r,e+1/3),this.g=Ao(a,r,e),this.b=Ao(a,r,e-1/3)}return Rt.toWorkingColorSpace(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=jh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Rt.fromWorkingColorSpace(vn.copy(this),e),Math.round(ln(vn.r*255,0,255))*65536+Math.round(ln(vn.g*255,0,255))*256+Math.round(ln(vn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(vn.copy(this),t);let i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),h,u,d=(o+a)/2;if(o===a)h=0,u=0;else{let y=a-o;switch(u=d<=.5?y/(a+o):y/(2-a-o),a){case i:h=(s-r)/y+(s<r?6:0);break;case s:h=(r-i)/y+2;break;case r:h=(i-s)/y+4;break}h/=6}return e.h=h,e.s=u,e.l=d,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Xt){Rt.fromWorkingColorSpace(vn.copy(this),e);let t=vn.r,i=vn.g,s=vn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Vr);let i=fo(Pi.h,Vr.h,t),s=fo(Pi.s,Vr.s,t),r=fo(Pi.l,Vr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ke;Ke.NAMES=jh;var Ff=0,Mi=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Ps,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vo,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zo&&(i.blendSrc=this.blendSrc),this.blendDst!==Vo&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==aa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kt=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new ee,Gr=new ke,bn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=En(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vc&&(e.usage=this.usage),e}};var _a=class extends bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xa=class extends bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Tt=class extends bn{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Bf=0,Nn=new Yt,Co=new mn,_s=new ee,kn=new bi,er=new bi,on=new ee,gn=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?xa:_a)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new xt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,i){return Nn.makeTranslation(e,t,i),this.applyMatrix4(Nn),this}scale(e,t,i){return Nn.makeScale(e,t,i),this.applyMatrix4(Nn),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Tt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new ee,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(kn.min,er.min),kn.expandByPoint(on),on.addVectors(kn.max,er.max),kn.expandByPoint(on)):(kn.expandByPoint(er.min),kn.expandByPoint(er.max))}kn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)on.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(on));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],h=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)on.fromBufferAttribute(o,u),h&&(_s.fromBufferAttribute(e,u),on.add(_s)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*o),4));let h=this.getAttribute("tangent").array,u=[],d=[];for(let S=0;S<o;S++)u[S]=new ee,d[S]=new ee;let y=new ee,_=new ee,b=new ee,E=new ke,R=new ke,v=new ke,x=new ee,M=new ee;function A(S,W,X){y.fromArray(s,S*3),_.fromArray(s,W*3),b.fromArray(s,X*3),E.fromArray(a,S*2),R.fromArray(a,W*2),v.fromArray(a,X*2),_.sub(y),b.sub(y),R.sub(E),v.sub(E);let le=1/(R.x*v.y-v.x*R.y);isFinite(le)&&(x.copy(_).multiplyScalar(v.y).addScaledVector(b,-R.y).multiplyScalar(le),M.copy(b).multiplyScalar(R.x).addScaledVector(_,-v.x).multiplyScalar(le),u[S].add(x),u[W].add(x),u[X].add(x),d[S].add(M),d[W].add(M),d[X].add(M))}let D=this.groups;D.length===0&&(D=[{start:0,count:i.length}]);for(let S=0,W=D.length;S<W;++S){let X=D[S],le=X.start,c=X.count;for(let k=le,N=le+c;k<N;k+=3)A(i[k+0],i[k+1],i[k+2])}let F=new ee,z=new ee,V=new ee,J=new ee;function O(S){V.fromArray(r,S*3),J.copy(V);let W=u[S];F.copy(W),F.sub(V.multiplyScalar(V.dot(W))).normalize(),z.crossVectors(J,W);let le=z.dot(d[S])<0?-1:1;h[S*4]=F.x,h[S*4+1]=F.y,h[S*4+2]=F.z,h[S*4+3]=le}for(let S=0,W=D.length;S<W;++S){let X=D[S],le=X.start,c=X.count;for(let k=le,N=le+c;k<N;k+=3)O(i[k+0]),O(i[k+1]),O(i[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let _=0,b=i.count;_<b;_++)i.setXYZ(_,0,0,0);let s=new ee,r=new ee,a=new ee,o=new ee,h=new ee,u=new ee,d=new ee,y=new ee;if(e)for(let _=0,b=e.count;_<b;_+=3){let E=e.getX(_+0),R=e.getX(_+1),v=e.getX(_+2);s.fromBufferAttribute(t,E),r.fromBufferAttribute(t,R),a.fromBufferAttribute(t,v),d.subVectors(a,r),y.subVectors(s,r),d.cross(y),o.fromBufferAttribute(i,E),h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,v),o.add(d),h.add(d),u.add(d),i.setXYZ(E,o.x,o.y,o.z),i.setXYZ(R,h.x,h.y,h.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let _=0,b=t.count;_<b;_+=3)s.fromBufferAttribute(t,_+0),r.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),d.subVectors(a,r),y.subVectors(s,r),d.cross(y),i.setXYZ(_+0,d.x,d.y,d.z),i.setXYZ(_+1,d.x,d.y,d.z),i.setXYZ(_+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,h){let u=o.array,d=o.itemSize,y=o.normalized,_=new u.constructor(h.length*d),b=0,E=0;for(let R=0,v=h.length;R<v;R++){o.isInterleavedBufferAttribute?b=h[R]*o.data.stride+o.offset:b=h[R]*d;for(let x=0;x<d;x++)_[E++]=u[b++]}return new bn(_,d,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let h=s[o],u=e(h,i);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let h=[],u=r[o];for(let d=0,y=u.length;d<y;d++){let _=u[d],b=e(_,i);h.push(b)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let h in i){let u=i[h];e.data.attributes[h]=u.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let y=0,_=u.length;y<_;y++){let b=u[y];d.push(b.toJSON(e.data))}d.length>0&&(s[h]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let d=s[u];this.setAttribute(u,d.clone(t))}let r=e.morphAttributes;for(let u in r){let d=[],y=r[u];for(let _=0,b=y.length;_<b;_++)d.push(y[_].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,d=a.length;u<d;u++){let y=a[u];this.addGroup(y.start,y.count,y.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new Yt,Hi=new Zo,Hr=new Ji,nh=new ee,xs=new ee,vs=new ee,bs=new ee,Ro=new ee,Wr=new ee,Xr=new ke,qr=new ke,$r=new ke,ih=new ee,sh=new ee,rh=new ee,Yr=new ee,jr=new ee,Gt=class extends mn{constructor(e=new gn,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wr.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let d=o[h],y=r[h];d!==0&&(Ro.fromBufferAttribute(y,e),a?Wr.addScaledVector(Ro,d):Wr.addScaledVector(Ro.sub(t),d))}t.add(Wr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(Hr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Hr,nh)===null||Hi.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(th),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,y=r.attributes.normal,_=r.groups,b=r.drawRange;if(o!==null)if(Array.isArray(a))for(let E=0,R=_.length;E<R;E++){let v=_[E],x=a[v.materialIndex],M=Math.max(v.start,b.start),A=Math.min(o.count,Math.min(v.start+v.count,b.start+b.count));for(let D=M,F=A;D<F;D+=3){let z=o.getX(D),V=o.getX(D+1),J=o.getX(D+2);s=Zr(this,x,e,i,u,d,y,z,V,J),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let E=Math.max(0,b.start),R=Math.min(o.count,b.start+b.count);for(let v=E,x=R;v<x;v+=3){let M=o.getX(v),A=o.getX(v+1),D=o.getX(v+2);s=Zr(this,a,e,i,u,d,y,M,A,D),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let E=0,R=_.length;E<R;E++){let v=_[E],x=a[v.materialIndex],M=Math.max(v.start,b.start),A=Math.min(h.count,Math.min(v.start+v.count,b.start+b.count));for(let D=M,F=A;D<F;D+=3){let z=D,V=D+1,J=D+2;s=Zr(this,x,e,i,u,d,y,z,V,J),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let E=Math.max(0,b.start),R=Math.min(h.count,b.start+b.count);for(let v=E,x=R;v<x;v+=3){let M=v,A=v+1,D=v+2;s=Zr(this,a,e,i,u,d,y,M,A,D),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function zf(n,e,t,i,s,r,a,o){let h;if(e.side===An?h=i.intersectTriangle(a,r,s,!0,o):h=i.intersectTriangle(s,r,a,e.side===Ni,o),h===null)return null;jr.copy(o),jr.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(jr);return u<t.near||u>t.far?null:{distance:u,point:jr.clone(),object:n}}function Zr(n,e,t,i,s,r,a,o,h,u){n.getVertexPosition(o,xs),n.getVertexPosition(h,vs),n.getVertexPosition(u,bs);let d=zf(n,e,t,i,xs,vs,bs,Yr);if(d){s&&(Xr.fromBufferAttribute(s,o),qr.fromBufferAttribute(s,h),$r.fromBufferAttribute(s,u),d.uv=Es.getInterpolation(Yr,xs,vs,bs,Xr,qr,$r,new ke)),r&&(Xr.fromBufferAttribute(r,o),qr.fromBufferAttribute(r,h),$r.fromBufferAttribute(r,u),d.uv1=Es.getInterpolation(Yr,xs,vs,bs,Xr,qr,$r,new ke),d.uv2=d.uv1),a&&(ih.fromBufferAttribute(a,o),sh.fromBufferAttribute(a,h),rh.fromBufferAttribute(a,u),d.normal=Es.getInterpolation(Yr,xs,vs,bs,ih,sh,rh,new ee),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let y={a:o,b:h,c:u,normal:new ee,materialIndex:0};Es.getNormal(xs,vs,bs,y.normal),d.face=y}return d}var ni=class n extends gn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],y=[],_=0,b=0;E("z","y","x",-1,-1,i,t,e,a,r,0),E("z","y","x",1,-1,i,t,-e,a,r,1),E("x","z","y",1,1,e,i,t,s,a,2),E("x","z","y",1,-1,e,i,-t,s,a,3),E("x","y","z",1,-1,e,t,i,s,r,4),E("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(y,2));function E(R,v,x,M,A,D,F,z,V,J,O){let S=D/V,W=F/J,X=D/2,le=F/2,c=z/2,k=V+1,N=J+1,H=0,P=0,w=new ee;for(let C=0;C<N;C++){let I=C*W-le;for(let Q=0;Q<k;Q++){let q=Q*S-X;w[R]=q*M,w[v]=I*A,w[x]=c,u.push(w.x,w.y,w.z),w[R]=0,w[v]=0,w[x]=z>0?1:-1,d.push(w.x,w.y,w.z),y.push(Q/V),y.push(1-C/J),H+=1}}for(let C=0;C<J;C++)for(let I=0;I<V;I++){let Q=_+I+k*C,q=_+I+k*(C+1),te=_+(I+1)+k*(C+1),se=_+(I+1)+k*C;h.push(Q,q,se),h.push(q,te,se),P+=6}o.addGroup(b,P,O),b+=P,_+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=Ns(n[t]);for(let s in i)e[s]=i[s]}return e}function Vf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zh(n){return n.getRenderTarget()===null?n.outputColorSpace:Rt.workingColorSpace}var Gf={clone:Ns,merge:Sn},Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=Vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},va=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wn=class extends va{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*i/u,s*=a.width/h,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,Ss=1,Jo=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Ms,Ss,e,t);s.layers=this.layers,this.add(s);let r=new wn(Ms,Ss,e,t);r.layers=this.layers,this.add(r);let a=new wn(Ms,Ss,e,t);a.layers=this.layers,this.add(a);let o=new wn(Ms,Ss,e,t);o.layers=this.layers,this.add(o);let h=new wn(Ms,Ss,e,t);h.layers=this.layers,this.add(h);let u=new wn(Ms,Ss,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,h]=t;for(let u of t)this.remove(u);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,u,d]=this.children,y=e.getRenderTarget(),_=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;let R=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,h),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=R,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(y,_,b),e.xr.enabled=E,i.texture.needsPMREMUpdate=!0}},ba=class extends Ln{constructor(e,t,i,s,r,a,o,h,u,d){e=e!==void 0?e:[],t=t!==void 0?t:Is,super(e,t,i,s,r,a,o,h,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(ir("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Zi?Xt:Fn),this.texture=new ba(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:On}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Ii});r.uniforms.tEquirect.value=t;let a=new Gt(s,r),o=t.minFilter;return t.minFilter===lr&&(t.minFilter=On),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Po=new ee,Xf=new ee,qf=new xt,Wn=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Po.subVectors(i,t).cross(Xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Po),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qf.getNormalMatrix(e),s=this.coplanarPoint(Po).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Ji,Jr=new ee,ur=class{constructor(e=new Wn,t=new Wn,i=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],h=s[3],u=s[4],d=s[5],y=s[6],_=s[7],b=s[8],E=s[9],R=s[10],v=s[11],x=s[12],M=s[13],A=s[14],D=s[15];if(i[0].setComponents(h-r,_-u,v-b,D-x).normalize(),i[1].setComponents(h+r,_+u,v+b,D+x).normalize(),i[2].setComponents(h+a,_+d,v+E,D+M).normalize(),i[3].setComponents(h-a,_-d,v-E,D-M).normalize(),i[4].setComponents(h-o,_-y,v-R,D-A).normalize(),t===_i)i[5].setComponents(h+o,_+y,v+R,D+A).normalize();else if(t===fa)i[5].setComponents(o,y,R,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jr.x=s.normal.x>0?e.max.x:e.min.x,Jr.y=s.normal.y>0?e.max.y:e.min.y,Jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $f(n,e){let t=e.isWebGL2,i=new WeakMap;function s(u,d){let y=u.array,_=u.usage,b=y.byteLength,E=n.createBuffer();n.bindBuffer(d,E),n.bufferData(d,y,_),u.onUploadCallback();let R;if(y instanceof Float32Array)R=n.FLOAT;else if(y instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(t)R=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else R=n.UNSIGNED_SHORT;else if(y instanceof Int16Array)R=n.SHORT;else if(y instanceof Uint32Array)R=n.UNSIGNED_INT;else if(y instanceof Int32Array)R=n.INT;else if(y instanceof Int8Array)R=n.BYTE;else if(y instanceof Uint8Array)R=n.UNSIGNED_BYTE;else if(y instanceof Uint8ClampedArray)R=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+y);return{buffer:E,type:R,bytesPerElement:y.BYTES_PER_ELEMENT,version:u.version,size:b}}function r(u,d,y){let _=d.array,b=d._updateRange,E=d.updateRanges;if(n.bindBuffer(y,u),b.count===-1&&E.length===0&&n.bufferSubData(y,0,_),E.length!==0){for(let R=0,v=E.length;R<v;R++){let x=E[R];t?n.bufferSubData(y,x.start*_.BYTES_PER_ELEMENT,_,x.start,x.count):n.bufferSubData(y,x.start*_.BYTES_PER_ELEMENT,_.subarray(x.start,x.start+x.count))}d.clearUpdateRanges()}b.count!==-1&&(t?n.bufferSubData(y,b.offset*_.BYTES_PER_ELEMENT,_,b.offset,b.count):n.bufferSubData(y,b.offset*_.BYTES_PER_ELEMENT,_.subarray(b.offset,b.offset+b.count)),b.count=-1),d.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),i.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=i.get(u);d&&(n.deleteBuffer(d.buffer),i.delete(u))}function h(u,d){if(u.isGLBufferAttribute){let _=i.get(u);(!_||_.version<u.version)&&i.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);let y=i.get(u);if(y===void 0)i.set(u,s(u,d));else if(y.version<u.version){if(y.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(y.buffer,u,d),y.version=u.version}}return{get:a,remove:o,update:h}}var Si=class n extends gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),h=Math.floor(s),u=o+1,d=h+1,y=e/o,_=t/h,b=[],E=[],R=[],v=[];for(let x=0;x<d;x++){let M=x*_-a;for(let A=0;A<u;A++){let D=A*y-r;E.push(D,-M,0),R.push(0,0,1),v.push(A/o),v.push(1-x/h)}}for(let x=0;x<h;x++)for(let M=0;M<o;M++){let A=M+u*x,D=M+u*(x+1),F=M+1+u*(x+1),z=M+1+u*x;b.push(A,D,z),b.push(D,F,z)}this.setIndex(b),this.setAttribute("position",new Tt(E,3)),this.setAttribute("normal",new Tt(R,3)),this.setAttribute("uv",new Tt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Yf=`#ifdef USE_ALPHAHASH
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
}`,yt={alphahash_fragment:Yf,alphahash_pars_fragment:jf,alphamap_fragment:Zf,alphamap_pars_fragment:Jf,alphatest_fragment:Kf,alphatest_pars_fragment:Qf,aomap_fragment:ed,aomap_pars_fragment:td,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:sd,beginnormal_vertex:rd,bsdfs:ad,iridescence_fragment:od,bumpmap_pars_fragment:ld,clipping_planes_fragment:cd,clipping_planes_pars_fragment:hd,clipping_planes_pars_vertex:ud,clipping_planes_vertex:fd,color_fragment:dd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:yd,cube_uv_reflection_fragment:_d,defaultnormal_vertex:xd,displacementmap_pars_vertex:vd,displacementmap_vertex:bd,emissivemap_fragment:Md,emissivemap_pars_fragment:Sd,colorspace_fragment:wd,colorspace_pars_fragment:Td,envmap_fragment:Ed,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Cd,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:Vd,envmap_vertex:Pd,fog_vertex:kd,fog_pars_vertex:Ld,fog_fragment:Id,fog_pars_fragment:Ud,gradientmap_pars_fragment:Dd,lightmap_fragment:Nd,lightmap_pars_fragment:Od,lights_lambert_fragment:Fd,lights_lambert_pars_fragment:Bd,lights_pars_begin:zd,lights_toon_fragment:Gd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Wd,lights_phong_pars_fragment:Xd,lights_physical_fragment:qd,lights_physical_pars_fragment:$d,lights_fragment_begin:Yd,lights_fragment_maps:jd,lights_fragment_end:Zd,logdepthbuf_fragment:Jd,logdepthbuf_pars_fragment:Kd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:ep,map_fragment:tp,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphcolor_vertex:op,morphnormal_vertex:lp,morphtarget_pars_vertex:cp,morphtarget_vertex:hp,normal_fragment_begin:up,normal_fragment_maps:fp,normal_pars_fragment:dp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:yp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:xp,iridescence_pars_fragment:vp,opaque_fragment:bp,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:wp,dithering_fragment:Tp,dithering_pars_fragment:Ep,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Pp,shadowmap_vertex:kp,shadowmask_pars_fragment:Lp,skinbase_vertex:Ip,skinning_pars_vertex:Up,skinning_vertex:Dp,skinnormal_vertex:Np,specularmap_fragment:Op,specularmap_pars_fragment:Fp,tonemapping_fragment:Bp,tonemapping_pars_fragment:zp,transmission_fragment:Vp,transmission_pars_fragment:Gp,uv_pars_fragment:Hp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:qp,background_vert:$p,background_frag:Yp,backgroundCube_vert:jp,backgroundCube_frag:Zp,cube_vert:Jp,cube_frag:Kp,depth_vert:Qp,depth_frag:em,distanceRGBA_vert:tm,distanceRGBA_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:am,meshbasic_vert:om,meshbasic_frag:lm,meshlambert_vert:cm,meshlambert_frag:hm,meshmatcap_vert:um,meshmatcap_frag:fm,meshnormal_vert:dm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:ym,meshphysical_frag:_m,meshtoon_vert:xm,meshtoon_frag:vm,points_vert:bm,points_frag:Mm,shadow_vert:Sm,shadow_frag:wm,sprite_vert:Tm,sprite_frag:Em},Ne={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},ti={basic:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ke(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Sn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Sn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ke(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Sn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Sn([Ne.points,Ne.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Sn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Sn([Ne.common,Ne.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Sn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Sn([Ne.sprite,Ne.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:Sn([Ne.common,Ne.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:Sn([Ne.lights,Ne.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};ti.physical={uniforms:Sn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Kr={r:0,b:0,g:0};function Am(n,e,t,i,s,r,a){let o=new Ke(0),h=r===!0?0:1,u,d,y=null,_=0,b=null;function E(v,x){let M=!1,A=x.isScene===!0?x.background:null;A&&A.isTexture&&(A=(x.backgroundBlurriness>0?t:e).get(A)),A===null?R(o,h):A&&A.isColor&&(R(A,1),M=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),A&&(A.isCubeTexture||A.mapping===Ba)?(d===void 0&&(d=new Gt(new ni(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Ns(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,z,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.toneMapped=Rt.getTransfer(A.colorSpace)!==Ft,(y!==A||_!==A.version||b!==n.toneMapping)&&(d.material.needsUpdate=!0,y=A,_=A.version,b=n.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(u===void 0&&(u=new Gt(new Si(2,2),new Yn({name:"BackgroundMaterial",uniforms:Ns(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=A,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=Rt.getTransfer(A.colorSpace)!==Ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),u.material.uniforms.uvTransform.value.copy(A.matrix),(y!==A||_!==A.version||b!==n.toneMapping)&&(u.material.needsUpdate=!0,y=A,_=A.version,b=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null))}function R(v,x){v.getRGB(Kr,Zh(n)),i.buffers.color.setClear(Kr.r,Kr.g,Kr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),h=x,R(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,R(o,h)},render:E}}function Cm(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},h=v(null),u=h,d=!1;function y(c,k,N,H,P){let w=!1;if(a){let C=R(H,N,k);u!==C&&(u=C,b(u.object)),w=x(c,H,N,P),w&&M(c,H,N,P)}else{let C=k.wireframe===!0;(u.geometry!==H.id||u.program!==N.id||u.wireframe!==C)&&(u.geometry=H.id,u.program=N.id,u.wireframe=C,w=!0)}P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(w||d)&&(d=!1,J(c,k,N,H),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function _(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function b(c){return i.isWebGL2?n.bindVertexArray(c):r.bindVertexArrayOES(c)}function E(c){return i.isWebGL2?n.deleteVertexArray(c):r.deleteVertexArrayOES(c)}function R(c,k,N){let H=N.wireframe===!0,P=o[c.id];P===void 0&&(P={},o[c.id]=P);let w=P[k.id];w===void 0&&(w={},P[k.id]=w);let C=w[H];return C===void 0&&(C=v(_()),w[H]=C),C}function v(c){let k=[],N=[],H=[];for(let P=0;P<s;P++)k[P]=0,N[P]=0,H[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:H,object:c,attributes:{},index:null}}function x(c,k,N,H){let P=u.attributes,w=k.attributes,C=0,I=N.getAttributes();for(let Q in I)if(I[Q].location>=0){let te=P[Q],se=w[Q];if(se===void 0&&(Q==="instanceMatrix"&&c.instanceMatrix&&(se=c.instanceMatrix),Q==="instanceColor"&&c.instanceColor&&(se=c.instanceColor)),te===void 0||te.attribute!==se||se&&te.data!==se.data)return!0;C++}return u.attributesNum!==C||u.index!==H}function M(c,k,N,H){let P={},w=k.attributes,C=0,I=N.getAttributes();for(let Q in I)if(I[Q].location>=0){let te=w[Q];te===void 0&&(Q==="instanceMatrix"&&c.instanceMatrix&&(te=c.instanceMatrix),Q==="instanceColor"&&c.instanceColor&&(te=c.instanceColor));let se={};se.attribute=te,te&&te.data&&(se.data=te.data),P[Q]=se,C++}u.attributes=P,u.attributesNum=C,u.index=H}function A(){let c=u.newAttributes;for(let k=0,N=c.length;k<N;k++)c[k]=0}function D(c){F(c,0)}function F(c,k){let N=u.newAttributes,H=u.enabledAttributes,P=u.attributeDivisors;N[c]=1,H[c]===0&&(n.enableVertexAttribArray(c),H[c]=1),P[c]!==k&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](c,k),P[c]=k)}function z(){let c=u.newAttributes,k=u.enabledAttributes;for(let N=0,H=k.length;N<H;N++)k[N]!==c[N]&&(n.disableVertexAttribArray(N),k[N]=0)}function V(c,k,N,H,P,w,C){C===!0?n.vertexAttribIPointer(c,k,N,P,w):n.vertexAttribPointer(c,k,N,H,P,w)}function J(c,k,N,H){if(i.isWebGL2===!1&&(c.isInstancedMesh||H.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;A();let P=H.attributes,w=N.getAttributes(),C=k.defaultAttributeValues;for(let I in w){let Q=w[I];if(Q.location>=0){let q=P[I];if(q===void 0&&(I==="instanceMatrix"&&c.instanceMatrix&&(q=c.instanceMatrix),I==="instanceColor"&&c.instanceColor&&(q=c.instanceColor)),q!==void 0){let te=q.normalized,se=q.itemSize,ye=t.get(q);if(ye===void 0)continue;let Te=ye.buffer,Se=ye.type,He=ye.bytesPerElement,Ge=i.isWebGL2===!0&&(Se===n.INT||Se===n.UNSIGNED_INT||q.gpuType===Bh);if(q.isInterleavedBufferAttribute){let tt=q.data,Y=tt.stride,ve=q.offset;if(tt.isInstancedInterleavedBuffer){for(let ue=0;ue<Q.locationSize;ue++)F(Q.location+ue,tt.meshPerAttribute);c.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ue=0;ue<Q.locationSize;ue++)D(Q.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let ue=0;ue<Q.locationSize;ue++)V(Q.location+ue,se/Q.locationSize,Se,te,Y*He,(ve+se/Q.locationSize*ue)*He,Ge)}else{if(q.isInstancedBufferAttribute){for(let tt=0;tt<Q.locationSize;tt++)F(Q.location+tt,q.meshPerAttribute);c.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let tt=0;tt<Q.locationSize;tt++)D(Q.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let tt=0;tt<Q.locationSize;tt++)V(Q.location+tt,se/Q.locationSize,Se,te,se*He,se/Q.locationSize*tt*He,Ge)}}else if(C!==void 0){let te=C[I];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(Q.location,te);break;case 3:n.vertexAttrib3fv(Q.location,te);break;case 4:n.vertexAttrib4fv(Q.location,te);break;default:n.vertexAttrib1fv(Q.location,te)}}}}z()}function O(){X();for(let c in o){let k=o[c];for(let N in k){let H=k[N];for(let P in H)E(H[P].object),delete H[P];delete k[N]}delete o[c]}}function S(c){if(o[c.id]===void 0)return;let k=o[c.id];for(let N in k){let H=k[N];for(let P in H)E(H[P].object),delete H[P];delete k[N]}delete o[c.id]}function W(c){for(let k in o){let N=o[k];if(N[c.id]===void 0)continue;let H=N[c.id];for(let P in H)E(H[P].object),delete H[P];delete N[c.id]}}function X(){le(),d=!0,u!==h&&(u=h,b(u.object))}function le(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:y,reset:X,resetDefaultState:le,dispose:O,releaseStatesOfGeometry:S,releaseStatesOfProgram:W,initAttributes:A,enableAttribute:D,disableUnusedAttributes:z}}function Rm(n,e,t,i){let s=i.isWebGL2,r;function a(d){r=d}function o(d,y){n.drawArrays(r,d,y),t.update(y,r,1)}function h(d,y,_){if(_===0)return;let b,E;if(s)b=n,E="drawArraysInstanced";else if(b=e.get("ANGLE_instanced_arrays"),E="drawArraysInstancedANGLE",b===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}b[E](r,d,y,_),t.update(y,r,_)}function u(d,y,_){if(_===0)return;let b=e.get("WEBGL_multi_draw");if(b===null)for(let E=0;E<_;E++)this.render(d[E],y[E]);else{b.multiDrawArraysWEBGL(r,d,0,y,0,_);let E=0;for(let R=0;R<_;R++)E+=y[R];t.update(E,r,1)}}this.setMode=a,this.render=o,this.renderInstances=h,this.renderMultiDraw=u}function Pm(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let V=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(V){if(V==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",h=r(o);h!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let u=a||e.has("WEBGL_draw_buffers"),d=t.logarithmicDepthBuffer===!0,y=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),E=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),R=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,D=a||e.has("OES_texture_float"),F=A&&D,z=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:u,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:d,maxTextures:y,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:E,maxAttributes:R,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:A,floatFragmentTextures:D,floatVertexTextures:F,maxSamples:z}}function km(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Wn,o=new xt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(y,_){let b=y.length!==0||_||i!==0||s;return s=_,i=y.length,b},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(y,_){t=d(y,_,0)},this.setState=function(y,_,b){let E=y.clippingPlanes,R=y.clipIntersection,v=y.clipShadows,x=n.get(y);if(!s||E===null||E.length===0||r&&!v)r?d(null):u();else{let M=r?0:i,A=M*4,D=x.clippingState||null;h.value=D,D=d(E,_,A,b);for(let F=0;F!==A;++F)D[F]=t[F];x.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=M}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(y,_,b,E){let R=y!==null?y.length:0,v=null;if(R!==0){if(v=h.value,E!==!0||v===null){let x=b+R*4,M=_.matrixWorldInverse;o.getNormalMatrix(M),(v===null||v.length<x)&&(v=new Float32Array(x));for(let A=0,D=b;A!==R;++A,D+=4)a.copy(y[A]).applyMatrix4(M,o),a.normal.toArray(v,D),v[D+3]=a.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,v}}function Lm(n){let e=new WeakMap;function t(a,o){return o===Go?a.mapping=Is:o===Ho&&(a.mapping=Us),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Go||o===Ho)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let u=new Ko(h.height/2);return u.fromEquirectangularTexture(n,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ma=class extends va{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=d*this.view.offsetY,h=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},As=4,ah=[.125,.215,.35,.446,.526,.582],$i=20,ko=new Ma,oh=new Ke,Lo=null,Io=0,Uo=0,Xi=(1+Math.sqrt(5))/2,ws=1/Xi,lh=[new ee(1,1,1),new ee(-1,1,1),new ee(1,1,-1),new ee(-1,1,-1),new ee(0,Xi,ws),new ee(0,Xi,-ws),new ee(ws,0,Xi),new ee(-ws,0,Xi),new ee(Xi,ws,0),new ee(-Xi,ws,0)],Os=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Io,Uo),e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:On,minFilter:On,generateMipmaps:!1,type:cr,format:qn,colorSpace:xi,depthBuffer:!1},s=ch(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Im(r)),this._blurMaterial=Um(r,e,t)}return s}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,ko)}_sceneToCubeUV(e,t,i,s){let o=new wn(90,1,t,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,y=d.autoClear,_=d.toneMapping;d.getClearColor(oh),d.toneMapping=Ui,d.autoClear=!1;let b=new Kt({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),E=new Gt(new ni,b),R=!1,v=e.background;v?v.isColor&&(b.color.copy(v),e.background=null,R=!0):(b.color.copy(oh),R=!0);for(let x=0;x<6;x++){let M=x%3;M===0?(o.up.set(0,h[x],0),o.lookAt(u[x],0,0)):M===1?(o.up.set(0,0,h[x]),o.lookAt(0,u[x],0)):(o.up.set(0,h[x],0),o.lookAt(0,0,u[x]));let A=this._cubeSize;Qr(s,M*A,x>2?A:0,A,A),d.setRenderTarget(s),R&&d.render(E,o),d.render(e,o)}E.geometry.dispose(),E.material.dispose(),d.toneMapping=_,d.autoClear=y,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Is||e.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let h=this._cubeSize;Qr(t,0,0,3*h,2*h),i.setRenderTarget(t),i.render(a,ko)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lh[(s-1)%lh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let h=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,y=new Gt(this._lodPlanes[s],u),_=u.uniforms,b=this._sizeLods[i]-1,E=isFinite(r)?Math.PI/(2*b):2*Math.PI/(2*$i-1),R=r/E,v=isFinite(r)?1+Math.floor(d*R):$i;v>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${$i}`);let x=[],M=0;for(let V=0;V<$i;++V){let J=V/R,O=Math.exp(-J*J/2);x.push(O),V===0?M+=O:V<v&&(M+=2*O)}for(let V=0;V<x.length;V++)x[V]=x[V]/M;_.envMap.value=e.texture,_.samples.value=v,_.weights.value=x,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:A}=this;_.dTheta.value=E,_.mipInt.value=A-i;let D=this._sizeLods[s],F=3*D*(s>A-As?s-A+As:0),z=4*(this._cubeSize-D);Qr(t,F,z,3*D,2*D),h.setRenderTarget(t),h.render(y,ko)}};function Im(n){let e=[],t=[],i=[],s=n,r=n-As+1+ah.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let h=1/o;a>n-As?h=ah[a-n+As-1]:a===0&&(h=0),i.push(h);let u=1/(o-2),d=-u,y=1+u,_=[d,d,y,d,y,y,d,d,y,y,d,y],b=6,E=6,R=3,v=2,x=1,M=new Float32Array(R*E*b),A=new Float32Array(v*E*b),D=new Float32Array(x*E*b);for(let z=0;z<b;z++){let V=z%3*2/3-1,J=z>2?0:-1,O=[V,J,0,V+2/3,J,0,V+2/3,J+1,0,V,J,0,V+2/3,J+1,0,V,J+1,0];M.set(O,R*E*z),A.set(_,v*E*z);let S=[z,z,z,z,z,z];D.set(S,x*E*z)}let F=new gn;F.setAttribute("position",new bn(M,R)),F.setAttribute("uv",new bn(A,v)),F.setAttribute("faceIndex",new bn(D,x)),e.push(F),s>As&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ch(n,e,t){let i=new vi(n,e,t);return i.texture.mapping=Ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Um(n,e,t){let i=new Float32Array($i),s=new ee(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function hh(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function uh(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Il(){return`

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
	`}function Dm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let h=o.mapping,u=h===Go||h===Ho,d=h===Is||h===Us;if(u||d)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let y=e.get(o);return t===null&&(t=new Os(n)),y=u?t.fromEquirectangular(o,y):t.fromCubemap(o,y),e.set(o,y),y.texture}else{if(e.has(o))return e.get(o).texture;{let y=o.image;if(u&&y&&y.height>0||d&&y&&s(y)){t===null&&(t=new Os(n));let _=u?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,_),o.addEventListener("dispose",r),_.texture}else return null}}}return o}function s(o){let h=0,u=6;for(let d=0;d<u;d++)o[d]!==void 0&&h++;return h===u}function r(o){let h=o.target;h.removeEventListener("dispose",r);let u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Nm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Om(n,e,t,i){let s={},r=new WeakMap;function a(y){let _=y.target;_.index!==null&&e.remove(_.index);for(let E in _.attributes)e.remove(_.attributes[E]);for(let E in _.morphAttributes){let R=_.morphAttributes[E];for(let v=0,x=R.length;v<x;v++)e.remove(R[v])}_.removeEventListener("dispose",a),delete s[_.id];let b=r.get(_);b&&(e.remove(b),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(y,_){return s[_.id]===!0||(_.addEventListener("dispose",a),s[_.id]=!0,t.memory.geometries++),_}function h(y){let _=y.attributes;for(let E in _)e.update(_[E],n.ARRAY_BUFFER);let b=y.morphAttributes;for(let E in b){let R=b[E];for(let v=0,x=R.length;v<x;v++)e.update(R[v],n.ARRAY_BUFFER)}}function u(y){let _=[],b=y.index,E=y.attributes.position,R=0;if(b!==null){let M=b.array;R=b.version;for(let A=0,D=M.length;A<D;A+=3){let F=M[A+0],z=M[A+1],V=M[A+2];_.push(F,z,z,V,V,F)}}else if(E!==void 0){let M=E.array;R=E.version;for(let A=0,D=M.length/3-1;A<D;A+=3){let F=A+0,z=A+1,V=A+2;_.push(F,z,z,V,V,F)}}else return;let v=new(Yh(_)?xa:_a)(_,1);v.version=R;let x=r.get(y);x&&e.remove(x),r.set(y,v)}function d(y){let _=r.get(y);if(_){let b=y.index;b!==null&&_.version<b.version&&u(y)}else u(y);return r.get(y)}return{get:o,update:h,getWireframeAttribute:d}}function Fm(n,e,t,i){let s=i.isWebGL2,r;function a(b){r=b}let o,h;function u(b){o=b.type,h=b.bytesPerElement}function d(b,E){n.drawElements(r,E,o,b*h),t.update(E,r,1)}function y(b,E,R){if(R===0)return;let v,x;if(s)v=n,x="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[x](r,E,o,b*h,R),t.update(E,r,R)}function _(b,E,R){if(R===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let x=0;x<R;x++)this.render(b[x]/h,E[x]);else{v.multiDrawElementsWEBGL(r,E,0,o,b,0,R);let x=0;for(let M=0;M<R;M++)x+=E[M];t.update(x,r,1)}}this.setMode=a,this.setIndex=u,this.render=d,this.renderInstances=y,this.renderMultiDraw=_}function Bm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zm(n,e){return n[0]-e[0]}function Vm(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Gm(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new qt,o=[];for(let u=0;u<8;u++)o[u]=[u,0];function h(u,d,y){let _=u.morphTargetInfluences;if(e.isWebGL2===!0){let b=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,E=b!==void 0?b.length:0,R=r.get(d);if(R===void 0||R.count!==E){let c=function(){X.dispose(),r.delete(d),d.removeEventListener("dispose",c)};R!==void 0&&R.texture.dispose();let M=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,D=d.morphAttributes.color!==void 0,F=d.morphAttributes.position||[],z=d.morphAttributes.normal||[],V=d.morphAttributes.color||[],J=0;M===!0&&(J=1),A===!0&&(J=2),D===!0&&(J=3);let O=d.attributes.position.count*J,S=1;O>e.maxTextureSize&&(S=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);let W=new Float32Array(O*S*4*E),X=new ma(W,O,S,E);X.type=Li,X.needsUpdate=!0;let le=J*4;for(let k=0;k<E;k++){let N=F[k],H=z[k],P=V[k],w=O*S*4*k;for(let C=0;C<N.count;C++){let I=C*le;M===!0&&(a.fromBufferAttribute(N,C),W[w+I+0]=a.x,W[w+I+1]=a.y,W[w+I+2]=a.z,W[w+I+3]=0),A===!0&&(a.fromBufferAttribute(H,C),W[w+I+4]=a.x,W[w+I+5]=a.y,W[w+I+6]=a.z,W[w+I+7]=0),D===!0&&(a.fromBufferAttribute(P,C),W[w+I+8]=a.x,W[w+I+9]=a.y,W[w+I+10]=a.z,W[w+I+11]=P.itemSize===4?a.w:1)}}R={count:E,texture:X,size:new ke(O,S)},r.set(d,R),d.addEventListener("dispose",c)}let v=0;for(let M=0;M<_.length;M++)v+=_[M];let x=d.morphTargetsRelative?1:1-v;y.getUniforms().setValue(n,"morphTargetBaseInfluence",x),y.getUniforms().setValue(n,"morphTargetInfluences",_),y.getUniforms().setValue(n,"morphTargetsTexture",R.texture,t),y.getUniforms().setValue(n,"morphTargetsTextureSize",R.size)}else{let b=_===void 0?0:_.length,E=i[d.id];if(E===void 0||E.length!==b){E=[];for(let A=0;A<b;A++)E[A]=[A,0];i[d.id]=E}for(let A=0;A<b;A++){let D=E[A];D[0]=A,D[1]=_[A]}E.sort(Vm);for(let A=0;A<8;A++)A<b&&E[A][1]?(o[A][0]=E[A][0],o[A][1]=E[A][1]):(o[A][0]=Number.MAX_SAFE_INTEGER,o[A][1]=0);o.sort(zm);let R=d.morphAttributes.position,v=d.morphAttributes.normal,x=0;for(let A=0;A<8;A++){let D=o[A],F=D[0],z=D[1];F!==Number.MAX_SAFE_INTEGER&&z?(R&&d.getAttribute("morphTarget"+A)!==R[F]&&d.setAttribute("morphTarget"+A,R[F]),v&&d.getAttribute("morphNormal"+A)!==v[F]&&d.setAttribute("morphNormal"+A,v[F]),s[A]=z,x+=z):(R&&d.hasAttribute("morphTarget"+A)===!0&&d.deleteAttribute("morphTarget"+A),v&&d.hasAttribute("morphNormal"+A)===!0&&d.deleteAttribute("morphNormal"+A),s[A]=0)}let M=d.morphTargetsRelative?1:1-x;y.getUniforms().setValue(n,"morphTargetBaseInfluence",M),y.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:h}}function Hm(n,e,t,i){let s=new WeakMap;function r(h){let u=i.render.frame,d=h.geometry,y=e.get(h,d);if(s.get(y)!==u&&(e.update(y),s.set(y,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==u&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){let _=h.skeleton;s.get(_)!==u&&(_.update(),s.set(_,u))}return y}function a(){s=new WeakMap}function o(h){let u=h.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var Sa=class extends Ln{constructor(e,t,i,s,r,a,o,h,u,d){if(d=d!==void 0?d:ji,d!==ji&&d!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===ji&&(i=ki),i===void 0&&d===Ds&&(i=Yi),super(null,s,r,a,o,h,d,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:pn,this.minFilter=h!==void 0?h:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kh=new Ln,Qh=new Sa(1,1);Qh.compareFunction=$h;var eu=new ma,tu=new jo,nu=new ba,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Hs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Va(n,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function $m(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function Ym(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;gh.set(i),n.uniformMatrix2fv(this.addr,!1,gh),rn(t,i)}}function jm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;mh.set(i),n.uniformMatrix3fv(this.addr,!1,mh),rn(t,i)}}function Zm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;ph.set(i),n.uniformMatrix4fv(this.addr,!1,ph),rn(t,i)}}function Jm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Km(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function Qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function t0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function i0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function s0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function r0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Qh:Kh;t.setTexture2D(e||r,s)}function a0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tu,s)}function o0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||nu,s)}function l0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||eu,s)}function c0(n){switch(n){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return $m;case 35674:return Ym;case 35675:return jm;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Km;case 35668:case 35672:return Qm;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(n,e){n.uniform1fv(this.addr,e)}function u0(n,e){let t=Hs(e,this.size,2);n.uniform2fv(this.addr,t)}function f0(n,e){let t=Hs(e,this.size,3);n.uniform3fv(this.addr,t)}function d0(n,e){let t=Hs(e,this.size,4);n.uniform4fv(this.addr,t)}function p0(n,e){let t=Hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m0(n,e){let t=Hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g0(n,e){let t=Hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y0(n,e){n.uniform1iv(this.addr,e)}function _0(n,e){n.uniform2iv(this.addr,e)}function x0(n,e){n.uniform3iv(this.addr,e)}function v0(n,e){n.uniform4iv(this.addr,e)}function b0(n,e){n.uniform1uiv(this.addr,e)}function M0(n,e){n.uniform2uiv(this.addr,e)}function S0(n,e){n.uniform3uiv(this.addr,e)}function w0(n,e){n.uniform4uiv(this.addr,e)}function T0(n,e,t){let i=this.cache,s=e.length,r=Va(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kh,r[a])}function E0(n,e,t){let i=this.cache,s=e.length,r=Va(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tu,r[a])}function A0(n,e,t){let i=this.cache,s=e.length,r=Va(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||nu,r[a])}function C0(n,e,t){let i=this.cache,s=e.length,r=Va(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||eu,r[a])}function R0(n){switch(n){case 5126:return h0;case 35664:return u0;case 35665:return f0;case 35666:return d0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return y0;case 35667:case 35671:return _0;case 35668:case 35672:return x0;case 35669:case 35673:return v0;case 5125:return b0;case 36294:return M0;case 36295:return S0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return C0}}var Qo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c0(t.type)}},el=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R0(t.type)}},tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Do=/(\w+)(\])?(\[|\.)?/g;function yh(n,e){n.seq.push(e),n.map[e.id]=e}function P0(n,e,t){let i=n.name,s=i.length;for(Do.lastIndex=0;;){let r=Do.exec(i),a=Do.lastIndex,o=r[1],h=r[2]==="]",u=r[3];if(h&&(o=o|0),u===void 0||u==="["&&a+2===s){yh(t,u===void 0?new Qo(o,n,e):new el(o,n,e));break}else{let y=t.map[o];y===void 0&&(y=new tl(o),yh(t,y)),t=y}}}var Ls=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);P0(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],h=i[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function _h(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var k0=37297,L0=0;function I0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function U0(n){let e=Rt.getPrimaries(Rt.workingColorSpace),t=Rt.getPrimaries(n),i;switch(e===t?i="":e===ua&&t===ha?i="LinearDisplayP3ToLinearSRGB":e===ha&&t===ua&&(i="LinearSRGBToLinearDisplayP3"),n){case xi:case za:return[i,"LinearTransferOETF"];case Xt:case Ll:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function xh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+I0(n.getShaderSource(e),a)}else return s}function D0(n,e){let t=U0(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function N0(n,e){let t;switch(e){case Qu:t="Linear";break;case ef:t="Reinhard";break;case tf:t="OptimizedCineon";break;case nf:t="ACESFilmic";break;case rf:t="AgX";break;case sf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function O0(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Cs).join(`
`)}function F0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Cs).join(`
`)}function B0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function z0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Cs(n){return n!==""}function vh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(n){return n.replace(V0,H0)}var G0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function H0(n,e){let t=yt[e];if(t===void 0){let i=G0.get(e);if(i!==void 0)t=yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nl(t)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(n){return n.replace(W0,X0)}function X0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function q0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Au?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function $0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Us:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y0(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(e="ENVMAP_MODE_REFRACTION"),e}function j0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Rl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ju:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function Z0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function J0(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,h=q0(t),u=$0(t),d=Y0(t),y=j0(t),_=Z0(t),b=t.isWebGL2?"":O0(t),E=F0(t),R=B0(r),v=s.createProgram(),x,M,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R].filter(Cs).join(`
`),x.length>0&&(x+=`
`),M=[b,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R].filter(Cs).join(`
`),M.length>0&&(M+=`
`)):(x=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),M=[b,Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+y:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?yt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?N0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,D0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),a=nl(a),a=vh(a,t),a=bh(a,t),o=nl(o),o=vh(o,t),o=bh(o,t),a=Mh(a),o=Mh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,x=[E,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let D=A+x+a,F=A+M+o,z=_h(s,s.VERTEX_SHADER,D),V=_h(s,s.FRAGMENT_SHADER,F);s.attachShader(v,z),s.attachShader(v,V),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function J(X){if(n.debug.checkShaderErrors){let le=s.getProgramInfoLog(v).trim(),c=s.getShaderInfoLog(z).trim(),k=s.getShaderInfoLog(V).trim(),N=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,z,V);else{let P=xh(s,z,"vertex"),w=xh(s,V,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Program Info Log: `+le+`
`+P+`
`+w)}else le!==""?console.warn("THREE.WebGLProgram: Program Info Log:",le):(c===""||k==="")&&(H=!1);H&&(X.diagnostics={runnable:N,programLog:le,vertexShader:{log:c,prefix:x},fragmentShader:{log:k,prefix:M}})}s.deleteShader(z),s.deleteShader(V),O=new Ls(s,v),S=z0(s,v)}let O;this.getUniforms=function(){return O===void 0&&J(this),O};let S;this.getAttributes=function(){return S===void 0&&J(this),S};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(v,k0)),W},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=z,this.fragmentShader=V,this}var K0=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sl(e),t.set(e,i)),i}},sl=class{constructor(e){this.id=K0++,this.code=e,this.usedTimes=0}};function Q0(n,e,t,i,s,r,a){let o=new ya,h=new il,u=[],d=s.isWebGL2,y=s.logarithmicDepthBuffer,_=s.vertexTextures,b=s.precision,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(O){return O===0?"uv":`uv${O}`}function v(O,S,W,X,le){let c=X.fog,k=le.geometry,N=O.isMeshStandardMaterial?X.environment:null,H=(O.isMeshStandardMaterial?t:e).get(O.envMap||N),P=H&&H.mapping===Ba?H.image.height:null,w=E[O.type];O.precision!==null&&(b=s.getMaxPrecision(O.precision),b!==O.precision&&console.warn("THREE.WebGLProgram.getParameters:",O.precision,"not supported, using",b,"instead."));let C=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,I=C!==void 0?C.length:0,Q=0;k.morphAttributes.position!==void 0&&(Q=1),k.morphAttributes.normal!==void 0&&(Q=2),k.morphAttributes.color!==void 0&&(Q=3);let q,te,se,ye;if(w){let wt=ti[w];q=wt.vertexShader,te=wt.fragmentShader}else q=O.vertexShader,te=O.fragmentShader,h.update(O),se=h.getVertexShaderID(O),ye=h.getFragmentShaderID(O);let Te=n.getRenderTarget(),Se=le.isInstancedMesh===!0,He=le.isBatchedMesh===!0,Ge=!!O.map,tt=!!O.matcap,Y=!!H,ve=!!O.aoMap,ue=!!O.lightMap,_e=!!O.bumpMap,ce=!!O.normalMap,Ze=!!O.displacementMap,Ue=!!O.emissiveMap,B=!!O.metalnessMap,U=!!O.roughnessMap,ne=O.anisotropy>0,fe=O.clearcoat>0,de=O.iridescence>0,me=O.sheen>0,Fe=O.transmission>0,De=ne&&!!O.anisotropyMap,Ve=fe&&!!O.clearcoatMap,it=fe&&!!O.clearcoatNormalMap,at=fe&&!!O.clearcoatRoughnessMap,xe=de&&!!O.iridescenceMap,gt=de&&!!O.iridescenceThicknessMap,Ye=me&&!!O.sheenColorMap,rt=me&&!!O.sheenRoughnessMap,Qe=!!O.specularMap,Le=!!O.specularColorMap,qe=!!O.specularIntensityMap,ut=Fe&&!!O.transmissionMap,Ut=Fe&&!!O.thicknessMap,Xe=!!O.gradientMap,Ee=!!O.alphaMap,Z=O.alphaTest>0,Oe=!!O.alphaHash,Ie=!!O.extensions,Be=!!k.attributes.uv1,ze=!!k.attributes.uv2,ct=!!k.attributes.uv3,Et=Ui;return O.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Et=n.toneMapping),{isWebGL2:d,shaderID:w,shaderType:O.type,shaderName:O.name,vertexShader:q,fragmentShader:te,defines:O.defines,customVertexShaderID:se,customFragmentShaderID:ye,isRawShaderMaterial:O.isRawShaderMaterial===!0,glslVersion:O.glslVersion,precision:b,batching:He,instancing:Se,instancingColor:Se&&le.instanceColor!==null,supportsVertexTextures:_,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:xi,map:Ge,matcap:tt,envMap:Y,envMapMode:Y&&H.mapping,envMapCubeUVHeight:P,aoMap:ve,lightMap:ue,bumpMap:_e,normalMap:ce,displacementMap:_&&Ze,emissiveMap:Ue,normalMapObjectSpace:ce&&O.normalMapType===yf,normalMapTangentSpace:ce&&O.normalMapType===kl,metalnessMap:B,roughnessMap:U,anisotropy:ne,anisotropyMap:De,clearcoat:fe,clearcoatMap:Ve,clearcoatNormalMap:it,clearcoatRoughnessMap:at,iridescence:de,iridescenceMap:xe,iridescenceThicknessMap:gt,sheen:me,sheenColorMap:Ye,sheenRoughnessMap:rt,specularMap:Qe,specularColorMap:Le,specularIntensityMap:qe,transmission:Fe,transmissionMap:ut,thicknessMap:Ut,gradientMap:Xe,opaque:O.transparent===!1&&O.blending===Ps,alphaMap:Ee,alphaTest:Z,alphaHash:Oe,combine:O.combine,mapUv:Ge&&R(O.map.channel),aoMapUv:ve&&R(O.aoMap.channel),lightMapUv:ue&&R(O.lightMap.channel),bumpMapUv:_e&&R(O.bumpMap.channel),normalMapUv:ce&&R(O.normalMap.channel),displacementMapUv:Ze&&R(O.displacementMap.channel),emissiveMapUv:Ue&&R(O.emissiveMap.channel),metalnessMapUv:B&&R(O.metalnessMap.channel),roughnessMapUv:U&&R(O.roughnessMap.channel),anisotropyMapUv:De&&R(O.anisotropyMap.channel),clearcoatMapUv:Ve&&R(O.clearcoatMap.channel),clearcoatNormalMapUv:it&&R(O.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&R(O.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&R(O.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&R(O.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&R(O.sheenColorMap.channel),sheenRoughnessMapUv:rt&&R(O.sheenRoughnessMap.channel),specularMapUv:Qe&&R(O.specularMap.channel),specularColorMapUv:Le&&R(O.specularColorMap.channel),specularIntensityMapUv:qe&&R(O.specularIntensityMap.channel),transmissionMapUv:ut&&R(O.transmissionMap.channel),thicknessMapUv:Ut&&R(O.thicknessMap.channel),alphaMapUv:Ee&&R(O.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ce||ne),vertexColors:O.vertexColors,vertexAlphas:O.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:ze,vertexUv3s:ct,pointsUvs:le.isPoints===!0&&!!k.attributes.uv&&(Ge||Ee),fog:!!c,useFog:O.fog===!0,fogExp2:c&&c.isFogExp2,flatShading:O.flatShading===!0,sizeAttenuation:O.sizeAttenuation===!0,logarithmicDepthBuffer:y,skinning:le.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:Q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:O.dithering,shadowMapEnabled:n.shadowMap.enabled&&W.length>0,shadowMapType:n.shadowMap.type,toneMapping:Et,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ge&&O.map.isVideoTexture===!0&&Rt.getTransfer(O.map.colorSpace)===Ft,premultipliedAlpha:O.premultipliedAlpha,doubleSided:O.side===yi,flipSided:O.side===An,useDepthPacking:O.depthPacking>=0,depthPacking:O.depthPacking||0,index0AttributeName:O.index0AttributeName,extensionDerivatives:Ie&&O.extensions.derivatives===!0,extensionFragDepth:Ie&&O.extensions.fragDepth===!0,extensionDrawBuffers:Ie&&O.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ie&&O.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ie&&O.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:O.customProgramCacheKey()}}function x(O){let S=[];if(O.shaderID?S.push(O.shaderID):(S.push(O.customVertexShaderID),S.push(O.customFragmentShaderID)),O.defines!==void 0)for(let W in O.defines)S.push(W),S.push(O.defines[W]);return O.isRawShaderMaterial===!1&&(M(S,O),A(S,O),S.push(n.outputColorSpace)),S.push(O.customProgramCacheKey),S.join()}function M(O,S){O.push(S.precision),O.push(S.outputColorSpace),O.push(S.envMapMode),O.push(S.envMapCubeUVHeight),O.push(S.mapUv),O.push(S.alphaMapUv),O.push(S.lightMapUv),O.push(S.aoMapUv),O.push(S.bumpMapUv),O.push(S.normalMapUv),O.push(S.displacementMapUv),O.push(S.emissiveMapUv),O.push(S.metalnessMapUv),O.push(S.roughnessMapUv),O.push(S.anisotropyMapUv),O.push(S.clearcoatMapUv),O.push(S.clearcoatNormalMapUv),O.push(S.clearcoatRoughnessMapUv),O.push(S.iridescenceMapUv),O.push(S.iridescenceThicknessMapUv),O.push(S.sheenColorMapUv),O.push(S.sheenRoughnessMapUv),O.push(S.specularMapUv),O.push(S.specularColorMapUv),O.push(S.specularIntensityMapUv),O.push(S.transmissionMapUv),O.push(S.thicknessMapUv),O.push(S.combine),O.push(S.fogExp2),O.push(S.sizeAttenuation),O.push(S.morphTargetsCount),O.push(S.morphAttributeCount),O.push(S.numDirLights),O.push(S.numPointLights),O.push(S.numSpotLights),O.push(S.numSpotLightMaps),O.push(S.numHemiLights),O.push(S.numRectAreaLights),O.push(S.numDirLightShadows),O.push(S.numPointLightShadows),O.push(S.numSpotLightShadows),O.push(S.numSpotLightShadowsWithMaps),O.push(S.numLightProbes),O.push(S.shadowMapType),O.push(S.toneMapping),O.push(S.numClippingPlanes),O.push(S.numClipIntersection),O.push(S.depthPacking)}function A(O,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),O.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),O.push(o.mask)}function D(O){let S=E[O.type],W;if(S){let X=ti[S];W=Gf.clone(X.uniforms)}else W=O.uniforms;return W}function F(O,S){let W;for(let X=0,le=u.length;X<le;X++){let c=u[X];if(c.cacheKey===S){W=c,++W.usedTimes;break}}return W===void 0&&(W=new J0(n,S,O,r),u.push(W)),W}function z(O){if(--O.usedTimes===0){let S=u.indexOf(O);u[S]=u[u.length-1],u.pop(),O.destroy()}}function V(O){h.remove(O)}function J(){h.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:D,acquireProgram:F,releaseProgram:z,releaseShaderCache:V,programs:u,dispose:J}}function eg(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function tg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Th(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(y,_,b,E,R,v){let x=n[e];return x===void 0?(x={id:y.id,object:y,geometry:_,material:b,groupOrder:E,renderOrder:y.renderOrder,z:R,group:v},n[e]=x):(x.id=y.id,x.object=y,x.geometry=_,x.material=b,x.groupOrder=E,x.renderOrder=y.renderOrder,x.z=R,x.group=v),e++,x}function o(y,_,b,E,R,v){let x=a(y,_,b,E,R,v);b.transmission>0?i.push(x):b.transparent===!0?s.push(x):t.push(x)}function h(y,_,b,E,R,v){let x=a(y,_,b,E,R,v);b.transmission>0?i.unshift(x):b.transparent===!0?s.unshift(x):t.unshift(x)}function u(y,_){t.length>1&&t.sort(y||tg),i.length>1&&i.sort(_||wh),s.length>1&&s.sort(_||wh)}function d(){for(let y=e,_=n.length;y<_;y++){let b=n[y];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:h,finish:d,sort:u}}function ng(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Th,n.set(i,[a])):s>=r.length?(a=new Th,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ig(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ee,color:new Ke};break;case"SpotLight":t={position:new ee,direction:new ee,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return n[e.id]=t,t}}}function sg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rg=0;function ag(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function og(n,e){let t=new ig,i=sg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)s.probe.push(new ee);let r=new ee,a=new Yt,o=new Yt;function h(d,y){let _=0,b=0,E=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let R=0,v=0,x=0,M=0,A=0,D=0,F=0,z=0,V=0,J=0,O=0;d.sort(ag);let S=y===!0?Math.PI:1;for(let X=0,le=d.length;X<le;X++){let c=d[X],k=c.color,N=c.intensity,H=c.distance,P=c.shadow&&c.shadow.map?c.shadow.map.texture:null;if(c.isAmbientLight)_+=k.r*N*S,b+=k.g*N*S,E+=k.b*N*S;else if(c.isLightProbe){for(let w=0;w<9;w++)s.probe[w].addScaledVector(c.sh.coefficients[w],N);O++}else if(c.isDirectionalLight){let w=t.get(c);if(w.color.copy(c.color).multiplyScalar(c.intensity*S),c.castShadow){let C=c.shadow,I=i.get(c);I.shadowBias=C.bias,I.shadowNormalBias=C.normalBias,I.shadowRadius=C.radius,I.shadowMapSize=C.mapSize,s.directionalShadow[R]=I,s.directionalShadowMap[R]=P,s.directionalShadowMatrix[R]=c.shadow.matrix,D++}s.directional[R]=w,R++}else if(c.isSpotLight){let w=t.get(c);w.position.setFromMatrixPosition(c.matrixWorld),w.color.copy(k).multiplyScalar(N*S),w.distance=H,w.coneCos=Math.cos(c.angle),w.penumbraCos=Math.cos(c.angle*(1-c.penumbra)),w.decay=c.decay,s.spot[x]=w;let C=c.shadow;if(c.map&&(s.spotLightMap[V]=c.map,V++,C.updateMatrices(c),c.castShadow&&J++),s.spotLightMatrix[x]=C.matrix,c.castShadow){let I=i.get(c);I.shadowBias=C.bias,I.shadowNormalBias=C.normalBias,I.shadowRadius=C.radius,I.shadowMapSize=C.mapSize,s.spotShadow[x]=I,s.spotShadowMap[x]=P,z++}x++}else if(c.isRectAreaLight){let w=t.get(c);w.color.copy(k).multiplyScalar(N),w.halfWidth.set(c.width*.5,0,0),w.halfHeight.set(0,c.height*.5,0),s.rectArea[M]=w,M++}else if(c.isPointLight){let w=t.get(c);if(w.color.copy(c.color).multiplyScalar(c.intensity*S),w.distance=c.distance,w.decay=c.decay,c.castShadow){let C=c.shadow,I=i.get(c);I.shadowBias=C.bias,I.shadowNormalBias=C.normalBias,I.shadowRadius=C.radius,I.shadowMapSize=C.mapSize,I.shadowCameraNear=C.camera.near,I.shadowCameraFar=C.camera.far,s.pointShadow[v]=I,s.pointShadowMap[v]=P,s.pointShadowMatrix[v]=c.shadow.matrix,F++}s.point[v]=w,v++}else if(c.isHemisphereLight){let w=t.get(c);w.skyColor.copy(c.color).multiplyScalar(N*S),w.groundColor.copy(c.groundColor).multiplyScalar(N*S),s.hemi[A]=w,A++}}M>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ne.LTC_FLOAT_1,s.rectAreaLTC2=Ne.LTC_FLOAT_2):(s.rectAreaLTC1=Ne.LTC_HALF_1,s.rectAreaLTC2=Ne.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ne.LTC_FLOAT_1,s.rectAreaLTC2=Ne.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ne.LTC_HALF_1,s.rectAreaLTC2=Ne.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=_,s.ambient[1]=b,s.ambient[2]=E;let W=s.hash;(W.directionalLength!==R||W.pointLength!==v||W.spotLength!==x||W.rectAreaLength!==M||W.hemiLength!==A||W.numDirectionalShadows!==D||W.numPointShadows!==F||W.numSpotShadows!==z||W.numSpotMaps!==V||W.numLightProbes!==O)&&(s.directional.length=R,s.spot.length=x,s.rectArea.length=M,s.point.length=v,s.hemi.length=A,s.directionalShadow.length=D,s.directionalShadowMap.length=D,s.pointShadow.length=F,s.pointShadowMap.length=F,s.spotShadow.length=z,s.spotShadowMap.length=z,s.directionalShadowMatrix.length=D,s.pointShadowMatrix.length=F,s.spotLightMatrix.length=z+V-J,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=J,s.numLightProbes=O,W.directionalLength=R,W.pointLength=v,W.spotLength=x,W.rectAreaLength=M,W.hemiLength=A,W.numDirectionalShadows=D,W.numPointShadows=F,W.numSpotShadows=z,W.numSpotMaps=V,W.numLightProbes=O,s.version=rg++)}function u(d,y){let _=0,b=0,E=0,R=0,v=0,x=y.matrixWorldInverse;for(let M=0,A=d.length;M<A;M++){let D=d[M];if(D.isDirectionalLight){let F=s.directional[_];F.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(x),_++}else if(D.isSpotLight){let F=s.spot[E];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(x),F.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(x),E++}else if(D.isRectAreaLight){let F=s.rectArea[R];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(x),o.identity(),a.copy(D.matrixWorld),a.premultiply(x),o.extractRotation(a),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),F.halfWidth.applyMatrix4(o),F.halfHeight.applyMatrix4(o),R++}else if(D.isPointLight){let F=s.point[b];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(x),b++}else if(D.isHemisphereLight){let F=s.hemi[v];F.direction.setFromMatrixPosition(D.matrixWorld),F.direction.transformDirection(x),v++}}}return{setup:h,setupView:u,state:s}}function Eh(n,e){let t=new og(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(y){i.push(y)}function o(y){s.push(y)}function h(y){t.setup(i,y)}function u(y){t.setupView(i,y)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:h,setupLightsView:u,pushLight:a,pushShadow:o}}function lg(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),h;return o===void 0?(h=new Eh(n,e),t.set(r,[h])):a>=o.length?(h=new Eh(n,e),o.push(h)):h=o[a],h}function s(){t=new WeakMap}return{get:i,dispose:s}}var rl=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},cg=`void main() {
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
}`;function ug(n,e,t){let i=new ur,s=new ke,r=new ke,a=new qt,o=new rl({depthPacking:gf}),h=new al,u={},d=t.maxTextureSize,y={[Ni]:An,[An]:Ni,[yi]:yi},_=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:cg,fragmentShader:hg}),b=_.clone();b.defines.HORIZONTAL_PASS=1;let E=new gn;E.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Gt(E,_),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let x=this.type;this.render=function(z,V,J){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||z.length===0)return;let O=n.getRenderTarget(),S=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Ii),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let le=x!==gi&&this.type===gi,c=x===gi&&this.type!==gi;for(let k=0,N=z.length;k<N;k++){let H=z[k],P=H.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let w=P.getFrameExtents();if(s.multiply(w),r.copy(P.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/w.x),s.x=r.x*w.x,P.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/w.y),s.y=r.y*w.y,P.mapSize.y=r.y)),P.map===null||le===!0||c===!0){let I=this.type!==gi?{minFilter:pn,magFilter:pn}:{};P.map!==null&&P.map.dispose(),P.map=new vi(s.x,s.y,I),P.map.texture.name=H.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();let C=P.getViewportCount();for(let I=0;I<C;I++){let Q=P.getViewport(I);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),X.viewport(a),P.updateMatrices(H,I),i=P.getFrustum(),D(V,J,P.camera,H,this.type)}P.isPointLightShadow!==!0&&this.type===gi&&M(P,J),P.needsUpdate=!1}x=this.type,v.needsUpdate=!1,n.setRenderTarget(O,S,W)};function M(z,V){let J=e.update(R);_.defines.VSM_SAMPLES!==z.blurSamples&&(_.defines.VSM_SAMPLES=z.blurSamples,b.defines.VSM_SAMPLES=z.blurSamples,_.needsUpdate=!0,b.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new vi(s.x,s.y)),_.uniforms.shadow_pass.value=z.map.texture,_.uniforms.resolution.value=z.mapSize,_.uniforms.radius.value=z.radius,n.setRenderTarget(z.mapPass),n.clear(),n.renderBufferDirect(V,null,J,_,R,null),b.uniforms.shadow_pass.value=z.mapPass.texture,b.uniforms.resolution.value=z.mapSize,b.uniforms.radius.value=z.radius,n.setRenderTarget(z.map),n.clear(),n.renderBufferDirect(V,null,J,b,R,null)}function A(z,V,J,O){let S=null,W=J.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(W!==void 0)S=W;else if(S=J.isPointLight===!0?h:o,n.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0){let X=S.uuid,le=V.uuid,c=u[X];c===void 0&&(c={},u[X]=c);let k=c[le];k===void 0&&(k=S.clone(),c[le]=k,V.addEventListener("dispose",F)),S=k}if(S.visible=V.visible,S.wireframe=V.wireframe,O===gi?S.side=V.shadowSide!==null?V.shadowSide:V.side:S.side=V.shadowSide!==null?V.shadowSide:y[V.side],S.alphaMap=V.alphaMap,S.alphaTest=V.alphaTest,S.map=V.map,S.clipShadows=V.clipShadows,S.clippingPlanes=V.clippingPlanes,S.clipIntersection=V.clipIntersection,S.displacementMap=V.displacementMap,S.displacementScale=V.displacementScale,S.displacementBias=V.displacementBias,S.wireframeLinewidth=V.wireframeLinewidth,S.linewidth=V.linewidth,J.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let X=n.properties.get(S);X.light=J}return S}function D(z,V,J,O,S){if(z.visible===!1)return;if(z.layers.test(V.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&S===gi)&&(!z.frustumCulled||i.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,z.matrixWorld);let le=e.update(z),c=z.material;if(Array.isArray(c)){let k=le.groups;for(let N=0,H=k.length;N<H;N++){let P=k[N],w=c[P.materialIndex];if(w&&w.visible){let C=A(z,w,O,S);z.onBeforeShadow(n,z,V,J,le,C,P),n.renderBufferDirect(J,null,le,C,z,P),z.onAfterShadow(n,z,V,J,le,C,P)}}}else if(c.visible){let k=A(z,c,O,S);z.onBeforeShadow(n,z,V,J,le,k,null),n.renderBufferDirect(J,null,le,k,z,null),z.onAfterShadow(n,z,V,J,le,k,null)}}let X=z.children;for(let le=0,c=X.length;le<c;le++)D(X[le],V,J,O,S)}function F(z){z.target.removeEventListener("dispose",F);for(let J in u){let O=u[J],S=z.target.uuid;S in O&&(O[S].dispose(),delete O[S])}}}function fg(n,e,t){let i=t.isWebGL2;function s(){let Z=!1,Oe=new qt,Ie=null,Be=new qt(0,0,0,0);return{setMask:function(ze){Ie!==ze&&!Z&&(n.colorMask(ze,ze,ze,ze),Ie=ze)},setLocked:function(ze){Z=ze},setClear:function(ze,ct,Et,Dt,wt){wt===!0&&(ze*=Dt,ct*=Dt,Et*=Dt),Oe.set(ze,ct,Et,Dt),Be.equals(Oe)===!1&&(n.clearColor(ze,ct,Et,Dt),Be.copy(Oe))},reset:function(){Z=!1,Ie=null,Be.set(-1,0,0,0)}}}function r(){let Z=!1,Oe=null,Ie=null,Be=null;return{setTest:function(ze){ze?He(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(ze){Oe!==ze&&!Z&&(n.depthMask(ze),Oe=ze)},setFunc:function(ze){if(Ie!==ze){switch(ze){case Wu:n.depthFunc(n.NEVER);break;case Xu:n.depthFunc(n.ALWAYS);break;case qu:n.depthFunc(n.LESS);break;case aa:n.depthFunc(n.LEQUAL);break;case $u:n.depthFunc(n.EQUAL);break;case Yu:n.depthFunc(n.GEQUAL);break;case ju:n.depthFunc(n.GREATER);break;case Zu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=ze}},setLocked:function(ze){Z=ze},setClear:function(ze){Be!==ze&&(n.clearDepth(ze),Be=ze)},reset:function(){Z=!1,Oe=null,Ie=null,Be=null}}}function a(){let Z=!1,Oe=null,Ie=null,Be=null,ze=null,ct=null,Et=null,Dt=null,wt=null;return{setTest:function(dt){Z||(dt?He(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(dt){Oe!==dt&&!Z&&(n.stencilMask(dt),Oe=dt)},setFunc:function(dt,zt,dn){(Ie!==dt||Be!==zt||ze!==dn)&&(n.stencilFunc(dt,zt,dn),Ie=dt,Be=zt,ze=dn)},setOp:function(dt,zt,dn){(ct!==dt||Et!==zt||Dt!==dn)&&(n.stencilOp(dt,zt,dn),ct=dt,Et=zt,Dt=dn)},setLocked:function(dt){Z=dt},setClear:function(dt){wt!==dt&&(n.clearStencil(dt),wt=dt)},reset:function(){Z=!1,Oe=null,Ie=null,Be=null,ze=null,ct=null,Et=null,Dt=null,wt=null}}}let o=new s,h=new r,u=new a,d=new WeakMap,y=new WeakMap,_={},b={},E=new WeakMap,R=[],v=null,x=!1,M=null,A=null,D=null,F=null,z=null,V=null,J=null,O=new Ke(0,0,0),S=0,W=!1,X=null,le=null,c=null,k=null,N=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,w=0,C=n.getParameter(n.VERSION);C.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(C)[1]),P=w>=1):C.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),P=w>=2);let I=null,Q={},q=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),se=new qt().fromArray(q),ye=new qt().fromArray(te);function Te(Z,Oe,Ie,Be){let ze=new Uint8Array(4),ct=n.createTexture();n.bindTexture(Z,ct),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Et=0;Et<Ie;Et++)i&&(Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY)?n.texImage3D(Oe,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,ze):n.texImage2D(Oe+Et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ze);return ct}let Se={};Se[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Se[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),h.setClear(1),u.setClear(0),He(n.DEPTH_TEST),h.setFunc(aa),Ue(!1),B(ac),He(n.CULL_FACE),ce(Ii);function He(Z){_[Z]!==!0&&(n.enable(Z),_[Z]=!0)}function Ge(Z){_[Z]!==!1&&(n.disable(Z),_[Z]=!1)}function tt(Z,Oe){return b[Z]!==Oe?(n.bindFramebuffer(Z,Oe),b[Z]=Oe,i&&(Z===n.DRAW_FRAMEBUFFER&&(b[n.FRAMEBUFFER]=Oe),Z===n.FRAMEBUFFER&&(b[n.DRAW_FRAMEBUFFER]=Oe)),!0):!1}function Y(Z,Oe){let Ie=R,Be=!1;if(Z)if(Ie=E.get(Oe),Ie===void 0&&(Ie=[],E.set(Oe,Ie)),Z.isWebGLMultipleRenderTargets){let ze=Z.texture;if(Ie.length!==ze.length||Ie[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Et=ze.length;ct<Et;ct++)Ie[ct]=n.COLOR_ATTACHMENT0+ct;Ie.length=ze.length,Be=!0}}else Ie[0]!==n.COLOR_ATTACHMENT0&&(Ie[0]=n.COLOR_ATTACHMENT0,Be=!0);else Ie[0]!==n.BACK&&(Ie[0]=n.BACK,Be=!0);Be&&(t.isWebGL2?n.drawBuffers(Ie):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ie))}function ve(Z){return v!==Z?(n.useProgram(Z),v=Z,!0):!1}let ue={[qi]:n.FUNC_ADD,[Ru]:n.FUNC_SUBTRACT,[Pu]:n.FUNC_REVERSE_SUBTRACT};if(i)ue[cc]=n.MIN,ue[hc]=n.MAX;else{let Z=e.get("EXT_blend_minmax");Z!==null&&(ue[cc]=Z.MIN_EXT,ue[hc]=Z.MAX_EXT)}let _e={[ku]:n.ZERO,[Lu]:n.ONE,[Iu]:n.SRC_COLOR,[zo]:n.SRC_ALPHA,[Bu]:n.SRC_ALPHA_SATURATE,[Ou]:n.DST_COLOR,[Du]:n.DST_ALPHA,[Uu]:n.ONE_MINUS_SRC_COLOR,[Vo]:n.ONE_MINUS_SRC_ALPHA,[Fu]:n.ONE_MINUS_DST_COLOR,[Nu]:n.ONE_MINUS_DST_ALPHA,[zu]:n.CONSTANT_COLOR,[Vu]:n.ONE_MINUS_CONSTANT_COLOR,[Gu]:n.CONSTANT_ALPHA,[Hu]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(Z,Oe,Ie,Be,ze,ct,Et,Dt,wt,dt){if(Z===Ii){x===!0&&(Ge(n.BLEND),x=!1);return}if(x===!1&&(He(n.BLEND),x=!0),Z!==Cu){if(Z!==M||dt!==W){if((A!==qi||z!==qi)&&(n.blendEquation(n.FUNC_ADD),A=qi,z=qi),dt)switch(Z){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}D=null,F=null,V=null,J=null,O.set(0,0,0),S=0,M=Z,W=dt}return}ze=ze||Oe,ct=ct||Ie,Et=Et||Be,(Oe!==A||ze!==z)&&(n.blendEquationSeparate(ue[Oe],ue[ze]),A=Oe,z=ze),(Ie!==D||Be!==F||ct!==V||Et!==J)&&(n.blendFuncSeparate(_e[Ie],_e[Be],_e[ct],_e[Et]),D=Ie,F=Be,V=ct,J=Et),(Dt.equals(O)===!1||wt!==S)&&(n.blendColor(Dt.r,Dt.g,Dt.b,wt),O.copy(Dt),S=wt),M=Z,W=!1}function Ze(Z,Oe){Z.side===yi?Ge(n.CULL_FACE):He(n.CULL_FACE);let Ie=Z.side===An;Oe&&(Ie=!Ie),Ue(Ie),Z.blending===Ps&&Z.transparent===!1?ce(Ii):ce(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),h.setFunc(Z.depthFunc),h.setTest(Z.depthTest),h.setMask(Z.depthWrite),o.setMask(Z.colorWrite);let Be=Z.stencilWrite;u.setTest(Be),Be&&(u.setMask(Z.stencilWriteMask),u.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),u.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),ne(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?He(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(Z){X!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),X=Z)}function B(Z){Z!==Tu?(He(n.CULL_FACE),Z!==le&&(Z===ac?n.cullFace(n.BACK):Z===Eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),le=Z}function U(Z){Z!==c&&(P&&n.lineWidth(Z),c=Z)}function ne(Z,Oe,Ie){Z?(He(n.POLYGON_OFFSET_FILL),(k!==Oe||N!==Ie)&&(n.polygonOffset(Oe,Ie),k=Oe,N=Ie)):Ge(n.POLYGON_OFFSET_FILL)}function fe(Z){Z?He(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function de(Z){Z===void 0&&(Z=n.TEXTURE0+H-1),I!==Z&&(n.activeTexture(Z),I=Z)}function me(Z,Oe,Ie){Ie===void 0&&(I===null?Ie=n.TEXTURE0+H-1:Ie=I);let Be=Q[Ie];Be===void 0&&(Be={type:void 0,texture:void 0},Q[Ie]=Be),(Be.type!==Z||Be.texture!==Oe)&&(I!==Ie&&(n.activeTexture(Ie),I=Ie),n.bindTexture(Z,Oe||Se[Z]),Be.type=Z,Be.texture=Oe)}function Fe(){let Z=Q[I];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function De(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function at(){try{n.texSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function xe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function gt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ye(){try{n.texStorage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function rt(){try{n.texStorage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Qe(){try{n.texImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Le(){try{n.texImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function qe(Z){se.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),se.copy(Z))}function ut(Z){ye.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),ye.copy(Z))}function Ut(Z,Oe){let Ie=y.get(Oe);Ie===void 0&&(Ie=new WeakMap,y.set(Oe,Ie));let Be=Ie.get(Z);Be===void 0&&(Be=n.getUniformBlockIndex(Oe,Z.name),Ie.set(Z,Be))}function Xe(Z,Oe){let Be=y.get(Oe).get(Z);d.get(Oe)!==Be&&(n.uniformBlockBinding(Oe,Be,Z.__bindingPointIndex),d.set(Oe,Be))}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),_={},I=null,Q={},b={},E=new WeakMap,R=[],v=null,x=!1,M=null,A=null,D=null,F=null,z=null,V=null,J=null,O=new Ke(0,0,0),S=0,W=!1,X=null,le=null,c=null,k=null,N=null,se.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),o.reset(),h.reset(),u.reset()}return{buffers:{color:o,depth:h,stencil:u},enable:He,disable:Ge,bindFramebuffer:tt,drawBuffers:Y,useProgram:ve,setBlending:ce,setMaterial:Ze,setFlipSided:Ue,setCullFace:B,setLineWidth:U,setPolygonOffset:ne,setScissorTest:fe,activeTexture:de,bindTexture:me,unbindTexture:Fe,compressedTexImage2D:De,compressedTexImage3D:Ve,texImage2D:Qe,texImage3D:Le,updateUBOMapping:Ut,uniformBlockBinding:Xe,texStorage2D:Ye,texStorage3D:rt,texSubImage2D:it,texSubImage3D:at,compressedTexSubImage2D:xe,compressedTexSubImage3D:gt,scissor:qe,viewport:ut,reset:Ee}}function dg(n,e,t,i,s,r,a){let o=s.isWebGL2,h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap,y,_=new WeakMap,b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(B,U){return b?new OffscreenCanvas(B,U):hr("canvas")}function R(B,U,ne,fe){let de=1;if((B.width>fe||B.height>fe)&&(de=fe/Math.max(B.width,B.height)),de<1||U===!0)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap){let me=U?$o:Math.floor,Fe=me(de*B.width),De=me(de*B.height);y===void 0&&(y=E(Fe,De));let Ve=ne?E(Fe,De):y;return Ve.width=Fe,Ve.height=De,Ve.getContext("2d").drawImage(B,0,0,Fe,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+Fe+"x"+De+")."),Ve}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),B;return B}function v(B){return Hc(B.width)&&Hc(B.height)}function x(B){return o?!1:B.wrapS!==Xn||B.wrapT!==Xn||B.minFilter!==pn&&B.minFilter!==On}function M(B,U){return B.generateMipmaps&&U&&B.minFilter!==pn&&B.minFilter!==On}function A(B){n.generateMipmap(B)}function D(B,U,ne,fe,de=!1){if(o===!1)return U;if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let me=U;if(U===n.RED&&(ne===n.FLOAT&&(me=n.R32F),ne===n.HALF_FLOAT&&(me=n.R16F),ne===n.UNSIGNED_BYTE&&(me=n.R8)),U===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(me=n.R8UI),ne===n.UNSIGNED_SHORT&&(me=n.R16UI),ne===n.UNSIGNED_INT&&(me=n.R32UI),ne===n.BYTE&&(me=n.R8I),ne===n.SHORT&&(me=n.R16I),ne===n.INT&&(me=n.R32I)),U===n.RG&&(ne===n.FLOAT&&(me=n.RG32F),ne===n.HALF_FLOAT&&(me=n.RG16F),ne===n.UNSIGNED_BYTE&&(me=n.RG8)),U===n.RGBA){let Fe=de?ca:Rt.getTransfer(fe);ne===n.FLOAT&&(me=n.RGBA32F),ne===n.HALF_FLOAT&&(me=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(me=Fe===Ft?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function F(B,U,ne){return M(B,ne)===!0||B.isFramebufferTexture&&B.minFilter!==pn&&B.minFilter!==On?Math.log2(Math.max(U.width,U.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?U.mipmaps.length:1}function z(B){return B===pn||B===uc||B===so?n.NEAREST:n.LINEAR}function V(B){let U=B.target;U.removeEventListener("dispose",V),O(U),U.isVideoTexture&&d.delete(U)}function J(B){let U=B.target;U.removeEventListener("dispose",J),W(U)}function O(B){let U=i.get(B);if(U.__webglInit===void 0)return;let ne=B.source,fe=_.get(ne);if(fe){let de=fe[U.__cacheKey];de.usedTimes--,de.usedTimes===0&&S(B),Object.keys(fe).length===0&&_.delete(ne)}i.remove(B)}function S(B){let U=i.get(B);n.deleteTexture(U.__webglTexture);let ne=B.source,fe=_.get(ne);delete fe[U.__cacheKey],a.memory.textures--}function W(B){let U=B.texture,ne=i.get(B),fe=i.get(U);if(fe.__webglTexture!==void 0&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),B.depthTexture&&B.depthTexture.dispose(),B.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(ne.__webglFramebuffer[de]))for(let me=0;me<ne.__webglFramebuffer[de].length;me++)n.deleteFramebuffer(ne.__webglFramebuffer[de][me]);else n.deleteFramebuffer(ne.__webglFramebuffer[de]);ne.__webglDepthbuffer&&n.deleteRenderbuffer(ne.__webglDepthbuffer[de])}else{if(Array.isArray(ne.__webglFramebuffer))for(let de=0;de<ne.__webglFramebuffer.length;de++)n.deleteFramebuffer(ne.__webglFramebuffer[de]);else n.deleteFramebuffer(ne.__webglFramebuffer);if(ne.__webglDepthbuffer&&n.deleteRenderbuffer(ne.__webglDepthbuffer),ne.__webglMultisampledFramebuffer&&n.deleteFramebuffer(ne.__webglMultisampledFramebuffer),ne.__webglColorRenderbuffer)for(let de=0;de<ne.__webglColorRenderbuffer.length;de++)ne.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(ne.__webglColorRenderbuffer[de]);ne.__webglDepthRenderbuffer&&n.deleteRenderbuffer(ne.__webglDepthRenderbuffer)}if(B.isWebGLMultipleRenderTargets)for(let de=0,me=U.length;de<me;de++){let Fe=i.get(U[de]);Fe.__webglTexture&&(n.deleteTexture(Fe.__webglTexture),a.memory.textures--),i.remove(U[de])}i.remove(U),i.remove(B)}let X=0;function le(){X=0}function c(){let B=X;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),X+=1,B}function k(B){let U=[];return U.push(B.wrapS),U.push(B.wrapT),U.push(B.wrapR||0),U.push(B.magFilter),U.push(B.minFilter),U.push(B.anisotropy),U.push(B.internalFormat),U.push(B.format),U.push(B.type),U.push(B.generateMipmaps),U.push(B.premultiplyAlpha),U.push(B.flipY),U.push(B.unpackAlignment),U.push(B.colorSpace),U.join()}function N(B,U){let ne=i.get(B);if(B.isVideoTexture&&Ze(B),B.isRenderTargetTexture===!1&&B.version>0&&ne.__version!==B.version){let fe=B.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(ne,B,U);return}}t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+U)}function H(B,U){let ne=i.get(B);if(B.version>0&&ne.__version!==B.version){se(ne,B,U);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+U)}function P(B,U){let ne=i.get(B);if(B.version>0&&ne.__version!==B.version){se(ne,B,U);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+U)}function w(B,U){let ne=i.get(B);if(B.version>0&&ne.__version!==B.version){ye(ne,B,U);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+U)}let C={[$n]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},I={[pn]:n.NEAREST,[uc]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[af]:n.LINEAR_MIPMAP_NEAREST,[lr]:n.LINEAR_MIPMAP_LINEAR},Q={[_f]:n.NEVER,[wf]:n.ALWAYS,[xf]:n.LESS,[$h]:n.LEQUAL,[vf]:n.EQUAL,[Sf]:n.GEQUAL,[bf]:n.GREATER,[Mf]:n.NOTEQUAL};function q(B,U,ne){if(ne?(n.texParameteri(B,n.TEXTURE_WRAP_S,C[U.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,C[U.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,C[U.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,I[U.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,I[U.minFilter])):(n.texParameteri(B,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(B,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(U.wrapS!==Xn||U.wrapT!==Xn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(B,n.TEXTURE_MAG_FILTER,z(U.magFilter)),n.texParameteri(B,n.TEXTURE_MIN_FILTER,z(U.minFilter)),U.minFilter!==pn&&U.minFilter!==On&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),U.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,Q[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let fe=e.get("EXT_texture_filter_anisotropic");if(U.magFilter===pn||U.minFilter!==so&&U.minFilter!==lr||U.type===Li&&e.has("OES_texture_float_linear")===!1||o===!1&&U.type===cr&&e.has("OES_texture_half_float_linear")===!1)return;(U.anisotropy>1||i.get(U).__currentAnisotropy)&&(n.texParameterf(B,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy)}}function te(B,U){let ne=!1;B.__webglInit===void 0&&(B.__webglInit=!0,U.addEventListener("dispose",V));let fe=U.source,de=_.get(fe);de===void 0&&(de={},_.set(fe,de));let me=k(U);if(me!==B.__cacheKey){de[me]===void 0&&(de[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),de[me].usedTimes++;let Fe=de[B.__cacheKey];Fe!==void 0&&(de[B.__cacheKey].usedTimes--,Fe.usedTimes===0&&S(U)),B.__cacheKey=me,B.__webglTexture=de[me].texture}return ne}function se(B,U,ne){let fe=n.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),U.isData3DTexture&&(fe=n.TEXTURE_3D);let de=te(B,U),me=U.source;t.bindTexture(fe,B.__webglTexture,n.TEXTURE0+ne);let Fe=i.get(me);if(me.version!==Fe.__version||de===!0){t.activeTexture(n.TEXTURE0+ne);let De=Rt.getPrimaries(Rt.workingColorSpace),Ve=U.colorSpace===Fn?null:Rt.getPrimaries(U.colorSpace),it=U.colorSpace===Fn||De===Ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let at=x(U)&&v(U.image)===!1,xe=R(U.image,at,!1,s.maxTextureSize);xe=Ue(U,xe);let gt=v(xe)||o,Ye=r.convert(U.format,U.colorSpace),rt=r.convert(U.type),Qe=D(U.internalFormat,Ye,rt,U.colorSpace,U.isVideoTexture);q(fe,U,gt);let Le,qe=U.mipmaps,ut=o&&U.isVideoTexture!==!0&&Qe!==Xh,Ut=Fe.__version===void 0||de===!0,Xe=F(U,xe,gt);if(U.isDepthTexture)Qe=n.DEPTH_COMPONENT,o?U.type===Li?Qe=n.DEPTH_COMPONENT32F:U.type===ki?Qe=n.DEPTH_COMPONENT24:U.type===Yi?Qe=n.DEPTH24_STENCIL8:Qe=n.DEPTH_COMPONENT16:U.type===Li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),U.format===ji&&Qe===n.DEPTH_COMPONENT&&U.type!==Pl&&U.type!==ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),U.type=ki,rt=r.convert(U.type)),U.format===Ds&&Qe===n.DEPTH_COMPONENT&&(Qe=n.DEPTH_STENCIL,U.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),U.type=Yi,rt=r.convert(U.type))),Ut&&(ut?t.texStorage2D(n.TEXTURE_2D,1,Qe,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,Qe,xe.width,xe.height,0,Ye,rt,null));else if(U.isDataTexture)if(qe.length>0&&gt){ut&&Ut&&t.texStorage2D(n.TEXTURE_2D,Xe,Qe,qe[0].width,qe[0].height);for(let Ee=0,Z=qe.length;Ee<Z;Ee++)Le=qe[Ee],ut?t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,Le.width,Le.height,Ye,rt,Le.data):t.texImage2D(n.TEXTURE_2D,Ee,Qe,Le.width,Le.height,0,Ye,rt,Le.data);U.generateMipmaps=!1}else ut?(Ut&&t.texStorage2D(n.TEXTURE_2D,Xe,Qe,xe.width,xe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe.width,xe.height,Ye,rt,xe.data)):t.texImage2D(n.TEXTURE_2D,0,Qe,xe.width,xe.height,0,Ye,rt,xe.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){ut&&Ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Qe,qe[0].width,qe[0].height,xe.depth);for(let Ee=0,Z=qe.length;Ee<Z;Ee++)Le=qe[Ee],U.format!==qn?Ye!==null?ut?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,Le.width,Le.height,xe.depth,Ye,Le.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,Qe,Le.width,Le.height,xe.depth,0,Le.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,Le.width,Le.height,xe.depth,Ye,rt,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,Qe,Le.width,Le.height,xe.depth,0,Ye,rt,Le.data)}else{ut&&Ut&&t.texStorage2D(n.TEXTURE_2D,Xe,Qe,qe[0].width,qe[0].height);for(let Ee=0,Z=qe.length;Ee<Z;Ee++)Le=qe[Ee],U.format!==qn?Ye!==null?ut?t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,Le.width,Le.height,Ye,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,Qe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,Le.width,Le.height,Ye,rt,Le.data):t.texImage2D(n.TEXTURE_2D,Ee,Qe,Le.width,Le.height,0,Ye,rt,Le.data)}else if(U.isDataArrayTexture)ut?(Ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Qe,xe.width,xe.height,xe.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ye,rt,xe.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Qe,xe.width,xe.height,xe.depth,0,Ye,rt,xe.data);else if(U.isData3DTexture)ut?(Ut&&t.texStorage3D(n.TEXTURE_3D,Xe,Qe,xe.width,xe.height,xe.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ye,rt,xe.data)):t.texImage3D(n.TEXTURE_3D,0,Qe,xe.width,xe.height,xe.depth,0,Ye,rt,xe.data);else if(U.isFramebufferTexture){if(Ut)if(ut)t.texStorage2D(n.TEXTURE_2D,Xe,Qe,xe.width,xe.height);else{let Ee=xe.width,Z=xe.height;for(let Oe=0;Oe<Xe;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,Qe,Ee,Z,0,Ye,rt,null),Ee>>=1,Z>>=1}}else if(qe.length>0&&gt){ut&&Ut&&t.texStorage2D(n.TEXTURE_2D,Xe,Qe,qe[0].width,qe[0].height);for(let Ee=0,Z=qe.length;Ee<Z;Ee++)Le=qe[Ee],ut?t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,Ye,rt,Le):t.texImage2D(n.TEXTURE_2D,Ee,Qe,Ye,rt,Le);U.generateMipmaps=!1}else ut?(Ut&&t.texStorage2D(n.TEXTURE_2D,Xe,Qe,xe.width,xe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ye,rt,xe)):t.texImage2D(n.TEXTURE_2D,0,Qe,Ye,rt,xe);M(U,gt)&&A(fe),Fe.__version=me.version,U.onUpdate&&U.onUpdate(U)}B.__version=U.version}function ye(B,U,ne){if(U.image.length!==6)return;let fe=te(B,U),de=U.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+ne);let me=i.get(de);if(de.version!==me.__version||fe===!0){t.activeTexture(n.TEXTURE0+ne);let Fe=Rt.getPrimaries(Rt.workingColorSpace),De=U.colorSpace===Fn?null:Rt.getPrimaries(U.colorSpace),Ve=U.colorSpace===Fn||Fe===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let it=U.isCompressedTexture||U.image[0].isCompressedTexture,at=U.image[0]&&U.image[0].isDataTexture,xe=[];for(let Ee=0;Ee<6;Ee++)!it&&!at?xe[Ee]=R(U.image[Ee],!1,!0,s.maxCubemapSize):xe[Ee]=at?U.image[Ee].image:U.image[Ee],xe[Ee]=Ue(U,xe[Ee]);let gt=xe[0],Ye=v(gt)||o,rt=r.convert(U.format,U.colorSpace),Qe=r.convert(U.type),Le=D(U.internalFormat,rt,Qe,U.colorSpace),qe=o&&U.isVideoTexture!==!0,ut=me.__version===void 0||fe===!0,Ut=F(U,gt,Ye);q(n.TEXTURE_CUBE_MAP,U,Ye);let Xe;if(it){qe&&ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Le,gt.width,gt.height);for(let Ee=0;Ee<6;Ee++){Xe=xe[Ee].mipmaps;for(let Z=0;Z<Xe.length;Z++){let Oe=Xe[Z];U.format!==qn?rt!==null?qe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Z,0,0,Oe.width,Oe.height,rt,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Z,Le,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Z,0,0,Oe.width,Oe.height,rt,Qe,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Z,Le,Oe.width,Oe.height,0,rt,Qe,Oe.data)}}}else{Xe=U.mipmaps,qe&&ut&&(Xe.length>0&&Ut++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Le,xe[0].width,xe[0].height));for(let Ee=0;Ee<6;Ee++)if(at){qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,xe[Ee].width,xe[Ee].height,rt,Qe,xe[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Le,xe[Ee].width,xe[Ee].height,0,rt,Qe,xe[Ee].data);for(let Z=0;Z<Xe.length;Z++){let Ie=Xe[Z].image[Ee].image;qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Z+1,0,0,Ie.width,Ie.height,rt,Qe,Ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Z+1,Le,Ie.width,Ie.height,0,rt,Qe,Ie.data)}}else{qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,rt,Qe,xe[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Le,rt,Qe,xe[Ee]);for(let Z=0;Z<Xe.length;Z++){let Oe=Xe[Z];qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Z+1,0,0,rt,Qe,Oe.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Z+1,Le,rt,Qe,Oe.image[Ee])}}}M(U,Ye)&&A(n.TEXTURE_CUBE_MAP),me.__version=de.version,U.onUpdate&&U.onUpdate(U)}B.__version=U.version}function Te(B,U,ne,fe,de,me){let Fe=r.convert(ne.format,ne.colorSpace),De=r.convert(ne.type),Ve=D(ne.internalFormat,Fe,De,ne.colorSpace);if(!i.get(U).__hasExternalTextures){let at=Math.max(1,U.width>>me),xe=Math.max(1,U.height>>me);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,me,Ve,at,xe,U.depth,0,Fe,De,null):t.texImage2D(de,me,Ve,at,xe,0,Fe,De,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),ce(U)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,de,i.get(ne).__webglTexture,0,_e(U)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,de,i.get(ne).__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(B,U,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,B),U.depthBuffer&&!U.stencilBuffer){let fe=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(ne||ce(U)){let de=U.depthTexture;de&&de.isDepthTexture&&(de.type===Li?fe=n.DEPTH_COMPONENT32F:de.type===ki&&(fe=n.DEPTH_COMPONENT24));let me=_e(U);ce(U)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,fe,U.width,U.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,me,fe,U.width,U.height)}else n.renderbufferStorage(n.RENDERBUFFER,fe,U.width,U.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,B)}else if(U.depthBuffer&&U.stencilBuffer){let fe=_e(U);ne&&ce(U)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,n.DEPTH24_STENCIL8,U.width,U.height):ce(U)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,n.DEPTH24_STENCIL8,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,B)}else{let fe=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let de=0;de<fe.length;de++){let me=fe[de],Fe=r.convert(me.format,me.colorSpace),De=r.convert(me.type),Ve=D(me.internalFormat,Fe,De,me.colorSpace),it=_e(U);ne&&ce(U)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,Ve,U.width,U.height):ce(U)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,Ve,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,Ve,U.width,U.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(B,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(U.depthTexture).__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),N(U.depthTexture,0);let fe=i.get(U.depthTexture).__webglTexture,de=_e(U);if(U.depthTexture.format===ji)ce(U)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0);else if(U.depthTexture.format===Ds)ce(U)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Ge(B){let U=i.get(B),ne=B.isWebGLCubeRenderTarget===!0;if(B.depthTexture&&!U.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");He(U.__webglFramebuffer,B)}else if(ne){U.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[fe]),U.__webglDepthbuffer[fe]=n.createRenderbuffer(),Se(U.__webglDepthbuffer[fe],B,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer=n.createRenderbuffer(),Se(U.__webglDepthbuffer,B,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(B,U,ne){let fe=i.get(B);U!==void 0&&Te(fe.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&Ge(B)}function Y(B){let U=B.texture,ne=i.get(B),fe=i.get(U);B.addEventListener("dispose",J),B.isWebGLMultipleRenderTargets!==!0&&(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=U.version,a.memory.textures++);let de=B.isWebGLCubeRenderTarget===!0,me=B.isWebGLMultipleRenderTargets===!0,Fe=v(B)||o;if(de){ne.__webglFramebuffer=[];for(let De=0;De<6;De++)if(o&&U.mipmaps&&U.mipmaps.length>0){ne.__webglFramebuffer[De]=[];for(let Ve=0;Ve<U.mipmaps.length;Ve++)ne.__webglFramebuffer[De][Ve]=n.createFramebuffer()}else ne.__webglFramebuffer[De]=n.createFramebuffer()}else{if(o&&U.mipmaps&&U.mipmaps.length>0){ne.__webglFramebuffer=[];for(let De=0;De<U.mipmaps.length;De++)ne.__webglFramebuffer[De]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(me)if(s.drawBuffers){let De=B.texture;for(let Ve=0,it=De.length;Ve<it;Ve++){let at=i.get(De[Ve]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&B.samples>0&&ce(B)===!1){let De=me?U:[U];ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Ve=0;Ve<De.length;Ve++){let it=De[Ve];ne.__webglColorRenderbuffer[Ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[Ve]);let at=r.convert(it.format,it.colorSpace),xe=r.convert(it.type),gt=D(it.internalFormat,at,xe,it.colorSpace,B.isXRRenderTarget===!0),Ye=_e(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,gt,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,ne.__webglColorRenderbuffer[Ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(ne.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),q(n.TEXTURE_CUBE_MAP,U,Fe);for(let De=0;De<6;De++)if(o&&U.mipmaps&&U.mipmaps.length>0)for(let Ve=0;Ve<U.mipmaps.length;Ve++)Te(ne.__webglFramebuffer[De][Ve],B,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+De,Ve);else Te(ne.__webglFramebuffer[De],B,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);M(U,Fe)&&A(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){let De=B.texture;for(let Ve=0,it=De.length;Ve<it;Ve++){let at=De[Ve],xe=i.get(at);t.bindTexture(n.TEXTURE_2D,xe.__webglTexture),q(n.TEXTURE_2D,at,Fe),Te(ne.__webglFramebuffer,B,at,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,0),M(at,Fe)&&A(n.TEXTURE_2D)}t.unbindTexture()}else{let De=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(o?De=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(De,fe.__webglTexture),q(De,U,Fe),o&&U.mipmaps&&U.mipmaps.length>0)for(let Ve=0;Ve<U.mipmaps.length;Ve++)Te(ne.__webglFramebuffer[Ve],B,U,n.COLOR_ATTACHMENT0,De,Ve);else Te(ne.__webglFramebuffer,B,U,n.COLOR_ATTACHMENT0,De,0);M(U,Fe)&&A(De),t.unbindTexture()}B.depthBuffer&&Ge(B)}function ve(B){let U=v(B)||o,ne=B.isWebGLMultipleRenderTargets===!0?B.texture:[B.texture];for(let fe=0,de=ne.length;fe<de;fe++){let me=ne[fe];if(M(me,U)){let Fe=B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,De=i.get(me).__webglTexture;t.bindTexture(Fe,De),A(Fe),t.unbindTexture()}}}function ue(B){if(o&&B.samples>0&&ce(B)===!1){let U=B.isWebGLMultipleRenderTargets?B.texture:[B.texture],ne=B.width,fe=B.height,de=n.COLOR_BUFFER_BIT,me=[],Fe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(B),Ve=B.isWebGLMultipleRenderTargets===!0;if(Ve)for(let it=0;it<U.length;it++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let it=0;it<U.length;it++){me.push(n.COLOR_ATTACHMENT0+it),B.depthBuffer&&me.push(Fe);let at=De.__ignoreDepthValues!==void 0?De.__ignoreDepthValues:!1;if(at===!1&&(B.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Ve&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[it]),at===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Fe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Fe])),Ve){let xe=i.get(U[it]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,ne,fe,0,0,ne,fe,de,n.NEAREST),u&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ve)for(let it=0;it<U.length;it++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,De.__webglColorRenderbuffer[it]);let at=i.get(U[it]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,at,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}}function _e(B){return Math.min(s.maxSamples,B.samples)}function ce(B){let U=i.get(B);return o&&B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Ze(B){let U=a.render.frame;d.get(B)!==U&&(d.set(B,U),B.update())}function Ue(B,U){let ne=B.colorSpace,fe=B.format,de=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||B.format===Xo||ne!==xi&&ne!==Fn&&(Rt.getTransfer(ne)===Ft?o===!1?e.has("EXT_sRGB")===!0&&fe===qn?(B.format=Xo,B.minFilter=On,B.generateMipmaps=!1):U=da.sRGBToLinear(U):(fe!==qn||de!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),U}this.allocateTextureUnit=c,this.resetTextureUnits=le,this.setTexture2D=N,this.setTexture2DArray=H,this.setTexture3D=P,this.setTextureCube=w,this.rebindTextures=tt,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ce}function pg(n,e,t){let i=t.isWebGL2;function s(r,a=Fn){let o,h=Rt.getTransfer(a);if(r===Di)return n.UNSIGNED_BYTE;if(r===zh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Vh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===of)return n.BYTE;if(r===lf)return n.SHORT;if(r===Pl)return n.UNSIGNED_SHORT;if(r===Bh)return n.INT;if(r===ki)return n.UNSIGNED_INT;if(r===Li)return n.FLOAT;if(r===cr)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===cf)return n.ALPHA;if(r===qn)return n.RGBA;if(r===hf)return n.LUMINANCE;if(r===uf)return n.LUMINANCE_ALPHA;if(r===ji)return n.DEPTH_COMPONENT;if(r===Ds)return n.DEPTH_STENCIL;if(r===Xo)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ff)return n.RED;if(r===Gh)return n.RED_INTEGER;if(r===df)return n.RG;if(r===Hh)return n.RG_INTEGER;if(r===Wh)return n.RGBA_INTEGER;if(r===ro||r===ao||r===oo||r===lo)if(h===Ft)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ro)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ro)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ao)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===oo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===lo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fc||r===dc||r===pc||r===mc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===fc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===mc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===gc||r===yc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===gc)return h===Ft?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===yc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_c||r===xc||r===vc||r===bc||r===Mc||r===Sc||r===wc||r===Tc||r===Ec||r===Ac||r===Cc||r===Rc||r===Pc||r===kc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===_c)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===bc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Sc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Tc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ec)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ac)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Cc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Pc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===kc)return h===Ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===co||r===Lc||r===Ic)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===co)return h===Ft?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Lc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ic)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===pf||r===Uc||r===Dc||r===Nc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===co)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Uc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Dc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Yi?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ol=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},$t=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let R of e.hand.values()){let v=t.getJointPose(R,i),x=this._getHandJoint(u,R);v!==null&&(x.matrix.fromArray(v.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=v.radius),x.visible=v!==null}let d=u.joints["index-finger-tip"],y=u.joints["thumb-tip"],_=d.position.distanceTo(y.position),b=.02,E=.005;u.inputState.pinching&&_>b+E?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&_<=b-E&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ll=class extends Oi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",h=1,u=null,d=null,y=null,_=null,b=null,E=null,R=t.getContextAttributes(),v=null,x=null,M=[],A=[],D=new ke,F=null,z=new wn;z.layers.enable(1),z.viewport=new qt;let V=new wn;V.layers.enable(2),V.viewport=new qt;let J=[z,V],O=new ol;O.layers.enable(1),O.layers.enable(2);let S=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=M[q];return te===void 0&&(te=new sr,M[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=M[q];return te===void 0&&(te=new sr,M[q]=te),te.getGripSpace()},this.getHand=function(q){let te=M[q];return te===void 0&&(te=new sr,M[q]=te),te.getHandSpace()};function X(q){let te=A.indexOf(q.inputSource);if(te===-1)return;let se=M[te];se!==void 0&&(se.update(q.inputSource,q.frame,u||a),se.dispatchEvent({type:q.type,data:q.inputSource}))}function le(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",le),s.removeEventListener("inputsourceschange",c);for(let q=0;q<M.length;q++){let te=A[q];te!==null&&(A[q]=null,M[q].disconnect(te))}S=null,W=null,e.setRenderTarget(v),b=null,_=null,y=null,s=null,x=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return _!==null?_:b},this.getBinding=function(){return y},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",le),s.addEventListener("inputsourceschange",c),R.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let te={antialias:s.renderState.layers===void 0?R.antialias:!0,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};b=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),x=new vi(b.framebufferWidth,b.framebufferHeight,{format:qn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil})}else{let te=null,se=null,ye=null;R.depth&&(ye=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=R.stencil?Ds:ji,se=R.stencil?Yi:ki);let Te={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};y=new XRWebGLBinding(s,t),_=y.createProjectionLayer(Te),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),x=new vi(_.textureWidth,_.textureHeight,{format:qn,type:Di,depthTexture:new Sa(_.textureWidth,_.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0});let Se=e.properties.get(x);Se.__ignoreDepthValues=_.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function c(q){for(let te=0;te<q.removed.length;te++){let se=q.removed[te],ye=A.indexOf(se);ye>=0&&(A[ye]=null,M[ye].disconnect(se))}for(let te=0;te<q.added.length;te++){let se=q.added[te],ye=A.indexOf(se);if(ye===-1){for(let Se=0;Se<M.length;Se++)if(Se>=A.length){A.push(se),ye=Se;break}else if(A[Se]===null){A[Se]=se,ye=Se;break}if(ye===-1)break}let Te=M[ye];Te&&Te.connect(se)}}let k=new ee,N=new ee;function H(q,te,se){k.setFromMatrixPosition(te.matrixWorld),N.setFromMatrixPosition(se.matrixWorld);let ye=k.distanceTo(N),Te=te.projectionMatrix.elements,Se=se.projectionMatrix.elements,He=Te[14]/(Te[10]-1),Ge=Te[14]/(Te[10]+1),tt=(Te[9]+1)/Te[5],Y=(Te[9]-1)/Te[5],ve=(Te[8]-1)/Te[0],ue=(Se[8]+1)/Se[0],_e=He*ve,ce=He*ue,Ze=ye/(-ve+ue),Ue=Ze*-ve;te.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ue),q.translateZ(Ze),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let B=He+Ze,U=Ge+Ze,ne=_e-Ue,fe=ce+(ye-Ue),de=tt*Ge/U*B,me=Y*Ge/U*B;q.projectionMatrix.makePerspective(ne,fe,de,me,B,U),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function P(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;O.near=V.near=z.near=q.near,O.far=V.far=z.far=q.far,(S!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),S=O.near,W=O.far);let te=q.parent,se=O.cameras;P(O,te);for(let ye=0;ye<se.length;ye++)P(se[ye],te);se.length===2?H(O,z,V):O.projectionMatrix.copy(z.projectionMatrix),w(q,O,te)};function w(q,te,se){se===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(se.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=qo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(_===null&&b===null))return h},this.setFoveation=function(q){h=q,_!==null&&(_.fixedFoveation=q),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=q)};let C=null;function I(q,te){if(d=te.getViewerPose(u||a),E=te,d!==null){let se=d.views;b!==null&&(e.setRenderTargetFramebuffer(x,b.framebuffer),e.setRenderTarget(x));let ye=!1;se.length!==O.cameras.length&&(O.cameras.length=0,ye=!0);for(let Te=0;Te<se.length;Te++){let Se=se[Te],He=null;if(b!==null)He=b.getViewport(Se);else{let tt=y.getViewSubImage(_,Se);He=tt.viewport,Te===0&&(e.setRenderTargetTextures(x,tt.colorTexture,_.ignoreDepthValues?void 0:tt.depthStencilTexture),e.setRenderTarget(x))}let Ge=J[Te];Ge===void 0&&(Ge=new wn,Ge.layers.enable(Te),Ge.viewport=new qt,J[Te]=Ge),Ge.matrix.fromArray(Se.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Se.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(He.x,He.y,He.width,He.height),Te===0&&(O.matrix.copy(Ge.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ye===!0&&O.cameras.push(Ge)}}for(let se=0;se<M.length;se++){let ye=A[se],Te=M[se];ye!==null&&Te!==void 0&&Te.update(ye,te,u||a)}C&&C(q,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),E=null}let Q=new Jh;Q.setAnimationLoop(I),this.setAnimationLoop=function(q){C=q},this.dispose=function(){}}};function gg(n,e){function t(v,x){v.matrixAutoUpdate===!0&&v.updateMatrix(),x.value.copy(v.matrix)}function i(v,x){x.color.getRGB(v.fogColor.value,Zh(n)),x.isFog?(v.fogNear.value=x.near,v.fogFar.value=x.far):x.isFogExp2&&(v.fogDensity.value=x.density)}function s(v,x,M,A,D){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(v,x):x.isMeshToonMaterial?(r(v,x),y(v,x)):x.isMeshPhongMaterial?(r(v,x),d(v,x)):x.isMeshStandardMaterial?(r(v,x),_(v,x),x.isMeshPhysicalMaterial&&b(v,x,D)):x.isMeshMatcapMaterial?(r(v,x),E(v,x)):x.isMeshDepthMaterial?r(v,x):x.isMeshDistanceMaterial?(r(v,x),R(v,x)):x.isMeshNormalMaterial?r(v,x):x.isLineBasicMaterial?(a(v,x),x.isLineDashedMaterial&&o(v,x)):x.isPointsMaterial?h(v,x,M,A):x.isSpriteMaterial?u(v,x):x.isShadowMaterial?(v.color.value.copy(x.color),v.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(v,x){v.opacity.value=x.opacity,x.color&&v.diffuse.value.copy(x.color),x.emissive&&v.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(v.map.value=x.map,t(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.bumpMap&&(v.bumpMap.value=x.bumpMap,t(x.bumpMap,v.bumpMapTransform),v.bumpScale.value=x.bumpScale,x.side===An&&(v.bumpScale.value*=-1)),x.normalMap&&(v.normalMap.value=x.normalMap,t(x.normalMap,v.normalMapTransform),v.normalScale.value.copy(x.normalScale),x.side===An&&v.normalScale.value.negate()),x.displacementMap&&(v.displacementMap.value=x.displacementMap,t(x.displacementMap,v.displacementMapTransform),v.displacementScale.value=x.displacementScale,v.displacementBias.value=x.displacementBias),x.emissiveMap&&(v.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,v.emissiveMapTransform)),x.specularMap&&(v.specularMap.value=x.specularMap,t(x.specularMap,v.specularMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest);let M=e.get(x).envMap;if(M&&(v.envMap.value=M,v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=x.reflectivity,v.ior.value=x.ior,v.refractionRatio.value=x.refractionRatio),x.lightMap){v.lightMap.value=x.lightMap;let A=n._useLegacyLights===!0?Math.PI:1;v.lightMapIntensity.value=x.lightMapIntensity*A,t(x.lightMap,v.lightMapTransform)}x.aoMap&&(v.aoMap.value=x.aoMap,v.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,v.aoMapTransform))}function a(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,x.map&&(v.map.value=x.map,t(x.map,v.mapTransform))}function o(v,x){v.dashSize.value=x.dashSize,v.totalSize.value=x.dashSize+x.gapSize,v.scale.value=x.scale}function h(v,x,M,A){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.size.value=x.size*M,v.scale.value=A*.5,x.map&&(v.map.value=x.map,t(x.map,v.uvTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function u(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.rotation.value=x.rotation,x.map&&(v.map.value=x.map,t(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function d(v,x){v.specular.value.copy(x.specular),v.shininess.value=Math.max(x.shininess,1e-4)}function y(v,x){x.gradientMap&&(v.gradientMap.value=x.gradientMap)}function _(v,x){v.metalness.value=x.metalness,x.metalnessMap&&(v.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,v.metalnessMapTransform)),v.roughness.value=x.roughness,x.roughnessMap&&(v.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,v.roughnessMapTransform)),e.get(x).envMap&&(v.envMapIntensity.value=x.envMapIntensity)}function b(v,x,M){v.ior.value=x.ior,x.sheen>0&&(v.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),v.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(v.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,v.sheenColorMapTransform)),x.sheenRoughnessMap&&(v.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,v.sheenRoughnessMapTransform))),x.clearcoat>0&&(v.clearcoat.value=x.clearcoat,v.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(v.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,v.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(v.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===An&&v.clearcoatNormalScale.value.negate())),x.iridescence>0&&(v.iridescence.value=x.iridescence,v.iridescenceIOR.value=x.iridescenceIOR,v.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(v.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,v.iridescenceMapTransform)),x.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),x.transmission>0&&(v.transmission.value=x.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(v.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,v.transmissionMapTransform)),v.thickness.value=x.thickness,x.thicknessMap&&(v.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=x.attenuationDistance,v.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(v.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(v.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=x.specularIntensity,v.specularColor.value.copy(x.specularColor),x.specularColorMap&&(v.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,v.specularColorMapTransform)),x.specularIntensityMap&&(v.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,v.specularIntensityMapTransform))}function E(v,x){x.matcap&&(v.matcap.value=x.matcap)}function R(v,x){let M=e.get(x).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yg(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function h(M,A){let D=A.program;i.uniformBlockBinding(M,D)}function u(M,A){let D=s[M.id];D===void 0&&(E(M),D=d(M),s[M.id]=D,M.addEventListener("dispose",v));let F=A.program;i.updateUBOMapping(M,F);let z=e.render.frame;r[M.id]!==z&&(_(M),r[M.id]=z)}function d(M){let A=y();M.__bindingPointIndex=A;let D=n.createBuffer(),F=M.__size,z=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,D),n.bufferData(n.UNIFORM_BUFFER,F,z),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,D),D}function y(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(M){let A=s[M.id],D=M.uniforms,F=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let z=0,V=D.length;z<V;z++){let J=Array.isArray(D[z])?D[z]:[D[z]];for(let O=0,S=J.length;O<S;O++){let W=J[O];if(b(W,z,O,F)===!0){let X=W.__offset,le=Array.isArray(W.value)?W.value:[W.value],c=0;for(let k=0;k<le.length;k++){let N=le[k],H=R(N);typeof N=="number"||typeof N=="boolean"?(W.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,X+c,W.__data)):N.isMatrix3?(W.__data[0]=N.elements[0],W.__data[1]=N.elements[1],W.__data[2]=N.elements[2],W.__data[3]=0,W.__data[4]=N.elements[3],W.__data[5]=N.elements[4],W.__data[6]=N.elements[5],W.__data[7]=0,W.__data[8]=N.elements[6],W.__data[9]=N.elements[7],W.__data[10]=N.elements[8],W.__data[11]=0):(N.toArray(W.__data,c),c+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,W.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function b(M,A,D,F){let z=M.value,V=A+"_"+D;if(F[V]===void 0)return typeof z=="number"||typeof z=="boolean"?F[V]=z:F[V]=z.clone(),!0;{let J=F[V];if(typeof z=="number"||typeof z=="boolean"){if(J!==z)return F[V]=z,!0}else if(J.equals(z)===!1)return J.copy(z),!0}return!1}function E(M){let A=M.uniforms,D=0,F=16;for(let V=0,J=A.length;V<J;V++){let O=Array.isArray(A[V])?A[V]:[A[V]];for(let S=0,W=O.length;S<W;S++){let X=O[S],le=Array.isArray(X.value)?X.value:[X.value];for(let c=0,k=le.length;c<k;c++){let N=le[c],H=R(N),P=D%F;P!==0&&F-P<H.boundary&&(D+=F-P),X.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=D,D+=H.storage}}}let z=D%F;return z>0&&(D+=F-z),M.__size=D,M.__cache={},this}function R(M){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),A}function v(M){let A=M.target;A.removeEventListener("dispose",v);let D=a.indexOf(A.__bindingPointIndex);a.splice(D,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:h,update:u,dispose:x}}var fr=class{constructor(e={}){let{canvas:t=Ef(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:y=!1}=e;this.isWebGLRenderer=!0;let _;i!==null?_=i.getContextAttributes().alpha:_=a;let b=new Uint32Array(4),E=new Int32Array(4),R=null,v=null,x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this._useLegacyLights=!1,this.toneMapping=Ui,this.toneMappingExposure=1;let A=this,D=!1,F=0,z=0,V=null,J=-1,O=null,S=new qt,W=new qt,X=null,le=new Ke(0),c=0,k=t.width,N=t.height,H=1,P=null,w=null,C=new qt(0,0,k,N),I=new qt(0,0,k,N),Q=!1,q=new ur,te=!1,se=!1,ye=null,Te=new Yt,Se=new ke,He=new ee,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function tt(){return V===null?H:1}let Y=i;function ve(G,ie){for(let oe=0;oe<G.length;oe++){let ae=G[oe],re=t.getContext(ae,ie);if(re!==null)return re}return null}try{let G={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),Y===null){let ie=["webgl2","webgl","experimental-webgl"];if(A.isWebGL1Renderer===!0&&ie.shift(),Y=ve(ie,G),Y===null)throw ve(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Y.getShaderPrecisionFormat===void 0&&(Y.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(G){throw console.error("THREE.WebGLRenderer: "+G.message),G}let ue,_e,ce,Ze,Ue,B,U,ne,fe,de,me,Fe,De,Ve,it,at,xe,gt,Ye,rt,Qe,Le,qe,ut;function Ut(){ue=new Nm(Y),_e=new Pm(Y,ue,e),ue.init(_e),Le=new pg(Y,ue,_e),ce=new fg(Y,ue,_e),Ze=new Bm(Y),Ue=new eg,B=new dg(Y,ue,ce,Ue,_e,Le,Ze),U=new Lm(A),ne=new Dm(A),fe=new $f(Y,_e),qe=new Cm(Y,ue,fe,_e),de=new Om(Y,fe,Ze,qe),me=new Hm(Y,de,fe,Ze),Ye=new Gm(Y,_e,B),at=new km(Ue),Fe=new Q0(A,U,ne,ue,_e,qe,at),De=new gg(A,Ue),Ve=new ng,it=new lg(ue,_e),gt=new Am(A,U,ne,ce,me,_,h),xe=new ug(A,me,_e),ut=new yg(Y,Ze,_e,ce),rt=new Rm(Y,ue,Ze,_e),Qe=new Fm(Y,ue,Ze,_e),Ze.programs=Fe.programs,A.capabilities=_e,A.extensions=ue,A.properties=Ue,A.renderLists=Ve,A.shadowMap=xe,A.state=ce,A.info=Ze}Ut();let Xe=new ll(A,Y);this.xr=Xe,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let G=ue.get("WEBGL_lose_context");G&&G.loseContext()},this.forceContextRestore=function(){let G=ue.get("WEBGL_lose_context");G&&G.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(G){G!==void 0&&(H=G,this.setSize(k,N,!1))},this.getSize=function(G){return G.set(k,N)},this.setSize=function(G,ie,oe=!0){if(Xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=G,N=ie,t.width=Math.floor(G*H),t.height=Math.floor(ie*H),oe===!0&&(t.style.width=G+"px",t.style.height=ie+"px"),this.setViewport(0,0,G,ie)},this.getDrawingBufferSize=function(G){return G.set(k*H,N*H).floor()},this.setDrawingBufferSize=function(G,ie,oe){k=G,N=ie,H=oe,t.width=Math.floor(G*oe),t.height=Math.floor(ie*oe),this.setViewport(0,0,G,ie)},this.getCurrentViewport=function(G){return G.copy(S)},this.getViewport=function(G){return G.copy(C)},this.setViewport=function(G,ie,oe,ae){G.isVector4?C.set(G.x,G.y,G.z,G.w):C.set(G,ie,oe,ae),ce.viewport(S.copy(C).multiplyScalar(H).floor())},this.getScissor=function(G){return G.copy(I)},this.setScissor=function(G,ie,oe,ae){G.isVector4?I.set(G.x,G.y,G.z,G.w):I.set(G,ie,oe,ae),ce.scissor(W.copy(I).multiplyScalar(H).floor())},this.getScissorTest=function(){return Q},this.setScissorTest=function(G){ce.setScissorTest(Q=G)},this.setOpaqueSort=function(G){P=G},this.setTransparentSort=function(G){w=G},this.getClearColor=function(G){return G.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(G=!0,ie=!0,oe=!0){let ae=0;if(G){let re=!1;if(V!==null){let Ae=V.texture.format;re=Ae===Wh||Ae===Hh||Ae===Gh}if(re){let Ae=V.texture.type,Je=Ae===Di||Ae===ki||Ae===Pl||Ae===Yi||Ae===zh||Ae===Vh,st=gt.getClearColor(),ot=gt.getClearAlpha(),pt=st.r,ft=st.g,ht=st.b;Je?(b[0]=pt,b[1]=ft,b[2]=ht,b[3]=ot,Y.clearBufferuiv(Y.COLOR,0,b)):(E[0]=pt,E[1]=ft,E[2]=ht,E[3]=ot,Y.clearBufferiv(Y.COLOR,0,E))}else ae|=Y.COLOR_BUFFER_BIT}ie&&(ae|=Y.DEPTH_BUFFER_BIT),oe&&(ae|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Ve.dispose(),it.dispose(),Ue.dispose(),U.dispose(),ne.dispose(),me.dispose(),qe.dispose(),ut.dispose(),Fe.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",wt),Xe.removeEventListener("sessionend",dt),ye&&(ye.dispose(),ye=null),zt.stop()};function Ee(G){G.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let G=Ze.autoReset,ie=xe.enabled,oe=xe.autoUpdate,ae=xe.needsUpdate,re=xe.type;Ut(),Ze.autoReset=G,xe.enabled=ie,xe.autoUpdate=oe,xe.needsUpdate=ae,xe.type=re}function Oe(G){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function Ie(G){let ie=G.target;ie.removeEventListener("dispose",Ie),Be(ie)}function Be(G){ze(G),Ue.remove(G)}function ze(G){let ie=Ue.get(G).programs;ie!==void 0&&(ie.forEach(function(oe){Fe.releaseProgram(oe)}),G.isShaderMaterial&&Fe.releaseShaderCache(G))}this.renderBufferDirect=function(G,ie,oe,ae,re,Ae){ie===null&&(ie=Ge);let Je=re.isMesh&&re.matrixWorld.determinant()<0,st=_n(G,ie,oe,ae,re);ce.setMaterial(ae,Je);let ot=oe.index,pt=1;if(ae.wireframe===!0){if(ot=de.getWireframeAttribute(oe),ot===void 0)return;pt=2}let ft=oe.drawRange,ht=oe.attributes.position,Lt=ft.start*pt,Ht=(ft.start+ft.count)*pt;Ae!==null&&(Lt=Math.max(Lt,Ae.start*pt),Ht=Math.min(Ht,(Ae.start+Ae.count)*pt)),ot!==null?(Lt=Math.max(Lt,0),Ht=Math.min(Ht,ot.count)):ht!=null&&(Lt=Math.max(Lt,0),Ht=Math.min(Ht,ht.count));let Nt=Ht-Lt;if(Nt<0||Nt===1/0)return;qe.setup(re,ae,st,oe,ot);let nn,At=rt;if(ot!==null&&(nn=fe.get(ot),At=Qe,At.setIndex(nn)),re.isMesh)ae.wireframe===!0?(ce.setLineWidth(ae.wireframeLinewidth*tt()),At.setMode(Y.LINES)):At.setMode(Y.TRIANGLES);else if(re.isLine){let mt=ae.linewidth;mt===void 0&&(mt=1),ce.setLineWidth(mt*tt()),re.isLineSegments?At.setMode(Y.LINES):re.isLineLoop?At.setMode(Y.LINE_LOOP):At.setMode(Y.LINE_STRIP)}else re.isPoints?At.setMode(Y.POINTS):re.isSprite&&At.setMode(Y.TRIANGLES);if(re.isBatchedMesh)At.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else if(re.isInstancedMesh)At.renderInstances(Lt,Nt,re.count);else if(oe.isInstancedBufferGeometry){let mt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Qn=Math.min(oe.instanceCount,mt);At.renderInstances(Lt,Nt,Qn)}else At.render(Lt,Nt)};function ct(G,ie,oe){G.transparent===!0&&G.side===yi&&G.forceSinglePass===!1?(G.side=An,G.needsUpdate=!0,Dn(G,ie,oe),G.side=Ni,G.needsUpdate=!0,Dn(G,ie,oe),G.side=yi):Dn(G,ie,oe)}this.compile=function(G,ie,oe=null){oe===null&&(oe=G),v=it.get(oe),v.init(),M.push(v),oe.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(v.pushLight(re),re.castShadow&&v.pushShadow(re))}),G!==oe&&G.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(v.pushLight(re),re.castShadow&&v.pushShadow(re))}),v.setupLights(A._useLegacyLights);let ae=new Set;return G.traverse(function(re){let Ae=re.material;if(Ae)if(Array.isArray(Ae))for(let Je=0;Je<Ae.length;Je++){let st=Ae[Je];ct(st,oe,re),ae.add(st)}else ct(Ae,oe,re),ae.add(Ae)}),M.pop(),v=null,ae},this.compileAsync=function(G,ie,oe=null){let ae=this.compile(G,ie,oe);return new Promise(re=>{function Ae(){if(ae.forEach(function(Je){Ue.get(Je).currentProgram.isReady()&&ae.delete(Je)}),ae.size===0){re(G);return}setTimeout(Ae,10)}ue.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Et=null;function Dt(G){Et&&Et(G)}function wt(){zt.stop()}function dt(){zt.start()}let zt=new Jh;zt.setAnimationLoop(Dt),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(G){Et=G,Xe.setAnimationLoop(G),G===null?zt.stop():zt.start()},Xe.addEventListener("sessionstart",wt),Xe.addEventListener("sessionend",dt),this.render=function(G,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(ie),ie=Xe.getCamera()),G.isScene===!0&&G.onBeforeRender(A,G,ie,V),v=it.get(G,M.length),v.init(),M.push(v),Te.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),q.setFromProjectionMatrix(Te),se=this.localClippingEnabled,te=at.init(this.clippingPlanes,se),R=Ve.get(G,x.length),R.init(),x.push(R),dn(G,ie,0,A.sortObjects),R.finish(),A.sortObjects===!0&&R.sort(P,w),this.info.render.frame++,te===!0&&at.beginShadows();let oe=v.state.shadowsArray;if(xe.render(oe,G,ie),te===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset(),gt.render(R,G),v.setupLights(A._useLegacyLights),ie.isArrayCamera){let ae=ie.cameras;for(let re=0,Ae=ae.length;re<Ae;re++){let Je=ae[re];ci(R,G,Je,Je.viewport)}}else ci(R,G,ie);V!==null&&(B.updateMultisampleRenderTarget(V),B.updateRenderTargetMipmap(V)),G.isScene===!0&&G.onAfterRender(A,G,ie),qe.resetDefaultState(),J=-1,O=null,M.pop(),M.length>0?v=M[M.length-1]:v=null,x.pop(),x.length>0?R=x[x.length-1]:R=null};function dn(G,ie,oe,ae){if(G.visible===!1)return;if(G.layers.test(ie.layers)){if(G.isGroup)oe=G.renderOrder;else if(G.isLOD)G.autoUpdate===!0&&G.update(ie);else if(G.isLight)v.pushLight(G),G.castShadow&&v.pushShadow(G);else if(G.isSprite){if(!G.frustumCulled||q.intersectsSprite(G)){ae&&He.setFromMatrixPosition(G.matrixWorld).applyMatrix4(Te);let Je=me.update(G),st=G.material;st.visible&&R.push(G,Je,st,oe,He.z,null)}}else if((G.isMesh||G.isLine||G.isPoints)&&(!G.frustumCulled||q.intersectsObject(G))){let Je=me.update(G),st=G.material;if(ae&&(G.boundingSphere!==void 0?(G.boundingSphere===null&&G.computeBoundingSphere(),He.copy(G.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),He.copy(Je.boundingSphere.center)),He.applyMatrix4(G.matrixWorld).applyMatrix4(Te)),Array.isArray(st)){let ot=Je.groups;for(let pt=0,ft=ot.length;pt<ft;pt++){let ht=ot[pt],Lt=st[ht.materialIndex];Lt&&Lt.visible&&R.push(G,Je,Lt,oe,He.z,ht)}}else st.visible&&R.push(G,Je,st,oe,He.z,null)}}let Ae=G.children;for(let Je=0,st=Ae.length;Je<st;Je++)dn(Ae[Je],ie,oe,ae)}function ci(G,ie,oe,ae){let re=G.opaque,Ae=G.transmissive,Je=G.transparent;v.setupLightsView(oe),te===!0&&at.setGlobalState(A.clippingPlanes,oe),Ae.length>0&&jt(re,Ae,ie,oe),ae&&ce.viewport(S.copy(ae)),re.length>0&&Mn(re,ie,oe),Ae.length>0&&Mn(Ae,ie,oe),Je.length>0&&Mn(Je,ie,oe),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function jt(G,ie,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;let Ae=_e.isWebGL2;ye===null&&(ye=new vi(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")?cr:Di,minFilter:lr,samples:Ae?4:0})),A.getDrawingBufferSize(Se),Ae?ye.setSize(Se.x,Se.y):ye.setSize($o(Se.x),$o(Se.y));let Je=A.getRenderTarget();A.setRenderTarget(ye),A.getClearColor(le),c=A.getClearAlpha(),c<1&&A.setClearColor(16777215,.5),A.clear();let st=A.toneMapping;A.toneMapping=Ui,Mn(G,oe,ae),B.updateMultisampleRenderTarget(ye),B.updateRenderTargetMipmap(ye);let ot=!1;for(let pt=0,ft=ie.length;pt<ft;pt++){let ht=ie[pt],Lt=ht.object,Ht=ht.geometry,Nt=ht.material,nn=ht.group;if(Nt.side===yi&&Lt.layers.test(ae.layers)){let At=Nt.side;Nt.side=An,Nt.needsUpdate=!0,Bi(Lt,oe,ae,Ht,Nt,nn),Nt.side=At,Nt.needsUpdate=!0,ot=!0}}ot===!0&&(B.updateMultisampleRenderTarget(ye),B.updateRenderTargetMipmap(ye)),A.setRenderTarget(Je),A.setClearColor(le,c),A.toneMapping=st}function Mn(G,ie,oe){let ae=ie.isScene===!0?ie.overrideMaterial:null;for(let re=0,Ae=G.length;re<Ae;re++){let Je=G[re],st=Je.object,ot=Je.geometry,pt=ae===null?Je.material:ae,ft=Je.group;st.layers.test(oe.layers)&&Bi(st,ie,oe,ot,pt,ft)}}function Bi(G,ie,oe,ae,re,Ae){G.onBeforeRender(A,ie,oe,ae,re,Ae),G.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),re.onBeforeRender(A,ie,oe,ae,G,Ae),re.transparent===!0&&re.side===yi&&re.forceSinglePass===!1?(re.side=An,re.needsUpdate=!0,A.renderBufferDirect(oe,ie,ae,re,G,Ae),re.side=Ni,re.needsUpdate=!0,A.renderBufferDirect(oe,ie,ae,re,G,Ae),re.side=yi):A.renderBufferDirect(oe,ie,ae,re,G,Ae),G.onAfterRender(A,ie,oe,ae,re,Ae)}function Dn(G,ie,oe){ie.isScene!==!0&&(ie=Ge);let ae=Ue.get(G),re=v.state.lights,Ae=v.state.shadowsArray,Je=re.state.version,st=Fe.getParameters(G,re.state,Ae,ie,oe),ot=Fe.getProgramCacheKey(st),pt=ae.programs;ae.environment=G.isMeshStandardMaterial?ie.environment:null,ae.fog=ie.fog,ae.envMap=(G.isMeshStandardMaterial?ne:U).get(G.envMap||ae.environment),pt===void 0&&(G.addEventListener("dispose",Ie),pt=new Map,ae.programs=pt);let ft=pt.get(ot);if(ft!==void 0){if(ae.currentProgram===ft&&ae.lightsStateVersion===Je)return hi(G,st),ft}else st.uniforms=Fe.getUniforms(G),G.onBuild(oe,st,A),G.onBeforeCompile(st,A),ft=Fe.acquireProgram(st,ot),pt.set(ot,ft),ae.uniforms=st.uniforms;let ht=ae.uniforms;return(!G.isShaderMaterial&&!G.isRawShaderMaterial||G.clipping===!0)&&(ht.clippingPlanes=at.uniform),hi(G,st),ae.needsLights=Qt(G),ae.lightsStateVersion=Je,ae.needsLights&&(ht.ambientLightColor.value=re.state.ambient,ht.lightProbe.value=re.state.probe,ht.directionalLights.value=re.state.directional,ht.directionalLightShadows.value=re.state.directionalShadow,ht.spotLights.value=re.state.spot,ht.spotLightShadows.value=re.state.spotShadow,ht.rectAreaLights.value=re.state.rectArea,ht.ltc_1.value=re.state.rectAreaLTC1,ht.ltc_2.value=re.state.rectAreaLTC2,ht.pointLights.value=re.state.point,ht.pointLightShadows.value=re.state.pointShadow,ht.hemisphereLights.value=re.state.hemi,ht.directionalShadowMap.value=re.state.directionalShadowMap,ht.directionalShadowMatrix.value=re.state.directionalShadowMatrix,ht.spotShadowMap.value=re.state.spotShadowMap,ht.spotLightMatrix.value=re.state.spotLightMatrix,ht.spotLightMap.value=re.state.spotLightMap,ht.pointShadowMap.value=re.state.pointShadowMap,ht.pointShadowMatrix.value=re.state.pointShadowMatrix),ae.currentProgram=ft,ae.uniformsList=null,ft}function Cn(G){if(G.uniformsList===null){let ie=G.currentProgram.getUniforms();G.uniformsList=Ls.seqWithValue(ie.seq,G.uniforms)}return G.uniformsList}function hi(G,ie){let oe=Ue.get(G);oe.outputColorSpace=ie.outputColorSpace,oe.batching=ie.batching,oe.instancing=ie.instancing,oe.instancingColor=ie.instancingColor,oe.skinning=ie.skinning,oe.morphTargets=ie.morphTargets,oe.morphNormals=ie.morphNormals,oe.morphColors=ie.morphColors,oe.morphTargetsCount=ie.morphTargetsCount,oe.numClippingPlanes=ie.numClippingPlanes,oe.numIntersection=ie.numClipIntersection,oe.vertexAlphas=ie.vertexAlphas,oe.vertexTangents=ie.vertexTangents,oe.toneMapping=ie.toneMapping}function _n(G,ie,oe,ae,re){ie.isScene!==!0&&(ie=Ge),B.resetTextureUnits();let Ae=ie.fog,Je=ae.isMeshStandardMaterial?ie.environment:null,st=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:xi,ot=(ae.isMeshStandardMaterial?ne:U).get(ae.envMap||Je),pt=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ft=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),ht=!!oe.morphAttributes.position,Lt=!!oe.morphAttributes.normal,Ht=!!oe.morphAttributes.color,Nt=Ui;ae.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Nt=A.toneMapping);let nn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,At=nn!==void 0?nn.length:0,mt=Ue.get(ae),Qn=v.state.lights;if(te===!0&&(se===!0||G!==O)){let T=G===O&&ae.id===J;at.setState(ae,G,T)}let It=!1;ae.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==Qn.state.version||mt.outputColorSpace!==st||re.isBatchedMesh&&mt.batching===!1||!re.isBatchedMesh&&mt.batching===!0||re.isInstancedMesh&&mt.instancing===!1||!re.isInstancedMesh&&mt.instancing===!0||re.isSkinnedMesh&&mt.skinning===!1||!re.isSkinnedMesh&&mt.skinning===!0||re.isInstancedMesh&&mt.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&mt.instancingColor===!1&&re.instanceColor!==null||mt.envMap!==ot||ae.fog===!0&&mt.fog!==Ae||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==at.numPlanes||mt.numIntersection!==at.numIntersection)||mt.vertexAlphas!==pt||mt.vertexTangents!==ft||mt.morphTargets!==ht||mt.morphNormals!==Lt||mt.morphColors!==Ht||mt.toneMapping!==Nt||_e.isWebGL2===!0&&mt.morphTargetsCount!==At)&&(It=!0):(It=!0,mt.__version=ae.version);let ei=mt.currentProgram;It===!0&&(ei=Dn(ae,ie,re));let zn=!1,m=!1,f=!1,l=ei.getUniforms(),p=mt.uniforms;if(ce.useProgram(ei.program)&&(zn=!0,m=!0,f=!0),ae.id!==J&&(J=ae.id,m=!0),zn||O!==G){l.setValue(Y,"projectionMatrix",G.projectionMatrix),l.setValue(Y,"viewMatrix",G.matrixWorldInverse);let T=l.map.cameraPosition;T!==void 0&&T.setValue(Y,He.setFromMatrixPosition(G.matrixWorld)),_e.logarithmicDepthBuffer&&l.setValue(Y,"logDepthBufFC",2/(Math.log(G.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&l.setValue(Y,"isOrthographic",G.isOrthographicCamera===!0),O!==G&&(O=G,m=!0,f=!0)}if(re.isSkinnedMesh){l.setOptional(Y,re,"bindMatrix"),l.setOptional(Y,re,"bindMatrixInverse");let T=re.skeleton;T&&(_e.floatVertexTextures?(T.boneTexture===null&&T.computeBoneTexture(),l.setValue(Y,"boneTexture",T.boneTexture,B)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}re.isBatchedMesh&&(l.setOptional(Y,re,"batchingTexture"),l.setValue(Y,"batchingTexture",re._matricesTexture,B));let g=oe.morphAttributes;if((g.position!==void 0||g.normal!==void 0||g.color!==void 0&&_e.isWebGL2===!0)&&Ye.update(re,oe,ei),(m||mt.receiveShadow!==re.receiveShadow)&&(mt.receiveShadow=re.receiveShadow,l.setValue(Y,"receiveShadow",re.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(p.envMap.value=ot,p.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1),m&&(l.setValue(Y,"toneMappingExposure",A.toneMappingExposure),mt.needsLights&&zi(p,f),Ae&&ae.fog===!0&&De.refreshFogUniforms(p,Ae),De.refreshMaterialUniforms(p,ae,H,N,ye),Ls.upload(Y,Cn(mt),p,B)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Ls.upload(Y,Cn(mt),p,B),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&l.setValue(Y,"center",re.center),l.setValue(Y,"modelViewMatrix",re.modelViewMatrix),l.setValue(Y,"normalMatrix",re.normalMatrix),l.setValue(Y,"modelMatrix",re.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let T=ae.uniformsGroups;for(let L=0,$=T.length;L<$;L++)if(_e.isWebGL2){let j=T[L];ut.update(j,ei),ut.bind(j,ei)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ei}function zi(G,ie){G.ambientLightColor.needsUpdate=ie,G.lightProbe.needsUpdate=ie,G.directionalLights.needsUpdate=ie,G.directionalLightShadows.needsUpdate=ie,G.pointLights.needsUpdate=ie,G.pointLightShadows.needsUpdate=ie,G.spotLights.needsUpdate=ie,G.spotLightShadows.needsUpdate=ie,G.rectAreaLights.needsUpdate=ie,G.hemisphereLights.needsUpdate=ie}function Qt(G){return G.isMeshLambertMaterial||G.isMeshToonMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isShadowMaterial||G.isShaderMaterial&&G.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(G,ie,oe){Ue.get(G.texture).__webglTexture=ie,Ue.get(G.depthTexture).__webglTexture=oe;let ae=Ue.get(G);ae.__hasExternalTextures=!0,ae.__hasExternalTextures&&(ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(G,ie){let oe=Ue.get(G);oe.__webglFramebuffer=ie,oe.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(G,ie=0,oe=0){V=G,F=ie,z=oe;let ae=!0,re=null,Ae=!1,Je=!1;if(G){let ot=Ue.get(G);ot.__useDefaultFramebuffer!==void 0?(ce.bindFramebuffer(Y.FRAMEBUFFER,null),ae=!1):ot.__webglFramebuffer===void 0?B.setupRenderTarget(G):ot.__hasExternalTextures&&B.rebindTextures(G,Ue.get(G.texture).__webglTexture,Ue.get(G.depthTexture).__webglTexture);let pt=G.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(Je=!0);let ft=Ue.get(G).__webglFramebuffer;G.isWebGLCubeRenderTarget?(Array.isArray(ft[ie])?re=ft[ie][oe]:re=ft[ie],Ae=!0):_e.isWebGL2&&G.samples>0&&B.useMultisampledRTT(G)===!1?re=Ue.get(G).__webglMultisampledFramebuffer:Array.isArray(ft)?re=ft[oe]:re=ft,S.copy(G.viewport),W.copy(G.scissor),X=G.scissorTest}else S.copy(C).multiplyScalar(H).floor(),W.copy(I).multiplyScalar(H).floor(),X=Q;if(ce.bindFramebuffer(Y.FRAMEBUFFER,re)&&_e.drawBuffers&&ae&&ce.drawBuffers(G,re),ce.viewport(S),ce.scissor(W),ce.setScissorTest(X),Ae){let ot=Ue.get(G.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ot.__webglTexture,oe)}else if(Je){let ot=Ue.get(G.texture),pt=ie||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ot.__webglTexture,oe||0,pt)}J=-1},this.readRenderTargetPixels=function(G,ie,oe,ae,re,Ae,Je){if(!(G&&G.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=Ue.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&Je!==void 0&&(st=st[Je]),st){ce.bindFramebuffer(Y.FRAMEBUFFER,st);try{let ot=G.texture,pt=ot.format,ft=ot.type;if(pt!==qn&&Le.convert(pt)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ht=ft===cr&&(ue.has("EXT_color_buffer_half_float")||_e.isWebGL2&&ue.has("EXT_color_buffer_float"));if(ft!==Di&&Le.convert(ft)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ft===Li&&(_e.isWebGL2||ue.has("OES_texture_float")||ue.has("WEBGL_color_buffer_float")))&&!ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=G.width-ae&&oe>=0&&oe<=G.height-re&&Y.readPixels(ie,oe,ae,re,Le.convert(pt),Le.convert(ft),Ae)}finally{let ot=V!==null?Ue.get(V).__webglFramebuffer:null;ce.bindFramebuffer(Y.FRAMEBUFFER,ot)}}},this.copyFramebufferToTexture=function(G,ie,oe=0){let ae=Math.pow(2,-oe),re=Math.floor(ie.image.width*ae),Ae=Math.floor(ie.image.height*ae);B.setTexture2D(ie,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,oe,0,0,G.x,G.y,re,Ae),ce.unbindTexture()},this.copyTextureToTexture=function(G,ie,oe,ae=0){let re=ie.image.width,Ae=ie.image.height,Je=Le.convert(oe.format),st=Le.convert(oe.type);B.setTexture2D(oe,0),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,oe.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,oe.unpackAlignment),ie.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ae,G.x,G.y,re,Ae,Je,st,ie.image.data):ie.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ae,G.x,G.y,ie.mipmaps[0].width,ie.mipmaps[0].height,Je,ie.mipmaps[0].data):Y.texSubImage2D(Y.TEXTURE_2D,ae,G.x,G.y,Je,st,ie.image),ae===0&&oe.generateMipmaps&&Y.generateMipmap(Y.TEXTURE_2D),ce.unbindTexture()},this.copyTextureToTexture3D=function(G,ie,oe,ae,re=0){if(A.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ae=G.max.x-G.min.x+1,Je=G.max.y-G.min.y+1,st=G.max.z-G.min.z+1,ot=Le.convert(ae.format),pt=Le.convert(ae.type),ft;if(ae.isData3DTexture)B.setTexture3D(ae,0),ft=Y.TEXTURE_3D;else if(ae.isDataArrayTexture||ae.isCompressedArrayTexture)B.setTexture2DArray(ae,0),ft=Y.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,ae.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,ae.unpackAlignment);let ht=Y.getParameter(Y.UNPACK_ROW_LENGTH),Lt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Ht=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Nt=Y.getParameter(Y.UNPACK_SKIP_ROWS),nn=Y.getParameter(Y.UNPACK_SKIP_IMAGES),At=oe.isCompressedTexture?oe.mipmaps[re]:oe.image;Y.pixelStorei(Y.UNPACK_ROW_LENGTH,At.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,At.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,G.min.x),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,G.min.y),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,G.min.z),oe.isDataTexture||oe.isData3DTexture?Y.texSubImage3D(ft,re,ie.x,ie.y,ie.z,Ae,Je,st,ot,pt,At.data):oe.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Y.compressedTexSubImage3D(ft,re,ie.x,ie.y,ie.z,Ae,Je,st,ot,At.data)):Y.texSubImage3D(ft,re,ie.x,ie.y,ie.z,Ae,Je,st,ot,pt,At),Y.pixelStorei(Y.UNPACK_ROW_LENGTH,ht),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Lt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ht),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Nt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,nn),re===0&&ae.generateMipmaps&&Y.generateMipmap(ft),ce.unbindTexture()},this.initTexture=function(G){G.isCubeTexture?B.setTextureCube(G,0):G.isData3DTexture?B.setTexture3D(G,0):G.isDataArrayTexture||G.isCompressedArrayTexture?B.setTexture2DArray(G,0):B.setTexture2D(G,0),ce.unbindTexture()},this.resetState=function(){F=0,z=0,V=null,ce.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ll?"display-p3":"srgb",t.unpackColorSpace=Rt.workingColorSpace===za?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Xt?Zi:qh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Zi?Xt:xi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},cl=class extends fr{};cl.prototype.isWebGL1Renderer=!0;var dr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var wa=class extends bn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new Yt,Ah=new Yt,ea=[],Ch=new bi,_g=new Yt,tr=new Gt,nr=new Ji,Ta=class extends Gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wa(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),Ch.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),nr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(i),e.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Ah.multiplyMatrices(i,Ts),tr.matrixWorld=Ah,tr.raycast(e,ea);for(let a=0,o=ea.length;a<o;a++){let h=ea[a];h.instanceId=r,h.object=this,t.push(h)}ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wa(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var pr=class extends Ln{constructor(e,t,i,s,r,a,o,h,u){super(e,t,i,s,r,a,o,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,h=r-1,u;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),u=i[s]-a,u<0)o=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,i[s]===a)return s/(r-1);let d=i[s],_=i[s+1]-d,b=(a-d)/_;return(s+b)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new ke:new ee);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new ee,s=[],r=[],a=[],o=new ee,h=new Yt;for(let b=0;b<=e;b++){let E=b/e;s[b]=this.getTangentAt(E,new ee)}r[0]=new ee,a[0]=new ee;let u=Number.MAX_VALUE,d=Math.abs(s[0].x),y=Math.abs(s[0].y),_=Math.abs(s[0].z);d<=u&&(u=d,i.set(1,0,0)),y<=u&&(u=y,i.set(0,1,0)),_<=u&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let b=1;b<=e;b++){if(r[b]=r[b-1].clone(),a[b]=a[b-1].clone(),o.crossVectors(s[b-1],s[b]),o.length()>Number.EPSILON){o.normalize();let E=Math.acos(ln(s[b-1].dot(s[b]),-1,1));r[b].applyMatrix4(h.makeRotationAxis(o,E))}a[b].crossVectors(s[b],r[b])}if(t===!0){let b=Math.acos(ln(r[0].dot(r[e]),-1,1));b/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(b=-b);for(let E=1;E<=e;E++)r[E].applyMatrix4(h.makeRotationAxis(s[E],b*E)),a[E].crossVectors(s[E],r[E])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mr=class extends Bn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t){let i=t||new ke,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),y=Math.sin(this.aRotation),_=h-this.aX,b=u-this.aY;h=_*d-b*y+this.aX,u=_*y+b*d+this.aY}return i.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends mr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ul(){let n=0,e=0,t=0,i=0;function s(r,a,o,h){n=r,e=o,t=-3*r+3*a-2*o-h,i=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,u){s(a,o,u*(o-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,u,d,y){let _=(a-r)/u-(o-r)/(u+d)+(o-a)/d,b=(o-a)/d-(h-a)/(d+y)+(h-o)/y;_*=d,b*=d,s(a,o,_,b)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ta=new ee,No=new Ul,Oo=new Ul,Fo=new Ul,Ki=class extends Bn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new ee){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let u,d;this.closed||o>0?u=s[(o-1)%r]:(ta.subVectors(s[0],s[1]).add(s[0]),u=ta);let y=s[o%r],_=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let b=this.curveType==="chordal"?.5:.25,E=Math.pow(u.distanceToSquared(y),b),R=Math.pow(y.distanceToSquared(_),b),v=Math.pow(_.distanceToSquared(d),b);R<1e-4&&(R=1),E<1e-4&&(E=R),v<1e-4&&(v=R),No.initNonuniformCatmullRom(u.x,y.x,_.x,d.x,E,R,v),Oo.initNonuniformCatmullRom(u.y,y.y,_.y,d.y,E,R,v),Fo.initNonuniformCatmullRom(u.z,y.z,_.z,d.z,E,R,v)}else this.curveType==="catmullrom"&&(No.initCatmullRom(u.x,y.x,_.x,d.x,this.tension),Oo.initCatmullRom(u.y,y.y,_.y,d.y,this.tension),Fo.initCatmullRom(u.z,y.z,_.z,d.z,this.tension));return i.set(No.calc(h),Oo.calc(h),Fo.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,h=n*o;return(2*t-2*i+r+a)*h+(-3*t+3*i-2*r-a)*o+r*n+t}function xg(n,e){let t=1-n;return t*t*e}function vg(n,e){return 2*(1-n)*n*e}function bg(n,e){return n*n*e}function rr(n,e,t,i){return xg(n,e)+vg(n,t)+bg(n,i)}function Mg(n,e){let t=1-n;return t*t*t*e}function Sg(n,e){let t=1-n;return 3*t*t*n*e}function wg(n,e){return 3*(1-n)*n*n*e}function Tg(n,e){return n*n*n*e}function ar(n,e,t,i,s){return Mg(n,e)+Sg(n,t)+wg(n,i)+Tg(n,s)}var Ea=class extends Bn{constructor(e=new ke,t=new ke,i=new ke,s=new ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ke){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends Bn{constructor(e=new ee,t=new ee,i=new ee,s=new ee){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y),ar(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends Bn{constructor(e=new ke,t=new ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ke){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Bn{constructor(e=new ee,t=new ee){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Bn{constructor(e=new ke,t=new ke,i=new ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ke){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends Bn{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y),rr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ke){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],u=s[a],d=s[a>s.length-2?s.length-1:a+1],y=s[a>s.length-3?s.length-1:a+2];return i.set(Rh(o,h.x,u.x,d.x,y.x),Rh(o,h.y,u.y,d.y,y.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ke().fromArray(s))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Ki,CubicBezierCurve:Ea,CubicBezierCurve3:ul,EllipseCurve:mr,LineCurve:Aa,LineCurve3:fl,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Ra,SplineCurve:Pa}),dl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],h=o.getLength(),u=h===0?0:1-a/h;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(o);for(let u=0;u<h.length;u++){let d=h[u];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ka[s.type]().fromJSON(s))}return this}},gr=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new ke,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Aa(this.currentPoint.clone(),new ke(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ca(this.currentPoint.clone(),new ke(e,t),new ke(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ea(this.currentPoint.clone(),new ke(e,t),new ke(i,s),new ke(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Pa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+o,t+h,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+u,t+d,i,s,r,a,o,h),this}absellipse(e,t,i,s,r,a,o,h){let u=new mr(e,t,i,s,r,a,o,h);if(this.curves.length>0){let y=u.getPoint(0);y.equals(this.currentPoint)||this.lineTo(y.x,y.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yr=class n extends gn{constructor(e=[new ke(0,-.5),new ke(.5,0),new ke(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ln(s,0,Math.PI*2);let r=[],a=[],o=[],h=[],u=[],d=1/t,y=new ee,_=new ke,b=new ee,E=new ee,R=new ee,v=0,x=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:v=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,b.x=x*1,b.y=-v,b.z=x*0,R.copy(b),b.normalize(),h.push(b.x,b.y,b.z);break;case e.length-1:h.push(R.x,R.y,R.z);break;default:v=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,b.x=x*1,b.y=-v,b.z=x*0,E.copy(b),b.x+=R.x,b.y+=R.y,b.z+=R.z,b.normalize(),h.push(b.x,b.y,b.z),R.copy(E)}for(let M=0;M<=t;M++){let A=i+M*d*s,D=Math.sin(A),F=Math.cos(A);for(let z=0;z<=e.length-1;z++){y.x=e[z].x*D,y.y=e[z].y,y.z=e[z].x*F,a.push(y.x,y.y,y.z),_.x=M/t,_.y=z/(e.length-1),o.push(_.x,_.y);let V=h[3*z+0]*D,J=h[3*z+1],O=h[3*z+0]*F;u.push(V,J,O)}}for(let M=0;M<t;M++)for(let A=0;A<e.length-1;A++){let D=A+M*e.length,F=D,z=D+e.length,V=D+e.length+1,J=D+1;r.push(F,z,J),r.push(V,J,z)}this.setIndex(r),this.setAttribute("position",new Tt(a,3)),this.setAttribute("uv",new Tt(o,2)),this.setAttribute("normal",new Tt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ii=class n extends yr{constructor(e=1,t=1,i=4,s=8){let r=new gr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Fs=class n extends gn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],h=[],u=new ee,d=new ke;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let y=0,_=3;y<=t;y++,_+=3){let b=i+y/t*s;u.x=e*Math.cos(b),u.y=e*Math.sin(b),a.push(u.x,u.y,u.z),o.push(0,0,1),d.x=(a[_]/e+1)/2,d.y=(a[_+1]/e+1)/2,h.push(d.x,d.y)}for(let y=1;y<=t;y++)r.push(y,y+1,0);this.setIndex(r),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(o,3)),this.setAttribute("uv",new Tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class n extends gn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let d=[],y=[],_=[],b=[],E=0,R=[],v=i/2,x=0;M(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new Tt(y,3)),this.setAttribute("normal",new Tt(_,3)),this.setAttribute("uv",new Tt(b,2));function M(){let D=new ee,F=new ee,z=0,V=(t-e)/i;for(let J=0;J<=r;J++){let O=[],S=J/r,W=S*(t-e)+e;for(let X=0;X<=s;X++){let le=X/s,c=le*h+o,k=Math.sin(c),N=Math.cos(c);F.x=W*k,F.y=-S*i+v,F.z=W*N,y.push(F.x,F.y,F.z),D.set(k,V,N).normalize(),_.push(D.x,D.y,D.z),b.push(le,1-S),O.push(E++)}R.push(O)}for(let J=0;J<s;J++)for(let O=0;O<r;O++){let S=R[O][J],W=R[O+1][J],X=R[O+1][J+1],le=R[O][J+1];d.push(S,W,le),d.push(W,X,le),z+=6}u.addGroup(x,z,0),x+=z}function A(D){let F=E,z=new ke,V=new ee,J=0,O=D===!0?e:t,S=D===!0?1:-1;for(let X=1;X<=s;X++)y.push(0,v*S,0),_.push(0,S,0),b.push(.5,.5),E++;let W=E;for(let X=0;X<=s;X++){let c=X/s*h+o,k=Math.cos(c),N=Math.sin(c);V.x=O*N,V.y=v*S,V.z=O*k,y.push(V.x,V.y,V.z),_.push(0,S,0),z.x=k*.5+.5,z.y=N*.5*S+.5,b.push(z.x,z.y),E++}for(let X=0;X<s;X++){let le=F+X,c=W+X;D===!0?d.push(c,c+1,le):d.push(c+1,c,le),J+=3}u.addGroup(x,J,D===!0?1:2),x+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tn=class n extends cn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pl=class n extends gn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),u(i),d(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let A=new ee,D=new ee,F=new ee;for(let z=0;z<t.length;z+=3)b(t[z+0],A),b(t[z+1],D),b(t[z+2],F),h(A,D,F,M)}function h(M,A,D,F){let z=F+1,V=[];for(let J=0;J<=z;J++){V[J]=[];let O=M.clone().lerp(D,J/z),S=A.clone().lerp(D,J/z),W=z-J;for(let X=0;X<=W;X++)X===0&&J===z?V[J][X]=O:V[J][X]=O.clone().lerp(S,X/W)}for(let J=0;J<z;J++)for(let O=0;O<2*(z-J)-1;O++){let S=Math.floor(O/2);O%2===0?(_(V[J][S+1]),_(V[J+1][S]),_(V[J][S])):(_(V[J][S+1]),_(V[J+1][S+1]),_(V[J+1][S]))}}function u(M){let A=new ee;for(let D=0;D<r.length;D+=3)A.x=r[D+0],A.y=r[D+1],A.z=r[D+2],A.normalize().multiplyScalar(M),r[D+0]=A.x,r[D+1]=A.y,r[D+2]=A.z}function d(){let M=new ee;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let D=v(M)/2/Math.PI+.5,F=x(M)/Math.PI+.5;a.push(D,1-F)}E(),y()}function y(){for(let M=0;M<a.length;M+=6){let A=a[M+0],D=a[M+2],F=a[M+4],z=Math.max(A,D,F),V=Math.min(A,D,F);z>.9&&V<.1&&(A<.2&&(a[M+0]+=1),D<.2&&(a[M+2]+=1),F<.2&&(a[M+4]+=1))}}function _(M){r.push(M.x,M.y,M.z)}function b(M,A){let D=M*3;A.x=e[D+0],A.y=e[D+1],A.z=e[D+2]}function E(){let M=new ee,A=new ee,D=new ee,F=new ee,z=new ke,V=new ke,J=new ke;for(let O=0,S=0;O<r.length;O+=9,S+=6){M.set(r[O+0],r[O+1],r[O+2]),A.set(r[O+3],r[O+4],r[O+5]),D.set(r[O+6],r[O+7],r[O+8]),z.set(a[S+0],a[S+1]),V.set(a[S+2],a[S+3]),J.set(a[S+4],a[S+5]),F.copy(M).add(A).add(D).divideScalar(3);let W=v(F);R(z,S+0,M,W),R(V,S+2,A,W),R(J,S+4,D,W)}}function R(M,A,D,F){F<0&&M.x===1&&(a[A]=M.x-1),D.x===0&&D.z===0&&(a[A]=F/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var jn=class extends gr{constructor(e){super(e),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new gr().fromJSON(s))}return this}},Eg={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=iu(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,h,u,d,y,_,b;if(i&&(r=kg(n,e,r,t)),n.length>80*t){o=u=n[0],h=d=n[1];for(let E=t;E<s;E+=t)y=n[E],_=n[E+1],y<o&&(o=y),_<h&&(h=_),y>u&&(u=y),_>d&&(d=_);b=Math.max(u-o,d-h),b=b!==0?32767/b:0}return _r(r,a,t,o,h,b,0),a}};function iu(n,e,t,i,s){let r,a;if(s===Gg(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Ph(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Ph(r,n[r],n[r+1],a);return a&&Ga(a,a.next)&&(vr(a),a=a.next),a}function Qi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ga(t,t.next)||Wt(t.prev,t,t.next)===0)){if(vr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function _r(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Ng(n,i,s,r);let o=n,h,u;for(;n.prev!==n.next;){if(h=n.prev,u=n.next,r?Cg(n,i,s,r):Ag(n)){e.push(h.i/t|0),e.push(n.i/t|0),e.push(u.i/t|0),vr(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=Rg(Qi(n),e,t),_r(n,e,t,i,s,r,2)):a===2&&Pg(n,e,t,i,s,r):_r(Qi(n),e,t,i,s,r,1);break}}}function Ag(n){let e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,h=t.y,u=i.y,d=s<r?s<a?s:a:r<a?r:a,y=o<h?o<u?o:u:h<u?h:u,_=s>r?s>a?s:a:r>a?r:a,b=o>h?o>u?o:u:h>u?h:u,E=i.next;for(;E!==e;){if(E.x>=d&&E.x<=_&&E.y>=y&&E.y<=b&&Rs(s,o,r,h,a,u,E.x,E.y)&&Wt(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function Cg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Wt(s,r,a)>=0)return!1;let o=s.x,h=r.x,u=a.x,d=s.y,y=r.y,_=a.y,b=o<h?o<u?o:u:h<u?h:u,E=d<y?d<_?d:_:y<_?y:_,R=o>h?o>u?o:u:h>u?h:u,v=d>y?d>_?d:_:y>_?y:_,x=ml(b,E,e,t,i),M=ml(R,v,e,t,i),A=n.prevZ,D=n.nextZ;for(;A&&A.z>=x&&D&&D.z<=M;){if(A.x>=b&&A.x<=R&&A.y>=E&&A.y<=v&&A!==s&&A!==a&&Rs(o,d,h,y,u,_,A.x,A.y)&&Wt(A.prev,A,A.next)>=0||(A=A.prevZ,D.x>=b&&D.x<=R&&D.y>=E&&D.y<=v&&D!==s&&D!==a&&Rs(o,d,h,y,u,_,D.x,D.y)&&Wt(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;A&&A.z>=x;){if(A.x>=b&&A.x<=R&&A.y>=E&&A.y<=v&&A!==s&&A!==a&&Rs(o,d,h,y,u,_,A.x,A.y)&&Wt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;D&&D.z<=M;){if(D.x>=b&&D.x<=R&&D.y>=E&&D.y<=v&&D!==s&&D!==a&&Rs(o,d,h,y,u,_,D.x,D.y)&&Wt(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function Rg(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ga(s,r)&&su(s,i,i.next,r)&&xr(s,r)&&xr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),vr(i),vr(i.next),i=n=r),i=i.next}while(i!==n);return Qi(i)}function Pg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bg(a,o)){let h=ru(a,o);a=Qi(a,a.next),h=Qi(h,h.next),_r(a,e,t,i,s,r,0),_r(h,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function kg(n,e,t,i){let s=[],r,a,o,h,u;for(r=0,a=e.length;r<a;r++)o=e[r]*i,h=r<a-1?e[r+1]*i:n.length,u=iu(n,o,h,i,!1),u===u.next&&(u.steiner=!0),s.push(Fg(u));for(s.sort(Lg),r=0;r<s.length;r++)t=Ig(s[r],t);return t}function Lg(n,e){return n.x-e.x}function Ig(n,e){let t=Ug(n,e);if(!t)return e;let i=ru(t,n);return Qi(i,i.next),Qi(t,t.next)}function Ug(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=r&&_>i&&(i=_,s=t.x<t.next.x?t:t.next,_===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,h=s.x,u=s.y,d=1/0,y;t=s;do r>=t.x&&t.x>=h&&r!==t.x&&Rs(a<u?r:i,a,h,u,a<u?i:r,a,t.x,t.y)&&(y=Math.abs(a-t.y)/(r-t.x),xr(t,n)&&(y<d||y===d&&(t.x>s.x||t.x===s.x&&Dg(s,t)))&&(s=t,d=y)),t=t.next;while(t!==o);return s}function Dg(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function Ng(n,e,t,i){let s=n;do s.z===0&&(s.z=ml(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Og(s)}function Og(n){let e,t,i,s,r,a,o,h,u=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<u&&(o++,i=i.nextZ,!!i);e++);for(h=u;o>0||h>0&&i;)o!==0&&(h===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,h--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,u*=2}while(a>1);return n}function ml(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Rs(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Bg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zg(n,e)&&(xr(n,e)&&xr(e,n)&&Vg(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||Ga(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ga(n,e){return n.x===e.x&&n.y===e.y}function su(n,e,t,i){let s=ia(Wt(n,e,t)),r=ia(Wt(n,e,i)),a=ia(Wt(t,i,n)),o=ia(Wt(t,i,e));return!!(s!==r&&a!==o||s===0&&na(n,t,e)||r===0&&na(n,i,e)||a===0&&na(t,n,i)||o===0&&na(t,e,i))}function na(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ia(n){return n>0?1:n<0?-1:0}function zg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&su(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function xr(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function Vg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ru(n,e){let t=new gl(n.i,n.x,n.y),i=new gl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ph(n,e,t,i){let s=new gl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var or=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];kh(e),Lh(i,e);let a=e.length;t.forEach(kh);for(let h=0;h<t.length;h++)s.push(a),a+=t[h].length,Lh(i,t[h]);let o=Eg.triangulate(i,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}};function kh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Lh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var La=class n extends gn{constructor(e=new jn([new ke(.5,.5),new ke(-.5,.5),new ke(-.5,-.5),new ke(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,h=e.length;o<h;o++){let u=e[o];a(u)}this.setAttribute("position",new Tt(s,3)),this.setAttribute("uv",new Tt(r,2)),this.computeVertexNormals();function a(o){let h=[],u=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,y=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,b=t.bevelThickness!==void 0?t.bevelThickness:.2,E=t.bevelSize!==void 0?t.bevelSize:b-.1,R=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Hg,A,D=!1,F,z,V,J;x&&(A=x.getSpacedPoints(d),D=!0,_=!1,F=x.computeFrenetFrames(d,!1),z=new ee,V=new ee,J=new ee),_||(v=0,b=0,E=0,R=0);let O=o.extractPoints(u),S=O.shape,W=O.holes;if(!or.isClockWise(S)){S=S.reverse();for(let Y=0,ve=W.length;Y<ve;Y++){let ue=W[Y];or.isClockWise(ue)&&(W[Y]=ue.reverse())}}let le=or.triangulateShape(S,W),c=S;for(let Y=0,ve=W.length;Y<ve;Y++){let ue=W[Y];S=S.concat(ue)}function k(Y,ve,ue){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ve,ue)}let N=S.length,H=le.length;function P(Y,ve,ue){let _e,ce,Ze,Ue=Y.x-ve.x,B=Y.y-ve.y,U=ue.x-Y.x,ne=ue.y-Y.y,fe=Ue*Ue+B*B,de=Ue*ne-B*U;if(Math.abs(de)>Number.EPSILON){let me=Math.sqrt(fe),Fe=Math.sqrt(U*U+ne*ne),De=ve.x-B/me,Ve=ve.y+Ue/me,it=ue.x-ne/Fe,at=ue.y+U/Fe,xe=((it-De)*ne-(at-Ve)*U)/(Ue*ne-B*U);_e=De+Ue*xe-Y.x,ce=Ve+B*xe-Y.y;let gt=_e*_e+ce*ce;if(gt<=2)return new ke(_e,ce);Ze=Math.sqrt(gt/2)}else{let me=!1;Ue>Number.EPSILON?U>Number.EPSILON&&(me=!0):Ue<-Number.EPSILON?U<-Number.EPSILON&&(me=!0):Math.sign(B)===Math.sign(ne)&&(me=!0),me?(_e=-B,ce=Ue,Ze=Math.sqrt(fe)):(_e=Ue,ce=B,Ze=Math.sqrt(fe/2))}return new ke(_e/Ze,ce/Ze)}let w=[];for(let Y=0,ve=c.length,ue=ve-1,_e=Y+1;Y<ve;Y++,ue++,_e++)ue===ve&&(ue=0),_e===ve&&(_e=0),w[Y]=P(c[Y],c[ue],c[_e]);let C=[],I,Q=w.concat();for(let Y=0,ve=W.length;Y<ve;Y++){let ue=W[Y];I=[];for(let _e=0,ce=ue.length,Ze=ce-1,Ue=_e+1;_e<ce;_e++,Ze++,Ue++)Ze===ce&&(Ze=0),Ue===ce&&(Ue=0),I[_e]=P(ue[_e],ue[Ze],ue[Ue]);C.push(I),Q=Q.concat(I)}for(let Y=0;Y<v;Y++){let ve=Y/v,ue=b*Math.cos(ve*Math.PI/2),_e=E*Math.sin(ve*Math.PI/2)+R;for(let ce=0,Ze=c.length;ce<Ze;ce++){let Ue=k(c[ce],w[ce],_e);Te(Ue.x,Ue.y,-ue)}for(let ce=0,Ze=W.length;ce<Ze;ce++){let Ue=W[ce];I=C[ce];for(let B=0,U=Ue.length;B<U;B++){let ne=k(Ue[B],I[B],_e);Te(ne.x,ne.y,-ue)}}}let q=E+R;for(let Y=0;Y<N;Y++){let ve=_?k(S[Y],Q[Y],q):S[Y];D?(V.copy(F.normals[0]).multiplyScalar(ve.x),z.copy(F.binormals[0]).multiplyScalar(ve.y),J.copy(A[0]).add(V).add(z),Te(J.x,J.y,J.z)):Te(ve.x,ve.y,0)}for(let Y=1;Y<=d;Y++)for(let ve=0;ve<N;ve++){let ue=_?k(S[ve],Q[ve],q):S[ve];D?(V.copy(F.normals[Y]).multiplyScalar(ue.x),z.copy(F.binormals[Y]).multiplyScalar(ue.y),J.copy(A[Y]).add(V).add(z),Te(J.x,J.y,J.z)):Te(ue.x,ue.y,y/d*Y)}for(let Y=v-1;Y>=0;Y--){let ve=Y/v,ue=b*Math.cos(ve*Math.PI/2),_e=E*Math.sin(ve*Math.PI/2)+R;for(let ce=0,Ze=c.length;ce<Ze;ce++){let Ue=k(c[ce],w[ce],_e);Te(Ue.x,Ue.y,y+ue)}for(let ce=0,Ze=W.length;ce<Ze;ce++){let Ue=W[ce];I=C[ce];for(let B=0,U=Ue.length;B<U;B++){let ne=k(Ue[B],I[B],_e);D?Te(ne.x,ne.y+A[d-1].y,A[d-1].x+ue):Te(ne.x,ne.y,y+ue)}}}te(),se();function te(){let Y=s.length/3;if(_){let ve=0,ue=N*ve;for(let _e=0;_e<H;_e++){let ce=le[_e];Se(ce[2]+ue,ce[1]+ue,ce[0]+ue)}ve=d+v*2,ue=N*ve;for(let _e=0;_e<H;_e++){let ce=le[_e];Se(ce[0]+ue,ce[1]+ue,ce[2]+ue)}}else{for(let ve=0;ve<H;ve++){let ue=le[ve];Se(ue[2],ue[1],ue[0])}for(let ve=0;ve<H;ve++){let ue=le[ve];Se(ue[0]+N*d,ue[1]+N*d,ue[2]+N*d)}}i.addGroup(Y,s.length/3-Y,0)}function se(){let Y=s.length/3,ve=0;ye(c,ve),ve+=c.length;for(let ue=0,_e=W.length;ue<_e;ue++){let ce=W[ue];ye(ce,ve),ve+=ce.length}i.addGroup(Y,s.length/3-Y,1)}function ye(Y,ve){let ue=Y.length;for(;--ue>=0;){let _e=ue,ce=ue-1;ce<0&&(ce=Y.length-1);for(let Ze=0,Ue=d+v*2;Ze<Ue;Ze++){let B=N*Ze,U=N*(Ze+1),ne=ve+_e+B,fe=ve+ce+B,de=ve+ce+U,me=ve+_e+U;He(ne,fe,de,me)}}}function Te(Y,ve,ue){h.push(Y),h.push(ve),h.push(ue)}function Se(Y,ve,ue){Ge(Y),Ge(ve),Ge(ue);let _e=s.length/3,ce=M.generateTopUV(i,s,_e-3,_e-2,_e-1);tt(ce[0]),tt(ce[1]),tt(ce[2])}function He(Y,ve,ue,_e){Ge(Y),Ge(ve),Ge(_e),Ge(ve),Ge(ue),Ge(_e);let ce=s.length/3,Ze=M.generateSideWallUV(i,s,ce-6,ce-3,ce-2,ce-1);tt(Ze[0]),tt(Ze[1]),tt(Ze[3]),tt(Ze[1]),tt(Ze[2]),tt(Ze[3])}function Ge(Y){s.push(h[Y*3+0]),s.push(h[Y*3+1]),s.push(h[Y*3+2])}function tt(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Wg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ka[s.type]().fromJSON(s)),new n(i,e.options)}},Hg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],h=e[i*3+1],u=e[s*3],d=e[s*3+1];return[new ke(r,a),new ke(o,h),new ke(u,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],h=e[t*3+2],u=e[i*3],d=e[i*3+1],y=e[i*3+2],_=e[s*3],b=e[s*3+1],E=e[s*3+2],R=e[r*3],v=e[r*3+1],x=e[r*3+2];return Math.abs(o-d)<Math.abs(a-u)?[new ke(a,1-h),new ke(u,1-y),new ke(_,1-E),new ke(R,1-x)]:[new ke(o,1-h),new ke(d,1-y),new ke(b,1-E),new ke(v,1-x)]}};function Wg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bs=class n extends pl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ct=class n extends gn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let h=Math.min(a+o,Math.PI),u=0,d=[],y=new ee,_=new ee,b=[],E=[],R=[],v=[];for(let x=0;x<=i;x++){let M=[],A=x/i,D=0;x===0&&a===0?D=.5/t:x===i&&h===Math.PI&&(D=-.5/t);for(let F=0;F<=t;F++){let z=F/t;y.x=-e*Math.cos(s+z*r)*Math.sin(a+A*o),y.y=e*Math.cos(a+A*o),y.z=e*Math.sin(s+z*r)*Math.sin(a+A*o),E.push(y.x,y.y,y.z),_.copy(y).normalize(),R.push(_.x,_.y,_.z),v.push(z+D,1-A),M.push(u++)}d.push(M)}for(let x=0;x<i;x++)for(let M=0;M<t;M++){let A=d[x][M+1],D=d[x][M],F=d[x+1][M],z=d[x+1][M+1];(x!==0||a>0)&&b.push(A,D,z),(x!==i-1||h<Math.PI)&&b.push(D,F,z)}this.setIndex(b),this.setAttribute("position",new Tt(E,3)),this.setAttribute("normal",new Tt(R,3)),this.setAttribute("uv",new Tt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ia=class n extends gn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],h=[],u=[],d=new ee,y=new ee,_=new ee;for(let b=0;b<=i;b++)for(let E=0;E<=s;E++){let R=E/s*r,v=b/i*Math.PI*2;y.x=(e+t*Math.cos(v))*Math.cos(R),y.y=(e+t*Math.cos(v))*Math.sin(R),y.z=t*Math.sin(v),o.push(y.x,y.y,y.z),d.x=e*Math.cos(R),d.y=e*Math.sin(R),_.subVectors(y,d).normalize(),h.push(_.x,_.y,_.z),u.push(E/s),u.push(b/i)}for(let b=1;b<=i;b++)for(let E=1;E<=s;E++){let R=(s+1)*b+E-1,v=(s+1)*(b-1)+E-1,x=(s+1)*(b-1)+E,M=(s+1)*b+E;a.push(R,v,M),a.push(v,x,M)}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zs=class n extends gn{constructor(e=new Ra(new ee(-1,-1,0),new ee(-1,1,0),new ee(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new ee,h=new ee,u=new ke,d=new ee,y=[],_=[],b=[],E=[];R(),this.setIndex(E),this.setAttribute("position",new Tt(y,3)),this.setAttribute("normal",new Tt(_,3)),this.setAttribute("uv",new Tt(b,2));function R(){for(let A=0;A<t;A++)v(A);v(r===!1?t:0),M(),x()}function v(A){d=e.getPointAt(A/t,d);let D=a.normals[A],F=a.binormals[A];for(let z=0;z<=s;z++){let V=z/s*Math.PI*2,J=Math.sin(V),O=-Math.cos(V);h.x=O*D.x+J*F.x,h.y=O*D.y+J*F.y,h.z=O*D.z+J*F.z,h.normalize(),_.push(h.x,h.y,h.z),o.x=d.x+i*h.x,o.y=d.y+i*h.y,o.z=d.z+i*h.z,y.push(o.x,o.y,o.z)}}function x(){for(let A=1;A<=t;A++)for(let D=1;D<=s;D++){let F=(s+1)*(A-1)+(D-1),z=(s+1)*A+(D-1),V=(s+1)*A+D,J=(s+1)*(A-1)+D;E.push(F,z,J),E.push(z,V,J)}}function M(){for(let A=0;A<=t;A++)for(let D=0;D<=s;D++)u.x=A/t,u.y=D/s,b.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ka[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ua=class extends Mi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Pt=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},es=class extends Pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Da=class extends Mi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ke(16777215),this.specular=new Ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function sa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Vs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,o=2*t-i;break;case Bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Fc:a=e,h=2*i-t;break;case Bc:a=1,h=i+s[1]-s[0];break;default:a=e-1,h=t}let u=(i-t)*.5,d=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(h-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,u=h-o,d=this._offsetPrev,y=this._offsetNext,_=this._weightPrev,b=this._weightNext,E=(i-t)/(s-t),R=E*E,v=R*E,x=-_*v+2*_*R-_*E,M=(1+_)*v+(-1.5-2*_)*R+(-.5+_)*E+1,A=(-1-b)*v+(1.5+b)*R+.5*E,D=b*v-b*R;for(let F=0;F!==o;++F)r[F]=x*a[d+F]+M*a[u+F]+A*a[h+F]+D*a[y+F];return r}},_l=class extends Vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,u=h-o,d=(i-t)/(s-t),y=1-d;for(let _=0;_!==o;++_)r[_]=a[u+_]*y+a[h+_]*d;return r}},xl=class extends Vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case la:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(s!==void 0&&Xg(s))for(let o=0,h=s.length;o!==h;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ho,r=e.length-1,a=1;for(let o=1;o<r;++o){let h=!1,u=e[o],d=e[o+1];if(u!==d&&(o!==1||u!==e[0]))if(s)h=!0;else{let y=o*i,_=y-i,b=y+i;for(let E=0;E!==i;++E){let R=t[y+E];if(R!==t[_+E]||R!==t[b+E]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let y=o*i,_=a*i;for(let b=0;b!==i;++b)t[_+b]=t[y+b]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,h=a*i,u=0;u!==i;++u)t[h+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=la;var ts=class extends Zn{};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=oa;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Zn{};vl.prototype.ValueTypeName="color";var bl=class extends Zn{};bl.prototype.ValueTypeName="number";var Ml=class extends Vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(i-t)/(s-t),u=e*o;for(let d=u+o;u!==d;u+=4)Fi.slerpFlat(r,0,a,u-o,a,u,h);return r}},br=class extends Zn{InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.DefaultInterpolation=la;br.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Zn{};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=oa;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Zn{};Sl.prototype.ValueTypeName="vector";var Ih={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},wl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,h,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,y){return u.push(d,y),this},this.removeHandler=function(d){let y=u.indexOf(d);return y!==-1&&u.splice(y,2),this},this.getHandler=function(d){for(let y=0,_=u.length;y<_;y+=2){let b=u[y],E=u[y+1];if(b.global&&(b.lastIndex=0),b.test(d))return E}return null}}},qg=new wl,Mr=class{constructor(e){this.manager=e!==void 0?e:qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tl=class extends Mr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ih.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=hr("img");function h(){d(),Ih.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(y){d(),s&&s(y),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",h,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",h,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Na=class extends Mr{constructor(e){super(e)}load(e,t,i,s){let r=new Ln,a=new Tl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Oa=class extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Fa=class extends Oa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bo=new Yt,Uh=new ee,Dh=new ee,El=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uh),Dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dh),t.updateMatrixWorld(),Bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Al=class extends El{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends Oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Dl="\\[\\]\\.:\\/",$g=new RegExp("["+Dl+"]","g"),Nl="[^"+Dl+"]",Yg="[^"+Dl.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Nl),Zg=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),Qg=new RegExp("^"+jg+Zg+Jg+Kg+"$"),e1=["material","materials","bones","map"],Cl=class{constructor(e,t,i){let s=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let h=i(o.children);if(h)return h}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===u){u=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Cl;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var vt=(()=>{let e=(m,f,l)=>new ee(m,f,l),t=(m,f=0,l=1)=>Math.max(f,Math.min(l,m)),i=(m,f,l)=>m+(f-m)*l,s=(m,f,l)=>{let p=t((m-f)/(l-f));return p*p*(3-2*p)},r=(m,f,l)=>{let p=t((m-f)/(l-f))-1;return p<=-1?0:1+2.7*p*p*p+1.7*p*p},a=m=>{let f=Math.sin(m*127.1+11.7)*43758.5453;return f-Math.floor(f)},o=(m,f,l)=>m>=f&&m<l,{sin:h,cos:u,PI:d,abs:y,max:_,min:b,floor:E}=Math,R,v,x,M,A,D,F,z={burik:{n:"Burik",px:150,q:.16,fps:9,sh:.9,k:1.22},sedang:{n:"Sedang",px:230,q:.34,fps:14,sh:.5,k:1.08},hd:{n:"HD",px:720,q:0,fps:24,sh:0,k:1}},V=document.createElement("canvas");V.width=V.height=720;let J=V.getContext("2d"),O={},S=(m,f=.5,l=0,p={})=>{let g=[m,f,l,JSON.stringify(p)].join();return O[g]||(O[g]=new Pt({color:m,roughness:_(.45,f),metalness:l*.3,...p}))},W=(m,f,l=0,p=0,g=0)=>{let T=new Gt(m,f);return T.position.set(l,p,g),T.castShadow=!0,T.receiveShadow=!0,T},X=(...m)=>{let f=new $t;return m.forEach(l=>l&&f.add(l)),f},le=(m,f=0,l=0,p=0)=>(m.rotation.set(f,l,p),m),c=(m,f,l=f,p=f)=>(m.scale.set(f,l,p),m),k=(m,f,l,p,g,T=28)=>W(new Ct(m,T,Math.round(T*.7)),f,l,p,g),N=(m,f,l,p,g,T,L,$=28)=>W(new cn(m,f,l,$),p,g,T,L),H=(m,f,l,p,g,T,L=d*2)=>W(new Ia(m,f,10,32,L),l,p,g,T);function P(m,f,l){let p=new jn,g=-m/2,T=-f/2;return p.moveTo(g+l,T),p.lineTo(g+m-l,T),p.quadraticCurveTo(g+m,T,g+m,T+l),p.lineTo(g+m,T+f-l),p.quadraticCurveTo(g+m,T+f,g+m-l,T+f),p.lineTo(g+l,T+f),p.quadraticCurveTo(g,T+f,g,T+f-l),p.lineTo(g,T+l),p.quadraticCurveTo(g,T,g+l,T),p}let w=(m,f,l=.02)=>{let p=new La(m,{depth:_(.001,f-2*l),bevelThickness:l,bevelSize:l,bevelSegments:3,curveSegments:14});return p.translate(0,0,-(f-2*l)/2),p},C=(m,f,l,p,g,T,L,$=.04)=>{let j=b($*.6,l*.3,.03);return W(w(P(m-2*j,f-2*j,_(.002,$-j)),l,j),p,g,T,L)},I=()=>{let m=new jn;return m.moveTo(0,-.5),m.bezierCurveTo(-.75,.05,-.5,.55,-.22,.5),m.bezierCurveTo(-.08,.48,0,.36,0,.28),m.bezierCurveTo(0,.36,.08,.48,.22,.5),m.bezierCurveTo(.5,.55,.75,.05,0,-.5),m},Q=(m=5,f=.5,l=.24)=>{let p=new jn;for(let g=0;g<m*2;g++){let T=d/2+g*d/m,L=g%2?l:f;p[g?"lineTo":"moveTo"](u(T)*L,h(T)*L)}return p.closePath(),p},q=(m,f,l,p=!1,g=60)=>W(new zs(new Ki(m.map(T=>e(T[0],T[1],T[2]||0)),p,"catmullrom",.5),g,f,14,p),l);function te(m,f,l){let p=document.createElement("canvas");p.width=m,p.height=f,l(p.getContext("2d"),m,f);let g=new pr(p);return g.colorSpace=Xt,g.anisotropy=4,g}let se=(m,f,l,p={})=>new Gt(new Si(m,f),new Kt({map:l,...p})),ye={ex:.3,ey:.6,er:.075,my:.25,mw:.17},Se={kucing:{n:"Kucing",c:"#d9d5cf",...{ex:.3,ey:.615,er:.09,my:.165,mw:.15,g:.15,ear:"kucing"},kaki:"#f4efe8"},babi:{n:"Babi gemoy",c:"#f7a9ba",ex:.27,ey:.575,er:.066,my:.235,mw:.12,g:1,ear:"babi",sn:"babi",perut:"#ffcad5",kaki:"#d77f95"},anjing:{n:"Shiba",c:"#dd9850",ex:.3,ey:.6,er:.052,my:.235,mw:.16,g:.4,ear:"anjing",sn:"anjing",perut:"#fbf1e2",kaki:"#fbf1e2"},hamster:{n:"Hamster",c:"#e0a15e",ex:.265,ey:.555,er:.078,my:.35,mw:.09,g:.95,ear:"bulat",e:[.13,.42,.5,"#f3a9a4"],perut:"#fbf1e2",kaki:"#f3a9a4"},kelinci:{n:"Kelinci",c:"#f6f1ea",ex:.24,ey:.59,er:.064,my:.345,mw:.09,g:.5,ear:"panjang",kaki:"#ffffff"},rakun:{n:"Rakun",c:"#8d8890",ex:.335,ey:.61,er:.055,my:.185,mw:.12,g:.3,ear:"bulat",e:[.16,.44,.46,"#d9d4d6"],kaki:"#3a363a"},kapibara:{n:"Kapibara",c:"#a97a4e",ex:.22,ey:.64,er:.047,my:.2,mw:.13,g:.6,ear:"bulat",e:[.09,.4,.52],sn:"kapibara",kaki:"#5b3c26"},panda:{n:"Panda",c:"#f7f4ee",ex:.295,ey:.59,er:.05,my:.24,mw:.1,g:.75,ear:"bulat",e:[.17,.45,.46,"","#1c191c"],sn:"panda",lengan:"#211e21",kaki:"#211e21"},koala:{n:"Koala",c:"#9aa0a8",ex:.27,ey:.57,er:.042,my:.19,mw:.09,g:.6,ear:"bulat",e:[.24,.55,.34,"#e8e4e4"],sn:"koala",perut:"#dcdcdc",kaki:"#6d727a"},monyet:{n:"Monyet",c:"#7a4a2b",ex:.36,ey:.58,er:.062,my:.26,mw:.17,g:.25,ear:"bulat",e:[.17,.64,.05,"#efc09a"],perut:"#efc09a",kaki:"#efc09a"},sapi:{n:"Sapi",c:"#f7f3ec",ex:.24,ey:.6,er:.056,my:.2,mw:.14,g:.55,ear:"sapi",sn:"sapi",kaki:"#3a2f2c"},harimau:{n:"Harimau",c:"#ee8f2c",ex:.3,ey:.585,er:.062,my:.215,mw:.13,g:.4,ear:"bulat",e:[.15,.43,.48,"#fdf3e4"],sn:"harimau",perut:"#fdf3e4",kaki:"#fdf3e4"},bebek:{n:"Bebek",c:"#ffd338",ex:.27,ey:.6,er:.06,my:.36,mw:.12,g:.7,ear:"jambul",sn:"bebek",kaki:"#ff8c1a",nm:1},ayam:{n:"Ayam",c:"#fbf8f2",ex:.28,ey:.58,er:.055,my:.36,mw:.1,g:.6,ear:"jengger",sn:"ayam",kaki:"#ff9d2e",nm:1},katak:{n:"Katak",c:"#6cb93c",ex:.24,ey:.68,er:.1,my:.31,mw:.3,g:.5,ear:"katak",perut:"#e6efb4",kaki:"#4f9430"},emot:{n:"Emot datar",c:"#ffce2e",ex:.31,ey:.6,er:.075,my:.3,mw:.17,g:.1,kaki:"#ffffff"},pocong:{n:"Pocong",c:"#ece9e0",ex:.35,ey:.58,er:.05,my:.28,mw:.08,g:.3,ear:"pocong",nk:1},kentang:{n:"Kentang",c:"#c99a5b",ex:.33,ey:.58,er:.058,my:.29,mw:.08,g:.9,ear:"tunas",nk:1},alien:{n:"Alien",c:"#a9cf9b",ex:.3,ey:.54,er:.11,my:.22,mw:.07,g:0,ear:"antena"},f1:{n:"Wajahku",u:1},f2:{n:"Wajah ke-2",u:1}},He=["hitam","oren","tabby","putih","abu"],Ge={hitam:"#1b1a1d",tabby:"#b08a63",oren:"#dd8436",putih:"#d9d5cf",abu:"#868c98"},tt=["#f79ab4","#ffffff","#ffd338","#ee8f2c","#e5423c","#8fd06a","#3fb6a8","#5b9bf0","#9a78e0","#8a5a38","#8b9099","#2a282d"],Y={biasa:{n:"Biasa"},melas:{n:"Melas",bul:1.45,til:-.75,cur:-1},julid:{n:"Julid",lid:.42,til:.6,cur:-.3},juling:{n:"Juling",crs:1,bul:1.12},melotot:{n:"Melotot",bul:1.75},ngantuk:{n:"Ngantuk",lid:.52,cur:-.2},nyengir:{n:"Nyengir",cur:1.5,squ:.55},manyun:{n:"Manyun",puc:.9,til:.3},panik:{n:"Panik",bul:1.4,opn:.45,cur:-1.2,til:-.4}},ve=m=>(He.includes(m.m)&&(m.w="@"+m.m,m.m="kucing"),Se[m.m]||(m.m="kucing"),m),ue=m=>m.m!="kucing"?m.m:m.w?.[0]=="@"?m.w.slice(1):m.w?"putih":"hitam",_e={},ce={},Ze=0,Ue={foto:"",f1:"",f2:""},B={};async function U(m,f,l){let p=Ue[m],g={burik:60,sedang:130}[p],T=B[m]=(B[m]||0)+1;if(!g)return;let L=document.createElement("canvas");L.width=L.height=g;let $=L.getContext("2d",{willReadFrequently:!0});$.imageSmoothingQuality="high",$.drawImage(f,0,0,g,g),At(L,z[p]);let j=L,he=await new Promise(be=>L.toBlob(be,"image/jpeg",p=="burik"?.18:.4));if(he)try{j=await createImageBitmap(he)}catch{}if(B[m]!=T)return;let pe=f.getContext("2d");pe.imageSmoothingQuality="low",pe.drawImage(j,0,0,f.width,f.height),j.close?.(),l(),Ze++}function ne(m,f){let l=_e[m],p=l.image,g=p.getContext("2d"),T=Se[m=="f1"?"babi":"anjing"],L={ex:T.ex,ey:T.ey,er:T.er,my:T.my,mw:T.mw};if(f)g.drawImage(f,0,0,384,384),Object.assign(Se[m],ye,{foto:1,sn:"",ear:"kucing",g:.2,perut:"",kaki:""});else{let Me=_e[m=="f1"?"babi":"anjing"]?.image;Me&&g.drawImage(Me,0,0,384,384),Object.assign(Se[m],L,{foto:0,sn:T.sn,ear:T.ear,g:T.g,perut:T.perut,kaki:T.kaki})}l.needsUpdate=!0;let $=g.getImageData(150,250,84,30).data,j=0,he=0,pe=0,be=$.length/4;for(let Me=0;Me<$.length;Me+=4)j+=$[Me],he+=$[Me+1],pe+=$[Me+2];Se[m].c="#"+[j,he,pe].map(Me=>Math.round(Me/be).toString(16).padStart(2,"0")).join(""),Se[m].v=(Se[m].v||0)+1,f&&U(m,p,()=>l.needsUpdate=!0)}let fe=(m,f)=>new Promise((l,p)=>new Na().load(m,g=>{g.colorSpace=Xt,f&&(g.wrapS=g.wrapT=$n,g.repeat.set(3,2)),l(g)},0,p)),de={},me=m=>de[m]=de[m]||Promise.all([fe("f/"+m+".webp"),fe("f/bulu_"+m+".webp",1)]).then(([f,l])=>{_e[m]=f,ce[m]=l}).catch(f=>{throw delete de[m],f}),Fe=m=>(m.chars||[]).map(f=>ue(ve(f))).filter(f=>!Se[f]?.u&&!_e[f]);async function De(m){for(let f of["f1","f2"])_e[f]=te(384,384,()=>{});await Promise.all(["hitam","rakun","babi","anjing"].map(me)),m&&await Promise.all(Fe(m).map(me)).catch(()=>{});for(let f of["f1","f2"])ne(f);nn(null)}let Ve="varying vec2 vU;varying float vW;uniform vec4 bx;void main(){vU=(position.xy-bx.xy)/bx.zw*.5+.5;vec4 w=modelMatrix*vec4(position,1.);vW=w.y;gl_Position=projectionMatrix*viewMatrix*w;}",it=`varying vec2 vU;varying float vW;uniform sampler2D map;uniform vec4 ey;uniform vec4 mo;uniform float bul,squ,opn,cur,til,puc,tee,wav,bl,crs,tn;uniform vec3 bs,tg;uniform vec2 lid,lk;uniform vec3 rim;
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
}`,at={polos:{n:"Badan kucing",cols:[]},kelinci:{n:"Kelinci",cols:["#f7a8c4","#ffffff","#b9a4e6","#ffe08a"]},beruang:{n:"Beruang",cols:["#9a5f36","#e8c08d","#f4b6c6","#6b4a3a"]},bebek:{n:"Bebek",cols:["#ffd21f","#ffffff","#ff9ec0","#8fd3f0"]},katak:{n:"Katak",cols:["#58b53c","#9bd54a","#3fae9c","#ef8fa8"]},dino:{n:"Dino",cols:["#3da66b","#7c86dc","#ef7b62","#a673d6"]},babi:{n:"Babi",cols:["#f49ab0","#f7bccb","#c98a7a"]},pisang:{n:"Pisang",cols:["#ffd92e","#b6d63a","#ff9f6b"]},jas:{n:"Pakai jas",cols:["#1e2028","#2b3f73","#5a5f6b","#7a1f2e"]},gaun:{n:"Pakai gaun",cols:["#ffffff","#f7b4c8","#c9304c","#bcd4f5"]},kaos:{n:"Pakai kaos",cols:["#ffffff","#e43c3c","#2f7be0","#222222","#ffd21f"]}},xe=["jas","gaun","kaos"],gt=[.63,.62,.52],Ye=(m={})=>new Da({shininess:28,specular:"#333333",...m});class rt{constructor(f){let l=this;l.sp=f,l.org=xe.includes(f),l.plain=f=="polos",l.mb=Ye(),l.ml=Ye(),l.mk=Ye(),l.mp=Ye(),l.md=Ye(),l.ms=Ye({color:"#e8b48c"}),l.mw=Ye({color:"#fff8ee"}),l.root=new $t,l.g=new $t,l.root.add(l.g);let p=(Pe,we,Re,ge,Ce,et=20)=>{let St=new Ct(Pe,et,14);return St.scale(we,Re,ge),St.computeVertexNormals(),W(St,Ce)},g=l.body=new $t;if(g.position.y=.58,l.g.add(g),f=="gaun"){let Pe=W(new cn(.17,.6,.78,18),l.mb,0,-.14,0);g.add(Pe,p(.25,1,.9,.8,l.mb)),g.children[1].position.y=.24}else if(l.org){if(g.add(p(.33,1,1.12,.72,l.mb)),f=="jas"){let Pe=W(new tn(.13,.36,3),l.mw,0,.12,.2);Pe.rotation.set(d-.18,0,0),Pe.scale.z=.35;let we=C(.055,.3,.03,Ye({color:"#c21f35"}),0,.08,.255,.01);we.rotation.x=-.1,g.add(Pe,we)}}else{g.add(p(.36,.95,1.12,.85,l.mb));let Pe=l.bel=p(.27,.95,1.08,.8,l.plain?l.mp:l.mw);Pe.position.set(0,-.03,.13),g.add(Pe)}let T=l.head=new $t;T.position.y=1.3,l.g.add(T);let L=p(1,...gt,l.org?l.md:l.mb,26);T.add(L);let $=(Pe,we,Re,ge,Ce,et)=>{let St=new $t;St.position.set(Pe,we,0);let Ot=new ii(ge,Re,5,10);return Ot.translate(0,-Re/2-ge*.3,0),St.add(W(Ot,Ce)),et&&St.add(W(new Ct(ge*1.12,10,8),et,0,-Re-ge*.55,0)),St},j=l.org?l.ms:l.plain?l.mk:null,he=f=="gaun"?l.ms:f=="kaos"?Ye({color:"#34507e"}):l.plain?l.ml:l.mb;l.aL=$(-.31,.84,.33,.085,f=="gaun"?l.ms:l.plain?l.ml:l.mb,j),l.aR=$(.31,.84,.33,.085,f=="gaun"?l.ms:l.plain?l.ml:l.mb,j),l.lL=$(-.15,.28,.12,.105,he,l.org?Ye({color:"#17171a"}):l.plain?l.mk:null),l.lR=$(.15,.28,.12,.105,he,l.org?Ye({color:"#17171a"}):l.plain?l.mk:null),l.g.add(l.aL,l.aR,l.lL,l.lR),l.ears=[];let pe=(Pe,we,Re,ge,Ce)=>{let et=X(Pe);et.position.set(we,Re,ge),et.rotation.z=Ce,et.userData.rz=Ce,T.add(et),l.ears.push(et)},be=Ye({color:"#f0899f"});for(let Pe of[-1,1]){if(f=="kelinci"){let we=new ii(.11,.5,5,12);we.scale(1,1,.5),we.translate(0,.36,0);let Re=new ii(.06,.42,5,10);Re.scale(1,1,.4),Re.translate(0,.36,.04),pe(X(W(we,l.mb),W(Re,be)),Pe*.22,.5,0,-Pe*.14)}if(f=="beruang"&&pe(X(p(.18,1,1,.6,l.mb,14),c(W(new Ct(.11,12,10),l.mw,0,0,.07),1,1,.6)),Pe*.46,.46,0,-Pe*.3),f=="babi"){let we=W(new tn(.16,.3,10),l.mb,0,.1,0);we.scale.z=.5,pe(we,Pe*.42,.46,.05,-Pe*.6)}if(f=="katak"){let we=W(new Ct(.13,14,10),l.mw,0,.03,.09);pe(X(W(new Ct(.17,14,10),l.mb),we,W(new Ct(.065,10,8),Ye({color:"#111"}),0,.03,.18)),Pe*.33,.56,.08,0)}}if(f=="bebek"){let Pe=Ye({color:"#ff8c1a"});T.add(c(W(new Ct(.2,16,10),Pe,0,.5,.42),1.35,.32,1.1));for(let we of[-1,1])T.add(W(new Ct(.05,10,8),Ye({color:"#111"}),we*.2,.62,.27))}if(f=="dino"){let Pe=Ye({color:"#ffd21f"});for(let we=0;we<6;we++){let Re=we*.42-.1,ge=W(new tn(.1,.2,4),Pe);ge.position.set(0,.63*u(Re),-.54*h(Re)),ge.rotation.x=-Re,T.add(ge)}for(let we=-3;we<4;we++){let Re=W(new tn(.045,.1,4),l.mw,we*.1,.5-.02*we*we,.36+0*we);Re.rotation.x=d,T.add(Re)}for(let we of[-1,1])T.add(W(new Ct(.06,10,8),Ye({color:"#111"}),we*.3,.56,.2))}if(f=="pisang"){let Pe=W(new cn(.05,.17,.36,10),l.mb,.03,.72,0);Pe.rotation.z=-.2,T.add(Pe,W(new cn(.055,.055,.08,10),Ye({color:"#5b3a1a"}),.075,.92,0))}if(f=="gaun"){let Pe=W(new Ct(.72,18,12,d,d,0,d*.62),Ye({color:"#fff",transparent:!0,opacity:.75,side:2}),0,.02,-.02);Pe.scale.set(1,1.15,.95),T.add(Pe)}l.cy=l.org?0:-.05,l.rx=l.org||l.plain?.6:.47,l.ry=l.org?.6:l.plain?.57:.5;let Me=new Ct(1.012,40,30,.25,d-.5,.2,d-.4);Me.scale(...gt),Me.scale(1,1,1.02);let $e=l.fu={map:{value:null},ey:{value:new qt},mo:{value:new qt},bx:{value:new qt(0,l.cy,l.rx,l.ry)},rim:{value:new ee},bl:{value:l.plain?1:0},lid:{value:new ke},lk:{value:new ke}};for(let Pe of["bul","squ","opn","cur","til","puc","tee","wav","crs","tn"])$e[Pe]={value:0};$e.bs={value:new Ke},$e.tg={value:new Ke};let je=new Gt(Me,new Yn({uniforms:$e,vertexShader:Ve,fragmentShader:it,transparent:!0}));if(je.renderOrder=2,T.add(je),l.eyes=[-1,1].map(Pe=>{let we=new $t,Re=W(w(I(),.12,.03),new Kt({color:"#f0183f"}));c(Re,.34,.34,.4);let ge=W(w(Q(),.12,.03),new Kt({color:"#ffc400"}));c(ge,.36,.36,.4);let Ce=new Kt({color:"#0a0a0a"}),et=X(le(C(.27,.05,.03,Ce,0,0,0,.005),0,0,.75),le(C(.27,.05,.03,Ce,0,0,0,.005),0,0,-.75));return we.add(Re,ge,et),T.add(we),{e:we,h:Re,st:ge,x:et,s:Pe}}),l.earF=new $t,l.snF=new $t,T.add(l.earF,l.snF),l.tail=new $t,l.tail.position.set(0,.4,-.28),l.g.add(l.tail),!l.plain)if(f=="dino"){let Pe=new tn(.2,.7,12);Pe.rotateX(-d/2-.25),Pe.translate(0,-.05,-.3),l.tail.add(W(Pe,l.mb))}else!l.org&&f!="katak"&&f!="pisang"&&l.tail.add(W(new Ct(.12,12,10),l.mw));l.acc={},l.accG=new $t,T.add(l.accG),l.p={}}look(f){let l=this;ve(f);let p=Se[f.m],g={...ye,...p},T=ue(f);l.F=g,l.E=Y[f.e]||Y.biasa,l.gm=f.g??p.g??.15;let L=f.w&&f.w[0]=="#"?f.w:"",$=f.m=="kucing"?Ge[L?"putih":T]:p.c,j=l.fu,he=!!p.foto;j.map.value=_e[T]||_e.hitam,j.ey.value.set(g.ex,g.ey,g.er,0),j.mo.value.set(.5,g.my,g.mw,0),j.tn.value=L&&!he?1:0,j.bs.value.set($),L&&j.tg.value.set(L);let pe=L||$,be=($e,je)=>"#"+new Ke($e).multiplyScalar(je).getHexString(),Me=($e,je)=>"#"+new Ke($e).lerp(new Ke("#fff"),je).getHexString();if(l.nm=p.nm,l.plain){let $e=ce[f.m=="f1"?he?"hitam":"babi":f.m=="f2"?he?"hitam":"anjing":T];l.rx=he?.47:.6,l.ry=he?.5:.57,j.bx.value.set(0,l.cy,l.rx,l.ry),j.bl.value=he?0:1;let je=new Ke("#fff");if(L){let Pe=new Ke(L),we=new Ke(he?"#ffffff":$);je.setRGB(b(1.5,Pe.r/_(.05,we.r)),b(1.5,Pe.g/_(.05,we.g)),b(1.5,Pe.b/_(.05,we.b)))}l.mb.map=L&&he?null:$e,l.mb.color.copy(je),p.lengan?(l.ml.map=null,l.ml.color.set(L?be(L,.35):p.lengan)):(l.ml.map=l.mb.map,l.ml.color.copy(je)),p.kaki&&!(f.m=="kucing"&&["hitam","putih"].includes(T)&&!L)?(l.mk.map=null,l.mk.color.set(L&&!["anjing","kucing","kelinci","harimau","monyet","bebek","ayam","emot"].includes(f.m)?be(L,.6):p.kaki)):(l.mk.map=l.mb.map,l.mk.color.copy(je)),l.bel.visible=!!p.perut,p.perut&&l.mp.color.set(L&&["babi","katak","koala"].includes(f.m)?Me(L,.5):p.perut),l.mb.emissive.set(pe).multiplyScalar(.15),l.ml.emissive.copy(p.lengan?l.ml.color:l.mb.emissive).multiplyScalar(p.lengan?.1:1),l.mk.emissive.copy(l.mk.map?l.mb.emissive:l.mk.color).multiplyScalar(l.mk.map?1:.14),l.mp.emissive.copy(l.mp.color).multiplyScalar(.14),[l.mb,l.ml,l.mk].forEach(Pe=>Pe.needsUpdate=!0)}else l.mb.color.set(f.col||at[l.sp].cols[0]),l.ms.color.set(he?p.c:pe);l.fitur(g,f,pe,be,Me),l.md.color.set(he?"#2b201c":pe),l.mb.needsUpdate=!0,l.eyes.forEach($e=>{let je=.5+$e.s*(.5-g.ex),Pe=(je-.5)*2*l.rx,we=l.cy+(g.ey-.5)*2*l.ry;$e.e.position.set(Pe,we,gt[2]*Math.sqrt(_(0,1-(Pe/gt[0])**2-(we/gt[1])**2))+.05),$e.e.rotation.y=$e.s*.35}),l.eyY=l.eyes[0].e.position.y,l.accG.clear(),Qe[f.acc]?.f&&l.accG.add(Qe[f.acc].f(l))}fitur(f,l,p,g,T){let L=this,$=L.earF,j=L.snF,he=(...we)=>{we.forEach(Re=>$.add(Re))};$.clear(),j.clear(),L.jaw=null;let pe=L.plain?L.mb:Ye({color:p}),be=(we,Re=28)=>Ye({color:we,shininess:Re,emissive:new Ke(we).multiplyScalar(.14)}),Me=(we,Re,ge,Ce,et,St=1,Ot=1,Rn=1,Zt=18)=>c(W(new Ct(we,Zt,Math.round(Zt*.7)),Re,ge,Ce,et),St,Ot,Rn);if(L.plain||L.org){L.ears=L.plain?[]:L.ears;let we=(Re,ge,Ce,et,St)=>{let Ot=X(Re);return Ot.position.set(ge,Ce,et),Ot.rotation.z=St,Ot.userData.rz=St,$.add(Ot),L.ears.push(Ot),Ot};L.org&&(L.ears=[]);for(let Re of[-1,1]){let ge=f.ear;if(ge=="kucing"||ge=="anjing"||ge=="babi"){let Ce=new jn,et=ge=="kucing"?.4:ge=="anjing"?.34:.36;Ce.moveTo(-.2,0),Ce.quadraticCurveTo(-.12,et*.75,.01,et),Ce.quadraticCurveTo(.05,et*1.02,.08,et*.85),Ce.quadraticCurveTo(.17,et*.5,.21,0),Ce.lineTo(-.2,0);let St=X(W(w(Ce,.1,.03),pe)),Ot=W(w(Ce,.03,.005),be(ge=="anjing"?"#fbeedd":ge=="babi"?g(p,.82):ue(l)=="hitam"&&l.m=="kucing"?"#4a3033":"#e59aa2"),0,.02,.05);c(Ot,.6,.68,1),St.add(Ot),c(St,Re,1,1);let Rn=we(St,Re*(ge=="babi"?.4:.36),ge=="babi"?.44:.42,ge=="babi"?.12:.02,-Re*(ge=="babi"?.5:.26));ge=="babi"&&(St.rotation.x=.85,St.position.z=.02)}if(ge=="bulat"){let[Ce,et,St,Ot,Rn]=f.e,Zt=X(Me(Ce,Rn?be(Rn):pe,0,0,0,1,1,.55));Ot&&Zt.add(Me(Ce*.64,be(Ot),0,-Ce*.05,Ce*.34,1,1,.5)),we(Zt,Re*et,St,0,-Re*.25)}if(ge=="panjang"){let Ce=new ii(.11,.5,6,14);Ce.scale(1,1,.5),Ce.translate(0,.34,0);let et=new ii(.06,.42,5,10);et.scale(1,1,.4),et.translate(0,.34,.04),we(X(W(Ce,pe),W(et,be("#f6a3b2"))),Re*.2,.48,0,-Re*(Re>0?.12:.2))}if(ge=="sapi"){we(X(Me(.17,pe,0,0,0,1.25,.62,.45),Me(.1,be("#f0a3a8"),0,-.01,.06,1.25,.6,.4)),Re*.7,.26,0,-Re*.25);let Ce=W(new tn(.07,.24,12),be("#e9dcc0"),Re*.24,.62,0);Ce.rotation.z=-Re*.3,he(Ce)}if(ge=="katak"&&we(X(Me(.19,pe,0,0,0)),Re*.31,.42,.12,0),ge=="antena"){let Ce=N(.012,.012,.34,be("#6f9a62"),Re*.2,.7,0,8);Ce.rotation.z=-Re*.3,he(Ce,Me(.055,be("#e8f06a",80),Re*.255,.87,0))}}if(f.ear=="jambul")for(let Re=-1;Re<2;Re++){let ge=W(new tn(.04,.22,8),pe,Re*.05,.68,0);ge.rotation.z=-Re*.45,he(ge)}if(f.ear=="jengger"&&[[-.13,.6,.09],[0,.67,.115],[.13,.61,.09]].forEach(([Re,ge,Ce])=>he(Me(Ce,be("#e02b2b"),0,ge,-Re,.55,1,1))),f.ear=="tunas"){he(N(.015,.02,.16,be("#5f8f3a"),.05,.68,0,8));for(let Re of[-1,1]){let ge=Me(.09,be("#7cc04a"),.05+Re*.08,.78,0,1.1,.3,.6);ge.rotation.z=Re*.5,he(ge)}}if(f.ear=="pocong"){let Re=W(new tn(.17,.34,14),pe,0,.86,0);Re.rotation.x=d,he(Re,le(H(.075,.03,be("#cfc9b8"),0,.7,0),d/2),Me(.12,pe,0,.62,0,1.2,.7,1))}}let $e=(we,Re,ge=0)=>{let Ce=(we-.5)*2*L.rx,et=L.cy+(Re-.5)*2*L.ry;return[Ce,et,gt[2]*Math.sqrt(_(.02,1-(Ce/gt[0])**2-(et/gt[1])**2))+ge]},je=L.rx/.6,Pe=(we,Re,ge,Ce,et,St,Ot,Rn)=>{let Zt=$e(ge,Ce,et*je),js=Me(we*je,Re,...Zt,St,Ot,Rn);return j.add(js),js};if(f.sn=="babi"){let we=be(g(p,.93),50),Re=$e(.5,.4,.05*je),ge=new jn;ge.absellipse(0,0,.135*je,.1*je,0,d*2);let Ce=W(w(ge,.17*je,.035*je),we,...Re);Ce.rotation.x=.04,j.add(Ce);for(let et of[-1,1]){let St=Me(.03*je,be(g(p,.38),5),Re[0]+et*.052*je,Re[1]+.004,Re[2]+.083*je,.8,1.25,.35);j.add(St)}}if(f.sn=="anjing"&&(Pe(.17,be("#fbf1e2"),.5,.35,0,1.05,.72,.8),Pe(.058,be("#17120f",90),.5,.425,.115,1.25,.85,.8)),f.sn=="kapibara"){let we=Pe(.25,be(g(p,.92)),.5,.33,-.02,1.02,.8,.95);for(let Re of[-1,1])Pe(.026,be("#2a1810"),.5+Re*.065,.4,.195,1,.75,.5)}if(f.sn=="panda"&&(Pe(.14,be("#ffffff"),.5,.335,0,1.1,.75,.7),Pe(.052,be("#17120f",90),.5,.385,.085,1.3,.8,.7)),f.sn=="koala"&&Pe(.13,be("#2b272b",70),.5,.42,.02,.72,1.05,.7),f.sn=="sapi"){let we=be(l.w?g(p,.85):"#f2aeb0",40);Pe(.21,we,.5,.33,-0,1.25,.78,.7);for(let Re of[-1,1])Pe(.032,be("#6d3a40",5),.5+Re*.09,.365,.135,1,1.2,.5)}if(f.sn=="harimau"&&Pe(.05,be("#e0788a",60),.5,.385,.02,1.35,.85,.7),f.sn=="bebek"){let we=be("#ff8c1a",60);Pe(.17,we,.5,.42,.05,1.2,.36,1);let Re=Pe(.15,be("#e87410",40),.5,.385,.035,1.05,.3,.85);L.jaw=[Re,Re.position.y]}if(f.sn=="ayam"){let we=be("#ffa62e",60),Re=(Ce,et,St,Ot)=>{let Rn=$e(.5,et,.07*je),Zt=W(new tn(.085*je,St*je,12),Ot,...Rn);return Zt.rotation.x=d/2+Ce,Zt.scale.x=1.15,j.add(Zt),Zt};Re(.12,.43,.26,we);let ge=Re(-.06,.395,.2,be("#e88a1a",40));L.jaw=[ge,ge.position.y];for(let Ce of[-1,1])Pe(.055,be("#e02b2b"),.5+Ce*.045,.29,.05,.8,1.35,.6)}if(L.tail.visible=!(L.plain&&f.nk),L.plain){L.tail.clear();let we=f.ear,Re=(ge,Ce)=>W(new zs(new Ki(ge.map(et=>e(...et))),26,Ce,8),pe);if(we=="kucing")L.tail.add(Re([[0,0,0],[.1,0,-.2],[.34,.14,-.28],[.46,.42,-.22],[.38,.66,-.2]],.05));else if(we=="babi"){let ge=[];for(let Ce=0;Ce<=16;Ce++)ge.push([u(Ce*.8)*.055,.06+h(Ce*.8)*.055,-.08-Ce*.013]);L.tail.add(Re(ge,.022))}else if(we=="anjing"){let ge=[];for(let Ce=0;Ce<=12;Ce++)ge.push([.02,.12+h(Ce*.42-1.2)*.15,-.12-u(Ce*.42-1.2)*.13]);L.tail.add(Re(ge,.065))}else["harimau","monyet","rakun","sapi"].includes(l.m)?L.tail.add(Re([[0,0,0],[-.08,-.02,-.22],[-.34,.1,-.3],[-.5,.36,-.24],[-.42,.6,-.2]],l.m=="rakun"?.085:.042)):["katak","emot","alien","pocong","kentang"].includes(l.m)||L.tail.add(Me(l.m=="kelinci"?.13:.09,pe,0,.02,-.04))}}reset(){this.p={hw:1,x:0,y:0,z:0,ry:0,rx:0,rz:0,sq:1,s:1,hx:0,hy:0,hz:0,aL:[.05,.22],aR:[.05,.22],lL:0,lR:0,eye:"buka",lx:0,ly:0,lid:0,mouth:"w",brow:0,blush:1,walk:null,tail:0,ear:0,blink:1}}apply(f){let l=this,p=l.p,g=l.fu,T=p.y,L=p.rz,$=p.aL,j=p.aR,he=p.lL,pe=p.lR;if(p.walk!=null){let Jt=p.walk;he+=h(Jt)*.8,pe-=h(Jt)*.8,T+=y(u(Jt))*.05,L+=h(Jt)*.09,p.keep||($=[$[0]-h(Jt)*.5,$[1]],j=[j[0]+h(Jt)*.5,j[1]])}l.root.position.set(p.x,T,p.z),l.root.rotation.set(p.rx,p.ry,L),l.root.scale.setScalar(p.s);let be=p.sq,Me=l.gm,$e=p.walk!=null?h(p.walk*2)*.035*Me:h(f*7)*.012*Me;l.g.scale.set(1/Math.sqrt(be),be,1/Math.sqrt(be));let je=l.org?.45:1;l.body.scale.set(1+.55*Me*je+$e,1+.04*Me-$e,1+.46*Me*je+$e),l.head.scale.set((1+.13*Me)*p.hw,1-.02*Me-(p.hw-1)*.35,1+.05*Me),l.head.rotation.set(p.hx,p.hy,p.hz),l.aL.rotation.set(-$[0],0,-$[1]),l.aR.rotation.set(-j[0],0,j[1]),[[l.aL,$,-1],[l.aR,j,1]].forEach(([Jt,Ti,wu])=>{let kr=_(s(Ti[1],1,2),s(Ti[0],1.7,2.2));Jt.position.set(wu*(.29+.22*kr+.1*Me),.84+.07*kr-.03*Me,.08*kr);let rc=1+.38*Me;Jt.scale.set(rc,1+.6*kr,rc)}),l.lL.position.x=-.15-.06*Me,l.lR.position.x=.15+.06*Me;for(let Jt of[l.lL,l.lR])Jt.scale.set(1+.35*Me,1,1+.35*Me);l.lL.rotation.x=-he,l.lR.rotation.x=-pe,l.tail.rotation.set(0,h(f*2.6)*.25+p.tail,0),l.ears.forEach((Jt,Ti)=>{Jt.rotation.z=Jt.userData.rz+(Ti?-1:1)*p.ear});let Pe=p.eye,we=p.mouth,Re=(f+.7)%3.1,ge=p.blink&&Re<.16&&Pe=="buka"?1:0,Ce=(Jt,Ti)=>g[Jt].value=Ti,et=l.E,St={senyum:1.3,buka:.6,lebar:1,sedih:-1.6,mewek:-1.6,gigi:.4}[we]||(Pe=="senang"?.9:0),Ot={buka:.55,lebar:1,o:.85,o2:.4,mewek:.6,gigi:.42}[we]||0,Rn={cium:1,gembung:.6,o:.35,o2:.6}[we]||0;Ce("bul",(Pe=="kaget"?1.75:Pe=="kecil"?.7:1)*(Pe=="kaget"?b(1.15,et.bul||1):et.bul||1)),Ce("squ",Pe=="senang"?.42:et.squ||1),Ce("til",(p.brow||0)*.8+(et.til||0));let Zt=_(ge,p.lid*.45,et.lid||0,Pe=="merem"?1:0);Pe=="kaget"&&(Zt=0),g.lid.value.set(Zt,Pe=="kedip"?1:Zt),g.lk.value.set(p.lx,p.ly),Ce("crs",et.crs||0);let js=_(Ot,et.opn||0);Ce("opn",l.nm?0:js),l.jaw&&(l.jaw[0].position.y=l.jaw[1]-.075*js,l.jaw[0].rotation.z=0),Ce("cur",St||et.cur||0),Ce("puc",Rn||et.puc||0),Ce("tee",we=="gigi"||we=="lebar"?1:0),Ce("wav",we=="ombak"?1:0),l.eyes.forEach(Jt=>{Jt.h.visible=Pe=="cinta",Jt.st.visible=Pe=="bintang",Jt.x.visible=Pe=="silang";let Ti=1+.13*h(f*11);Jt.e.scale.setScalar(Ti)})}}let Qe={polos:{n:"Polos"},pita:{n:"Pita",f:()=>{let m=S("#ff4f7f",.55),f=X(k(.06,m));for(let l of[-1,1]){let p=W(new tn(.12,.2,20),m,l*.12,0,0);p.rotation.z=l*d/2,p.scale.z=.55,f.add(p)}return f.position.set(.3,.56,.2),f.rotation.set(-.3,.2,-.35),f}},pesta:{n:"Topi pesta",f:()=>{let m=te(256,128,(p,g,T)=>{p.fillStyle="#ff4f7f",p.fillRect(0,0,g,T);let L=["#ffd23f","#ffffff","#3fc1ff"];for(let $=0;$<8;$++)p.fillStyle=L[$%3],p.beginPath(),p.moveTo($*32,0),p.lineTo($*32+14,0),p.lineTo($*32+46,T),p.lineTo($*32+32,T),p.fill()}),f=W(new tn(.22,.46,32),new Pt({map:m,roughness:.5}),0,.22,0),l=X(f,k(.07,S("#ffd23f",.8),0,.46,0));return l.position.set(.06,.5,.05),l.rotation.z=-.12,l}},mahkota:{n:"Mahkota",f:()=>{let m=S("#ffc53a",.22,.85),f=X(W(new cn(.24,.22,.12,32,1,!0),new Pt({color:"#ffc53a",roughness:.22,metalness:.85,side:2})));for(let l=0;l<7;l++){let p=l/7*d*2,g=W(new tn(.055,.16,12),m,h(p)*.235,.12,u(p)*.235);f.add(g,k(.028,S(l%2?"#ff3d6e":"#3fb6ff",.1),h(p)*.235,.21,u(p)*.235,12))}return f.position.set(0,.58,.02),f}},hitam:{n:"Kacamata hitam",f:m=>{let f=S("#050505",.4),l=S("#ffffff",.4),p=X(C(1.06,.055,.06,f,0,.1,0,.002));for(let L of[-1,1])p.add(C(.38,.055,.06,f,L*.24,.05,0,.002),C(.32,.055,.06,f,L*.24,0,0,.002),C(.2,.055,.06,f,L*.24,-.05,0,.002),C(.055,.055,.065,l,L*.24-.1,.05,0,.002),C(.055,.055,.065,l,L*.24-.045,0,0,.002));return p.position.set(0,m.eyY,.62),p;let g=S("#0b0b10",.06,.3),T=X();for(let L of[-1,1]){let $=C(.3,.2,.05,g,L*.2,0,0,.08);$.rotation.y=L*.28,T.add($)}return T.add(C(.12,.035,.04,g,0,.05,.03,.01)),T.position.set(0,m.sp=="katak"?.42:.04,m.sp=="katak"?.6:.68),T}},bulat:{n:"Kacamata bulat",f:m=>{let f=S("#d19a3a",.2,.9),l=X();for(let p of[-1,1]){let g=H(.15,.014,f,p*.22,0,0);g.rotation.y=p*.3,l.add(g)}return l.add(N(.01,.01,.12,f,0,.03,.03).rotateZ(d/2)),l.position.set(0,m.eyY,.6),l}},headphone:{n:"Headphone",f:()=>{let m=S("#ff5d8a",.35),f=X(H(.66,.04,m,0,0,0,d));for(let l of[-1,1]){let p=N(.17,.17,.13,m,l*.68,-.02,0);p.rotation.z=d/2;let g=N(.12,.12,.15,S("#fff",.4),l*.68,-.02,0);g.rotation.z=d/2,f.add(p,g)}return f}},syal:{n:"Syal",f:()=>{let m=S("#e23b4e",.95),f=S("#fff3e4",.95),l=H(.33,.1,m,0,-.56,.02);l.rotation.x=d/2,l.scale.z=.9;let p=C(.17,.36,.08,m,.2,-.74,.33,.03),g=C(.17,.05,.085,f,.2,-.84,.33,.01);return X(l,p,g)}},peci:{n:"Peci",f:()=>{let m=X(W(new cn(.4,.43,.3,24),S("#141316",.8)));return m.scale.z=.85,m.position.set(0,.6,-.02),m.rotation.x=-.08,m}},helmproyek:{n:"Helm proyek",f:()=>{let m=S("#ffd21f",.35),f=W(new Ct(.56,22,10,0,d*2,0,d/2),m);f.scale.set(1,.72,.9);let l=W(new cn(.66,.66,.04,24),m,0,0,.05);l.scale.z=.95;let p=X(f,l,C(.1,.05,.95,m,0,.4,0,.01));return p.position.set(0,.38,0),p.rotation.x=-.14,p}},santa:{n:"Topi Santa",f:()=>{let m=S("#dd2136",.9),f=S("#ffffff",.95),l=W(new zs(new Ki([e(0,0,0),e(.02,.25,0),e(.2,.4,0),e(.42,.28,.03)]),20,.1,14),m),p=W(new tn(.34,.5,28),m,0,.2,0),g=H(.34,.075,f,0,0,0);g.rotation.x=d/2;let T=X(p,l,g,k(.09,f,.45,.24,.03));return T.position.set(.02,.5,.02),T.rotation.z=-.1,T}},bunga:{n:"Bunga telinga",f:()=>{let m=X(k(.05,S("#ffd23f",.6)));for(let f=0;f<6;f++){let l=f/6*d*2,p=k(.065,S("#fff",.7),u(l)*.085,h(l)*.085,0,14);p.scale.z=.45,m.add(p)}return m.position.set(.42,.36,.38),m.rotation.set(-.3,.7,0),m}},helm:{n:"Topi kuncup",f:()=>{let m=S("#57a845",.5),f=p=>{let g=k(.13,m,p*.12,.17,0,18);return g.scale.set(1.1,.25,.6),g.rotation.z=p*.5,g},l=X(N(.018,.022,.2,m,0,.07,0),f(1),f(-1));return l.position.set(0,.56,.02),l}}},Le,qe,ut,Ut,Xe=()=>{let m=ut.image,f=m.getContext("2d");f.fillStyle="#d9b77e",f.fillRect(0,0,384,512),f.fillStyle="rgba(120,70,20,.18)";for(let l=0;l<40;l++)f.fillRect(a(l)*384,a(l+9)*512,30*a(l+3),3);f.fillStyle="#2a1708",f.textAlign="center",f.font="900 82px Georgia,serif",f.fillText("DICARI",192,86),f.drawImage(Le.image,62,108,260,260),f.globalCompositeOperation="color",f.fillStyle="#a8783c",f.fillRect(62,108,260,260),f.globalCompositeOperation="source-over",f.strokeStyle="#2a1708",f.lineWidth=6,f.strokeRect(62,108,260,260),f.font="700 34px Georgia,serif",f.fillText("PENCURI HATI",192,416),f.font="700 30px Georgia,serif",f.fillText("Hadiah: seblak 1",192,466),ut.needsUpdate=!0},Ee={kamera(){let m=S("#f6ead0",.42),f=S("#1c1a20",.35),l=S("#e5345a",.3),p=S("#cfd3da",.2,.9),g=X(C(.62,.4,.26,m,0,0,0,.07),C(.66,.13,.36,m,0,-.17,.04,.05),C(.625,.05,.265,l,0,.02,0,.01)),T=X(N(.15,.16,.1,f),N(.125,.13,.12,p),N(.1,.1,.14,f),N(.075,.075,.145,S("#25305c",.05,.4)),k(.022,S("#fff",.1,0,{emissive:"#fff"}),-.025,.075,-.025,10));return T.rotation.x=d/2,T.position.set(0,.03,.17),g.add(T,C(.14,.09,.04,S("#fff",.15,0,{emissive:"#fff6d0",emissiveIntensity:.35}),.2,.12,.13,.02),C(.1,.07,.04,f,-.2,.12,.13,.02),N(.035,.035,.05,l,-.22,.22,.02),C(.46,.02,.03,f,0,-.19,.215,.005),C(.18,.09,.16,m,.12,.23,-.02,.03)),g},foto(){let m=X(C(.62,.74,.03,S("#fffdf7",.6),0,0,0,.02)),f=se(.52,.52,Le);f.position.set(0,.05,.0165);let l=se(.52,.52,te(8,8,p=>{p.fillStyle="#5b7480",p.fillRect(0,0,8,8)}),{transparent:!0});return l.position.set(0,.05,.0175),m.add(f,l),m.userData.dev=l.material,l.material.userData.foto=1,m},bingkai(){let m=X(C(.86,.86,.07,S("#7a4a22",.6),0,0,0,.02),C(.74,.74,.08,S("#d8a83c",.5),0,0,0,.01)),f=se(.66,.66,Le);return f.position.z=.045,m.add(f),m},hp(){let m=X(C(.36,.68,.05,S("#24202c",.25),0,0,0,.06));return m.userData.scr=se(.31,.62,te(256,512,Ie)),m.userData.scr.position.z=.0265,m.add(m.userData.scr,N(.03,.03,.02,S("#111",.1),-.1,.26,-.03).rotateX(d/2)),m},hpfoto(){let m=X(C(.5,.875,.05,S("#24202c",.25),0,0,0,.07)),f=se(.45,.45*1.8,Le),l=f.geometry.attributes.uv;for(let p=0;p<4;p++)l.setX(p,.5+(l.getX(p)-.5)/1.8);return f.position.z=.0265,m.add(f),m},buket(){let m=X(),f=W(new tn(.24,.6,28,1,!0),new Pt({color:"#fff2dc",roughness:.8,side:2}),0,-.2,0);f.rotation.x=d,m.add(f),["#ff4f7f","#ff8fb0","#ffd23f","#ffffff","#ff6b4a","#c78cff","#ff4f7f"].forEach((g,T)=>{let L=T*2.4,$=T?.13:0,j=X(k(.035,S(T==2?"#a86a1c":"#ffd23f",.6),0,.03,0,12));for(let he=0;he<7;he++){let pe=he/7*d*2,be=k(.05,S(g,.7),u(pe)*.065,0,h(pe)*.065,12);be.scale.y=.5,j.add(be)}j.position.set(u(L)*$,.15+(T?0:.06),h(L)*$),j.rotation.set(h(L)*.5,0,-u(L)*.5),m.add(j)});for(let g=0;g<8;g++){let T=g*.8,L=k(.07,S("#4fa35a",.7),u(T)*.2,.09,h(T)*.2,10);L.scale.set(1,.35,.6),m.add(L)}let p=H(.1,.02,S("#ff4f7f",.5),0,-.22,0);return p.rotation.x=d/2,m.add(p),m},hati(){return X(c(W(w(I(),.36,.14),S("#ff2f5e",.18)),1))},mangkuk(){let m=X(),f=[];for(let L=0;L<=12;L++){let $=L/12*d/2;f.push(new ke(.12+.26*h($),-.2+.22*(1-u($))))}let l=W(new yr(f,40),new Pt({color:"#e33e4b",roughness:.25,side:2}));m.add(l,N(.13,.15,.05,S("#e33e4b",.25),0,-.21,0),le(H(.38,.018,S("#fff",.3),0,.02,0),d/2));let p=m.userData.isi=X(N(.355,.34,.03,S("#e0a04a",.2),0,-.02,0));for(let L=0;L<9;L++){let $=H(.09+.03*(L%4),.017,S("#ffe08a",.5),(a(L)-.5)*.25,.01,(a(L+9)-.5)*.25);$.rotation.x=d/2+(a(L+3)-.5)*.5,p.add($)}for(let L=0;L<3;L++)p.add(k(.075,S("#8a5a3c",.7),.14-.12*L,.03,-.15+.03*L,16));let g=k(.085,S("#fff",.4),.17,.03,.1,16);g.scale.y=.5;let T=k(.05,S("#ffb11f",.3),.17,.055,.1,14);T.scale.y=.5,p.add(g,T);for(let L=0;L<8;L++)p.add(C(.03,.012,.03,S("#4caf50",.6),(a(L+20)-.5)*.5,.025,(a(L+30)-.5)*.5,.004));return m.add(p),m},sumpit(){let m=X();for(let f of[-1,1]){let l=N(.014,.009,.75,S("#8b5a2b",.6),f*.03,.2,0);l.rotation.z=f*.05,m.add(l)}for(let f=0;f<5;f++)m.add(q([[(f-2)*.018,-.12],[(f-2)*.022+.01,-.3],[(f-2)*.018-.01,-.5]],.011,S("#ffe08a",.5),!1,10));return m},boba(){let m=X(W(new cn(.18,.135,.46,32),new es({color:"#e7b98a",roughness:.12,transmission:0,clearcoat:1})),N(.192,.192,.03,S("#fff",.2),0,.24,0)),f=c(k(.185,new es({color:"#fff",roughness:.05,transparent:!0,opacity:.45}),0,.25,0),1,.55,1);f.castShadow=!1,m.add(f,le(N(.026,.026,.55,S("#ff4f7f",.3),.04,.42,0),0,0,-.12));for(let p=0;p<18;p++){let g=p*2.4,T=-.19+.045*E(p/7);m.add(k(.03,S("#2a1712",.15),u(g)*(.137+.004*E(p/7)),T,h(g)*(.137+.004*E(p/7)),12))}let l=W(w(I(),.05,.01),S("#fff",.4),0,.05,.165);return c(l,.14),m.add(l),m},kopi(){let m=X(W(new cn(.17,.14,.28,32),S("#fff6e8",.25)),N(.15,.15,.01,S("#4b2a1a",.2),0,.137,0),le(H(.09,.025,S("#fff6e8",.25),.2,0,0),0,0,0)),f=W(w(I(),.04,.01),S("#ff4f7f",.4),0,0,.158);return c(f,.12),m.add(f),m},kue(){let m=X(N(.62,.62,.03,S("#fff",.2),0,.015,0),N(.46,.46,.26,S("#ffc3d2",.6),0,.16,0),N(.32,.32,.22,S("#fff3e0",.6),0,.4,0));for(let f=0;f<16;f++){let l=f/16*d*2;if(m.add(k(.055,S("#fff",.5),u(l)*.44,.29,h(l)*.44,12)),f<11){let p=f/11*d*2;m.add(k(.045,S("#ff6d92",.5),u(p)*.3,.51,h(p)*.3,12))}}for(let f=0;f<6;f++){let l=f/6*d*2,p=W(new tn(.045,.09,14),S("#e8243c",.3),u(l)*.39,.335,h(l)*.39);p.rotation.x=d,m.add(p)}m.userData.api=[];for(let f=0;f<3;f++){let l=(f-1)*.15;m.add(N(.018,.018,.18,S(["#3fb6ff","#ffd23f","#7ed36b"][f],.4),l,.6,.02));let p=c(k(.035,new Kt({color:"#ffb52e"}),l,.73,.02,12),.8,1.6,.8);p.castShadow=!1,m.add(p),m.userData.api.push(p)}return m},kado(){let m=X(C(.62,.5,.62,S("#7d5bd6",.45),0,.25,0,.03));m.add(C(.12,.505,.63,S("#ffd23f",.35),0,.25,0,.01),C(.63,.505,.12,S("#ffd23f",.35),0,.25,0,.01));let f=m.userData.tutup=X(C(.68,.12,.68,S("#8f6fe6",.45),0,0,0,.03),C(.12,.125,.69,S("#ffd23f",.35),0,0,0,.01),C(.69,.125,.12,S("#ffd23f",.35),0,0,0,.01));for(let l of[-1,1]){let p=H(.1,.032,S("#ffd23f",.35),l*.1,.13,0);p.rotation.z=l*.4,f.add(p)}return f.position.y=.55,m.add(f),m},tinju(){let m=X(),f=S("#e8263d",.25);m.add(c(k(.22,f,0,.62,0),1,1.05,.95),c(k(.09,f,.19,.56,.06),1,1.4,1),N(.13,.13,.12,S("#fff",.5),0,.4,0));let l=[];for(let p=0;p<60;p++)l.push([u(p*.7)*.08,p/60*.4,h(p*.7)*.08]);return m.add(q(l,.016,S("#c7ccd4",.2,.9),!1,160)),m},mik(){return X(N(.045,.03,.34,S("#2a2630",.3)),k(.085,S("#c9ced6",.35,.8),0,.21,0),le(H(.075,.014,S("#ff4f7f",.3),0,.17,0),d/2))},gitar(){let m=S("#d9893d",.3),f=new jn;f.moveTo(0,-.32),f.bezierCurveTo(-.34,-.32,-.32,-.02,-.17,.02),f.bezierCurveTo(-.1,.06,-.24,.12,-.2,.24),f.bezierCurveTo(-.14,.36,.14,.36,.2,.24),f.bezierCurveTo(.24,.12,.1,.06,.17,.02),f.bezierCurveTo(.32,-.02,.34,-.32,0,-.32);let l=X(W(w(f,.12,.02),m),le(N(.075,.075,.005,S("#2b1609",.5),0,.05,.062),d/2),C(.06,.6,.04,S("#4a2b18",.5),0,.62,.05,.01),C(.1,.14,.04,m,0,.96,.05,.02),C(.16,.03,.03,S("#4a2b18",.5),0,-.16,.07,.005));for(let p=0;p<4;p++){let g=N(.003,.003,1.08,S("#eee",.2,.8),-.018+p*.012,.38,.082);l.add(g)}return l},toa(){let m=X(W(new cn(.09,.27,.42,32,1,!0),new Pt({color:"#fff",roughness:.3,side:2})),N(.1,.1,.16,S("#e8344f",.3),0,.27,0),le(H(.27,.025,S("#e8344f",.3),0,-.21,0),d/2),C(.06,.2,.07,S("#2a2630",.4),0,.22,-.15,.02));return m.rotation.x=-d/2,X(m)},papan(){let m=X(C(1.15,.6,.05,S("#f1cf9b",.7),0,0,0,.05),N(.028,.028,.7,S("#b97b45",.7),0,-.5,-.02)),f=document.createElement("canvas");f.width=512,f.height=256;let l=new pr(f);l.colorSpace=Xt;let p=se(1.05,.525,l,{transparent:!0});return p.position.z=.028,m.add(p),m.userData.tulis=g=>{if(m.userData.x==g)return;m.userData.x=g;let T=f.getContext("2d");T.clearRect(0,0,512,256),T.fillStyle="#b01f45",T.textAlign="center",T.textBaseline="middle";let L=150;do T.font=`800 ${L}px "Baloo 2",sans-serif`,L-=6;while(T.measureText(g).width>470&&L>30);T.fillText(g,256,136),l.needsUpdate=!0},m},laptop(){let m=S("#c9cfd9",.3,.6),f=X(C(.8,.52,.03,m,0,.26,0,.03)),l=se(.73,.45,te(256,160,(g,T,L)=>{g.fillStyle="#1d2440",g.fillRect(0,0,T,L);for(let $=0;$<9;$++)g.fillStyle=["#ff8fb0","#7be0c3","#ffd479","#9db4ff"][$%4],g.fillRect(14+$%3*14,14+$*15,40+a($)*120,7)}));l.position.set(0,.26,.017);let p=c(W(w(I(),.03,.01),S("#fff",.3)),.12);return p.position.set(0,.26,-.018),f.add(l,p),f.position.set(0,.02,-.26),f.rotation.x=-.2,X(C(.8,.03,.52,m,0,0,0,.02),C(.7,.012,.26,S("#2c3040",.6),0,.018,-.06,.005),f)},meja(){let m=S("#dba56c",.55),f=X(C(1.9,.08,.8,m,0,.62,0,.03));for(let l of[-.85,.85])for(let p of[-.3,.3])f.add(N(.04,.03,.6,m,l,.3,p));return f},bantal(){let m=c(k(.42,S("#ffd3de",.95)),1.25,.42,.8);return X(m)},selimut(){let m=te(256,256,l=>{l.fillStyle="#8fb7f2",l.fillRect(0,0,256,256),l.fillStyle="#fff";for(let p=0;p<5;p++)for(let g=0;g<5;g++)l.beginPath(),l.arc(p*52+g%2*26,g*52+14,8,0,7),l.fill()}),f=new Ct(.7,40,26,0,d*2,0,d/2);return f.scale(1.15,.72,1.02),X(W(f,new Pt({map:m,roughness:.95})),le(c(H(.72,.07,S("#fff",.95),0,.03,0),1.12,1,1),d/2))},payung(){let m=X(),f=8;for(let l=0;l<f;l++){let p=new Ct(.95,8,10,l/f*d*2,d*2/f,0,1.15);p.scale(1,.62,1),m.add(W(p,new Pt({color:l%2?"#fff":"#ff5d86",roughness:.5,side:2}),0,-.35,0))}return m.add(N(.018,.018,1.35,S("#6b4630",.5),0,-.42,0),H(.07,.018,S("#6b4630",.5),.07,-1.1,0,-d),k(.03,S("#6b4630"),0,.26,0)),m},terompet(){let m=X(W(new cn(.16,.03,.55,28,1,!0),new Pt({map:te(128,128,f=>{f.fillStyle="#ffd23f",f.fillRect(0,0,128,128),f.fillStyle="#e8344f";for(let l=0;l<8;l+=2)f.fillRect(0,l*16,128,16)}),side:2,roughness:.35})));for(let f=0;f<12;f++){let l=f/12*d*2,p=C(.03,.12,.01,S(["#3fb6ff","#ff4f7f","#7ed36b"][f%3],.5),u(l)*.18,.3,h(l)*.18,.004);p.rotation.z=-u(l)*.6,p.rotation.x=h(l)*.6,m.add(p)}return m.rotation.x=d/2,X(m)},balon(){let m=X();return[["#ff4f7f",-.22,0],["#3fb6ff",.22,.05],["#ffd23f",0,.35]].forEach(([f,l,p])=>{let g=c(k(.23,new es({color:f,roughness:.15,clearcoat:1}),l,p,0),1,1.18,1);m.add(g,q([[l,p-.27],[l*.5,-.6],[0,-1]],.005,S("#fff",.5),!1,10))}),m},dompet(){let m=S("#6b3f22",.8),f=X(C(.62,.46,.05,m,0,0,0,.03)),l=se(.4,.36,Le),p=l.geometry.attributes.uv;l.position.set(0,0,.03);let g=new $t,T=C(.62,.46,.05,m,0,.23,0,.03),L=se(.5,.34,te(64,48,$=>{$.fillStyle="#8a5633",$.fillRect(0,0,64,48),$.fillStyle="#e34b5c",$.fillRect(6,8,40,26),$.fillStyle="#4d86d6",$.fillRect(12,14,44,28)}));return L.position.set(0,.23,-.03),L.rotation.y=d,g.add(T,L),g.position.set(0,-.23,.05),f.add(l,g),f.userData.tutup=g,f},kaosfoto(){let m=new Ct(.365,24,16,d/2-.8,1.6,d/2-.78,1.56);return m.scale(.99,1.14,.9),X(new Gt(m,new Kt({map:Le})))},spanduk(){let m=X(C(2.7,1.5,.03,S("#e3202f",.8),0,0,0,.01)),f=se(1.2,1.2,Le);f.position.set(-.6,0,.02);let l=te(384,384,g=>{g.fillStyle="#fff",g.textAlign="center",g.font='900 92px "Arial Black",Arial,sans-serif',["MILIK","SAYA"].forEach((T,L)=>g.fillText(T,192,140+L*96))}),p=se(1.3,1.3,l,{transparent:!0});p.position.set(.66,0,.02),m.add(f,p);for(let g of[-1,1])m.add(N(.008,.008,2.4,S("#777"),g*1.3,1.9,0,6));return m},kanvas(){let m=S("#b57a45",.8),f=X(C(1.02,1.02,.06,S("#fff",.8),0,1,0,.01)),l=se(.94,.94,Le);l.position.set(0,1,.035),f.add(l);for(let g of[-1,1]){let T=N(.03,.03,1.75,m,g*.38,.8,-.08,8);T.rotation.z=-g*.12,f.add(T)}let p=N(.03,.03,1.7,m,0,.75,-.4,8);return p.rotation.x=.35,f.add(p,C(1.1,.05,.14,m,0,.46,.02,.01)),f},kuas(){return X(N(.018,.018,.42,S("#d9a05b",.7),0,0,0,8),N(.028,.012,.1,S("#e3203f",.8),0,.25,0,8))},poster(){let m=X(C(.96,1.28,.02,S("#b9925a",.9),0,0,0,.005)),f=se(.94,1.26,ut);f.position.z=.013,m.add(f);for(let l of[-1,1])m.add(W(new Ct(.03,8,6),S("#777"),l*.4,.57,.02));return m},palu(){let m=X(N(.028,.028,.5,S("#c98f4e",.8),0,0,0,8)),f=N(.07,.07,.26,S("#777b84",.5,.8),0,.26,0,10);return f.rotation.x=d/2,m.add(f),m},tv(){let m=X(C(1.3,1.05,.7,S("#5a4636",.7),0,.62,-.1,.06),C(.98,.8,.04,S("#1b1b1e",.4),-.1,.64,.26,.08)),f=se(.84,.68,Le);f.position.set(-.1,.64,.285);let l=te(48,40,g=>{for(let T=0;T<1920;T++){let L=a(T)*255|0;g.fillStyle=`rgb(${L},${L},${L})`,g.fillRect(T%48,T/48|0,1,1)}});l.magFilter=pn,l.wrapS=l.wrapT=$n;let p=se(.84,.68,l,{transparent:!0});p.position.set(-.1,.64,.29),m.add(f,p);for(let g of[.84,.66])m.add(N(.05,.05,.05,S("#c9b37a"),.51,g,.27,12).rotateX(d/2));for(let g of[-1,1]){let T=N(.01,.01,.7,S("#999"),g*.2,1.42,-.1,6);T.rotation.z=-g*.5,m.add(T)}for(let g of[-1,1])m.add(N(.03,.02,.2,S("#3a2c20"),g*.5,.05,-.1,8));return m.userData.semut=p,p.material.userData.foto=1,m},guling(){let m=new ii(.3,1,6,16);m.scale(1,1,.7);let f=W(m,S("#f3f0f7",.95)),l=se(.5,.72,Le),p=l.geometry.attributes.uv;for(let g=0;g<4;g++)p.setX(g,.5+(p.getX(g)-.5)*.7);return l.position.set(0,.08,.215),X(f,l)},fotokaki(){let m=X(C(1.1,1.26,.05,S("#fffef8",.8),0,.98,0,.02)),f=se(.94,.94,Le);f.position.set(0,1.06,.03),m.add(f);let l=S("#e8b48c",.8),p=S("#1a1a1c",.7),g=(T,L,$)=>{let j=new $t;return j.position.set(T,L,0),j.add(N(.04,.035,$,l,0,-$/2,0,8)),j};return m.userData.kk=[-1,1].map(T=>{let L=g(T*.24,.38,.32);return L.add(c(W(new Ct(.08,10,8),p,0,-.33,.05),1,.6,1.6)),m.add(L),L}),m.userData.tt=[-1,1].map(T=>{let L=g(T*.55,.95,.42);return L.add(W(new Ct(.06,10,8),l,0,-.44,0)),m.add(L),L}),m},balonfoto(){let m=X();[["#e3203f",-.2,1.5],["#2f7be0",.22,1.55],["#ffd21f",0,1.86]].forEach(([p,g,T])=>m.add(c(k(.24,Ye({color:p,shininess:60}),g,T,0,16),1,1.16,1),q([[g,T-.28],[g*.4,.9],[0,.45]],.007,S("#555"),!1,8)));let f=X(C(.72,.84,.03,S("#fffef8",.8),0,0,0,.01)),l=se(.6,.6,Le);return l.position.set(0,.05,.018),f.add(l),m.add(f),m},kuefoto(){let m=X(Ee.kue());m.userData=m.children[0].userData;let f=X(C(.52,.52,.03,S("#fff"),0,0,0,.02)),l=se(.46,.46,Le);return l.position.z=.018,f.add(l,N(.012,.012,.3,S("#ddd"),0,-.38,0,6)),f.position.set(0,.98,-.14),m.add(f),m},gerbang(){let m=X(),f=S("#ffffff",.6),l=H(1.25,.06,f,0,1.35,0,d);m.add(l);for(let p of[-1,1])m.add(N(.06,.06,1.35,f,p*1.25,.67,0,10));for(let p=0;p<30;p++){let g=p/29*d,T=["#e3203f","#ffffff","#f7a8c4"][p%3];m.add(W(new Bs(.1+.05*a(p),0),S(T,.9),-u(g)*1.25+(a(p+2)-.5)*.1,1.35+h(g)*1.25,.05))}return m},donat(){let m=X(le(H(.17,.085,S("#d99a55",.8),0,0,0),0)),f=H(.17,.088,S("#ff8fb3",.4),0,0,.018);f.scale.z=.82,m.add(f);for(let l=0;l<16;l++){let p=l*2.4,g=C(.03,.011,.011,S(zt[l%6],.6),u(p)*(.13+.08*a(l)),h(p)*(.13+.08*a(l)),.092,.003);g.rotation.z=p*2,m.add(g)}return m},jariL(){return Z(1)},jariR(){return Z(-1)},bantalan(){return X(C(2.2,.22,1.3,S("#5b9bf0",.8),0,.11,0,.08))},kardus(){let m=S("#c99a62",.85),f=S("#b5854e",.85),l=X(C(1.3,.75,.05,m,0,.375,.45,.01),C(1.3,.75,.05,m,0,.375,-.45,.01));for(let g of[-1,1]){l.add(C(.05,.75,.9,f,g*.63,.375,0,.01));let T=C(.45,.03,.9,m,g*.84,.7,0,.01);T.rotation.z=-g*.6,l.add(T)}let p=se(.36,.36,te(128,128,g=>{g.strokeStyle="#7a5227",g.lineWidth=8,g.lineCap="round",g.beginPath(),g.moveTo(40,100),g.lineTo(40,30),g.moveTo(20,50),g.lineTo(40,28),g.lineTo(60,50),g.moveTo(92,100),g.lineTo(92,30),g.moveTo(72,50),g.lineTo(92,28),g.lineTo(112,50),g.stroke()}),{transparent:!0});return p.position.set(.35,.4,.478),l.add(p),l},pompomL(){return Oe("#ff4f7f")},pompomR(){return Oe("#ffd23f")},angka(){let m=new Pt({color:"#ffc23a",roughness:.14,metalness:.9}),f={2:[[-.26,.28],[-.1,.5],[.16,.48],[.25,.26],[.05,-.06],[-.26,-.45],[-.02,-.46],[.28,-.44]],0:null,7:[[-.27,.44],[0,.46],[.27,.45],[.12,.08],[-.03,-.25],[-.1,-.5]]},l=X();return[2,0,2,7].forEach((p,g)=>{let T=p?q(f[p],.115,m):q([[0,.48],[-.25,.25],[-.26,-.2],[0,-.48],[.26,-.2],[.25,.25]],.115,m,!0);if(p){let L=f[p];T.add(k(.115,m,...L[0],0,16),k(.115,m,...L.at(-1),0,16))}T.position.x=(g-1.5)*.82,l.add(T)}),l},seru(){let m=S("#ff1f3d",.2,0,{emissive:"#c0001c",emissiveIntensity:.35});return X(N(.085,.045,.36,m,0,.26,0),k(.085,m,0,.26+.18,0),k(.065,m,0,-.03,0))},tanya(){let m=S("#3b6bff",.2,0,{emissive:"#1636c0",emissiveIntensity:.35});return X(q([[-.13,.3],[-.08,.43],[.08,.44],[.13,.3],[.02,.18],[0,.08]],.045,m),k(.055,m,0,-.05,0),k(.045,m,-.13,.3,0),k(.045,m,0,.08,0))},titik(){let m=S("#3a49c9",.25,0,{emissive:"#1c2a90",emissiveIntensity:.3});return X(k(.06,m,-.18,0,0),k(.06,m,0,0,0),k(.06,m,.18,0,0))},marah(){let m=S("#ff2b3f",.3,0,{emissive:"#c0001c",emissiveIntensity:.3}),f=X();for(let l=0;l<4;l++){let p=H(.1,.028,m,0,0,0,d/2),g=l*d/2;p.position.set(u(g+d/4)*.19,h(g+d/4)*.19,0),p.rotation.z=g+d,f.add(p)}return f},bola(){let m=new Pt({color:"#fff",metalness:1,roughness:.12,flatShading:!0});return X(W(new Bs(.32,3),m),N(.012,.012,1.4,S("#888",.3,.8),0,1,0))}};function Z(m){let f=S("#efc09a",.7),l=X(),p=(T,L,$,j,he)=>{let pe=W(new ii(.075,$,5,10),f,T,L,0);pe.rotation.z=j,l.add(pe)};p(-.02,.09,.24,m*1.35),p(-.02,-.09,.2,m*1.8),l.add(c(W(new Ct(.17,14,10),f,m*.26,0,0),1,1.05,.7));let g=N(.1,.12,.8,S("#e5423c",.8),m*.72,-.02,0,12);return g.rotation.z=d/2,l.add(g),l}function Oe(m){let f=X();for(let l=0;l<46;l++){let p=1-2*(l+.5)/46,g=l*2.4,T=Math.sqrt(1-p*p),L=W(new tn(.028,.24,5),S(l%3?m:"#fff",.4));L.position.set(u(g)*T*.13,p*.13,h(g)*T*.13),L.lookAt(L.position.clone().multiplyScalar(3)),L.rotateX(d/2),f.add(L)}return f}function Ie(m,f,l){m.fillStyle="#f8d5e2",m.fillRect(0,0,f,l),m.fillStyle="#fff",m.fillRect(0,0,f,58),m.fillStyle="#ff8fb0",m.beginPath(),m.arc(38,30,17,0,7),m.fill(),m.fillStyle="#333",m.fillRect(66,24,90,12);let p=(g,T,L,$,j)=>{m.fillStyle=j?"#ff9dbb":"#fff",m.beginPath(),m.roundRect(g,T,L,40,16),m.fill(),m.fillStyle=j?"#fff":"#c9b3bd",m.fillRect(g+14,T+16,L-46,8),j&&(m.strokeStyle="#fff",m.lineWidth=3,m.beginPath(),m.moveTo(g+L-24,T+22),m.lineTo(g+L-18,T+28),m.lineTo(g+L-9,T+15),m.stroke())};p(14,80,120,40),p(80,140,160,40,1),p(110,196,130,40,1),p(60,252,180,40,1),p(130,308,110,40,1),p(90,364,150,40,1),p(120,420,120,40,1)}function Be(m,f,l){let p=_e.rakun?.image;m.fillStyle="#8a8f98",m.fillRect(0,0,f,l),p&&m.drawImage(p,0,0,f,l),m.fillStyle="rgba(0,0,0,.62)",m.fillRect(0,l*.8,f,l*.2),m.fillStyle="#fff",m.textAlign="center",m.font=`700 ${l*.1}px Arial,sans-serif`,m.fillText("FOTOMU DI SINI",f/2,l*.935)}let ze={},ct={hati:[()=>w(I(),.35,.12),()=>new Pt({roughness:.2,emissive:"#a00018",emissiveIntensity:.5})],bintang:[()=>w(Q(4,.5,.13),.12,.03),()=>new Kt],kertas:[()=>new ni(.09,.14,.006),()=>new Pt({roughness:.4})],titik:[()=>new Ct(.5,18,8),()=>new Kt],air:[()=>{let m=new Ct(.5,14,12),f=m.attributes.position;for(let l=0;l<f.count;l++){let p=f.getY(l);if(p>0){let g=1-p*1.7;f.setX(l,f.getX(l)*_(.06,g)),f.setZ(l,f.getZ(l)*_(.06,g)),f.setY(l,p*1.6)}}return m.computeVertexNormals(),m},()=>new es({roughness:.05,clearcoat:1,emissive:"#1f6fd0",emissiveIntensity:.3})],z:[()=>{let m=new jn;return[[-.4,.5],[.42,.5],[.42,.3],[-.1,-.28],[.42,-.28],[.42,-.5],[-.42,-.5],[-.42,-.3],[.1,.28],[-.4,.28]].forEach((f,l)=>m[l?"lineTo":"moveTo"](...f)),w(m,.25,.05)},()=>new Pt({roughness:.3})],not:[()=>{let m=w(P(.1,.8,.03),.14,.03);m.translate(.22,.25,0);let f=new Ct(.25,16,12);f.scale(1.1,.8,.6),f.translate(0,-.2,0);let l=w(P(.3,.14,.03),.14,.03);return l.rotateZ(-.5),l.translate(.36,.56,0),Et([m,f,l])},()=>new Pt({roughness:.25})],uang:[()=>new ni(.42,.2,.008),()=>new Pt({roughness:.7,map:te(256,128,m=>{m.fillStyle="#fff",m.fillRect(0,0,256,128),m.strokeStyle="#b8b8c8",m.lineWidth=6,m.strokeRect(10,10,236,108),m.fillStyle="#d8d8e6",m.beginPath(),m.arc(128,64,34,0,7),m.fill(),m.fillStyle="#8c8ca8",m.font="800 34px sans-serif",m.textAlign="center",m.fillText("Rp",128,76),m.fillRect(24,24,36,10),m.fillRect(196,94,36,10)})})],asap:[()=>new Ct(.5,14,10),()=>new Pt({roughness:1,transparent:!0,opacity:.75})],uap:[()=>new Ct(.5,14,10),()=>new Kt({transparent:!0,opacity:.28,depthWrite:!1})],hujan:[()=>new cn(.006,.006,.3,5),()=>new Kt({transparent:!0,opacity:.65})]};function Et(m){let f=0;m=m.map(L=>L.index?L.toNonIndexed():L),m.forEach(L=>f+=L.attributes.position.count);let l=new Float32Array(f*3),p=new Float32Array(f*3),g=0;m.forEach(L=>{l.set(L.attributes.position.array,g),p.set(L.attributes.normal.array,g),g+=L.attributes.position.array.length});let T=new gn;return T.setAttribute("position",new bn(l,3)),T.setAttribute("normal",new bn(p,3)),T}let Dt=new mn,wt=new Ke;function dt(m,f,l,p,g=.1,T="#fff",L=0,$=0,j=0,he){if(g<=.001)return;let pe=ze[m];if(!pe){let be=new Ta(ct[m][0](),ct[m][1](),420);be.frustumCulled=!1,be.castShadow=!["titik","asap","hujan","bintang"].includes(m),be.setColorAt(0,wt),v.add(be),pe=ze[m]={m:be,n:0}}pe.n>=420||(Dt.position.set(f,l,p),Dt.rotation.set(L,$,j),Dt.scale.set(g,he||g,g),Dt.updateMatrix(),pe.m.setMatrixAt(pe.n,Dt.matrix),pe.m.setColorAt(pe.n,wt.set(T)),pe.n++)}let zt=["#ff4f7f","#ffd23f","#3fb6ff","#7ed36b","#c78cff","#ff8a3d"],dn={kerlip(){},hati(m,f,l,p,g,T,L={}){for(let $=0;$<l;$++){let j=m-f-$*(L.gap??.13),he=L.L||1.7;if(j<0||j>he)continue;let pe=j/he;dt("hati",p+(a($)-.5)*(L.w||1.2)+h(j*4+$)*.08,g+pe*(L.h||1.3),T+(a($+5)-.5)*.4,(.1+.12*a($+2))*b(1,j*7)*(1-s(pe,.7,1)),"#f0183f",0,h(j*3+$)*.7,h(j*2+$)*.25)}},kilau(m,f,l,p,g,T=1.6,L=1.8,$="#ffc93a"){for(let j=0;j<f;j++){let he=(m*.9+a(j))%1,pe=E(m*.9+a(j));dt("bintang",l+(a(j+pe*7)-.5)*T,p+(a(j+pe*3+40)-.5)*L,g+a(j+3)*.3,h(he*d)*(.08+.13*a(j+9)),$,0,0,he*.8)}},kertas(m,f,l,p={}){for(let g=0;g<l;g++){let T=m-f-a(g)*(p.sp??.25);if(T<0)continue;let L,$;if(p.jatuh){let j=(T*.45+a(g+7))%1;L=(a(g)-.5)*4+h(T*2+g)*.2,$=3.4-j*3.6}else{let j=2.2+a(g+1)*2.6;L=(a(g+3)-.5)*3.6*(1-Math.exp(-T*1.6))+(p.x||0),$=_(.01,(p.y??.6)+j*T*Math.exp(-T*.55)-.95*T*T*.8)}dt("kertas",L,$,(a(g+6)-.5)*1.6+(p.z||0),1,zt[g%6],T*5*($>.02)+g,T*4*($>.02)+g,g)}},api(m,f,l,p,g,T,L=1){let $=m-f;if(!($<-.55||$>1.5)){if($<0){let j=($+.55)/.55;for(let he=0;he<5;he++)dt("titik",l+h(j*20+he)*.02,i(0,p,j)-he*.09,g,.05-.008*he,"#ffe6a0");return}for(let j=0;j<54;j++){let he=1-2*(j+.5)/54,pe=j*2.4,be=Math.sqrt(1-he*he),Me=(1-Math.exp(-$*3.2))*L,$e=1-s($,.7,1.5);for(let je=0;je<3;je++){let Pe=Me*(1-je*.09);dt("titik",l+u(pe)*be*Pe,p+he*Pe-$*$*.22,g+h(pe)*be*Pe*.6,(.055-.014*je)*$e*($>.5&&a(j+E(m*18))>.6?.3:1),je?T:"#fff3cf")}}}},air(m,f,l=14){let p=f.p;for(let g of[-1,1])for(let T=0;T<l/2;T++){let L=(m*1.25+T/(l/2)+(g>0?.09:0))%1,$=g*(.3+L*.62),j=1.42+L*.75-L*L*1.95;dt("air",p.x+$*u(p.ry)+.55*h(p.ry),_(.03,j)+p.y,p.z+.55*u(p.ry)-$*h(p.ry),.09*(1-L*.3),"#7cc8ff",0,0,-g*(.7-L*1.6))}},z(m,f,l,p){for(let g=0;g<3;g++){let T=(m*.42+g/3)%1;dt("z",f+T*.55+h(T*6)*.06,l+T*.9,p,.06+.17*T*(1-s(T,.8,1)),["#5b74ff","#8a6bff","#3fb6ff"][g],0,-.2,h(T*5)*.25)}},not(m,f,l,p,g=1.6,T=5){for(let L=0;L<T;L++){let $=(m*.55+L/T)%1;dt("not",f+(L%2?1:-1)*(g*.35+$*.4),l+$*1.1,p,.24*h(b(1,$*4)*d/2)*(1-s($,.75,1)),zt[L%6],0,0,h(m*6+L)*.3)}},uang(m,f,l){for(let p=0;p<l;p++){let g=m-f-a(p)*.6;if(g<0)continue;let T=(g*.42+a(p+7))%1;dt("uang",(a(p+E(g*.42+a(p+7))*3)-.5)*3.6+h(g*2.4+p)*.25,3.3-T*3.4,(a(p+2)-.5)*1.7,1,["#ff8a9c","#8fb4ff","#ff8a9c","#9fe0a8"][p%4],1.2+h(g*4+p),g*2+p,h(g*3+p)*.6)}},asap(m,f,l,p,g,T=8,L=1,$="#fff"){for(let j=0;j<T;j++){let he=(m-f)*1.5-a(j)*.2;if(he<0||he>1)continue;let pe=j/T*d*2;dt("asap",l+u(pe)*.5*he*L,p+y(h(pe))*.25*he*L,g+h(pe)*.3*he,.34*h(b(1,he*3)*d/2)*(1-he)*L,$)}},hujan(m,f=130){for(let l=0;l<f;l++){let p=(m*1.9+a(l))%1;dt("hujan",(a(l+3)-.5)*4.6,3.6-p*3.8,(a(l+8)-.5)*3-.2,1,"#d5ecff"),p>.93&&dt("titik",(a(l+3)-.5)*4.6,.03,(a(l+8)-.5)*3-.2,.05,"#d5ecff")}},gerak(m,f,l,p,g=14,T="#1b1420"){for(let L=0;L<g;L++){let $=L/g*d*2+a(L+E(m*14))*.3,j=1.35+a(L+E(m*14)*3)*.3;dt("titik",f+u($)*j,l+h($)*j,p,.035,T,0,0,$,.035),dt("titik",f+u($)*(j+.1),l+h($)*(j+.1),p,.025,T)}}},ci=(m,f,l)=>te(16,512,(p,g,T)=>{let L=p.createLinearGradient(0,0,0,T);L.addColorStop(0,m),L.addColorStop(.6,f),L.addColorStop(1,l||f),p.fillStyle=L,p.fillRect(0,0,g,T)}),jt=()=>{let m=new Gt(new Si(30,30),new Ua({opacity:.3}));return m.rotation.x=-d/2,m.receiveShadow=!0,m},Mn=(m,f=0)=>{let l=new Gt(new Si(40,40),m);return l.rotation.x=-d/2,l.position.y=f,l.receiveShadow=!0,l},Bi={putih:{n:"Putih",f:()=>({g:X(jt()),bg:new Ke("#fff")})},bening:{n:"Transparan",f:()=>({g:X(),bg:null})},pink:{n:"Pink",f:()=>({g:X(jt()),bg:new Ke("#ffd0de")})},langit:{n:"Biru",f:()=>({g:X(jt()),bg:new Ke("#bfe3ff")})},kuning:{n:"Kuning",f:()=>({g:X(jt()),bg:new Ke("#ffe08a")})},kamar:{n:"Kamar",f:()=>{let m=X(),f=S("#ffdfd6",.95),l=S("#c98f5e",.7),p=te(512,512,Me=>{for(let $e=0;$e<8;$e++)for(let je=0;je<3;je++)Me.fillStyle=["#d9a878","#d09c6b","#e0b286"][($e*2+je)%3],Me.fillRect($e*64,je*171-$e%2*80,63,170),Me.fillRect($e*64,je*171-$e%2*80+513,63,170)});p.wrapS=p.wrapT=$n,p.repeat.set(8,8),m.add(Mn(new Pt({map:p,roughness:.55})));let g=te(256,256,Me=>{Me.fillStyle="#ffe3da",Me.fillRect(0,0,256,256),Me.fillStyle="#ffd0c6";for(let $e=0;$e<4;$e++)for(let je=0;je<4;je++)Me.beginPath(),Me.arc(32+$e*64+je%2*32,32+je*64,7,0,7),Me.fill()});g.wrapS=g.wrapT=$n,g.repeat.set(7,4);let T=W(new Si(14,8),new Pt({map:g,roughness:.95}),0,4,-2.3);m.add(T,C(14,.22,.08,S("#fff",.6),0,.11,-2.25,.02));let L=W(new cn(1.7,1.7,.03,48),S("#fff4ec",1),0,.012,0);L.castShadow=!1;let $=le(H(1.55,.035,S("#ff9db6",1),0,.03,0),d/2);$.scale.z=.4,m.add(L,$);let j=X(C(1.5,1.5,.1,S("#fff",.5),0,0,0,.05)),he=se(1.32,1.32,te(256,256,Me=>{let $e=Me.createLinearGradient(0,0,0,256);$e.addColorStop(0,"#8fd0ff"),$e.addColorStop(1,"#e4f6ff"),Me.fillStyle=$e,Me.fillRect(0,0,256,256),Me.fillStyle="#fff",[[70,80,26],[100,74,32],[130,84,24],[190,130,18],[210,126,22]].forEach(je=>{Me.beginPath(),Me.arc(...je,0,7),Me.fill()}),Me.fillStyle="#7cc36a",Me.beginPath(),Me.ellipse(80,270,150,70,0,0,7),Me.ellipse(220,275,120,60,0,0,7),Me.fill()}));he.position.z=.055,j.add(he,C(.06,1.4,.06,S("#fff",.5),0,0,.06,.01),C(1.4,.06,.06,S("#fff",.5),0,0,.06,.01)),j.position.set(-1.35,2.35,-2.22),m.add(j);for(let Me of[-1,1])for(let $e=0;$e<4;$e++)m.add(N(.08,.1,1.8,S($e%2?"#ff8fab":"#ff9fb8",.9),-1.35+Me*(.72+$e*.1),2.35,-2.1));let pe=X(C(1.5,.07,.35,l,0,0,0,.02));["#ff6b8b","#6bb7ff","#ffd166","#7fd1ae","#b48cff"].forEach((Me,$e)=>{let je=C(.1,.36+.05*($e%3),.24,S(Me,.7),-.6+$e*.12,.22,0,.01);$e==4&&(je.rotation.z=-.2),pe.add(je)}),pe.add(N(.12,.09,.2,S("#fff",.4),.42,.14,0));for(let Me=0;Me<9;Me++){let $e=k(.09,S("#5fae5a",.7),.42+u(Me*2.4)*.13,.34+a(Me)*.2,h(Me*2.4)*.1,10);$e.scale.y=1.5,pe.add($e)}pe.position.set(1.4,2.2,-2.1),m.add(pe);let be=X(N(.18,.2,.05,l,0,.025,0),N(.025,.025,1.7,l,0,.85,0),W(new cn(.2,.34,.4,28,1,!0),new Pt({color:"#fff0c9",emissive:"#ffcf7a",emissiveIntensity:.7,side:2}),0,1.8,0));return be.position.set(2.05,0,-1.6),m.add(be),{g:m,bg:new Ke("#ffe3da"),li:[1.05,.5,"#fff1e2"]}}},taman:{n:"Taman",f:()=>{let m=X(),f=te(256,256,p=>{p.fillStyle="#8fd16c",p.fillRect(0,0,256,256);for(let g=0;g<900;g++)p.fillStyle=["#7cc25a","#a0dc7c","#86ca62"][g%3],p.fillRect(a(g)*256,a(g+.5)*256,3,7)});f.wrapS=f.wrapT=$n,f.repeat.set(12,12),m.add(Mn(new Pt({map:f,roughness:1}))),[[-4,-7,3.4,"#9bd87c"],[3,-8,4.2,"#8dcf6d"],[0,-11,5.5,"#b1e39a"]].forEach(([p,g,T,L])=>m.add(c(k(T,S(L,1),p,-.4,g),1.4,.5,.6)));let l=(p,g,T)=>{let L=X(N(.12,.18,1.1,S("#a0714a",.9),0,.55,0));[[0,1.6,0,.6],[-.4,1.35,.1,.42],[.42,1.4,0,.45],[.1,2,.05,.42]].forEach(($,j)=>L.add(W(new Bs($[3],2),S(j%2?"#5fb85c":"#6cc566",.9),$[0],$[1],$[2])));for(let $=0;$<7;$++)L.add(k(.06,S("#ff5d6c",.4),u($*2.4)*.6,1.3+a($)*.8,.35+a($+2)*.15,10));return L.position.set(p,0,g),L.scale.setScalar(T),L};m.add(l(-2,-1.9,1.1),l(2.3,-2.5,1.35),l(.6,-4.5,1.2));for(let p=0;p<13;p++){let g=-3+p*.5;m.add(C(.2,.62,.05,S("#fff",.7),g,.31,-2.9,.04))}m.add(C(7,.08,.04,S("#fff",.7),0,.42,-2.94,.01),C(7,.08,.04,S("#fff",.7),0,.2,-2.94,.01));for(let p=0;p<26;p++){let g=(a(p)-.5)*5.4,T=-.7-a(p+4)*1.9,L=zt[p%5];m.add(N(.01,.01,.16,S("#4f9a45"),g,.08,T,6),c(k(.055,S(L,.6),g,.18,T,10),1,.6,1),k(.025,S("#fff3a6",.6),g,.205,T+.01,8))}for(let[p,g,T,L]of[[-2,3.3,-6,1],[1.8,3.7,-7,1.3],[.2,2.9,-9,1.1]]){let $=X();[[0,0,.4],[-.4,-.06,.28],[.42,-.05,.3],[.15,.18,.3]].forEach(j=>$.add(k(j[2],S("#fff",1,0,{emissive:"#fff",emissiveIntensity:.35}),j[0],j[1],0,16))),$.position.set(p,g,T),$.scale.setScalar(L),$.userData.awan=1,$.traverse(j=>j.castShadow=!1),m.add($)}return{g:m,bg:ci("#7cc9ff","#d8f1ff","#fff"),li:[1.35,.8,"#fff6e2"]}}},malam:{n:"Kota malam",f:()=>{let m=X(Mn(S("#38406e",.6)));for(let f=0;f<13;f++){let l=1.2+a(f)*2.3,p=.6+a(f+4)*.35,g=-3.8+f*.63,T=-4.2-a(f+2)*1.6,L=te(64,128,$=>{$.fillStyle=["#232a55","#2b2f63","#1d2348"][f%3],$.fillRect(0,0,64,128);for(let j=0;j<4;j++)for(let he=0;he<9;he++)$.fillStyle=a(f*50+j*9+he)>.45?["#ffdc82","#ffc466","#ffeeb5"][(j+he)%3]:"#141938",$.fillRect(6+j*14,6+he*14,9,8)});m.add(W(new ni(p,l,.6),new Pt({map:L,emissiveMap:L,emissive:"#fff",emissiveIntensity:.55,roughness:.8}),g,l/2,T))}m.add(new Gt(new Fs(.38,40),new Kt({color:"#fff1c4"}))),m.children.at(-1).position.set(1.7,3.55,-7);for(let f=0;f<70;f++){let l=new Gt(new Fs(.012+.016*a(f),6),new Kt({color:"#fff"}));l.position.set((a(f+1)-.5)*8,1.6+a(f+2)*4,-7.5),m.add(l)}for(let f=0;f<12;f++)m.add(N(.02,.02,.5,S("#8b93c9",.4,.6),-3.3+f*.6,.25,-1.7));return m.add(le(N(.03,.03,7,S("#8b93c9",.4,.6),0,.5,-1.7),0,0,d/2)),{g:m,bg:ci("#0e1236","#2b2f6e","#6a4a8c"),li:[.95,.95,"#cfd6ff"]}}},panggung:{n:"Panggung",f:()=>{let m=X(Mn(S("#7a2f58",.3)));for(let l=0;l<22;l++)m.add(N(.2,.2,6,S(l%2?"#b91f4e":"#cf2a5b",.8),-3.4+l*.33,3,-2.4,14));m.add(N(1.5,1.6,.12,S("#3b1b3c",.3),0,-.055,0,48));let f=["#ff5d86","#ffd23f","#4fc3ff"];[-1.5,0,1.5].forEach((l,p)=>{let g=new Gt(new tn(.75,4.4,32,1,!0),new Kt({color:f[p],transparent:!0,opacity:.17,side:2,depthWrite:!1,blending:ra}));g.geometry.translate(0,-2.2,0),g.position.set(l*1.1,4.2,-.9),g.userData.sorot=p,m.add(g)});for(let l=0;l<18;l++){let p=k(.05,new Kt({color:"#fff2b0"}),-1.7+l*.2,.03,0,10),g=l/17*d;p.position.set(-u(g)*1.56,.02,h(g)*1.56),p.userData.lampu=l,m.add(p)}return{g:m,bg:new Ke("#3a1030"),li:[1.35,.75,"#ffe3ee"]}}},dapur:{n:"Dapur",f:()=>{let m=X(),f=te(256,256,T=>{for(let L=0;L<4;L++)for(let $=0;$<4;$++)T.fillStyle=(L+$)%2?"#fff":"#bfe8de",T.fillRect(L*64,$*64,64,64)});f.wrapS=f.wrapT=$n,f.repeat.set(10,10),m.add(Mn(new Pt({map:f,roughness:.35})));let l=te(128,128,T=>{T.fillStyle="#fff",T.fillRect(0,0,128,128),T.fillStyle="#fff1cf",T.fillRect(3,3,122,122)});l.wrapS=l.wrapT=$n,l.repeat.set(28,14),m.add(W(new Si(14,7),new Pt({map:l,roughness:.35}),0,3.5,-2.4));let p=S("#ff9b85",.5);for(let T=0;T<5;T++)m.add(C(.94,.95,.6,p,-2+T,.48,-2,.03),N(.03,.03,.04,S("#fff",.2,.6),-1.7+T,.7,-1.68).rotateX(d/2),C(.94,.7,.4,p,-2+T,3,-2.15,.03));m.add(C(5.2,.08,.72,S("#fffaf0",.3),0,1,-2,.02));let g=X(N(.24,.22,.28,S("#cfd6df",.2,.8),0,.18,0),le(H(.24,.02,S("#cfd6df",.2,.8),0,.32,0),d/2),N(.24,.24,.03,S("#cfd6df",.2,.8),0,.34,0),k(.04,S("#222"),0,.38,0,12));g.position.set(-1.2,1.04,-2),m.add(g);for(let T=0;T<3;T++)m.add(N(.08,.08,.26+.05*T,S(["#ff6b6b","#ffd166","#6bcb9b"][T],.35),1+T*.22,1.18,-2.05));return{g:m,bg:new Ke("#fff1cf"),li:[1,.48,"#fff4e0"]}}},bukit:{n:"Senja",f:()=>{let m=X(Mn(S("#e98a7a",1)));[[-3,-6,3,"#d96f78"],[3.4,-7,3.8,"#c45f7c"],[0,-10,5.5,"#a5558a"]].forEach(([l,p,g,T])=>m.add(c(k(g,S(T,1),l,-.5,p),1.5,.55,.5)));let f=new Gt(new Fs(1.1,48),new Kt({color:"#fff0b8"}));f.position.set(.9,2.2,-13),m.add(f);for(let l of[-2.1,2.2]){let p=X(q([[0,0],[.1,.9],[.35,1.9]],.07,S("#7a3f52",.9)));for(let g=0;g<7;g++){let T=g/7*d*2,L=k(.5,S("#7c3f63",.9),.35+u(T)*.42,1.9,h(T)*.42,12);L.scale.set(1,.12,.28),L.rotation.set(0,-T,0),L.rotation.z=-.35,p.add(L)}p.position.set(l,0,-2.4),p.scale.x=l>0?-1:1,m.add(p)}return{g:m,bg:ci("#7a5fc0","#ff9e8c","#ffd9a0"),li:[1.6,1,"#ffd2b0"]}}}},Dn=[{},{}],Cn={},hi={},_n=720,zi=m=>{m>_n&&(_n=m,R.setSize(m,m,!1))},Qt,G,ie={},oe=0,ae=null,re=null;function Ae(){R=new fr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),R.setPixelRatio(1),_n=230,R.setSize(_n,_n,!1),R.shadowMap.enabled=!0,R.clippingPlanes=[new Wn(e(0,1,0),.02)],R.shadowMap.type=Nh,R.outputColorSpace=Xt,v=new dr,x=new wn(30,1,.1,60),G=new $t,v.add(G),A=new Fa("#fff","#ffe3ea",1.5),M=new Sr("#fff",2.1),M.position.set(-2.6,5,3.6),M.castShadow=!0,M.shadow.mapSize.set(256,256),Object.assign(M.shadow.camera,{left:-3.4,right:3.4,top:3.8,bottom:-2.4,near:.5,far:14}),M.shadow.bias=-.004,M.shadow.normalBias=.05,M.shadow.radius=5,D=new Sr("#fff",1),D.position.set(3,3,-3.5),v.add(A,M,D);let m=new dr;m.background=new Ke("#8a8088"),[[0,4,0,6,.1,6,3],[-4,1,2,.1,3,3,4],[4,2,1,.1,3,2,2.4],[0,1,5,3,1.6,.1,1.6]].forEach(l=>{let p=new Gt(new ni(l[3],l[4],l[5]),new Kt({color:new Ke(l[6],l[6],l[6])}));p.position.set(l[0],l[1],l[2]),m.add(p)}),F=new Os(R).fromScene(m,.04).texture,v.environment=F,ut=te(384,512,()=>{}),Le=te(512,512,Be),Xe(),qe=Le.image}let Je=(m,f)=>{let l=Dn[m][f];return l||(l=Dn[m][f]=new rt(f),G.add(l.root)),l},st=m=>{let f=Cn[m];if(!f){f=Cn[m]=Ee[m]();let l=new $t;return l.add(f),l.userData=f.userData,Cn[m]=l,l}return f};function ot(m,f,l=[0,0,0],p=1,g){let T=st(m);return(g||G).add(T),T.visible=!0,T.position.set(...f),T.rotation.set(...l),Array.isArray(p)?T.scale.set(...p):T.scale.setScalar(_(1e-4,p)),T.userData}let pt=(m,f,l,p,g)=>ot(f,l,p,g,m.g),ft=m=>Object.assign(ie,m);function ht(m,f,l,p=J){let g=z[m.mutu]||z.sedang,T=m.dur,L=p.canvas.width/720;if(l=b(T-.001,E(l*g.fps+.001)/g.fps),f.media||zi(g.px),oe=0,ae=null,p.setTransform(1,0,0,1,0,0),p.clearRect(0,0,p.canvas.width,p.canvas.height),p.setTransform(L,0,0,L,0,0),f.media){if(re){let ge=re.videoWidth||re.naturalWidth||re.width,Ce=re.videoHeight||re.naturalHeight||re.height,et=m.zoom||1;if(ge&&Ce){let Ot=(m.fit=="muat"?b(720/ge,720/Ce):_(720/ge,720/Ce))*et,Rn=m.gerak?.04*h(l/T*d*2):0;p.fillStyle="#fff",p.fillRect(0,0,720,720);let Zt=Ot*(1+Rn);p.drawImage(re,720/2-ge*Zt/2+(m.mx||0)*720,720/2-Ce*Zt/2+(m.my||0)*720,ge*Zt,Ce*Zt)}}else p.fillStyle="#ffe3ec",p.fillRect(0,0,720,720),p.fillStyle="#8f2b4c",p.textAlign="center",p.font='700 38px "Baloo 2",sans-serif',p.fillText("Unggah foto atau video di tab Tokoh",720/2,720/2);Nt(p,m,l);return}for(let ge in Cn)Cn[ge].visible=!1;for(let ge of Dn)for(let Ce in ge)ge[Ce].root.visible=!1;for(let ge in ze)ze[ge].n=0;let $=m.chars.slice(0,f.n??1).map((ge,Ce)=>{let et=Je(Ce,ge.sp),St=[ge.sp,ge.col,ge.acc,ge.m,ge.w,ge.e,ge.g,Se[ge.m]?.v].join();return et.lk!=St&&(et.lk=St,et.look(ge)),et.root.visible=!0,et.reset(),et});hi[m.bg]||(hi[m.bg]=Bi[m.bg].f());let j=hi[m.bg];if(Qt!=j){Qt&&v.remove(Qt.g),v.add(j.g),Qt=j,v.background=j.bg;let ge=j.li||[1.6,1.15,"#fff"];M.intensity=ge[0]*1.25,A.intensity=ge[1]*.95,M.color.set(ge[2]),v.environment=F}j.g.traverse(ge=>{ge.userData.awan&&(ge.userData.x0??=ge.position.x,ge.position.x=ge.userData.x0+h(l/T*d*2)*.25),ge.userData.sorot!=null&&ge.rotation.set(.15,0,h(l*2+ge.userData.sorot*2)*.3),ge.userData.lampu!=null&&ge.material.color.set((ge.userData.lampu+E(l*6))%3?"#a8703a":"#fff6c8")}),ie={d:6.4,y:.35,x:0,ty:1.12,tz:0,yaw:.13*h(l/T*d*2),roll:0,fov:30,shake:0};let he=m.w||1;f.a(l*he,{A:$[0],B:$[1],D:T*he,place:ot,hold:pt,cam:ft,put:dt,fx:dn,st:m,flash:ge=>oe=_(oe,ge),tint:ge=>ae=ge}),$.forEach((ge,Ce)=>ge.apply(l*he+Ce*.9));for(let ge in ze){let Ce=ze[ge];Ce.m.count=Ce.n,Ce.m.visible=Ce.n>0,Ce.m.instanceMatrix.needsUpdate=!0,Ce.m.instanceColor.needsUpdate=!0}let pe=ie,be=m.zoom||1,Me=pe.yaw+(m.yaw||0),$e=pe.d/be,je=pe.shake*(a(E(l*24))-.5),Pe=pe.shake*(a(E(l*24)+9)-.5),we=pe.x-(m.mx||0)*2,Re=pe.ty+(m.my||0)*2;x.fov=pe.fov,x.position.set(we+h(Me)*$e+je,_(.12,Re+pe.y+Pe),pe.tz+u(Me)*$e),x.up.set(h(pe.roll),u(pe.roll),0),x.lookAt(we+je,Re+Pe,pe.tz),x.updateProjectionMatrix(),R.setViewport(0,0,g.px,g.px),R.render(v,x),p.drawImage(R.domElement,0,_n-g.px,g.px,g.px,0,0,720,720),ae&&(p.fillStyle=ae,p.fillRect(0,0,720,720)),oe>0&&(p.fillStyle=`rgba(255,255,255,${t(oe)})`,p.fillRect(0,0,720,720)),Nt(p,m,l)}let Lt={polos:["Polos","400","Arial"],meme:["Meme","400","Anton"],bulat:["Bulat","800",'"Baloo 2"'],komik:["Komik","400",'"Luckiest Guy"'],tangan:["Tulisan tangan","700",'"Gaegu"'],gelembung:["Gelembung","400",'"Rubik Bubbles"'],ketik:["Mesin tik","700",'"Courier Prime"']};function Ht(m,f){let l=Lt[f.f]||Lt.polos,p=f.sz*7.2;m.font=`${l[1]} ${p}px ${l[2]},sans-serif`;let g=f.x.split(`
`),T=_(...g.map($=>m.measureText($).width),20),L=p;return T>720*.9&&(L=p*720*.9/T,T=720*.9,m.font=`${l[1]} ${L}px ${l[2]},sans-serif`),{L:g,sz:L,w:T,h:L*1.08*g.length}}function Nt(m,f,l){for(let p of f.caps){if(l<p.a||l>=p.b||!p.x)continue;let g=Ht(m,p),T=l-p.a,L=p.b-l,$=1,j=(p.r||0)*d/180,he=0,pe=g.L,be=1;if(p.an=="pop"&&($=r(T,0,.28)*(L<.12?L/.12:1)),p.an=="goyang"&&(j+=h(l*14)*.05,$=r(T,0,.2)),p.an=="lompat"&&(he=-y(h(l*7))*26),p.an=="denyut"&&($=1+.09*h(l*11)),p.an=="pudar"&&(be=b(1,T*4,L*4)),p.an=="ketik"){let je=E(T*16);pe=g.L.map(Pe=>{let we=Pe.slice(0,_(0,je));return je-=Pe.length,we})}p.an=="getar"&&(he=(a(E(l*30))-.5)*12,j+=(a(E(l*30)+3)-.5)*.06),m.save(),m.globalAlpha=be,m.translate(p.px*720,p.py*720+he),m.rotate(j),m.scale($,$),m.textAlign="center",m.textBaseline="middle",m.lineJoin="round";let Me=g.sz*1.08,$e=-(g.L.length-1)*Me/2;p.gb&&(m.fillStyle=p.s,m.beginPath(),m.roundRect(-g.w/2-26,-g.h/2-10,g.w+52,g.h+20,b(38,g.h/2)),m.fill()),pe.forEach((je,Pe)=>{let we=$e+Pe*Me+g.sz*.05;!p.gb&&p.s&&(m.strokeStyle=p.s,m.lineWidth=g.sz*(p.f=="polos"?.16:p.f=="meme"?.14:.22),m.strokeText(je,0,we)),m.fillStyle=p.c,m.fillText(je,0,we)}),m.restore()}}function nn(m){let f=Le.image,l=f.getContext("2d");if(l.clearRect(0,0,512,512),m){let p=m.naturalWidth||m.width,g=m.naturalHeight||m.height,T=_(512/p,512/g);l.drawImage(m,256-p*T/2,(512-g*T)/2,p*T,g*T)}else Be(l,512,512);Le.needsUpdate=!0,Xe(),m&&U("foto",f,()=>{Le.needsUpdate=!0,Xe()})}function At(m,f){if(!f.sh)return;let l=m.width,p=m.getContext("2d",{willReadFrequently:!0}),g=p.getImageData(0,0,l,l),T=g.data,L=new Uint8ClampedArray(T),$=f.sh,j=f.k;for(let he=0;he<l;he++)for(let pe=0;pe<l;pe++){let be=(he*l+pe)*4;if(!L[be+3])continue;let Me=he?be-l*4:be,$e=he<l-1?be+l*4:be,je=pe?be-4:be,Pe=pe<l-1?be+4:be;for(let we=0;we<3;we++){let Re=L[be+we]*(1+4*$*.5)-(L[Me+we]+L[$e+we]+L[je+we]+L[Pe+we])*$*.5;T[be+we]=(Re-128)*j+128+4}$>.6&&(T[be+3]=L[be+3]>120?255:0)}p.putImageData(g,0,0)}let mt=m=>{let f=z[m.mutu]||z.sedang,l=mt[f.px]||(mt[f.px]=document.createElement("canvas"));return l.width!=f.px&&(l.width=l.height=f.px),l},Qn=document.createElement("canvas");Qn.width=Qn.height=720;let It=m=>m.userData.foto||m.map===Le||m.map===ut?"foto":m.uniforms?.map?.value===_e.f1&&Se.f1.foto?"f1":m.uniforms?.map?.value===_e.f2&&Se.f2.foto?"f2":"";function ei(m,f,l,p){let g={};for(let T in Ue){let L=Ue[T];L&&z[L].px>l.px&&(g[L]=g[L]||[]).push(T)}for(let T in g){let L=z[T].px,$=new Map,j=!1;if(v.traverseVisible(pe=>{let be=pe.material;if(!be)return;let Me=It(be),$e=!!Me&&g[T].includes(Me);$e&&(j=!0,pe.renderOrder=_(pe.renderOrder,5)),$.has(be)||($.set(be,[be.colorWrite,be.depthWrite]),be.colorWrite=$e,!$e&&be.transparent&&(be.depthWrite=!1))}),j){zi(L);let pe=v.background,be=R.shadowMap.autoUpdate;v.background=null,R.shadowMap.autoUpdate=!1,R.setViewport(0,0,L,L),R.render(v,x),v.background=pe,R.shadowMap.autoUpdate=be}if($.forEach((pe,be)=>{be.colorWrite=pe[0],be.depthWrite=pe[1]}),!j)continue;let he=Qn.getContext("2d");he.setTransform(1,0,0,1,0,0),he.globalCompositeOperation="source-over",he.clearRect(0,0,720,720),he.imageSmoothingQuality="high",he.drawImage(R.domElement,0,_n-L,L,L,0,0,720,720),he.globalCompositeOperation="source-atop",ae&&(he.fillStyle=ae,he.fillRect(0,0,720,720)),oe>0&&(he.fillStyle=`rgba(255,255,255,${t(oe)})`,he.fillRect(0,0,720,720)),he.globalCompositeOperation="destination-out",Nt(he,m,b(m.dur-.001,E(f*l.fps+.001)/l.fps)),he.globalCompositeOperation="source-over",p.drawImage(Qn,0,0,p.canvas.width,p.canvas.height)}}async function zn(m,f,l,p){let g=f.media?[]:Fe(m);g.length&&await Promise.all(g.map(me)).catch(()=>{});let T=z[m.mutu]||z.sedang,L=p.getContext("2d"),$=m.bg=="bening"&&!f.media;if(T.px==720&&p.width==720){ht(m,f,l,L);return}let j=mt(m);ht(m,f,l,j.getContext("2d",{willReadFrequently:!0}));let he=null;!f.media&&Object.values(Ue).some(be=>be&&z[be].px>T.px)&&(he=document.createElement("canvas"),he.width=he.height=720,ei(m,l,T,he.getContext("2d"))),At(j,T);let pe=j;if(T.q&&!$){let be=await new Promise(Me=>j.toBlob(Me,"image/jpeg",T.q));if(be)try{pe=await createImageBitmap(be)}catch{}}L.setTransform(1,0,0,1,0,0),L.clearRect(0,0,p.width,p.height),L.imageSmoothingEnabled=!0,L.imageSmoothingQuality="low",L.drawImage(pe,0,0,p.width,p.height),pe.close?.(),he&&L.drawImage(he,0,0,p.width,p.height)}return{get ver(){return Ze},init:Ae,load:De,draw:ht,shot:zn,fotoQ:Ue,QS:z,FACES:Se,EKS:Y,POLA:He,WARNA:tt,norm:ve,PEOPLE:xe,setFace:ne,faceTex:_e,out:V,S:720,SPEC:at,ACC:Qe,BG:Bi,FONTS:Lt,capBox:Ht,setPhoto:nn,setMedia:m=>re=m,get media(){return re},U:{clamp:t,lerp:i,E:s,B:r,H:a,on:o,WR:zt}}})();var Tn=(()=>{let e=Object.fromEntries(`meong|Meong|Kucing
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
`).map(u=>{let[d,...y]=u.split("|");return[d,y]})),t=Object.fromEntries(`sax|Sax 80-an|Romantis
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
`).map(u=>{let[d,...y]=u.split("|");return[d,y]})),i={},s=new OfflineAudioContext(1,1,48e3),r=u=>i[u]=i[u]||fetch(u+".mp3").then(d=>{if(!d.ok)throw Error(u);return d.arrayBuffer()}).then(d=>new Promise((y,_)=>s.decodeAudioData(d,y,_))).catch(d=>{throw delete i[u],d}),a=u=>r("s/"+u),o=u=>r("m/"+u);async function h(u,d,y=u.dur){let _=u.sfx.filter(F=>e[F.s]&&F.t<y),b=await Promise.all(_.map(F=>a(F.s).catch(()=>null))),E=u.mus&&t[u.mus]&&u.musV>0?await o(u.mus).catch(()=>null):null,R=new OfflineAudioContext(2,Math.ceil(48e3*y),48e3),v=R.createDynamicsCompressor(),x=R.createGain();v.threshold.value=-10,v.ratio.value=10,v.attack.value=.003,v.release.value=.15,x.connect(v).connect(R.destination);let M=(F,z,V,J=1,O=0,S)=>{let W=R.createBufferSource(),X=R.createGain();W.buffer=F,W.playbackRate.value=J,X.gain.setValueAtTime(V,0),S&&(X.gain.setValueAtTime(V,Math.max(0,y-.45)),X.gain.linearRampToValueAtTime(0,y)),W.connect(X).connect(x),W.start(Math.max(0,z),O)};E&&M(E,0,u.musV*.62,1,0,1),_.forEach((F,z)=>b[z]&&M(b[z],F.t,(F.v??.85)*1,F.p||1));for(let F of u.clips||[]){let z=d[F.id];z&&F.t<y&&M(z,F.t,F.v??1,F.p||1,F.o||0)}let A=await R.startRendering(),D=0;for(let F=0;F<2;F++)for(let z of A.getChannelData(F)){let V=z<0?-z:z;V>D&&(D=V)}if(D>.001){let F=Math.min(2.4,.94/D);for(let z=0;z<2;z++){let V=A.getChannelData(z);for(let J=0;J<V.length;J++)V[J]*=F}}return A}return{SR:48e3,S:e,MU:t,sfx:a,mus:o,mix:h}})();var si=(()=>{let{clamp:n,lerp:e,E:t,B:i,H:s,on:r}=vt.U,{sin:a,cos:o,PI:h,abs:u,max:d,min:y,floor:_}=Math,b=(c,k,N="polos",H="hitam")=>({sp:c,col:k,acc:N,m:H}),E=(c,k,N,H,P,w=13,C={})=>({x:c,a:k,b:N,px:H,py:P,sz:w,f:"bulat",c:"#ffffff",s:"#c81e56",an:"pop",r:0,...C}),R={c:"#1d1420",s:"#ffffff"},v=(c,k,N)=>r(c,k,N)&&a(c*22)>-.2?"buka":"w",x=(c,k=8,N=.08)=>u(a(c*k))*N,M=[{id:"jepret",nm:"Nemu kamera",k:"Sayang",dur:9,bg:"putih",chars:[b("kucing","#17161a")],mus:"usil",musV:.45,foto:1,th:8.2,sfx:[["langkah",.9],["jreng",1.15],["langkah",1.9],["langkah",2.15],["langkah",2.4],["pop",2.75],["hmm",3.5],["jepret",5,1],["motor",5.5,.8],["swoosh",6.6],["kerlip",7.35],["meong",7.9]],caps:[],a(c,{A:k,place:N,hold:H,cam:P,fx:w,flash:C}){let I=k.p,Q=t(c,1.7,2.7),q=c>=2.7;if(I.x=e(.75,-.05,Q),I.lid=.55*(c<1?1:0),I.brow=.5,I.mouth=c>7.4?"w":"datar",I.blush=c>7.4?1:.35,c<1&&(I.lx=0),r(c,1,2.7)&&(I.lx=-1,I.ly=-.35,I.y=u(a(t(c,1.05,1.4)*h))*.22,I.hy=-.45,I.ear=-.1),r(c,1.7,2.7)&&(I.walk=c*16,I.ry=-.9*a(Q*h)),r(c,1.05,2)&&N("seru",[I.x,2.33+.03*a(c*20),0],[0,0,0],i(c,1.05,1.3)*1.05),!q)N("kamera",[-.95,.24,.35],[0,.5,0],.95);else{let ye=c>6.5?t(c,6.5,6.9):0;H(k,"kamera",[e(0,-.2,ye),e(.72,.62,ye)+.06*(1-i(c,2.7,3)),.82],[r(c,3.1,4.2)?.5*a((c-3.1)*2.85):0,r(c,3.1,4.2)?.7*a((c-3.1)*5.7):.05,-.06-.12*ye],.98),I.aL=[1.28,-.12+.12*ye],I.aR=[e(1.28,1.15,ye),e(-.12,.75,ye)],r(c,3,4.3)&&(I.hx=.28,I.ly=-1,I.lid=.35,I.hy=.25*a(c*3),N("titik",[I.x,2.5,.1],[0,0,0],i(c,3.05,3.3)*(1+.05*a(c*12))))}r(c,4.3,5.05)&&(I.ly=.1,I.mouth="gembung");let te=c-5.02;te>0&&C(1-te/.42),r(c,5,5.3)&&(I.sq=.93);let se=t(c,4.4,5);if(P({d:e(6.6,4.9,se)-.25*t(c,6.8,8.5),ty:e(1.18,1.08,se),x:e(0,.12,t(c,6.6,7)),yaw:e(0,-.12,se)+.18*t(c,6.5,8)}),c>5.45){let ye=t(c,5.5,6.4),Te=t(c,6.55,7),Se=e(.62,1.12,Te),He=H(k,"foto",[e(0,.88,Te),e(e(.56,.27,ye),1.02,Te),e(.98,.78,Te)],[0,-.12*Te,-.13*Te+(c>7?a((c-7)*22)*.09*d(0,1-(c-7)*1.6):0)],Se);He.dev.opacity=1-t(c,7.1,7.7),r(c,5.5,6.4)&&(I.ly=-.8),c>6.6&&(I.lx=.7,I.hy=.15),c>7.6&&(I.lx=.1,I.hy=0,I.mouth="buka",I.hz=.07*a((c-7.6)*7),I.brow=0,w.kerlip(c,7,.85,1.05,1.1,1.1,1.1))}}},{id:"bunga",nm:"Buat kamu",k:"Sayang",dur:5,bg:"pink",chars:[b("beruang","#e2b07a","pita")],mus:"manis",musV:.5,th:3.2,sfx:[["langkah",.2],["langkah",.45],["langkah",.7],["swoosh",1.4],["ting",1.75],["celoteh",2,.8,"buat kamu"],["kerlip",3]],caps:[E("buat kamuuu",1.9,4.9,.5,.13,15)],a(c,{A:k,hold:N,cam:H,fx:P}){let w=k.p,C=t(c,0,1);w.z=e(-1.6,0,C),c<1&&(w.walk=c*17);let I=i(c,1.4,1.9),Q=c<1.4;w.keep=1,w.aL=Q?[-.9,.1]:[1.35*I,-.12],w.aR=Q?[-.9,.1]:[1.35*I,-.12],w.eye=c>2.2?"senang":"buka",w.mouth=c<1.4?"w":v(c,2,2.9)=="buka"?"buka":"senyum",w.blush=1.2,w.hz=.1*a(c*3.4),w.rz=.05*a(c*3.4),Q&&(w.lx=.7,w.ly=.4),Q||N(k,"buket",[0,.78+.02*a(c*5),.5+.42*I],[.28,a(c*2)*.3,.06],.35+.72*I),H({d:e(6.6,5.4,t(c,1.2,2.4)),ty:1.2,yaw:.2*a(c*1.1)}),P.hati(c,2,12,0,1.1,.1,{w:2.2,gap:.2})}},{id:"cium",nm:"Mwah!",k:"Sayang",dur:4,bg:"pink",chars:[b("kelinci","#fbf4f1","pita")],mus:"manis",musV:.45,th:2.05,sfx:[["swoosh",1],["kecup",1.75,1],["kerlip",2.1],["ting",2.6]],caps:[E("MWAH!",1.75,3.8,.5,.86,21,{f:"komik",an:"goyang",r:-6})],a(c,{A:k,cam:N,fx:H,put:P}){let w=k.p,C=t(c,.9,1.75)*(1-t(c,2.3,2.8));w.z=C*1.5,w.rx=.18*C,w.eye=r(c,1.2,2.5)?"merem":"senang",w.mouth=r(c,1,2.4)?"cium":"buka",w.aL=[.5+C*.6,.5],w.aR=[.5+C*.6,.5],w.blush=1.3,w.hz=.12*a(c*4)*(1-C),w.y=u(a(c*6))*.06*(1-C),N({d:6,ty:1.25-.22*C,yaw:.1*a(c*2)}),H.hati(c,1.8,20,0,1.1,1.2,{w:2.4,gap:.06,h:1.2})}},{id:"peluk",nm:"Pelukaaan",k:"Sayang",dur:5,bg:"taman",n:2,chars:[b("beruang","#a8693f","syal"),b("kelinci","#f7bfd0","bunga")],mus:"manis",musV:.5,th:3,sfx:[["langkah",.2],["langkah",.4],["langkah",.6],["langkah",.8],["langkah",1],["boing",1.45,1],["kerlip",1.8],["detak",2.4,.7]],caps:[E("kangen bgttt",1.8,4.9,.5,.12,14)],a(c,{A:k,B:N,cam:H,fx:P}){let w=t(c,0,1.4),C=t(c,1.25,1.5);[[k,-1],[N,1]].forEach(([I,Q])=>{let q=I.p;q.x=Q*e(2.3,.52,w),q.ry=-Q*e(1.2,1.05,C),c<1.4?(q.walk=c*20,q.mouth="buka",q.aL=[1.5,.3],q.aR=[1.5,.3],q.keep=1):(q.aL=[1.5,-.1],q.aR=[1.5,-.1],q.eye="senang",q.mouth="senyum",q.sq=1+.09*a((c-1.4)*14)*d(0,1-(c-1.4)*1.5),q.rz=.07*a(c*3),q.hz=-Q*.02),q.blush=1.2}),H({d:e(7.4,5.6,t(c,.8,2)),ty:1.15,yaw:e(-.25,.25,c/5)}),P.hati(c,1.5,18,0,1.5,.2,{w:1.4,gap:.14})}},{id:"kangen",nm:"Kangen kamu",k:"Sayang",dur:6,bg:"kamar",chars:[b("kucing","#f7f1e8","pita")],mus:"sedih",musV:.45,foto:1,th:3.4,sfx:[["hmm",.7],["hela",1.8],["meong",3.6],["detak",4.4,.7]],caps:[E("kangen...",.8,5.8,.5,.9,14,{an:"pudar"})],a(c,{A:k,hold:N,cam:H,fx:P}){let w=k.p,C=t(c,3.1,3.7);N(k,"bingkai",[0,e(.72,.66,C),e(.95,.72,C)],[-.12+.1*C,.1*a(c*1.5),.08*a(c*2.2)],e(.86,.86,C)),w.aL=[1.25,-.05+.1*C],w.aR=[1.25,-.05+.1*C],w.hx=.12,w.hz=.13*a(c*1.6),w.rz=.05*a(c*1.6),w.ly=-.8,w.eye=C>.5?"merem":"buka",w.mouth=C>.5?"w":"sedih",w.brow=-.8*(1-C),w.blush=1,H({d:e(6.2,5,t(c,.3,3.5)),ty:1.12,yaw:e(.25,-.1,c/6)}),P.hati(c,3.5,10,0,1.6,.4,{w:1.5,gap:.22})}},{id:"ciluk",nm:"Ciluk baa!",k:"Usil",dur:5,bg:"langit",chars:[b("beruang","#f3a9bd","polos")],mus:"usil",musV:.45,th:2.75,sfx:[["ketuk",.5],["ketuk",.75],["hmm",1.3],["boing",2.4,1],["ta-da",2.5,.8],["kerlip",3]],caps:[E("ciluk...",.5,2.2,.5,.13,13,R),E("BAAA!",2.45,4.8,.5,.12,22,{f:"komik",an:"goyang"})],a(c,{A:k,place:N,cam:H,fx:P}){let w=k.p,C=i(c,2.35,2.75),I=r(c,1,2.2)?t(c,1,1.3)*(1-t(c,1.9,2.2)):0;w.y=-1.5+I*.95+C*1.6,w.lx=r(c,1.35,1.65)?-1:r(c,1.65,1.9)?1:0,w.aL=C>.1?[.6,2.5]:[1.2,.1],w.aR=C>.1?[.6,2.5]:[1.2,.1],w.mouth=C>.1?"lebar":"datar",w.eye=C>.6?"senang":"buka",w.hz=C>.5?.1*a(c*7):0;let Q=r(c,.5,1)?.04*a(c*50):0;N("kardus",[Q,0,0],[0,Q,0],[1.25,1.2*(1+.12*a((c-2.35)*20)*d(0,1-(c-2.35)*2)*(c>2.35)),1.5]),H({d:6.6,ty:1.2,yaw:.22*a(c*1.2)}),c>2.4&&P.kertas(c,2.4,50,{y:1})}},{id:"ngakak",nm:"Ngakak guling",k:"Usil",dur:4,bg:"kuning",chars:[b("kapibara","#a9744a")],mus:"usil",musV:.4,th:2,sfx:[["tawa",.15,1],["gubrak",.95,.7],["tawa",1.3,1],["tawa",2.6,1]],caps:[E("WKWKWK",.2,3.9,.5,.13,19,{f:"komik",an:"getar"})],a(c,{A:k,cam:N,fx:H}){let P=k.p,w=i(c,.7,1.1);P.rz=1.45*w+(c>1?.13*a(c*13):0),P.y=.42*y(1,w)+(c>1?u(a(c*13))*.05:0),P.x=.75*w,P.hz=.1*a(c*26),P.eye="senang",P.mouth="lebar",P.aL=[1.2+.35*a(c*26),-.1],P.aR=[1.2+.35*o(c*26),-.1],c>1?(P.lL=.9*a(c*22),P.lR=-.9*a(c*22)):P.hx=-.3,H.air(c,{p:{...P,ry:0,x:-.15,y:-.5}},12),N({d:6,ty:e(1.1,.85,w),yaw:.15*a(c*2),roll:.03*a(c*6)})}},{id:"kaget",nm:"HAH?!",k:"Usil",dur:3.5,bg:"putih",chars:[b("kucing","#f0a24e")],mus:"",musV:.5,th:1.9,sfx:[["tik",.2],["tik",.55],["jeng",1.05,1],["meongkaget",1.15]],caps:[E("HAHH?!",1.1,3.4,.5,.88,21,{f:"komik",an:"getar"})],a(c,{A:k,cam:N,fx:H,flash:P}){let w=k.p;if(c<1.05)w.lx=a(c*5),w.mouth="w";else{let I=c-1.05;w.y=.55*d(0,a(y(1,I/.45)*h)),w.eye="kaget",w.mouth="o",w.aL=[.5,2.3+.1*a(c*40)],w.aR=[.5,2.3+.1*a(c*40)],w.ear=-.15,w.tail=.3,w.sq=I>.45?1+.16*a((I-.45)*22)*d(0,1-(I-.45)*2):1.1,H.gerak(c,0,1.3,-.8,22,"#e5345a"),I<.12&&P(.7-I*6)}let C=t(c,1.05,1.25)+.35*t(c,1.9,2);N({d:6.4-1.7*C,ty:1.2,shake:c>1.05?.1*d(0,1-(c-1.05)*.8):0,roll:c>1.9?-.12:0,yaw:0})}},{id:"zonk",nm:"Kado zonk",k:"Usil",dur:5,bg:"pink",chars:[b("bebek","#ffd84a","pesta")],mus:"usil",musV:.45,th:2.75,sfx:[["hmm",.5],["drum",1,.8],["boing",2.3,1],["gubrak",2.4,.9],["sedihtrompet",3.1,.9]],caps:[E("ZONK!",2.5,4.8,.5,.12,22,{f:"komik",an:"goyang"})],a(c,{A:k,place:N,cam:H,fx:P}){let w=k.p,C=t(c,2.2,2.32);w.x=.62,w.ry=-.35;let I=N("kado",[-.95,0,.35],[0,.3,0],r(c,1,2.2)?1+.03*a(c*40):1);if(I.tutup.position.set(-.1*C-(c>2.3?y(.9,(c-2.3)*1.6):0),.55+C*.5+(c>2.3?d(-1,(c-2.3)*3-(c-2.3)**2*7):0),0),I.tutup.rotation.z=C*1.2,c>2.25){let Q=i(c,2.25,2.5);N("tinju",[-.95+.35*Q,.4,.35],[0,0,-.75-.1*a(c*16)*d(0,1-(c-2.5))],1.35*Q)}if(c<2.35)w.aL=[1.1,.3],w.aR=[1.1,-.1],w.lx=-.8,w.ly=-.6,w.eye="bintang",w.mouth="buka",w.y=u(a(c*9))*.08;else{let Q=c-2.35;if(w.rz=-1.35*i(c,2.35,2.75),w.x=e(.62,.1,t(c,2.35,2.7)),w.y=.35,w.z=-.3,w.eye="silang",w.mouth="o",w.aL=[0,1.8],w.aR=[0,1.8],w.lL=.5*a(c*10)*d(0,1-Q),Q>.3)for(let q=0;q<4;q++){let te=c*3+q*h/2;P.kerlip(c+q,1,w.x+1.05+o(te)*.45,1+a(te)*.15,.4,.05,.05)}}H({d:7,ty:1.1,yaw:.12*a(c),shake:r(c,2.3,2.7)?.09:0,x:.12})}},{id:"nangis",nm:"Nangis kejer",k:"Drama",dur:5,bg:"langit",chars:[b("kelinci","#c9a789")],mus:"sedih",musV:.5,th:2.6,sfx:[["nangis",.3,1],["nangis",1.9,1],["nangis",3.5,1]],caps:[E("huwaaaa",.4,4.8,.5,.13,17,{an:"getar",s:"#2c5fd0"})],a(c,{A:k,put:N,cam:H,fx:P}){let w=k.p;w.eye="merem",w.mouth="mewek",w.brow=-1,w.hx=-.22+.05*a(c*16),w.hz=.06*a(c*8),w.aL=[.2,.5+.3*a(c*16)],w.aR=[.2,.5-.3*a(c*16)],w.sq=1+.025*a(c*16),w.ear=.25,w.lL=1.3,w.lR=1.3,w.y=-.2,P.air(c,k,24);let C=.5+1.1*t(c,0,4.6);N("titik",0,0,.35,C*2,"#8fd2ff",0,0,0,.03),N("titik",.1,.006,.4,C*1.5,"#b4e3ff",0,0,0,.03),H({d:e(6.4,5.4,c/5),ty:.98,yaw:.12*a(c*1.3)})}},{id:"ngambek",nm:"Ngambek",k:"Drama",dur:6,bg:"putih",chars:[b("kucing","#8c8f98","pita")],mus:"usil",musV:.35,th:1.2,sfx:[["hmph",.4,1],["ketuk",.9],["ketuk",1.2],["swoosh",2],["hmm",3.6],["hmph",4.8,1]],caps:[E("au ah gelap",.5,2.1,.5,.13,14),E("...bujuk dong",3.6,5.9,.5,.13,13,{...R,an:"ketik"})],a(c,{A:k,place:N,cam:H,fx:P,hold:w}){let C=k.p,I=t(c,2,2.5),Q=r(c,3.4,4.7)?t(c,3.4,3.8)*(1-t(c,4.45,4.7)):0;C.ry=I*h*.94-Q*1.05,C.hy=Q*-1.2,C.lx=Q>.3?-1:0,C.aL=[1.15,-.55],C.aR=[1.15,-.55],C.brow=1,C.lid=.5,C.mouth=c<2?"gembung":"datar",C.blush=1.2,r(c,.8,1.5)&&(C.lR=d(0,a(c*20))*.5,C.sq=1-.04*d(0,-a(c*20))),C.tail=.6*a(c*7),(c<2||c>4.7)&&N("marah",[.72,2.15,.3],[0,0,.2],(1+.13*a(c*12))*(c<2?i(c,.3,.6):i(c,4.7,5))),r(c,.4,1.6)&&P.asap(c%.8,0,-.7,2,0,6,.7),H({d:6,ty:1.2,yaw:.1*a(c)+Q*-.35})}},{id:"maaf",nm:"Maafin aku",k:"Drama",dur:5,bg:"pink",chars:[b("panda","#fbfaf6")],mus:"sedih",musV:.45,papan:"MAAF YA",th:2.6,sfx:[["hela",.4],["celoteh",1.1,.8,"maaf ya sayang"],["hiks",2.8],["ting",3.8]],caps:[E("janji ga lagi",2.8,4.9,.5,.92,12,{an:"pudar"})],a(c,{A:k,hold:N,st:H,cam:P,fx:w}){let C=k.p,I=t(c,.2,.7);C.y=-.24*I,C.lL=-1.2*I,C.lR=-1.2*I,N(k,"papan",[0,.72+.03*a(c*3),.86],[-.08,.08*a(c*1.6),.05*a(c*2.3)],1.02).tulis(H.papan||"MAAF"),C.aL=[1.3,.12],C.aR=[1.3,.12],C.brow=-1,C.ly=.5,C.mouth="sedih",C.hz=.12*a(c*1.8),C.hx=.05,P({d:5.8,ty:1,yaw:.15*a(c*1.2)}),c>3.6&&w.hati(c,3.6,7,0,1.5,.2,{w:1.6})}},{id:"php",nm:"Nunggu balasan",k:"Drama",dur:6,bg:"kamar",chars:[b("kapibara","#c39466","headphone")],mus:"sedih",musV:.4,th:2.6,sfx:[["ketik",.3],["kirim",1.3],["tik",2],["tik",2.6],["tik",3.2],["tik",3.8],["hela",4.3]],caps:[E("dibaca doang...",1.6,5.9,.5,.9,13,{an:"ketik"})],a(c,{A:k,hold:N,cam:H,fx:P,place:w}){let C=k.p;N(k,"hp",[0,.72,.85],[-.35,h+.25*a(c*.8)-.55,0],.92),C.aL=[1.25,-.12],C.aR=[1.25,-.12+(c<1.3?.1*a(c*40):0)],C.hx=.2,C.ly=-1;let I=_(c*2)%4;C.lx=c>2?[-.3,0,.3,0][I]:0,C.mouth=c<1.5?"senyum":c<3.6?"datar":"sedih",C.brow=c>2?-.8:0,C.lid=c>2.4?.4:0,C.hz=c>4?.18*t(c,4,4.8):0,C.sq=1-.07*t(c,4.2,5),r(c,1.7,4.2)&&w("titik",[0,2.35,.1],[0,0,0],1+.08*a(c*10)),H({d:e(6,4.9,c/6),ty:1.15,yaw:e(-.35,.15,c/6)})}},{id:"cintaprtm",nm:"Klepek-klepek",k:"Sayang",dur:5,bg:"taman",chars:[b("katak","#79c255","mahkota")],mus:"manis",musV:.5,th:2.7,sfx:[["ribbit",.4],["jreng",1.05],["detak",1.4,1],["detak",2.1,1],["detak",2.8,1],["gubrak",3.9,.8]],caps:[E("meleleh akuuu",1.3,4.9,.5,.12,13)],a(c,{A:k,hold:N,cam:H,fx:P}){let w=k.p,C=d(0,a(c*8.97));c<1.05?(w.lx=-.5,w.hy=-.2):c<3.8?(w.eye="cinta",w.mouth="lebar",w.aL=[1.2,-.2],w.aR=[1.2,-.2],N(k,"hati",[0,.8,.55+.35*C],[0,.2*a(c*3),0],.42+.3*C),w.y=.05*C,w.sq=1+.04*C,w.hz=.08*a(c*4.5)):(w.eye="cinta",w.mouth="ombak",w.rx=-1.4*i(c,3.8,4.2),w.y=.3,w.lL=.6+.2*a(c*14),w.lR=.6-.2*a(c*14),w.aL=[0,1.3],w.aR=[0,1.3]),w.blush=1.4,H({d:e(6.2,5.4,t(c,1,2)),ty:1.1,yaw:.25*a(c*1.1)}),c>1.05&&P.hati(c,1.1,20,0,1.5,.2,{w:2.2,gap:.16})}},{id:"koplo",nm:"Joget koplo",k:"Joget",dur:6.4,bg:"panggung",chars:[b("kucing","#f0a24e","hitam")],mus:"koplo",musV:.9,th:2.3,sfx:[["tepuk",5.2,.7]],caps:[E("AWEEE TARIK SIS",3.2,6.3,.5,.9,12,{f:"komik",an:"denyut"})],a(c,{A:k,cam:N,fx:H,put:P}){let w=k.p,C=c*2.5*h,I=a(C),Q=_(c/1.6)%4;w.y=u(a(C))*.09,w.sq=1-.05*o(C*2),w.rz=.12*I,w.hz=-.18*I,w.x=.18*I,w.mouth="lebar",Q==0&&(w.aL=[1.6,1.1+.5*I],w.aR=[1.6,1.1-.5*I]),Q==1&&(w.aL=[.4,2.3+.4*I],w.aR=[1,.5],w.lR=.5*d(0,I)),Q==2&&(w.ry=c%1.6/1.6*h*2,w.aL=[.2,1.7],w.aR=[.2,1.7]),Q==3&&(w.aL=[1.3+.5*I,.2],w.aR=[1.3-.5*I,.2],w.lL=.5*d(0,-I),w.lR=.5*d(0,I)),H.not(c,0,1,.2,2.2,5),N({d:6-.25*u(I),ty:1.15,yaw:.35*a(c/6.4*h*2),roll:.04*I}),c>4.8&&H.kertas(c,4.8,60,{y:.4})}},{id:"jedag",nm:"Jedag-jedug foto",k:"Joget",dur:6,bg:"malam",chars:[b("panda","#fbfaf6","headphone")],mus:"jedag",musV:.95,foto:1,th:3.1,sfx:[["swoosh",2.8,.7]],caps:[E("CAKEP BGT",3,5.9,.5,.1,16,{f:"tebal",an:"denyut",c:"#ffe14a",s:"#1c1240"})],a(c,{A:k,hold:N,cam:H,fx:P,flash:w,tint:C}){let I=k.p,Q=c*2,q=Q%1,te=_(Q),se=Math.exp(-q*5);I.sq=1-.12*se,I.hx=.18*se,I.y=.12*a(y(1,q*1.4)*h);let ye=t(c,2.8,3.1);I.aL=[e(1.2,1.6,ye),e(.5,.5,ye)],I.aR=[e(1.2,1.6,ye),e(.5,.5,ye)],I.mouth=te%2?"buka":"lebar",I.eye=te%4==3?"senang":"buka",I.rz=(te%2?1:-1)*.1*se,c>2.8&&N(k,"bingkai",[0,.78,1],[0,(1-ye)*3+.12*a(c*4),(te%2?1:-1)*.08*se],e(.2,1.05,ye)*(1+.12*se)),H({d:e(6.2,5,ye)-se*.7,ty:1.2,roll:(te%2?1:-1)*.1*se,yaw:(te%2?1:-1)*.2,shake:.06*se}),w(se*.3-.05);let Te=["255,60,130","60,140,255","255,210,60","130,90,255"][te%4];C(`rgba(${Te},${.22*se})`),c>2.9&&P.kerlip(c,9,0,1.2,1.2,2.8,2.2)}},{id:"nyanyi",nm:"Konser gitar",k:"Joget",dur:7,bg:"panggung",chars:[b("beruang","#a8693f","hitam")],mus:"akustik",musV:.85,th:3,sfx:[["celoteh",1,.7,"aku sayang kamu"],["celoteh",3.4,.7,"selamanya selamanya"],["tepuk",5.4,.8]],caps:[E("spesial buat kamu",.8,5.3,.5,.12,13)],a(c,{A:k,hold:N,place:H,cam:P,fx:w,put:C}){let I=k.p,Q=a(c*5);N(k,"gitar",[-.05,.62,.55],[-.1,0,-1.05+.03*Q],1),I.aL=[1+.3*a(c*20)*(a(c*5)>-.3),.05],I.aR=[1.15,.45+.07*a(c*2)],I.rz=.07*Q,I.hz=.12*a(c*2.5),I.y=u(Q)*.04,I.mouth=(r(c,1,2.8)||r(c,3.4,5.2))&&a(c*19)>-.3?"buka":"senyum",H("mik",[-.62,1.18,1],[.4,.6,-.7],1.1),H("bola",[1.05,2.35,-.6],[0,c*1.2,0],.8),w.not(c,0,1.1,.3,2.4,6),P({d:e(6.4,5.3,t(c,0,4)),ty:1.2,yaw:.38*a(c/7*h*2)}),c>5.3&&w.kertas(c,5.3,60,{y:.5})}},{id:"semangat",nm:"Semangat!",k:"Ucapan",dur:5,bg:"taman",chars:[b("kelinci","#ffe3a8","pita")],mus:"ceria",musV:.7,th:1.35,sfx:[["tepuk",.2,.6],["boing",1.2],["boing",2.2],["boing",3.2],["ta-da",4]],caps:[E("SEMANGAT!",.2,4.9,.5,.89,17,{f:"komik",an:"lompat"})],a(c,{A:k,hold:N,cam:H,fx:P}){let w=k.p,C=u(a(c*h)),I=a(c*h*4);w.y=C*.42,w.sq=1+.1*(C-.4);let Q=_(c)%2;w.aL=Q?[.3,2.5+.25*I]:[1.4,.5+.3*I],w.aR=Q?[.3,2.5-.25*I]:[1.4,.5-.3*I],w.eye="senang",w.mouth="lebar",w.lL=-.3*C,w.lR=.4*C;let q=(te,se)=>{let ye=t(te[1],1,2),Te=.55+.33*ye,Se=te[0],He=te[1];return[se*(.31+.2*ye+a(He)*Te),.84-o(He)*o(Se)*Te+.05,o(He)*a(Se)*Te+.12]};N(k,"pompomL",q(w.aL,-1),[c*4,c*3,0],1.15),N(k,"pompomR",q(w.aR,1),[c*4,-c*3,0],1.15),H({d:6.6,ty:1.3,yaw:.22*a(c*1.3)}),P.kertas(c,.2,40,{jatuh:1})}},{id:"siap",nm:"Siap bos!",k:"Ucapan",dur:3.5,bg:"kuning",chars:[b("bebek","#ffd84a","helm")],mus:"ceria",musV:.5,th:1.6,sfx:[["langkah",.15],["langkah",.35],["langkah",.55],["kwek",.95,1],["ting",1.05,1]],caps:[E("SIAP BOS!",.95,3.4,.5,.12,18,{f:"komik"})],a(c,{A:k,cam:N,fx:H,put:P}){let w=k.p,C=t(c,0,.75);if(w.x=e(-2.4,0,C),c<.75)w.walk=c*24,w.ry=1.1;else{let I=i(c,.85,1.1);w.aR=[2.25*I,.5*I],w.aL=[0,.08],w.sq=1+.1*a((c-.85)*20)*d(0,1-(c-.85)*2)*(c>.85),w.mouth=r(c,.95,1.4)?"buka":"w",w.eye=r(c,1.5,2.3)?"kedip":"buka",w.hz=-.06*I}c>1&&P("bintang",.75,1.85,.5,.65*a(n((c-1)/.6)*h),"#fff",0,0,c*2),N({d:e(6.6,5.3,t(c,.8,1.2)),ty:1.2,yaw:.1*a(c*2)})}},{id:"makasih",nm:"Makasih ya",k:"Ucapan",dur:4.4,bg:"langit",chars:[b("panda","#fbfaf6","bunga")],mus:"manis",musV:.55,th:.8,sfx:[["ting",.3],["celoteh",.6,.8,"makasih yaa"],["swoosh",1.6,.5],["kerlip",2.8]],caps:[E("makasiii",.3,4.3,.5,.12,17)],a(c,{A:k,cam:N,fx:H}){let P=k.p,w=a(n((c-1.5)/1.2)*h);P.rx=.75*w,P.z=-.25*w,P.aL=[1.45,-.42],P.aR=[1.45,-.42],P.eye=r(c,1.4,2.8)?"merem":"senang",P.mouth=r(c,.6,1.5)&&a(c*22)>-.2?"buka":"senyum",P.hz=.1*a(c*5)*(1-w),P.blush=1.2,N({d:5.8,ty:1.15,yaw:.18*a(c*1.4)}),H.hati(c,2.6,12,0,1.4,.2,{w:2,gap:.1})}},{id:"ultah",nm:"Selamat ulang tahun",k:"Ucapan",dur:7,bg:"kamar",chars:[b("beruang","#f6ead9","pesta")],mus:"kotak",musV:.7,th:5.1,sfx:[["tepuk",1,.5],["hirup",3.2],["tiup",3.8,1],["ta-da",4.4],["terompet",4.7,.7],["tepuk",5,.8]],caps:[E("Selamat ultah!",4.4,6.9,.5,.11,14)],a(c,{A:k,place:N,cam:H,fx:P,put:w}){let C=k.p;if(C.z=-.55,N("kue",[0,0,.55],[0,.35*a(c*.7),0],.98).api.forEach((Q,q)=>{let te=c<3.9+q*.06;Q.visible=te,Q.scale.set(.8,1.6+.35*a(c*22+q*2)-(r(c,3.75,3.95)?.8:0),.8)}),N("balon",[-1.25,2.05+.06*a(c*1.6),-.6],[0,0,.05*a(c*1.3)],1),c<3){C.mouth="buka",C.hz=.13*a(c*5),C.rz=.05*a(c*5);let Q=u(a(c*10));C.aL=[1.4,-.5+.35*Q],C.aR=[1.4,-.5+.35*Q],C.eye=c>1.6?"senang":"buka"}else c<3.75?(C.hx=-.22*t(c,3,3.5),C.mouth="gembung",C.sq=1+.06*t(c,3,3.6)):c<4.3?(C.hx=.3,C.mouth="o2",C.eye="merem"):(C.y=u(a(c*8))*.14,C.aL=[.4,2.3],C.aR=[.4,2.3],C.eye="senang",C.mouth="lebar");r(c,3.95,4.7)&&P.asap(c,3.95,0,.78,.55,5,.4),c>4.35&&P.kertas(c,4.35,90,{y:.5}),H({d:e(6.5,5.6,t(c,2.8,3.8)),ty:1.12,yaw:e(-.28,.2,c/7)})}},{id:"taunbaru",nm:"Tahun Baru 2027",k:"Ucapan",dur:8,bg:"malam",chars:[b("kucing","#17161a","pesta")],mus:"pesta",musV:.7,baru:1,th:4.35,sfx:[["tik",.2],["tik",.9],["tik",1.6],["luncur",1.9],["ledak",2.45,1],["terompet",2.7,.9],["luncur",3.1],["ledak",3.65,.9],["ledak",4.3,.8],["terompet",4.7,.8],["ledak",5.1,.9],["tepuk",5.4,.6],["ledak",6.2,.9]],caps:[E("3",.1,.8,.5,.2,30,{f:"komik"}),E("2",.8,1.5,.5,.2,30,{f:"komik"}),E("1",1.5,2.3,.5,.2,30,{f:"komik"}),E("Selamat Tahun Baru!",2.7,7.9,.5,.92,11,{c:"#ffe58a",s:"#2b1458"})],a(c,{A:k,hold:N,place:H,cam:P,fx:w}){let C=k.p,I=c>2.4;C.y=I?u(a(c*6))*.12:0,C.aL=I?[.3,2.2+.25*a(c*12)]:[.1,.3],C.aR=[1.55,-.15],C.eye=I&&a(c*1.6)>0?"senang":"buka",C.lx=I?0:.5*a(c*4),C.ly=I?.4:0;let Q=r(c,2.7,3.5)||r(c,4.7,5.5);C.mouth=Q?"o2":I?"lebar":"w",C.hx=I?-.08:0,N(k,"terompet",[.05,Q?.98:.75,Q?.98:.8],[Q?-.15:.15,.15,0],Q?.95+.04*a(c*60):.85),I&&H("angka",[0,2.72,-1],[0,.1*a(c*2),0],.72*i(c,2.4,2.9)*(1+.03*a(c*8))),[[2.45,-1.3,3,"#ff4f7f"],[3.65,1.35,2.8,"#4fc3ff"],[4.3,-.7,3.6,"#ffd23f"],[5.1,1.2,3.5,"#7dffa8"],[6.2,-1.35,2.7,"#c78cff"],[6.7,.9,3.1,"#ff8a3d"]].forEach(([q,te,se,ye])=>w.api(c,q,te,se,-2.6,ye,1.05)),I&&w.kertas(c,2.5,70,{jatuh:1}),P({d:e(6,7.6,t(c,2,2.7)),ty:e(1.2,1.62,t(c,2,2.7)),y:.1,yaw:.2*a(c/8*h*2),shake:r(c,2.45,2.8)?.06:0})}},{id:"tidur",nm:"Met bobo",k:"Harian",dur:6,bg:"kamar",chars:[b("kapibara","#a9744a")],mus:"nina",musV:.6,th:3,sfx:[["ngorok",.8,.7],["ngorok",2.9,.7],["ngorok",5,.6]],caps:[E("met boboo",.4,5.9,.5,.12,15,{an:"pudar",s:"#4753c9"})],a(c,{A:k,place:N,cam:H,fx:P,tint:w,put:C}){let I=k.p,Q=a(c*h*2/2.1);I.rx=-1.25,I.y=.22,I.z=.6,I.hx=.5,I.eye="merem",I.mouth=Q>0?"o2":"w",I.brow=0,N("bantal",[0,.18,-.72],[.3,0,0],[1.6,1.2,1.2]),N("selimut",[0,.02,.42],[0,0,0],[1.08,1.32+.08*Q,1.05]);let q=.12+.12*d(0,Q);C("air",.17,.86,.08,q,"#cfeaff",0,0,-.6),P.z(c,.45,1.25,-.4),w("rgba(38,30,110,.27)"),H({d:5,ty:.72,y:2.3,yaw:.3*a(c/6*h*2),tz:-.1})}},{id:"mie",nm:"Makan mie",k:"Harian",dur:5,bg:"dapur",chars:[b("panda","#fde3ea")],mus:"usil",musV:.4,th:1.7,sfx:[["slurp",1.1,1],["kunyah",2.2],["slurp",3.1,1],["ting",4.2]],caps:[E("nyam nyam",2.1,4.9,.5,.11,14)],a(c,{A:k,place:N,hold:H,cam:P,fx:w,put:C}){let I=k.p,Q=c%2,q=t(Q,.5,1)*(1-t(Q,1.6,1.95));I.z=-.3,N("meja",[0,-.12,.5],[0,0,0],[1.05,1,.9]),N("mangkuk",[0,.76,.55],[0,.2,0],.98),N("sumpit",[.22,e(.98,1.2,q),e(.6,.52,q)],[-.5,.2,-.55],[.95,e(1,.95,q),.95]),I.aR=[1.25+.35*q,-.1],I.aL=[1.1,.1],I.hx=.12+.1*q,I.ly=-.7,I.mouth=q>.4?"o2":c>2?a(c*18)>0?"gembung":"w":"buka",I.eye=q>.8||c>4?"senang":"buka",I.blush=1.2;for(let te=0;te<6;te++){let se=(c*.6+te/6)%1;C("uap",(s(te)-.5)*.5+a(se*5+te)*.06,.95+se*.8,.8,.15*a(se*h),"#fff")}P({d:5.2,ty:1.15,y:.55,yaw:.22*a(c*1.25)})}},{id:"boba",nm:"Jajan boba",k:"Harian",dur:5,bg:"pink",chars:[b("bebek","#ffb0c4","bunga")],mus:"ceria",musV:.5,th:3.1,sfx:[["kocok",.3],["tusuk",1.1],["slurp",1.8,1],["ahh",3],["kerlip",3.2]],caps:[E("jajan duluuu",3,4.9,.5,.12,14)],a(c,{A:k,hold:N,cam:H,fx:P}){let w=k.p,C=t(c,1.4,1.8)*(1-t(c,2.8,3.05)),I=r(c,.2,1)?a(c*40)*.09:0;N(k,"boba",[0,.62+.12*C+I,.86],[-.06,.3*a(c*2),I*.6],1.05),w.aL=[1.25+I,-.1],w.aR=[1.25+I,-.1],w.hx=.13*C,w.eye=c>3?"bintang":C>.5?"merem":"buka",w.ly=-.5,w.mouth=c>3?"buka":"w",w.sq=1-.04*C*a(c*16),w.y=c>3?u(a(c*7))*.13:0,w.blush=1.2,H({d:e(6,5.1,t(c,1,2)),ty:1.12,yaw:.22*a(c*1.2)}),c>3&&P.kerlip(c,12,0,1.4,.5,2.4,2)}},{id:"pagi",nm:"Selamat pagi",k:"Harian",dur:5,bg:"dapur",chars:[b("kucing","#d9b48a","bulat")],mus:"santai",musV:.6,th:3.4,sfx:[["nguap",.3,1],["tuang",1.8,.6],["ahh",3],["meong",3.7]],caps:[E("pagiii",2.8,4.9,.5,.12,17)],a(c,{A:k,hold:N,cam:H,fx:P,put:w}){let C=k.p;if(c<1.7){let I=a(n(c/1.6)*h);C.aL=[.2,.3+2.3*I],C.aR=[.2,.3+2.3*I],C.eye="merem",C.mouth="o",C.hx=-.2*I,C.sq=1+.09*I}else{let I=t(c,2.4,2.8)*(1-t(c,3.1,3.3));N(k,"kopi",[0,.66+.17*I,.88],[-.35*I,-.3,0],1.1*i(c,1.7,2)),C.aL=[1.3,-.12],C.aR=[1.3,-.12],C.eye=c>3.2?"senang":"buka",C.lid=c<2.4?.6:0,C.mouth=c>3.2?"buka":"w",C.hz=c>3.2?.1*a(c*6):0;for(let Q=0;Q<5;Q++){let q=(c*.7+Q/5)%1;w("uap",a(q*6+Q)*.05,.85+q*.6,1.05,.12*a(q*h),"#fff")}}H({d:e(6.4,5.3,t(c,1.5,3)),ty:1.2,yaw:e(-.25,.2,c/5)})}},{id:"lembur",nm:"Lembur tugas",k:"Harian",dur:5,bg:"kamar",chars:[b("dino","#5fbf9a","headphone")],mus:"tegang",musV:.55,th:2.6,sfx:[["ketik",.2,1],["ketik",1.2,1],["ketik",2.2,1],["alarm",3.2,.7],["gubrak",4.2,1]],caps:[E("DEADLINE!!",.3,4,.5,.12,15,{f:"komik",an:"getar"}),E("udah lah...",4.1,5,.5,.12,14,R)],a(c,{A:k,place:N,cam:H,fx:P,tint:w}){let C=k.p,I=t(c,4.05,4.25);C.z=-.35,N("meja",[0,-.1,.45],[0,0,0],1),N("laptop",[0,.62,.5],[0,h,0],.82),N("kopi",[.72,.72,.35],[0,.4,0],.75);let Q=a(c*46);C.aL=[1.3+.17*Q*(1-I),.05],C.aR=[1.3-.17*Q*(1-I),.05],C.hx=.1+.55*I,C.y=-.02-.12*I,C.eye=I>.5?"silang":c>2.4?"kaget":"buka",C.ly=-.7,C.lx=.4*a(c*9),C.mouth=I>.5?"ombak":"gigi",C.hz=.04*a(c*30)*(1-I),r(c,1.5,4.1)&&P.asap(c%.7,0,.5*a(_(c/.7)*2),1.95,0,6,.8,"#ddd"),r(c,3.1,4.1)&&w(`rgba(255,20,40,${.16+.14*a(c*18)})`),H({d:5.4,ty:1.1,y:.5,yaw:.3*a(c*1.1),shake:r(c,4.15,4.5)?.08:r(c,3,4.1)?.03:0})}},{id:"gajian",nm:"Hujan duit",k:"Harian",dur:5,bg:"kuning",chars:[b("kapibara","#7d5236","hitam")],mus:"santai",musV:.75,th:2.6,sfx:[["koin",.3,1],["koin",.9],["koin",1.5],["koin",2.4],["koin",3.3],["ta-da",.6]],caps:[E("GAJIAN COY",.4,4.9,.5,.9,17,{f:"komik",an:"denyut"})],a(c,{A:k,cam:N,fx:H}){let P=k.p,w=a(c*6.3);P.rz=.1*w,P.hz=-.12*w,P.y=u(w)*.07,P.aL=[.4,2.1+.3*w],P.aR=[.4,2.1-.3*w],P.mouth="lebar",P.ry=.25*w,H.uang(c,0,70),N({d:5.9,ty:1.2,y:e(-.4,.5,c/5),yaw:.3*a(c*1.25)})}},{id:"hujan",nm:"Sepayung berdua",k:"Sayang",dur:6,bg:"langit",n:2,chars:[b("katak","#79c255"),b("bebek","#fffaf0","syal")],mus:"santai",musV:.55,th:3.2,sfx:[["hujan",0,.7],["petir",.5,.6],["ribbit",2.3],["kwek",3.2,.7],["detak",4.4,.7]],caps:[E("berdua aja",2.4,5.9,.5,.92,13)],a(c,{A:k,B:N,place:H,cam:P,fx:w,tint:C}){let I=t(c,.7,2),Q=k.p,q=N.p;q.x=.52,q.ry=-.2,Q.x=e(-2.6,-.5,I),c<2?(Q.walk=c*15,Q.ry=.9*(1-t(c,1.8,2.1)),Q.keep=1,q.sq=1-.02*a(c*40),q.brow=-1,q.eye=c<1.6?"merem":"buka",q.mouth="sedih"):(Q.eye="senang",q.eye=c>2.6?"cinta":"buka",Q.mouth="senyum",q.hz=.12*t(c,2.4,3),Q.hz=-.12*t(c,2.4,3)),Q.aR=[1.35,.25],Q.aL=[.3,.3],H("payung",[Q.x+.45,2.72+.03*a(c*4),.12],[.05,c*.12,-.04],1.38),w.hujan(c,150),C(r(c,.5,.58)||r(c,.66,.72)?"rgba(255,255,255,.6)":"rgba(50,70,130,.18)"),P({d:7.4,ty:1.45,yaw:.2*a(c*1.05)}),c>2.6&&w.hati(c,2.6,10,0,1.4,.5,{w:.8,gap:.3})}},{id:"dadah",nm:"Dadaah",k:"Ucapan",dur:5,bg:"bukit",chars:[b("dino","#f59a86","syal")],mus:"santai",musV:.6,th:1.2,sfx:[["celoteh",.3,.8,"dadah"],["langkah",2.4],["langkah",2.7],["langkah",3],["langkah",3.3],["langkah",3.6],["langkah",3.9]],caps:[E("dadaaah",.3,4.9,.5,.12,17)],a(c,{A:k,cam:N,fx:H}){let P=k.p,w=t(c,2,2.4),C=t(c,2.2,5);P.aR=[.3,2.4+.45*a(c*13)],P.eye=c<2?"senang":"buka",P.mouth=r(c,.3,1.6)?"buka":"w",P.ry=w*h*.93,P.z=-C*3.1,P.x=.5*C,c>2.3&&(P.walk=c*12,P.keep=1,P.hy=r(c,3.2,4.2)?-.9*a((c-3.2)*h):0),N({d:6,ty:1.15,yaw:.15*a(c*1.2)})}},{id:"goyang",nm:"Goyang gemoy",dur:6.4,n:1,th:1.15,a(c,{A:k,cam:N,fx:H}){let P=k.p,w=c*1.87*h,C=a(w),I=_(c/1.6)%4;P.x=.12*C,P.rz=.15*C,P.hz=-.2*C,P.sq=1-.07*u(o(w)),P.y=u(C)*.05,(I==1||I==3)&&(P.ry=h*t(c%1.6,0,.3)*(1-t(c%1.6,1.3,1.6))),P.aL=I==2?[.3,2.1+.4*C]:[.9,.5+.3*C],P.aR=I==2?[.3,2.1-.4*C]:[.9,.5-.3*C],P.mouth=I==2?"lebar":"senyum",P.eye=I==2?"senang":"buka",P.lL=.4*d(0,C),P.lR=.4*d(0,-C),N({d:5.7,ty:1.05,yaw:0})}},{id:"mental",nm:"Mental-mental",dur:4.8,n:1,th:.95,a(c,{A:k,place:N,cam:H}){let P=k.p,w=.8,C=c%w/w,I=4*C*(1-C),Q=_(c/w);N("bantalan",[0,-.02-.05*d(0,1-I*6),-0],[0,0,0],[1,1-.5*d(0,1-I*5),1]),P.y=.2+I*1.15,P.sq=I<.18?.68+I*1.8:1+.12*(1-u(C-.5)*2),P.rz=Q%3==2?-C*h*2:.08*a(c*5),Q%3==2&&(P.x=a(P.rz),P.y+=1-o(P.rz)),P.aL=[.2,1.2+I],P.aR=[.2,1.2+I],P.mouth=I>.5?"lebar":"w",P.eye=I>.5?"senang":"buka",P.lL=.4*I,P.lR=.4*I,H({d:7.2,ty:1.6,yaw:0})}},{id:"cubit",nm:"Cubit pipi",dur:5,n:1,th:1.9,a(c,{A:k,place:N,cam:H}){let P=k.p,w=t(c,.5,.9)*(1-t(c,3.7,3.85)),C=w*(.75+.25*a(c*9)),I=k.gm*.1+.66+.3*C;P.hw=1+.42*C+(c>3.75?.14*a((c-3.75)*26)*d(0,1-(c-3.75)*1.2):0);let Q=c<.5?1-t(c,0,.5):t(c,3.8,4.3);N("jariL",[I-.06+Q*1.6,1.18,.46],[0,-.2,0],1.35),N("jariR",[-I+.06-Q*1.6,1.18,.46],[0,.2,0],1.35),P.mouth=w>.5?"datar":c>3.9?"sedih":"w",P.brow=w>.5?-.8:c>3.9?.6:0,P.eye=r(c,2.4,3.2)?"senang":"buka",P.aL=[.3+.4*w*u(a(c*12)),.5],P.aR=[.3+.4*w*u(o(c*12)),.5],P.hz=.06*a(c*7)*w,H({d:4.9,ty:1.22,yaw:0})}},{id:"gelinding",nm:"Gelinding",dur:5,n:1,th:2.55,a(c,{A:k,cam:N,fx:H}){let P=k.p,w=c/5,C=e(-3,3,w),I=-(C+3)*1.55;P.rz=I,P.x=C-a(I)*-.95,P.y=1.2-o(I)*.95+.04*u(a(c*9)),P.aL=[.4,1.5],P.aR=[.4,1.5],P.lL=.3,P.lR=.3,P.mouth="datar",P.blink=0,N({d:6.6,ty:1.05,yaw:0})}},{id:"lari",nm:"Lari nyamperin",dur:4.5,n:1,th:2.5,a(c,{A:k,cam:N,fx:H}){let P=k.p,w=c<2.9?t(c,-.8,3.4):1,C=c>2.9;if(P.z=e(-11,3.35,y(1,c/2.9)**1.25),P.x=(1-y(1,c/2.9))*.7*a(c*4),!C)P.walk=c*21,P.keep=1,P.aL=[.4,1.5+.5*a(c*21)],P.aR=[.4,1.5-.5*a(c*21)],P.mouth="lebar";else{let I=c-2.9;P.sq=1+.16*a(I*20)*d(0,1-I*1.6),P.hw=1+.22*d(0,1-I*4),P.mouth="cium",P.eye=I<.7?"merem":"senang",P.aL=[1.3,.7],P.aR=[1.3,.7]}N({d:7.1,ty:e(1,1.18,t(c,1.5,2.9)),yaw:0,shake:C?.07*d(0,1-(c-2.9)*3):0}),C&&H.hati(c,3,10,0,1.2,3.5,{w:1.4,gap:.09,h:.7})}},{id:"ngemil",nm:"Ngemil terus",dur:5,n:1,th:1.5,a(c,{A:k,hold:N,cam:H,put:P}){let w=k.p,C=c%1.25,I=t(C,.15,.45)*(1-t(C,.75,.95)),Q=C>.45&&C<1.15;if(N(k,"donat",[.02,e(.62,.98,I),e(.95,.86,I)],[0,0,_(c/1.25)*.7],1.25*(1-.12*(_(c/1.25)%4))),w.aL=[1.25+.3*I,-.1],w.aR=[1.25+.3*I,-.1],w.hx=.08*I,w.mouth=I>.5?"lebar":Q&&a(c*24)>0?"gembung":"w",w.eye=Q?"senang":"buka",w.hw=1+(Q?.05*u(a(c*24)):0),w.ly=-.6*(1-I),C>.5)for(let q=0;q<7;q++){let te=C-.5;P("kertas",(s(q)-.5)*.5*(1+te),.95-te*te*2.2+te*(.5+s(q+3)*.5),1,.4,"#d99a55",te*7+q,te*5,q)}H({d:5.2,ty:1.1,yaw:0})}},{id:"dompet",nm:"Isi dompet",foto:1,dur:6,n:1,th:4.2,a(c,{A:k,hold:N,cam:H}){let P=k.p,w=t(c,1.5,2.1),C=t(c,2.4,3),I=N(k,"dompet",[0,e(.68,.86,C),e(.62,.95,C)],[-.1,0,.03*a(c*3)],e(1.15,1.75,C));I.tutup.rotation.x=w*2.7,P.aL=[1.25+.25*C,-.05],P.aR=[1.25+.25*C,-.05+.25*a(n((c-1.4)/.7)*h)],P.ly=c<2.4?-.9:0,P.hx=c<2.4?.2:-.05,P.hz=c>3?.12*a((c-3)*5):0,P.lx=c>4.4?.8*a(c*3):0,P.eye=c>3&&c<4.4?"senang":"buka",P.mouth=c>3?"senyum":"datar",H({d:e(6.2,5,C),ty:1.2,yaw:0})}},{id:"tunjukhp",nm:"Nih calon aku",foto:1,dur:6,n:1,th:3.8,a(c,{A:k,hold:N,cam:H}){let P=k.p,w=t(c,2,2.35),C=r(c,.6,1.8)?.12*a(c*30):0;N(k,"hpfoto",[e(0,.42,w),e(.72,1,w),.95],[e(-.3,0,w),h*(1-w),e(0,-.08,w)],e(1,1.75,w)),P.aL=[1.2+C*(1-w),e(0,.1,w)],P.aR=[e(1.2,1.5,w),e(-.05,.3,w)],P.ly=c<2?-1:0,P.hx=c<2?.2:0,P.lx=c>2.6?.7:0,P.x=-.35*w,P.eye=r(c,3.4,4.6)?"senang":"buka",P.mouth=c<2?"datar":c>3.3?"lebar":"w",P.hz=c>3.3?.1*a(c*9):0,P.brow=c<2?.5:0,H({d:e(6,5.7,w),ty:1.2,yaw:0})}},{id:"kaosfoto",nm:"Kaos muka dia",foto:1,dur:6.4,n:1,th:2.2,a(c,{A:k,hold:N,cam:H,put:P}){let w=k.p,C=c*2.2*h,I=a(C),Q=_(c/1.6)%4;N(k,"kaosfoto",[0,.59,k.org?-.06:.02],[0,0,0],[1.02+.44*k.gm*(k.org?.45:1),1.02+.04*k.gm,1.02+.4*k.gm*(k.org?.45:1)]),w.rz=.13*I,w.x=.14*I,w.y=u(I)*.06,w.hz=-.16*I,w.aL=Q%2?[.3,2.2+.3*I]:[.2,.95+.3*I],w.aR=Q%2?[.3,2.2-.3*I]:[.2,.95-.3*I],w.lL=.5*d(0,I),w.lR=.5*d(0,-I),w.mouth="datar",w.ry=Q==2?a(c%1.6/1.6*h*2)*.5:0,H({d:e(6.2,4.6,t(c,3.2,3.4)*(1-t(c,4.8,5))),ty:e(1.1,.85,t(c,3.2,3.4)*(1-t(c,4.8,5))),yaw:0})}},{id:"spanduk",nm:"Milik saya",foto:1,dur:5.5,n:1,th:3.6,a(c,{A:k,place:N,cam:H}){let P=k.p,w=i(c,.9,1.35);N("spanduk",[0,e(5,2.02,w),-.75],[0,0,.02*a((c-1.3)*9)*d(0,1-(c-1.3)*.5)*(c>1.3)],1.12),P.y=0,P.s=.78,P.x=.78,P.z=.4,c<.9?(P.ly=1,P.hx=-.15):c<1.7?(P.eye="kaget",P.mouth="o",P.aL=[.2,1.4],P.aR=[.2,1.4]):(P.aL=[.3,2.35+.1*a(c*16)],P.aR=[1.15,-.5],P.mouth="senyum",P.brow=.7,P.hz=.05*a(c*5)),H({d:6.5,ty:1.35,yaw:0,shake:r(c,1.15,1.5)?.1:0})}},{id:"lukis",nm:"Lukisan mahakarya",foto:1,dur:7,n:1,th:5.4,a(c,{A:k,place:N,hold:H,cam:P}){let w=k.p,C=t(c,3.6,4.1);if(N("kanvas",[e(.72,.62,C),0,e(.2,.35,C)],[0,e(-2.35,-.12,C),0],e(1,1.12,C)),w.x=e(-.62,-.72,C),w.ry=e(.75,.1,C),c<3.6){let I=a(c*11);w.aR=[1.55+.22*I,.35+.2*o(c*7)],H(k,"kuas",[.55+.1*o(c*7),1.12+.16*I,.62],[-1.1,0,-.5],1),w.lx=.6,w.brow=.5,w.mouth="gembung",w.hz=.07*a(c*2.5),w.aL=[.6,.6]}else H(k,"kuas",[-.5,.62,.4],[-.6,0,.4],1),w.aL=[.7,.4],w.aR=[.25,1.5],w.mouth="lebar",w.eye=c>4.8?"senang":"buka",w.y=u(a(c*7))*.07*(c>4.6);P({d:6.3,ty:1.12,yaw:0,x:0})}},{id:"buronan",nm:"Dicari! Pencuri hati",foto:1,dur:6.5,n:1,th:4.8,a(c,{A:k,place:N,hold:H,cam:P}){let w=k.p,C=t(c,3.6,4.3),I=r(c,.6,3)?d(0,a(c*9.4)):0;N("poster",[.6,1.42,-.35],[0,0,-.03+.02*I],1.32),w.x=-.62,w.z=.2,c<3.2?(w.ry=.9,w.aR=[1.5+.9*I,.35],H(k,"palu",[.5,.98+.42*I,.62-.1*I],[-.3-1.1*(1-I)+.4,0,-.3],1),w.lx=.4,w.brow=.8,w.mouth="gigi"):(w.ry=e(.9,0,t(c,3.2,3.5)),w.aR=[1.15,-.45],w.aL=[1.15,-.45],w.mouth="datar",w.lid=.6,w.brow=.8,w.lx=.5*a(c*1.5)),P({d:e(6.5,5.2,C),x:e(0,.12,C),ty:1.25,yaw:0,shake:I>.95?.04:0})}},{id:"tv",nm:"Nonton kamu doang",foto:1,dur:6.5,n:1,th:4.6,a(c,{A:k,place:N,cam:H,fx:P}){let w=k.p,C=c>1.4,I=N("tv",[.48,0,-.1],[0,-.22,0],1.22);I.semut.visible=!C||r(c,1.75,1.85),I.semut.material.map.offset.set(s(_(c*20)),s(_(c*20)+7)),w.x=-.82,w.z=.35,w.ry=e(1.05,.5,t(c,2.6,3)),w.lL=1.35,w.lR=1.35,w.y=-.22,w.lx=.8,C?c<2.6?(w.eye="kaget",w.mouth="o"):(w.eye="cinta",w.mouth="lebar",w.aL=[1.3,-.2],w.aR=[1.3,-.1],w.hz=.1*a(c*5)):(w.lid=.6,w.mouth="datar",w.aR=[.9+.5*d(0,a(c*18)),.5]),H({d:e(6.4,5.8,t(c,2,4)),ty:1,yaw:0,x:-.02}),c>2.8&&P.hati(c,2.8,8,-.7,1.6,.3,{w:.8,gap:.4})}},{id:"guling",nm:"Bobo sama guling",foto:1,dur:6,n:1,th:3,a(c,{A:k,place:N,cam:H,fx:P}){let w=k.p,C=a(c*3);w.rz=1.5,w.x=.55,w.y=.46,w.z=0,w.ry=0,w.aL=[1.25,-.3],w.aR=[1.35,-.2],w.lL=.7,w.lR=.5,w.eye=c<1?"buka":"merem",w.lid=c<1?.8:0,w.mouth=C>.3&&c>1?"o2":"senyum",w.sq=1+.025*C,w.hx=.12,N("guling",[.72,.42,.6],[0,0,1.52+.03*C],.86),N("bantal",[-1.05,.16,-.1],[0,0,0],[1.35,1.2,1.1]),P.z(c,-.9,1.25,.2),H({d:6,ty:.85,yaw:0,y:.5})}},{id:"jalan",nm:"Foto jalan kaki",foto:1,dur:5.5,n:0,th:3,a(c,{place:k,cam:N,fx:H}){let P=t(c,0,2.2),w=c*13,C=c<2.2,I=r(c,2.3,3.1)?u(a((c-2.3)*h/.4))*.35:0,Q=e(-3,0,P),q=k("fotokaki",[Q,(C?u(a(w))*.06:0)+I,0],[0,C?.35:c>3.2?.1*a(c*4):0,(C?.07*a(w):0)+(c>3.2?.09*a(c*8):0)],1.12);q.kk.forEach((te,se)=>te.rotation.x=C?(se?1:-1)*a(w)*.8:0),q.tt.forEach((te,se)=>{let ye=se?1:-1;te.rotation.z=ye*(c>3.2?2.2+.35*a(c*16):.35),te.rotation.x=C?-ye*a(w)*.7:0}),N({d:6.2,ty:1.05,yaw:0}),c>3.2&&H.hati(c,3.2,8,0,1.5,.3,{w:2.2,gap:.22})}},{id:"balonfoto",nm:"Jangan pergi",foto:1,dur:6.5,n:1,th:2.6,a(c,{A:k,place:N,cam:H}){let P=k.p,w=t(c,1.6,6.4);if(N("balonfoto",[e(.45,.75,w)+.06*a(c*2),e(1.05,3.6,w),.25],[0,.12*a(c*1.7),.06*a(c*1.9)],1.1),P.x=-.5,P.ly=e(.2,1,t(c,1.6,2.4)),P.lx=.7,P.hx=-.22*t(c,1.6,2.4),P.hz=-.12,c<1.5)P.aR=[.6,1.5],P.mouth="senyum";else if(c<4.4){let C=u(a((c-1.5)*5.4));P.y=C*.42,P.aL=[.3,2.5],P.aR=[.3,2.4],P.mouth="mewek",P.brow=-1}else{let C=t(c,4.4,4.8);P.lL=1.35*C,P.lR=1.35*C,P.y=-.22*C,P.hx=.3*C,P.hz=0,P.ly=-1,P.mouth="sedih",P.brow=-1,P.sq=.95}H({d:7,ty:1.45,yaw:0})}},{id:"figura",nm:"Mandangin foto kamu",foto:1,dur:6.5,n:1,th:3.4,a(c,{A:k,place:N,cam:H}){let P=k.p,w=t(c,1,4);N("bingkai",[.55,1.62,-.6],[0,0,.025*a(c*1.4)],1.45),P.x=-.62,P.z=.35,P.ry=e(.55,.75,w),P.hx=-.12,P.hz=.13*a(c*1.1),P.lx=.6,P.ly=.5,P.aL=[1.4,-.35],P.aR=[1.5,-.3],P.mouth=c>2.4?"sedih":"datar",P.brow=-.9,P.lid=.4,P.sq=1-.05*t(c,3,3.5),H({d:e(6.6,5.8,w),ty:1.25,yaw:0})}},{id:"dansa",nm:"Dansa berdua",muka:2,dur:7,n:2,th:2.1,a(c,{A:k,B:N,cam:H,fx:P}){let w=c*1.35,C=a(c*5.6);[[k,0],[N,h]].forEach(([I,Q])=>{let q=I.p,te=w+Q;q.x=o(te)*.6,q.z=a(te)*.6,q.ry=-te-h/2+0,q.ry=Math.atan2(-o(te),-a(te)),q.aL=[1.45,.1],q.aR=[1.45,.45],q.y=u(C)*.06,q.rz=.05*C,q.hz=.08*C,q.mouth="senyum",q.eye=c>3.5?"merem":"buka"}),H({d:e(6.6,5.6,t(c,2,5)),ty:1.15,yaw:0}),P.hati(c,2,12,0,1.8,0,{w:2.6,gap:.4})}},{id:"nikah",nm:"Saaah!",muka:2,dur:7,n:2,th:4.6,a(c,{A:k,B:N,place:H,cam:P,fx:w}){let C=t(c,0,2.2),I=c>3.4;H("gerbang",[0,0,-.8],[0,0,0],1.15),[[k,-1],[N,1]].forEach(([Q,q])=>{let te=Q.p;te.x=q*e(1.9,.56,C),c<2.2?(te.walk=c*9,te.ry=-q*.9):te.ry=-q*e(.9,I?.12:.75,t(c,2.2,I?3.5:2.5)),te.mouth=I?"lebar":"datar",te.eye=I&&c>4.4?"senang":"buka",te.lx=I?0:-q*.8,te.aL=q<0?[.2,I?2.3+.2*a(c*14):.2]:[.9,.1],te.aR=q>0?[.2,I?2.3+.2*a(c*14):.2]:[.9,.1],I&&(te.y=u(a(c*7+q))*.08)}),P({d:e(7,6.2,t(c,2.4,3.6)),ty:1.3,yaw:0}),I&&w.kertas(c,3.4,90,{y:1.2})}},{id:"muter",nm:"Muter terus",muka:1,dur:5,n:1,th:.6,a(c,{A:k,cam:N}){let H=k.p,P=c<1?c*c*4:4+(c-1)*(c<3.2,9);H.ry=c<4.2?P*h*.5:Math.round((4+3.2*9)*.5/2)*2*h,H.aL=[0,1.65],H.aR=[0,1.65],H.mouth=c>4.2?"ombak":"datar",H.eye=c>4.2?"silang":"buka",H.rz=c>4.2?.2*a(c*7):0,H.blink=0,N({d:e(6.4,4.3,t(c,1,3.6)),ty:e(1.1,1.25,t(c,1,3.6)),yaw:0,shake:.05*t(c,2,3.5)})}},{id:"zoommuka",nm:"Zoom muka pelan",muka:1,dur:5,n:1,th:3.6,a(c,{A:k,cam:N}){let H=k.p,P=t(c,.4,4.4);H.blink=0,H.mouth="datar",H.eye=c>4.5?"kaget":"buka",H.hz=.02*a(c*20)*P,N({d:e(6.6,1.95,P*P),ty:e(1.1,1.3,P),y:0,yaw:0,tz:.2})}},{id:"media",nm:"Foto/video sendiri",k:"Punyaku",media:1,dur:5,bg:"putih",chars:[b("kucing","#17161a")],mus:"usil",musV:.5,th:0,sfx:[["ting",.3]],caps:[E("tulis di sini",.3,4.9,.5,.88,14)],a(){}}],A=b("polos","","polos"),D=(c,k="tabby",N="polos",H)=>b(c,H||vt.SPEC[c].cols[0]||"",N,k),F=(c,k="polos",N={})=>({...D("polos",c,k),...N}),z=(c,k)=>({...c,e:k}),V=(c,k,N,H,P,w=9)=>E(c,k,N,H,P,w,{f:"polos",c:"#111111",s:"",an:"diam"}),J=(c,k,N,H=.9,P=13,w="diam")=>E(c,k,N,.5,H,P,{f:"meme",c:"#ffffff",s:"#000000",an:w}),O={goyang:[[F("babi")],"tuba",1,"babi.3 babilucu3.3 babi24.9",[]],mental:[[F("babi","polos",{g:1.3})],"gemoy",1,"kuika0 kuika.8 kuika1.6 kuika2.4 kuika3.2 kuika4 babilucu2",[]],cubit:[[F("babi","polos",{e:"melas"})],"gemoy",.85,"babilucu.9 babi31.9 tonjok3.8 babi4.2",[]],gelinding:[[F("babi","polos",{g:1.4})],"tuba",.9,"babilucu.6 babi22 babilucu3.6",[]],lari:[[F("anjing")],"cancan",.9,"langkah.2 langkah.6 langkah1 langkah1.4 langkah1.8 langkah2.2 langkah2.6 boom2.85 kecup3.1 guk3.6",[]],ngemil:[[F("hamster")],"tuba",.85,"seruput2.4 seruput21.65 seruput22.9 seruput24.15",[]],jepret:[[F("hitam")],"sax",.85,"jeng1.05 pop?meong4@2.6 klik4.4 jepret5 motor5.45 wus6.6 meong7.7",[]],bunga:[[F("babi","pita")],"drakor",.85,"wus1.4 cling1.8",[V(`buat kamu
yg paling
cantik`,2,5,.81,.17,6.4)]],cium:[[F("babi")],"baper",.8,"wus1 kecup1.72 kecup1.95 babilucu2.5",[]],peluk:[[D("beruang","f1"),D("kelinci","f2")],"canon",.85,"wus.8 tonjok1.4 kecup2",[V(`kangen
bgt woi`,1.7,5,.5,.09,8)]],kangen:[[z(F("hamster"),"melas")],"gymno",.9,"napas1.8 kecup3.5",[]],ciluk:[[F("pocong")],"entertainer",.7,"ketok.4 derit1 boom2.35 jeng2.4",[]],ngakak:[[F("monyet")],"",.6,"tawa3.1 tawa4.9 gubrak.95 tawatupai3",[]],kaget:[[F("ayam")],"",.6,"tiktok0 boom1.05 ayam1.3",[]],zonk:[[F("bebek","pesta")],"entertainer",.6,"drumroll.7 tonjok2.35 gubrak2.6 trombon2.75",[J("ZONK",2.6,5,.14,18)]],nangis:[[z(F("babi"),"melas")],"biola",0,"nangis.2 babi42.6 nangis22.9 biolasedih1.4",[]],ngambek:[[z(F("abu"),"julid")],"",.5,"napas.4 ketok.8 jangkrik2.2 meong43.7",[V("dah lah",2.3,3.6,.5,.12,9),V("bujuk kek",4,6,.5,.12,9)]],maaf:[[z(F("anjing"),"melas")],"swanlake",.85,"guk22.6 napas3.6",[]],php:[[F("emot","headphone")],"moonlight",.9,"ngetik.2 klik1.4 tiktok2 napas4.4",[V(`2 jam
bls "oh"`,1.7,6,.82,.14,8)]],koplo:[[F("ayam","hitam")],"koplo",1,"",[]],jedag:[[F("katak","hitam")],"dj",1,"wus2.8",[]],nyanyi:[[D("jas","f1","hitam")],"jiwang",1,"penonton5.2",[]],siap:[[F("kapibara","helmproyek")],"",.5,"langkah.2 langkah.5 tok.95",[J("SIAP NDAN",1,3.5)]],ultah:[[D("kaos","f1","pesta","#e43c3c")],"ultah",1,"tepuk4.5 penonton4.8 wus3.8",[]],taunbaru:[[F("hitam","pesta")],"auld",.9,"kembangapi2.4 kembangapi4.6 penonton2.7 meong6.6",[J("3",.1,.8,.2,26),J("2",.8,1.5,.2,26),J("1",1.5,2.3,.2,26)]],tidur:[[F("kapibara")],"gymno",.7,"ngorok.6 ngorok2.7 ngorok4.6",[]],mie:[[F("babi")],"keroncong",.8,"seruput1 seruput23 babilucu4.2",[]],gajian:[[F("sapi","hitam")],"koplo",1,"penonton.3",[J("GAJIAN",.3,5)]],dadah:[[F("alien")],"cancan",.8,"pesawat1.8 siul.3",[V(`dah ya
w cabut`,.3,2.2,.8,.16,8)]],pagi:[[z(F("koala","bulat"),"ngantuk")],"bossa",.9,"tuang1.5 seruput2.5 napas.4",[]],lembur:[[z(F("panda","headphone"),"panik")],"raja",1,"ngetik.1 ngetik1.5 ngetik2.7 alarm3 tonjok4.15",[]],dompet:[[F("hitam")],"sax",.9,"derit1.5 malaikat2.3",[J("INI PACAR GW",2.6,6,.93,11)]],tunjukhp:[[F("monyet")],"drakor",.85,"ngetik.4 wus2 malaikat2.4 tawa3.6",[V(`mah, ini
calonku`,2.5,6,.2,.14,8)]],kaosfoto:[[D("kaos","babi","hitam")],"koplo",1,"",[]],spanduk:[[F("harimau","hitam")],"nikahan",0,"wus.8 boom1.2 klakson2 klakson2.7 penonton2.4",[]],lukis:[[F("kapibara","peci")],"habanera",.9,"jeng4 tepuk4.5",[]],buronan:[[F("rakun")],"raja",.8,"ketok.6 ketok1.8 jengjeng3.7",[]],tv:[[F("hamster")],"drakor",.85,"klik.3 klik.6 klik1.4 boom1.75 detak2.7",[]],guling:[[F("anjing")],"angsa",.85,"guk2.3 ngorok2 ngorok4",[V(`met bobo
sayang`,.6,6,.76,.14,8)]],jalan:[[],"entertainer",.85,"langkah.2 langkah.7 langkah1.2 langkah1.7 meong2.3 cling3.2",[V(`paket
buat kamu`,3,5.5,.5,.09,8)]],balonfoto:[[z(F("babi"),"melas")],"swanlake",.95,"wus1.5 babilucu1.8 babi22.7 babi33.6 nangis24.7",[]],figura:[[z(F("pocong"),"melas")],"moonlight",.95,"jangkrik.5 napas3.4",[V(`lg apa ya
dia skrg`,2.2,6.5,.24,.12,7.5)]],dansa:[[D("jas","f1"),D("gaun","f2")],"danube",1,"",[]],nikah:[[D("jas","f1","peci"),D("gaun","f2")],"nikahan",.95,"lonceng.1 penonton3.4 tepuk4",[J("SAH!",3.4,7,.13,18)]],muter:[[F("kentang")],"dj",1,"gubrak4.2",[]],zoommuka:[[F("hitam")],"moonlight",.8,"boom4.45",[]]},S=Object.keys(Tn.S).sort((c,k)=>k.length-c.length),W={Gemoy:["goyang","mental","cubit","gelinding","lari","ngemil"],"Pakai foto":["jepret","dompet","tunjukhp","tv","spanduk","kaosfoto","jalan","buronan","lukis","guling","balonfoto","figura","kangen","jedag"],"Pakai wajah":["bunga","peluk","nikah","dansa","nyanyi","ultah","zoommuka","muter"],Reaksi:["kaget","ngakak","nangis","ngambek","cium","ciluk","zonk","maaf","siap"],Harian:["koplo","php","tidur","mie","pagi","lembur","gajian","dadah","taunbaru"]},X=[];for(let c in W)for(let k of W[c]){let N=M.find(P=>P.id==k),H=O[k];N.k=c,N.chars=H[0].length?H[0]:[F("hitam")],N.mus=H[1]=="biola"?"":H[1],N.musV=H[2],N.sfx=H[3].split(" ").filter(Boolean).map(P=>{P=P.split("?").pop();let w=S.find(C=>P.startsWith(C)&&/^@?\d*\.?\d+$/.test(P.slice(C.length)));return[w,+P.slice(w.length).replace("@",""),.85]}),N.caps=H[4],N.bg=["taunbaru"].includes(k)?"malam":["nyanyi"].includes(k)?"panggung":"putih",N.muka==null&&c=="Pakai wajah"&&(N.muka=N.n||1),X.push(N)}let le=M.find(c=>c.id=="media");return le.mus="",le.sfx=[],le.caps=[J("tulis di sini",0,5)],X.push(le),X})();var $l=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},K=(n,e,t)=>($l(n,e,"read from private field"),t?t.call(n):e.get(n)),_t=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},fn=(n,e,t,i)=>($l(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),n1=(n,e,t,i)=>({set _(s){fn(n,e,s,t)},get _(){return K(n,e,i)}}),bt=(n,e,t)=>($l(n,e,"access private method"),t),Mt=new Uint8Array(8),li=new DataView(Mt.buffer),un=n=>[(n%256+256)%256],kt=n=>(li.setUint16(0,n,!1),[Mt[0],Mt[1]]),i1=n=>(li.setInt16(0,n,!1),[Mt[0],Mt[1]]),ou=n=>(li.setUint32(0,n,!1),[Mt[1],Mt[2],Mt[3]]),We=n=>(li.setUint32(0,n,!1),[Mt[0],Mt[1],Mt[2],Mt[3]]),s1=n=>(li.setInt32(0,n,!1),[Mt[0],Mt[1],Mt[2],Mt[3]]),ls=n=>(li.setUint32(0,Math.floor(n/2**32),!1),li.setUint32(4,n,!1),[Mt[0],Mt[1],Mt[2],Mt[3],Mt[4],Mt[5],Mt[6],Mt[7]]),Yl=n=>(li.setInt16(0,2**8*n,!1),[Mt[0],Mt[1]]),ai=n=>(li.setInt32(0,2**16*n,!1),[Mt[0],Mt[1],Mt[2],Mt[3]]),Ol=n=>(li.setInt32(0,2**30*n,!1),[Mt[0],Mt[1],Mt[2],Mt[3]]),Jn=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},ja=n=>n&&n[n.length-1],jl=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},oi=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},lu=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},cu=lu(0),hu=n=>[ai(n[0]),ai(n[1]),Ol(n[2]),ai(n[3]),ai(n[4]),Ol(n[5]),ai(n[6]),ai(n[7]),Ol(n[8])],Tr=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Tr):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Tr(t)])),$s=n=>n>=0&&n<2**32,an=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Bt=(n,e,t,i,s)=>an(n,[un(e),ou(t),i??[]],s),r1=n=>{let e=512;return n.fragmented?an("ftyp",[Jn("iso5"),We(e),Jn("iso5"),Jn("iso6"),Jn("mp41")]):an("ftyp",[Jn("isom"),We(e),Jn("isom"),n.holdsAvc?Jn("avc1"):[],Jn("mp41")])},Fl=n=>({type:"mdat",largeSize:n}),a1=n=>({type:"free",size:n}),Ha=(n,e,t=!1)=>an("moov",null,[o1(e,n),...n.map(i=>l1(i,e)),t?D1(n):null]),o1=(n,e)=>{let t=oi(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=jl(a.samples);return o.presentationTimestamp+o.duration})),Vl),i=Math.max(...e.map(a=>a.id))+1,s=!$s(n)||!$s(t),r=s?ls:We;return Bt("mvhd",+s,0,[r(n),r(n),We(Vl),r(t),ai(1),Yl(1),Array(10).fill(0),hu(cu),Array(24).fill(0),We(i)])},l1=(n,e)=>an("trak",null,[c1(n,e),h1(n,e)]),c1=(n,e)=>{let t=jl(n.samples),i=oi(t?t.presentationTimestamp+t.duration:0,Vl),s=!$s(e)||!$s(i),r=s?ls:We,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?lu(n.info.rotation):n.info.rotation:a=cu,Bt("tkhd",+s,3,[r(e),r(e),We(n.id),We(0),r(i),Array(8).fill(0),kt(0),kt(0),Yl(n.info.type==="audio"?1:0),kt(0),hu(a),ai(n.info.type==="video"?n.info.width:0),ai(n.info.type==="video"?n.info.height:0)])},h1=(n,e)=>an("mdia",null,[u1(n,e),f1(n.info.type==="video"?"vide":"soun"),d1(n)]),u1=(n,e)=>{let t=jl(n.samples),i=oi(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!$s(e)||!$s(i),r=s?ls:We;return Bt("mdhd",+s,0,[r(e),r(e),We(n.timescale),r(i),kt(21956),kt(0)])},f1=n=>Bt("hdlr",0,0,[Jn("mhlr"),Jn(n),We(0),We(0),We(0),Jn("mp4-muxer-hdlr",!0)]),d1=n=>an("minf",null,[n.info.type==="video"?p1():m1(),g1(),x1(n)]),p1=()=>Bt("vmhd",0,1,[kt(0),kt(0),kt(0),kt(0)]),m1=()=>Bt("smhd",0,0,[kt(0),kt(0)]),g1=()=>an("dinf",null,[y1()]),y1=()=>Bt("dref",0,0,[We(1)],[_1()]),_1=()=>Bt("url ",0,1),x1=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return an("stbl",null,[v1(n),R1(n),P1(n),k1(n),L1(n),I1(n),e?U1(n):null])},v1=n=>Bt("stsd",0,0,[We(1)],[n.info.type==="video"?b1(X1[n.info.codec],n):E1($1[n.info.codec],n)]),b1=(n,e)=>an(n,[Array(6).fill(0),kt(1),kt(0),kt(0),Array(12).fill(0),kt(e.info.width),kt(e.info.height),We(4718592),We(4718592),We(0),kt(1),Array(32).fill(0),kt(24),i1(65535)],[q1[e.info.codec](e)]),M1=n=>n.info.decoderConfig&&an("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),S1=n=>n.info.decoderConfig&&an("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),w1=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Bt("vpcC",1,0,[un(i),un(s),un(o),un(2),un(2),un(2),kt(0)])},T1=()=>{let t=(1<<7)+1;return an("av1C",[t,0,0,0])},E1=(n,e)=>an(n,[Array(6).fill(0),kt(1),kt(0),kt(0),We(0),kt(e.info.numberOfChannels),kt(16),kt(0),kt(0),ai(e.info.sampleRate)],[Y1[e.info.codec](e)]),A1=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return Bt("esds",0,0,[We(58753152),un(32+e.byteLength),kt(1),un(0),We(75530368),un(18+e.byteLength),un(64),un(21),ou(0),We(130071),We(130071),We(92307584),un(e.byteLength),...e,We(109084800),un(1),un(2)])},C1=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),t=s.getInt16(14,!0)}return an("dOps",[un(0),un(n.info.numberOfChannels),kt(e),We(n.info.sampleRate),Yl(t),un(0)])},R1=n=>Bt("stts",0,0,[We(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[We(e.sampleCount),We(e.sampleDelta)])]),P1=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Bt("stss",0,0,[We(e.length),e.map(([t])=>We(t+1))])},k1=n=>Bt("stsc",0,0,[We(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[We(e.firstChunk),We(e.samplesPerChunk),We(1)])]),L1=n=>Bt("stsz",0,0,[We(0),We(n.samples.length),n.samples.map(e=>We(e.size))]),I1=n=>n.finalizedChunks.length>0&&ja(n.finalizedChunks).offset>=2**32?Bt("co64",0,0,[We(n.finalizedChunks.length),n.finalizedChunks.map(e=>ls(e.offset))]):Bt("stco",0,0,[We(n.finalizedChunks.length),n.finalizedChunks.map(e=>We(e.offset))]),U1=n=>Bt("ctts",0,0,[We(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[We(e.sampleCount),We(e.sampleCompositionTimeOffset)])]),D1=n=>an("mvex",null,n.map(N1)),N1=n=>Bt("trex",0,0,[We(n.id),We(1),We(0),We(0),We(0)]),au=(n,e)=>an("moof",null,[O1(n),...e.map(F1)]),O1=n=>Bt("mfhd",0,0,[We(n)]),uu=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},F1=n=>an("traf",null,[B1(n),z1(n),V1(n)]),B1=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:uu(t)};return Bt("tfhd",0,e,[We(n.id),We(i.duration),We(i.size),We(i.flags)])},z1=n=>Bt("tfdt",1,0,[ls(oi(n.currentChunk.startTimestamp,n.timescale))]),V1=n=>{let e=n.currentChunk.samples.map(R=>R.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(R=>R.size),i=n.currentChunk.samples.map(uu),s=n.currentChunk.samples.map(R=>oi(R.presentationTimestamp-R.decodeTimestamp,n.timescale)),r=new Set(e),a=new Set(t),o=new Set(i),h=new Set(s),u=o.size===2&&i[0]!==i[1],d=r.size>1,y=a.size>1,_=!u&&o.size>1,b=h.size>1||[...h].some(R=>R!==0),E=0;return E|=1,E|=4*+u,E|=256*+d,E|=512*+y,E|=1024*+_,E|=2048*+b,Bt("trun",1,E,[We(n.currentChunk.samples.length),We(n.currentChunk.offset-n.currentChunk.moofOffset||0),u?We(i[0]):[],n.currentChunk.samples.map((R,v)=>[d?We(e[v]):[],y?We(t[v]):[],_?We(i[v]):[],b?s1(s[v]):[]])])},G1=n=>an("mfra",null,[...n.map(H1),W1()]),H1=(n,e)=>Bt("tfra",1,0,[We(n.id),We(63),We(n.finalizedChunks.length),n.finalizedChunks.map(i=>[ls(oi(i.startTimestamp,n.timescale)),ls(i.moofOffset),We(e+1),We(1),We(1)])]),W1=()=>Bt("mfro",0,0,[We(0)]),X1={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},q1={avc:M1,hevc:S1,vp9:w1,av1:T1},$1={aac:"mp4a",opus:"Opus"},Y1={aac:A1,opus:C1};var no=class{},Zl=class extends no{constructor(){super(...arguments),this.buffer=null}},fu=class extends no{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer.")}},j1=class extends no{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},is,Ws,Jl=class{constructor(){this.pos=0,_t(this,is,new Uint8Array(8)),_t(this,Ws,new DataView(K(this,is).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){K(this,Ws).setUint32(0,n,!1),this.write(K(this,is).subarray(0,4))}writeU64(n){K(this,Ws).setUint32(0,Math.floor(n/2**32),!1),K(this,Ws).setUint32(4,n,!1),this.write(K(this,is).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)K(this,Ws).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(K(this,is));n.length%8!==0&&this.write(K(this,is).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};is=new WeakMap;Ws=new WeakMap;var Wa,os,Rr,wr,Xa,Bl,Z1=class extends Jl{constructor(n){super(),_t(this,Xa),_t(this,Wa,void 0),_t(this,os,new ArrayBuffer(2**16)),_t(this,Rr,new Uint8Array(K(this,os))),_t(this,wr,0),fn(this,Wa,n)}write(n){bt(this,Xa,Bl).call(this,this.pos+n.byteLength),K(this,Rr).set(n,this.pos),this.pos+=n.byteLength,fn(this,wr,Math.max(K(this,wr),this.pos))}finalize(){bt(this,Xa,Bl).call(this,this.pos),K(this,Wa).buffer=K(this,os).slice(0,Math.max(K(this,wr),this.pos))}};Wa=new WeakMap;os=new WeakMap;Rr=new WeakMap;wr=new WeakMap;Xa=new WeakSet;Bl=function(n){let e=K(this,os).byteLength;for(;e<n;)e*=2;if(e===K(this,os).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(K(this,Rr),0),fn(this,os,t),fn(this,Rr,i)};var qa,ss,du=class extends Jl{constructor(n){super(),_t(this,qa,void 0),_t(this,ss,[]),fn(this,qa,n)}write(n){K(this,ss).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(K(this,ss).length===0)return;let n=[],e=[...K(this,ss)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],s=e[t];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of K(this,ss))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);K(this,qa).options.onData?.(t.data,t.start)}K(this,ss).length=0}finalize(){}};qa=new WeakMap;ss=new WeakMap;var J1=2**24,K1=2,Za,Kn,Un,Ja,zl,Kl,pu,Ql,mu,Er,Ka,gu=class extends Jl{constructor(n){if(super(),_t(this,Ja),_t(this,Kl),_t(this,Ql),_t(this,Er),_t(this,Za,void 0),_t(this,Kn,void 0),_t(this,Un,[]),fn(this,Za,n),fn(this,Kn,n.options?.chunkSize??J1),!Number.isInteger(K(this,Kn))||K(this,Kn)<2**10)throw new Error("Invalid StreamTarget options: chunkSize must be an integer not smaller than 1024.")}write(n){bt(this,Ja,zl).call(this,n,this.pos),bt(this,Er,Ka).call(this),this.pos+=n.byteLength}finalize(){bt(this,Er,Ka).call(this,!0)}};Za=new WeakMap;Kn=new WeakMap;Un=new WeakMap;Ja=new WeakSet;zl=function(n,e){let t=K(this,Un).findIndex(o=>o.start<=e&&e<o.start+K(this,Kn));t===-1&&(t=bt(this,Ql,mu).call(this,e));let i=K(this,Un)[t],s=e-i.start,r=n.subarray(0,Math.min(K(this,Kn)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(bt(this,Kl,pu).call(this,i,a),i.written[0].start===0&&i.written[0].end===K(this,Kn)&&(i.shouldFlush=!0),K(this,Un).length>K1){for(let o=0;o<K(this,Un).length-1;o++)K(this,Un)[o].shouldFlush=!0;bt(this,Er,Ka).call(this)}r.byteLength<n.byteLength&&bt(this,Ja,zl).call(this,n.subarray(r.byteLength),e+r.byteLength)};Kl=new WeakSet;pu=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Ql=new WeakSet;mu=function(n){let t={start:Math.floor(n/K(this,Kn))*K(this,Kn),data:new Uint8Array(K(this,Kn)),written:[],shouldFlush:!1};return K(this,Un).push(t),K(this,Un).sort((i,s)=>i.start-s.start),K(this,Un).indexOf(t)};Er=new WeakSet;Ka=function(n=!1){for(let e=0;e<K(this,Un).length;e++){let t=K(this,Un)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)K(this,Za).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);K(this,Un).splice(e--,1)}}};var Q1=class extends gu{constructor(n){super(new fu({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunkSize:n.options?.chunkSize}))}},Vl=1e3,ey=["avc","hevc","vp9","av1"],ty=["aac","opus"],ny=2082844800,iy=["strict","offset","cross-track-offset"],nt,lt,Qa,In,yn,hn,Xs,qs,ec,rs,as,Ar,Gl,yu,Hl,_u,tc,xu,Wl,vu,nc,bu,$a,Xl,ri,wi,ic,Mu,Cr,eo,to,sc,Ys,Pr,Ya,ql,Su=class{constructor(n){if(_t(this,Gl),_t(this,Hl),_t(this,tc),_t(this,Wl),_t(this,nc),_t(this,$a),_t(this,ri),_t(this,ic),_t(this,Cr),_t(this,to),_t(this,Ys),_t(this,Ya),_t(this,nt,void 0),_t(this,lt,void 0),_t(this,Qa,void 0),_t(this,In,void 0),_t(this,yn,null),_t(this,hn,null),_t(this,Xs,Math.floor(Date.now()/1e3)+ny),_t(this,qs,[]),_t(this,ec,1),_t(this,rs,[]),_t(this,as,[]),_t(this,Ar,!1),bt(this,Gl,yu).call(this,n),n.video=Tr(n.video),n.audio=Tr(n.audio),n.fastStart=Tr(n.fastStart),this.target=n.target,fn(this,nt,{firstTimestampBehavior:"strict",...n}),n.target instanceof Zl)fn(this,lt,new Z1(n.target));else if(n.target instanceof fu)fn(this,lt,n.target.options?.chunked?new gu(n.target):new du(n.target));else if(n.target instanceof j1)fn(this,lt,new Q1(n.target));else throw new Error(`Invalid target: ${n.target}`);bt(this,Wl,vu).call(this),bt(this,Hl,_u).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(bt(this,Ya,ql).call(this),!K(this,nt).video)throw new Error("No video track declared.");if(typeof K(this,nt).fastStart=="object"&&K(this,yn).samples.length===K(this,nt).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${K(this,nt).fastStart.expectedVideoChunks}).`);let a=bt(this,$a,Xl).call(this,K(this,yn),n,e,t,i,s,r);if(K(this,nt).fastStart==="fragmented"&&K(this,hn)){for(;K(this,as).length>0&&K(this,as)[0].decodeTimestamp<=a.decodeTimestamp;){let o=K(this,as).shift();bt(this,ri,wi).call(this,K(this,hn),o)}a.decodeTimestamp<=K(this,hn).lastDecodeTimestamp?bt(this,ri,wi).call(this,K(this,yn),a):K(this,rs).push(a)}else bt(this,ri,wi).call(this,K(this,yn),a)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(bt(this,Ya,ql).call(this),!K(this,nt).audio)throw new Error("No audio track declared.");if(typeof K(this,nt).fastStart=="object"&&K(this,hn).samples.length===K(this,nt).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${K(this,nt).fastStart.expectedAudioChunks}).`);let r=bt(this,$a,Xl).call(this,K(this,hn),n,e,t,i,s);if(K(this,nt).fastStart==="fragmented"&&K(this,yn)){for(;K(this,rs).length>0&&K(this,rs)[0].decodeTimestamp<=r.decodeTimestamp;){let a=K(this,rs).shift();bt(this,ri,wi).call(this,K(this,yn),a)}r.decodeTimestamp<=K(this,yn).lastDecodeTimestamp?bt(this,ri,wi).call(this,K(this,hn),r):K(this,as).push(r)}else bt(this,ri,wi).call(this,K(this,hn),r)}finalize(){if(K(this,Ar))throw new Error("Cannot finalize a muxer more than once.");if(K(this,nt).fastStart==="fragmented"){for(let e of K(this,rs))bt(this,ri,wi).call(this,K(this,yn),e);for(let e of K(this,as))bt(this,ri,wi).call(this,K(this,hn),e);bt(this,to,sc).call(this,!1)}else K(this,yn)&&bt(this,Cr,eo).call(this,K(this,yn)),K(this,hn)&&bt(this,Cr,eo).call(this,K(this,hn));let n=[K(this,yn),K(this,hn)].filter(Boolean);if(K(this,nt).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=Ha(n,K(this,Xs)),r=K(this,lt).measureBox(s);e=K(this,lt).measureBox(K(this,In));let a=K(this,lt).pos+r+e;for(let o of K(this,qs)){o.offset=a;for(let{data:h}of o.samples)a+=h.byteLength,e+=h.byteLength}if(a<2**32)break;e>=2**32&&(K(this,In).largeSize=!0)}let t=Ha(n,K(this,Xs));K(this,lt).writeBox(t),K(this,In).size=e,K(this,lt).writeBox(K(this,In));for(let i of K(this,qs))for(let s of i.samples)K(this,lt).write(s.data),s.data=null}else if(K(this,nt).fastStart==="fragmented"){let e=K(this,lt).pos,t=G1(n);K(this,lt).writeBox(t);let i=K(this,lt).pos-e;K(this,lt).seek(K(this,lt).pos-4),K(this,lt).writeU32(i)}else{let e=K(this,lt).offsets.get(K(this,In)),t=K(this,lt).pos-e;K(this,In).size=t,K(this,In).largeSize=t>=2**32,K(this,lt).patchBox(K(this,In));let i=Ha(n,K(this,Xs));if(typeof K(this,nt).fastStart=="object"){K(this,lt).seek(K(this,Qa)),K(this,lt).writeBox(i);let s=e-K(this,lt).pos;K(this,lt).writeBox(a1(s))}else K(this,lt).writeBox(i)}bt(this,Ys,Pr).call(this),K(this,lt).finalize(),fn(this,Ar,!0)}};nt=new WeakMap;lt=new WeakMap;Qa=new WeakMap;In=new WeakMap;yn=new WeakMap;hn=new WeakMap;Xs=new WeakMap;qs=new WeakMap;ec=new WeakMap;rs=new WeakMap;as=new WeakMap;Ar=new WeakMap;Gl=new WeakSet;yu=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof no))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!ey.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!ty.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!iy.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.")};Hl=new WeakSet;_u=function(){if(K(this,lt).writeBox(r1({holdsAvc:K(this,nt).video?.codec==="avc",fragmented:K(this,nt).fastStart==="fragmented"})),fn(this,Qa,K(this,lt).pos),K(this,nt).fastStart==="in-memory")fn(this,In,Fl(!1));else if(K(this,nt).fastStart!=="fragmented"){if(typeof K(this,nt).fastStart=="object"){let n=bt(this,tc,xu).call(this);K(this,lt).seek(K(this,lt).pos+n)}fn(this,In,Fl(!0)),K(this,lt).writeBox(K(this,In))}bt(this,Ys,Pr).call(this)};tc=new WeakSet;xu=function(){if(typeof K(this,nt).fastStart!="object")return;let n=0,e=[K(this,nt).fastStart.expectedVideoChunks,K(this,nt).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};Wl=new WeakSet;vu=function(){if(K(this,nt).video&&fn(this,yn,{id:1,info:{type:"video",codec:K(this,nt).video.codec,width:K(this,nt).video.width,height:K(this,nt).video.height,rotation:K(this,nt).video.rotation??0,decoderConfig:null},timescale:K(this,nt).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),K(this,nt).audio&&(fn(this,hn,{id:K(this,nt).video?2:1,info:{type:"audio",codec:K(this,nt).audio.codec,numberOfChannels:K(this,nt).audio.numberOfChannels,sampleRate:K(this,nt).audio.sampleRate,decoderConfig:null},timescale:K(this,nt).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),K(this,nt).audio.codec==="aac")){let n=bt(this,nc,bu).call(this,2,K(this,nt).audio.sampleRate,K(this,nt).audio.numberOfChannels);K(this,hn).info.decoderConfig={codec:K(this,nt).audio.codec,description:n,numberOfChannels:K(this,nt).audio.numberOfChannels,sampleRate:K(this,nt).audio.sampleRate}}};nc=new WeakSet;bu=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=e.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let h=new Uint8Array(a.length/8);for(let u=0;u<a.length;u+=8)h[u/8]=parseInt(a.slice(u,u+8),2);return h};$a=new WeakSet;Xl=function(n,e,t,i,s,r,a){let o=i/1e6,h=(i-(a??0))/1e6,u=s/1e6,d=bt(this,ic,Mu).call(this,o,h,n);return o=d.presentationTimestamp,h=d.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:h,duration:u,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:oi(u,n.timescale)}};ri=new WeakSet;wi=function(n,e){K(this,nt).fastStart!=="fragmented"&&n.samples.push(e);let t=oi(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=oi(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,K(this,nt).fastStart!=="fragmented"){let a=ja(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=ja(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,K(this,nt).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:oi(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(K(this,nt).fastStart==="fragmented"){let r=K(this,yn)??K(this,hn);n===r&&e.type==="key"&&s>=1&&(i=!0,bt(this,to,sc).call(this))}else i=s>=.5}i&&(n.currentChunk&&bt(this,Cr,eo).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};ic=new WeakSet;Mu=function(n,e,t){let i=K(this,nt).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(K(this,nt).firstTimestampBehavior==="offset"||K(this,nt).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let a;K(this,nt).firstTimestampBehavior==="offset"?a=t.firstDecodeTimestamp:a=Math.min(K(this,yn)?.firstDecodeTimestamp??1/0,K(this,hn)?.firstDecodeTimestamp??1/0),e-=a,n-=a}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Cr=new WeakSet;eo=function(n){if(K(this,nt).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),K(this,qs).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||ja(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),K(this,nt).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=K(this,lt).pos;for(let e of n.currentChunk.samples)K(this,lt).write(e.data),e.data=null;bt(this,Ys,Pr).call(this)}};to=new WeakSet;sc=function(n=!0){if(K(this,nt).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[K(this,yn),K(this,hn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=n1(this,ec)._++;if(t===1){let o=Ha(e,K(this,Xs),!0);K(this,lt).writeBox(o)}let i=K(this,lt).pos,s=au(t,e);K(this,lt).writeBox(s);{let o=Fl(!1),h=0;for(let d of e)for(let y of d.currentChunk.samples)h+=y.size;let u=K(this,lt).measureBox(o)+h;u>=2**32&&(o.largeSize=!0,u=K(this,lt).measureBox(o)+h),o.size=u,K(this,lt).writeBox(o)}for(let o of e){o.currentChunk.offset=K(this,lt).pos,o.currentChunk.moofOffset=i;for(let h of o.currentChunk.samples)K(this,lt).write(h.data),h.data=null}let r=K(this,lt).pos;K(this,lt).seek(K(this,lt).offsets.get(s));let a=au(t,e);K(this,lt).writeBox(a),K(this,lt).seek(r);for(let o of e)o.finalizedChunks.push(o.currentChunk),K(this,qs).push(o.currentChunk),o.currentChunk=null;n&&bt(this,Ys,Pr).call(this)};Ys=new WeakSet;Pr=function(){K(this,lt)instanceof du&&K(this,lt).flush()};Ya=new WeakSet;ql=function(){if(K(this,Ar))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var io=(()=>{let e=vt.S,t=()=>new Promise(v=>setTimeout(v)),i=()=>{let v=document.createElement("canvas");return v.width=v.height=e,v};async function s(v,x){if(!v||v.tagName!="VIDEO")return;v.pause();let M=Math.min(x%(v.duration||1),(v.duration||1)-.03);Math.abs(v.currentTime-M)<.004||await new Promise(A=>{let D=()=>{v.removeEventListener("seeked",D),A()};v.addEventListener("seeked",D),v.currentTime=M,setTimeout(D,1200)})}let r=(v,x)=>{let M=v.getContext("2d");M.fillStyle="#fff",M.fillRect(0,0,v.width,v.height),M.drawImage(x,0,0,v.width,v.height)};async function a(v,x){try{return typeof self[v]<"u"&&(await self[v].isConfigSupported(x)).supported}catch{return!1}}async function o(v,x,M,A,D){let F={codec:"avc1.42e01f",width:e,height:e,bitrate:35e5,framerate:24,avc:{format:"avc"}},z={codec:"mp4a.40.2",sampleRate:48e3,numberOfChannels:2,bitrate:112e3},V={...z,codec:"opus"},J=await a("VideoEncoder",F),O=await a("AudioEncoder",z),S=typeof MediaRecorder<"u"&&["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4;codecs=avc1.42E01E,mp4a.40.2"].find(le=>MediaRecorder.isTypeSupported(le));if(J&&O)return u(v,x,M,A,D,F,z,"aac");if(S)return d(v,x,M,A,D,S,"mp4");if(J&&await a("AudioEncoder",V))return u(v,x,M,A,D,F,V,"opus");if(typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported("video/mp4"))return d(v,x,M,A,D,"video/mp4","mp4");let X=typeof MediaRecorder<"u"&&["video/webm;codecs=vp9,opus","video/webm"].find(le=>MediaRecorder.isTypeSupported(le));if(X)return d(v,x,M,A,D,X,"webm");throw Error("Browser ini belum bisa membuat video. Coba Chrome atau Safari versi terbaru.")}async function h(v,x,M){let A=document.createElement("canvas");A.width=A.height=180;let D=i(),F=A.getContext("2d",{willReadFrequently:!0}),z=async J=>(await s(vt.media,J),await vt.shot(v,x,J,D),F.fillStyle="#fff",F.fillRect(0,0,180,180),F.drawImage(D,0,0,180,180),F.getImageData(0,0,180,180).data),V=0;for(let J=0;J<8;J++){let O=(J+.5)/8*v.dur,S=await z(O),W=await z(Math.min(v.dur-.001,O+1/M)),X=0;for(let le=0;le<S.length;le+=4)X+=Math.abs(S[le]-W[le])+Math.abs(S[le+1]-W[le+1])+Math.abs(S[le+2]-W[le+2]);V+=X/(S.length/4*3)}return V/8}async function u(v,x,M,A,D,F,z,V){let J=vt.QS[v.mutu],O=x.media&&vt.media?.tagName=="VIDEO"?Math.max(J.fps,14):J.fps,S=await h(v,x,O),W=S*O,X=Math.round(Math.min(35e5,Math.max(45e4,3e5+6500*W+Math.max(0,W-150)*6e3))),le=new Zl,c=new Su({target:le,fastStart:"in-memory",video:{codec:"avc",width:e,height:e},audio:{codec:V,numberOfChannels:2,sampleRate:48e3}}),k,N={...F,framerate:O,bitrate:X,bitrateMode:"variable",latencyMode:"quality"};for(let se of["avc1.64001f","avc1.4d001f",F.codec])if(await a("VideoEncoder",{...N,codec:se})){N.codec=se;break}let H=new VideoEncoder({output:(se,ye)=>c.addVideoChunk(se,ye),error:se=>k=se});H.configure(N);let P=i(),w=i(),C=Math.ceil(v.dur*O-.001);for(let se=0;se<C;se++){if(D.stop)throw Error("batal");if(k)throw k;await s(vt.media,se/O),await vt.shot(v,x,se/O,w),r(P,w);let ye=Math.round(se*1e6/O),Te=Math.round(Math.min(v.dur,(se+1)/O)*1e6),Se=new VideoFrame(P,{timestamp:ye,duration:Te-ye});for(H.encode(Se,{keyFrame:se==0}),Se.close(),A((se+1)/C*.92),se%2==0&&await t();H.encodeQueueSize>6;)await new Promise(He=>setTimeout(He,8))}await H.flush();let I=new AudioEncoder({output:(se,ye)=>c.addAudioChunk(se,ye),error:se=>k=se});I.configure(z);let Q=M.getChannelData(0),q=M.getChannelData(1),te=4800;for(let se=0;se<Q.length;se+=te){let ye=Math.min(te,Q.length-se),Te=new Float32Array(ye*2);Te.set(Q.subarray(se,se+ye),0),Te.set(q.subarray(se,se+ye),ye);let Se=new AudioData({format:"f32-planar",sampleRate:48e3,numberOfFrames:ye,numberOfChannels:2,timestamp:Math.round(se/48e3*1e6),data:Te});I.encode(Se),Se.close()}if(await I.flush(),k)throw k;return c.finalize(),H.close(),I.close(),A(1),{blob:new Blob([le.buffer],{type:"video/mp4"}),ext:"mp4",kind:V}}async function d(v,x,M,A,D,F,z){let V=i(),J=i(),O=J.getContext("2d"),S=new(self.AudioContext||webkitAudioContext)({sampleRate:48e3});await S.resume();let W=S.createMediaStreamDestination(),X=S.createBufferSource();X.buffer=M,X.connect(W),await vt.shot(v,x,0,J),r(V,J);let le=V.captureStream(24);W.stream.getAudioTracks().forEach(C=>le.addTrack(C));let c=new MediaRecorder(le,{mimeType:F,videoBitsPerSecond:{burik:11e5,sedang:16e5,hd:3e6}[v.mutu]||16e5,audioBitsPerSecond:112e3}),k=[];c.ondataavailable=C=>C.data.size&&k.push(C.data);let N=new Promise(C=>c.onstop=C),H=vt.media,P=H&&H.tagName=="VIDEO";P&&(await s(H,0),H.muted=!0,await H.play().catch(()=>{})),c.start();let w=S.currentTime+.03;if(X.start(w),await new Promise(C=>{let I=async()=>{let Q=S.currentTime-w;if(D.stop||Q>=v.dur)return C();await vt.shot(v,x,Math.max(0,Q),J),r(V,J),A(Math.max(0,Q/v.dur)),requestAnimationFrame(I)};I()}),c.stop(),await N,P&&H.pause(),S.close(),D.stop)throw Error("batal");return{blob:new Blob(k,{type:F.split(";")[0]}),ext:z,kind:"rekam"}}let y=(v,x,M)=>{v[x]=M&255,v[x+1]=M>>8&255,v[x+2]=M>>16&255},_=(v,x)=>{let M=x.length+(x.length&1),A=new Uint8Array(8+M);for(let D=0;D<4;D++)A[D]=v.charCodeAt(D);return new DataView(A.buffer).setUint32(4,x.length,!0),A.set(x,8),A},b=v=>{let x=v.reduce((D,F)=>D+F.length,0),M=new Uint8Array(x),A=0;for(let D of v)M.set(D,A),A+=D.length;return M};async function E(v,x,M,A,D=49e4){let z=document.createElement("canvas"),V=i(),J=V.getContext("2d");z.width=z.height=512;let O=z.getContext("2d"),S=v.dur>7?8:v.dur>5?10:12,W=.62;S=Math.min(S,vt.QS[v.mutu].fps);for(let le=0;le<5;le++){let c=Math.round(v.dur*S),k=[],N=0,H=!1,P=!1,w=null,C=[],I=Math.round(1e3/S);for(let se=0;se<c;se++){if(A.stop)throw Error("batal");await s(vt.media,se/S),await vt.shot(v,x,se/S,V),O.clearRect(0,0,512,512),O.drawImage(V,0,0,512,512);let ye=O.getImageData(0,0,512,512).data,Te=new Uint32Array(ye.buffer),Se=512,He=512,Ge=-1,tt=-1;if(w){for(let fe=0,de=0;fe<512;fe++)for(let me=0;me<512;me++,de++)if(Te[de]!==w[de]){let Fe=de*4;Math.abs(ye[Fe]-X[Fe])+Math.abs(ye[Fe+1]-X[Fe+1])+Math.abs(ye[Fe+2]-X[Fe+2])+Math.abs(ye[Fe+3]-X[Fe+3])>6&&(me<Se&&(Se=me),me>Ge&&(Ge=me),fe<He&&(He=fe),fe>tt&&(tt=fe))}}else Se=He=0,Ge=tt=511;w=Te;var X=ye;if(Ge<0){let fe=k[k.length-1],de=(fe[20]|fe[21]<<8|fe[22]<<16)+I;y(fe,20,de);continue}Se&=-2,He&=-2;let Y=Ge-Se+1,ve=tt-He+1,ue=z;(Y<512||ve<512)&&(ue=document.createElement("canvas"),ue.width=Y,ue.height=ve,ue.getContext("2d").drawImage(z,Se,He,Y,ve,0,0,Y,ve));let _e=await new Promise(fe=>ue.toBlob(fe,"image/webp",W));if(!_e||_e.type!="image/webp")throw Error("Browser ini belum bisa membuat WebP. Pakai MP4 saja, hasilnya sama di WhatsApp.");let ce=new Uint8Array(await _e.arrayBuffer()),Ze=new DataView(ce.buffer),Ue=[],B=12;for(;B+8<=ce.length;){let fe=String.fromCharCode(...ce.subarray(B,B+4)),de=Ze.getUint32(B+4,!0);(fe=="ALPH"||fe=="VP8 "||fe=="VP8L")&&(Ue.push(ce.slice(B,B+8+de+(de&1))),fe!="VP8 "&&(H=!0)),B+=8+de+(de&1)}let U=new Uint8Array(16);y(U,0,Se/2),y(U,3,He/2),y(U,6,Y-1),y(U,9,ve-1),y(U,12,I),U[15]=2;let ne=_("ANMF",b([U,...Ue]));if(k.push(ne),N+=ne.length,M((se+1)/c),se%3==0&&await t(),N>D&&se<c*.9&&le<4){N=N/(se+1)*c,P=!0;break}}if((P||N>D)&&le<4){let se=D/N;se<.6&&S>6&&(S=Math.max(6,Math.round(S*.75))),W=Math.max(.12,W*Math.min(.85,se));continue}let Q=new Uint8Array(10);Q[0]=2|(H?16:0),y(Q,4,511),y(Q,7,511);let q=b([_("VP8X",Q),_("ANIM",new Uint8Array([0,0,0,0,0,0])),...k]),te=new Uint8Array(12);return te.set([82,73,70,70]),new DataView(te.buffer).setUint32(4,q.length+4,!0),te.set([87,69,66,80],8),{blob:new Blob([te,q],{type:"image/webp"}),ext:"webp",fps:S,q:W}}}async function R(v,x,M){let A=i();await s(vt.media,M),await vt.shot(v,x,M,A);let D=document.createElement("canvas");return D.width=D.height=512,D.getContext("2d").drawImage(A,0,0,512,512),{blob:await new Promise(F=>D.toBlob(F,"image/png")),ext:"png"}}return{mp4:o,webp:E,png:R,seek:s}})();{let Ye=function(f){if(requestAnimationFrame(Ye),!me||Q||document.hidden){de=f;return}if(f-de<30)return;let l=Math.min(.1,(f-de)/1e3);de=f,w&&(k?I=(c.currentTime-P)%M.dur:I=(I+l)%M.dur,I<0&&(I=0)),H&&!qe&&C&&it();let p=vt.media,g=Se(M);if(g.media&&p&&p.tagName=="VIDEO"){let $=I%(p.duration||1);w?(p.paused&&p.play().catch(()=>{}),Math.abs(p.currentTime-$)>.25&&(p.currentTime=$)):(p.paused||p.pause(),Math.abs(p.currentTime-$)>.05&&!p.seeking&&(p.currentTime=$))}let T=g.media&&p?.tagName=="VIDEO"?f:Math.floor(I*o[M.mutu].fps+.001)+JSON.stringify([M,vt.ver,Ve]);!Fe&&T!==De&&(De=T,Fe=!0,vt.shot(M,g,I,xe).catch(console.error).finally(()=>Fe=!1));let L=n("ph");L&&(L.style.left=I/M.dur*100+"%"),Z()},rt=function(){n("snd").innerHTML=x(C?"v1":"v0"),n("snd").setAttribute("aria-label",C?"Matikan suara":"Nyalakan suara"),n("pl").innerHTML=x(w?"ps":"pl")},ut=function(){let f=M.dur,l="";for(let g=0;g<f;g++)l+=`<i style="left:${g/f*100}%"><b>${g?g+"d":""}</b></i>`;M.caps.forEach((g,T)=>l+=`<div class="cp${F?.k=="caps"&&F.i==T?" s":""}" data-k="caps" data-i="${T}" style="left:${g.a/f*100}%;width:${(Math.min(g.b,f)-g.a)/f*100}%">${E(g.x)}</div>`);let p={};M.sfx.map((g,T)=>[g.t,T]).sort((g,T)=>g[0]-T[0]).forEach(([,g],T)=>p[g]=T%2),M.sfx.forEach((g,T)=>g.t<f&&(l+=`<div class="fxm${p[T]?" l1":""}${F?.k=="sfx"&&F.i==T?" s":""}" data-k="sfx" data-i="${T}" style="left:${g.t/f*100}%">${E(Tn.S[g.s][0])}</div>`)),M.clips.forEach((g,T)=>l+=`<div class="fxm kl l1${F?.k=="clips"&&F.i==T?" s":""}" data-k="clips" data-i="${T}" style="left:${g.t/f*100}%">${E(g.n)}</div>`),n("tl").innerHTML=l+'<div id="ph"></div>'},Z=function(){let f=n("sel"),l=F?.k=="caps"&&M.caps[F.i];if(!l||I<l.a||I>=l.b){f.style.display="none";return}let p=vt.capBox(gt,l);Object.assign(f.style,{display:"block",left:(l.px-p.w/2/e-.02)*100+"%",top:(l.py-p.h/2/e-.01)*100+"%",width:(p.w/e+.04)*100+"%",height:(p.h/e+.02)*100+"%",transform:`rotate(${l.r||0}deg)`})},wt=function(){n("pn").innerHTML=Dt[A](),A=="template"&&dt(),A=="tokoh"&&zi(),A=="teks"&&zn(1),G()},ci=function(f){let l=M,p=Y(dn(He(f)));q&&!Se(p).media&&(p.chars=p.chars.map((g,T)=>T==0?b(l.chars[0]):g)),W=Tn.MU[p.mus]?.[1]||W,M=p,F=null,I=0,U(),N=null,w||(w=!0,rt()),ce()},_n=function(f){let l=V[f];Ve++,vt.fotoQ[f]=l?.q||"",l?.im&&hi(Cn.getContext("2d"),512,l);let p=l?.im?Cn:null;f=="foto"?vt.setPhoto(p):vt.setFace(f,p),ue(),zi()},zi=function(){document.querySelectorAll("[data-ed]").forEach(f=>{let l=f.dataset.ed,p=V[l];if(!p?.im)return;let g=f.getContext("2d"),T=f.width;if(hi(g,T,p),l=="foto")return;g.fillStyle="rgba(251,230,237,.8)",g.beginPath(),g.rect(0,0,T,T),g.moveTo(T*.99,T/2),g.ellipse(T/2,T/2,T*.49,T*.49,0,0,7,!0),g.fill(),g.strokeStyle="#fff",g.lineWidth=5;let L=()=>{g.beginPath();for(let $ of[.3,.7])g.moveTo(T*($+.085),T*.4),g.ellipse(T*$,T*.4,T*.085,T*.055,0,0,7);g.moveTo(T*.35,T*.75),g.lineTo(T*.65,T*.75),g.stroke()};L(),g.strokeStyle="#c81e56",g.lineWidth=2.5,L()})},nn=function(){Ht=[...si],Nt||Qn()},n=f=>document.getElementById(f),e=vt.S,{SPEC:t,ACC:i,BG:s,FONTS:r,FACES:a,QS:o,EKS:h,POLA:u,WARNA:d,norm:y}=vt,{clamp:_}=vt.U,b=f=>JSON.parse(JSON.stringify(f)),E=f=>String(f).replace(/[&<>"']/g,l=>"&#"+l.charCodeAt(0)+";"),R="studio-stiker-v2",v={v1:'<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',v0:'<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>',pl:'<path d="M8 5v14l11-7z" fill="currentColor"/>',ps:'<path d="M8 5v14M16 5v14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',pv:'<path d="M8 5v14l11-7z"/>',mic:'<path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3zM6 12a6 6 0 0 0 12 0M12 18v3"/>',up:'<path d="M12 16V5M7 10l5-5 5 5M5 19h14"/>',plus:'<path d="M12 5v14M5 12h14"/>'},x=f=>`<svg class="i" viewBox="0 0 24 24">${v[f]}</svg>`,M,A="template",D="Semua",F=null,z={},V={},J="sedang",O=!1,S=!0,W="Romantis",X=[],le=[],c=null,k=null,N=null,H=!0,P=0,w=!0,C=!1,I=0,Q=!1,q=!1,te="Semua",se=!1,ye=null,Te="",Se=f=>si.find(l=>l.id==f.tpl),He=f=>{let l=si.find(p=>p.id==f);return{mutu:J,tpl:f,dur:l.dur,chars:b(l.chars).map(y),bg:l.bg,mus:l.mus,musV:l.musV,sfx:l.sfx.map(([p,g,T,L])=>({s:p,t:g,v:T??.8,...L?{x:L}:{}})),caps:b(l.caps),clips:[],zoom:1,yaw:0,mx:0,my:0,papan:l.papan||"",fit:"penuh",gerak:0}},Ge=4.95,tt=(f,l)=>{let p=Se(f);if(l=Math.round(_(l,2,10)*20)/20,p.media)return f.dur=l,f.caps.forEach(L=>{L.b=Math.min(L.b,l),L.a=Math.min(L.a,Math.max(0,l-.2))}),f;let g=l/f.dur,T=L=>Math.round(L*g*100)/100;for(let L of f.sfx)L.t=T(L.t);for(let L of f.caps)L.a=T(L.a),L.b=T(L.b);for(let L of f.clips)L.t=T(L.t);return f.dur=l,f.w=p.dur/l,f},Y=f=>S&&f.dur>Ge?tt(f,Ge):f,ve=f=>{let l=n("ts");l.textContent=f,l.classList.add("on"),clearTimeout(ve.t),ve.t=setTimeout(()=>l.classList.remove("on"),2600)},ue=()=>{try{localStorage.setItem(R,JSON.stringify({st:{...M,clips:[]},lock:q,mutu:J,utama:O,pas5:S,ph:Object.fromEntries(Object.entries(V).map(([f,l])=>[f,{u:l.u,x:l.x,y:l.y,z:l.z,r:l.r,q:l.q||""}]))}))}catch{}},_e="",ce=()=>{let f=JSON.stringify(M);f!=_e&&(_e&&(X.push(_e),X.length>60&&X.shift(),le=[]),_e=f,H=!0,ue(),Ze(),ut(),G(),me&&zn())},Ze=()=>{n("undo").disabled=!X.length,n("redo").disabled=!le.length},Ue=(f,l)=>{f.length&&(l.push(_e),_e=f.pop(),M=JSON.parse(_e),F=null,H=!0,ue(),Ze(),ut(),wt())};n("undo").onclick=()=>Ue(X,le),n("redo").onclick=()=>Ue(le,X);let B=()=>(c=c||new(self.AudioContext||webkitAudioContext)({latencyHint:"interactive"}),c.state!="running"&&c.resume(),c),U=()=>{if(k){try{k.stop()}catch{}k=null}},ne=()=>{U(),!(!C||!w||!N||Q)&&(k=c.createBufferSource(),k.buffer=N,k.loop=!0,k.connect(c.destination),P=c.currentTime-I,k.start(0,I%N.duration))},fe=!1,de=0,me=!1,Fe=!1,De="",Ve=0;async function it(){if(!fe){fe=!0,H=!1;try{N=await Tn.mix(b(M),z),C&&ne()}catch(f){console.error(f)}fe=!1}}let at=()=>k?(c.currentTime-P)%M.dur:I,xe=n("cv"),gt=xe.getContext("2d");n("snd").onclick=()=>{C=!C,C?(B(),w||(w=!0),I=0,ne()):U(),rt()},n("pl").onclick=()=>{w=!w,w?ne():(I=at(),U()),rt()};let Qe=f=>{I=_(f,0,M.dur-.01),k&&ne()};async function Le(f){B();try{let l=await Tn.sfx(f);if(Le.s)try{Le.s.stop()}catch{}let p=c.createBufferSource();p.buffer=l,p.connect(c.destination),Le.s=p,k&&(U(),p.onended=()=>ne()),p.start()}catch{ve("Suara belum termuat, coba lagi")}}let qe=null;n("tl").onpointerdown=f=>{let l=n("tl").getBoundingClientRect(),p=f.target.closest("[data-k]");if(n("tl").setPointerCapture(f.pointerId),p){let g=p.dataset.k,T=+p.dataset.i,L=M[g][T];qe={k:g,i:T,x:f.clientX,o:b(L),w:l.width,mv:0},F={k:g,i:T},ut()}else qe={sc:1,w:l.width,l:l.left},U(),Qe((f.clientX-l.left)/l.width*M.dur)},n("tl").onpointermove=f=>{if(!qe)return;if(qe.sc){Qe((f.clientX-qe.l)/qe.w*M.dur);return}let l=(f.clientX-qe.x)/qe.w*M.dur;if(Math.abs(f.clientX-qe.x)>4&&(qe.mv=1),!qe.mv)return;let p=M[qe.k][qe.i],g=T=>Math.round(T*20)/20;if(qe.k=="caps"){let T=qe.o.b-qe.o.a,L=g(_(qe.o.a+l,0,Math.max(0,M.dur-T)));p.a=L,p.b=g(L+T)}else p.t=g(_(qe.o.t+l,0,M.dur-.1));ut()},n("tl").onpointerup=n("tl").onpointercancel=()=>{let f=qe;if(qe=null,!f)return;if(f.sc){ne();return}ce(),A=f.k=="caps"?"teks":"suara",Ie(),wt(),document.querySelector(`[data-li="${f.k}${f.i}"]`)?.scrollIntoView({block:"nearest"})};let Ut=f=>{let l=xe.getBoundingClientRect();return[(f.clientX-l.left)/l.width,(f.clientY-l.top)/l.height]},Xe=null,Ee=new Map;xe.onpointerdown=f=>{xe.setPointerCapture(f.pointerId),Ee.set(f.pointerId,[f.clientX,f.clientY]);let[l,p]=Ut(f);if(Ee.size==2){let[g,T]=[...Ee.values()];Xe={z:M.zoom,d:Math.hypot(g[0]-T[0],g[1]-T[1])};return}for(let g=M.caps.length-1;g>=0;g--){let T=M.caps[g];if(I<T.a||I>=T.b)continue;let L=vt.capBox(gt,T);if(Math.abs(l-T.px)<L.w/2/e+.03&&Math.abs(p-T.py)<L.h/2/e+.03){F={k:"caps",i:g},Xe={c:T,x:l,y:p,px:T.px,py:T.py},ut(),A="teks",Ie(),wt();return}}F?.k=="caps"&&(F=null,ut()),Xe={g:1,x:l,y:p,mx:M.mx,my:M.my}},xe.onpointermove=f=>{if(!Xe)return;if(Ee.has(f.pointerId)&&Ee.set(f.pointerId,[f.clientX,f.clientY]),Xe.d){if(Ee.size<2)return;let[g,T]=[...Ee.values()];M.zoom=_(Xe.z*Math.hypot(g[0]-T[0],g[1]-T[1])/Xe.d,.5,2.5);return}let[l,p]=Ut(f);Xe.c?(Xe.c.px=_(Xe.px+l-Xe.x,.05,.95),Xe.c.py=_(Xe.py+p-Xe.y,.05,.95)):Math.abs(l-Xe.x)+Math.abs(p-Xe.y)>.02&&(M.mx=_(Xe.mx+l-Xe.x,-.6,.6),M.my=_(Xe.my+p-Xe.y,-.6,.6))},xe.onpointerup=xe.onpointercancel=f=>{Ee.delete(f.pointerId),Xe&&!Ee.size&&(Xe=null,ce(),A=="latar"&&wt())};let Oe={template:"Template",tokoh:"Tokoh",teks:"Teks",suara:"Suara",latar:"Gaya"},Ie=()=>n("nav").innerHTML=Object.entries(Oe).map(([f,l])=>`<button role="tab" aria-selected="${f==A}" data-t="${f}">${l}</button>`).join("");n("nav").onclick=f=>{let l=f.target.closest("[data-t]");l&&(A=l.dataset.t,Ie(),wt(),n("pn").scrollTop=0)};let Be=(f,l,p,g)=>`<button class="c" data-a="${f}" data-v="${E(l)}" aria-pressed="${!!g}">${E(p)}</button>`,ze=(f,l,p,g,T,L,$,j=he=>he)=>`<label class="f">${l}<input type="range" id="${f}" data-r="${$}" min="${g}" max="${T}" step="${L}" value="${p}"><output>${j(+p)}</output></label>`,ct={pct:f=>Math.round(f*100)+"%",dt:f=>f.toFixed(1)+"d",n:f=>f,x:f=>f.toFixed(2)+"x",dg:f=>Math.round(f)+"\xB0"},Et={},Dt={template(){return`<div class="row" style="margin-bottom:8px"><button class="b k" data-a="acakt">Acak tokohnya</button></div><div class="row sc">${["Semua",...new Set(si.map(l=>l.k))].map(l=>Be("kat",l,l,l==D)).join("")}<button class="c" data-a="acak">Acak</button></div>${V.f1?`<div class="row" style="margin-top:8px">${Be("utama",1,"Wajahku jadi pemeran utama",O)}</div>`:""}<div class="gt" style="margin-top:10px">${si.filter(l=>D=="Semua"||l.k==D).map(l=>`<button class="t" data-a="tpl" data-v="${l.id}" aria-pressed="${l.id==M.tpl}"><canvas width="200" height="200" data-th="${l.id}"></canvas>${E(l.nm)}</button>`).join("")}</div>`},tokoh(){let f=Se(M);if(f.media)return`<h2>Foto atau video</h2><p class="n">${Te?E(Te):"Yang diambil bagian awalnya, sesuai durasi di tab Gaya. Suara aslinya ikut dipakai. File tetap di perangkatmu."}</p><div class="row"><button class="b k" data-a="fmed">${x("up")}${Te?"Ganti file":"Pilih file"}</button>${Be("fit","penuh","Penuhi kotak",M.fit!="muat")}${Be("fit","muat","Tampil utuh",M.fit=="muat")}${Be("gerak",1,"Goyang pelan",M.gerak)}</div><p class="n">Geser gambar di pratinjau untuk mengatur posisi, cubit untuk memperbesar.</p>`;let l=(T,L,$)=>{let j=V[T];return`<h2>${L}</h2>${j?`<div class="ed"><canvas width="264" height="264" data-ed="${T}" aria-label="Geser untuk mengatur posisi foto"></canvas>${ze("z"+T,"Zoom",j.z,.5,4,.02,`@${T}.z:n`,ct.n)}${ze("r"+T,"Putar",j.r,-45,45,1,`@${T}.r:n`,ct.n)}<div style="grid-column:1/-1"><p class="n" style="margin:8px 0 6px">Kualitas ${$?"wajah":"foto"} ini</p><div class="row pq">${[["","Ikut stiker"],...Object.entries(o).map(([he,pe])=>[he,pe.n])].map(([he,pe])=>Be("pq",T+":"+he,pe,(j.q||"")==he)).join("")}</div></div><div class="row" style="grid-column:1/-1;margin-top:8px"><button class="b" data-a="ffoto" data-v="${T}">Ganti</button><button class="b" data-a="xfoto" data-v="${T}">Hapus</button></div></div>${$?'<p class="n">Paskan mata dan mulut ke garis. Dari situ wajahmu bisa kedip, melotot, dan mangap.</p>':""}`:`<div class="row"><button class="b k" data-a="ffoto" data-v="${T}">${x("up")}${$?"Pasang wajah":"Pasang foto"}</button></div>`}`},p=M.chars.slice(0,f.n??1).map(T=>T.m),g="";return f.foto&&(g+=l("foto","Foto di dalam stiker")),g+=l("f1","Wajahku",1),(p.includes("f2")||V.f2||f.n==2)&&(g+=l("f2","Wajah ke-2",1)),f.papan&&(g+=`<h2>Tulisan di papan</h2><input type="text" id="papan" maxlength="18" value="${E(M.papan)}">`),M.chars.slice(0,f.n??1).forEach((T,L)=>{let $=t[T.sp];g+=`<h2>${f.n>1?"Tokoh "+(L+1):"Tokoh"}</h2><p class="n" style="margin:0 0 4px">Muka</p><div class="fg sc2">${Object.entries(a).map(([j,he])=>`<button class="fc" data-a="m${L}" data-v="${j}" aria-pressed="${j==T.m}"><i style="background-image:url(${he.u?V[j]?Bi(j):"":`f/${j=="kucing"?"tabby":j}.webp`})"></i>${he.n}</button>`).join("")}</div><p class="n" style="margin:10px 0 4px">Warna</p><div class="row sc">${Be("w"+L,"","Asli",!T.w)}${T.m=="kucing"?u.map(j=>`<button class="sw" data-a="w${L}" data-v="@${j}" style="background:url(f/bulu_${j}.webp) center/90px" aria-label="Kucing ${j}" aria-pressed="${T.w=="@"+j}"></button>`).join(""):""}${d.map(j=>`<button class="sw" data-a="w${L}" data-v="${j}" style="background:${j}" aria-label="Warna ${j}" aria-pressed="${j==T.w}"></button>`).join("")}<input type="color" id="cw${L}" data-w="${L}" value="${T.w?.[0]=="#"?T.w:"#f79ab4"}" aria-label="Warna bebas"></div><p class="n" style="margin:10px 0 4px">Ekspresi</p><div class="row sc">${Object.entries(h).map(([j,he])=>Be("e"+L,j,he.n,j==(T.e||"biasa"))).join("")}</div>${ze("gm"+L,"Gemoy",T.g??a[T.m].g??.15,0,1.6,.05,`chars.${L}.g:pct`,ct.pct)}<p class="n" style="margin:8px 0 6px">Kostum</p><div class="row sc">${Object.entries(t).map(([j,he])=>Be("sp"+L,j,he.n,j==T.sp)).join("")}</div>${$.cols.length?`<div class="row sc" style="margin-top:8px">${$.cols.map(j=>`<button class="sw" data-a="col${L}" data-v="${j}" style="background:${j}" aria-label="Warna ${j}" aria-pressed="${j==T.col}"></button>`).join("")}<input type="color" id="cc${L}" data-c="${L}" value="${T.col||$.cols[0]}" aria-label="Warna lain"></div>`:""}<p class="n" style="margin:8px 0 6px">Aksesori</p><div class="row sc">${Object.entries(i).map(([j,he])=>Be("acc"+L,j,he.n,j==T.acc)).join("")}</div>`}),g+(f.n??1?`<h2>Saat ganti template</h2><div class="row">${Be("lock",1,"Tetap pakai tokoh ini",q)}</div>`:"")},teks(){return`<button class="b k" data-a="addcap">${x("plus")}Tambah teks</button><p class="n">Geser teks langsung di pratinjau, atau geser bloknya di garis waktu.</p>`+M.caps.map((f,l)=>{let p=F?.k=="caps"&&F.i==l;return`<div class="li" data-li="caps${l}"><div class="row"><button style="flex:1;text-align:left;min-height:44px;display:flex;align-items:center;gap:8px" data-a="sel" data-k="caps" data-v="${l}"><strong>${E(f.x)||"(kosong)"}</strong><small>${f.a.toFixed(1)}-${f.b.toFixed(1)}d</small></button><button class="ic" data-a="del" data-k="caps" data-v="${l}" aria-label="Hapus teks">${x("x")}</button></div>${p?`<textarea id="cx${l}" data-p="caps.${l}.x">${E(f.x)}</textarea><div class="row sc" style="margin:8px -12px 0;padding-inline:12px">${Object.entries(r).map(([g,T])=>`<button class="c" data-a="cf" data-v="${g}" aria-pressed="${g==f.f}" style='font-family:${T[2]};font-weight:${T[1]}'>${T[0]}</button>`).join("")}</div><div class="row sc" style="margin:8px -12px 0;padding-inline:12px">${Object.entries({pop:"Muncul",goyang:"Goyang",lompat:"Lompat",denyut:"Denyut",getar:"Getar",ketik:"Ketik",pudar:"Pudar",diam:"Diam"}).map(([g,T])=>Be("can",g,T,g==f.an)).join("")}</div><div class="row" style="margin-top:8px"><input type="color" id="c1${l}" data-p="caps.${l}.c" value="${f.c}" aria-label="Warna huruf"><span>Huruf</span><input type="color" id="c2${l}" data-p="caps.${l}.s" value="${f.s}" aria-label="Warna garis tepi"><span>Tepi</span>${Be("cgb",1,"Gelembung",f.gb)}</div>${ze("cs"+l,"Ukuran",f.sz,6,34,1,`caps.${l}.sz:n`,ct.n)}${ze("cr"+l,"Miring",f.r||0,-30,30,1,`caps.${l}.r:dg`,ct.dg)}${ze("ca"+l,"Mulai",f.a,0,M.dur-.2,.1,`caps.${l}.a:dt`,ct.dt)}${ze("cb"+l,"Selesai",Math.min(f.b,M.dur),.2,M.dur,.1,`caps.${l}.b:dt`,ct.dt)}`:""}</div>`}).join("")},suara(){let f=["Semua",...new Set(Object.values(Tn.S).map(p=>p[1]))],l=(p,g,T,L)=>{let $=F?.k==p&&F.i==T;return`<div class="li" data-li="${p}${T}"><div class="row"><button style="flex:1;text-align:left;min-height:44px;display:flex;align-items:center;gap:8px" data-a="sel" data-k="${p}" data-v="${T}"><strong>${E(L)}</strong><small>${g.t.toFixed(2)}d</small></button><button class="ic" data-a="del" data-k="${p}" data-v="${T}" aria-label="Hapus suara">${x("x")}</button></div>${$?`${ze("sv"+T,"Volume",g.v,0,1.5,.05,`${p}.${T}.v:pct`,ct.pct)}${ze("stt"+T,"Waktu",g.t,0,M.dur-.1,.05,`${p}.${T}.t:dt`,ct.dt)}${ze("sp"+T,"Tinggi suara",g.p||1,.5,2,.05,`${p}.${T}.p:x`,ct.x)}${p=="clips"?ze("so"+T,"Potong awal",g.o||0,0,Math.max(.1,Math.min(60,(z[g.id]?.duration||1)-.1)),.1,`${p}.${T}.o:dt`,ct.dt):""}`:""}</div>`};return`<h2>Lagu</h2><div class="row sc">${["Romantis","Galau","Usil","Joget"].map(p=>Be("kmus",p,p,p==W)).join("")}</div><div class="row" style="margin-top:8px">${Be("mus","","Tanpa lagu",!M.mus)}${Object.entries(Tn.MU).filter(([p,g])=>g[1]==W||p==M.mus).map(([p,g])=>Be("mus",p,g[0],p==M.mus)).join("")}</div>${ze("mv","Volume lagu",M.musV,0,1,.05,"musV:pct",ct.pct)}
<h2>Lagu atau suaramu sendiri</h2><p class="n">Mau lagu yang lagi viral? Pilih file lagu, atau video yang ada lagunya. Suaranya langsung diambil.</p><div class="row"><button class="b k" data-a="faud">${x("up")}Ambil dari audio atau video</button>${se?"":`<button class="b ${ye?"h":""}" data-a="mic">${x("mic")}${ye?"Berhenti":"Rekam"}</button>`}</div>
<h2>Tambah efek suara</h2><p class="n">Ketuk untuk memasang di posisi garis waktu sekarang.</p><div class="row sc">${f.map(p=>Be("gfx",p,p,p==te)).join("")}</div><div class="row" style="margin-top:8px">${Object.entries(Tn.S).filter(([,p])=>te=="Semua"||p[1]==te).map(([p,g])=>Be("addfx",p,g[0])).join("")}</div>
<h2>Terpasang</h2>${M.clips.map((p,g)=>l("clips",p,g,p.n)).join("")}${M.sfx.map((p,g)=>[p,g]).sort((p,g)=>p[0].t-g[0].t).map(([p,g])=>l("sfx",p,g,Tn.S[p.s][0])).join("")||(M.clips.length?"":'<p class="n">Belum ada efek.</p>')}<p class="n" style="margin-top:18px">Efek: rekaman CC0 dari koleksi ESC-50 (Freesound). Lagu: karya domain publik dan aransemen baru, dimainkan dengan GeneralUser GS.</p>`},latar(){let f=Se(M);return`<h2>Kualitas gambar</h2><div class="row">${Object.entries(o).map(([l,p])=>Be("mutu",l,p.n,l==M.mutu)).join("")}</div><h2>Durasi</h2><div class="row">${Be("d5",1,"Pas WhatsApp, 5 detik",S)}${Be("d5",0,f.media?"Sampai 10 detik":"Asli, "+f.dur+" detik",!S)}</div>${ze("du","Durasi",M.dur,2,10,.1,"@dur:dt",ct.dt)}<p class="n">${M.dur>5?"Lebih dari 5 detik akan dipotong oleh pembuat stiker bawaan WhatsApp. Durasi ini cocok untuk aplikasi paket stiker bersuara, maksimal 10 detik.":"Seluruh adegan muat di batas 5 detik WhatsApp."}</p>`+(f.media?"":`<h2>Latar</h2><div class="row">${Object.entries(s).map(([l,p])=>Be("bg",l,p.n,l==M.bg)).join("")}</div>${M.bg=="bening"?'<p class="n">Transparan hanya berlaku untuk WebP dan PNG. Di MP4, latarnya menjadi putih.</p>':""}`)+`<h2>Kamera</h2>${ze("zm","Perbesar",M.zoom,.5,2.5,.05,"zoom:x",ct.x)}${f.media?"":ze("yw","Putar",M.yaw,-1.2,1.2,.05,"yaw:dr",l=>Math.round(l*57.3)+"\xB0")}<div class="row"><button class="b" data-a="rcam">Reset kamera</button><button class="b" data-a="rtpl">Reset template</button></div><p class="n">Kamera juga bisa digeser dan dicubit langsung di pratinjau.</p>`}};ct.dr=f=>Math.round(f*57.3)+"\xB0";let dt=()=>document.querySelectorAll("[data-th]").forEach(f=>{let l=Et[f.dataset.th];l&&!f.done&&(f.getContext("2d").drawImage(l,0,0),f.done=1)}),zt=(f,l)=>{let p=f.split("."),g=p.pop();p.reduce((T,L)=>T[L],M)[g]=l};n("pn").addEventListener("input",f=>{let l=f.target;if(l.dataset.r){let[p,g]=l.dataset.r.split(":"),T=+l.value;if(p=="@dur"){tt(M,T),l.nextElementSibling.textContent=ct[g](T),ut();return}if(p[0]=="@"){let[$,j]=p.slice(1).split(".");V[$][j]=T,_n($);return}zt(p,T);let L=p.match(/caps\.(\d+)\.(a|b)/);if(L){let $=M.caps[L[1]];$.b<$.a+.2&&(L[2]=="a"?$.b=Math.min(M.dur,$.a+.2):$.a=Math.max(0,$.b-.2))}l.nextElementSibling.textContent=ct[g](T),ut()}else l.dataset.p?(zt(l.dataset.p,l.value),ut(),l.tagName=="TEXTAREA"&&(l.closest(".li").querySelector("strong").textContent=l.value)):l.dataset.w!=null?M.chars[l.dataset.w].w=l.value:l.dataset.c!=null?M.chars[l.dataset.c].col=l.value:l.id=="papan"&&(M.papan=l.value.toUpperCase())}),n("pn").addEventListener("change",f=>{f.target.id=="du"?(S=M.dur<=5,I=Math.min(I,M.dur-.05),U(),N=null,ce(),jt()):f.target.dataset.r?.[0]=="@"?nn():f.target.matches("input,textarea")&&ce()});let dn=f=>(O&&V.f1&&!f.chars.slice(0,2).some(l=>l.m=="f1")&&(f.chars[0].m="f1"),f);n("pn").addEventListener("click",async f=>{let l=f.target.closest("[data-a]");if(!l)return;let p=l.dataset.a,g=l.dataset.v,T=l.dataset.k,L=F?.k=="caps"?M.caps[F.i]:null,$;if(p=="kat")return D=g,wt();if(p=="gfx")return te=g,jt();if(p=="d5")return S=g=="1",S?Y(M):Se(M).media||tt(M,Se(M).dur),I=0,U(),N=null,ce(),jt();if(p=="pq"){let[j,he]=g.split(":");return V[j].q=he,_n(j),jt()}if(p=="kmus")return W=g,jt();if(p=="mutu")return J=M.mutu=g,ce(),jt();if(p=="utama")return O=!O,O&&dn(M),ce(),nn(),jt();if(p=="acakt"){let j=pe=>{let be=Object.keys(pe).filter(Me=>!a[Me]?.u||V[Me]);return be[Math.floor(Math.random()*be.length)]},he=Se(M);M.chars.slice(0,he.n??1).forEach(pe=>{pe.m=j(a),pe.w=Math.random()<.35?d[Math.floor(Math.random()*d.length)]:pe.m=="kucing"?"@"+u[Math.floor(Math.random()*5)]:"",pe.e=j(h),delete pe.g,Math.random()<.5?(pe.sp=j(t),pe.col=t[pe.sp].cols[0]||""):pe.sp="polos",pe.acc=Math.random()<.5?j(i):"polos"}),ce();return}if(p=="tpl"||p=="acak"){ci(p=="tpl"?g:si[Math.floor(Math.random()*(si.length-1))].id),document.querySelectorAll(".t").forEach(j=>j.setAttribute("aria-pressed",j.dataset.v==M.tpl)),M.tpl=="media"&&(A="tokoh",Ie(),wt());return}if($=p.match(/^(sp|col|acc|m|w|e)(\d)$/)){let j=M.chars[$[2]];j[$[1]]=g,$[1]=="sp"&&(j.col=t[g].cols[0]||""),$[1]=="m"&&(j.w="",delete j.g),$[1]=="m"&&a[g].u&&!V[g]&&ve("Pasang "+a[g].n.toLowerCase()+" dulu di atas")}else if(p=="lock")q=!q;else if(p=="bg")M.bg=g;else if(p=="fit")M.fit=g;else if(p=="gerak")M.gerak=M.gerak?0:1;else if(p=="mus")M.mus=g,g&&!M.musV&&(M.musV=.6),!C&&g&&(C=!0,B(),rt());else if(p=="addfx"){let j={s:g,t:Math.round(Math.min(at(),M.dur-.1)*20)/20,v:.85};M.sfx.push(j),F={k:"sfx",i:M.sfx.length-1},Le(g),ve(Tn.S[g][0]+" dipasang di "+j.t.toFixed(1)+" detik")}else if(p=="addcap"){let j=Math.min(at(),M.dur-1);M.caps.push({x:"teks baru",a:Math.round(j*10)/10,b:M.dur,px:.5,py:.12,sz:9,f:"polos",c:"#111111",s:"#ffffff",an:"diam",r:0}),F={k:"caps",i:M.caps.length-1},Qe(j+.35)}else if(p=="sel"){let j=+g;if(F?.k==T&&F.i==j)F=null;else{F={k:T,i:j};let he=M[T][j];T=="caps"&&(at()<he.a||at()>=he.b)&&Qe(he.a+.35),T=="sfx"&&Le(he.s)}return ut(),jt()}else if(p=="del")M[T].splice(+g,1),F=null;else if(p=="cf")L.f=g;else if(p=="can")L.an=g;else if(p=="cgb")L.gb=!L.gb;else if(p=="rcam")Object.assign(M,{zoom:1,yaw:0,mx:0,my:0});else if(p=="rtpl")ci(M.tpl);else if(p=="ffoto")return Dn=g,n("fFoto").click();if(p=="fmed")return n("fMed").click();if(p=="faud")return B(),n("fAud").click();if(p=="xfoto")delete V[g],g=="f1"&&(O=!1),_n(g),nn();else if(p=="mic")return oe();ce(),jt()});let jt=()=>{let f=n("pn").scrollTop,l=[...document.querySelectorAll(".sc,.sc2")].map(p=>p.scrollLeft);wt(),n("pn").scrollTop=f,document.querySelectorAll(".sc,.sc2").forEach((p,g)=>p.scrollLeft=l[g]||0)},Mn=f=>new Promise((l,p)=>{let g=new Image;g.onload=()=>l(g),g.onerror=()=>p(Error("gambar")),g.src=f}),Bi=f=>vt.faceTex[f].image.toDataURL("image/jpeg",.7),Dn="foto",Cn=document.createElement("canvas");Cn.width=Cn.height=512;let hi=(f,l,p)=>{let g=p.im,T=Math.max(l/g.width,l/g.height)*p.z;f.save(),f.fillStyle="#888",f.fillRect(0,0,l,l),f.translate(l/2+p.x*l,l/2+p.y*l),f.rotate(p.r*Math.PI/180),f.drawImage(g,-g.width*T/2,-g.height*T/2,g.width*T,g.height*T),f.restore()},Qt=null;n("pn").addEventListener("pointerdown",f=>{let l=f.target.dataset?.ed;l&&(f.target.setPointerCapture(f.pointerId),Qt={k:l,x:f.clientX,y:f.clientY,w:f.target.clientWidth,p:{...V[l]}})}),n("pn").addEventListener("pointermove",f=>{Qt&&(V[Qt.k].x=_(Qt.p.x+(f.clientX-Qt.x)/Qt.w,-1.5,1.5),V[Qt.k].y=_(Qt.p.y+(f.clientY-Qt.y)/Qt.w,-1.5,1.5),_n(Qt.k))});for(let f of["pointerup","pointercancel"])n("pn").addEventListener(f,()=>{Qt&&(Qt=null,nn())});n("fFoto").onchange=async f=>{let l=f.target.files[0],p=Dn;if(f.target.value="",!!l)try{let g=URL.createObjectURL(l),T=await Mn(g),L=document.createElement("canvas"),$=Math.min(1,720/Math.max(T.naturalWidth,T.naturalHeight));L.width=Math.round(T.naturalWidth*$),L.height=Math.round(T.naturalHeight*$),L.getContext("2d").drawImage(T,0,0,L.width,L.height),URL.revokeObjectURL(g),V[p]={q:V[p]?.q||"",im:L,u:L.toDataURL("image/jpeg",.82),x:0,y:0,z:1,r:0},_n(p),p!="foto"&&Se(M).n!==0&&!M.chars.slice(0,Se(M).n??1).some(j=>j.m==p)&&(M.chars[p=="f2"&&Se(M).n==2?1:0].m=p,ce()),A="tokoh",Ie(),wt(),n("pn").scrollTop=0,nn(),ve(p=="foto"?"Foto terpasang":"Wajah terpasang, tinggal dipaskan")}catch(g){console.error(g),ve("Foto ini tidak bisa dibuka. Coba JPG atau PNG.")}},n("pf").onclick=()=>{Dn=n("pf").dataset.k,n("fFoto").click()};let G=()=>{let f=Se(M),l=M.chars.slice(0,f.n??1).map(g=>g.m),p=f.foto&&!V.foto?"foto":l.includes("f1")&&!V.f1?"f1":l.includes("f2")&&!V.f2?"f2":"";n("pf").hidden=!p,n("pf").dataset.k=p,n("pf").textContent=p=="foto"?"Pasang fotomu":p=="f1"?"Pasang wajahmu":"Pasang wajah ke-2"};n("fMed").onchange=async f=>{let l=f.target.files[0];if(f.target.value="",!l)return;let p=URL.createObjectURL(l);try{if(l.type.startsWith("video")){let g=document.createElement("video");g.muted=!0,g.playsInline=!0,g.preload="auto",g.src=p,await new Promise((T,L)=>{g.onloadeddata=T,g.onerror=L,setTimeout(L,15e3)}),vt.setMedia(g),M.dur=Math.round(_(g.duration||5,1,S?Ge:10)*10)/10,S&&g.duration>Ge+.3&&setTimeout(()=>ve("Diambil 5 detik pertama, sesuai batas WhatsApp"),2700),M.caps.forEach(T=>T.b=Math.min(T.b,M.dur)),M.mus="",B();try{let T=await c.decodeAudioData(await l.arrayBuffer());z.asli=T,M.clips=M.clips.filter(L=>L.id!="asli"),M.clips.push({id:"asli",n:"Suara asli",t:0,v:1,p:1})}catch{ve("Video terpasang, tapi suaranya tidak terbaca")}}else vt.setMedia(await Mn(p));Te=l.name,I=0,ce(),jt()}catch{ve("File ini tidak bisa dibuka. Coba MP4, JPG, atau PNG.")}};async function ie(f,l){let p=await B().decodeAudioData(f),g="k"+Date.now();z[g]=p,M.clips.push({id:g,n:l,t:0,v:1,p:1,o:0}),F={k:"clips",i:M.clips.length-1},C||(C=!0,rt()),ce(),jt()}n("fAud").onchange=async f=>{let l=f.target.files[0];if(f.target.value="",!!l)try{await ie(await l.arrayBuffer(),l.name.replace(/\.\w+$/,"").slice(0,18)),ve("Audio terpasang")}catch{ve("Audio ini tidak terbaca. Coba MP3, M4A, atau WAV.")}};async function oe(){if(ye){ye.stop();return}try{let f=await navigator.mediaDevices.getUserMedia({audio:!0}),l=new MediaRecorder(f),p=[];U(),l.ondataavailable=g=>p.push(g.data),l.onstop=async()=>{f.getTracks().forEach(g=>g.stop()),ye=null,clearTimeout(l.tm);try{await ie(await new Blob(p,{type:l.mimeType}).arrayBuffer(),"Rekaman")}catch{ve("Rekaman kosong, coba lagi")}jt()},l.start(),ye=l,l.tm=setTimeout(()=>ye&&ye.stop(),1e4),jt(),ve("Merekam, maksimal 10 detik")}catch{se=!0,jt(),ve("Mikrofon tidak tersedia di sini. Rekam di perekam HP, lalu unggah audionya.")}}let ae=n("dlg"),re={},Ae=null,Je=null,st=self.claude;st?.use&&st.use("downloads").then(f=>Je=f).catch(()=>{}),n("save").onclick=()=>{Q||(ae.innerHTML=`<h2>Simpan stiker</h2><p class="n" style="margin:0 0 6px">Kualitas gambar</p><div class="row" style="margin-bottom:14px">${Object.entries(o).map(([f,l])=>`<button class="c" style="${f==M.mutu?"":"background:var(--pink2)"}" data-q="${f}" aria-pressed="${f==M.mutu}">${l.n}</button>`).join("")}</div><p class="n" style="margin:0 0 6px">Durasi</p><div class="row" style="margin-bottom:14px">${[[1,"5 detik"],[0,Se(M).media?"Sampai 10 detik":"Asli, "+Se(M).dur+" detik"]].map(([f,l])=>`<button class="c" style="${S==!!f?"":"background:var(--pink2)"}" data-d="${f}" aria-pressed="${S==!!f}">${l}</button>`).join("")}</div><p class="n" style="margin:-6px 0 14px">${M.dur>5?"WhatsApp bawaan akan memotongnya jadi 5 detik. Pakai aplikasi paket stiker bersuara supaya utuh.":"Muat penuh di pembuat stiker bawaan WhatsApp."}</p><div class="op"><button class="b h" data-s="mp4">MP4 bersuara<small>untuk stiker WhatsApp</small></button><button class="b" data-s="webp">WebP bergerak<small>tanpa suara, di bawah 500 KB</small></button><button class="b" data-s="png">PNG diam<small>gambar pada posisi sekarang</small></button><button class="b" data-s="x" style="justify-content:center;background:none">Tutup</button></div>`,ae.open||ae.showModal())},ae.addEventListener("cancel",()=>{re.stop=!0}),ae.onclick=async f=>{let l=f.target.closest("[data-d]")?.dataset.d;if(l)return S=l=="1",S?Y(M):Se(M).media||tt(M,Se(M).dur),I=0,U(),N=null,ce(),A=="latar"&&wt(),n("save").onclick();let p=f.target.closest("[data-q]")?.dataset.q;if(p){J=M.mutu=p,ce(),A=="latar"&&wt(),ae.querySelectorAll("[data-q]").forEach(T=>{T.setAttribute("aria-pressed",T.dataset.q==p),T.style.cssText=T.dataset.q==p?"":"background:var(--pink2)"});return}let g=f.target.closest("[data-s]")?.dataset.s;if(g){if(g=="x"){re.stop=!0,ae.close();return}if(g=="get")return Lt();if(g=="kirim")return ht();if(g=="back")return n("save").onclick();ot(g)}};async function ot(f){let l=at(),p=Se(M),g=b(M);Q=!0,U(),re={};let T=re;ae.innerHTML='<h2>Merender stiker</h2><div class="pg"><div id="pg"></div></div><p class="n" id="pt">Biarkan halaman ini tetap terbuka.</p><button class="b" data-s="x">Batal</button>';let L=$=>{let j=n("pg");j&&(j.style.width=$*100+"%")};try{if(await zn(),await document.fonts?.ready,f=="mp4"){let he=await Tn.mix(g,z);Ae=await io.mp4(g,p,he,L,T)}else f=="webp"?Ae=await io.webp(g,p,L,T):Ae=await io.png(g,p,l);if(T.stop)throw Error("batal");Ae.name="stiker-"+(f=="mp4","")+p.nm.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+"."+Ae.ext,Ae.url&&URL.revokeObjectURL(Ae.url),Ae.url=URL.createObjectURL(Ae.blob);let $=f=="mp4",j=Ae.blob.size/1024;ae.innerHTML=`<h2>Stiker siap</h2>${$?`<video src="${Ae.url}" controls playsinline loop></video>`:`<img src="${Ae.url}" alt="Hasil stiker">`}<button class="b h" style="width:100%" data-s="get">Simpan (${j>1024?(j/1024).toFixed(1)+" MB":Math.round(j)+" KB"})</button>${ft()?'<button class="b k" style="width:100%;margin-top:8px" data-s="kirim">Bagikan ke WhatsApp atau aplikasi lain</button>':""}<p class="n" id="gm">${Ae.ext=="webm"?"Browser ini hanya bisa membuat WebM. Buka studio di Chrome atau Safari terbaru untuk MP4.":Ae.kind=="opus"?"Suara di file ini memakai format Opus. Kalau di WhatsApp tidak berbunyi, buka studio lewat Chrome di Android atau Safari di iPhone.":""}</p>${$&&g.dur>5?`<p class="n">Stiker ini ${g.dur} detik. Di pembuat stiker bawaan WhatsApp hanya 5 detik pertama yang terpakai. Supaya utuh, buka videonya di aplikasi paket stiker bersuara, lalu tambahkan paketnya ke WhatsApp.</p>`:$?"<ol><li>Pastikan videonya ada di galeri. Di iPhone, pilih Simpan Video.</li><li>Di WhatsApp, buka chat, buka panel stiker, lalu pilih Buat stiker.</li><li>Pilih video ini, ketuk ikon audio, lalu pakai suara asli video.</li><li>Kirim. Penerima mengetuk ikon speaker untuk mendengarnya.</li></ol>":f=="webp"?'<p class="n">WebP dipasang lewat aplikasi pembuat paket stiker. Untuk stiker bersuara, pakai MP4.</p>':""}<button class="b" data-s="back">Format lain</button>`}catch($){$.message=="batal"||T.stop||(console.error($),ae.innerHTML=`<h2>Belum berhasil</h2><p class="n">${E($.message||$)}</p><button class="b k" data-s="back">Coba format lain</button>`)}Q=!1,de=0,I=l,ne()}let pt=()=>new File([Ae.blob],Ae.name,{type:Ae.blob.type}),ft=()=>{try{return!self.claude&&!!navigator.canShare?.({files:[pt()]})}catch{return!1}};async function ht(){try{await navigator.share({files:[pt()]})}catch(f){f.name!="AbortError"&&(n("gm").textContent="Belum bisa dibagikan dari browser ini. Simpan dulu, lalu kirim dari galeri.")}}async function Lt(){let f=n("gm");if(!Je){let l=document.createElement("a");l.href=Ae.url,l.download=Ae.name,l.click(),f.textContent="Tersimpan di folder unduhan. Di iPhone, tekan Bagikan lalu Simpan Video supaya masuk galeri.";return}try{await Je.save({filename:Ae.name,data:Ae.blob}),f.textContent="Tersimpan sebagai "+Ae.name}catch(l){f.textContent=l?.code=="declined"?"Penyimpanan dibatalkan. Ketuk lagi kalau mau menyimpan.":l?.code=="rate_limited"?"Tunggu sebentar, lalu ketuk lagi.":l?.code=="host_unavailable"?"Aplikasi ini belum bisa menyimpan file. Buka studio ini lewat browser di HP, lalu simpan dari sana.":"Belum bisa menyimpan di sini. Coba buka studio ini lewat browser."}}let Ht=[],Nt=!1,At=new Image;At.src="t.webp";let mt=(f,l)=>f.foto&&V.foto||l.chars.slice(0,f.n??1).some(p=>a[p.m].u&&V[p.m])||O&&V.f1&&(f.n??1);async function Qn(){Nt=!0,await At.decode?.().catch(()=>{});let f=document.createElement("canvas");f.width=f.height=240;let l=At.naturalWidth>100;for(let p of Ht){let g=dn(He(p.id));if(p.q=!l||mt(p,g),!p.q){let T=si.indexOf(p),L=document.createElement("canvas");L.width=L.height=200,L.getContext("2d").drawImage(At,T%8*200,Math.floor(T/8)*200,200,200,0,0,200,200),It(p,L)}}for(Ht=Ht.filter(p=>p.q);Ht.length;){if(Q||Fe){await new Promise(L=>setTimeout(L,12));continue}let p=Ht.shift(),g=document.createElement("canvas");g.width=g.height=200;let T=g.getContext("2d");Fe=!0;try{await vt.shot({...dn(He(p.id)),mutu:"sedang"},p,p.th,f),T.drawImage(f,0,0,200,200)}catch(L){console.error(L)}Fe=!1,De="",It(p,g),await new Promise(L=>setTimeout(L,20))}Nt=!1}let It=(f,l)=>{Et[f.id]=l;let p=document.querySelector(`[data-th="${f.id}"]`);p&&(p.done=0,dt())},ei=0;async function zn(f){let l=new Set(M.caps.map(T=>T.f)),p={meme:"Anton",komik:"Luckiest+Guy",tangan:"Gaegu:wght@700",gelembung:"Rubik+Bubbles",ketik:"Courier+Prime:wght@700"},g=Object.keys(p).filter(T=>(f||l.has(T))&&!zn[T]);if(g.length)for(let T of g){zn[T]=1;let L=document.createElement("link");L.rel="stylesheet",L.href="https://fonts.googleapis.com/css2?family="+p[T]+"&display=swap",document.head.append(L),await new Promise(j=>{L.onload=L.onerror=j,setTimeout(j,4e3)});let $=r[T];await document.fonts?.load(`${$[1]} 40px ${$[2]}`).catch(()=>{}),Ve++}}async function m(f){let l=f?.st,p={};try{p=JSON.parse(localStorage.getItem(R))||{}}catch{}q=!!p.lock,J=o[p.mutu]?p.mutu:"sedang",O=!!p.utama,S=p.pas5!==!1,l=l||p.st,M=l&&si.some(g=>g.id==l.tpl)?{...He(l.tpl),...l}:He("jepret"),Y(M),M.clips=(M.clips||[]).filter(g=>z[g.id]),M.sfx=M.sfx.filter(g=>Tn.S[g.s]),M.chars.forEach(g=>{t[g.sp]||(g.sp="polos"),y(g)}),s[M.bg]||(M.bg="putih"),o[M.mutu]||(M.mutu=J),W=Tn.MU[M.mus]?.[1]||W,Ie(),wt(),rt(),ce();try{vt.init(),await vt.load(M)}catch(g){throw n("wr").innerHTML='<p style="padding:20px;background:#fff;border-radius:12px">Gambar belum bisa dimuat. Muat ulang halaman, atau buka lewat Chrome atau Safari terbaru.</p>',g}for(let g of["foto","f1","f2"]){let T=p.ph?.[g];if(T?.u)try{let L=await Mn(T.u);V[g]={...T,im:L}}catch{}}for(let g in V)_n(g);wt(),zn(),me=!0,requestAnimationFrame(Ye),nn()}self.claude?.hot?.snapshot?.(()=>({st:{...M,clips:[]}})),self.claude?.hot?.ready?self.claude.hot.ready(m):m(self.claude?.hot?.data),addEventListener("keydown",f=>{f.target.matches("input,textarea")||ae.open||(f.code=="Space"&&f.target==document.body&&(f.preventDefault(),n("pl").click()),(f.ctrlKey||f.metaKey)&&f.key=="z"&&(f.preventDefault(),n(f.shiftKey?"redo":"undo").click()))}),self.__st={get st(){return M},clips:z,ph:V}}

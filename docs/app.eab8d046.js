var Cu=0,cc=1,Ru=2;var Bh=0,zh=1,Pu=2,vi=3,Vi=0,Cn=1,bi=2;var Fi=0,Us=1,ca=2,hc=3,uc=4,ku=5,Zi=100,Lu=101,Iu=102,fc=103,dc=104,Uu=200,Du=201,Nu=202,Ou=203,Ho=204,Wo=205,Fu=206,Bu=207,zu=208,Vu=209,Gu=210,Hu=211,Wu=212,Xu=213,qu=214,$u=0,Yu=1,ju=2,ha=3,Zu=4,Ju=5,Ku=6,Qu=7,Ll=0,ef=1,tf=2,Bi=0,nf=1,sf=2,rf=3,af=4,of=5,lf=6;var Vh=300,Os=301,Fs=302,Xo=303,qo=304,Ha=306,Zn=1e3,Yn=1001,$o=1002,dn=1003,pc=1004;var oo=1005;var On=1006,cf=1007;var fr=1008;var zi=1009,hf=1010,uf=1011,Il=1012,Gh=1013,Ni=1014,Oi=1015,dr=1016,Hh=1017,Wh=1018,Ki=1020,ff=1021,jn=1023,df=1024,pf=1025,Qi=1026,Bs=1027,mf=1028,Xh=1029,gf=1030,qh=1031,$h=1033,lo=33776,co=33777,ho=33778,uo=33779,mc=35840,gc=35841,yc=35842,_c=35843,Yh=36196,xc=37492,vc=37496,bc=37808,Mc=37809,Sc=37810,wc=37811,Tc=37812,Ec=37813,Ac=37814,Cc=37815,Rc=37816,Pc=37817,kc=37818,Lc=37819,Ic=37820,Uc=37821,fo=36492,Dc=36494,Nc=36495,yf=36283,Oc=36284,Fc=36285,Bc=36286;var ua=2300,fa=2301,po=2302,zc=2400,Vc=2401,Gc=2402;var jh=3e3,es=3001,_f=3200,xf=3201,Ul=0,vf=1,Fn="",Wt="srgb",Si="srgb-linear",Dl="display-p3",Wa="display-p3-linear",da="linear",Ot="srgb",pa="rec709",ma="p3";var ds=7680;var Hc=519,bf=512,Mf=513,Sf=514,Zh=515,wf=516,Tf=517,Ef=518,Af=519,Wc=35044;var Xc="300 es",Yo=1035,Mi=2e3,ga=2001,Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mo=Math.PI/180,jo=180/Math.PI;function qs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function ln(n,e,t){return Math.max(e,Math.min(t,n))}function Cf(n,e){return(n%e+e)%e}function go(n,e,t){return(1-t)*n+t*e}function qc(n){return(n&n-1)===0&&n!==0}function Zo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function er(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function An(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class n{constructor(e,t,i,s,r,a,o,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,h)}set(e,t,i,s,r,a,o,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],u=i[4],m=i[7],g=i[2],y=i[5],T=i[8],P=s[0],b=s[3],x=s[6],E=s[1],R=s[4],G=s[7],I=s[2],z=s[5],V=s[8];return r[0]=a*P+o*E+c*I,r[3]=a*b+o*R+c*z,r[6]=a*x+o*G+c*V,r[1]=h*P+u*E+m*I,r[4]=h*b+u*R+m*z,r[7]=h*x+u*G+m*V,r[2]=g*P+y*E+T*I,r[5]=g*b+y*R+T*z,r[8]=g*x+y*G+T*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-i*r*u+i*o*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],m=u*a-o*h,g=o*c-u*r,y=h*r-a*c,T=t*m+i*g+s*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=m*P,e[1]=(s*h-u*i)*P,e[2]=(o*i-s*a)*P,e[3]=g*P,e[4]=(u*t-s*c)*P,e[5]=(s*r-o*t)*P,e[6]=y*P,e[7]=(i*c-h*t)*P,e[8]=(a*t-i*r)*P,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(yo.makeScale(e,t)),this}rotate(e){return this.premultiply(yo.makeRotation(-e)),this}translate(e,t){return this.premultiply(yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yo=new bt;function Jh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rf(){let n=pr("canvas");return n.style.display="block",n}var $c={};function or(n){n in $c||($c[n]=!0,console.warn(n))}var Yc=new bt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jc=new bt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Nr={[Si]:{transfer:da,primaries:pa,toReference:n=>n,fromReference:n=>n},[Wt]:{transfer:Ot,primaries:pa,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Wa]:{transfer:da,primaries:ma,toReference:n=>n.applyMatrix3(jc),fromReference:n=>n.applyMatrix3(Yc)},[Dl]:{transfer:Ot,primaries:ma,toReference:n=>n.convertSRGBToLinear().applyMatrix3(jc),fromReference:n=>n.applyMatrix3(Yc).convertLinearToSRGB()}},Pf=new Set([Si,Wa]),Rt={enabled:!0,_workingColorSpace:Si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Pf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Nr[e].toReference,s=Nr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Nr[n].primaries},getTransfer:function(n){return n===Fn?da:Nr[n].transfer}};function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _o(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ps,ya=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=pr("canvas")),ps.width=e.width,ps.height=e.height;let i=ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ds(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ds(t[i]/255)*255):t[i]=Ds(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kf=0,_a=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=qs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xo(s[a].image)):r.push(xo(s[a]))}else r=xo(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lf=0,Ln=class n extends Gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yn,s=Yn,r=On,a=fr,o=jn,c=zi,h=n.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=qs(),this.name="",this.source=new _a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===es?Wt:Fn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Wt?es:jh}set encoding(e){or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===es?Wt:Fn}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Vh;Ln.DEFAULT_ANISOTROPY=1;var Xt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],u=c[4],m=c[8],g=c[1],y=c[5],T=c[9],P=c[2],b=c[6],x=c[10];if(Math.abs(u-g)<.01&&Math.abs(m-P)<.01&&Math.abs(T-b)<.01){if(Math.abs(u+g)<.1&&Math.abs(m+P)<.1&&Math.abs(T+b)<.1&&Math.abs(h+y+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(h+1)/2,G=(y+1)/2,I=(x+1)/2,z=(u+g)/4,V=(m+P)/4,J=(T+b)/4;return R>G&&R>I?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=z/i,r=V/i):G>I?G<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(G),i=z/s,r=J/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=V/r,s=J/r),this.set(i,s,r,t),this}let E=Math.sqrt((b-T)*(b-T)+(m-P)*(m-P)+(g-u)*(g-u));return Math.abs(E)<.001&&(E=1),this.x=(b-T)/E,this.y=(m-P)/E,this.z=(g-u)/E,this.w=Math.acos((h+y+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends Gi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(or("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===es?Wt:Fn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _a(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Jo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xa=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ko=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],h=i[s+1],u=i[s+2],m=i[s+3],g=r[a+0],y=r[a+1],T=r[a+2],P=r[a+3];if(o===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=m;return}if(o===1){e[t+0]=g,e[t+1]=y,e[t+2]=T,e[t+3]=P;return}if(m!==P||c!==g||h!==y||u!==T){let b=1-o,x=c*g+h*y+u*T+m*P,E=x>=0?1:-1,R=1-x*x;if(R>Number.EPSILON){let I=Math.sqrt(R),z=Math.atan2(I,x*E);b=Math.sin(b*z)/I,o=Math.sin(o*z)/I}let G=o*E;if(c=c*b+g*G,h=h*b+y*G,u=u*b+T*G,m=m*b+P*G,b===1-o){let I=1/Math.sqrt(c*c+h*h+u*u+m*m);c*=I,h*=I,u*=I,m*=I}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],h=i[s+2],u=i[s+3],m=r[a],g=r[a+1],y=r[a+2],T=r[a+3];return e[t]=o*T+u*m+c*y-h*g,e[t+1]=c*T+u*g+h*m-o*y,e[t+2]=h*T+u*y+o*g-c*m,e[t+3]=u*T-o*m-c*g-h*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(i/2),u=o(s/2),m=o(r/2),g=c(i/2),y=c(s/2),T=c(r/2);switch(a){case"XYZ":this._x=g*u*m+h*y*T,this._y=h*y*m-g*u*T,this._z=h*u*T+g*y*m,this._w=h*u*m-g*y*T;break;case"YXZ":this._x=g*u*m+h*y*T,this._y=h*y*m-g*u*T,this._z=h*u*T-g*y*m,this._w=h*u*m+g*y*T;break;case"ZXY":this._x=g*u*m-h*y*T,this._y=h*y*m+g*u*T,this._z=h*u*T+g*y*m,this._w=h*u*m-g*y*T;break;case"ZYX":this._x=g*u*m-h*y*T,this._y=h*y*m+g*u*T,this._z=h*u*T-g*y*m,this._w=h*u*m+g*y*T;break;case"YZX":this._x=g*u*m+h*y*T,this._y=h*y*m+g*u*T,this._z=h*u*T-g*y*m,this._w=h*u*m-g*y*T;break;case"XZY":this._x=g*u*m-h*y*T,this._y=h*y*m-g*u*T,this._z=h*u*T+g*y*m,this._w=h*u*m+g*y*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],u=t[6],m=t[10],g=i+o+m;if(g>0){let y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(u-c)*y,this._y=(r-h)*y,this._z=(a-s)*y}else if(i>o&&i>m){let y=2*Math.sqrt(1+i-o-m);this._w=(u-c)/y,this._x=.25*y,this._y=(s+a)/y,this._z=(r+h)/y}else if(o>m){let y=2*Math.sqrt(1+o-i-m);this._w=(r-h)/y,this._x=(s+a)/y,this._y=.25*y,this._z=(c+u)/y}else{let y=2*Math.sqrt(1+m-i-o);this._w=(a-s)/y,this._x=(r+h)/y,this._y=(c+u)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-i*h,this._z=r*u+a*h+i*c-s*o,this._w=a*u-i*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let y=1-t;return this._w=y*a+t*this._w,this._x=y*i+t*this._x,this._y=y*s+t*this._y,this._z=y*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,o),m=Math.sin((1-t)*u)/h,g=Math.sin(t*u)/h;return this._w=a*m+this._w*g,this._x=i*m+this._x*g,this._y=s*m+this._y*g,this._z=r*m+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ie=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*i),u=2*(o*t-r*s),m=2*(r*i-a*t);return this.x=t+c*h+a*m-o*u,this.y=i+c*u+o*h-r*m,this.z=s+c*m+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vo.copy(this).projectOnVector(e),this.sub(vo)}reflect(e){return this.sub(vo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vo=new ie,Zc=new Hi,Ti=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),Fr.subVectors(this.max,tr),ms.subVectors(e.a,tr),gs.subVectors(e.b,tr),ys.subVectors(e.c,tr),ki.subVectors(gs,ms),Li.subVectors(ys,gs),Xi.subVectors(ms,ys);let t=[0,-ki.z,ki.y,0,-Li.z,Li.y,0,-Xi.z,Xi.y,ki.z,0,-ki.x,Li.z,0,-Li.x,Xi.z,0,-Xi.x,-ki.y,ki.x,0,-Li.y,Li.x,0,-Xi.y,Xi.x,0];return!bo(t,ms,gs,ys,Fr)||(t=[1,0,0,0,1,0,0,0,1],!bo(t,ms,gs,ys,Fr))?!1:(Br.crossVectors(ki,Li),t=[Br.x,Br.y,Br.z],bo(t,ms,gs,ys,Fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mi=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],Wn=new ie,Or=new Ti,ms=new ie,gs=new ie,ys=new ie,ki=new ie,Li=new ie,Xi=new ie,tr=new ie,Fr=new ie,Br=new ie,qi=new ie;function bo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qi.fromArray(n,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=e.dot(qi),h=t.dot(qi),u=i.dot(qi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var If=new Ti,nr=new ie,Mo=new ie,ts=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):If.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(nr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(Mo)),this.expandByPoint(nr.copy(e.center).sub(Mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new ie,So=new ie,zr=new ie,Ii=new ie,wo=new ie,Vr=new ie,To=new ie,Qo=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){So.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(So);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zr),o=Ii.dot(this.direction),c=-Ii.dot(zr),h=Ii.lengthSq(),u=Math.abs(1-a*a),m,g,y,T;if(u>0)if(m=a*c-o,g=a*o-c,T=r*u,m>=0)if(g>=-T)if(g<=T){let P=1/u;m*=P,g*=P,y=m*(m+a*g+2*o)+g*(a*m+g+2*c)+h}else g=r,m=Math.max(0,-(a*g+o)),y=-m*m+g*(g+2*c)+h;else g=-r,m=Math.max(0,-(a*g+o)),y=-m*m+g*(g+2*c)+h;else g<=-T?(m=Math.max(0,-(-a*r+o)),g=m>0?-r:Math.min(Math.max(-r,-c),r),y=-m*m+g*(g+2*c)+h):g<=T?(m=0,g=Math.min(Math.max(-r,-c),r),y=g*(g+2*c)+h):(m=Math.max(0,-(a*r+o)),g=m>0?r:Math.min(Math.max(-r,-c),r),y=-m*m+g*(g+2*c)+h);else g=a>0?-r:r,m=Math.max(0,-(a*g+o)),y=-m*m+g*(g+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(So).addScaledVector(zr,g),y}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let i=gi.dot(this.direction),s=gi.dot(gi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,g=this.origin;return h>=0?(i=(e.min.x-g.x)*h,s=(e.max.x-g.x)*h):(i=(e.max.x-g.x)*h,s=(e.min.x-g.x)*h),u>=0?(r=(e.min.y-g.y)*u,a=(e.max.y-g.y)*u):(r=(e.max.y-g.y)*u,a=(e.min.y-g.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-g.z)*m,c=(e.max.z-g.z)*m):(o=(e.max.z-g.z)*m,c=(e.min.z-g.z)*m),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,i,s,r){wo.subVectors(t,e),Vr.subVectors(i,e),To.crossVectors(wo,Vr);let a=this.direction.dot(To),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ii.subVectors(this.origin,e);let c=o*this.direction.dot(Vr.crossVectors(Ii,Vr));if(c<0)return null;let h=o*this.direction.dot(wo.cross(Ii));if(h<0||c+h>a)return null;let u=-o*Ii.dot(To);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class n{constructor(e,t,i,s,r,a,o,c,h,u,m,g,y,T,P,b){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,h,u,m,g,y,T,P,b)}set(e,t,i,s,r,a,o,c,h,u,m,g,y,T,P,b){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=h,x[6]=u,x[10]=m,x[14]=g,x[3]=y,x[7]=T,x[11]=P,x[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let g=a*u,y=a*m,T=o*u,P=o*m;t[0]=c*u,t[4]=-c*m,t[8]=h,t[1]=y+T*h,t[5]=g-P*h,t[9]=-o*c,t[2]=P-g*h,t[6]=T+y*h,t[10]=a*c}else if(e.order==="YXZ"){let g=c*u,y=c*m,T=h*u,P=h*m;t[0]=g+P*o,t[4]=T*o-y,t[8]=a*h,t[1]=a*m,t[5]=a*u,t[9]=-o,t[2]=y*o-T,t[6]=P+g*o,t[10]=a*c}else if(e.order==="ZXY"){let g=c*u,y=c*m,T=h*u,P=h*m;t[0]=g-P*o,t[4]=-a*m,t[8]=T+y*o,t[1]=y+T*o,t[5]=a*u,t[9]=P-g*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let g=a*u,y=a*m,T=o*u,P=o*m;t[0]=c*u,t[4]=T*h-y,t[8]=g*h+P,t[1]=c*m,t[5]=P*h+g,t[9]=y*h-T,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let g=a*c,y=a*h,T=o*c,P=o*h;t[0]=c*u,t[4]=P-g*m,t[8]=T*m+y,t[1]=m,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=y*m+T,t[10]=g-P*m}else if(e.order==="XZY"){let g=a*c,y=a*h,T=o*c,P=o*h;t[0]=c*u,t[4]=-m,t[8]=h*u,t[1]=g*m+P,t[5]=a*u,t[9]=y*m-T,t[2]=T*m-y,t[6]=o*u,t[10]=P*m+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uf,e,Df)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ui.crossVectors(i,Pn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ui.crossVectors(i,Pn)),Ui.normalize(),Gr.crossVectors(Pn,Ui),s[0]=Ui.x,s[4]=Gr.x,s[8]=Pn.x,s[1]=Ui.y,s[5]=Gr.y,s[9]=Pn.y,s[2]=Ui.z,s[6]=Gr.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],u=i[1],m=i[5],g=i[9],y=i[13],T=i[2],P=i[6],b=i[10],x=i[14],E=i[3],R=i[7],G=i[11],I=i[15],z=s[0],V=s[4],J=s[8],U=s[12],v=s[1],q=s[5],Y=s[9],de=s[13],l=s[2],L=s[6],F=s[10],$=s[14],k=s[3],M=s[7],A=s[11],D=s[15];return r[0]=a*z+o*v+c*l+h*k,r[4]=a*V+o*q+c*L+h*M,r[8]=a*J+o*Y+c*F+h*A,r[12]=a*U+o*de+c*$+h*D,r[1]=u*z+m*v+g*l+y*k,r[5]=u*V+m*q+g*L+y*M,r[9]=u*J+m*Y+g*F+y*A,r[13]=u*U+m*de+g*$+y*D,r[2]=T*z+P*v+b*l+x*k,r[6]=T*V+P*q+b*L+x*M,r[10]=T*J+P*Y+b*F+x*A,r[14]=T*U+P*de+b*$+x*D,r[3]=E*z+R*v+G*l+I*k,r[7]=E*V+R*q+G*L+I*M,r[11]=E*J+R*Y+G*F+I*A,r[15]=E*U+R*de+G*$+I*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],u=e[2],m=e[6],g=e[10],y=e[14],T=e[3],P=e[7],b=e[11],x=e[15];return T*(+r*c*m-s*h*m-r*o*g+i*h*g+s*o*y-i*c*y)+P*(+t*c*y-t*h*g+r*a*g-s*a*y+s*h*u-r*c*u)+b*(+t*h*m-t*o*y-r*a*m+i*a*y+r*o*u-i*h*u)+x*(-s*o*u-t*c*m+t*o*g+s*a*m-i*a*g+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],m=e[9],g=e[10],y=e[11],T=e[12],P=e[13],b=e[14],x=e[15],E=m*b*h-P*g*h+P*c*y-o*b*y-m*c*x+o*g*x,R=T*g*h-u*b*h-T*c*y+a*b*y+u*c*x-a*g*x,G=u*P*h-T*m*h+T*o*y-a*P*y-u*o*x+a*m*x,I=T*m*c-u*P*c-T*o*g+a*P*g+u*o*b-a*m*b,z=t*E+i*R+s*G+r*I;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return e[0]=E*V,e[1]=(P*g*r-m*b*r-P*s*y+i*b*y+m*s*x-i*g*x)*V,e[2]=(o*b*r-P*c*r+P*s*h-i*b*h-o*s*x+i*c*x)*V,e[3]=(m*c*r-o*g*r-m*s*h+i*g*h+o*s*y-i*c*y)*V,e[4]=R*V,e[5]=(u*b*r-T*g*r+T*s*y-t*b*y-u*s*x+t*g*x)*V,e[6]=(T*c*r-a*b*r-T*s*h+t*b*h+a*s*x-t*c*x)*V,e[7]=(a*g*r-u*c*r+u*s*h-t*g*h-a*s*y+t*c*y)*V,e[8]=G*V,e[9]=(T*m*r-u*P*r-T*i*y+t*P*y+u*i*x-t*m*x)*V,e[10]=(a*P*r-T*o*r+T*i*h-t*P*h-a*i*x+t*o*x)*V,e[11]=(u*o*r-a*m*r-u*i*h+t*m*h+a*i*y-t*o*y)*V,e[12]=I*V,e[13]=(u*P*s-T*m*s+T*i*g-t*P*g-u*i*b+t*m*b)*V,e[14]=(T*o*s-a*P*s-T*i*c+t*P*c+a*i*b-t*o*b)*V,e[15]=(a*m*s-u*o*s+u*i*c-t*m*c-a*i*g+t*o*g)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+i,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,u=a+a,m=o+o,g=r*h,y=r*u,T=r*m,P=a*u,b=a*m,x=o*m,E=c*h,R=c*u,G=c*m,I=i.x,z=i.y,V=i.z;return s[0]=(1-(P+x))*I,s[1]=(y+G)*I,s[2]=(T-R)*I,s[3]=0,s[4]=(y-G)*z,s[5]=(1-(g+x))*z,s[6]=(b+E)*z,s[7]=0,s[8]=(T+R)*V,s[9]=(b-E)*V,s[10]=(1-(g+P))*V,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);let h=1/r,u=1/a,m=1/o;return Xn.elements[0]*=h,Xn.elements[1]*=h,Xn.elements[2]*=h,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=m,Xn.elements[9]*=m,Xn.elements[10]*=m,t.setFromRotationMatrix(Xn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Mi){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),m=(t+e)/(t-e),g=(i+s)/(i-s),y,T;if(o===Mi)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===ga)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Mi){let c=this.elements,h=1/(t-e),u=1/(i-s),m=1/(a-r),g=(t+e)*h,y=(i+s)*u,T,P;if(o===Mi)T=(a+r)*m,P=-2*m;else if(o===ga)T=r*m,P=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-g,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-y,c[2]=0,c[6]=0,c[10]=P,c[14]=-T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_s=new ie,Xn=new $t,Uf=new ie(0,0,0),Df=new ie(1,1,1),Ui=new ie,Gr=new ie,Pn=new ie,Jc=new $t,Kc=new Hi,va=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],m=s[2],g=s[6],y=s[10];switch(t){case"XYZ":this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,y),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,y),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,y),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ln(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,y));break;case"XZY":this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};va.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nf=0,Qc=new ie,xs=new Hi,yi=new $t,Hr=new ie,ir=new ie,Of=new ie,Ff=new Hi,eh=new ie(1,0,0),th=new ie(0,1,0),nh=new ie(0,0,1),Bf={type:"added"},zf={type:"removed"},pn=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ie,t=new va,i=new Hi,s=new ie(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new bt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(eh,e)}rotateY(e){return this.rotateOnAxis(th,e)}rotateZ(e){return this.rotateOnAxis(nh,e)}translateOnAxis(e,t){return Qc.copy(e).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eh,e)}translateY(e){return this.translateOnAxis(th,e)}translateZ(e){return this.translateOnAxis(nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hr.copy(e):Hr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(ir,Hr,this.up):yi.lookAt(Hr,ir,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(yi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Bf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,Of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Ff,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let m=c[h];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),u=a(e.images),m=a(e.shapes),g=a(e.skeletons),y=a(e.animations),T=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),m.length>0&&(i.shapes=m),g.length>0&&(i.skeletons=g),y.length>0&&(i.animations=y),T.length>0&&(i.nodes=T)}return i.object=s,i;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new ie(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new ie,_i=new ie,Eo=new ie,xi=new ie,vs=new ie,bs=new ie,ih=new ie,Ao=new ie,Co=new ie,Ro=new ie,Wr=!1,Ps=class n{constructor(e=new ie,t=new ie,i=new ie){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qn.subVectors(s,t),_i.subVectors(i,t),Eo.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(_i),c=qn.dot(Eo),h=_i.dot(_i),u=_i.dot(Eo),m=a*h-o*o;if(m===0)return r.set(0,0,0),null;let g=1/m,y=(h*c-o*u)*g,T=(a*u-o*c)*g;return r.set(1-y-T,T,y)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getUV(e,t,i,s,r,a,o,c){return Wr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Wr=!0),this.getInterpolation(e,t,i,s,r,a,o,c)}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(o,xi.z),c)}static isFrontFacing(e,t,i,s){return qn.subVectors(i,t),_i.subVectors(e,t),qn.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),qn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Wr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Wr=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;vs.subVectors(s,i),bs.subVectors(r,i),Ao.subVectors(e,i);let c=vs.dot(Ao),h=bs.dot(Ao);if(c<=0&&h<=0)return t.copy(i);Co.subVectors(e,s);let u=vs.dot(Co),m=bs.dot(Co);if(u>=0&&m<=u)return t.copy(s);let g=c*m-u*h;if(g<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(vs,a);Ro.subVectors(e,r);let y=vs.dot(Ro),T=bs.dot(Ro);if(T>=0&&y<=T)return t.copy(r);let P=y*h-c*T;if(P<=0&&h>=0&&T<=0)return o=h/(h-T),t.copy(i).addScaledVector(bs,o);let b=u*T-y*m;if(b<=0&&m-u>=0&&y-T>=0)return ih.subVectors(r,s),o=(m-u)/(m-u+(y-T)),t.copy(s).addScaledVector(ih,o);let x=1/(b+P+g);return a=P*x,o=g*x,t.copy(i).addScaledVector(vs,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function Po(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Rt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Rt.workingColorSpace){if(e=Cf(e,1),t=ln(t,0,1),i=ln(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Po(a,r,e+1/3),this.g=Po(a,r,e),this.b=Po(a,r,e-1/3)}return Rt.toWorkingColorSpace(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=Kh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}copyLinearToSRGB(e){return this.r=_o(e.r),this.g=_o(e.g),this.b=_o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Rt.fromWorkingColorSpace(vn.copy(this),e),Math.round(ln(vn.r*255,0,255))*65536+Math.round(ln(vn.g*255,0,255))*256+Math.round(ln(vn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(vn.copy(this),t);let i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let m=a-o;switch(h=u<=.5?m/(a+o):m/(2-a-o),a){case i:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-i)/m+2;break;case r:c=(i-s)/m+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Wt){Rt.fromWorkingColorSpace(vn.copy(this),e);let t=vn.r,i=vn.g,s=vn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Xr);let i=go(Di.h,Xr.h,t),s=go(Di.s,Xr.s,t),r=go(Di.l,Xr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Qe;Qe.NAMES=Kh;var Vf=0,Ei=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Us,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Wo,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ho&&(i.blendSrc=this.blendSrc),this.blendDst!==Wo&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ha&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zt=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new ie,qr=new Ue,bn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=er(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=An(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=er(t,this.array)),t}setX(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=er(t,this.array)),t}setY(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=er(t,this.array)),t}setW(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),i=An(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),i=An(i,this.array),s=An(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),i=An(i,this.array),s=An(s,this.array),r=An(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wc&&(e.usage=this.usage),e}};var Ma=class extends bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Sa=class extends bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends bn{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Gf=0,Nn=new $t,ko=new pn,Ms=new ie,kn=new Ti,sr=new Ti,on=new ie,mn=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jh(e)?Sa:Ma)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new bt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,i){return Nn.makeTranslation(e,t,i),this.applyMatrix4(Nn),this}scale(e,t,i){return Nn.makeScale(e,t,i),this.applyMatrix4(Nn),this}lookAt(e){return ko.lookAt(e),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Et(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new ie,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(kn.min,sr.min),kn.expandByPoint(on),on.addVectors(kn.max,sr.max),kn.expandByPoint(on)):(kn.expandByPoint(sr.min),kn.expandByPoint(sr.max))}kn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)on.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(on));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)on.fromBufferAttribute(o,h),c&&(Ms.fromBufferAttribute(e,h),on.add(Ms)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,h=[],u=[];for(let v=0;v<o;v++)h[v]=new ie,u[v]=new ie;let m=new ie,g=new ie,y=new ie,T=new Ue,P=new Ue,b=new Ue,x=new ie,E=new ie;function R(v,q,Y){m.fromArray(s,v*3),g.fromArray(s,q*3),y.fromArray(s,Y*3),T.fromArray(a,v*2),P.fromArray(a,q*2),b.fromArray(a,Y*2),g.sub(m),y.sub(m),P.sub(T),b.sub(T);let de=1/(P.x*b.y-b.x*P.y);isFinite(de)&&(x.copy(g).multiplyScalar(b.y).addScaledVector(y,-P.y).multiplyScalar(de),E.copy(y).multiplyScalar(P.x).addScaledVector(g,-b.x).multiplyScalar(de),h[v].add(x),h[q].add(x),h[Y].add(x),u[v].add(E),u[q].add(E),u[Y].add(E))}let G=this.groups;G.length===0&&(G=[{start:0,count:i.length}]);for(let v=0,q=G.length;v<q;++v){let Y=G[v],de=Y.start,l=Y.count;for(let L=de,F=de+l;L<F;L+=3)R(i[L+0],i[L+1],i[L+2])}let I=new ie,z=new ie,V=new ie,J=new ie;function U(v){V.fromArray(r,v*3),J.copy(V);let q=h[v];I.copy(q),I.sub(V.multiplyScalar(V.dot(q))).normalize(),z.crossVectors(J,q);let de=z.dot(u[v])<0?-1:1;c[v*4]=I.x,c[v*4+1]=I.y,c[v*4+2]=I.z,c[v*4+3]=de}for(let v=0,q=G.length;v<q;++v){let Y=G[v],de=Y.start,l=Y.count;for(let L=de,F=de+l;L<F;L+=3)U(i[L+0]),U(i[L+1]),U(i[L+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,y=i.count;g<y;g++)i.setXYZ(g,0,0,0);let s=new ie,r=new ie,a=new ie,o=new ie,c=new ie,h=new ie,u=new ie,m=new ie;if(e)for(let g=0,y=e.count;g<y;g+=3){let T=e.getX(g+0),P=e.getX(g+1),b=e.getX(g+2);s.fromBufferAttribute(t,T),r.fromBufferAttribute(t,P),a.fromBufferAttribute(t,b),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(i,T),c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),o.add(u),c.add(u),h.add(u),i.setXYZ(T,o.x,o.y,o.z),i.setXYZ(P,c.x,c.y,c.z),i.setXYZ(b,h.x,h.y,h.z)}else for(let g=0,y=t.count;g<y;g+=3)s.fromBufferAttribute(t,g+0),r.fromBufferAttribute(t,g+1),a.fromBufferAttribute(t,g+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),i.setXYZ(g+0,u.x,u.y,u.z),i.setXYZ(g+1,u.x,u.y,u.z),i.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,c){let h=o.array,u=o.itemSize,m=o.normalized,g=new h.constructor(c.length*u),y=0,T=0;for(let P=0,b=c.length;P<b;P++){o.isInterleavedBufferAttribute?y=c[P]*o.data.stride+o.offset:y=c[P]*u;for(let x=0;x<u;x++)g[T++]=h[y++]}return new bn(g,u,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=e(c,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,m=h.length;u<m;u++){let g=h[u],y=e(g,i);c.push(y)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let m=0,g=h.length;m<g;m++){let y=h[m];u.push(y.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],m=r[h];for(let g=0,y=m.length;g<y;g++)u.push(m[g].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sh=new $t,$i=new Qo,$r=new ts,rh=new ie,Ss=new ie,ws=new ie,Ts=new ie,Lo=new ie,Yr=new ie,jr=new Ue,Zr=new Ue,Jr=new Ue,ah=new ie,oh=new ie,lh=new ie,Kr=new ie,Qr=new ie,Gt=class extends pn{constructor(e=new mn,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Yr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=o[c],m=r[c];u!==0&&(Lo.fromBufferAttribute(m,e),a?Yr.addScaledVector(Lo,u):Yr.addScaledVector(Lo.sub(t),u))}t.add(Yr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!($r.containsPoint($i.origin)===!1&&($i.intersectSphere($r,rh)===null||$i.origin.distanceToSquared(rh)>(e.far-e.near)**2))&&(sh.copy(r).invert(),$i.copy(e.ray).applyMatrix4(sh),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,g=r.groups,y=r.drawRange;if(o!==null)if(Array.isArray(a))for(let T=0,P=g.length;T<P;T++){let b=g[T],x=a[b.materialIndex],E=Math.max(b.start,y.start),R=Math.min(o.count,Math.min(b.start+b.count,y.start+y.count));for(let G=E,I=R;G<I;G+=3){let z=o.getX(G),V=o.getX(G+1),J=o.getX(G+2);s=ea(this,x,e,i,h,u,m,z,V,J),s&&(s.faceIndex=Math.floor(G/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let T=Math.max(0,y.start),P=Math.min(o.count,y.start+y.count);for(let b=T,x=P;b<x;b+=3){let E=o.getX(b),R=o.getX(b+1),G=o.getX(b+2);s=ea(this,a,e,i,h,u,m,E,R,G),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let T=0,P=g.length;T<P;T++){let b=g[T],x=a[b.materialIndex],E=Math.max(b.start,y.start),R=Math.min(c.count,Math.min(b.start+b.count,y.start+y.count));for(let G=E,I=R;G<I;G+=3){let z=G,V=G+1,J=G+2;s=ea(this,x,e,i,h,u,m,z,V,J),s&&(s.faceIndex=Math.floor(G/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let T=Math.max(0,y.start),P=Math.min(c.count,y.start+y.count);for(let b=T,x=P;b<x;b+=3){let E=b,R=b+1,G=b+2;s=ea(this,a,e,i,h,u,m,E,R,G),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}}};function Hf(n,e,t,i,s,r,a,o){let c;if(e.side===Cn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Vi,o),c===null)return null;Qr.copy(o),Qr.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Qr);return h<t.near||h>t.far?null:{distance:h,point:Qr.clone(),object:n}}function ea(n,e,t,i,s,r,a,o,c,h){n.getVertexPosition(o,Ss),n.getVertexPosition(c,ws),n.getVertexPosition(h,Ts);let u=Hf(n,e,t,i,Ss,ws,Ts,Kr);if(u){s&&(jr.fromBufferAttribute(s,o),Zr.fromBufferAttribute(s,c),Jr.fromBufferAttribute(s,h),u.uv=Ps.getInterpolation(Kr,Ss,ws,Ts,jr,Zr,Jr,new Ue)),r&&(jr.fromBufferAttribute(r,o),Zr.fromBufferAttribute(r,c),Jr.fromBufferAttribute(r,h),u.uv1=Ps.getInterpolation(Kr,Ss,ws,Ts,jr,Zr,Jr,new Ue),u.uv2=u.uv1),a&&(ah.fromBufferAttribute(a,o),oh.fromBufferAttribute(a,c),lh.fromBufferAttribute(a,h),u.normal=Ps.getInterpolation(Kr,Ss,ws,Ts,ah,oh,lh,new ie),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a:o,b:c,c:h,normal:new ie,materialIndex:0};Ps.getNormal(Ss,ws,Ts,m.normal),u.face=m}return u}var ri=class n extends mn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],m=[],g=0,y=0;T("z","y","x",-1,-1,i,t,e,a,r,0),T("z","y","x",1,-1,i,t,-e,a,r,1),T("x","z","y",1,1,e,i,t,s,a,2),T("x","z","y",1,-1,e,i,-t,s,a,3),T("x","y","z",1,-1,e,t,i,s,r,4),T("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(m,2));function T(P,b,x,E,R,G,I,z,V,J,U){let v=G/V,q=I/J,Y=G/2,de=I/2,l=z/2,L=V+1,F=J+1,$=0,k=0,M=new ie;for(let A=0;A<F;A++){let D=A*q-de;for(let ee=0;ee<L;ee++){let j=ee*v-Y;M[P]=j*E,M[b]=D*R,M[x]=l,h.push(M.x,M.y,M.z),M[P]=0,M[b]=0,M[x]=z>0?1:-1,u.push(M.x,M.y,M.z),m.push(ee/V),m.push(1-A/J),$+=1}}for(let A=0;A<J;A++)for(let D=0;D<V;D++){let ee=g+D+L*A,j=g+D+L*(A+1),ne=g+(D+1)+L*(A+1),le=g+(D+1)+L*A;c.push(ee,j,le),c.push(j,ne,le),k+=6}o.addGroup(y,k,U),y+=k,g+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=zs(n[t]);for(let s in i)e[s]=i[s]}return e}function Wf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qh(n){return n.getRenderTarget()===null?n.outputColorSpace:Rt.workingColorSpace}var Xf={clone:zs,merge:wn},qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Wf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},wa=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tn=class extends wa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/h,s*=a.width/c,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Es=-90,As=1,el=class extends pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Es,As,e,t);s.layers=this.layers,this.add(s);let r=new Tn(Es,As,e,t);r.layers=this.layers,this.add(r);let a=new Tn(Es,As,e,t);a.layers=this.layers,this.add(a);let o=new Tn(Es,As,e,t);o.layers=this.layers,this.add(o);let c=new Tn(Es,As,e,t);c.layers=this.layers,this.add(c);let h=new Tn(Es,As,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let h of t)this.remove(h);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,m=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;let P=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=P,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(m,g,y),e.xr.enabled=T,i.texture.needsPMREMUpdate=!0}},Ta=class extends Ln{constructor(e,t,i,s,r,a,o,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:Os,super(e,t,i,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(or("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===es?Wt:Fn),this.texture=new Ta(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:On}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Fi});r.uniforms.tEquirect.value=t;let a=new Gt(s,r),o=t.minFilter;return t.minFilter===fr&&(t.minFilter=On),new el(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Io=new ie,Yf=new ie,jf=new bt,$n=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Io.subVectors(i,t).cross(Yf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Io),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jf.getNormalMatrix(e),s=this.coplanarPoint(Io).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new ts,ta=new ie,mr=class{constructor(e=new $n,t=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],u=s[5],m=s[6],g=s[7],y=s[8],T=s[9],P=s[10],b=s[11],x=s[12],E=s[13],R=s[14],G=s[15];if(i[0].setComponents(c-r,g-h,b-y,G-x).normalize(),i[1].setComponents(c+r,g+h,b+y,G+x).normalize(),i[2].setComponents(c+a,g+u,b+T,G+E).normalize(),i[3].setComponents(c-a,g-u,b-T,G-E).normalize(),i[4].setComponents(c-o,g-m,b-P,G-R).normalize(),t===Mi)i[5].setComponents(c+o,g+m,b+P,G+R).normalize();else if(t===ga)i[5].setComponents(o,m,P,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ta.x=s.normal.x>0?e.max.x:e.min.x,ta.y=s.normal.y>0?e.max.y:e.min.y,ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function eu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zf(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,u){let m=h.array,g=h.usage,y=m.byteLength,T=n.createBuffer();n.bindBuffer(u,T),n.bufferData(u,m,g),h.onUploadCallback();let P;if(m instanceof Float32Array)P=n.FLOAT;else if(m instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)P=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else P=n.UNSIGNED_SHORT;else if(m instanceof Int16Array)P=n.SHORT;else if(m instanceof Uint32Array)P=n.UNSIGNED_INT;else if(m instanceof Int32Array)P=n.INT;else if(m instanceof Int8Array)P=n.BYTE;else if(m instanceof Uint8Array)P=n.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)P=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:T,type:P,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:y}}function r(h,u,m){let g=u.array,y=u._updateRange,T=u.updateRanges;if(n.bindBuffer(m,h),y.count===-1&&T.length===0&&n.bufferSubData(m,0,g),T.length!==0){for(let P=0,b=T.length;P<b;P++){let x=T[P];t?n.bufferSubData(m,x.start*g.BYTES_PER_ELEMENT,g,x.start,x.count):n.bufferSubData(m,x.start*g.BYTES_PER_ELEMENT,g.subarray(x.start,x.start+x.count))}u.clearUpdateRanges()}y.count!==-1&&(t?n.bufferSubData(m,y.offset*g.BYTES_PER_ELEMENT,g,y.offset,y.count):n.bufferSubData(m,y.offset*g.BYTES_PER_ELEMENT,g.subarray(y.offset,y.offset+y.count)),y.count=-1),u.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);u&&(n.deleteBuffer(u.buffer),i.delete(h))}function c(h,u){if(h.isGLBufferAttribute){let g=i.get(h);(!g||g.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let m=i.get(h);if(m===void 0)i.set(h,s(h,u));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,h,u),m.version=h.version}}return{get:a,remove:o,update:c}}var Ai=class n extends mn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),h=o+1,u=c+1,m=e/o,g=t/c,y=[],T=[],P=[],b=[];for(let x=0;x<u;x++){let E=x*g-a;for(let R=0;R<h;R++){let G=R*m-r;T.push(G,-E,0),P.push(0,0,1),b.push(R/o),b.push(1-x/c)}}for(let x=0;x<c;x++)for(let E=0;E<o;E++){let R=E+h*x,G=E+h*(x+1),I=E+1+h*(x+1),z=E+1+h*x;y.push(R,G,z),y.push(G,I,z)}this.setIndex(y),this.setAttribute("position",new Et(T,3)),this.setAttribute("normal",new Et(P,3)),this.setAttribute("uv",new Et(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kf=`#ifdef USE_ALPHAHASH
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
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,id=`#ifdef USE_AOMAP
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
#endif`,sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rd=`#ifdef USE_BATCHING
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
#endif`,ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hd=`#ifdef USE_IRIDESCENCE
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
#endif`,ud=`#ifdef USE_BUMPMAP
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
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,vd=`#define PI 3.141592653589793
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
} // validated`,bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Md=`vec3 transformedNormal = objectNormal;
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
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cd=`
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
}`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fd=`#ifdef USE_GRADIENTMAP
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
}`,Bd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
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
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jd=`PhysicalMaterial material;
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
#endif`,Zd=`struct PhysicalMaterial {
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
}`,Jd=`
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
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ip=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,up=`#ifdef USE_MORPHNORMALS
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
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,dp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xp=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jp=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`#include <common>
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
}`,im=`#if DEPTH_PACKING == 3200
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
}`,sm=`#define DISTANCE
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
}`,rm=`#define DISTANCE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`uniform float scale;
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#define LAMBERT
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
}`,dm=`#define LAMBERT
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
}`,pm=`#define MATCAP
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
}`,mm=`#define MATCAP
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
}`,gm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,_m=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,Sm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Am=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Jf,alphahash_pars_fragment:Kf,alphamap_fragment:Qf,alphamap_pars_fragment:ed,alphatest_fragment:td,alphatest_pars_fragment:nd,aomap_fragment:id,aomap_pars_fragment:sd,batching_pars_vertex:rd,batching_vertex:ad,begin_vertex:od,beginnormal_vertex:ld,bsdfs:cd,iridescence_fragment:hd,bumpmap_pars_fragment:ud,clipping_planes_fragment:fd,clipping_planes_pars_fragment:dd,clipping_planes_pars_vertex:pd,clipping_planes_vertex:md,color_fragment:gd,color_pars_fragment:yd,color_pars_vertex:_d,color_vertex:xd,common:vd,cube_uv_reflection_fragment:bd,defaultnormal_vertex:Md,displacementmap_pars_vertex:Sd,displacementmap_vertex:wd,emissivemap_fragment:Td,emissivemap_pars_fragment:Ed,colorspace_fragment:Ad,colorspace_pars_fragment:Cd,envmap_fragment:Rd,envmap_common_pars_fragment:Pd,envmap_pars_fragment:kd,envmap_pars_vertex:Ld,envmap_physical_pars_fragment:Wd,envmap_vertex:Id,fog_vertex:Ud,fog_pars_vertex:Dd,fog_fragment:Nd,fog_pars_fragment:Od,gradientmap_pars_fragment:Fd,lightmap_fragment:Bd,lightmap_pars_fragment:zd,lights_lambert_fragment:Vd,lights_lambert_pars_fragment:Gd,lights_pars_begin:Hd,lights_toon_fragment:Xd,lights_toon_pars_fragment:qd,lights_phong_fragment:$d,lights_phong_pars_fragment:Yd,lights_physical_fragment:jd,lights_physical_pars_fragment:Zd,lights_fragment_begin:Jd,lights_fragment_maps:Kd,lights_fragment_end:Qd,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:tp,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:op,metalnessmap_fragment:lp,metalnessmap_pars_fragment:cp,morphcolor_vertex:hp,morphnormal_vertex:up,morphtarget_pars_vertex:fp,morphtarget_vertex:dp,normal_fragment_begin:pp,normal_fragment_maps:mp,normal_pars_fragment:gp,normal_pars_vertex:yp,normal_vertex:_p,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:Mp,iridescence_pars_fragment:Sp,opaque_fragment:wp,packing:Tp,premultiplied_alpha_fragment:Ep,project_vertex:Ap,dithering_fragment:Cp,dithering_pars_fragment:Rp,roughnessmap_fragment:Pp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Lp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Up,shadowmask_pars_fragment:Dp,skinbase_vertex:Np,skinning_pars_vertex:Op,skinning_vertex:Fp,skinnormal_vertex:Bp,specularmap_fragment:zp,specularmap_pars_fragment:Vp,tonemapping_fragment:Gp,tonemapping_pars_fragment:Hp,transmission_fragment:Wp,transmission_pars_fragment:Xp,uv_pars_fragment:qp,uv_pars_vertex:$p,uv_vertex:Yp,worldpos_vertex:jp,background_vert:Zp,background_frag:Jp,backgroundCube_vert:Kp,backgroundCube_frag:Qp,cube_vert:em,cube_frag:tm,depth_vert:nm,depth_frag:im,distanceRGBA_vert:sm,distanceRGBA_frag:rm,equirect_vert:am,equirect_frag:om,linedashed_vert:lm,linedashed_frag:cm,meshbasic_vert:hm,meshbasic_frag:um,meshlambert_vert:fm,meshlambert_frag:dm,meshmatcap_vert:pm,meshmatcap_frag:mm,meshnormal_vert:gm,meshnormal_frag:ym,meshphong_vert:_m,meshphong_frag:xm,meshphysical_vert:vm,meshphysical_frag:bm,meshtoon_vert:Mm,meshtoon_frag:Sm,points_vert:wm,points_frag:Tm,shadow_vert:Em,shadow_frag:Am,sprite_vert:Cm,sprite_frag:Rm},Ve={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},si={basic:{uniforms:wn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:wn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:wn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:wn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:wn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Qe(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:wn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:wn([Ve.points,Ve.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:wn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:wn([Ve.common,Ve.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:wn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:wn([Ve.sprite,Ve.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:wn([Ve.common,Ve.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:wn([Ve.lights,Ve.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};si.physical={uniforms:wn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var na={r:0,b:0,g:0};function Pm(n,e,t,i,s,r,a){let o=new Qe(0),c=r===!0?0:1,h,u,m=null,g=0,y=null;function T(b,x){let E=!1,R=x.isScene===!0?x.background:null;R&&R.isTexture&&(R=(x.backgroundBlurriness>0?t:e).get(R)),R===null?P(o,c):R&&R.isColor&&(P(R,1),E=!0);let G=n.xr.getEnvironmentBlendMode();G==="additive"?i.buffers.color.setClear(0,0,0,1,a):G==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),R&&(R.isCubeTexture||R.mapping===Ha)?(u===void 0&&(u=new Gt(new ri(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:zs(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,z,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=Rt.getTransfer(R.colorSpace)!==Ot,(m!==R||g!==R.version||y!==n.toneMapping)&&(u.material.needsUpdate=!0,m=R,g=R.version,y=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(h===void 0&&(h=new Gt(new Ai(2,2),new Jn({name:"BackgroundMaterial",uniforms:zs(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=R,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=Rt.getTransfer(R.colorSpace)!==Ot,R.matrixAutoUpdate===!0&&R.updateMatrix(),h.material.uniforms.uvTransform.value.copy(R.matrix),(m!==R||g!==R.version||y!==n.toneMapping)&&(h.material.needsUpdate=!0,m=R,g=R.version,y=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function P(b,x){b.getRGB(na,Qh(n)),i.buffers.color.setClear(na.r,na.g,na.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),c=x,P(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,P(o,c)},render:T}}function km(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=b(null),h=c,u=!1;function m(l,L,F,$,k){let M=!1;if(a){let A=P($,F,L);h!==A&&(h=A,y(h.object)),M=x(l,$,F,k),M&&E(l,$,F,k)}else{let A=L.wireframe===!0;(h.geometry!==$.id||h.program!==F.id||h.wireframe!==A)&&(h.geometry=$.id,h.program=F.id,h.wireframe=A,M=!0)}k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(M||u)&&(u=!1,J(l,L,F,$),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function g(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function y(l){return i.isWebGL2?n.bindVertexArray(l):r.bindVertexArrayOES(l)}function T(l){return i.isWebGL2?n.deleteVertexArray(l):r.deleteVertexArrayOES(l)}function P(l,L,F){let $=F.wireframe===!0,k=o[l.id];k===void 0&&(k={},o[l.id]=k);let M=k[L.id];M===void 0&&(M={},k[L.id]=M);let A=M[$];return A===void 0&&(A=b(g()),M[$]=A),A}function b(l){let L=[],F=[],$=[];for(let k=0;k<s;k++)L[k]=0,F[k]=0,$[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:$,object:l,attributes:{},index:null}}function x(l,L,F,$){let k=h.attributes,M=L.attributes,A=0,D=F.getAttributes();for(let ee in D)if(D[ee].location>=0){let ne=k[ee],le=M[ee];if(le===void 0&&(ee==="instanceMatrix"&&l.instanceMatrix&&(le=l.instanceMatrix),ee==="instanceColor"&&l.instanceColor&&(le=l.instanceColor)),ne===void 0||ne.attribute!==le||le&&ne.data!==le.data)return!0;A++}return h.attributesNum!==A||h.index!==$}function E(l,L,F,$){let k={},M=L.attributes,A=0,D=F.getAttributes();for(let ee in D)if(D[ee].location>=0){let ne=M[ee];ne===void 0&&(ee==="instanceMatrix"&&l.instanceMatrix&&(ne=l.instanceMatrix),ee==="instanceColor"&&l.instanceColor&&(ne=l.instanceColor));let le={};le.attribute=ne,ne&&ne.data&&(le.data=ne.data),k[ee]=le,A++}h.attributes=k,h.attributesNum=A,h.index=$}function R(){let l=h.newAttributes;for(let L=0,F=l.length;L<F;L++)l[L]=0}function G(l){I(l,0)}function I(l,L){let F=h.newAttributes,$=h.enabledAttributes,k=h.attributeDivisors;F[l]=1,$[l]===0&&(n.enableVertexAttribArray(l),$[l]=1),k[l]!==L&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](l,L),k[l]=L)}function z(){let l=h.newAttributes,L=h.enabledAttributes;for(let F=0,$=L.length;F<$;F++)L[F]!==l[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function V(l,L,F,$,k,M,A){A===!0?n.vertexAttribIPointer(l,L,F,k,M):n.vertexAttribPointer(l,L,F,$,k,M)}function J(l,L,F,$){if(i.isWebGL2===!1&&(l.isInstancedMesh||$.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;R();let k=$.attributes,M=F.getAttributes(),A=L.defaultAttributeValues;for(let D in M){let ee=M[D];if(ee.location>=0){let j=k[D];if(j===void 0&&(D==="instanceMatrix"&&l.instanceMatrix&&(j=l.instanceMatrix),D==="instanceColor"&&l.instanceColor&&(j=l.instanceColor)),j!==void 0){let ne=j.normalized,le=j.itemSize,_e=t.get(j);if(_e===void 0)continue;let Me=_e.buffer,Ee=_e.type,qe=_e.bytesPerElement,we=i.isWebGL2===!0&&(Ee===n.INT||Ee===n.UNSIGNED_INT||j.gpuType===Gh);if(j.isInterleavedBufferAttribute){let $e=j.data,Z=$e.stride,Te=j.offset;if($e.isInstancedInterleavedBuffer){for(let ue=0;ue<ee.locationSize;ue++)I(ee.location+ue,$e.meshPerAttribute);l.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=$e.meshPerAttribute*$e.count)}else for(let ue=0;ue<ee.locationSize;ue++)G(ee.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let ue=0;ue<ee.locationSize;ue++)V(ee.location+ue,le/ee.locationSize,Ee,ne,Z*qe,(Te+le/ee.locationSize*ue)*qe,we)}else{if(j.isInstancedBufferAttribute){for(let $e=0;$e<ee.locationSize;$e++)I(ee.location+$e,j.meshPerAttribute);l.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let $e=0;$e<ee.locationSize;$e++)G(ee.location+$e);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let $e=0;$e<ee.locationSize;$e++)V(ee.location+$e,le/ee.locationSize,Ee,ne,le*qe,le/ee.locationSize*$e*qe,we)}}else if(A!==void 0){let ne=A[D];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(ee.location,ne);break;case 3:n.vertexAttrib3fv(ee.location,ne);break;case 4:n.vertexAttrib4fv(ee.location,ne);break;default:n.vertexAttrib1fv(ee.location,ne)}}}}z()}function U(){Y();for(let l in o){let L=o[l];for(let F in L){let $=L[F];for(let k in $)T($[k].object),delete $[k];delete L[F]}delete o[l]}}function v(l){if(o[l.id]===void 0)return;let L=o[l.id];for(let F in L){let $=L[F];for(let k in $)T($[k].object),delete $[k];delete L[F]}delete o[l.id]}function q(l){for(let L in o){let F=o[L];if(F[l.id]===void 0)continue;let $=F[l.id];for(let k in $)T($[k].object),delete $[k];delete F[l.id]}}function Y(){de(),u=!0,h!==c&&(h=c,y(h.object))}function de(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:m,reset:Y,resetDefaultState:de,dispose:U,releaseStatesOfGeometry:v,releaseStatesOfProgram:q,initAttributes:R,enableAttribute:G,disableUnusedAttributes:z}}function Lm(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,m){n.drawArrays(r,u,m),t.update(m,r,1)}function c(u,m,g){if(g===0)return;let y,T;if(s)y=n,T="drawArraysInstanced";else if(y=e.get("ANGLE_instanced_arrays"),T="drawArraysInstancedANGLE",y===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[T](r,u,m,g),t.update(m,r,g)}function h(u,m,g){if(g===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let T=0;T<g;T++)this.render(u[T],m[T]);else{y.multiDrawArraysWEBGL(r,u,0,m,0,g);let T=0;for(let P=0;P<g;P++)T+=m[P];t.update(T,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Im(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let V=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(V){if(V==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),T=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),P=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,G=a||e.has("OES_texture_float"),I=R&&G,z=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:T,maxAttributes:P,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:E,vertexTextures:R,floatFragmentTextures:G,floatVertexTextures:I,maxSamples:z}}function Um(n){let e=this,t=null,i=0,s=!1,r=!1,a=new $n,o=new bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let y=m.length!==0||g||i!==0||s;return s=g,i=m.length,y},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,g){t=u(m,g,0)},this.setState=function(m,g,y){let T=m.clippingPlanes,P=m.clipIntersection,b=m.clipShadows,x=n.get(m);if(!s||T===null||T.length===0||r&&!b)r?u(null):h();else{let E=r?0:i,R=E*4,G=x.clippingState||null;c.value=G,G=u(T,g,R,y);for(let I=0;I!==R;++I)G[I]=t[I];x.clippingState=G,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=E}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(m,g,y,T){let P=m!==null?m.length:0,b=null;if(P!==0){if(b=c.value,T!==!0||b===null){let x=y+P*4,E=g.matrixWorldInverse;o.getNormalMatrix(E),(b===null||b.length<x)&&(b=new Float32Array(x));for(let R=0,G=y;R!==P;++R,G+=4)a.copy(m[R]).applyMatrix4(E,o),a.normal.toArray(b,G),b[G+3]=a.constant}c.value=b,c.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,b}}function Dm(n){let e=new WeakMap;function t(a,o){return o===Xo?a.mapping=Os:o===qo&&(a.mapping=Fs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Xo||o===qo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new tl(c.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ea=class extends wa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ks=4,ch=[.125,.215,.35,.446,.526,.582],Ji=20,Uo=new Ea,hh=new Qe,Do=null,No=0,Oo=0,ji=(1+Math.sqrt(5))/2,Cs=1/ji,uh=[new ie(1,1,1),new ie(-1,1,1),new ie(1,1,-1),new ie(-1,1,-1),new ie(0,ji,Cs),new ie(0,ji,-Cs),new ie(Cs,0,ji),new ie(-Cs,0,ji),new ie(ji,Cs,0),new ie(-ji,Cs,0)],Vs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Do=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Do,No,Oo),e.scissorTest=!1,ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Do=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:On,minFilter:On,generateMipmaps:!1,type:dr,format:jn,colorSpace:Si,depthBuffer:!1},s=fh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nm(r)),this._blurMaterial=Om(r,e,t)}return s}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,Uo)}_sceneToCubeUV(e,t,i,s){let o=new Tn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,g=u.toneMapping;u.getClearColor(hh),u.toneMapping=Bi,u.autoClear=!1;let y=new Zt({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),T=new Gt(new ri,y),P=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,P=!0):(y.color.copy(hh),P=!0);for(let x=0;x<6;x++){let E=x%3;E===0?(o.up.set(0,c[x],0),o.lookAt(h[x],0,0)):E===1?(o.up.set(0,0,c[x]),o.lookAt(0,h[x],0)):(o.up.set(0,c[x],0),o.lookAt(0,0,h[x]));let R=this._cubeSize;ia(s,E*R,x>2?R:0,R,R),u.setRenderTarget(s),P&&u.render(T,o),u.render(e,o)}T.geometry.dispose(),T.material.dispose(),u.toneMapping=g,u.autoClear=m,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Os||e.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ia(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Uo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=uh[(s-1)%uh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,m=new Gt(this._lodPlanes[s],h),g=h.uniforms,y=this._sizeLods[i]-1,T=isFinite(r)?Math.PI/(2*y):2*Math.PI/(2*Ji-1),P=r/T,b=isFinite(r)?1+Math.floor(u*P):Ji;b>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${Ji}`);let x=[],E=0;for(let V=0;V<Ji;++V){let J=V/P,U=Math.exp(-J*J/2);x.push(U),V===0?E+=U:V<b&&(E+=2*U)}for(let V=0;V<x.length;V++)x[V]=x[V]/E;g.envMap.value=e.texture,g.samples.value=b,g.weights.value=x,g.latitudinal.value=a==="latitudinal",o&&(g.poleAxis.value=o);let{_lodMax:R}=this;g.dTheta.value=T,g.mipInt.value=R-i;let G=this._sizeLods[s],I=3*G*(s>R-ks?s-R+ks:0),z=4*(this._cubeSize-G);ia(t,I,z,3*G,2*G),c.setRenderTarget(t),c.render(m,Uo)}};function Nm(n){let e=[],t=[],i=[],s=n,r=n-ks+1+ch.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-ks?c=ch[a-n+ks-1]:a===0&&(c=0),i.push(c);let h=1/(o-2),u=-h,m=1+h,g=[u,u,m,u,m,m,u,u,m,m,u,m],y=6,T=6,P=3,b=2,x=1,E=new Float32Array(P*T*y),R=new Float32Array(b*T*y),G=new Float32Array(x*T*y);for(let z=0;z<y;z++){let V=z%3*2/3-1,J=z>2?0:-1,U=[V,J,0,V+2/3,J,0,V+2/3,J+1,0,V,J,0,V+2/3,J+1,0,V,J+1,0];E.set(U,P*T*z),R.set(g,b*T*z);let v=[z,z,z,z,z,z];G.set(v,x*T*z)}let I=new mn;I.setAttribute("position",new bn(E,P)),I.setAttribute("uv",new bn(R,b)),I.setAttribute("faceIndex",new bn(G,x)),e.push(I),s>ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function fh(n,e,t){let i=new wi(n,e,t);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Om(n,e,t){let i=new Float32Array(Ji),s=new ie(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function dh(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function ph(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Nl(){return`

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
	`}function Fm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,h=c===Xo||c===qo,u=c===Os||c===Fs;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let m=e.get(o);return t===null&&(t=new Vs(n)),m=h?t.fromEquirectangular(o,m):t.fromCubemap(o,m),e.set(o,m),m.texture}else{if(e.has(o))return e.get(o).texture;{let m=o.image;if(h&&m&&m.height>0||u&&m&&s(m)){t===null&&(t=new Vs(n));let g=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,g),o.addEventListener("dispose",r),g.texture}else return null}}}return o}function s(o){let c=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Bm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function zm(n,e,t,i){let s={},r=new WeakMap;function a(m){let g=m.target;g.index!==null&&e.remove(g.index);for(let T in g.attributes)e.remove(g.attributes[T]);for(let T in g.morphAttributes){let P=g.morphAttributes[T];for(let b=0,x=P.length;b<x;b++)e.remove(P[b])}g.removeEventListener("dispose",a),delete s[g.id];let y=r.get(g);y&&(e.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(m,g){return s[g.id]===!0||(g.addEventListener("dispose",a),s[g.id]=!0,t.memory.geometries++),g}function c(m){let g=m.attributes;for(let T in g)e.update(g[T],n.ARRAY_BUFFER);let y=m.morphAttributes;for(let T in y){let P=y[T];for(let b=0,x=P.length;b<x;b++)e.update(P[b],n.ARRAY_BUFFER)}}function h(m){let g=[],y=m.index,T=m.attributes.position,P=0;if(y!==null){let E=y.array;P=y.version;for(let R=0,G=E.length;R<G;R+=3){let I=E[R+0],z=E[R+1],V=E[R+2];g.push(I,z,z,V,V,I)}}else if(T!==void 0){let E=T.array;P=T.version;for(let R=0,G=E.length/3-1;R<G;R+=3){let I=R+0,z=R+1,V=R+2;g.push(I,z,z,V,V,I)}}else return;let b=new(Jh(g)?Sa:Ma)(g,1);b.version=P;let x=r.get(m);x&&e.remove(x),r.set(m,b)}function u(m){let g=r.get(m);if(g){let y=m.index;y!==null&&g.version<y.version&&h(m)}else h(m);return r.get(m)}return{get:o,update:c,getWireframeAttribute:u}}function Vm(n,e,t,i){let s=i.isWebGL2,r;function a(y){r=y}let o,c;function h(y){o=y.type,c=y.bytesPerElement}function u(y,T){n.drawElements(r,T,o,y*c),t.update(T,r,1)}function m(y,T,P){if(P===0)return;let b,x;if(s)b=n,x="drawElementsInstanced";else if(b=e.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",b===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}b[x](r,T,o,y*c,P),t.update(T,r,P)}function g(y,T,P){if(P===0)return;let b=e.get("WEBGL_multi_draw");if(b===null)for(let x=0;x<P;x++)this.render(y[x]/c,T[x]);else{b.multiDrawElementsWEBGL(r,T,0,o,y,0,P);let x=0;for(let E=0;E<P;E++)x+=T[E];t.update(x,r,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=m,this.renderMultiDraw=g}function Gm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Hm(n,e){return n[0]-e[0]}function Wm(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Xm(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Xt,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function c(h,u,m){let g=h.morphTargetInfluences;if(e.isWebGL2===!0){let y=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,T=y!==void 0?y.length:0,P=r.get(u);if(P===void 0||P.count!==T){let l=function(){Y.dispose(),r.delete(u),u.removeEventListener("dispose",l)};P!==void 0&&P.texture.dispose();let E=u.morphAttributes.position!==void 0,R=u.morphAttributes.normal!==void 0,G=u.morphAttributes.color!==void 0,I=u.morphAttributes.position||[],z=u.morphAttributes.normal||[],V=u.morphAttributes.color||[],J=0;E===!0&&(J=1),R===!0&&(J=2),G===!0&&(J=3);let U=u.attributes.position.count*J,v=1;U>e.maxTextureSize&&(v=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);let q=new Float32Array(U*v*4*T),Y=new xa(q,U,v,T);Y.type=Oi,Y.needsUpdate=!0;let de=J*4;for(let L=0;L<T;L++){let F=I[L],$=z[L],k=V[L],M=U*v*4*L;for(let A=0;A<F.count;A++){let D=A*de;E===!0&&(a.fromBufferAttribute(F,A),q[M+D+0]=a.x,q[M+D+1]=a.y,q[M+D+2]=a.z,q[M+D+3]=0),R===!0&&(a.fromBufferAttribute($,A),q[M+D+4]=a.x,q[M+D+5]=a.y,q[M+D+6]=a.z,q[M+D+7]=0),G===!0&&(a.fromBufferAttribute(k,A),q[M+D+8]=a.x,q[M+D+9]=a.y,q[M+D+10]=a.z,q[M+D+11]=k.itemSize===4?a.w:1)}}P={count:T,texture:Y,size:new Ue(U,v)},r.set(u,P),u.addEventListener("dispose",l)}let b=0;for(let E=0;E<g.length;E++)b+=g[E];let x=u.morphTargetsRelative?1:1-b;m.getUniforms().setValue(n,"morphTargetBaseInfluence",x),m.getUniforms().setValue(n,"morphTargetInfluences",g),m.getUniforms().setValue(n,"morphTargetsTexture",P.texture,t),m.getUniforms().setValue(n,"morphTargetsTextureSize",P.size)}else{let y=g===void 0?0:g.length,T=i[u.id];if(T===void 0||T.length!==y){T=[];for(let R=0;R<y;R++)T[R]=[R,0];i[u.id]=T}for(let R=0;R<y;R++){let G=T[R];G[0]=R,G[1]=g[R]}T.sort(Wm);for(let R=0;R<8;R++)R<y&&T[R][1]?(o[R][0]=T[R][0],o[R][1]=T[R][1]):(o[R][0]=Number.MAX_SAFE_INTEGER,o[R][1]=0);o.sort(Hm);let P=u.morphAttributes.position,b=u.morphAttributes.normal,x=0;for(let R=0;R<8;R++){let G=o[R],I=G[0],z=G[1];I!==Number.MAX_SAFE_INTEGER&&z?(P&&u.getAttribute("morphTarget"+R)!==P[I]&&u.setAttribute("morphTarget"+R,P[I]),b&&u.getAttribute("morphNormal"+R)!==b[I]&&u.setAttribute("morphNormal"+R,b[I]),s[R]=z,x+=z):(P&&u.hasAttribute("morphTarget"+R)===!0&&u.deleteAttribute("morphTarget"+R),b&&u.hasAttribute("morphNormal"+R)===!0&&u.deleteAttribute("morphNormal"+R),s[R]=0)}let E=u.morphTargetsRelative?1:1-x;m.getUniforms().setValue(n,"morphTargetBaseInfluence",E),m.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function qm(n,e,t,i){let s=new WeakMap;function r(c){let h=i.render.frame,u=c.geometry,m=e.get(c,u);if(s.get(m)!==h&&(e.update(m),s.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==h&&(g.update(),s.set(g,h))}return m}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var Aa=class extends Ln{constructor(e,t,i,s,r,a,o,c,h,u){if(u=u!==void 0?u:Qi,u!==Qi&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Qi&&(i=Ni),i===void 0&&u===Bs&&(i=Ki),super(null,s,r,a,o,c,u,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tu=new Ln,nu=new Aa(1,1);nu.compareFunction=Zh;var iu=new xa,su=new Ko,ru=new Ta,mh=[],gh=[],yh=new Float32Array(16),_h=new Float32Array(9),xh=new Float32Array(4);function $s(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mh[s];if(r===void 0&&(r=new Float32Array(s),mh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xa(n,e){let t=gh[e];t===void 0&&(t=new Int32Array(e),gh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $m(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ym(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function jm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function Zm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function Jm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;xh.set(i),n.uniformMatrix2fv(this.addr,!1,xh),sn(t,i)}}function Km(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;_h.set(i),n.uniformMatrix3fv(this.addr,!1,_h),sn(t,i)}}function Qm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;yh.set(i),n.uniformMatrix4fv(this.addr,!1,yh),sn(t,i)}}function e0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function t0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function i0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function s0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function r0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function a0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function o0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function l0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?nu:tu;t.setTexture2D(e||r,s)}function c0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||su,s)}function h0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ru,s)}function u0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||iu,s)}function f0(n){switch(n){case 5126:return $m;case 35664:return Ym;case 35665:return jm;case 35666:return Zm;case 35674:return Jm;case 35675:return Km;case 35676:return Qm;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}function d0(n,e){n.uniform1fv(this.addr,e)}function p0(n,e){let t=$s(e,this.size,2);n.uniform2fv(this.addr,t)}function m0(n,e){let t=$s(e,this.size,3);n.uniform3fv(this.addr,t)}function g0(n,e){let t=$s(e,this.size,4);n.uniform4fv(this.addr,t)}function y0(n,e){let t=$s(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _0(n,e){let t=$s(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function x0(n,e){let t=$s(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function v0(n,e){n.uniform1iv(this.addr,e)}function b0(n,e){n.uniform2iv(this.addr,e)}function M0(n,e){n.uniform3iv(this.addr,e)}function S0(n,e){n.uniform4iv(this.addr,e)}function w0(n,e){n.uniform1uiv(this.addr,e)}function T0(n,e){n.uniform2uiv(this.addr,e)}function E0(n,e){n.uniform3uiv(this.addr,e)}function A0(n,e){n.uniform4uiv(this.addr,e)}function C0(n,e,t){let i=this.cache,s=e.length,r=Xa(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||tu,r[a])}function R0(n,e,t){let i=this.cache,s=e.length,r=Xa(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||su,r[a])}function P0(n,e,t){let i=this.cache,s=e.length,r=Xa(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ru,r[a])}function k0(n,e,t){let i=this.cache,s=e.length,r=Xa(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||iu,r[a])}function L0(n){switch(n){case 5126:return d0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return y0;case 35675:return _0;case 35676:return x0;case 5124:case 35670:return v0;case 35667:case 35671:return b0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return w0;case 36294:return T0;case 36295:return E0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return k0}}var nl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=f0(t.type)}},il=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L0(t.type)}},sl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Fo=/(\w+)(\])?(\[|\.)?/g;function vh(n,e){n.seq.push(e),n.map[e.id]=e}function I0(n,e,t){let i=n.name,s=i.length;for(Fo.lastIndex=0;;){let r=Fo.exec(i),a=Fo.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){vh(t,h===void 0?new nl(o,n,e):new il(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new sl(o),vh(t,m)),t=m}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);I0(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function bh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var U0=37297,D0=0;function N0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function O0(n){let e=Rt.getPrimaries(Rt.workingColorSpace),t=Rt.getPrimaries(n),i;switch(e===t?i="":e===ma&&t===pa?i="LinearDisplayP3ToLinearSRGB":e===pa&&t===ma&&(i="LinearSRGBToLinearDisplayP3"),n){case Si:case Wa:return[i,"LinearTransferOETF"];case Wt:case Dl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Mh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+N0(n.getShaderSource(e),a)}else return s}function F0(n,e){let t=O0(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function B0(n,e){let t;switch(e){case nf:t="Linear";break;case sf:t="Reinhard";break;case rf:t="OptimizedCineon";break;case af:t="ACESFilmic";break;case lf:t="AgX";break;case of:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function z0(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ls).join(`
`)}function V0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ls).join(`
`)}function G0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function H0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ls(n){return n!==""}function Sh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(n){return n.replace(W0,q0)}var X0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function q0(n,e){let t=_t[e];if(t===void 0){let i=X0.get(e);if(i!==void 0)t=_t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return rl(t)}var $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(n){return n.replace($0,Y0)}function Y0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function j0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Pu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function Z0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Os:case Fs:e="ENVMAP_TYPE_CUBE";break;case Ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J0(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fs&&(e="ENVMAP_MODE_REFRACTION"),e}function K0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ll:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case tf:e="ENVMAP_BLENDING_ADD";break}return e}function Q0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function eg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=j0(t),h=Z0(t),u=J0(t),m=K0(t),g=Q0(t),y=t.isWebGL2?"":z0(t),T=V0(t),P=G0(r),b=s.createProgram(),x,E,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,P].filter(Ls).join(`
`),x.length>0&&(x+=`
`),E=[y,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,P].filter(Ls).join(`
`),E.length>0&&(E+=`
`)):(x=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,P,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),E=[y,Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,P,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?_t.tonemapping_pars_fragment:"",t.toneMapping!==Bi?B0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,F0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),a=rl(a),a=Sh(a,t),a=wh(a,t),o=rl(o),o=Sh(o,t),o=wh(o,t),a=Th(a),o=Th(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,x=[T,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,E=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let G=R+x+a,I=R+E+o,z=bh(s,s.VERTEX_SHADER,G),V=bh(s,s.FRAGMENT_SHADER,I);s.attachShader(b,z),s.attachShader(b,V),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function J(Y){if(n.debug.checkShaderErrors){let de=s.getProgramInfoLog(b).trim(),l=s.getShaderInfoLog(z).trim(),L=s.getShaderInfoLog(V).trim(),F=!0,$=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,z,V);else{let k=Mh(s,z,"vertex"),M=Mh(s,V,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Program Info Log: `+de+`
`+k+`
`+M)}else de!==""?console.warn("THREE.WebGLProgram: Program Info Log:",de):(l===""||L==="")&&($=!1);$&&(Y.diagnostics={runnable:F,programLog:de,vertexShader:{log:l,prefix:x},fragmentShader:{log:L,prefix:E}})}s.deleteShader(z),s.deleteShader(V),U=new Ns(s,b),v=H0(s,b)}let U;this.getUniforms=function(){return U===void 0&&J(this),U};let v;this.getAttributes=function(){return v===void 0&&J(this),v};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=s.getProgramParameter(b,U0)),q},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D0++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=z,this.fragmentShader=V,this}var tg=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ol(e),t.set(e,i)),i}},ol=class{constructor(e){this.id=tg++,this.code=e,this.usedTimes=0}};function ng(n,e,t,i,s,r,a){let o=new ba,c=new al,h=[],u=s.isWebGL2,m=s.logarithmicDepthBuffer,g=s.vertexTextures,y=s.precision,T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function P(U){return U===0?"uv":`uv${U}`}function b(U,v,q,Y,de){let l=Y.fog,L=de.geometry,F=U.isMeshStandardMaterial?Y.environment:null,$=(U.isMeshStandardMaterial?t:e).get(U.envMap||F),k=$&&$.mapping===Ha?$.image.height:null,M=T[U.type];U.precision!==null&&(y=s.getMaxPrecision(U.precision),y!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",y,"instead."));let A=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,D=A!==void 0?A.length:0,ee=0;L.morphAttributes.position!==void 0&&(ee=1),L.morphAttributes.normal!==void 0&&(ee=2),L.morphAttributes.color!==void 0&&(ee=3);let j,ne,le,_e;if(M){let Jt=si[M];j=Jt.vertexShader,ne=Jt.fragmentShader}else j=U.vertexShader,ne=U.fragmentShader,c.update(U),le=c.getVertexShaderID(U),_e=c.getFragmentShaderID(U);let Me=n.getRenderTarget(),Ee=de.isInstancedMesh===!0,qe=de.isBatchedMesh===!0,we=!!U.map,$e=!!U.matcap,Z=!!$,Te=!!U.aoMap,ue=!!U.lightMap,xe=!!U.bumpMap,pe=!!U.normalMap,Be=!!U.displacementMap,Fe=!!U.emissiveMap,W=!!U.metalnessMap,B=!!U.roughnessMap,se=U.anisotropy>0,ve=U.clearcoat>0,be=U.iridescence>0,me=U.sheen>0,Xe=U.transmission>0,De=se&&!!U.anisotropyMap,Ie=ve&&!!U.clearcoatMap,Ye=ve&&!!U.clearcoatNormalMap,at=ve&&!!U.clearcoatRoughnessMap,ge=be&&!!U.iridescenceMap,ot=be&&!!U.iridescenceThicknessMap,Ze=me&&!!U.sheenColorMap,lt=me&&!!U.sheenRoughnessMap,Ke=!!U.specularMap,Ne=!!U.specularColorMap,ct=!!U.specularIntensityMap,tt=Xe&&!!U.transmissionMap,St=Xe&&!!U.thicknessMap,mt=!!U.gradientMap,Se=!!U.alphaMap,Q=U.alphaTest>0,Ge=!!U.alphaHash,He=!!U.extensions,nt=!!L.attributes.uv1,ze=!!L.attributes.uv2,gt=!!L.attributes.uv3,dt=Bi;return U.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(dt=n.toneMapping),{isWebGL2:u,shaderID:M,shaderType:U.type,shaderName:U.name,vertexShader:j,fragmentShader:ne,defines:U.defines,customVertexShaderID:le,customFragmentShaderID:_e,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:y,batching:qe,instancing:Ee,instancingColor:Ee&&de.instanceColor!==null,supportsVertexTextures:g,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Si,map:we,matcap:$e,envMap:Z,envMapMode:Z&&$.mapping,envMapCubeUVHeight:k,aoMap:Te,lightMap:ue,bumpMap:xe,normalMap:pe,displacementMap:g&&Be,emissiveMap:Fe,normalMapObjectSpace:pe&&U.normalMapType===vf,normalMapTangentSpace:pe&&U.normalMapType===Ul,metalnessMap:W,roughnessMap:B,anisotropy:se,anisotropyMap:De,clearcoat:ve,clearcoatMap:Ie,clearcoatNormalMap:Ye,clearcoatRoughnessMap:at,iridescence:be,iridescenceMap:ge,iridescenceThicknessMap:ot,sheen:me,sheenColorMap:Ze,sheenRoughnessMap:lt,specularMap:Ke,specularColorMap:Ne,specularIntensityMap:ct,transmission:Xe,transmissionMap:tt,thicknessMap:St,gradientMap:mt,opaque:U.transparent===!1&&U.blending===Us,alphaMap:Se,alphaTest:Q,alphaHash:Ge,combine:U.combine,mapUv:we&&P(U.map.channel),aoMapUv:Te&&P(U.aoMap.channel),lightMapUv:ue&&P(U.lightMap.channel),bumpMapUv:xe&&P(U.bumpMap.channel),normalMapUv:pe&&P(U.normalMap.channel),displacementMapUv:Be&&P(U.displacementMap.channel),emissiveMapUv:Fe&&P(U.emissiveMap.channel),metalnessMapUv:W&&P(U.metalnessMap.channel),roughnessMapUv:B&&P(U.roughnessMap.channel),anisotropyMapUv:De&&P(U.anisotropyMap.channel),clearcoatMapUv:Ie&&P(U.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&P(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&P(U.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&P(U.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&P(U.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&P(U.sheenColorMap.channel),sheenRoughnessMapUv:lt&&P(U.sheenRoughnessMap.channel),specularMapUv:Ke&&P(U.specularMap.channel),specularColorMapUv:Ne&&P(U.specularColorMap.channel),specularIntensityMapUv:ct&&P(U.specularIntensityMap.channel),transmissionMapUv:tt&&P(U.transmissionMap.channel),thicknessMapUv:St&&P(U.thicknessMap.channel),alphaMapUv:Se&&P(U.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(pe||se),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:nt,vertexUv2s:ze,vertexUv3s:gt,pointsUvs:de.isPoints===!0&&!!L.attributes.uv&&(we||Se),fog:!!l,useFog:U.fog===!0,fogExp2:l&&l.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:m,skinning:de.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:ee,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:U.dithering,shadowMapEnabled:n.shadowMap.enabled&&q.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:we&&U.map.isVideoTexture===!0&&Rt.getTransfer(U.map.colorSpace)===Ot,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===bi,flipSided:U.side===Cn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionDerivatives:He&&U.extensions.derivatives===!0,extensionFragDepth:He&&U.extensions.fragDepth===!0,extensionDrawBuffers:He&&U.extensions.drawBuffers===!0,extensionShaderTextureLOD:He&&U.extensions.shaderTextureLOD===!0,extensionClipCullDistance:He&&U.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()}}function x(U){let v=[];if(U.shaderID?v.push(U.shaderID):(v.push(U.customVertexShaderID),v.push(U.customFragmentShaderID)),U.defines!==void 0)for(let q in U.defines)v.push(q),v.push(U.defines[q]);return U.isRawShaderMaterial===!1&&(E(v,U),R(v,U),v.push(n.outputColorSpace)),v.push(U.customProgramCacheKey),v.join()}function E(U,v){U.push(v.precision),U.push(v.outputColorSpace),U.push(v.envMapMode),U.push(v.envMapCubeUVHeight),U.push(v.mapUv),U.push(v.alphaMapUv),U.push(v.lightMapUv),U.push(v.aoMapUv),U.push(v.bumpMapUv),U.push(v.normalMapUv),U.push(v.displacementMapUv),U.push(v.emissiveMapUv),U.push(v.metalnessMapUv),U.push(v.roughnessMapUv),U.push(v.anisotropyMapUv),U.push(v.clearcoatMapUv),U.push(v.clearcoatNormalMapUv),U.push(v.clearcoatRoughnessMapUv),U.push(v.iridescenceMapUv),U.push(v.iridescenceThicknessMapUv),U.push(v.sheenColorMapUv),U.push(v.sheenRoughnessMapUv),U.push(v.specularMapUv),U.push(v.specularColorMapUv),U.push(v.specularIntensityMapUv),U.push(v.transmissionMapUv),U.push(v.thicknessMapUv),U.push(v.combine),U.push(v.fogExp2),U.push(v.sizeAttenuation),U.push(v.morphTargetsCount),U.push(v.morphAttributeCount),U.push(v.numDirLights),U.push(v.numPointLights),U.push(v.numSpotLights),U.push(v.numSpotLightMaps),U.push(v.numHemiLights),U.push(v.numRectAreaLights),U.push(v.numDirLightShadows),U.push(v.numPointLightShadows),U.push(v.numSpotLightShadows),U.push(v.numSpotLightShadowsWithMaps),U.push(v.numLightProbes),U.push(v.shadowMapType),U.push(v.toneMapping),U.push(v.numClippingPlanes),U.push(v.numClipIntersection),U.push(v.depthPacking)}function R(U,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),U.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),U.push(o.mask)}function G(U){let v=T[U.type],q;if(v){let Y=si[v];q=Xf.clone(Y.uniforms)}else q=U.uniforms;return q}function I(U,v){let q;for(let Y=0,de=h.length;Y<de;Y++){let l=h[Y];if(l.cacheKey===v){q=l,++q.usedTimes;break}}return q===void 0&&(q=new eg(n,v,U,r),h.push(q)),q}function z(U){if(--U.usedTimes===0){let v=h.indexOf(U);h[v]=h[h.length-1],h.pop(),U.destroy()}}function V(U){c.remove(U)}function J(){c.dispose()}return{getParameters:b,getProgramCacheKey:x,getUniforms:G,acquireProgram:I,releaseProgram:z,releaseShaderCache:V,programs:h,dispose:J}}function ig(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function sg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ah(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ch(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(m,g,y,T,P,b){let x=n[e];return x===void 0?(x={id:m.id,object:m,geometry:g,material:y,groupOrder:T,renderOrder:m.renderOrder,z:P,group:b},n[e]=x):(x.id=m.id,x.object=m,x.geometry=g,x.material=y,x.groupOrder=T,x.renderOrder=m.renderOrder,x.z=P,x.group=b),e++,x}function o(m,g,y,T,P,b){let x=a(m,g,y,T,P,b);y.transmission>0?i.push(x):y.transparent===!0?s.push(x):t.push(x)}function c(m,g,y,T,P,b){let x=a(m,g,y,T,P,b);y.transmission>0?i.unshift(x):y.transparent===!0?s.unshift(x):t.unshift(x)}function h(m,g){t.length>1&&t.sort(m||sg),i.length>1&&i.sort(g||Ah),s.length>1&&s.sort(g||Ah)}function u(){for(let m=e,g=n.length;m<g;m++){let y=n[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function rg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Ch,n.set(i,[a])):s>=r.length?(a=new Ch,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ag(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ie,color:new Qe};break;case"SpotLight":t={position:new ie,direction:new ie,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return n[e.id]=t,t}}}function og(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var lg=0;function cg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hg(n,e){let t=new ag,i=og(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new ie);let r=new ie,a=new $t,o=new $t;function c(u,m){let g=0,y=0,T=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let P=0,b=0,x=0,E=0,R=0,G=0,I=0,z=0,V=0,J=0,U=0;u.sort(cg);let v=m===!0?Math.PI:1;for(let Y=0,de=u.length;Y<de;Y++){let l=u[Y],L=l.color,F=l.intensity,$=l.distance,k=l.shadow&&l.shadow.map?l.shadow.map.texture:null;if(l.isAmbientLight)g+=L.r*F*v,y+=L.g*F*v,T+=L.b*F*v;else if(l.isLightProbe){for(let M=0;M<9;M++)s.probe[M].addScaledVector(l.sh.coefficients[M],F);U++}else if(l.isDirectionalLight){let M=t.get(l);if(M.color.copy(l.color).multiplyScalar(l.intensity*v),l.castShadow){let A=l.shadow,D=i.get(l);D.shadowBias=A.bias,D.shadowNormalBias=A.normalBias,D.shadowRadius=A.radius,D.shadowMapSize=A.mapSize,s.directionalShadow[P]=D,s.directionalShadowMap[P]=k,s.directionalShadowMatrix[P]=l.shadow.matrix,G++}s.directional[P]=M,P++}else if(l.isSpotLight){let M=t.get(l);M.position.setFromMatrixPosition(l.matrixWorld),M.color.copy(L).multiplyScalar(F*v),M.distance=$,M.coneCos=Math.cos(l.angle),M.penumbraCos=Math.cos(l.angle*(1-l.penumbra)),M.decay=l.decay,s.spot[x]=M;let A=l.shadow;if(l.map&&(s.spotLightMap[V]=l.map,V++,A.updateMatrices(l),l.castShadow&&J++),s.spotLightMatrix[x]=A.matrix,l.castShadow){let D=i.get(l);D.shadowBias=A.bias,D.shadowNormalBias=A.normalBias,D.shadowRadius=A.radius,D.shadowMapSize=A.mapSize,s.spotShadow[x]=D,s.spotShadowMap[x]=k,z++}x++}else if(l.isRectAreaLight){let M=t.get(l);M.color.copy(L).multiplyScalar(F),M.halfWidth.set(l.width*.5,0,0),M.halfHeight.set(0,l.height*.5,0),s.rectArea[E]=M,E++}else if(l.isPointLight){let M=t.get(l);if(M.color.copy(l.color).multiplyScalar(l.intensity*v),M.distance=l.distance,M.decay=l.decay,l.castShadow){let A=l.shadow,D=i.get(l);D.shadowBias=A.bias,D.shadowNormalBias=A.normalBias,D.shadowRadius=A.radius,D.shadowMapSize=A.mapSize,D.shadowCameraNear=A.camera.near,D.shadowCameraFar=A.camera.far,s.pointShadow[b]=D,s.pointShadowMap[b]=k,s.pointShadowMatrix[b]=l.shadow.matrix,I++}s.point[b]=M,b++}else if(l.isHemisphereLight){let M=t.get(l);M.skyColor.copy(l.color).multiplyScalar(F*v),M.groundColor.copy(l.groundColor).multiplyScalar(F*v),s.hemi[R]=M,R++}}E>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ve.LTC_FLOAT_1,s.rectAreaLTC2=Ve.LTC_FLOAT_2):(s.rectAreaLTC1=Ve.LTC_HALF_1,s.rectAreaLTC2=Ve.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ve.LTC_FLOAT_1,s.rectAreaLTC2=Ve.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ve.LTC_HALF_1,s.rectAreaLTC2=Ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=g,s.ambient[1]=y,s.ambient[2]=T;let q=s.hash;(q.directionalLength!==P||q.pointLength!==b||q.spotLength!==x||q.rectAreaLength!==E||q.hemiLength!==R||q.numDirectionalShadows!==G||q.numPointShadows!==I||q.numSpotShadows!==z||q.numSpotMaps!==V||q.numLightProbes!==U)&&(s.directional.length=P,s.spot.length=x,s.rectArea.length=E,s.point.length=b,s.hemi.length=R,s.directionalShadow.length=G,s.directionalShadowMap.length=G,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=z,s.spotShadowMap.length=z,s.directionalShadowMatrix.length=G,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=z+V-J,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=J,s.numLightProbes=U,q.directionalLength=P,q.pointLength=b,q.spotLength=x,q.rectAreaLength=E,q.hemiLength=R,q.numDirectionalShadows=G,q.numPointShadows=I,q.numSpotShadows=z,q.numSpotMaps=V,q.numLightProbes=U,s.version=lg++)}function h(u,m){let g=0,y=0,T=0,P=0,b=0,x=m.matrixWorldInverse;for(let E=0,R=u.length;E<R;E++){let G=u[E];if(G.isDirectionalLight){let I=s.directional[g];I.direction.setFromMatrixPosition(G.matrixWorld),r.setFromMatrixPosition(G.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(x),g++}else if(G.isSpotLight){let I=s.spot[T];I.position.setFromMatrixPosition(G.matrixWorld),I.position.applyMatrix4(x),I.direction.setFromMatrixPosition(G.matrixWorld),r.setFromMatrixPosition(G.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(x),T++}else if(G.isRectAreaLight){let I=s.rectArea[P];I.position.setFromMatrixPosition(G.matrixWorld),I.position.applyMatrix4(x),o.identity(),a.copy(G.matrixWorld),a.premultiply(x),o.extractRotation(a),I.halfWidth.set(G.width*.5,0,0),I.halfHeight.set(0,G.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),P++}else if(G.isPointLight){let I=s.point[y];I.position.setFromMatrixPosition(G.matrixWorld),I.position.applyMatrix4(x),y++}else if(G.isHemisphereLight){let I=s.hemi[b];I.direction.setFromMatrixPosition(G.matrixWorld),I.direction.transformDirection(x),b++}}}return{setup:c,setupView:h,state:s}}function Rh(n,e){let t=new hg(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(m){i.push(m)}function o(m){s.push(m)}function c(m){t.setup(i,m)}function h(m){t.setupView(i,m)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function ug(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),c;return o===void 0?(c=new Rh(n,e),t.set(r,[c])):a>=o.length?(c=new Rh(n,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var ll=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dg=`uniform sampler2D shadow_pass;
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
}`;function pg(n,e,t){let i=new mr,s=new Ue,r=new Ue,a=new Xt,o=new ll({depthPacking:xf}),c=new cl,h={},u=t.maxTextureSize,m={[Vi]:Cn,[Cn]:Vi,[bi]:bi},g=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:fg,fragmentShader:dg}),y=g.clone();y.defines.HORIZONTAL_PASS=1;let T=new mn;T.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new Gt(T,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zh;let x=this.type;this.render=function(z,V,J){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||z.length===0)return;let U=n.getRenderTarget(),v=n.getActiveCubeFace(),q=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Fi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let de=x!==vi&&this.type===vi,l=x===vi&&this.type!==vi;for(let L=0,F=z.length;L<F;L++){let $=z[L],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let M=k.getFrameExtents();if(s.multiply(M),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/M.x),s.x=r.x*M.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/M.y),s.y=r.y*M.y,k.mapSize.y=r.y)),k.map===null||de===!0||l===!0){let D=this.type!==vi?{minFilter:dn,magFilter:dn}:{};k.map!==null&&k.map.dispose(),k.map=new wi(s.x,s.y,D),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let A=k.getViewportCount();for(let D=0;D<A;D++){let ee=k.getViewport(D);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),Y.viewport(a),k.updateMatrices($,D),i=k.getFrustum(),G(V,J,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===vi&&E(k,J),k.needsUpdate=!1}x=this.type,b.needsUpdate=!1,n.setRenderTarget(U,v,q)};function E(z,V){let J=e.update(P);g.defines.VSM_SAMPLES!==z.blurSamples&&(g.defines.VSM_SAMPLES=z.blurSamples,y.defines.VSM_SAMPLES=z.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new wi(s.x,s.y)),g.uniforms.shadow_pass.value=z.map.texture,g.uniforms.resolution.value=z.mapSize,g.uniforms.radius.value=z.radius,n.setRenderTarget(z.mapPass),n.clear(),n.renderBufferDirect(V,null,J,g,P,null),y.uniforms.shadow_pass.value=z.mapPass.texture,y.uniforms.resolution.value=z.mapSize,y.uniforms.radius.value=z.radius,n.setRenderTarget(z.map),n.clear(),n.renderBufferDirect(V,null,J,y,P,null)}function R(z,V,J,U){let v=null,q=J.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(q!==void 0)v=q;else if(v=J.isPointLight===!0?c:o,n.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0){let Y=v.uuid,de=V.uuid,l=h[Y];l===void 0&&(l={},h[Y]=l);let L=l[de];L===void 0&&(L=v.clone(),l[de]=L,V.addEventListener("dispose",I)),v=L}if(v.visible=V.visible,v.wireframe=V.wireframe,U===vi?v.side=V.shadowSide!==null?V.shadowSide:V.side:v.side=V.shadowSide!==null?V.shadowSide:m[V.side],v.alphaMap=V.alphaMap,v.alphaTest=V.alphaTest,v.map=V.map,v.clipShadows=V.clipShadows,v.clippingPlanes=V.clippingPlanes,v.clipIntersection=V.clipIntersection,v.displacementMap=V.displacementMap,v.displacementScale=V.displacementScale,v.displacementBias=V.displacementBias,v.wireframeLinewidth=V.wireframeLinewidth,v.linewidth=V.linewidth,J.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let Y=n.properties.get(v);Y.light=J}return v}function G(z,V,J,U,v){if(z.visible===!1)return;if(z.layers.test(V.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&v===vi)&&(!z.frustumCulled||i.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,z.matrixWorld);let de=e.update(z),l=z.material;if(Array.isArray(l)){let L=de.groups;for(let F=0,$=L.length;F<$;F++){let k=L[F],M=l[k.materialIndex];if(M&&M.visible){let A=R(z,M,U,v);z.onBeforeShadow(n,z,V,J,de,A,k),n.renderBufferDirect(J,null,de,A,z,k),z.onAfterShadow(n,z,V,J,de,A,k)}}}else if(l.visible){let L=R(z,l,U,v);z.onBeforeShadow(n,z,V,J,de,L,null),n.renderBufferDirect(J,null,de,L,z,null),z.onAfterShadow(n,z,V,J,de,L,null)}}let Y=z.children;for(let de=0,l=Y.length;de<l;de++)G(Y[de],V,J,U,v)}function I(z){z.target.removeEventListener("dispose",I);for(let J in h){let U=h[J],v=z.target.uuid;v in U&&(U[v].dispose(),delete U[v])}}}function mg(n,e,t){let i=t.isWebGL2;function s(){let Q=!1,Ge=new Xt,He=null,nt=new Xt(0,0,0,0);return{setMask:function(ze){He!==ze&&!Q&&(n.colorMask(ze,ze,ze,ze),He=ze)},setLocked:function(ze){Q=ze},setClear:function(ze,gt,dt,Lt,Jt){Jt===!0&&(ze*=Lt,gt*=Lt,dt*=Lt),Ge.set(ze,gt,dt,Lt),nt.equals(Ge)===!1&&(n.clearColor(ze,gt,dt,Lt),nt.copy(Ge))},reset:function(){Q=!1,He=null,nt.set(-1,0,0,0)}}}function r(){let Q=!1,Ge=null,He=null,nt=null;return{setTest:function(ze){ze?qe(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ze){Ge!==ze&&!Q&&(n.depthMask(ze),Ge=ze)},setFunc:function(ze){if(He!==ze){switch(ze){case $u:n.depthFunc(n.NEVER);break;case Yu:n.depthFunc(n.ALWAYS);break;case ju:n.depthFunc(n.LESS);break;case ha:n.depthFunc(n.LEQUAL);break;case Zu:n.depthFunc(n.EQUAL);break;case Ju:n.depthFunc(n.GEQUAL);break;case Ku:n.depthFunc(n.GREATER);break;case Qu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}He=ze}},setLocked:function(ze){Q=ze},setClear:function(ze){nt!==ze&&(n.clearDepth(ze),nt=ze)},reset:function(){Q=!1,Ge=null,He=null,nt=null}}}function a(){let Q=!1,Ge=null,He=null,nt=null,ze=null,gt=null,dt=null,Lt=null,Jt=null;return{setTest:function(it){Q||(it?qe(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(it){Ge!==it&&!Q&&(n.stencilMask(it),Ge=it)},setFunc:function(it,Bt,Sn){(He!==it||nt!==Bt||ze!==Sn)&&(n.stencilFunc(it,Bt,Sn),He=it,nt=Bt,ze=Sn)},setOp:function(it,Bt,Sn){(gt!==it||dt!==Bt||Lt!==Sn)&&(n.stencilOp(it,Bt,Sn),gt=it,dt=Bt,Lt=Sn)},setLocked:function(it){Q=it},setClear:function(it){Jt!==it&&(n.clearStencil(it),Jt=it)},reset:function(){Q=!1,Ge=null,He=null,nt=null,ze=null,gt=null,dt=null,Lt=null,Jt=null}}}let o=new s,c=new r,h=new a,u=new WeakMap,m=new WeakMap,g={},y={},T=new WeakMap,P=[],b=null,x=!1,E=null,R=null,G=null,I=null,z=null,V=null,J=null,U=new Qe(0,0,0),v=0,q=!1,Y=null,de=null,l=null,L=null,F=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,M=0,A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(M=parseFloat(/^WebGL (\d)/.exec(A)[1]),k=M>=1):A.indexOf("OpenGL ES")!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),k=M>=2);let D=null,ee={},j=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),le=new Xt().fromArray(j),_e=new Xt().fromArray(ne);function Me(Q,Ge,He,nt){let ze=new Uint8Array(4),gt=n.createTexture();n.bindTexture(Q,gt),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let dt=0;dt<He;dt++)i&&(Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY)?n.texImage3D(Ge,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,ze):n.texImage2D(Ge+dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ze);return gt}let Ee={};Ee[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ee[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),qe(n.DEPTH_TEST),c.setFunc(ha),Fe(!1),W(cc),qe(n.CULL_FACE),pe(Fi);function qe(Q){g[Q]!==!0&&(n.enable(Q),g[Q]=!0)}function we(Q){g[Q]!==!1&&(n.disable(Q),g[Q]=!1)}function $e(Q,Ge){return y[Q]!==Ge?(n.bindFramebuffer(Q,Ge),y[Q]=Ge,i&&(Q===n.DRAW_FRAMEBUFFER&&(y[n.FRAMEBUFFER]=Ge),Q===n.FRAMEBUFFER&&(y[n.DRAW_FRAMEBUFFER]=Ge)),!0):!1}function Z(Q,Ge){let He=P,nt=!1;if(Q)if(He=T.get(Ge),He===void 0&&(He=[],T.set(Ge,He)),Q.isWebGLMultipleRenderTargets){let ze=Q.texture;if(He.length!==ze.length||He[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,dt=ze.length;gt<dt;gt++)He[gt]=n.COLOR_ATTACHMENT0+gt;He.length=ze.length,nt=!0}}else He[0]!==n.COLOR_ATTACHMENT0&&(He[0]=n.COLOR_ATTACHMENT0,nt=!0);else He[0]!==n.BACK&&(He[0]=n.BACK,nt=!0);nt&&(t.isWebGL2?n.drawBuffers(He):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(He))}function Te(Q){return b!==Q?(n.useProgram(Q),b=Q,!0):!1}let ue={[Zi]:n.FUNC_ADD,[Lu]:n.FUNC_SUBTRACT,[Iu]:n.FUNC_REVERSE_SUBTRACT};if(i)ue[fc]=n.MIN,ue[dc]=n.MAX;else{let Q=e.get("EXT_blend_minmax");Q!==null&&(ue[fc]=Q.MIN_EXT,ue[dc]=Q.MAX_EXT)}let xe={[Uu]:n.ZERO,[Du]:n.ONE,[Nu]:n.SRC_COLOR,[Ho]:n.SRC_ALPHA,[Gu]:n.SRC_ALPHA_SATURATE,[zu]:n.DST_COLOR,[Fu]:n.DST_ALPHA,[Ou]:n.ONE_MINUS_SRC_COLOR,[Wo]:n.ONE_MINUS_SRC_ALPHA,[Vu]:n.ONE_MINUS_DST_COLOR,[Bu]:n.ONE_MINUS_DST_ALPHA,[Hu]:n.CONSTANT_COLOR,[Wu]:n.ONE_MINUS_CONSTANT_COLOR,[Xu]:n.CONSTANT_ALPHA,[qu]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(Q,Ge,He,nt,ze,gt,dt,Lt,Jt,it){if(Q===Fi){x===!0&&(we(n.BLEND),x=!1);return}if(x===!1&&(qe(n.BLEND),x=!0),Q!==ku){if(Q!==E||it!==q){if((R!==Zi||z!==Zi)&&(n.blendEquation(n.FUNC_ADD),R=Zi,z=Zi),it)switch(Q){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ca:n.blendFunc(n.ONE,n.ONE);break;case hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ca:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}G=null,I=null,V=null,J=null,U.set(0,0,0),v=0,E=Q,q=it}return}ze=ze||Ge,gt=gt||He,dt=dt||nt,(Ge!==R||ze!==z)&&(n.blendEquationSeparate(ue[Ge],ue[ze]),R=Ge,z=ze),(He!==G||nt!==I||gt!==V||dt!==J)&&(n.blendFuncSeparate(xe[He],xe[nt],xe[gt],xe[dt]),G=He,I=nt,V=gt,J=dt),(Lt.equals(U)===!1||Jt!==v)&&(n.blendColor(Lt.r,Lt.g,Lt.b,Jt),U.copy(Lt),v=Jt),E=Q,q=!1}function Be(Q,Ge){Q.side===bi?we(n.CULL_FACE):qe(n.CULL_FACE);let He=Q.side===Cn;Ge&&(He=!He),Fe(He),Q.blending===Us&&Q.transparent===!1?pe(Fi):pe(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),c.setFunc(Q.depthFunc),c.setTest(Q.depthTest),c.setMask(Q.depthWrite),o.setMask(Q.colorWrite);let nt=Q.stencilWrite;h.setTest(nt),nt&&(h.setMask(Q.stencilWriteMask),h.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),h.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),se(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?qe(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(Q){Y!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),Y=Q)}function W(Q){Q!==Cu?(qe(n.CULL_FACE),Q!==de&&(Q===cc?n.cullFace(n.BACK):Q===Ru?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),de=Q}function B(Q){Q!==l&&(k&&n.lineWidth(Q),l=Q)}function se(Q,Ge,He){Q?(qe(n.POLYGON_OFFSET_FILL),(L!==Ge||F!==He)&&(n.polygonOffset(Ge,He),L=Ge,F=He)):we(n.POLYGON_OFFSET_FILL)}function ve(Q){Q?qe(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function be(Q){Q===void 0&&(Q=n.TEXTURE0+$-1),D!==Q&&(n.activeTexture(Q),D=Q)}function me(Q,Ge,He){He===void 0&&(D===null?He=n.TEXTURE0+$-1:He=D);let nt=ee[He];nt===void 0&&(nt={type:void 0,texture:void 0},ee[He]=nt),(nt.type!==Q||nt.texture!==Ge)&&(D!==He&&(n.activeTexture(He),D=He),n.bindTexture(Q,Ge||Ee[Q]),nt.type=Q,nt.texture=Ge)}function Xe(){let Q=ee[D];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function De(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ye(){try{n.texSubImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function at(){try{n.texSubImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ze(){try{n.texStorage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ke(){try{n.texImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ct(Q){le.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),le.copy(Q))}function tt(Q){_e.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),_e.copy(Q))}function St(Q,Ge){let He=m.get(Ge);He===void 0&&(He=new WeakMap,m.set(Ge,He));let nt=He.get(Q);nt===void 0&&(nt=n.getUniformBlockIndex(Ge,Q.name),He.set(Q,nt))}function mt(Q,Ge){let nt=m.get(Ge).get(Q);u.get(Ge)!==nt&&(n.uniformBlockBinding(Ge,nt,Q.__bindingPointIndex),u.set(Ge,nt))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),g={},D=null,ee={},y={},T=new WeakMap,P=[],b=null,x=!1,E=null,R=null,G=null,I=null,z=null,V=null,J=null,U=new Qe(0,0,0),v=0,q=!1,Y=null,de=null,l=null,L=null,F=null,le.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:qe,disable:we,bindFramebuffer:$e,drawBuffers:Z,useProgram:Te,setBlending:pe,setMaterial:Be,setFlipSided:Fe,setCullFace:W,setLineWidth:B,setPolygonOffset:se,setScissorTest:ve,activeTexture:be,bindTexture:me,unbindTexture:Xe,compressedTexImage2D:De,compressedTexImage3D:Ie,texImage2D:Ke,texImage3D:Ne,updateUBOMapping:St,uniformBlockBinding:mt,texStorage2D:Ze,texStorage3D:lt,texSubImage2D:Ye,texSubImage3D:at,compressedTexSubImage2D:ge,compressedTexSubImage3D:ot,scissor:ct,viewport:tt,reset:Se}}function gg(n,e,t,i,s,r,a){let o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,m,g=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(W,B){return y?new OffscreenCanvas(W,B):pr("canvas")}function P(W,B,se,ve){let be=1;if((W.width>ve||W.height>ve)&&(be=ve/Math.max(W.width,W.height)),be<1||B===!0)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap){let me=B?Zo:Math.floor,Xe=me(be*W.width),De=me(be*W.height);m===void 0&&(m=T(Xe,De));let Ie=se?T(Xe,De):m;return Ie.width=Xe,Ie.height=De,Ie.getContext("2d").drawImage(W,0,0,Xe,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+Xe+"x"+De+")."),Ie}else return"data"in W&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),W;return W}function b(W){return qc(W.width)&&qc(W.height)}function x(W){return o?!1:W.wrapS!==Yn||W.wrapT!==Yn||W.minFilter!==dn&&W.minFilter!==On}function E(W,B){return W.generateMipmaps&&B&&W.minFilter!==dn&&W.minFilter!==On}function R(W){n.generateMipmap(W)}function G(W,B,se,ve,be=!1){if(o===!1)return B;if(W!==null){if(n[W]!==void 0)return n[W];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let me=B;if(B===n.RED&&(se===n.FLOAT&&(me=n.R32F),se===n.HALF_FLOAT&&(me=n.R16F),se===n.UNSIGNED_BYTE&&(me=n.R8)),B===n.RED_INTEGER&&(se===n.UNSIGNED_BYTE&&(me=n.R8UI),se===n.UNSIGNED_SHORT&&(me=n.R16UI),se===n.UNSIGNED_INT&&(me=n.R32UI),se===n.BYTE&&(me=n.R8I),se===n.SHORT&&(me=n.R16I),se===n.INT&&(me=n.R32I)),B===n.RG&&(se===n.FLOAT&&(me=n.RG32F),se===n.HALF_FLOAT&&(me=n.RG16F),se===n.UNSIGNED_BYTE&&(me=n.RG8)),B===n.RGBA){let Xe=be?da:Rt.getTransfer(ve);se===n.FLOAT&&(me=n.RGBA32F),se===n.HALF_FLOAT&&(me=n.RGBA16F),se===n.UNSIGNED_BYTE&&(me=Xe===Ot?n.SRGB8_ALPHA8:n.RGBA8),se===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),se===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function I(W,B,se){return E(W,se)===!0||W.isFramebufferTexture&&W.minFilter!==dn&&W.minFilter!==On?Math.log2(Math.max(B.width,B.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?B.mipmaps.length:1}function z(W){return W===dn||W===pc||W===oo?n.NEAREST:n.LINEAR}function V(W){let B=W.target;B.removeEventListener("dispose",V),U(B),B.isVideoTexture&&u.delete(B)}function J(W){let B=W.target;B.removeEventListener("dispose",J),q(B)}function U(W){let B=i.get(W);if(B.__webglInit===void 0)return;let se=W.source,ve=g.get(se);if(ve){let be=ve[B.__cacheKey];be.usedTimes--,be.usedTimes===0&&v(W),Object.keys(ve).length===0&&g.delete(se)}i.remove(W)}function v(W){let B=i.get(W);n.deleteTexture(B.__webglTexture);let se=W.source,ve=g.get(se);delete ve[B.__cacheKey],a.memory.textures--}function q(W){let B=W.texture,se=i.get(W),ve=i.get(B);if(ve.__webglTexture!==void 0&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),W.depthTexture&&W.depthTexture.dispose(),W.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(se.__webglFramebuffer[be]))for(let me=0;me<se.__webglFramebuffer[be].length;me++)n.deleteFramebuffer(se.__webglFramebuffer[be][me]);else n.deleteFramebuffer(se.__webglFramebuffer[be]);se.__webglDepthbuffer&&n.deleteRenderbuffer(se.__webglDepthbuffer[be])}else{if(Array.isArray(se.__webglFramebuffer))for(let be=0;be<se.__webglFramebuffer.length;be++)n.deleteFramebuffer(se.__webglFramebuffer[be]);else n.deleteFramebuffer(se.__webglFramebuffer);if(se.__webglDepthbuffer&&n.deleteRenderbuffer(se.__webglDepthbuffer),se.__webglMultisampledFramebuffer&&n.deleteFramebuffer(se.__webglMultisampledFramebuffer),se.__webglColorRenderbuffer)for(let be=0;be<se.__webglColorRenderbuffer.length;be++)se.__webglColorRenderbuffer[be]&&n.deleteRenderbuffer(se.__webglColorRenderbuffer[be]);se.__webglDepthRenderbuffer&&n.deleteRenderbuffer(se.__webglDepthRenderbuffer)}if(W.isWebGLMultipleRenderTargets)for(let be=0,me=B.length;be<me;be++){let Xe=i.get(B[be]);Xe.__webglTexture&&(n.deleteTexture(Xe.__webglTexture),a.memory.textures--),i.remove(B[be])}i.remove(B),i.remove(W)}let Y=0;function de(){Y=0}function l(){let W=Y;return W>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+W+" texture units while this GPU supports only "+s.maxTextures),Y+=1,W}function L(W){let B=[];return B.push(W.wrapS),B.push(W.wrapT),B.push(W.wrapR||0),B.push(W.magFilter),B.push(W.minFilter),B.push(W.anisotropy),B.push(W.internalFormat),B.push(W.format),B.push(W.type),B.push(W.generateMipmaps),B.push(W.premultiplyAlpha),B.push(W.flipY),B.push(W.unpackAlignment),B.push(W.colorSpace),B.join()}function F(W,B){let se=i.get(W);if(W.isVideoTexture&&Be(W),W.isRenderTargetTexture===!1&&W.version>0&&se.__version!==W.version){let ve=W.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(se,W,B);return}}t.bindTexture(n.TEXTURE_2D,se.__webglTexture,n.TEXTURE0+B)}function $(W,B){let se=i.get(W);if(W.version>0&&se.__version!==W.version){le(se,W,B);return}t.bindTexture(n.TEXTURE_2D_ARRAY,se.__webglTexture,n.TEXTURE0+B)}function k(W,B){let se=i.get(W);if(W.version>0&&se.__version!==W.version){le(se,W,B);return}t.bindTexture(n.TEXTURE_3D,se.__webglTexture,n.TEXTURE0+B)}function M(W,B){let se=i.get(W);if(W.version>0&&se.__version!==W.version){_e(se,W,B);return}t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture,n.TEXTURE0+B)}let A={[Zn]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[$o]:n.MIRRORED_REPEAT},D={[dn]:n.NEAREST,[pc]:n.NEAREST_MIPMAP_NEAREST,[oo]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[cf]:n.LINEAR_MIPMAP_NEAREST,[fr]:n.LINEAR_MIPMAP_LINEAR},ee={[bf]:n.NEVER,[Af]:n.ALWAYS,[Mf]:n.LESS,[Zh]:n.LEQUAL,[Sf]:n.EQUAL,[Ef]:n.GEQUAL,[wf]:n.GREATER,[Tf]:n.NOTEQUAL};function j(W,B,se){if(se?(n.texParameteri(W,n.TEXTURE_WRAP_S,A[B.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,A[B.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,A[B.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,D[B.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,D[B.minFilter])):(n.texParameteri(W,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(W,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(B.wrapS!==Yn||B.wrapT!==Yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(W,n.TEXTURE_MAG_FILTER,z(B.magFilter)),n.texParameteri(W,n.TEXTURE_MIN_FILTER,z(B.minFilter)),B.minFilter!==dn&&B.minFilter!==On&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),B.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,ee[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ve=e.get("EXT_texture_filter_anisotropic");if(B.magFilter===dn||B.minFilter!==oo&&B.minFilter!==fr||B.type===Oi&&e.has("OES_texture_float_linear")===!1||o===!1&&B.type===dr&&e.has("OES_texture_half_float_linear")===!1)return;(B.anisotropy>1||i.get(B).__currentAnisotropy)&&(n.texParameterf(W,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),i.get(B).__currentAnisotropy=B.anisotropy)}}function ne(W,B){let se=!1;W.__webglInit===void 0&&(W.__webglInit=!0,B.addEventListener("dispose",V));let ve=B.source,be=g.get(ve);be===void 0&&(be={},g.set(ve,be));let me=L(B);if(me!==W.__cacheKey){be[me]===void 0&&(be[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,se=!0),be[me].usedTimes++;let Xe=be[W.__cacheKey];Xe!==void 0&&(be[W.__cacheKey].usedTimes--,Xe.usedTimes===0&&v(B)),W.__cacheKey=me,W.__webglTexture=be[me].texture}return se}function le(W,B,se){let ve=n.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),B.isData3DTexture&&(ve=n.TEXTURE_3D);let be=ne(W,B),me=B.source;t.bindTexture(ve,W.__webglTexture,n.TEXTURE0+se);let Xe=i.get(me);if(me.version!==Xe.__version||be===!0){t.activeTexture(n.TEXTURE0+se);let De=Rt.getPrimaries(Rt.workingColorSpace),Ie=B.colorSpace===Fn?null:Rt.getPrimaries(B.colorSpace),Ye=B.colorSpace===Fn||De===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,B.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,B.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let at=x(B)&&b(B.image)===!1,ge=P(B.image,at,!1,s.maxTextureSize);ge=Fe(B,ge);let ot=b(ge)||o,Ze=r.convert(B.format,B.colorSpace),lt=r.convert(B.type),Ke=G(B.internalFormat,Ze,lt,B.colorSpace,B.isVideoTexture);j(ve,B,ot);let Ne,ct=B.mipmaps,tt=o&&B.isVideoTexture!==!0&&Ke!==Yh,St=Xe.__version===void 0||be===!0,mt=I(B,ge,ot);if(B.isDepthTexture)Ke=n.DEPTH_COMPONENT,o?B.type===Oi?Ke=n.DEPTH_COMPONENT32F:B.type===Ni?Ke=n.DEPTH_COMPONENT24:B.type===Ki?Ke=n.DEPTH24_STENCIL8:Ke=n.DEPTH_COMPONENT16:B.type===Oi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),B.format===Qi&&Ke===n.DEPTH_COMPONENT&&B.type!==Il&&B.type!==Ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),B.type=Ni,lt=r.convert(B.type)),B.format===Bs&&Ke===n.DEPTH_COMPONENT&&(Ke=n.DEPTH_STENCIL,B.type!==Ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),B.type=Ki,lt=r.convert(B.type))),St&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Ke,ge.width,ge.height):t.texImage2D(n.TEXTURE_2D,0,Ke,ge.width,ge.height,0,Ze,lt,null));else if(B.isDataTexture)if(ct.length>0&&ot){tt&&St&&t.texStorage2D(n.TEXTURE_2D,mt,Ke,ct[0].width,ct[0].height);for(let Se=0,Q=ct.length;Se<Q;Se++)Ne=ct[Se],tt?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ne.width,Ne.height,Ze,lt,Ne.data):t.texImage2D(n.TEXTURE_2D,Se,Ke,Ne.width,Ne.height,0,Ze,lt,Ne.data);B.generateMipmaps=!1}else tt?(St&&t.texStorage2D(n.TEXTURE_2D,mt,Ke,ge.width,ge.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge.width,ge.height,Ze,lt,ge.data)):t.texImage2D(n.TEXTURE_2D,0,Ke,ge.width,ge.height,0,Ze,lt,ge.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){tt&&St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ke,ct[0].width,ct[0].height,ge.depth);for(let Se=0,Q=ct.length;Se<Q;Se++)Ne=ct[Se],B.format!==jn?Ze!==null?tt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Ne.width,Ne.height,ge.depth,Ze,Ne.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,Ke,Ne.width,Ne.height,ge.depth,0,Ne.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Ne.width,Ne.height,ge.depth,Ze,lt,Ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,Ke,Ne.width,Ne.height,ge.depth,0,Ze,lt,Ne.data)}else{tt&&St&&t.texStorage2D(n.TEXTURE_2D,mt,Ke,ct[0].width,ct[0].height);for(let Se=0,Q=ct.length;Se<Q;Se++)Ne=ct[Se],B.format!==jn?Ze!==null?tt?t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,Ne.width,Ne.height,Ze,Ne.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,Ke,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ne.width,Ne.height,Ze,lt,Ne.data):t.texImage2D(n.TEXTURE_2D,Se,Ke,Ne.width,Ne.height,0,Ze,lt,Ne.data)}else if(B.isDataArrayTexture)tt?(St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ke,ge.width,ge.height,ge.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ze,lt,ge.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ke,ge.width,ge.height,ge.depth,0,Ze,lt,ge.data);else if(B.isData3DTexture)tt?(St&&t.texStorage3D(n.TEXTURE_3D,mt,Ke,ge.width,ge.height,ge.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ze,lt,ge.data)):t.texImage3D(n.TEXTURE_3D,0,Ke,ge.width,ge.height,ge.depth,0,Ze,lt,ge.data);else if(B.isFramebufferTexture){if(St)if(tt)t.texStorage2D(n.TEXTURE_2D,mt,Ke,ge.width,ge.height);else{let Se=ge.width,Q=ge.height;for(let Ge=0;Ge<mt;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,Ke,Se,Q,0,Ze,lt,null),Se>>=1,Q>>=1}}else if(ct.length>0&&ot){tt&&St&&t.texStorage2D(n.TEXTURE_2D,mt,Ke,ct[0].width,ct[0].height);for(let Se=0,Q=ct.length;Se<Q;Se++)Ne=ct[Se],tt?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ze,lt,Ne):t.texImage2D(n.TEXTURE_2D,Se,Ke,Ze,lt,Ne);B.generateMipmaps=!1}else tt?(St&&t.texStorage2D(n.TEXTURE_2D,mt,Ke,ge.width,ge.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ze,lt,ge)):t.texImage2D(n.TEXTURE_2D,0,Ke,Ze,lt,ge);E(B,ot)&&R(ve),Xe.__version=me.version,B.onUpdate&&B.onUpdate(B)}W.__version=B.version}function _e(W,B,se){if(B.image.length!==6)return;let ve=ne(W,B),be=B.source;t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+se);let me=i.get(be);if(be.version!==me.__version||ve===!0){t.activeTexture(n.TEXTURE0+se);let Xe=Rt.getPrimaries(Rt.workingColorSpace),De=B.colorSpace===Fn?null:Rt.getPrimaries(B.colorSpace),Ie=B.colorSpace===Fn||Xe===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,B.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,B.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Ye=B.isCompressedTexture||B.image[0].isCompressedTexture,at=B.image[0]&&B.image[0].isDataTexture,ge=[];for(let Se=0;Se<6;Se++)!Ye&&!at?ge[Se]=P(B.image[Se],!1,!0,s.maxCubemapSize):ge[Se]=at?B.image[Se].image:B.image[Se],ge[Se]=Fe(B,ge[Se]);let ot=ge[0],Ze=b(ot)||o,lt=r.convert(B.format,B.colorSpace),Ke=r.convert(B.type),Ne=G(B.internalFormat,lt,Ke,B.colorSpace),ct=o&&B.isVideoTexture!==!0,tt=me.__version===void 0||ve===!0,St=I(B,ot,Ze);j(n.TEXTURE_CUBE_MAP,B,Ze);let mt;if(Ye){ct&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Ne,ot.width,ot.height);for(let Se=0;Se<6;Se++){mt=ge[Se].mipmaps;for(let Q=0;Q<mt.length;Q++){let Ge=mt[Q];B.format!==jn?lt!==null?ct?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Q,0,0,Ge.width,Ge.height,lt,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Q,Ne,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Q,0,0,Ge.width,Ge.height,lt,Ke,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Q,Ne,Ge.width,Ge.height,0,lt,Ke,Ge.data)}}}else{mt=B.mipmaps,ct&&tt&&(mt.length>0&&St++,t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Ne,ge[0].width,ge[0].height));for(let Se=0;Se<6;Se++)if(at){ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ge[Se].width,ge[Se].height,lt,Ke,ge[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ne,ge[Se].width,ge[Se].height,0,lt,Ke,ge[Se].data);for(let Q=0;Q<mt.length;Q++){let He=mt[Q].image[Se].image;ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Q+1,0,0,He.width,He.height,lt,Ke,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Q+1,Ne,He.width,He.height,0,lt,Ke,He.data)}}else{ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,lt,Ke,ge[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ne,lt,Ke,ge[Se]);for(let Q=0;Q<mt.length;Q++){let Ge=mt[Q];ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Q+1,0,0,lt,Ke,Ge.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Q+1,Ne,lt,Ke,Ge.image[Se])}}}E(B,Ze)&&R(n.TEXTURE_CUBE_MAP),me.__version=be.version,B.onUpdate&&B.onUpdate(B)}W.__version=B.version}function Me(W,B,se,ve,be,me){let Xe=r.convert(se.format,se.colorSpace),De=r.convert(se.type),Ie=G(se.internalFormat,Xe,De,se.colorSpace);if(!i.get(B).__hasExternalTextures){let at=Math.max(1,B.width>>me),ge=Math.max(1,B.height>>me);be===n.TEXTURE_3D||be===n.TEXTURE_2D_ARRAY?t.texImage3D(be,me,Ie,at,ge,B.depth,0,Xe,De,null):t.texImage2D(be,me,Ie,at,ge,0,Xe,De,null)}t.bindFramebuffer(n.FRAMEBUFFER,W),pe(B)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,be,i.get(se).__webglTexture,0,xe(B)):(be===n.TEXTURE_2D||be>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,be,i.get(se).__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(W,B,se){if(n.bindRenderbuffer(n.RENDERBUFFER,W),B.depthBuffer&&!B.stencilBuffer){let ve=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(se||pe(B)){let be=B.depthTexture;be&&be.isDepthTexture&&(be.type===Oi?ve=n.DEPTH_COMPONENT32F:be.type===Ni&&(ve=n.DEPTH_COMPONENT24));let me=xe(B);pe(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,ve,B.width,B.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,me,ve,B.width,B.height)}else n.renderbufferStorage(n.RENDERBUFFER,ve,B.width,B.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,W)}else if(B.depthBuffer&&B.stencilBuffer){let ve=xe(B);se&&pe(B)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,n.DEPTH24_STENCIL8,B.width,B.height):pe(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,n.DEPTH24_STENCIL8,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,W)}else{let ve=B.isWebGLMultipleRenderTargets===!0?B.texture:[B.texture];for(let be=0;be<ve.length;be++){let me=ve[be],Xe=r.convert(me.format,me.colorSpace),De=r.convert(me.type),Ie=G(me.internalFormat,Xe,De,me.colorSpace),Ye=xe(B);se&&pe(B)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Ie,B.width,B.height):pe(B)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye,Ie,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,B.width,B.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(W,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,W),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(B.depthTexture).__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)&&(B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0),F(B.depthTexture,0);let ve=i.get(B.depthTexture).__webglTexture,be=xe(B);if(B.depthTexture.format===Qi)pe(B)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else if(B.depthTexture.format===Bs)pe(B)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function we(W){let B=i.get(W),se=W.isWebGLCubeRenderTarget===!0;if(W.depthTexture&&!B.__autoAllocateDepthBuffer){if(se)throw new Error("target.depthTexture not supported in Cube render targets");qe(B.__webglFramebuffer,W)}else if(se){B.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer[ve]),B.__webglDepthbuffer[ve]=n.createRenderbuffer(),Ee(B.__webglDepthbuffer[ve],W,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer=n.createRenderbuffer(),Ee(B.__webglDepthbuffer,W,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(W,B,se){let ve=i.get(W);B!==void 0&&Me(ve.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),se!==void 0&&we(W)}function Z(W){let B=W.texture,se=i.get(W),ve=i.get(B);W.addEventListener("dispose",J),W.isWebGLMultipleRenderTargets!==!0&&(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=B.version,a.memory.textures++);let be=W.isWebGLCubeRenderTarget===!0,me=W.isWebGLMultipleRenderTargets===!0,Xe=b(W)||o;if(be){se.__webglFramebuffer=[];for(let De=0;De<6;De++)if(o&&B.mipmaps&&B.mipmaps.length>0){se.__webglFramebuffer[De]=[];for(let Ie=0;Ie<B.mipmaps.length;Ie++)se.__webglFramebuffer[De][Ie]=n.createFramebuffer()}else se.__webglFramebuffer[De]=n.createFramebuffer()}else{if(o&&B.mipmaps&&B.mipmaps.length>0){se.__webglFramebuffer=[];for(let De=0;De<B.mipmaps.length;De++)se.__webglFramebuffer[De]=n.createFramebuffer()}else se.__webglFramebuffer=n.createFramebuffer();if(me)if(s.drawBuffers){let De=W.texture;for(let Ie=0,Ye=De.length;Ie<Ye;Ie++){let at=i.get(De[Ie]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&W.samples>0&&pe(W)===!1){let De=me?B:[B];se.__webglMultisampledFramebuffer=n.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let Ie=0;Ie<De.length;Ie++){let Ye=De[Ie];se.__webglColorRenderbuffer[Ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,se.__webglColorRenderbuffer[Ie]);let at=r.convert(Ye.format,Ye.colorSpace),ge=r.convert(Ye.type),ot=G(Ye.internalFormat,at,ge,Ye.colorSpace,W.isXRRenderTarget===!0),Ze=xe(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,ot,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,se.__webglColorRenderbuffer[Ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(se.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(se.__webglDepthRenderbuffer,W,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),j(n.TEXTURE_CUBE_MAP,B,Xe);for(let De=0;De<6;De++)if(o&&B.mipmaps&&B.mipmaps.length>0)for(let Ie=0;Ie<B.mipmaps.length;Ie++)Me(se.__webglFramebuffer[De][Ie],W,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+De,Ie);else Me(se.__webglFramebuffer[De],W,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);E(B,Xe)&&R(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){let De=W.texture;for(let Ie=0,Ye=De.length;Ie<Ye;Ie++){let at=De[Ie],ge=i.get(at);t.bindTexture(n.TEXTURE_2D,ge.__webglTexture),j(n.TEXTURE_2D,at,Xe),Me(se.__webglFramebuffer,W,at,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,0),E(at,Xe)&&R(n.TEXTURE_2D)}t.unbindTexture()}else{let De=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(o?De=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(De,ve.__webglTexture),j(De,B,Xe),o&&B.mipmaps&&B.mipmaps.length>0)for(let Ie=0;Ie<B.mipmaps.length;Ie++)Me(se.__webglFramebuffer[Ie],W,B,n.COLOR_ATTACHMENT0,De,Ie);else Me(se.__webglFramebuffer,W,B,n.COLOR_ATTACHMENT0,De,0);E(B,Xe)&&R(De),t.unbindTexture()}W.depthBuffer&&we(W)}function Te(W){let B=b(W)||o,se=W.isWebGLMultipleRenderTargets===!0?W.texture:[W.texture];for(let ve=0,be=se.length;ve<be;ve++){let me=se[ve];if(E(me,B)){let Xe=W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,De=i.get(me).__webglTexture;t.bindTexture(Xe,De),R(Xe),t.unbindTexture()}}}function ue(W){if(o&&W.samples>0&&pe(W)===!1){let B=W.isWebGLMultipleRenderTargets?W.texture:[W.texture],se=W.width,ve=W.height,be=n.COLOR_BUFFER_BIT,me=[],Xe=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(W),Ie=W.isWebGLMultipleRenderTargets===!0;if(Ie)for(let Ye=0;Ye<B.length;Ye++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ye=0;Ye<B.length;Ye++){me.push(n.COLOR_ATTACHMENT0+Ye),W.depthBuffer&&me.push(Xe);let at=De.__ignoreDepthValues!==void 0?De.__ignoreDepthValues:!1;if(at===!1&&(W.depthBuffer&&(be|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&(be|=n.STENCIL_BUFFER_BIT)),Ie&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ye]),at===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Xe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Xe])),Ie){let ge=i.get(B[Ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ge,0)}n.blitFramebuffer(0,0,se,ve,0,0,se,ve,be,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ie)for(let Ye=0;Ye<B.length;Ye++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ye]);let at=i.get(B[Ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ye,n.TEXTURE_2D,at,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}}function xe(W){return Math.min(s.maxSamples,W.samples)}function pe(W){let B=i.get(W);return o&&W.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function Be(W){let B=a.render.frame;u.get(W)!==B&&(u.set(W,B),W.update())}function Fe(W,B){let se=W.colorSpace,ve=W.format,be=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||W.format===Yo||se!==Si&&se!==Fn&&(Rt.getTransfer(se)===Ot?o===!1?e.has("EXT_sRGB")===!0&&ve===jn?(W.format=Yo,W.minFilter=On,W.generateMipmaps=!1):B=ya.sRGBToLinear(B):(ve!==jn||be!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",se)),B}this.allocateTextureUnit=l,this.resetTextureUnits=de,this.setTexture2D=F,this.setTexture2DArray=$,this.setTexture3D=k,this.setTextureCube=M,this.rebindTextures=$e,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=pe}function yg(n,e,t){let i=t.isWebGL2;function s(r,a=Fn){let o,c=Rt.getTransfer(a);if(r===zi)return n.UNSIGNED_BYTE;if(r===Hh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Wh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===hf)return n.BYTE;if(r===uf)return n.SHORT;if(r===Il)return n.UNSIGNED_SHORT;if(r===Gh)return n.INT;if(r===Ni)return n.UNSIGNED_INT;if(r===Oi)return n.FLOAT;if(r===dr)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ff)return n.ALPHA;if(r===jn)return n.RGBA;if(r===df)return n.LUMINANCE;if(r===pf)return n.LUMINANCE_ALPHA;if(r===Qi)return n.DEPTH_COMPONENT;if(r===Bs)return n.DEPTH_STENCIL;if(r===Yo)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===mf)return n.RED;if(r===Xh)return n.RED_INTEGER;if(r===gf)return n.RG;if(r===qh)return n.RG_INTEGER;if(r===$h)return n.RGBA_INTEGER;if(r===lo||r===co||r===ho||r===uo)if(c===Ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===lo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===co)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ho)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===lo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===co)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ho)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===uo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===mc||r===gc||r===yc||r===_c)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===mc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===gc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_c)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===xc||r===vc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===xc)return c===Ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===vc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===bc||r===Mc||r===Sc||r===wc||r===Tc||r===Ec||r===Ac||r===Cc||r===Rc||r===Pc||r===kc||r===Lc||r===Ic||r===Uc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===bc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Mc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Sc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===wc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Tc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ec)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ac)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Cc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Pc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===kc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Lc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ic)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Uc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fo||r===Dc||r===Nc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===fo)return c===Ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Dc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Nc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===yf||r===Oc||r===Fc||r===Bc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===fo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Oc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Fc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Bc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ki?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var hl=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let P of e.hand.values()){let b=t.getJointPose(P,i),x=this._getHandJoint(h,P);b!==null&&(x.matrix.fromArray(b.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=b.radius),x.visible=b!==null}let u=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],g=u.position.distanceTo(m.position),y=.02,T=.005;h.inputState.pinching&&g>y+T?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=y-T&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ul=class extends Gi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,m=null,g=null,y=null,T=null,P=t.getContextAttributes(),b=null,x=null,E=[],R=[],G=new Ue,I=null,z=new Tn;z.layers.enable(1),z.viewport=new Xt;let V=new Tn;V.layers.enable(2),V.viewport=new Xt;let J=[z,V],U=new hl;U.layers.enable(1),U.layers.enable(2);let v=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=E[j];return ne===void 0&&(ne=new lr,E[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=E[j];return ne===void 0&&(ne=new lr,E[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=E[j];return ne===void 0&&(ne=new lr,E[j]=ne),ne.getHandSpace()};function Y(j){let ne=R.indexOf(j.inputSource);if(ne===-1)return;let le=E[ne];le!==void 0&&(le.update(j.inputSource,j.frame,h||a),le.dispatchEvent({type:j.type,data:j.inputSource}))}function de(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",de),s.removeEventListener("inputsourceschange",l);for(let j=0;j<E.length;j++){let ne=R[j];ne!==null&&(R[j]=null,E[j].disconnect(ne))}v=null,q=null,e.setRenderTarget(b),y=null,g=null,m=null,s=null,x=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(G.width,G.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return m},this.getFrame=function(){return T},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",de),s.addEventListener("inputsourceschange",l),P.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(G),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ne={antialias:s.renderState.layers===void 0?P.antialias:!0,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:r};y=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),x=new wi(y.framebufferWidth,y.framebufferHeight,{format:jn,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil})}else{let ne=null,le=null,_e=null;P.depth&&(_e=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=P.stencil?Bs:Qi,le=P.stencil?Ki:Ni);let Me={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};m=new XRWebGLBinding(s,t),g=m.createProjectionLayer(Me),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),x=new wi(g.textureWidth,g.textureHeight,{format:jn,type:zi,depthTexture:new Aa(g.textureWidth,g.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0});let Ee=e.properties.get(x);Ee.__ignoreDepthValues=g.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function l(j){for(let ne=0;ne<j.removed.length;ne++){let le=j.removed[ne],_e=R.indexOf(le);_e>=0&&(R[_e]=null,E[_e].disconnect(le))}for(let ne=0;ne<j.added.length;ne++){let le=j.added[ne],_e=R.indexOf(le);if(_e===-1){for(let Ee=0;Ee<E.length;Ee++)if(Ee>=R.length){R.push(le),_e=Ee;break}else if(R[Ee]===null){R[Ee]=le,_e=Ee;break}if(_e===-1)break}let Me=E[_e];Me&&Me.connect(le)}}let L=new ie,F=new ie;function $(j,ne,le){L.setFromMatrixPosition(ne.matrixWorld),F.setFromMatrixPosition(le.matrixWorld);let _e=L.distanceTo(F),Me=ne.projectionMatrix.elements,Ee=le.projectionMatrix.elements,qe=Me[14]/(Me[10]-1),we=Me[14]/(Me[10]+1),$e=(Me[9]+1)/Me[5],Z=(Me[9]-1)/Me[5],Te=(Me[8]-1)/Me[0],ue=(Ee[8]+1)/Ee[0],xe=qe*Te,pe=qe*ue,Be=_e/(-Te+ue),Fe=Be*-Te;ne.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Fe),j.translateZ(Be),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let W=qe+Be,B=we+Be,se=xe-Fe,ve=pe+(_e-Fe),be=$e*we/B*W,me=Z*we/B*W;j.projectionMatrix.makePerspective(se,ve,be,me,W,B),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function k(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;U.near=V.near=z.near=j.near,U.far=V.far=z.far=j.far,(v!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),v=U.near,q=U.far);let ne=j.parent,le=U.cameras;k(U,ne);for(let _e=0;_e<le.length;_e++)k(le[_e],ne);le.length===2?$(U,z,V):U.projectionMatrix.copy(z.projectionMatrix),M(j,U,ne)};function M(j,ne,le){le===null?j.matrix.copy(ne.matrixWorld):(j.matrix.copy(le.matrixWorld),j.matrix.invert(),j.matrix.multiply(ne.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=jo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(g===null&&y===null))return c},this.setFoveation=function(j){c=j,g!==null&&(g.fixedFoveation=j),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=j)};let A=null;function D(j,ne){if(u=ne.getViewerPose(h||a),T=ne,u!==null){let le=u.views;y!==null&&(e.setRenderTargetFramebuffer(x,y.framebuffer),e.setRenderTarget(x));let _e=!1;le.length!==U.cameras.length&&(U.cameras.length=0,_e=!0);for(let Me=0;Me<le.length;Me++){let Ee=le[Me],qe=null;if(y!==null)qe=y.getViewport(Ee);else{let $e=m.getViewSubImage(g,Ee);qe=$e.viewport,Me===0&&(e.setRenderTargetTextures(x,$e.colorTexture,g.ignoreDepthValues?void 0:$e.depthStencilTexture),e.setRenderTarget(x))}let we=J[Me];we===void 0&&(we=new Tn,we.layers.enable(Me),we.viewport=new Xt,J[Me]=we),we.matrix.fromArray(Ee.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ee.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(qe.x,qe.y,qe.width,qe.height),Me===0&&(U.matrix.copy(we.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),_e===!0&&U.cameras.push(we)}}for(let le=0;le<E.length;le++){let _e=R[le],Me=E[le];_e!==null&&Me!==void 0&&Me.update(_e,ne,h||a)}A&&A(j,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),T=null}let ee=new eu;ee.setAnimationLoop(D),this.setAnimationLoop=function(j){A=j},this.dispose=function(){}}};function xg(n,e){function t(b,x){b.matrixAutoUpdate===!0&&b.updateMatrix(),x.value.copy(b.matrix)}function i(b,x){x.color.getRGB(b.fogColor.value,Qh(n)),x.isFog?(b.fogNear.value=x.near,b.fogFar.value=x.far):x.isFogExp2&&(b.fogDensity.value=x.density)}function s(b,x,E,R,G){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(b,x):x.isMeshToonMaterial?(r(b,x),m(b,x)):x.isMeshPhongMaterial?(r(b,x),u(b,x)):x.isMeshStandardMaterial?(r(b,x),g(b,x),x.isMeshPhysicalMaterial&&y(b,x,G)):x.isMeshMatcapMaterial?(r(b,x),T(b,x)):x.isMeshDepthMaterial?r(b,x):x.isMeshDistanceMaterial?(r(b,x),P(b,x)):x.isMeshNormalMaterial?r(b,x):x.isLineBasicMaterial?(a(b,x),x.isLineDashedMaterial&&o(b,x)):x.isPointsMaterial?c(b,x,E,R):x.isSpriteMaterial?h(b,x):x.isShadowMaterial?(b.color.value.copy(x.color),b.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(b,x){b.opacity.value=x.opacity,x.color&&b.diffuse.value.copy(x.color),x.emissive&&b.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(b.map.value=x.map,t(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,t(x.alphaMap,b.alphaMapTransform)),x.bumpMap&&(b.bumpMap.value=x.bumpMap,t(x.bumpMap,b.bumpMapTransform),b.bumpScale.value=x.bumpScale,x.side===Cn&&(b.bumpScale.value*=-1)),x.normalMap&&(b.normalMap.value=x.normalMap,t(x.normalMap,b.normalMapTransform),b.normalScale.value.copy(x.normalScale),x.side===Cn&&b.normalScale.value.negate()),x.displacementMap&&(b.displacementMap.value=x.displacementMap,t(x.displacementMap,b.displacementMapTransform),b.displacementScale.value=x.displacementScale,b.displacementBias.value=x.displacementBias),x.emissiveMap&&(b.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,b.emissiveMapTransform)),x.specularMap&&(b.specularMap.value=x.specularMap,t(x.specularMap,b.specularMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest);let E=e.get(x).envMap;if(E&&(b.envMap.value=E,b.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=x.reflectivity,b.ior.value=x.ior,b.refractionRatio.value=x.refractionRatio),x.lightMap){b.lightMap.value=x.lightMap;let R=n._useLegacyLights===!0?Math.PI:1;b.lightMapIntensity.value=x.lightMapIntensity*R,t(x.lightMap,b.lightMapTransform)}x.aoMap&&(b.aoMap.value=x.aoMap,b.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,b.aoMapTransform))}function a(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,x.map&&(b.map.value=x.map,t(x.map,b.mapTransform))}function o(b,x){b.dashSize.value=x.dashSize,b.totalSize.value=x.dashSize+x.gapSize,b.scale.value=x.scale}function c(b,x,E,R){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.size.value=x.size*E,b.scale.value=R*.5,x.map&&(b.map.value=x.map,t(x.map,b.uvTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,t(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function h(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.rotation.value=x.rotation,x.map&&(b.map.value=x.map,t(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,t(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function u(b,x){b.specular.value.copy(x.specular),b.shininess.value=Math.max(x.shininess,1e-4)}function m(b,x){x.gradientMap&&(b.gradientMap.value=x.gradientMap)}function g(b,x){b.metalness.value=x.metalness,x.metalnessMap&&(b.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,b.metalnessMapTransform)),b.roughness.value=x.roughness,x.roughnessMap&&(b.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,b.roughnessMapTransform)),e.get(x).envMap&&(b.envMapIntensity.value=x.envMapIntensity)}function y(b,x,E){b.ior.value=x.ior,x.sheen>0&&(b.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),b.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(b.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,b.sheenColorMapTransform)),x.sheenRoughnessMap&&(b.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,b.sheenRoughnessMapTransform))),x.clearcoat>0&&(b.clearcoat.value=x.clearcoat,b.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(b.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,b.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(b.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Cn&&b.clearcoatNormalScale.value.negate())),x.iridescence>0&&(b.iridescence.value=x.iridescence,b.iridescenceIOR.value=x.iridescenceIOR,b.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(b.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,b.iridescenceMapTransform)),x.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),x.transmission>0&&(b.transmission.value=x.transmission,b.transmissionSamplerMap.value=E.texture,b.transmissionSamplerSize.value.set(E.width,E.height),x.transmissionMap&&(b.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,b.transmissionMapTransform)),b.thickness.value=x.thickness,x.thicknessMap&&(b.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=x.attenuationDistance,b.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(b.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(b.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=x.specularIntensity,b.specularColor.value.copy(x.specularColor),x.specularColorMap&&(b.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,b.specularColorMapTransform)),x.specularIntensityMap&&(b.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,b.specularIntensityMapTransform))}function T(b,x){x.matcap&&(b.matcap.value=x.matcap)}function P(b,x){let E=e.get(x).light;b.referencePosition.value.setFromMatrixPosition(E.matrixWorld),b.nearDistance.value=E.shadow.camera.near,b.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vg(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,R){let G=R.program;i.uniformBlockBinding(E,G)}function h(E,R){let G=s[E.id];G===void 0&&(T(E),G=u(E),s[E.id]=G,E.addEventListener("dispose",b));let I=R.program;i.updateUBOMapping(E,I);let z=e.render.frame;r[E.id]!==z&&(g(E),r[E.id]=z)}function u(E){let R=m();E.__bindingPointIndex=R;let G=n.createBuffer(),I=E.__size,z=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,G),n.bufferData(n.UNIFORM_BUFFER,I,z),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,G),G}function m(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(E){let R=s[E.id],G=E.uniforms,I=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let z=0,V=G.length;z<V;z++){let J=Array.isArray(G[z])?G[z]:[G[z]];for(let U=0,v=J.length;U<v;U++){let q=J[U];if(y(q,z,U,I)===!0){let Y=q.__offset,de=Array.isArray(q.value)?q.value:[q.value],l=0;for(let L=0;L<de.length;L++){let F=de[L],$=P(F);typeof F=="number"||typeof F=="boolean"?(q.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,Y+l,q.__data)):F.isMatrix3?(q.__data[0]=F.elements[0],q.__data[1]=F.elements[1],q.__data[2]=F.elements[2],q.__data[3]=0,q.__data[4]=F.elements[3],q.__data[5]=F.elements[4],q.__data[6]=F.elements[5],q.__data[7]=0,q.__data[8]=F.elements[6],q.__data[9]=F.elements[7],q.__data[10]=F.elements[8],q.__data[11]=0):(F.toArray(q.__data,l),l+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,q.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function y(E,R,G,I){let z=E.value,V=R+"_"+G;if(I[V]===void 0)return typeof z=="number"||typeof z=="boolean"?I[V]=z:I[V]=z.clone(),!0;{let J=I[V];if(typeof z=="number"||typeof z=="boolean"){if(J!==z)return I[V]=z,!0}else if(J.equals(z)===!1)return J.copy(z),!0}return!1}function T(E){let R=E.uniforms,G=0,I=16;for(let V=0,J=R.length;V<J;V++){let U=Array.isArray(R[V])?R[V]:[R[V]];for(let v=0,q=U.length;v<q;v++){let Y=U[v],de=Array.isArray(Y.value)?Y.value:[Y.value];for(let l=0,L=de.length;l<L;l++){let F=de[l],$=P(F),k=G%I;k!==0&&I-k<$.boundary&&(G+=I-k),Y.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=G,G+=$.storage}}}let z=G%I;return z>0&&(G+=I-z),E.__size=G,E.__cache={},this}function P(E){let R={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(R.boundary=4,R.storage=4):E.isVector2?(R.boundary=8,R.storage=8):E.isVector3||E.isColor?(R.boundary=16,R.storage=12):E.isVector4?(R.boundary=16,R.storage=16):E.isMatrix3?(R.boundary=48,R.storage=48):E.isMatrix4?(R.boundary=64,R.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),R}function b(E){let R=E.target;R.removeEventListener("dispose",b);let G=a.indexOf(R.__bindingPointIndex);a.splice(G,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function x(){for(let E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:h,dispose:x}}var gr=class{constructor(e={}){let{canvas:t=Rf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1}=e;this.isWebGLRenderer=!0;let g;i!==null?g=i.getContextAttributes().alpha:g=a;let y=new Uint32Array(4),T=new Int32Array(4),P=null,b=null,x=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this._useLegacyLights=!1,this.toneMapping=Bi,this.toneMappingExposure=1;let R=this,G=!1,I=0,z=0,V=null,J=-1,U=null,v=new Xt,q=new Xt,Y=null,de=new Qe(0),l=0,L=t.width,F=t.height,$=1,k=null,M=null,A=new Xt(0,0,L,F),D=new Xt(0,0,L,F),ee=!1,j=new mr,ne=!1,le=!1,_e=null,Me=new $t,Ee=new Ue,qe=new ie,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $e(){return V===null?$:1}let Z=i;function Te(H,oe){for(let he=0;he<H.length;he++){let fe=H[he],ae=t.getContext(fe,oe);if(ae!==null)return ae}return null}try{let H={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Q,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),Z===null){let oe=["webgl2","webgl","experimental-webgl"];if(R.isWebGL1Renderer===!0&&oe.shift(),Z=Te(oe,H),Z===null)throw Te(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Z.getShaderPrecisionFormat===void 0&&(Z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let ue,xe,pe,Be,Fe,W,B,se,ve,be,me,Xe,De,Ie,Ye,at,ge,ot,Ze,lt,Ke,Ne,ct,tt;function St(){ue=new Bm(Z),xe=new Im(Z,ue,e),ue.init(xe),Ne=new yg(Z,ue,xe),pe=new mg(Z,ue,xe),Be=new Gm(Z),Fe=new ig,W=new gg(Z,ue,pe,Fe,xe,Ne,Be),B=new Dm(R),se=new Fm(R),ve=new Zf(Z,xe),ct=new km(Z,ue,ve,xe),be=new zm(Z,ve,Be,ct),me=new qm(Z,be,ve,Be),Ze=new Xm(Z,xe,W),at=new Um(Fe),Xe=new ng(R,B,se,ue,xe,ct,at),De=new xg(R,Fe),Ie=new rg,Ye=new ug(ue,xe),ot=new Pm(R,B,se,pe,me,g,c),ge=new pg(R,me,xe),tt=new vg(Z,Be,xe,pe),lt=new Lm(Z,ue,Be,xe),Ke=new Vm(Z,ue,Be,xe),Be.programs=Xe.programs,R.capabilities=xe,R.extensions=ue,R.properties=Fe,R.renderLists=Ie,R.shadowMap=ge,R.state=pe,R.info=Be}St();let mt=new ul(R,Z);this.xr=mt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let H=ue.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=ue.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(H){H!==void 0&&($=H,this.setSize(L,F,!1))},this.getSize=function(H){return H.set(L,F)},this.setSize=function(H,oe,he=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=H,F=oe,t.width=Math.floor(H*$),t.height=Math.floor(oe*$),he===!0&&(t.style.width=H+"px",t.style.height=oe+"px"),this.setViewport(0,0,H,oe)},this.getDrawingBufferSize=function(H){return H.set(L*$,F*$).floor()},this.setDrawingBufferSize=function(H,oe,he){L=H,F=oe,$=he,t.width=Math.floor(H*he),t.height=Math.floor(oe*he),this.setViewport(0,0,H,oe)},this.getCurrentViewport=function(H){return H.copy(v)},this.getViewport=function(H){return H.copy(A)},this.setViewport=function(H,oe,he,fe){H.isVector4?A.set(H.x,H.y,H.z,H.w):A.set(H,oe,he,fe),pe.viewport(v.copy(A).multiplyScalar($).floor())},this.getScissor=function(H){return H.copy(D)},this.setScissor=function(H,oe,he,fe){H.isVector4?D.set(H.x,H.y,H.z,H.w):D.set(H,oe,he,fe),pe.scissor(q.copy(D).multiplyScalar($).floor())},this.getScissorTest=function(){return ee},this.setScissorTest=function(H){pe.setScissorTest(ee=H)},this.setOpaqueSort=function(H){k=H},this.setTransparentSort=function(H){M=H},this.getClearColor=function(H){return H.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(H=!0,oe=!0,he=!0){let fe=0;if(H){let ae=!1;if(V!==null){let We=V.texture.format;ae=We===$h||We===qh||We===Xh}if(ae){let We=V.texture.type,Le=We===zi||We===Ni||We===Il||We===Ki||We===Hh||We===Wh,st=ot.getClearColor(),Je=ot.getClearAlpha(),ut=st.r,ft=st.g,pt=st.b;Le?(y[0]=ut,y[1]=ft,y[2]=pt,y[3]=Je,Z.clearBufferuiv(Z.COLOR,0,y)):(T[0]=ut,T[1]=ft,T[2]=pt,T[3]=Je,Z.clearBufferiv(Z.COLOR,0,T))}else fe|=Z.COLOR_BUFFER_BIT}oe&&(fe|=Z.DEPTH_BUFFER_BIT),he&&(fe|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Q,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Ie.dispose(),Ye.dispose(),Fe.dispose(),B.dispose(),se.dispose(),me.dispose(),ct.dispose(),tt.dispose(),Xe.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Jt),mt.removeEventListener("sessionend",it),_e&&(_e.dispose(),_e=null),Bt.stop()};function Se(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function Q(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let H=Be.autoReset,oe=ge.enabled,he=ge.autoUpdate,fe=ge.needsUpdate,ae=ge.type;St(),Be.autoReset=H,ge.enabled=oe,ge.autoUpdate=he,ge.needsUpdate=fe,ge.type=ae}function Ge(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function He(H){let oe=H.target;oe.removeEventListener("dispose",He),nt(oe)}function nt(H){ze(H),Fe.remove(H)}function ze(H){let oe=Fe.get(H).programs;oe!==void 0&&(oe.forEach(function(he){Xe.releaseProgram(he)}),H.isShaderMaterial&&Xe.releaseShaderCache(H))}this.renderBufferDirect=function(H,oe,he,fe,ae,We){oe===null&&(oe=we);let Le=ae.isMesh&&ae.matrixWorld.determinant()<0,st=yn(H,oe,he,fe,ae);pe.setMaterial(fe,Le);let Je=he.index,ut=1;if(fe.wireframe===!0){if(Je=be.getWireframeAttribute(he),Je===void 0)return;ut=2}let ft=he.drawRange,pt=he.attributes.position,It=ft.start*ut,tn=(ft.start+ft.count)*ut;We!==null&&(It=Math.max(It,We.start*ut),tn=Math.min(tn,(We.start+We.count)*ut)),Je!==null?(It=Math.max(It,0),tn=Math.min(tn,Je.count)):pt!=null&&(It=Math.max(It,0),tn=Math.min(tn,pt.count));let zt=tn-It;if(zt<0||zt===1/0)return;ct.setup(ae,fe,st,he,Je);let _n,Ct=lt;if(Je!==null&&(_n=ve.get(Je),Ct=Ke,Ct.setIndex(_n)),ae.isMesh)fe.wireframe===!0?(pe.setLineWidth(fe.wireframeLinewidth*$e()),Ct.setMode(Z.LINES)):Ct.setMode(Z.TRIANGLES);else if(ae.isLine){let yt=fe.linewidth;yt===void 0&&(yt=1),pe.setLineWidth(yt*$e()),ae.isLineSegments?Ct.setMode(Z.LINES):ae.isLineLoop?Ct.setMode(Z.LINE_LOOP):Ct.setMode(Z.LINE_STRIP)}else ae.isPoints?Ct.setMode(Z.POINTS):ae.isSprite&&Ct.setMode(Z.TRIANGLES);if(ae.isBatchedMesh)Ct.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)Ct.renderInstances(It,zt,ae.count);else if(he.isInstancedBufferGeometry){let yt=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Ri=Math.min(he.instanceCount,yt);Ct.renderInstances(It,zt,Ri)}else Ct.render(It,zt)};function gt(H,oe,he){H.transparent===!0&&H.side===bi&&H.forceSinglePass===!1?(H.side=Cn,H.needsUpdate=!0,ni(H,oe,he),H.side=Vi,H.needsUpdate=!0,ni(H,oe,he),H.side=bi):ni(H,oe,he)}this.compile=function(H,oe,he=null){he===null&&(he=H),b=Ye.get(he),b.init(),E.push(b),he.traverseVisible(function(ae){ae.isLight&&ae.layers.test(oe.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),H!==he&&H.traverseVisible(function(ae){ae.isLight&&ae.layers.test(oe.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),b.setupLights(R._useLegacyLights);let fe=new Set;return H.traverse(function(ae){let We=ae.material;if(We)if(Array.isArray(We))for(let Le=0;Le<We.length;Le++){let st=We[Le];gt(st,he,ae),fe.add(st)}else gt(We,he,ae),fe.add(We)}),E.pop(),b=null,fe},this.compileAsync=function(H,oe,he=null){let fe=this.compile(H,oe,he);return new Promise(ae=>{function We(){if(fe.forEach(function(Le){Fe.get(Le).currentProgram.isReady()&&fe.delete(Le)}),fe.size===0){ae(H);return}setTimeout(We,10)}ue.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let dt=null;function Lt(H){dt&&dt(H)}function Jt(){Bt.stop()}function it(){Bt.start()}let Bt=new eu;Bt.setAnimationLoop(Lt),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(H){dt=H,mt.setAnimationLoop(H),H===null?Bt.stop():Bt.start()},mt.addEventListener("sessionstart",Jt),mt.addEventListener("sessionend",it),this.render=function(H,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(oe),oe=mt.getCamera()),H.isScene===!0&&H.onBeforeRender(R,H,oe,V),b=Ye.get(H,E.length),b.init(),E.push(b),Me.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),j.setFromProjectionMatrix(Me),le=this.localClippingEnabled,ne=at.init(this.clippingPlanes,le),P=Ie.get(H,x.length),P.init(),x.push(P),Sn(H,oe,0,R.sortObjects),P.finish(),R.sortObjects===!0&&P.sort(k,M),this.info.render.frame++,ne===!0&&at.beginShadows();let he=b.state.shadowsArray;if(ge.render(he,H,oe),ne===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset(),ot.render(P,H),b.setupLights(R._useLegacyLights),oe.isArrayCamera){let fe=oe.cameras;for(let ae=0,We=fe.length;ae<We;ae++){let Le=fe[ae];zn(P,H,Le,Le.viewport)}}else zn(P,H,oe);V!==null&&(W.updateMultisampleRenderTarget(V),W.updateRenderTargetMipmap(V)),H.isScene===!0&&H.onAfterRender(R,H,oe),ct.resetDefaultState(),J=-1,U=null,E.pop(),E.length>0?b=E[E.length-1]:b=null,x.pop(),x.length>0?P=x[x.length-1]:P=null};function Sn(H,oe,he,fe){if(H.visible===!1)return;if(H.layers.test(oe.layers)){if(H.isGroup)he=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(oe);else if(H.isLight)b.pushLight(H),H.castShadow&&b.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||j.intersectsSprite(H)){fe&&qe.setFromMatrixPosition(H.matrixWorld).applyMatrix4(Me);let Le=me.update(H),st=H.material;st.visible&&P.push(H,Le,st,he,qe.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||j.intersectsObject(H))){let Le=me.update(H),st=H.material;if(fe&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),qe.copy(H.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),qe.copy(Le.boundingSphere.center)),qe.applyMatrix4(H.matrixWorld).applyMatrix4(Me)),Array.isArray(st)){let Je=Le.groups;for(let ut=0,ft=Je.length;ut<ft;ut++){let pt=Je[ut],It=st[pt.materialIndex];It&&It.visible&&P.push(H,Le,It,he,qe.z,pt)}}else st.visible&&P.push(H,Le,st,he,qe.z,null)}}let We=H.children;for(let Le=0,st=We.length;Le<st;Le++)Sn(We[Le],oe,he,fe)}function zn(H,oe,he,fe){let ae=H.opaque,We=H.transmissive,Le=H.transparent;b.setupLightsView(he),ne===!0&&at.setGlobalState(R.clippingPlanes,he),We.length>0&&fi(ae,We,oe,he),fe&&pe.viewport(v.copy(fe)),ae.length>0&&Dt(ae,oe,he),We.length>0&&Dt(We,oe,he),Le.length>0&&Dt(Le,oe,he),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function fi(H,oe,he,fe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;let We=xe.isWebGL2;_e===null&&(_e=new wi(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")?dr:zi,minFilter:fr,samples:We?4:0})),R.getDrawingBufferSize(Ee),We?_e.setSize(Ee.x,Ee.y):_e.setSize(Zo(Ee.x),Zo(Ee.y));let Le=R.getRenderTarget();R.setRenderTarget(_e),R.getClearColor(de),l=R.getClearAlpha(),l<1&&R.setClearColor(16777215,.5),R.clear();let st=R.toneMapping;R.toneMapping=Bi,Dt(H,he,fe),W.updateMultisampleRenderTarget(_e),W.updateRenderTargetMipmap(_e);let Je=!1;for(let ut=0,ft=oe.length;ut<ft;ut++){let pt=oe[ut],It=pt.object,tn=pt.geometry,zt=pt.material,_n=pt.group;if(zt.side===bi&&It.layers.test(fe.layers)){let Ct=zt.side;zt.side=Cn,zt.needsUpdate=!0,di(It,he,fe,tn,zt,_n),zt.side=Ct,zt.needsUpdate=!0,Je=!0}}Je===!0&&(W.updateMultisampleRenderTarget(_e),W.updateRenderTargetMipmap(_e)),R.setRenderTarget(Le),R.setClearColor(de,l),R.toneMapping=st}function Dt(H,oe,he){let fe=oe.isScene===!0?oe.overrideMaterial:null;for(let ae=0,We=H.length;ae<We;ae++){let Le=H[ae],st=Le.object,Je=Le.geometry,ut=fe===null?Le.material:fe,ft=Le.group;st.layers.test(he.layers)&&di(st,oe,he,Je,ut,ft)}}function di(H,oe,he,fe,ae,We){H.onBeforeRender(R,oe,he,fe,ae,We),H.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),ae.onBeforeRender(R,oe,he,fe,H,We),ae.transparent===!0&&ae.side===bi&&ae.forceSinglePass===!1?(ae.side=Cn,ae.needsUpdate=!0,R.renderBufferDirect(he,oe,fe,ae,H,We),ae.side=Vi,ae.needsUpdate=!0,R.renderBufferDirect(he,oe,fe,ae,H,We),ae.side=bi):R.renderBufferDirect(he,oe,fe,ae,H,We),H.onAfterRender(R,oe,he,fe,ae,We)}function ni(H,oe,he){oe.isScene!==!0&&(oe=we);let fe=Fe.get(H),ae=b.state.lights,We=b.state.shadowsArray,Le=ae.state.version,st=Xe.getParameters(H,ae.state,We,oe,he),Je=Xe.getProgramCacheKey(st),ut=fe.programs;fe.environment=H.isMeshStandardMaterial?oe.environment:null,fe.fog=oe.fog,fe.envMap=(H.isMeshStandardMaterial?se:B).get(H.envMap||fe.environment),ut===void 0&&(H.addEventListener("dispose",He),ut=new Map,fe.programs=ut);let ft=ut.get(Je);if(ft!==void 0){if(fe.currentProgram===ft&&fe.lightsStateVersion===Le)return Vn(H,st),ft}else st.uniforms=Xe.getUniforms(H),H.onBuild(he,st,R),H.onBeforeCompile(st,R),ft=Xe.acquireProgram(st,Je),ut.set(Je,ft),fe.uniforms=st.uniforms;let pt=fe.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(pt.clippingPlanes=at.uniform),Vn(H,st),fe.needsLights=pi(H),fe.lightsStateVersion=Le,fe.needsLights&&(pt.ambientLightColor.value=ae.state.ambient,pt.lightProbe.value=ae.state.probe,pt.directionalLights.value=ae.state.directional,pt.directionalLightShadows.value=ae.state.directionalShadow,pt.spotLights.value=ae.state.spot,pt.spotLightShadows.value=ae.state.spotShadow,pt.rectAreaLights.value=ae.state.rectArea,pt.ltc_1.value=ae.state.rectAreaLTC1,pt.ltc_2.value=ae.state.rectAreaLTC2,pt.pointLights.value=ae.state.point,pt.pointLightShadows.value=ae.state.pointShadow,pt.hemisphereLights.value=ae.state.hemi,pt.directionalShadowMap.value=ae.state.directionalShadowMap,pt.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,pt.spotShadowMap.value=ae.state.spotShadowMap,pt.spotLightMatrix.value=ae.state.spotLightMatrix,pt.spotLightMap.value=ae.state.spotLightMap,pt.pointShadowMap.value=ae.state.pointShadowMap,pt.pointShadowMatrix.value=ae.state.pointShadowMatrix),fe.currentProgram=ft,fe.uniformsList=null,ft}function Dn(H){if(H.uniformsList===null){let oe=H.currentProgram.getUniforms();H.uniformsList=Ns.seqWithValue(oe.seq,H.uniforms)}return H.uniformsList}function Vn(H,oe){let he=Fe.get(H);he.outputColorSpace=oe.outputColorSpace,he.batching=oe.batching,he.instancing=oe.instancing,he.instancingColor=oe.instancingColor,he.skinning=oe.skinning,he.morphTargets=oe.morphTargets,he.morphNormals=oe.morphNormals,he.morphColors=oe.morphColors,he.morphTargetsCount=oe.morphTargetsCount,he.numClippingPlanes=oe.numClippingPlanes,he.numIntersection=oe.numClipIntersection,he.vertexAlphas=oe.vertexAlphas,he.vertexTangents=oe.vertexTangents,he.toneMapping=oe.toneMapping}function yn(H,oe,he,fe,ae){oe.isScene!==!0&&(oe=we),W.resetTextureUnits();let We=oe.fog,Le=fe.isMeshStandardMaterial?oe.environment:null,st=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Si,Je=(fe.isMeshStandardMaterial?se:B).get(fe.envMap||Le),ut=fe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,ft=!!he.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),pt=!!he.morphAttributes.position,It=!!he.morphAttributes.normal,tn=!!he.morphAttributes.color,zt=Bi;fe.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(zt=R.toneMapping);let _n=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Ct=_n!==void 0?_n.length:0,yt=Fe.get(fe),Ri=b.state.lights;if(ne===!0&&(le===!0||H!==U)){let f=H===U&&fe.id===J;at.setState(fe,H,f)}let Ut=!1;fe.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==Ri.state.version||yt.outputColorSpace!==st||ae.isBatchedMesh&&yt.batching===!1||!ae.isBatchedMesh&&yt.batching===!0||ae.isInstancedMesh&&yt.instancing===!1||!ae.isInstancedMesh&&yt.instancing===!0||ae.isSkinnedMesh&&yt.skinning===!1||!ae.isSkinnedMesh&&yt.skinning===!0||ae.isInstancedMesh&&yt.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&yt.instancingColor===!1&&ae.instanceColor!==null||yt.envMap!==Je||fe.fog===!0&&yt.fog!==We||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==at.numPlanes||yt.numIntersection!==at.numIntersection)||yt.vertexAlphas!==ut||yt.vertexTangents!==ft||yt.morphTargets!==pt||yt.morphNormals!==It||yt.morphColors!==tn||yt.toneMapping!==zt||xe.isWebGL2===!0&&yt.morphTargetsCount!==Ct)&&(Ut=!0):(Ut=!0,yt.__version=fe.version);let an=yt.currentProgram;Ut===!0&&(an=ni(fe,oe,ae));let Hn=!1,En=!1,ii=!1,Kt=an.getUniforms(),d=yt.uniforms;if(pe.useProgram(an.program)&&(Hn=!0,En=!0,ii=!0),fe.id!==J&&(J=fe.id,En=!0),Hn||U!==H){Kt.setValue(Z,"projectionMatrix",H.projectionMatrix),Kt.setValue(Z,"viewMatrix",H.matrixWorldInverse);let f=Kt.map.cameraPosition;f!==void 0&&f.setValue(Z,qe.setFromMatrixPosition(H.matrixWorld)),xe.logarithmicDepthBuffer&&Kt.setValue(Z,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Kt.setValue(Z,"isOrthographic",H.isOrthographicCamera===!0),U!==H&&(U=H,En=!0,ii=!0)}if(ae.isSkinnedMesh){Kt.setOptional(Z,ae,"bindMatrix"),Kt.setOptional(Z,ae,"bindMatrixInverse");let f=ae.skeleton;f&&(xe.floatVertexTextures?(f.boneTexture===null&&f.computeBoneTexture(),Kt.setValue(Z,"boneTexture",f.boneTexture,W)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ae.isBatchedMesh&&(Kt.setOptional(Z,ae,"batchingTexture"),Kt.setValue(Z,"batchingTexture",ae._matricesTexture,W));let w=he.morphAttributes;if((w.position!==void 0||w.normal!==void 0||w.color!==void 0&&xe.isWebGL2===!0)&&Ze.update(ae,he,an),(En||yt.receiveShadow!==ae.receiveShadow)&&(yt.receiveShadow=ae.receiveShadow,Kt.setValue(Z,"receiveShadow",ae.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(d.envMap.value=Je,d.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),En&&(Kt.setValue(Z,"toneMappingExposure",R.toneMappingExposure),yt.needsLights&&Gn(d,ii),We&&fe.fog===!0&&De.refreshFogUniforms(d,We),De.refreshMaterialUniforms(d,fe,$,F,_e),Ns.upload(Z,Dn(yt),d,W)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Ns.upload(Z,Dn(yt),d,W),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Kt.setValue(Z,"center",ae.center),Kt.setValue(Z,"modelViewMatrix",ae.modelViewMatrix),Kt.setValue(Z,"normalMatrix",ae.normalMatrix),Kt.setValue(Z,"modelMatrix",ae.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let f=fe.uniformsGroups;for(let S=0,N=f.length;S<N;S++)if(xe.isWebGL2){let p=f[S];tt.update(p,an),tt.bind(p,an)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return an}function Gn(H,oe){H.ambientLightColor.needsUpdate=oe,H.lightProbe.needsUpdate=oe,H.directionalLights.needsUpdate=oe,H.directionalLightShadows.needsUpdate=oe,H.pointLights.needsUpdate=oe,H.pointLightShadows.needsUpdate=oe,H.spotLights.needsUpdate=oe,H.spotLightShadows.needsUpdate=oe,H.rectAreaLights.needsUpdate=oe,H.hemisphereLights.needsUpdate=oe}function pi(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(H,oe,he){Fe.get(H.texture).__webglTexture=oe,Fe.get(H.depthTexture).__webglTexture=he;let fe=Fe.get(H);fe.__hasExternalTextures=!0,fe.__hasExternalTextures&&(fe.__autoAllocateDepthBuffer=he===void 0,fe.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),fe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(H,oe){let he=Fe.get(H);he.__webglFramebuffer=oe,he.__useDefaultFramebuffer=oe===void 0},this.setRenderTarget=function(H,oe=0,he=0){V=H,I=oe,z=he;let fe=!0,ae=null,We=!1,Le=!1;if(H){let Je=Fe.get(H);Je.__useDefaultFramebuffer!==void 0?(pe.bindFramebuffer(Z.FRAMEBUFFER,null),fe=!1):Je.__webglFramebuffer===void 0?W.setupRenderTarget(H):Je.__hasExternalTextures&&W.rebindTextures(H,Fe.get(H.texture).__webglTexture,Fe.get(H.depthTexture).__webglTexture);let ut=H.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Le=!0);let ft=Fe.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(ft[oe])?ae=ft[oe][he]:ae=ft[oe],We=!0):xe.isWebGL2&&H.samples>0&&W.useMultisampledRTT(H)===!1?ae=Fe.get(H).__webglMultisampledFramebuffer:Array.isArray(ft)?ae=ft[he]:ae=ft,v.copy(H.viewport),q.copy(H.scissor),Y=H.scissorTest}else v.copy(A).multiplyScalar($).floor(),q.copy(D).multiplyScalar($).floor(),Y=ee;if(pe.bindFramebuffer(Z.FRAMEBUFFER,ae)&&xe.drawBuffers&&fe&&pe.drawBuffers(H,ae),pe.viewport(v),pe.scissor(q),pe.setScissorTest(Y),We){let Je=Fe.get(H.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Je.__webglTexture,he)}else if(Le){let Je=Fe.get(H.texture),ut=oe||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Je.__webglTexture,he||0,ut)}J=-1},this.readRenderTargetPixels=function(H,oe,he,fe,ae,We,Le){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=Fe.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Le!==void 0&&(st=st[Le]),st){pe.bindFramebuffer(Z.FRAMEBUFFER,st);try{let Je=H.texture,ut=Je.format,ft=Je.type;if(ut!==jn&&Ne.convert(ut)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let pt=ft===dr&&(ue.has("EXT_color_buffer_half_float")||xe.isWebGL2&&ue.has("EXT_color_buffer_float"));if(ft!==zi&&Ne.convert(ft)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ft===Oi&&(xe.isWebGL2||ue.has("OES_texture_float")||ue.has("WEBGL_color_buffer_float")))&&!pt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=H.width-fe&&he>=0&&he<=H.height-ae&&Z.readPixels(oe,he,fe,ae,Ne.convert(ut),Ne.convert(ft),We)}finally{let Je=V!==null?Fe.get(V).__webglFramebuffer:null;pe.bindFramebuffer(Z.FRAMEBUFFER,Je)}}},this.copyFramebufferToTexture=function(H,oe,he=0){let fe=Math.pow(2,-he),ae=Math.floor(oe.image.width*fe),We=Math.floor(oe.image.height*fe);W.setTexture2D(oe,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,he,0,0,H.x,H.y,ae,We),pe.unbindTexture()},this.copyTextureToTexture=function(H,oe,he,fe=0){let ae=oe.image.width,We=oe.image.height,Le=Ne.convert(he.format),st=Ne.convert(he.type);W.setTexture2D(he,0),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,he.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,he.unpackAlignment),oe.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,fe,H.x,H.y,ae,We,Le,st,oe.image.data):oe.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,fe,H.x,H.y,oe.mipmaps[0].width,oe.mipmaps[0].height,Le,oe.mipmaps[0].data):Z.texSubImage2D(Z.TEXTURE_2D,fe,H.x,H.y,Le,st,oe.image),fe===0&&he.generateMipmaps&&Z.generateMipmap(Z.TEXTURE_2D),pe.unbindTexture()},this.copyTextureToTexture3D=function(H,oe,he,fe,ae=0){if(R.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let We=H.max.x-H.min.x+1,Le=H.max.y-H.min.y+1,st=H.max.z-H.min.z+1,Je=Ne.convert(fe.format),ut=Ne.convert(fe.type),ft;if(fe.isData3DTexture)W.setTexture3D(fe,0),ft=Z.TEXTURE_3D;else if(fe.isDataArrayTexture||fe.isCompressedArrayTexture)W.setTexture2DArray(fe,0),ft=Z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,fe.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,fe.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,fe.unpackAlignment);let pt=Z.getParameter(Z.UNPACK_ROW_LENGTH),It=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),tn=Z.getParameter(Z.UNPACK_SKIP_PIXELS),zt=Z.getParameter(Z.UNPACK_SKIP_ROWS),_n=Z.getParameter(Z.UNPACK_SKIP_IMAGES),Ct=he.isCompressedTexture?he.mipmaps[ae]:he.image;Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Ct.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ct.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,H.min.x),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,H.min.y),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,H.min.z),he.isDataTexture||he.isData3DTexture?Z.texSubImage3D(ft,ae,oe.x,oe.y,oe.z,We,Le,st,Je,ut,Ct.data):he.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Z.compressedTexSubImage3D(ft,ae,oe.x,oe.y,oe.z,We,Le,st,Je,Ct.data)):Z.texSubImage3D(ft,ae,oe.x,oe.y,oe.z,We,Le,st,Je,ut,Ct),Z.pixelStorei(Z.UNPACK_ROW_LENGTH,pt),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,It),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,tn),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,zt),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,_n),ae===0&&fe.generateMipmaps&&Z.generateMipmap(ft),pe.unbindTexture()},this.initTexture=function(H){H.isCubeTexture?W.setTextureCube(H,0):H.isData3DTexture?W.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?W.setTexture2DArray(H,0):W.setTexture2D(H,0),pe.unbindTexture()},this.resetState=function(){I=0,z=0,V=null,pe.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Dl?"display-p3":"srgb",t.unpackColorSpace=Rt.workingColorSpace===Wa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Wt?es:jh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===es?Wt:Si}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},fl=class extends gr{};fl.prototype.isWebGL1Renderer=!0;var yr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Ca=class extends bn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new $t,Ph=new $t,sa=[],kh=new Ti,bg=new $t,rr=new Gt,ar=new ts,Ra=class extends Gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ca(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,bg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),kh.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),ar.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(i),e.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),Ph.multiplyMatrices(i,Rs),rr.matrixWorld=Ph,rr.raycast(e,sa);for(let a=0,o=sa.length;a<o;a++){let c=sa[a];c.instanceId=r,c.object=this,t.push(c)}sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ca(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var _r=class extends Ln{constructor(e,t,i,s,r,a,o,c,h){super(e,t,i,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],g=i[s+1]-u,y=(a-u)/g;return(s+y)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ue:new ie);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new ie,s=[],r=[],a=[],o=new ie,c=new $t;for(let y=0;y<=e;y++){let T=y/e;s[y]=this.getTangentAt(T,new ie)}r[0]=new ie,a[0]=new ie;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),m=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),m<=h&&(h=m,i.set(0,1,0)),g<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let y=1;y<=e;y++){if(r[y]=r[y-1].clone(),a[y]=a[y-1].clone(),o.crossVectors(s[y-1],s[y]),o.length()>Number.EPSILON){o.normalize();let T=Math.acos(ln(s[y-1].dot(s[y]),-1,1));r[y].applyMatrix4(c.makeRotationAxis(o,T))}a[y].crossVectors(s[y],r[y])}if(t===!0){let y=Math.acos(ln(r[0].dot(r[e]),-1,1));y/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(y=-y);for(let T=1;T<=e;T++)r[T].applyMatrix4(c.makeRotationAxis(s[T],y*T)),a[T].crossVectors(s[T],r[T])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xr=class extends Bn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new Ue,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),g=c-this.aX,y=h-this.aY;c=g*u-y*m+this.aX,h=g*m+y*u+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dl=class extends xr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ol(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,u,m){let g=(a-r)/h-(o-r)/(h+u)+(o-a)/u,y=(o-a)/u-(c-a)/(u+m)+(c-o)/m;g*=u,y*=u,s(a,o,g,y)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ra=new ie,Bo=new Ol,zo=new Ol,Vo=new Ol,ns=class extends Bn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new ie){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),h=ra);let m=s[o%r],g=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let y=this.curveType==="chordal"?.5:.25,T=Math.pow(h.distanceToSquared(m),y),P=Math.pow(m.distanceToSquared(g),y),b=Math.pow(g.distanceToSquared(u),y);P<1e-4&&(P=1),T<1e-4&&(T=P),b<1e-4&&(b=P),Bo.initNonuniformCatmullRom(h.x,m.x,g.x,u.x,T,P,b),zo.initNonuniformCatmullRom(h.y,m.y,g.y,u.y,T,P,b),Vo.initNonuniformCatmullRom(h.z,m.z,g.z,u.z,T,P,b)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(h.x,m.x,g.x,u.x,this.tension),zo.initCatmullRom(h.y,m.y,g.y,u.y,this.tension),Vo.initCatmullRom(h.z,m.z,g.z,u.z,this.tension));return i.set(Bo.calc(c),zo.calc(c),Vo.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Mg(n,e){let t=1-n;return t*t*e}function Sg(n,e){return 2*(1-n)*n*e}function wg(n,e){return n*n*e}function cr(n,e,t,i){return Mg(n,e)+Sg(n,t)+wg(n,i)}function Tg(n,e){let t=1-n;return t*t*t*e}function Eg(n,e){let t=1-n;return 3*t*t*n*e}function Ag(n,e){return 3*(1-n)*n*n*e}function Cg(n,e){return n*n*n*e}function hr(n,e,t,i,s){return Tg(n,e)+Eg(n,t)+Ag(n,i)+Cg(n,s)}var Pa=class extends Bn{constructor(e=new Ue,t=new Ue,i=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ue){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(hr(e,s.x,r.x,a.x,o.x),hr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Bn{constructor(e=new ie,t=new ie,i=new ie,s=new ie){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(hr(e,s.x,r.x,a.x,o.x),hr(e,s.y,r.y,a.y,o.y),hr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends Bn{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Bn{constructor(e=new ie,t=new ie){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Bn{constructor(e=new Ue,t=new Ue,i=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ue){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(cr(e,s.x,r.x,a.x),cr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Bn{constructor(e=new ie,t=new ie,i=new ie){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(cr(e,s.x,r.x,a.x),cr(e,s.y,r.y,a.y),cr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return i.set(Lh(o,c.x,h.x,u.x,m.x),Lh(o,c.y,h.y,u.y,m.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},Da=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:ns,CubicBezierCurve:Pa,CubicBezierCurve3:pl,EllipseCurve:xr,LineCurve:ka,LineCurve3:ml,QuadraticBezierCurve:La,QuadraticBezierCurve3:Ia,SplineCurve:Ua}),gl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let h=0;h<c.length;h++){let u=c[h];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Da[s.type]().fromJSON(s))}return this}},vr=class extends gl{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ka(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new La(this.currentPoint.clone(),new Ue(e,t),new Ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Pa(this.currentPoint.clone(),new Ue(e,t),new Ue(i,s),new Ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ua(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let h=new xr(e,t,i,s,r,a,o,c);if(this.curves.length>0){let m=h.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},br=class n extends mn{constructor(e=[new Ue(0,-.5),new Ue(.5,0),new Ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ln(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],h=[],u=1/t,m=new ie,g=new Ue,y=new ie,T=new ie,P=new ie,b=0,x=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:b=e[E+1].x-e[E].x,x=e[E+1].y-e[E].y,y.x=x*1,y.y=-b,y.z=x*0,P.copy(y),y.normalize(),c.push(y.x,y.y,y.z);break;case e.length-1:c.push(P.x,P.y,P.z);break;default:b=e[E+1].x-e[E].x,x=e[E+1].y-e[E].y,y.x=x*1,y.y=-b,y.z=x*0,T.copy(y),y.x+=P.x,y.y+=P.y,y.z+=P.z,y.normalize(),c.push(y.x,y.y,y.z),P.copy(T)}for(let E=0;E<=t;E++){let R=i+E*u*s,G=Math.sin(R),I=Math.cos(R);for(let z=0;z<=e.length-1;z++){m.x=e[z].x*G,m.y=e[z].y,m.z=e[z].x*I,a.push(m.x,m.y,m.z),g.x=E/t,g.y=z/(e.length-1),o.push(g.x,g.y);let V=c[3*z+0]*G,J=c[3*z+1],U=c[3*z+0]*I;h.push(V,J,U)}}for(let E=0;E<t;E++)for(let R=0;R<e.length-1;R++){let G=R+E*e.length,I=G,z=G+e.length,V=G+e.length+1,J=G+1;r.push(I,z,J),r.push(V,J,z)}this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("uv",new Et(o,2)),this.setAttribute("normal",new Et(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ai=class n extends br{constructor(e=1,t=1,i=4,s=8){let r=new vr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Gs=class n extends mn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],h=new ie,u=new Ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let m=0,g=3;m<=t;m++,g+=3){let y=i+m/t*s;h.x=e*Math.cos(y),h.y=e*Math.sin(y),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[g]/e+1)/2,u.y=(a[g+1]/e+1)/2,c.push(u.x,u.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class n extends mn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],g=[],y=[],T=0,P=[],b=i/2,x=0;E(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(g,3)),this.setAttribute("uv",new Et(y,2));function E(){let G=new ie,I=new ie,z=0,V=(t-e)/i;for(let J=0;J<=r;J++){let U=[],v=J/r,q=v*(t-e)+e;for(let Y=0;Y<=s;Y++){let de=Y/s,l=de*c+o,L=Math.sin(l),F=Math.cos(l);I.x=q*L,I.y=-v*i+b,I.z=q*F,m.push(I.x,I.y,I.z),G.set(L,V,F).normalize(),g.push(G.x,G.y,G.z),y.push(de,1-v),U.push(T++)}P.push(U)}for(let J=0;J<s;J++)for(let U=0;U<r;U++){let v=P[U][J],q=P[U+1][J],Y=P[U+1][J+1],de=P[U][J+1];u.push(v,q,de),u.push(q,Y,de),z+=6}h.addGroup(x,z,0),x+=z}function R(G){let I=T,z=new Ue,V=new ie,J=0,U=G===!0?e:t,v=G===!0?1:-1;for(let Y=1;Y<=s;Y++)m.push(0,b*v,0),g.push(0,v,0),y.push(.5,.5),T++;let q=T;for(let Y=0;Y<=s;Y++){let l=Y/s*c+o,L=Math.cos(l),F=Math.sin(l);V.x=U*F,V.y=b*v,V.z=U*L,m.push(V.x,V.y,V.z),g.push(0,v,0),z.x=L*.5+.5,z.y=F*.5*v+.5,y.push(z.x,z.y),T++}for(let Y=0;Y<s;Y++){let de=I+Y,l=q+Y;G===!0?u.push(l,l+1,de):u.push(l+1,l,de),J+=3}h.addGroup(x,J,G===!0?1:2),x+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},en=class n extends cn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yl=class n extends mn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),u(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let R=new ie,G=new ie,I=new ie;for(let z=0;z<t.length;z+=3)y(t[z+0],R),y(t[z+1],G),y(t[z+2],I),c(R,G,I,E)}function c(E,R,G,I){let z=I+1,V=[];for(let J=0;J<=z;J++){V[J]=[];let U=E.clone().lerp(G,J/z),v=R.clone().lerp(G,J/z),q=z-J;for(let Y=0;Y<=q;Y++)Y===0&&J===z?V[J][Y]=U:V[J][Y]=U.clone().lerp(v,Y/q)}for(let J=0;J<z;J++)for(let U=0;U<2*(z-J)-1;U++){let v=Math.floor(U/2);U%2===0?(g(V[J][v+1]),g(V[J+1][v]),g(V[J][v])):(g(V[J][v+1]),g(V[J+1][v+1]),g(V[J+1][v]))}}function h(E){let R=new ie;for(let G=0;G<r.length;G+=3)R.x=r[G+0],R.y=r[G+1],R.z=r[G+2],R.normalize().multiplyScalar(E),r[G+0]=R.x,r[G+1]=R.y,r[G+2]=R.z}function u(){let E=new ie;for(let R=0;R<r.length;R+=3){E.x=r[R+0],E.y=r[R+1],E.z=r[R+2];let G=b(E)/2/Math.PI+.5,I=x(E)/Math.PI+.5;a.push(G,1-I)}T(),m()}function m(){for(let E=0;E<a.length;E+=6){let R=a[E+0],G=a[E+2],I=a[E+4],z=Math.max(R,G,I),V=Math.min(R,G,I);z>.9&&V<.1&&(R<.2&&(a[E+0]+=1),G<.2&&(a[E+2]+=1),I<.2&&(a[E+4]+=1))}}function g(E){r.push(E.x,E.y,E.z)}function y(E,R){let G=E*3;R.x=e[G+0],R.y=e[G+1],R.z=e[G+2]}function T(){let E=new ie,R=new ie,G=new ie,I=new ie,z=new Ue,V=new Ue,J=new Ue;for(let U=0,v=0;U<r.length;U+=9,v+=6){E.set(r[U+0],r[U+1],r[U+2]),R.set(r[U+3],r[U+4],r[U+5]),G.set(r[U+6],r[U+7],r[U+8]),z.set(a[v+0],a[v+1]),V.set(a[v+2],a[v+3]),J.set(a[v+4],a[v+5]),I.copy(E).add(R).add(G).divideScalar(3);let q=b(I);P(z,v+0,E,q),P(V,v+2,R,q),P(J,v+4,G,q)}}function P(E,R,G,I){I<0&&E.x===1&&(a[R]=E.x-1),G.x===0&&G.z===0&&(a[R]=I/2/Math.PI+.5)}function b(E){return Math.atan2(E.z,-E.x)}function x(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Kn=class extends vr{constructor(e){super(e),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new vr().fromJSON(s))}return this}},Rg={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=au(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h,u,m,g,y;if(i&&(r=Ug(n,e,r,t)),n.length>80*t){o=h=n[0],c=u=n[1];for(let T=t;T<s;T+=t)m=n[T],g=n[T+1],m<o&&(o=m),g<c&&(c=g),m>h&&(h=m),g>u&&(u=g);y=Math.max(h-o,u-c),y=y!==0?32767/y:0}return Mr(r,a,t,o,c,y,0),a}};function au(n,e,t,i,s){let r,a;if(s===Xg(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Ih(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Ih(r,n[r],n[r+1],a);return a&&qa(a,a.next)&&(wr(a),a=a.next),a}function is(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(qa(t,t.next)||Ht(t.prev,t,t.next)===0)){if(wr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Mr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Bg(n,i,s,r);let o=n,c,h;for(;n.prev!==n.next;){if(c=n.prev,h=n.next,r?kg(n,i,s,r):Pg(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),wr(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=Lg(is(n),e,t),Mr(n,e,t,i,s,r,2)):a===2&&Ig(n,e,t,i,s,r):Mr(is(n),e,t,i,s,r,1);break}}}function Pg(n){let e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,h=i.y,u=s<r?s<a?s:a:r<a?r:a,m=o<c?o<h?o:h:c<h?c:h,g=s>r?s>a?s:a:r>a?r:a,y=o>c?o>h?o:h:c>h?c:h,T=i.next;for(;T!==e;){if(T.x>=u&&T.x<=g&&T.y>=m&&T.y<=y&&Is(s,o,r,c,a,h,T.x,T.y)&&Ht(T.prev,T,T.next)>=0)return!1;T=T.next}return!0}function kg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,u=s.y,m=r.y,g=a.y,y=o<c?o<h?o:h:c<h?c:h,T=u<m?u<g?u:g:m<g?m:g,P=o>c?o>h?o:h:c>h?c:h,b=u>m?u>g?u:g:m>g?m:g,x=_l(y,T,e,t,i),E=_l(P,b,e,t,i),R=n.prevZ,G=n.nextZ;for(;R&&R.z>=x&&G&&G.z<=E;){if(R.x>=y&&R.x<=P&&R.y>=T&&R.y<=b&&R!==s&&R!==a&&Is(o,u,c,m,h,g,R.x,R.y)&&Ht(R.prev,R,R.next)>=0||(R=R.prevZ,G.x>=y&&G.x<=P&&G.y>=T&&G.y<=b&&G!==s&&G!==a&&Is(o,u,c,m,h,g,G.x,G.y)&&Ht(G.prev,G,G.next)>=0))return!1;G=G.nextZ}for(;R&&R.z>=x;){if(R.x>=y&&R.x<=P&&R.y>=T&&R.y<=b&&R!==s&&R!==a&&Is(o,u,c,m,h,g,R.x,R.y)&&Ht(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;G&&G.z<=E;){if(G.x>=y&&G.x<=P&&G.y>=T&&G.y<=b&&G!==s&&G!==a&&Is(o,u,c,m,h,g,G.x,G.y)&&Ht(G.prev,G,G.next)>=0)return!1;G=G.nextZ}return!0}function Lg(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!qa(s,r)&&ou(s,i,i.next,r)&&Sr(s,r)&&Sr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),wr(i),wr(i.next),i=n=r),i=i.next}while(i!==n);return is(i)}function Ig(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gg(a,o)){let c=lu(a,o);a=is(a,a.next),c=is(c,c.next),Mr(a,e,t,i,s,r,0),Mr(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ug(n,e,t,i){let s=[],r,a,o,c,h;for(r=0,a=e.length;r<a;r++)o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,h=au(n,o,c,i,!1),h===h.next&&(h.steiner=!0),s.push(Vg(h));for(s.sort(Dg),r=0;r<s.length;r++)t=Ng(s[r],t);return t}function Dg(n,e){return n.x-e.x}function Ng(n,e){let t=Og(n,e);if(!t)return e;let i=lu(t,n);return is(i,i.next),is(t,t.next)}function Og(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let g=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=r&&g>i&&(i=g,s=t.x<t.next.x?t:t.next,g===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,h=s.y,u=1/0,m;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Is(a<h?r:i,a,c,h,a<h?i:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),Sr(t,n)&&(m<u||m===u&&(t.x>s.x||t.x===s.x&&Fg(s,t)))&&(s=t,u=m)),t=t.next;while(t!==o);return s}function Fg(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function Bg(n,e,t,i){let s=n;do s.z===0&&(s.z=_l(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zg(s)}function zg(n){let e,t,i,s,r,a,o,c,h=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<h&&(o++,i=i.nextZ,!!i);e++);for(c=h;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,h*=2}while(a>1);return n}function _l(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Vg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Is(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Gg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Hg(n,e)&&(Sr(n,e)&&Sr(e,n)&&Wg(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||qa(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function qa(n,e){return n.x===e.x&&n.y===e.y}function ou(n,e,t,i){let s=oa(Ht(n,e,t)),r=oa(Ht(n,e,i)),a=oa(Ht(t,i,n)),o=oa(Ht(t,i,e));return!!(s!==r&&a!==o||s===0&&aa(n,t,e)||r===0&&aa(n,i,e)||a===0&&aa(t,n,i)||o===0&&aa(t,e,i))}function aa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function oa(n){return n>0?1:n<0?-1:0}function Hg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ou(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Sr(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function Wg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function lu(n,e){let t=new xl(n.i,n.x,n.y),i=new xl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ih(n,e,t,i){let s=new xl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function wr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ur=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Uh(e),Dh(i,e);let a=e.length;t.forEach(Uh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Dh(i,t[c]);let o=Rg.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Uh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Dh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Na=class n extends mn{constructor(e=new Kn([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let h=e[o];a(h)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function a(o){let c=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,g=t.bevelEnabled!==void 0?t.bevelEnabled:!0,y=t.bevelThickness!==void 0?t.bevelThickness:.2,T=t.bevelSize!==void 0?t.bevelSize:y-.1,P=t.bevelOffset!==void 0?t.bevelOffset:0,b=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:qg,R,G=!1,I,z,V,J;x&&(R=x.getSpacedPoints(u),G=!0,g=!1,I=x.computeFrenetFrames(u,!1),z=new ie,V=new ie,J=new ie),g||(b=0,y=0,T=0,P=0);let U=o.extractPoints(h),v=U.shape,q=U.holes;if(!ur.isClockWise(v)){v=v.reverse();for(let Z=0,Te=q.length;Z<Te;Z++){let ue=q[Z];ur.isClockWise(ue)&&(q[Z]=ue.reverse())}}let de=ur.triangulateShape(v,q),l=v;for(let Z=0,Te=q.length;Z<Te;Z++){let ue=q[Z];v=v.concat(ue)}function L(Z,Te,ue){return Te||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(Te,ue)}let F=v.length,$=de.length;function k(Z,Te,ue){let xe,pe,Be,Fe=Z.x-Te.x,W=Z.y-Te.y,B=ue.x-Z.x,se=ue.y-Z.y,ve=Fe*Fe+W*W,be=Fe*se-W*B;if(Math.abs(be)>Number.EPSILON){let me=Math.sqrt(ve),Xe=Math.sqrt(B*B+se*se),De=Te.x-W/me,Ie=Te.y+Fe/me,Ye=ue.x-se/Xe,at=ue.y+B/Xe,ge=((Ye-De)*se-(at-Ie)*B)/(Fe*se-W*B);xe=De+Fe*ge-Z.x,pe=Ie+W*ge-Z.y;let ot=xe*xe+pe*pe;if(ot<=2)return new Ue(xe,pe);Be=Math.sqrt(ot/2)}else{let me=!1;Fe>Number.EPSILON?B>Number.EPSILON&&(me=!0):Fe<-Number.EPSILON?B<-Number.EPSILON&&(me=!0):Math.sign(W)===Math.sign(se)&&(me=!0),me?(xe=-W,pe=Fe,Be=Math.sqrt(ve)):(xe=Fe,pe=W,Be=Math.sqrt(ve/2))}return new Ue(xe/Be,pe/Be)}let M=[];for(let Z=0,Te=l.length,ue=Te-1,xe=Z+1;Z<Te;Z++,ue++,xe++)ue===Te&&(ue=0),xe===Te&&(xe=0),M[Z]=k(l[Z],l[ue],l[xe]);let A=[],D,ee=M.concat();for(let Z=0,Te=q.length;Z<Te;Z++){let ue=q[Z];D=[];for(let xe=0,pe=ue.length,Be=pe-1,Fe=xe+1;xe<pe;xe++,Be++,Fe++)Be===pe&&(Be=0),Fe===pe&&(Fe=0),D[xe]=k(ue[xe],ue[Be],ue[Fe]);A.push(D),ee=ee.concat(D)}for(let Z=0;Z<b;Z++){let Te=Z/b,ue=y*Math.cos(Te*Math.PI/2),xe=T*Math.sin(Te*Math.PI/2)+P;for(let pe=0,Be=l.length;pe<Be;pe++){let Fe=L(l[pe],M[pe],xe);Me(Fe.x,Fe.y,-ue)}for(let pe=0,Be=q.length;pe<Be;pe++){let Fe=q[pe];D=A[pe];for(let W=0,B=Fe.length;W<B;W++){let se=L(Fe[W],D[W],xe);Me(se.x,se.y,-ue)}}}let j=T+P;for(let Z=0;Z<F;Z++){let Te=g?L(v[Z],ee[Z],j):v[Z];G?(V.copy(I.normals[0]).multiplyScalar(Te.x),z.copy(I.binormals[0]).multiplyScalar(Te.y),J.copy(R[0]).add(V).add(z),Me(J.x,J.y,J.z)):Me(Te.x,Te.y,0)}for(let Z=1;Z<=u;Z++)for(let Te=0;Te<F;Te++){let ue=g?L(v[Te],ee[Te],j):v[Te];G?(V.copy(I.normals[Z]).multiplyScalar(ue.x),z.copy(I.binormals[Z]).multiplyScalar(ue.y),J.copy(R[Z]).add(V).add(z),Me(J.x,J.y,J.z)):Me(ue.x,ue.y,m/u*Z)}for(let Z=b-1;Z>=0;Z--){let Te=Z/b,ue=y*Math.cos(Te*Math.PI/2),xe=T*Math.sin(Te*Math.PI/2)+P;for(let pe=0,Be=l.length;pe<Be;pe++){let Fe=L(l[pe],M[pe],xe);Me(Fe.x,Fe.y,m+ue)}for(let pe=0,Be=q.length;pe<Be;pe++){let Fe=q[pe];D=A[pe];for(let W=0,B=Fe.length;W<B;W++){let se=L(Fe[W],D[W],xe);G?Me(se.x,se.y+R[u-1].y,R[u-1].x+ue):Me(se.x,se.y,m+ue)}}}ne(),le();function ne(){let Z=s.length/3;if(g){let Te=0,ue=F*Te;for(let xe=0;xe<$;xe++){let pe=de[xe];Ee(pe[2]+ue,pe[1]+ue,pe[0]+ue)}Te=u+b*2,ue=F*Te;for(let xe=0;xe<$;xe++){let pe=de[xe];Ee(pe[0]+ue,pe[1]+ue,pe[2]+ue)}}else{for(let Te=0;Te<$;Te++){let ue=de[Te];Ee(ue[2],ue[1],ue[0])}for(let Te=0;Te<$;Te++){let ue=de[Te];Ee(ue[0]+F*u,ue[1]+F*u,ue[2]+F*u)}}i.addGroup(Z,s.length/3-Z,0)}function le(){let Z=s.length/3,Te=0;_e(l,Te),Te+=l.length;for(let ue=0,xe=q.length;ue<xe;ue++){let pe=q[ue];_e(pe,Te),Te+=pe.length}i.addGroup(Z,s.length/3-Z,1)}function _e(Z,Te){let ue=Z.length;for(;--ue>=0;){let xe=ue,pe=ue-1;pe<0&&(pe=Z.length-1);for(let Be=0,Fe=u+b*2;Be<Fe;Be++){let W=F*Be,B=F*(Be+1),se=Te+xe+W,ve=Te+pe+W,be=Te+pe+B,me=Te+xe+B;qe(se,ve,be,me)}}}function Me(Z,Te,ue){c.push(Z),c.push(Te),c.push(ue)}function Ee(Z,Te,ue){we(Z),we(Te),we(ue);let xe=s.length/3,pe=E.generateTopUV(i,s,xe-3,xe-2,xe-1);$e(pe[0]),$e(pe[1]),$e(pe[2])}function qe(Z,Te,ue,xe){we(Z),we(Te),we(xe),we(Te),we(ue),we(xe);let pe=s.length/3,Be=E.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);$e(Be[0]),$e(Be[1]),$e(Be[3]),$e(Be[1]),$e(Be[2]),$e(Be[3])}function we(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function $e(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $g(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Da[s.type]().fromJSON(s)),new n(i,e.options)}},qg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],h=e[s*3],u=e[s*3+1];return[new Ue(r,a),new Ue(o,c),new Ue(h,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],h=e[i*3],u=e[i*3+1],m=e[i*3+2],g=e[s*3],y=e[s*3+1],T=e[s*3+2],P=e[r*3],b=e[r*3+1],x=e[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new Ue(a,1-c),new Ue(h,1-m),new Ue(g,1-T),new Ue(P,1-x)]:[new Ue(o,1-c),new Ue(u,1-m),new Ue(y,1-T),new Ue(b,1-x)]}};function $g(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hs=class n extends yl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var At=class n extends mn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),h=0,u=[],m=new ie,g=new ie,y=[],T=[],P=[],b=[];for(let x=0;x<=i;x++){let E=[],R=x/i,G=0;x===0&&a===0?G=.5/t:x===i&&c===Math.PI&&(G=-.5/t);for(let I=0;I<=t;I++){let z=I/t;m.x=-e*Math.cos(s+z*r)*Math.sin(a+R*o),m.y=e*Math.cos(a+R*o),m.z=e*Math.sin(s+z*r)*Math.sin(a+R*o),T.push(m.x,m.y,m.z),g.copy(m).normalize(),P.push(g.x,g.y,g.z),b.push(z+G,1-R),E.push(h++)}u.push(E)}for(let x=0;x<i;x++)for(let E=0;E<t;E++){let R=u[x][E+1],G=u[x][E],I=u[x+1][E],z=u[x+1][E+1];(x!==0||a>0)&&y.push(R,G,z),(x!==i-1||c<Math.PI)&&y.push(G,I,z)}this.setIndex(y),this.setAttribute("position",new Et(T,3)),this.setAttribute("normal",new Et(P,3)),this.setAttribute("uv",new Et(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Oa=class n extends mn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],h=[],u=new ie,m=new ie,g=new ie;for(let y=0;y<=i;y++)for(let T=0;T<=s;T++){let P=T/s*r,b=y/i*Math.PI*2;m.x=(e+t*Math.cos(b))*Math.cos(P),m.y=(e+t*Math.cos(b))*Math.sin(P),m.z=t*Math.sin(b),o.push(m.x,m.y,m.z),u.x=e*Math.cos(P),u.y=e*Math.sin(P),g.subVectors(m,u).normalize(),c.push(g.x,g.y,g.z),h.push(T/s),h.push(y/i)}for(let y=1;y<=i;y++)for(let T=1;T<=s;T++){let P=(s+1)*y+T-1,b=(s+1)*(y-1)+T-1,x=(s+1)*(y-1)+T,E=(s+1)*y+T;a.push(P,b,E),a.push(b,x,E)}this.setIndex(a),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ws=class n extends mn{constructor(e=new Ia(new ie(-1,-1,0),new ie(-1,1,0),new ie(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new ie,c=new ie,h=new Ue,u=new ie,m=[],g=[],y=[],T=[];P(),this.setIndex(T),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(g,3)),this.setAttribute("uv",new Et(y,2));function P(){for(let R=0;R<t;R++)b(R);b(r===!1?t:0),E(),x()}function b(R){u=e.getPointAt(R/t,u);let G=a.normals[R],I=a.binormals[R];for(let z=0;z<=s;z++){let V=z/s*Math.PI*2,J=Math.sin(V),U=-Math.cos(V);c.x=U*G.x+J*I.x,c.y=U*G.y+J*I.y,c.z=U*G.z+J*I.z,c.normalize(),g.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,m.push(o.x,o.y,o.z)}}function x(){for(let R=1;R<=t;R++)for(let G=1;G<=s;G++){let I=(s+1)*(R-1)+(G-1),z=(s+1)*R+(G-1),V=(s+1)*R+G,J=(s+1)*(R-1)+G;T.push(I,z,J),T.push(z,V,J)}}function E(){for(let R=0;R<=t;R++)for(let G=0;G<=s;G++)h.x=R/t,h.y=G/s,y.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Da[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Fa=class extends Ei{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Pt=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ss=class extends Pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ba=class extends Ei{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Qe(16777215),this.specular=new Qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function la(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends Xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:r=e,o=2*t-i;break;case Gc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Vc:a=e,c=2*i-t;break;case Gc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,u=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,y=this._weightNext,T=(i-t)/(s-t),P=T*T,b=P*T,x=-g*b+2*g*P-g*T,E=(1+g)*b+(-1.5-2*g)*P+(-.5+g)*T+1,R=(-1-y)*b+(1.5+y)*P+.5*T,G=y*b-y*P;for(let I=0;I!==o;++I)r[I]=x*a[u+I]+E*a[h+I]+R*a[c+I]+G*a[m+I];return r}},bl=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,u=(i-t)/(s-t),m=1-u;for(let g=0;g!==o;++g)r[g]=a[h+g]*m+a[c+g]*u;return r}},Ml=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ua:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return po}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Yg(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===po,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)c=!0;else{let m=o*i,g=m-i,y=m+i;for(let T=0;T!==i;++T){let P=t[m+T];if(P!==t[g+T]||P!==t[y+T]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let m=o*i,g=a*i;for(let y=0;y!==i;++y)t[g+y]=t[m+y]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,h=0;h!==i;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=fa;var rs=class extends Qn{};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ua;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Qn{};Sl.prototype.ValueTypeName="color";var wl=class extends Qn{};wl.prototype.ValueTypeName="number";var Tl=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),h=e*o;for(let u=h+o;h!==u;h+=4)Hi.slerpFlat(r,0,a,h-o,a,h,c);return r}},Tr=class extends Qn{InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.DefaultInterpolation=fa;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Qn{};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ua;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Qn{};El.prototype.ValueTypeName="vector";var Nh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Al=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,m){return h.push(u,m),this},this.removeHandler=function(u){let m=h.indexOf(u);return m!==-1&&h.splice(m,2),this},this.getHandler=function(u){for(let m=0,g=h.length;m<g;m+=2){let y=h[m],T=h[m+1];if(y.global&&(y.lastIndex=0),y.test(u))return T}return null}}},jg=new Al,Er=class{constructor(e){this.manager=e!==void 0?e:jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cl=class extends Er{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Nh.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=pr("img");function c(){u(),Nh.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(m){u(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var za=class extends Er{constructor(e){super(e)}load(e,t,i,s){let r=new Ln,a=new Cl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Va=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ga=class extends Va{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Go=new $t,Oh=new ie,Fh=new ie,Rl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),Fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fh),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Pl=class extends Rl{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends Va{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Pl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fl="\\[\\]\\.:\\/",Zg=new RegExp("["+Fl+"]","g"),Bl="[^"+Fl+"]",Jg="[^"+Fl.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",Bl),Qg=/(WCOD+)?/.source.replace("WCOD",Jg),e1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),t1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),n1=new RegExp("^"+Kg+Qg+e1+t1+"$"),i1=["material","materials","bones","map"],kl=class{constructor(e,t,i){let s=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(e){let t=n1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);i1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=kl;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ly=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var vt=(()=>{let e=(d,w,f)=>new ie(d,w,f),t=(d,w=0,f=1)=>Math.max(w,Math.min(f,d)),i=(d,w,f)=>d+(w-d)*f,s=(d,w,f)=>{let S=t((d-w)/(f-w));return S*S*(3-2*S)},r=(d,w,f)=>{let S=t((d-w)/(f-w))-1;return S<=-1?0:1+2.7*S*S*S+1.7*S*S},a=d=>{let w=Math.sin(d*127.1+11.7)*43758.5453;return w-Math.floor(w)},o=(d,w,f)=>d>=w&&d<f,{sin:c,cos:h,PI:u,abs:m,max:g,min:y,floor:T}=Math,P,b,x,E,R,G,I,z={burik:{n:"Burik",px:150,q:.16,fps:9,sh:.9,k:1.22},sedang:{n:"Sedang",px:230,q:.34,fps:14,sh:.5,k:1.08},hd:{n:"HD",px:720,q:0,fps:24,sh:0,k:1}},V=document.createElement("canvas");V.width=V.height=720;let J=V.getContext("2d"),U={},v=(d,w=.5,f=0,S={})=>{let N=[d,w,f,JSON.stringify(S)].join();return U[N]||(U[N]=new Pt({color:d,roughness:g(.45,w),metalness:f*.3,...S}))},q=(d,w,f=0,S=0,N=0)=>{let p=new Gt(d,w);return p.position.set(f,S,N),p.castShadow=!0,p.receiveShadow=!0,p},Y=(...d)=>{let w=new qt;return d.forEach(f=>f&&w.add(f)),w},de=(d,w=0,f=0,S=0)=>(d.rotation.set(w,f,S),d),l=(d,w,f=w,S=w)=>(d.scale.set(w,f,S),d),L=(d,w,f,S,N,p=28)=>q(new At(d,p,Math.round(p*.7)),w,f,S,N),F=(d,w,f,S,N,p,_,C=28)=>q(new cn(d,w,f,C),S,N,p,_),$=(d,w,f,S,N,p,_=u*2)=>q(new Oa(d,w,10,32,_),f,S,N,p);function k(d,w,f){let S=new Kn,N=-d/2,p=-w/2;return S.moveTo(N+f,p),S.lineTo(N+d-f,p),S.quadraticCurveTo(N+d,p,N+d,p+f),S.lineTo(N+d,p+w-f),S.quadraticCurveTo(N+d,p+w,N+d-f,p+w),S.lineTo(N+f,p+w),S.quadraticCurveTo(N,p+w,N,p+w-f),S.lineTo(N,p+f),S.quadraticCurveTo(N,p,N+f,p),S}let M=(d,w,f=.02)=>{let S=new Na(d,{depth:g(.001,w-2*f),bevelThickness:f,bevelSize:f,bevelSegments:3,curveSegments:14});return S.translate(0,0,-(w-2*f)/2),S},A=(d,w,f,S,N,p,_,C=.04)=>{let O=y(C*.6,f*.3,.03);return q(M(k(d-2*O,w-2*O,g(.002,C-O)),f,O),S,N,p,_)},D=()=>{let d=new Kn;return d.moveTo(0,-.5),d.bezierCurveTo(-.75,.05,-.5,.55,-.22,.5),d.bezierCurveTo(-.08,.48,0,.36,0,.28),d.bezierCurveTo(0,.36,.08,.48,.22,.5),d.bezierCurveTo(.5,.55,.75,.05,0,-.5),d},ee=(d=5,w=.5,f=.24)=>{let S=new Kn;for(let N=0;N<d*2;N++){let p=u/2+N*u/d,_=N%2?f:w;S[N?"lineTo":"moveTo"](h(p)*_,c(p)*_)}return S.closePath(),S},j=(d,w,f,S=!1,N=60)=>q(new Ws(new ns(d.map(p=>e(p[0],p[1],p[2]||0)),S,"catmullrom",.5),N,w,14,S),f);function ne(d,w,f){let S=document.createElement("canvas");S.width=d,S.height=w,f(S.getContext("2d"),d,w);let N=new _r(S);return N.colorSpace=Wt,N.anisotropy=4,N}let le=(d,w,f,S={})=>new Gt(new Ai(d,w),new Zt({map:f,...S})),_e={ex:.3,ey:.6,er:.075,my:.25,mw:.17},Ee={kucing:{n:"Kucing",c:"#d9d5cf",...{ex:.3,ey:.615,er:.09,my:.165,mw:.15,g:.15,ear:"kucing"},kaki:"#f4efe8"},babi:{n:"Babi gemoy",c:"#f7a9ba",ex:.27,ey:.575,er:.066,my:.235,mw:.12,g:1,ear:"babi",sn:"babi",perut:"#ffcad5",kaki:"#d77f95"},anjing:{n:"Shiba",c:"#dd9850",ex:.3,ey:.6,er:.052,my:.235,mw:.16,g:.4,ear:"anjing",sn:"anjing",perut:"#fbf1e2",kaki:"#fbf1e2"},hamster:{n:"Hamster",c:"#e0a15e",ex:.265,ey:.555,er:.078,my:.35,mw:.09,g:.95,ear:"bulat",e:[.13,.42,.5,"#f3a9a4"],perut:"#fbf1e2",kaki:"#f3a9a4"},kelinci:{n:"Kelinci",c:"#f6f1ea",ex:.24,ey:.59,er:.064,my:.345,mw:.09,g:.5,ear:"panjang",kaki:"#ffffff"},rakun:{n:"Rakun",c:"#8d8890",ex:.335,ey:.61,er:.055,my:.185,mw:.12,g:.3,ear:"bulat",e:[.16,.44,.46,"#d9d4d6"],kaki:"#3a363a"},kapibara:{n:"Kapibara",c:"#a97a4e",ex:.22,ey:.64,er:.047,my:.2,mw:.13,g:.6,ear:"bulat",e:[.09,.4,.52],sn:"kapibara",kaki:"#5b3c26"},panda:{n:"Panda",c:"#f7f4ee",ex:.295,ey:.59,er:.05,my:.24,mw:.1,g:.75,ear:"bulat",e:[.17,.45,.46,"","#1c191c"],sn:"panda",lengan:"#211e21",kaki:"#211e21"},koala:{n:"Koala",c:"#9aa0a8",ex:.27,ey:.57,er:.042,my:.19,mw:.09,g:.6,ear:"bulat",e:[.24,.55,.34,"#e8e4e4"],sn:"koala",perut:"#dcdcdc",kaki:"#6d727a"},monyet:{n:"Monyet",c:"#7a4a2b",ex:.36,ey:.58,er:.062,my:.26,mw:.17,g:.25,ear:"bulat",e:[.17,.64,.05,"#efc09a"],perut:"#efc09a",kaki:"#efc09a"},sapi:{n:"Sapi",c:"#f7f3ec",ex:.24,ey:.6,er:.056,my:.2,mw:.14,g:.55,ear:"sapi",sn:"sapi",kaki:"#3a2f2c"},harimau:{n:"Harimau",c:"#ee8f2c",ex:.3,ey:.585,er:.062,my:.215,mw:.13,g:.4,ear:"bulat",e:[.15,.43,.48,"#fdf3e4"],sn:"harimau",perut:"#fdf3e4",kaki:"#fdf3e4"},bebek:{n:"Bebek",c:"#ffd338",ex:.27,ey:.6,er:.06,my:.36,mw:.12,g:.7,ear:"jambul",sn:"bebek",kaki:"#ff8c1a",nm:1},ayam:{n:"Ayam",c:"#fbf8f2",ex:.28,ey:.58,er:.055,my:.36,mw:.1,g:.6,ear:"jengger",sn:"ayam",kaki:"#ff9d2e",nm:1},katak:{n:"Katak",c:"#6cb93c",ex:.24,ey:.68,er:.1,my:.31,mw:.3,g:.5,ear:"katak",perut:"#e6efb4",kaki:"#4f9430"},emot:{n:"Emot datar",c:"#ffce2e",ex:.31,ey:.6,er:.075,my:.3,mw:.17,g:.1,kaki:"#ffffff"},pocong:{n:"Pocong",c:"#ece9e0",ex:.35,ey:.58,er:.05,my:.28,mw:.08,g:.3,ear:"pocong",nk:1},kentang:{n:"Kentang",c:"#c99a5b",ex:.33,ey:.58,er:.058,my:.29,mw:.08,g:.9,ear:"tunas",nk:1},alien:{n:"Alien",c:"#a9cf9b",ex:.3,ey:.54,er:.11,my:.22,mw:.07,g:0,ear:"antena"},f1:{n:"Wajahku",u:1},f2:{n:"Wajah ke-2",u:1}},qe=["hitam","oren","tabby","putih","abu"],we={hitam:"#1b1a1d",tabby:"#b08a63",oren:"#dd8436",putih:"#d9d5cf",abu:"#868c98"},$e=["#f79ab4","#ffffff","#ffd338","#ee8f2c","#e5423c","#8fd06a","#3fb6a8","#5b9bf0","#9a78e0","#8a5a38","#8b9099","#2a282d"],Z={biasa:{n:"Biasa"},melas:{n:"Melas",bul:1.45,til:-.75,cur:-1},julid:{n:"Julid",lid:.42,til:.6,cur:-.3},juling:{n:"Juling",crs:1,bul:1.12},melotot:{n:"Melotot",bul:1.75},ngantuk:{n:"Ngantuk",lid:.52,cur:-.2},nyengir:{n:"Nyengir",cur:1.5,squ:.55},manyun:{n:"Manyun",puc:.9,til:.3},panik:{n:"Panik",bul:1.4,opn:.45,cur:-1.2,til:-.4}},Te=d=>(qe.includes(d.m)&&(d.w="@"+d.m,d.m="kucing"),Ee[d.m]||(d.m="kucing"),d),ue=d=>d.m!="kucing"?d.m:d.w?.[0]=="@"?d.w.slice(1):d.w?"putih":"hitam",xe={},pe={},Be=0,Fe={foto:"",f1:"",f2:""},W={};async function B(d,w,f){let S=Fe[d],N={burik:60,sedang:130}[S],p=W[d]=(W[d]||0)+1;if(!N)return;let _=document.createElement("canvas");_.width=_.height=N;let C=_.getContext("2d",{willReadFrequently:!0});C.imageSmoothingQuality="high",C.drawImage(w,0,0,N,N),Ut(_,z[S]);let O=_,X=await new Promise(ce=>_.toBlob(ce,"image/jpeg",S=="burik"?.18:.4));if(X)try{O=await createImageBitmap(X)}catch{}if(W[d]!=p)return;let K=w.getContext("2d");K.imageSmoothingQuality="low",K.drawImage(O,0,0,w.width,w.height),O.close?.(),f(),Be++}function se(d,w){let f=xe[d],S=f.image,N=S.getContext("2d"),p=Ee[d=="f1"?"babi":"anjing"],_={ex:p.ex,ey:p.ey,er:p.er,my:p.my,mw:p.mw};if(w)N.drawImage(w,0,0,384,384),Object.assign(Ee[d],_e,{foto:1,sn:"",ear:"kucing",g:.2,perut:"",kaki:""});else{let re=xe[d=="f1"?"babi":"anjing"]?.image;re&&N.drawImage(re,0,0,384,384),Object.assign(Ee[d],_,{foto:0,sn:p.sn,ear:p.ear,g:p.g,perut:p.perut,kaki:p.kaki})}f.needsUpdate=!0;let C=N.getImageData(150,250,84,30).data,O=0,X=0,K=0,ce=C.length/4;for(let re=0;re<C.length;re+=4)O+=C[re],X+=C[re+1],K+=C[re+2];Ee[d].c="#"+[O,X,K].map(re=>Math.round(re/ce).toString(16).padStart(2,"0")).join(""),Ee[d].v=(Ee[d].v||0)+1,w&&B(d,S,()=>f.needsUpdate=!0)}let ve=(d,w)=>new Promise((f,S)=>new za().load(d,N=>{N.colorSpace=Wt,w&&(N.wrapS=N.wrapT=Zn,N.repeat.set(3,2)),f(N)},0,S)),be={},me=d=>be[d]=be[d]||Promise.all([ve("f/"+d+".webp"),ve("f/bulu_"+d+".webp",1)]).then(([w,f])=>{xe[d]=w,pe[d]=f}).catch(w=>{throw delete be[d],w}),Xe=d=>(d.chars||[]).map(w=>ue(Te(w))).filter(w=>!Ee[w]?.u&&!xe[w]);async function De(d){for(let w of["f1","f2"])xe[w]=ne(384,384,()=>{});await Promise.all(["hitam","rakun","babi","anjing"].map(me)),d&&await Promise.all(Xe(d).map(me)).catch(()=>{});for(let w of["f1","f2"])se(w);Ri(null)}let Ie="varying vec2 vU;varying float vW;uniform vec4 bx;void main(){vU=(position.xy-bx.xy)/bx.zw*.5+.5;vec4 w=modelMatrix*vec4(position,1.);vW=w.y;gl_Position=projectionMatrix*viewMatrix*w;}",Ye=`varying vec2 vU;varying float vW;uniform sampler2D map;uniform vec4 ey;uniform vec4 mo;uniform float bul,squ,opn,cur,til,puc,tee,wav,bl,crs,tn;uniform vec3 bs,tg;uniform vec2 lid,lk;uniform vec3 rim;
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
}`,at={polos:{n:"Badan kucing",cols:[]},kelinci:{n:"Kelinci",cols:["#f7a8c4","#ffffff","#b9a4e6","#ffe08a"]},beruang:{n:"Beruang",cols:["#9a5f36","#e8c08d","#f4b6c6","#6b4a3a"]},bebek:{n:"Bebek",cols:["#ffd21f","#ffffff","#ff9ec0","#8fd3f0"]},katak:{n:"Katak",cols:["#58b53c","#9bd54a","#3fae9c","#ef8fa8"]},dino:{n:"Dino",cols:["#3da66b","#7c86dc","#ef7b62","#a673d6"]},babi:{n:"Babi",cols:["#f49ab0","#f7bccb","#c98a7a"]},pisang:{n:"Pisang",cols:["#ffd92e","#b6d63a","#ff9f6b"]},jas:{n:"Pakai jas",cols:["#1e2028","#2b3f73","#5a5f6b","#7a1f2e"]},gaun:{n:"Pakai gaun",cols:["#ffffff","#f7b4c8","#c9304c","#bcd4f5"]},kaos:{n:"Pakai kaos",cols:["#ffffff","#e43c3c","#2f7be0","#222222","#ffd21f"]}},ge=["jas","gaun","kaos"],ot=[.63,.62,.52],Ze=(d={})=>new Ba({shininess:28,specular:"#333333",...d});class lt{constructor(w){let f=this;f.sp=w,f.org=ge.includes(w),f.plain=w=="polos",f.mb=Ze(),f.ml=Ze(),f.mk=Ze(),f.mp=Ze(),f.md=Ze(),f.ms=Ze({color:"#e8b48c"}),f.mw=Ze({color:"#fff8ee"}),f.root=new qt,f.g=new qt,f.root.add(f.g);let S=(Ce,Ae,ke,ye,Pe,et=20)=>{let Tt=new At(Ce,et,14);return Tt.scale(Ae,ke,ye),Tt.computeVertexNormals(),q(Tt,Pe)},N=f.body=new qt;if(N.position.y=.58,f.g.add(N),w=="gaun"){let Ce=q(new cn(.17,.6,.78,18),f.mb,0,-.14,0);N.add(Ce,S(.25,1,.9,.8,f.mb)),N.children[1].position.y=.24}else if(f.org){if(N.add(S(.33,1,1.12,.72,f.mb)),w=="jas"){let Ce=q(new en(.13,.36,3),f.mw,0,.12,.2);Ce.rotation.set(u-.18,0,0),Ce.scale.z=.35;let Ae=A(.055,.3,.03,Ze({color:"#c21f35"}),0,.08,.255,.01);Ae.rotation.x=-.1,N.add(Ce,Ae)}}else{N.add(S(.36,.95,1.12,.85,f.mb));let Ce=f.bel=S(.27,.95,1.08,.8,f.plain?f.mp:f.mw);Ce.position.set(0,-.03,.13),N.add(Ce)}let p=f.head=new qt;p.position.y=1.3,f.g.add(p);let _=S(1,...ot,f.org?f.md:f.mb,26);p.add(_);let C=(Ce,Ae,ke,ye,Pe,et)=>{let Tt=new qt;Tt.position.set(Ce,Ae,0);let Nt=new ai(ye,ke,5,10);return Nt.translate(0,-ke/2-ye*.3,0),Tt.add(q(Nt,Pe)),et&&Tt.add(q(new At(ye*1.12,10,8),et,0,-ke-ye*.55,0)),Tt},O=f.org?f.ms:f.plain?f.mk:null,X=w=="gaun"?f.ms:w=="kaos"?Ze({color:"#34507e"}):f.plain?f.ml:f.mb;f.aL=C(-.31,.84,.33,.085,w=="gaun"?f.ms:f.plain?f.ml:f.mb,O),f.aR=C(.31,.84,.33,.085,w=="gaun"?f.ms:f.plain?f.ml:f.mb,O),f.lL=C(-.15,.28,.12,.105,X,f.org?Ze({color:"#17171a"}):f.plain?f.mk:null),f.lR=C(.15,.28,.12,.105,X,f.org?Ze({color:"#17171a"}):f.plain?f.mk:null),f.g.add(f.aL,f.aR,f.lL,f.lR),f.ears=[];let K=(Ce,Ae,ke,ye,Pe)=>{let et=Y(Ce);et.position.set(Ae,ke,ye),et.rotation.z=Pe,et.userData.rz=Pe,p.add(et),f.ears.push(et)},ce=Ze({color:"#f0899f"});for(let Ce of[-1,1]){if(w=="kelinci"){let Ae=new ai(.11,.5,5,12);Ae.scale(1,1,.5),Ae.translate(0,.36,0);let ke=new ai(.06,.42,5,10);ke.scale(1,1,.4),ke.translate(0,.36,.04),K(Y(q(Ae,f.mb),q(ke,ce)),Ce*.22,.5,0,-Ce*.14)}if(w=="beruang"&&K(Y(S(.18,1,1,.6,f.mb,14),l(q(new At(.11,12,10),f.mw,0,0,.07),1,1,.6)),Ce*.46,.46,0,-Ce*.3),w=="babi"){let Ae=q(new en(.16,.3,10),f.mb,0,.1,0);Ae.scale.z=.5,K(Ae,Ce*.42,.46,.05,-Ce*.6)}if(w=="katak"){let Ae=q(new At(.13,14,10),f.mw,0,.03,.09);K(Y(q(new At(.17,14,10),f.mb),Ae,q(new At(.065,10,8),Ze({color:"#111"}),0,.03,.18)),Ce*.33,.56,.08,0)}}if(w=="bebek"){let Ce=Ze({color:"#ff8c1a"});p.add(l(q(new At(.2,16,10),Ce,0,.5,.42),1.35,.32,1.1));for(let Ae of[-1,1])p.add(q(new At(.05,10,8),Ze({color:"#111"}),Ae*.2,.62,.27))}if(w=="dino"){let Ce=Ze({color:"#ffd21f"});for(let Ae=0;Ae<6;Ae++){let ke=Ae*.42-.1,ye=q(new en(.1,.2,4),Ce);ye.position.set(0,.63*h(ke),-.54*c(ke)),ye.rotation.x=-ke,p.add(ye)}for(let Ae=-3;Ae<4;Ae++){let ke=q(new en(.045,.1,4),f.mw,Ae*.1,.5-.02*Ae*Ae,.36+0*Ae);ke.rotation.x=u,p.add(ke)}for(let Ae of[-1,1])p.add(q(new At(.06,10,8),Ze({color:"#111"}),Ae*.3,.56,.2))}if(w=="pisang"){let Ce=q(new cn(.05,.17,.36,10),f.mb,.03,.72,0);Ce.rotation.z=-.2,p.add(Ce,q(new cn(.055,.055,.08,10),Ze({color:"#5b3a1a"}),.075,.92,0))}if(w=="gaun"){let Ce=q(new At(.72,18,12,u,u,0,u*.62),Ze({color:"#fff",transparent:!0,opacity:.75,side:2}),0,.02,-.02);Ce.scale.set(1,1.15,.95),p.add(Ce)}f.cy=f.org?0:-.05,f.rx=f.org||f.plain?.6:.47,f.ry=f.org?.6:f.plain?.57:.5;let re=new At(1.012,40,30,.25,u-.5,.2,u-.4);re.scale(...ot),re.scale(1,1,1.02);let Re=f.fu={map:{value:null},ey:{value:new Xt},mo:{value:new Xt},bx:{value:new Xt(0,f.cy,f.rx,f.ry)},rim:{value:new ie},bl:{value:f.plain?1:0},lid:{value:new Ue},lk:{value:new Ue}};for(let Ce of["bul","squ","opn","cur","til","puc","tee","wav","crs","tn"])Re[Ce]={value:0};Re.bs={value:new Qe},Re.tg={value:new Qe};let Oe=new Gt(re,new Jn({uniforms:Re,vertexShader:Ie,fragmentShader:Ye,transparent:!0}));if(Oe.renderOrder=2,p.add(Oe),f.eyes=[-1,1].map(Ce=>{let Ae=new qt,ke=q(M(D(),.12,.03),new Zt({color:"#f0183f"}));l(ke,.34,.34,.4);let ye=q(M(ee(),.12,.03),new Zt({color:"#ffc400"}));l(ye,.36,.36,.4);let Pe=new Zt({color:"#0a0a0a"}),et=Y(de(A(.27,.05,.03,Pe,0,0,0,.005),0,0,.75),de(A(.27,.05,.03,Pe,0,0,0,.005),0,0,-.75));return Ae.add(ke,ye,et),p.add(Ae),{e:Ae,h:ke,st:ye,x:et,s:Ce}}),f.earF=new qt,f.snF=new qt,p.add(f.earF,f.snF),f.tail=new qt,f.tail.position.set(0,.4,-.28),f.g.add(f.tail),!f.plain)if(w=="dino"){let Ce=new en(.2,.7,12);Ce.rotateX(-u/2-.25),Ce.translate(0,-.05,-.3),f.tail.add(q(Ce,f.mb))}else!f.org&&w!="katak"&&w!="pisang"&&f.tail.add(q(new At(.12,12,10),f.mw));f.acc={},f.accG=new qt,p.add(f.accG),f.p={}}look(w){let f=this;Te(w);let S=Ee[w.m],N={..._e,...S},p=ue(w);f.F=N,f.E=Z[w.e]||Z.biasa,f.gm=w.g??S.g??.15;let _=w.w&&w.w[0]=="#"?w.w:"",C=w.m=="kucing"?we[_?"putih":p]:S.c,O=f.fu,X=!!S.foto;O.map.value=xe[p]||xe.hitam,O.ey.value.set(N.ex,N.ey,N.er,0),O.mo.value.set(.5,N.my,N.mw,0),O.tn.value=_&&!X?1:0,O.bs.value.set(C),_&&O.tg.value.set(_);let K=_||C,ce=(Re,Oe)=>"#"+new Qe(Re).multiplyScalar(Oe).getHexString(),re=(Re,Oe)=>"#"+new Qe(Re).lerp(new Qe("#fff"),Oe).getHexString();if(f.nm=S.nm,f.plain){let Re=pe[w.m=="f1"?X?"hitam":"babi":w.m=="f2"?X?"hitam":"anjing":p];f.rx=X?.47:.6,f.ry=X?.5:.57,O.bx.value.set(0,f.cy,f.rx,f.ry),O.bl.value=X?0:1;let Oe=new Qe("#fff");if(_){let Ce=new Qe(_),Ae=new Qe(X?"#ffffff":C);Oe.setRGB(y(1.5,Ce.r/g(.05,Ae.r)),y(1.5,Ce.g/g(.05,Ae.g)),y(1.5,Ce.b/g(.05,Ae.b)))}f.mb.map=_&&X?null:Re,f.mb.color.copy(Oe),S.lengan?(f.ml.map=null,f.ml.color.set(_?ce(_,.35):S.lengan)):(f.ml.map=f.mb.map,f.ml.color.copy(Oe)),S.kaki&&!(w.m=="kucing"&&["hitam","putih"].includes(p)&&!_)?(f.mk.map=null,f.mk.color.set(_&&!["anjing","kucing","kelinci","harimau","monyet","bebek","ayam","emot"].includes(w.m)?ce(_,.6):S.kaki)):(f.mk.map=f.mb.map,f.mk.color.copy(Oe)),f.bel.visible=!!S.perut,S.perut&&f.mp.color.set(_&&["babi","katak","koala"].includes(w.m)?re(_,.5):S.perut),f.mb.emissive.set(K).multiplyScalar(.15),f.ml.emissive.copy(S.lengan?f.ml.color:f.mb.emissive).multiplyScalar(S.lengan?.1:1),f.mk.emissive.copy(f.mk.map?f.mb.emissive:f.mk.color).multiplyScalar(f.mk.map?1:.14),f.mp.emissive.copy(f.mp.color).multiplyScalar(.14),[f.mb,f.ml,f.mk].forEach(Ce=>Ce.needsUpdate=!0)}else f.mb.color.set(w.col||at[f.sp].cols[0]),f.ms.color.set(X?S.c:K);f.fitur(N,w,K,ce,re),f.md.color.set(X?"#2b201c":K),f.mb.needsUpdate=!0,f.eyes.forEach(Re=>{let Oe=.5+Re.s*(.5-N.ex),Ce=(Oe-.5)*2*f.rx,Ae=f.cy+(N.ey-.5)*2*f.ry;Re.e.position.set(Ce,Ae,ot[2]*Math.sqrt(g(0,1-(Ce/ot[0])**2-(Ae/ot[1])**2))+.05),Re.e.rotation.y=Re.s*.35}),f.eyY=f.eyes[0].e.position.y,f.accG.clear(),Ke[w.acc]?.f&&f.accG.add(Ke[w.acc].f(f))}fitur(w,f,S,N,p){let _=this,C=_.earF,O=_.snF,X=(...Ae)=>{Ae.forEach(ke=>C.add(ke))};C.clear(),O.clear(),_.jaw=null;let K=_.plain?_.mb:Ze({color:S}),ce=(Ae,ke=28)=>Ze({color:Ae,shininess:ke,emissive:new Qe(Ae).multiplyScalar(.14)}),re=(Ae,ke,ye,Pe,et,Tt=1,Nt=1,Rn=1,Yt=18)=>l(q(new At(Ae,Yt,Math.round(Yt*.7)),ke,ye,Pe,et),Tt,Nt,Rn);if(_.plain||_.org){_.ears=_.plain?[]:_.ears;let Ae=(ke,ye,Pe,et,Tt)=>{let Nt=Y(ke);return Nt.position.set(ye,Pe,et),Nt.rotation.z=Tt,Nt.userData.rz=Tt,C.add(Nt),_.ears.push(Nt),Nt};_.org&&(_.ears=[]);for(let ke of[-1,1]){let ye=w.ear;if(ye=="kucing"||ye=="anjing"||ye=="babi"){let Pe=new Kn,et=ye=="kucing"?.4:ye=="anjing"?.34:.36;Pe.moveTo(-.2,0),Pe.quadraticCurveTo(-.12,et*.75,.01,et),Pe.quadraticCurveTo(.05,et*1.02,.08,et*.85),Pe.quadraticCurveTo(.17,et*.5,.21,0),Pe.lineTo(-.2,0);let Tt=Y(q(M(Pe,.1,.03),K)),Nt=q(M(Pe,.03,.005),ce(ye=="anjing"?"#fbeedd":ye=="babi"?N(S,.82):ue(f)=="hitam"&&f.m=="kucing"?"#4a3033":"#e59aa2"),0,.02,.05);l(Nt,.6,.68,1),Tt.add(Nt),l(Tt,ke,1,1);let Rn=Ae(Tt,ke*(ye=="babi"?.4:.36),ye=="babi"?.44:.42,ye=="babi"?.12:.02,-ke*(ye=="babi"?.5:.26));ye=="babi"&&(Tt.rotation.x=.85,Tt.position.z=.02)}if(ye=="bulat"){let[Pe,et,Tt,Nt,Rn]=w.e,Yt=Y(re(Pe,Rn?ce(Rn):K,0,0,0,1,1,.55));Nt&&Yt.add(re(Pe*.64,ce(Nt),0,-Pe*.05,Pe*.34,1,1,.5)),Ae(Yt,ke*et,Tt,0,-ke*.25)}if(ye=="panjang"){let Pe=new ai(.11,.5,6,14);Pe.scale(1,1,.5),Pe.translate(0,.34,0);let et=new ai(.06,.42,5,10);et.scale(1,1,.4),et.translate(0,.34,.04),Ae(Y(q(Pe,K),q(et,ce("#f6a3b2"))),ke*.2,.48,0,-ke*(ke>0?.12:.2))}if(ye=="sapi"){Ae(Y(re(.17,K,0,0,0,1.25,.62,.45),re(.1,ce("#f0a3a8"),0,-.01,.06,1.25,.6,.4)),ke*.7,.26,0,-ke*.25);let Pe=q(new en(.07,.24,12),ce("#e9dcc0"),ke*.24,.62,0);Pe.rotation.z=-ke*.3,X(Pe)}if(ye=="katak"&&Ae(Y(re(.19,K,0,0,0)),ke*.31,.42,.12,0),ye=="antena"){let Pe=F(.012,.012,.34,ce("#6f9a62"),ke*.2,.7,0,8);Pe.rotation.z=-ke*.3,X(Pe,re(.055,ce("#e8f06a",80),ke*.255,.87,0))}}if(w.ear=="jambul")for(let ke=-1;ke<2;ke++){let ye=q(new en(.04,.22,8),K,ke*.05,.68,0);ye.rotation.z=-ke*.45,X(ye)}if(w.ear=="jengger"&&[[-.13,.6,.09],[0,.67,.115],[.13,.61,.09]].forEach(([ke,ye,Pe])=>X(re(Pe,ce("#e02b2b"),0,ye,-ke,.55,1,1))),w.ear=="tunas"){X(F(.015,.02,.16,ce("#5f8f3a"),.05,.68,0,8));for(let ke of[-1,1]){let ye=re(.09,ce("#7cc04a"),.05+ke*.08,.78,0,1.1,.3,.6);ye.rotation.z=ke*.5,X(ye)}}if(w.ear=="pocong"){let ke=q(new en(.17,.34,14),K,0,.86,0);ke.rotation.x=u,X(ke,de($(.075,.03,ce("#cfc9b8"),0,.7,0),u/2),re(.12,K,0,.62,0,1.2,.7,1))}}let Re=(Ae,ke,ye=0)=>{let Pe=(Ae-.5)*2*_.rx,et=_.cy+(ke-.5)*2*_.ry;return[Pe,et,ot[2]*Math.sqrt(g(.02,1-(Pe/ot[0])**2-(et/ot[1])**2))+ye]},Oe=_.rx/.6,Ce=(Ae,ke,ye,Pe,et,Tt,Nt,Rn)=>{let Yt=Re(ye,Pe,et*Oe),Qs=re(Ae*Oe,ke,...Yt,Tt,Nt,Rn);return O.add(Qs),Qs};if(w.sn=="babi"){let Ae=ce(N(S,.93),50),ke=Re(.5,.4,.05*Oe),ye=new Kn;ye.absellipse(0,0,.135*Oe,.1*Oe,0,u*2);let Pe=q(M(ye,.17*Oe,.035*Oe),Ae,...ke);Pe.rotation.x=.04,O.add(Pe);for(let et of[-1,1]){let Tt=re(.03*Oe,ce(N(S,.38),5),ke[0]+et*.052*Oe,ke[1]+.004,ke[2]+.083*Oe,.8,1.25,.35);O.add(Tt)}}if(w.sn=="anjing"&&(Ce(.17,ce("#fbf1e2"),.5,.35,0,1.05,.72,.8),Ce(.058,ce("#17120f",90),.5,.425,.115,1.25,.85,.8)),w.sn=="kapibara"){let Ae=Ce(.25,ce(N(S,.92)),.5,.33,-.02,1.02,.8,.95);for(let ke of[-1,1])Ce(.026,ce("#2a1810"),.5+ke*.065,.4,.195,1,.75,.5)}if(w.sn=="panda"&&(Ce(.14,ce("#ffffff"),.5,.335,0,1.1,.75,.7),Ce(.052,ce("#17120f",90),.5,.385,.085,1.3,.8,.7)),w.sn=="koala"&&Ce(.13,ce("#2b272b",70),.5,.42,.02,.72,1.05,.7),w.sn=="sapi"){let Ae=ce(f.w?N(S,.85):"#f2aeb0",40);Ce(.21,Ae,.5,.33,-0,1.25,.78,.7);for(let ke of[-1,1])Ce(.032,ce("#6d3a40",5),.5+ke*.09,.365,.135,1,1.2,.5)}if(w.sn=="harimau"&&Ce(.05,ce("#e0788a",60),.5,.385,.02,1.35,.85,.7),w.sn=="bebek"){let Ae=ce("#ff8c1a",60);Ce(.17,Ae,.5,.42,.05,1.2,.36,1);let ke=Ce(.15,ce("#e87410",40),.5,.385,.035,1.05,.3,.85);_.jaw=[ke,ke.position.y]}if(w.sn=="ayam"){let Ae=ce("#ffa62e",60),ke=(Pe,et,Tt,Nt)=>{let Rn=Re(.5,et,.07*Oe),Yt=q(new en(.085*Oe,Tt*Oe,12),Nt,...Rn);return Yt.rotation.x=u/2+Pe,Yt.scale.x=1.15,O.add(Yt),Yt};ke(.12,.43,.26,Ae);let ye=ke(-.06,.395,.2,ce("#e88a1a",40));_.jaw=[ye,ye.position.y];for(let Pe of[-1,1])Ce(.055,ce("#e02b2b"),.5+Pe*.045,.29,.05,.8,1.35,.6)}if(_.tail.visible=!(_.plain&&w.nk),_.plain){_.tail.clear();let Ae=w.ear,ke=(ye,Pe)=>q(new Ws(new ns(ye.map(et=>e(...et))),26,Pe,8),K);if(Ae=="kucing")_.tail.add(ke([[0,0,0],[.1,0,-.2],[.34,.14,-.28],[.46,.42,-.22],[.38,.66,-.2]],.05));else if(Ae=="babi"){let ye=[];for(let Pe=0;Pe<=16;Pe++)ye.push([h(Pe*.8)*.055,.06+c(Pe*.8)*.055,-.08-Pe*.013]);_.tail.add(ke(ye,.022))}else if(Ae=="anjing"){let ye=[];for(let Pe=0;Pe<=12;Pe++)ye.push([.02,.12+c(Pe*.42-1.2)*.15,-.12-h(Pe*.42-1.2)*.13]);_.tail.add(ke(ye,.065))}else["harimau","monyet","rakun","sapi"].includes(f.m)?_.tail.add(ke([[0,0,0],[-.08,-.02,-.22],[-.34,.1,-.3],[-.5,.36,-.24],[-.42,.6,-.2]],f.m=="rakun"?.085:.042)):["katak","emot","alien","pocong","kentang"].includes(f.m)||_.tail.add(re(f.m=="kelinci"?.13:.09,K,0,.02,-.04))}}reset(){this.p={hw:1,x:0,y:0,z:0,ry:0,rx:0,rz:0,sq:1,s:1,hx:0,hy:0,hz:0,aL:[.05,.22],aR:[.05,.22],lL:0,lR:0,eye:"buka",lx:0,ly:0,lid:0,mouth:"w",brow:0,blush:1,walk:null,tail:0,ear:0,blink:1}}apply(w){let f=this,S=f.p,N=f.fu,p=S.y,_=S.rz,C=S.aL,O=S.aR,X=S.lL,K=S.lR;if(S.walk!=null){let jt=S.walk;X+=c(jt)*.8,K-=c(jt)*.8,p+=m(h(jt))*.05,_+=c(jt)*.09,S.keep||(C=[C[0]-c(jt)*.5,C[1]],O=[O[0]+c(jt)*.5,O[1]])}f.root.position.set(S.x,p,S.z),f.root.rotation.set(S.rx,S.ry,_),f.root.scale.setScalar(S.s);let ce=S.sq,re=f.gm,Re=S.walk!=null?c(S.walk*2)*.035*re:c(w*7)*.012*re;f.g.scale.set(1/Math.sqrt(ce),ce,1/Math.sqrt(ce));let Oe=f.org?.45:1;f.body.scale.set(1+.55*re*Oe+Re,1+.04*re-Re,1+.46*re*Oe+Re),f.head.scale.set((1+.13*re)*S.hw,1-.02*re-(S.hw-1)*.35,1+.05*re),f.head.rotation.set(S.hx,S.hy,S.hz),f.aL.rotation.set(-C[0],0,-C[1]),f.aR.rotation.set(-O[0],0,O[1]),[[f.aL,C,-1],[f.aR,O,1]].forEach(([jt,Pi,Au])=>{let Dr=g(s(Pi[1],1,2),s(Pi[0],1.7,2.2));jt.position.set(Au*(.29+.22*Dr+.1*re),.84+.07*Dr-.03*re,.08*Dr);let lc=1+.38*re;jt.scale.set(lc,1+.6*Dr,lc)}),f.lL.position.x=-.15-.06*re,f.lR.position.x=.15+.06*re;for(let jt of[f.lL,f.lR])jt.scale.set(1+.35*re,1,1+.35*re);f.lL.rotation.x=-X,f.lR.rotation.x=-K,f.tail.rotation.set(0,c(w*2.6)*.25+S.tail,0),f.ears.forEach((jt,Pi)=>{jt.rotation.z=jt.userData.rz+(Pi?-1:1)*S.ear});let Ce=S.eye,Ae=S.mouth,ke=(w+.7)%3.1,ye=S.blink&&ke<.16&&Ce=="buka"?1:0,Pe=(jt,Pi)=>N[jt].value=Pi,et=f.E,Tt={senyum:1.3,buka:.6,lebar:1,sedih:-1.6,mewek:-1.6,gigi:.4}[Ae]||(Ce=="senang"?.9:0),Nt={buka:.55,lebar:1,o:.85,o2:.4,mewek:.6,gigi:.42}[Ae]||0,Rn={cium:1,gembung:.6,o:.35,o2:.6}[Ae]||0;Pe("bul",(Ce=="kaget"?1.75:Ce=="kecil"?.7:1)*(Ce=="kaget"?y(1.15,et.bul||1):et.bul||1)),Pe("squ",Ce=="senang"?.42:et.squ||1),Pe("til",(S.brow||0)*.8+(et.til||0));let Yt=g(ye,S.lid*.45,et.lid||0,Ce=="merem"?1:0);Ce=="kaget"&&(Yt=0),N.lid.value.set(Yt,Ce=="kedip"?1:Yt),N.lk.value.set(S.lx,S.ly),Pe("crs",et.crs||0);let Qs=g(Nt,et.opn||0);Pe("opn",f.nm?0:Qs),f.jaw&&(f.jaw[0].position.y=f.jaw[1]-.075*Qs,f.jaw[0].rotation.z=0),Pe("cur",Tt||et.cur||0),Pe("puc",Rn||et.puc||0),Pe("tee",Ae=="gigi"||Ae=="lebar"?1:0),Pe("wav",Ae=="ombak"?1:0),f.eyes.forEach(jt=>{jt.h.visible=Ce=="cinta",jt.st.visible=Ce=="bintang",jt.x.visible=Ce=="silang";let Pi=1+.13*c(w*11);jt.e.scale.setScalar(Pi)})}}let Ke={polos:{n:"Polos"},pita:{n:"Pita",f:()=>{let d=v("#ff4f7f",.55),w=Y(L(.06,d));for(let f of[-1,1]){let S=q(new en(.12,.2,20),d,f*.12,0,0);S.rotation.z=f*u/2,S.scale.z=.55,w.add(S)}return w.position.set(.3,.56,.2),w.rotation.set(-.3,.2,-.35),w}},pesta:{n:"Topi pesta",f:()=>{let d=ne(256,128,(S,N,p)=>{S.fillStyle="#ff4f7f",S.fillRect(0,0,N,p);let _=["#ffd23f","#ffffff","#3fc1ff"];for(let C=0;C<8;C++)S.fillStyle=_[C%3],S.beginPath(),S.moveTo(C*32,0),S.lineTo(C*32+14,0),S.lineTo(C*32+46,p),S.lineTo(C*32+32,p),S.fill()}),w=q(new en(.22,.46,32),new Pt({map:d,roughness:.5}),0,.22,0),f=Y(w,L(.07,v("#ffd23f",.8),0,.46,0));return f.position.set(.06,.5,.05),f.rotation.z=-.12,f}},mahkota:{n:"Mahkota",f:()=>{let d=v("#ffc53a",.22,.85),w=Y(q(new cn(.24,.22,.12,32,1,!0),new Pt({color:"#ffc53a",roughness:.22,metalness:.85,side:2})));for(let f=0;f<7;f++){let S=f/7*u*2,N=q(new en(.055,.16,12),d,c(S)*.235,.12,h(S)*.235);w.add(N,L(.028,v(f%2?"#ff3d6e":"#3fb6ff",.1),c(S)*.235,.21,h(S)*.235,12))}return w.position.set(0,.58,.02),w}},hitam:{n:"Kacamata hitam",f:d=>{let w=v("#050505",.4),f=v("#ffffff",.4),S=Y(A(1.06,.055,.06,w,0,.1,0,.002));for(let _ of[-1,1])S.add(A(.38,.055,.06,w,_*.24,.05,0,.002),A(.32,.055,.06,w,_*.24,0,0,.002),A(.2,.055,.06,w,_*.24,-.05,0,.002),A(.055,.055,.065,f,_*.24-.1,.05,0,.002),A(.055,.055,.065,f,_*.24-.045,0,0,.002));return S.position.set(0,d.eyY,.62),S;let N=v("#0b0b10",.06,.3),p=Y();for(let _ of[-1,1]){let C=A(.3,.2,.05,N,_*.2,0,0,.08);C.rotation.y=_*.28,p.add(C)}return p.add(A(.12,.035,.04,N,0,.05,.03,.01)),p.position.set(0,d.sp=="katak"?.42:.04,d.sp=="katak"?.6:.68),p}},bulat:{n:"Kacamata bulat",f:d=>{let w=v("#d19a3a",.2,.9),f=Y();for(let S of[-1,1]){let N=$(.15,.014,w,S*.22,0,0);N.rotation.y=S*.3,f.add(N)}return f.add(F(.01,.01,.12,w,0,.03,.03).rotateZ(u/2)),f.position.set(0,d.eyY,.6),f}},headphone:{n:"Headphone",f:()=>{let d=v("#ff5d8a",.35),w=Y($(.66,.04,d,0,0,0,u));for(let f of[-1,1]){let S=F(.17,.17,.13,d,f*.68,-.02,0);S.rotation.z=u/2;let N=F(.12,.12,.15,v("#fff",.4),f*.68,-.02,0);N.rotation.z=u/2,w.add(S,N)}return w}},syal:{n:"Syal",f:()=>{let d=v("#e23b4e",.95),w=v("#fff3e4",.95),f=$(.33,.1,d,0,-.56,.02);f.rotation.x=u/2,f.scale.z=.9;let S=A(.17,.36,.08,d,.2,-.74,.33,.03),N=A(.17,.05,.085,w,.2,-.84,.33,.01);return Y(f,S,N)}},peci:{n:"Peci",f:()=>{let d=Y(q(new cn(.4,.43,.3,24),v("#141316",.8)));return d.scale.z=.85,d.position.set(0,.6,-.02),d.rotation.x=-.08,d}},helmproyek:{n:"Helm proyek",f:()=>{let d=v("#ffd21f",.35),w=q(new At(.56,22,10,0,u*2,0,u/2),d);w.scale.set(1,.72,.9);let f=q(new cn(.66,.66,.04,24),d,0,0,.05);f.scale.z=.95;let S=Y(w,f,A(.1,.05,.95,d,0,.4,0,.01));return S.position.set(0,.38,0),S.rotation.x=-.14,S}},santa:{n:"Topi Santa",f:()=>{let d=v("#dd2136",.9),w=v("#ffffff",.95),f=q(new Ws(new ns([e(0,0,0),e(.02,.25,0),e(.2,.4,0),e(.42,.28,.03)]),20,.1,14),d),S=q(new en(.34,.5,28),d,0,.2,0),N=$(.34,.075,w,0,0,0);N.rotation.x=u/2;let p=Y(S,f,N,L(.09,w,.45,.24,.03));return p.position.set(.02,.5,.02),p.rotation.z=-.1,p}},bunga:{n:"Bunga telinga",f:()=>{let d=Y(L(.05,v("#ffd23f",.6)));for(let w=0;w<6;w++){let f=w/6*u*2,S=L(.065,v("#fff",.7),h(f)*.085,c(f)*.085,0,14);S.scale.z=.45,d.add(S)}return d.position.set(.42,.36,.38),d.rotation.set(-.3,.7,0),d}},helm:{n:"Topi kuncup",f:()=>{let d=v("#57a845",.5),w=S=>{let N=L(.13,d,S*.12,.17,0,18);return N.scale.set(1.1,.25,.6),N.rotation.z=S*.5,N},f=Y(F(.018,.022,.2,d,0,.07,0),w(1),w(-1));return f.position.set(0,.56,.02),f}}},Ne,ct,tt,St,mt=()=>{let d=tt.image,w=d.getContext("2d");w.fillStyle="#d9b77e",w.fillRect(0,0,384,512),w.fillStyle="rgba(120,70,20,.18)";for(let f=0;f<40;f++)w.fillRect(a(f)*384,a(f+9)*512,30*a(f+3),3);w.fillStyle="#2a1708",w.textAlign="center",w.font="900 82px Georgia,serif",w.fillText("DICARI",192,86),w.drawImage(Ne.image,62,108,260,260),w.globalCompositeOperation="color",w.fillStyle="#a8783c",w.fillRect(62,108,260,260),w.globalCompositeOperation="source-over",w.strokeStyle="#2a1708",w.lineWidth=6,w.strokeRect(62,108,260,260),w.font="700 34px Georgia,serif",w.fillText("PENCURI HATI",192,416),w.font="700 30px Georgia,serif",w.fillText("Hadiah: seblak 1",192,466),tt.needsUpdate=!0},Se={kamera(){let d=v("#f6ead0",.42),w=v("#1c1a20",.35),f=v("#e5345a",.3),S=v("#cfd3da",.2,.9),N=Y(A(.62,.4,.26,d,0,0,0,.07),A(.66,.13,.36,d,0,-.17,.04,.05),A(.625,.05,.265,f,0,.02,0,.01)),p=Y(F(.15,.16,.1,w),F(.125,.13,.12,S),F(.1,.1,.14,w),F(.075,.075,.145,v("#25305c",.05,.4)),L(.022,v("#fff",.1,0,{emissive:"#fff"}),-.025,.075,-.025,10));return p.rotation.x=u/2,p.position.set(0,.03,.17),N.add(p,A(.14,.09,.04,v("#fff",.15,0,{emissive:"#fff6d0",emissiveIntensity:.35}),.2,.12,.13,.02),A(.1,.07,.04,w,-.2,.12,.13,.02),F(.035,.035,.05,f,-.22,.22,.02),A(.46,.02,.03,w,0,-.19,.215,.005),A(.18,.09,.16,d,.12,.23,-.02,.03)),N},foto(){let d=Y(A(.62,.74,.03,v("#fffdf7",.6),0,0,0,.02)),w=le(.52,.52,Ne);w.position.set(0,.05,.0165);let f=le(.52,.52,ne(8,8,S=>{S.fillStyle="#5b7480",S.fillRect(0,0,8,8)}),{transparent:!0});return f.position.set(0,.05,.0175),d.add(w,f),d.userData.dev=f.material,f.material.userData.foto=1,d},bingkai(){let d=Y(A(.86,.86,.07,v("#7a4a22",.6),0,0,0,.02),A(.74,.74,.08,v("#d8a83c",.5),0,0,0,.01)),w=le(.66,.66,Ne);return w.position.z=.045,d.add(w),d},hp(){let d=Y(A(.36,.68,.05,v("#24202c",.25),0,0,0,.06));return d.userData.scr=le(.31,.62,ne(256,512,He)),d.userData.scr.position.z=.0265,d.add(d.userData.scr,F(.03,.03,.02,v("#111",.1),-.1,.26,-.03).rotateX(u/2)),d},hpfoto(){let d=Y(A(.5,.875,.05,v("#24202c",.25),0,0,0,.07)),w=le(.45,.45*1.8,Ne),f=w.geometry.attributes.uv;for(let S=0;S<4;S++)f.setX(S,.5+(f.getX(S)-.5)/1.8);return w.position.z=.0265,d.add(w),d},buket(){let d=Y(),w=q(new en(.24,.6,28,1,!0),new Pt({color:"#fff2dc",roughness:.8,side:2}),0,-.2,0);w.rotation.x=u,d.add(w),["#ff4f7f","#ff8fb0","#ffd23f","#ffffff","#ff6b4a","#c78cff","#ff4f7f"].forEach((N,p)=>{let _=p*2.4,C=p?.13:0,O=Y(L(.035,v(p==2?"#a86a1c":"#ffd23f",.6),0,.03,0,12));for(let X=0;X<7;X++){let K=X/7*u*2,ce=L(.05,v(N,.7),h(K)*.065,0,c(K)*.065,12);ce.scale.y=.5,O.add(ce)}O.position.set(h(_)*C,.15+(p?0:.06),c(_)*C),O.rotation.set(c(_)*.5,0,-h(_)*.5),d.add(O)});for(let N=0;N<8;N++){let p=N*.8,_=L(.07,v("#4fa35a",.7),h(p)*.2,.09,c(p)*.2,10);_.scale.set(1,.35,.6),d.add(_)}let S=$(.1,.02,v("#ff4f7f",.5),0,-.22,0);return S.rotation.x=u/2,d.add(S),d},hati(){return Y(l(q(M(D(),.36,.14),v("#ff2f5e",.18)),1))},mangkuk(){let d=Y(),w=[];for(let _=0;_<=12;_++){let C=_/12*u/2;w.push(new Ue(.12+.26*c(C),-.2+.22*(1-h(C))))}let f=q(new br(w,40),new Pt({color:"#e33e4b",roughness:.25,side:2}));d.add(f,F(.13,.15,.05,v("#e33e4b",.25),0,-.21,0),de($(.38,.018,v("#fff",.3),0,.02,0),u/2));let S=d.userData.isi=Y(F(.355,.34,.03,v("#e0a04a",.2),0,-.02,0));for(let _=0;_<9;_++){let C=$(.09+.03*(_%4),.017,v("#ffe08a",.5),(a(_)-.5)*.25,.01,(a(_+9)-.5)*.25);C.rotation.x=u/2+(a(_+3)-.5)*.5,S.add(C)}for(let _=0;_<3;_++)S.add(L(.075,v("#8a5a3c",.7),.14-.12*_,.03,-.15+.03*_,16));let N=L(.085,v("#fff",.4),.17,.03,.1,16);N.scale.y=.5;let p=L(.05,v("#ffb11f",.3),.17,.055,.1,14);p.scale.y=.5,S.add(N,p);for(let _=0;_<8;_++)S.add(A(.03,.012,.03,v("#4caf50",.6),(a(_+20)-.5)*.5,.025,(a(_+30)-.5)*.5,.004));return d.add(S),d},sumpit(){let d=Y();for(let w of[-1,1]){let f=F(.014,.009,.75,v("#8b5a2b",.6),w*.03,.2,0);f.rotation.z=w*.05,d.add(f)}for(let w=0;w<5;w++)d.add(j([[(w-2)*.018,-.12],[(w-2)*.022+.01,-.3],[(w-2)*.018-.01,-.5]],.011,v("#ffe08a",.5),!1,10));return d},boba(){let d=Y(q(new cn(.18,.135,.46,32),new ss({color:"#e7b98a",roughness:.12,transmission:0,clearcoat:1})),F(.192,.192,.03,v("#fff",.2),0,.24,0)),w=l(L(.185,new ss({color:"#fff",roughness:.05,transparent:!0,opacity:.45}),0,.25,0),1,.55,1);w.castShadow=!1,d.add(w,de(F(.026,.026,.55,v("#ff4f7f",.3),.04,.42,0),0,0,-.12));for(let S=0;S<18;S++){let N=S*2.4,p=-.19+.045*T(S/7);d.add(L(.03,v("#2a1712",.15),h(N)*(.137+.004*T(S/7)),p,c(N)*(.137+.004*T(S/7)),12))}let f=q(M(D(),.05,.01),v("#fff",.4),0,.05,.165);return l(f,.14),d.add(f),d},kopi(){let d=Y(q(new cn(.17,.14,.28,32),v("#fff6e8",.25)),F(.15,.15,.01,v("#4b2a1a",.2),0,.137,0),de($(.09,.025,v("#fff6e8",.25),.2,0,0),0,0,0)),w=q(M(D(),.04,.01),v("#ff4f7f",.4),0,0,.158);return l(w,.12),d.add(w),d},kue(){let d=Y(F(.62,.62,.03,v("#fff",.2),0,.015,0),F(.46,.46,.26,v("#ffc3d2",.6),0,.16,0),F(.32,.32,.22,v("#fff3e0",.6),0,.4,0));for(let w=0;w<16;w++){let f=w/16*u*2;if(d.add(L(.055,v("#fff",.5),h(f)*.44,.29,c(f)*.44,12)),w<11){let S=w/11*u*2;d.add(L(.045,v("#ff6d92",.5),h(S)*.3,.51,c(S)*.3,12))}}for(let w=0;w<6;w++){let f=w/6*u*2,S=q(new en(.045,.09,14),v("#e8243c",.3),h(f)*.39,.335,c(f)*.39);S.rotation.x=u,d.add(S)}d.userData.api=[];for(let w=0;w<3;w++){let f=(w-1)*.15;d.add(F(.018,.018,.18,v(["#3fb6ff","#ffd23f","#7ed36b"][w],.4),f,.6,.02));let S=l(L(.035,new Zt({color:"#ffb52e"}),f,.73,.02,12),.8,1.6,.8);S.castShadow=!1,d.add(S),d.userData.api.push(S)}return d},kado(){let d=Y(A(.62,.5,.62,v("#7d5bd6",.45),0,.25,0,.03));d.add(A(.12,.505,.63,v("#ffd23f",.35),0,.25,0,.01),A(.63,.505,.12,v("#ffd23f",.35),0,.25,0,.01));let w=d.userData.tutup=Y(A(.68,.12,.68,v("#8f6fe6",.45),0,0,0,.03),A(.12,.125,.69,v("#ffd23f",.35),0,0,0,.01),A(.69,.125,.12,v("#ffd23f",.35),0,0,0,.01));for(let f of[-1,1]){let S=$(.1,.032,v("#ffd23f",.35),f*.1,.13,0);S.rotation.z=f*.4,w.add(S)}return w.position.y=.55,d.add(w),d},tinju(){let d=Y(),w=v("#e8263d",.25);d.add(l(L(.22,w,0,.62,0),1,1.05,.95),l(L(.09,w,.19,.56,.06),1,1.4,1),F(.13,.13,.12,v("#fff",.5),0,.4,0));let f=[];for(let S=0;S<60;S++)f.push([h(S*.7)*.08,S/60*.4,c(S*.7)*.08]);return d.add(j(f,.016,v("#c7ccd4",.2,.9),!1,160)),d},mik(){return Y(F(.045,.03,.34,v("#2a2630",.3)),L(.085,v("#c9ced6",.35,.8),0,.21,0),de($(.075,.014,v("#ff4f7f",.3),0,.17,0),u/2))},gitar(){let d=v("#d9893d",.3),w=new Kn;w.moveTo(0,-.32),w.bezierCurveTo(-.34,-.32,-.32,-.02,-.17,.02),w.bezierCurveTo(-.1,.06,-.24,.12,-.2,.24),w.bezierCurveTo(-.14,.36,.14,.36,.2,.24),w.bezierCurveTo(.24,.12,.1,.06,.17,.02),w.bezierCurveTo(.32,-.02,.34,-.32,0,-.32);let f=Y(q(M(w,.12,.02),d),de(F(.075,.075,.005,v("#2b1609",.5),0,.05,.062),u/2),A(.06,.6,.04,v("#4a2b18",.5),0,.62,.05,.01),A(.1,.14,.04,d,0,.96,.05,.02),A(.16,.03,.03,v("#4a2b18",.5),0,-.16,.07,.005));for(let S=0;S<4;S++){let N=F(.003,.003,1.08,v("#eee",.2,.8),-.018+S*.012,.38,.082);f.add(N)}return f},toa(){let d=Y(q(new cn(.09,.27,.42,32,1,!0),new Pt({color:"#fff",roughness:.3,side:2})),F(.1,.1,.16,v("#e8344f",.3),0,.27,0),de($(.27,.025,v("#e8344f",.3),0,-.21,0),u/2),A(.06,.2,.07,v("#2a2630",.4),0,.22,-.15,.02));return d.rotation.x=-u/2,Y(d)},papan(){let d=Y(A(1.15,.6,.05,v("#f1cf9b",.7),0,0,0,.05),F(.028,.028,.7,v("#b97b45",.7),0,-.5,-.02)),w=document.createElement("canvas");w.width=512,w.height=256;let f=new _r(w);f.colorSpace=Wt;let S=le(1.05,.525,f,{transparent:!0});return S.position.z=.028,d.add(S),d.userData.tulis=N=>{if(d.userData.x==N)return;d.userData.x=N;let p=w.getContext("2d");p.clearRect(0,0,512,256),p.fillStyle="#b01f45",p.textAlign="center",p.textBaseline="middle";let _=150;do p.font=`800 ${_}px "Baloo 2",sans-serif`,_-=6;while(p.measureText(N).width>470&&_>30);p.fillText(N,256,136),f.needsUpdate=!0},d},laptop(){let d=v("#c9cfd9",.3,.6),w=Y(A(.8,.52,.03,d,0,.26,0,.03)),f=le(.73,.45,ne(256,160,(N,p,_)=>{N.fillStyle="#1d2440",N.fillRect(0,0,p,_);for(let C=0;C<9;C++)N.fillStyle=["#ff8fb0","#7be0c3","#ffd479","#9db4ff"][C%4],N.fillRect(14+C%3*14,14+C*15,40+a(C)*120,7)}));f.position.set(0,.26,.017);let S=l(q(M(D(),.03,.01),v("#fff",.3)),.12);return S.position.set(0,.26,-.018),w.add(f,S),w.position.set(0,.02,-.26),w.rotation.x=-.2,Y(A(.8,.03,.52,d,0,0,0,.02),A(.7,.012,.26,v("#2c3040",.6),0,.018,-.06,.005),w)},meja(){let d=v("#dba56c",.55),w=Y(A(1.9,.08,.8,d,0,.62,0,.03));for(let f of[-.85,.85])for(let S of[-.3,.3])w.add(F(.04,.03,.6,d,f,.3,S));return w},bantal(){let d=l(L(.42,v("#ffd3de",.95)),1.25,.42,.8);return Y(d)},selimut(){let d=ne(256,256,f=>{f.fillStyle="#8fb7f2",f.fillRect(0,0,256,256),f.fillStyle="#fff";for(let S=0;S<5;S++)for(let N=0;N<5;N++)f.beginPath(),f.arc(S*52+N%2*26,N*52+14,8,0,7),f.fill()}),w=new At(.7,40,26,0,u*2,0,u/2);return w.scale(1.15,.72,1.02),Y(q(w,new Pt({map:d,roughness:.95})),de(l($(.72,.07,v("#fff",.95),0,.03,0),1.12,1,1),u/2))},payung(){let d=Y(),w=8;for(let f=0;f<w;f++){let S=new At(.95,8,10,f/w*u*2,u*2/w,0,1.15);S.scale(1,.62,1),d.add(q(S,new Pt({color:f%2?"#fff":"#ff5d86",roughness:.5,side:2}),0,-.35,0))}return d.add(F(.018,.018,1.35,v("#6b4630",.5),0,-.42,0),$(.07,.018,v("#6b4630",.5),.07,-1.1,0,-u),L(.03,v("#6b4630"),0,.26,0)),d},terompet(){let d=Y(q(new cn(.16,.03,.55,28,1,!0),new Pt({map:ne(128,128,w=>{w.fillStyle="#ffd23f",w.fillRect(0,0,128,128),w.fillStyle="#e8344f";for(let f=0;f<8;f+=2)w.fillRect(0,f*16,128,16)}),side:2,roughness:.35})));for(let w=0;w<12;w++){let f=w/12*u*2,S=A(.03,.12,.01,v(["#3fb6ff","#ff4f7f","#7ed36b"][w%3],.5),h(f)*.18,.3,c(f)*.18,.004);S.rotation.z=-h(f)*.6,S.rotation.x=c(f)*.6,d.add(S)}return d.rotation.x=u/2,Y(d)},balon(){let d=Y();return[["#ff4f7f",-.22,0],["#3fb6ff",.22,.05],["#ffd23f",0,.35]].forEach(([w,f,S])=>{let N=l(L(.23,new ss({color:w,roughness:.15,clearcoat:1}),f,S,0),1,1.18,1);d.add(N,j([[f,S-.27],[f*.5,-.6],[0,-1]],.005,v("#fff",.5),!1,10))}),d},dompet(){let d=v("#6b3f22",.8),w=Y(A(.62,.46,.05,d,0,0,0,.03)),f=le(.4,.36,Ne),S=f.geometry.attributes.uv;f.position.set(0,0,.03);let N=new qt,p=A(.62,.46,.05,d,0,.23,0,.03),_=le(.5,.34,ne(64,48,C=>{C.fillStyle="#8a5633",C.fillRect(0,0,64,48),C.fillStyle="#e34b5c",C.fillRect(6,8,40,26),C.fillStyle="#4d86d6",C.fillRect(12,14,44,28)}));return _.position.set(0,.23,-.03),_.rotation.y=u,N.add(p,_),N.position.set(0,-.23,.05),w.add(f,N),w.userData.tutup=N,w},kaosfoto(){let d=new At(.365,24,16,u/2-.8,1.6,u/2-.78,1.56);return d.scale(.99,1.14,.9),Y(new Gt(d,new Zt({map:Ne})))},spanduk(){let d=Y(A(2.7,1.5,.03,v("#e3202f",.8),0,0,0,.01)),w=le(1.2,1.2,Ne);w.position.set(-.6,0,.02);let f=ne(384,384,N=>{N.fillStyle="#fff",N.textAlign="center",N.font='900 92px "Arial Black",Arial,sans-serif',["MILIK","SAYA"].forEach((p,_)=>N.fillText(p,192,140+_*96))}),S=le(1.3,1.3,f,{transparent:!0});S.position.set(.66,0,.02),d.add(w,S);for(let N of[-1,1])d.add(F(.008,.008,2.4,v("#777"),N*1.3,1.9,0,6));return d},kanvas(){let d=v("#b57a45",.8),w=Y(A(1.02,1.02,.06,v("#fff",.8),0,1,0,.01)),f=le(.94,.94,Ne);f.position.set(0,1,.035),w.add(f);for(let N of[-1,1]){let p=F(.03,.03,1.75,d,N*.38,.8,-.08,8);p.rotation.z=-N*.12,w.add(p)}let S=F(.03,.03,1.7,d,0,.75,-.4,8);return S.rotation.x=.35,w.add(S,A(1.1,.05,.14,d,0,.46,.02,.01)),w},kuas(){return Y(F(.018,.018,.42,v("#d9a05b",.7),0,0,0,8),F(.028,.012,.1,v("#e3203f",.8),0,.25,0,8))},poster(){let d=Y(A(.96,1.28,.02,v("#b9925a",.9),0,0,0,.005)),w=le(.94,1.26,tt);w.position.z=.013,d.add(w);for(let f of[-1,1])d.add(q(new At(.03,8,6),v("#777"),f*.4,.57,.02));return d},palu(){let d=Y(F(.028,.028,.5,v("#c98f4e",.8),0,0,0,8)),w=F(.07,.07,.26,v("#777b84",.5,.8),0,.26,0,10);return w.rotation.x=u/2,d.add(w),d},tv(){let d=Y(A(1.3,1.05,.7,v("#5a4636",.7),0,.62,-.1,.06),A(.98,.8,.04,v("#1b1b1e",.4),-.1,.64,.26,.08)),w=le(.84,.68,Ne);w.position.set(-.1,.64,.285);let f=ne(48,40,N=>{for(let p=0;p<1920;p++){let _=a(p)*255|0;N.fillStyle=`rgb(${_},${_},${_})`,N.fillRect(p%48,p/48|0,1,1)}});f.magFilter=dn,f.wrapS=f.wrapT=Zn;let S=le(.84,.68,f,{transparent:!0});S.position.set(-.1,.64,.29),d.add(w,S);for(let N of[.84,.66])d.add(F(.05,.05,.05,v("#c9b37a"),.51,N,.27,12).rotateX(u/2));for(let N of[-1,1]){let p=F(.01,.01,.7,v("#999"),N*.2,1.42,-.1,6);p.rotation.z=-N*.5,d.add(p)}for(let N of[-1,1])d.add(F(.03,.02,.2,v("#3a2c20"),N*.5,.05,-.1,8));return d.userData.semut=S,S.material.userData.foto=1,d},guling(){let d=new ai(.3,1,6,16);d.scale(1,1,.7);let w=q(d,v("#f3f0f7",.95)),f=le(.5,.72,Ne),S=f.geometry.attributes.uv;for(let N=0;N<4;N++)S.setX(N,.5+(S.getX(N)-.5)*.7);return f.position.set(0,.08,.215),Y(w,f)},fotokaki(){let d=Y(A(1.1,1.26,.05,v("#fffef8",.8),0,.98,0,.02)),w=le(.94,.94,Ne);w.position.set(0,1.06,.03),d.add(w);let f=v("#e8b48c",.8),S=v("#1a1a1c",.7),N=(p,_,C)=>{let O=new qt;return O.position.set(p,_,0),O.add(F(.04,.035,C,f,0,-C/2,0,8)),O};return d.userData.kk=[-1,1].map(p=>{let _=N(p*.24,.38,.32);return _.add(l(q(new At(.08,10,8),S,0,-.33,.05),1,.6,1.6)),d.add(_),_}),d.userData.tt=[-1,1].map(p=>{let _=N(p*.55,.95,.42);return _.add(q(new At(.06,10,8),f,0,-.44,0)),d.add(_),_}),d},balonfoto(){let d=Y();[["#e3203f",-.2,1.5],["#2f7be0",.22,1.55],["#ffd21f",0,1.86]].forEach(([S,N,p])=>d.add(l(L(.24,Ze({color:S,shininess:60}),N,p,0,16),1,1.16,1),j([[N,p-.28],[N*.4,.9],[0,.45]],.007,v("#555"),!1,8)));let w=Y(A(.72,.84,.03,v("#fffef8",.8),0,0,0,.01)),f=le(.6,.6,Ne);return f.position.set(0,.05,.018),w.add(f),d.add(w),d},kuefoto(){let d=Y(Se.kue());d.userData=d.children[0].userData;let w=Y(A(.52,.52,.03,v("#fff"),0,0,0,.02)),f=le(.46,.46,Ne);return f.position.z=.018,w.add(f,F(.012,.012,.3,v("#ddd"),0,-.38,0,6)),w.position.set(0,.98,-.14),d.add(w),d},gerbang(){let d=Y(),w=v("#ffffff",.6),f=$(1.25,.06,w,0,1.35,0,u);d.add(f);for(let S of[-1,1])d.add(F(.06,.06,1.35,w,S*1.25,.67,0,10));for(let S=0;S<30;S++){let N=S/29*u,p=["#e3203f","#ffffff","#f7a8c4"][S%3];d.add(q(new Hs(.1+.05*a(S),0),v(p,.9),-h(N)*1.25+(a(S+2)-.5)*.1,1.35+c(N)*1.25,.05))}return d},donat(){let d=Y(de($(.17,.085,v("#d99a55",.8),0,0,0),0)),w=$(.17,.088,v("#ff8fb3",.4),0,0,.018);w.scale.z=.82,d.add(w);for(let f=0;f<16;f++){let S=f*2.4,N=A(.03,.011,.011,v(Bt[f%6],.6),h(S)*(.13+.08*a(f)),c(S)*(.13+.08*a(f)),.092,.003);N.rotation.z=S*2,d.add(N)}return d},jariL(){return Q(1)},jariR(){return Q(-1)},bantalan(){return Y(A(2.2,.22,1.3,v("#5b9bf0",.8),0,.11,0,.08))},kardus(){let d=v("#c99a62",.85),w=v("#b5854e",.85),f=Y(A(1.3,.75,.05,d,0,.375,.45,.01),A(1.3,.75,.05,d,0,.375,-.45,.01));for(let N of[-1,1]){f.add(A(.05,.75,.9,w,N*.63,.375,0,.01));let p=A(.45,.03,.9,d,N*.84,.7,0,.01);p.rotation.z=-N*.6,f.add(p)}let S=le(.36,.36,ne(128,128,N=>{N.strokeStyle="#7a5227",N.lineWidth=8,N.lineCap="round",N.beginPath(),N.moveTo(40,100),N.lineTo(40,30),N.moveTo(20,50),N.lineTo(40,28),N.lineTo(60,50),N.moveTo(92,100),N.lineTo(92,30),N.moveTo(72,50),N.lineTo(92,28),N.lineTo(112,50),N.stroke()}),{transparent:!0});return S.position.set(.35,.4,.478),f.add(S),f},pompomL(){return Ge("#ff4f7f")},pompomR(){return Ge("#ffd23f")},angka(){let d=new Pt({color:"#ffc23a",roughness:.14,metalness:.9}),w={2:[[-.26,.28],[-.1,.5],[.16,.48],[.25,.26],[.05,-.06],[-.26,-.45],[-.02,-.46],[.28,-.44]],0:null,7:[[-.27,.44],[0,.46],[.27,.45],[.12,.08],[-.03,-.25],[-.1,-.5]]},f=Y();return[2,0,2,7].forEach((S,N)=>{let p=S?j(w[S],.115,d):j([[0,.48],[-.25,.25],[-.26,-.2],[0,-.48],[.26,-.2],[.25,.25]],.115,d,!0);if(S){let _=w[S];p.add(L(.115,d,..._[0],0,16),L(.115,d,..._.at(-1),0,16))}p.position.x=(N-1.5)*.82,f.add(p)}),f},seru(){let d=v("#ff1f3d",.2,0,{emissive:"#c0001c",emissiveIntensity:.35});return Y(F(.085,.045,.36,d,0,.26,0),L(.085,d,0,.26+.18,0),L(.065,d,0,-.03,0))},tanya(){let d=v("#3b6bff",.2,0,{emissive:"#1636c0",emissiveIntensity:.35});return Y(j([[-.13,.3],[-.08,.43],[.08,.44],[.13,.3],[.02,.18],[0,.08]],.045,d),L(.055,d,0,-.05,0),L(.045,d,-.13,.3,0),L(.045,d,0,.08,0))},titik(){let d=v("#3a49c9",.25,0,{emissive:"#1c2a90",emissiveIntensity:.3});return Y(L(.06,d,-.18,0,0),L(.06,d,0,0,0),L(.06,d,.18,0,0))},marah(){let d=v("#ff2b3f",.3,0,{emissive:"#c0001c",emissiveIntensity:.3}),w=Y();for(let f=0;f<4;f++){let S=$(.1,.028,d,0,0,0,u/2),N=f*u/2;S.position.set(h(N+u/4)*.19,c(N+u/4)*.19,0),S.rotation.z=N+u,w.add(S)}return w},bola(){let d=new Pt({color:"#fff",metalness:1,roughness:.12,flatShading:!0});return Y(q(new Hs(.32,3),d),F(.012,.012,1.4,v("#888",.3,.8),0,1,0))}};function Q(d){let w=v("#efc09a",.7),f=Y(),S=(p,_,C,O,X)=>{let K=q(new ai(.075,C,5,10),w,p,_,0);K.rotation.z=O,f.add(K)};S(-.02,.09,.24,d*1.35),S(-.02,-.09,.2,d*1.8),f.add(l(q(new At(.17,14,10),w,d*.26,0,0),1,1.05,.7));let N=F(.1,.12,.8,v("#e5423c",.8),d*.72,-.02,0,12);return N.rotation.z=u/2,f.add(N),f}function Ge(d){let w=Y();for(let f=0;f<46;f++){let S=1-2*(f+.5)/46,N=f*2.4,p=Math.sqrt(1-S*S),_=q(new en(.028,.24,5),v(f%3?d:"#fff",.4));_.position.set(h(N)*p*.13,S*.13,c(N)*p*.13),_.lookAt(_.position.clone().multiplyScalar(3)),_.rotateX(u/2),w.add(_)}return w}function He(d,w,f){d.fillStyle="#f8d5e2",d.fillRect(0,0,w,f),d.fillStyle="#fff",d.fillRect(0,0,w,58),d.fillStyle="#ff8fb0",d.beginPath(),d.arc(38,30,17,0,7),d.fill(),d.fillStyle="#333",d.fillRect(66,24,90,12);let S=(N,p,_,C,O)=>{d.fillStyle=O?"#ff9dbb":"#fff",d.beginPath(),d.roundRect(N,p,_,40,16),d.fill(),d.fillStyle=O?"#fff":"#c9b3bd",d.fillRect(N+14,p+16,_-46,8),O&&(d.strokeStyle="#fff",d.lineWidth=3,d.beginPath(),d.moveTo(N+_-24,p+22),d.lineTo(N+_-18,p+28),d.lineTo(N+_-9,p+15),d.stroke())};S(14,80,120,40),S(80,140,160,40,1),S(110,196,130,40,1),S(60,252,180,40,1),S(130,308,110,40,1),S(90,364,150,40,1),S(120,420,120,40,1)}function nt(d,w,f){let S=xe.rakun?.image;d.fillStyle="#8a8f98",d.fillRect(0,0,w,f),S&&d.drawImage(S,0,0,w,f),d.fillStyle="rgba(0,0,0,.62)",d.fillRect(0,f*.8,w,f*.2),d.fillStyle="#fff",d.textAlign="center",d.font=`700 ${f*.1}px Arial,sans-serif`,d.fillText("FOTOMU DI SINI",w/2,f*.935)}let ze={},gt={hati:[()=>M(D(),.35,.12),()=>new Pt({roughness:.2,emissive:"#a00018",emissiveIntensity:.5})],bintang:[()=>M(ee(4,.5,.13),.12,.03),()=>new Zt],kertas:[()=>new ri(.09,.14,.006),()=>new Pt({roughness:.4})],titik:[()=>new At(.5,18,8),()=>new Zt],air:[()=>{let d=new At(.5,14,12),w=d.attributes.position;for(let f=0;f<w.count;f++){let S=w.getY(f);if(S>0){let N=1-S*1.7;w.setX(f,w.getX(f)*g(.06,N)),w.setZ(f,w.getZ(f)*g(.06,N)),w.setY(f,S*1.6)}}return d.computeVertexNormals(),d},()=>new ss({roughness:.05,clearcoat:1,emissive:"#1f6fd0",emissiveIntensity:.3})],z:[()=>{let d=new Kn;return[[-.4,.5],[.42,.5],[.42,.3],[-.1,-.28],[.42,-.28],[.42,-.5],[-.42,-.5],[-.42,-.3],[.1,.28],[-.4,.28]].forEach((w,f)=>d[f?"lineTo":"moveTo"](...w)),M(d,.25,.05)},()=>new Pt({roughness:.3})],not:[()=>{let d=M(k(.1,.8,.03),.14,.03);d.translate(.22,.25,0);let w=new At(.25,16,12);w.scale(1.1,.8,.6),w.translate(0,-.2,0);let f=M(k(.3,.14,.03),.14,.03);return f.rotateZ(-.5),f.translate(.36,.56,0),dt([d,w,f])},()=>new Pt({roughness:.25})],uang:[()=>new ri(.42,.2,.008),()=>new Pt({roughness:.7,map:ne(256,128,d=>{d.fillStyle="#fff",d.fillRect(0,0,256,128),d.strokeStyle="#b8b8c8",d.lineWidth=6,d.strokeRect(10,10,236,108),d.fillStyle="#d8d8e6",d.beginPath(),d.arc(128,64,34,0,7),d.fill(),d.fillStyle="#8c8ca8",d.font="800 34px sans-serif",d.textAlign="center",d.fillText("Rp",128,76),d.fillRect(24,24,36,10),d.fillRect(196,94,36,10)})})],asap:[()=>new At(.5,14,10),()=>new Pt({roughness:1,transparent:!0,opacity:.75})],uap:[()=>new At(.5,14,10),()=>new Zt({transparent:!0,opacity:.28,depthWrite:!1})],hujan:[()=>new cn(.006,.006,.3,5),()=>new Zt({transparent:!0,opacity:.65})]};function dt(d){let w=0;d=d.map(_=>_.index?_.toNonIndexed():_),d.forEach(_=>w+=_.attributes.position.count);let f=new Float32Array(w*3),S=new Float32Array(w*3),N=0;d.forEach(_=>{f.set(_.attributes.position.array,N),S.set(_.attributes.normal.array,N),N+=_.attributes.position.array.length});let p=new mn;return p.setAttribute("position",new bn(f,3)),p.setAttribute("normal",new bn(S,3)),p}let Lt=new pn,Jt=new Qe;function it(d,w,f,S,N=.1,p="#fff",_=0,C=0,O=0,X){if(N<=.001)return;let K=ze[d];if(!K){let ce=new Ra(gt[d][0](),gt[d][1](),420);ce.frustumCulled=!1,ce.castShadow=!["titik","asap","hujan","bintang"].includes(d),ce.setColorAt(0,Jt),b.add(ce),K=ze[d]={m:ce,n:0}}K.n>=420||(Lt.position.set(w,f,S),Lt.rotation.set(_,C,O),Lt.scale.set(N,X||N,N),Lt.updateMatrix(),K.m.setMatrixAt(K.n,Lt.matrix),K.m.setColorAt(K.n,Jt.set(p)),K.n++)}let Bt=["#ff4f7f","#ffd23f","#3fb6ff","#7ed36b","#c78cff","#ff8a3d"],Sn={kerlip(){},hati(d,w,f,S,N,p,_={}){for(let C=0;C<f;C++){let O=d-w-C*(_.gap??.13),X=_.L||1.7;if(O<0||O>X)continue;let K=O/X;it("hati",S+(a(C)-.5)*(_.w||1.2)+c(O*4+C)*.08,N+K*(_.h||1.3),p+(a(C+5)-.5)*.4,(.1+.12*a(C+2))*y(1,O*7)*(1-s(K,.7,1)),"#f0183f",0,c(O*3+C)*.7,c(O*2+C)*.25)}},kilau(d,w,f,S,N,p=1.6,_=1.8,C="#ffc93a"){for(let O=0;O<w;O++){let X=(d*.9+a(O))%1,K=T(d*.9+a(O));it("bintang",f+(a(O+K*7)-.5)*p,S+(a(O+K*3+40)-.5)*_,N+a(O+3)*.3,c(X*u)*(.08+.13*a(O+9)),C,0,0,X*.8)}},kertas(d,w,f,S={}){for(let N=0;N<f;N++){let p=d-w-a(N)*(S.sp??.25);if(p<0)continue;let _,C;if(S.jatuh){let O=(p*.45+a(N+7))%1;_=(a(N)-.5)*4+c(p*2+N)*.2,C=3.4-O*3.6}else{let O=2.2+a(N+1)*2.6;_=(a(N+3)-.5)*3.6*(1-Math.exp(-p*1.6))+(S.x||0),C=g(.01,(S.y??.6)+O*p*Math.exp(-p*.55)-.95*p*p*.8)}it("kertas",_,C,(a(N+6)-.5)*1.6+(S.z||0),1,Bt[N%6],p*5*(C>.02)+N,p*4*(C>.02)+N,N)}},api(d,w,f,S,N,p,_=1){let C=d-w;if(!(C<-.55||C>1.5)){if(C<0){let O=(C+.55)/.55;for(let X=0;X<5;X++)it("titik",f+c(O*20+X)*.02,i(0,S,O)-X*.09,N,.05-.008*X,"#ffe6a0");return}for(let O=0;O<54;O++){let X=1-2*(O+.5)/54,K=O*2.4,ce=Math.sqrt(1-X*X),re=(1-Math.exp(-C*3.2))*_,Re=1-s(C,.7,1.5);for(let Oe=0;Oe<3;Oe++){let Ce=re*(1-Oe*.09);it("titik",f+h(K)*ce*Ce,S+X*Ce-C*C*.22,N+c(K)*ce*Ce*.6,(.055-.014*Oe)*Re*(C>.5&&a(O+T(d*18))>.6?.3:1),Oe?p:"#fff3cf")}}}},air(d,w,f=14){let S=w.p;for(let N of[-1,1])for(let p=0;p<f/2;p++){let _=(d*1.25+p/(f/2)+(N>0?.09:0))%1,C=N*(.3+_*.62),O=1.42+_*.75-_*_*1.95;it("air",S.x+C*h(S.ry)+.55*c(S.ry),g(.03,O)+S.y,S.z+.55*h(S.ry)-C*c(S.ry),.09*(1-_*.3),"#7cc8ff",0,0,-N*(.7-_*1.6))}},z(d,w,f,S){for(let N=0;N<3;N++){let p=(d*.42+N/3)%1;it("z",w+p*.55+c(p*6)*.06,f+p*.9,S,.06+.17*p*(1-s(p,.8,1)),["#5b74ff","#8a6bff","#3fb6ff"][N],0,-.2,c(p*5)*.25)}},not(d,w,f,S,N=1.6,p=5){for(let _=0;_<p;_++){let C=(d*.55+_/p)%1;it("not",w+(_%2?1:-1)*(N*.35+C*.4),f+C*1.1,S,.24*c(y(1,C*4)*u/2)*(1-s(C,.75,1)),Bt[_%6],0,0,c(d*6+_)*.3)}},uang(d,w,f){for(let S=0;S<f;S++){let N=d-w-a(S)*.6;if(N<0)continue;let p=(N*.42+a(S+7))%1;it("uang",(a(S+T(N*.42+a(S+7))*3)-.5)*3.6+c(N*2.4+S)*.25,3.3-p*3.4,(a(S+2)-.5)*1.7,1,["#ff8a9c","#8fb4ff","#ff8a9c","#9fe0a8"][S%4],1.2+c(N*4+S),N*2+S,c(N*3+S)*.6)}},asap(d,w,f,S,N,p=8,_=1,C="#fff"){for(let O=0;O<p;O++){let X=(d-w)*1.5-a(O)*.2;if(X<0||X>1)continue;let K=O/p*u*2;it("asap",f+h(K)*.5*X*_,S+m(c(K))*.25*X*_,N+c(K)*.3*X,.34*c(y(1,X*3)*u/2)*(1-X)*_,C)}},hujan(d,w=130){for(let f=0;f<w;f++){let S=(d*1.9+a(f))%1;it("hujan",(a(f+3)-.5)*4.6,3.6-S*3.8,(a(f+8)-.5)*3-.2,1,"#d5ecff"),S>.93&&it("titik",(a(f+3)-.5)*4.6,.03,(a(f+8)-.5)*3-.2,.05,"#d5ecff")}},gerak(d,w,f,S,N=14,p="#1b1420"){for(let _=0;_<N;_++){let C=_/N*u*2+a(_+T(d*14))*.3,O=1.35+a(_+T(d*14)*3)*.3;it("titik",w+h(C)*O,f+c(C)*O,S,.035,p,0,0,C,.035),it("titik",w+h(C)*(O+.1),f+c(C)*(O+.1),S,.025,p)}}},zn=(d,w,f)=>ne(16,512,(S,N,p)=>{let _=S.createLinearGradient(0,0,0,p);_.addColorStop(0,d),_.addColorStop(.6,w),_.addColorStop(1,f||w),S.fillStyle=_,S.fillRect(0,0,N,p)}),fi=()=>{let d=new Gt(new Ai(30,30),new Fa({opacity:.3}));return d.rotation.x=-u/2,d.receiveShadow=!0,d},Dt=(d,w=0)=>{let f=new Gt(new Ai(40,40),d);return f.rotation.x=-u/2,f.position.y=w,f.receiveShadow=!0,f},di={putih:{n:"Putih",f:()=>({g:Y(fi()),bg:new Qe("#fff")})},bening:{n:"Transparan",f:()=>({g:Y(),bg:null})},pink:{n:"Pink",f:()=>({g:Y(fi()),bg:new Qe("#ffd0de")})},langit:{n:"Biru",f:()=>({g:Y(fi()),bg:new Qe("#bfe3ff")})},kuning:{n:"Kuning",f:()=>({g:Y(fi()),bg:new Qe("#ffe08a")})},kamar:{n:"Kamar",f:()=>{let d=Y(),w=v("#ffdfd6",.95),f=v("#c98f5e",.7),S=ne(512,512,re=>{for(let Re=0;Re<8;Re++)for(let Oe=0;Oe<3;Oe++)re.fillStyle=["#d9a878","#d09c6b","#e0b286"][(Re*2+Oe)%3],re.fillRect(Re*64,Oe*171-Re%2*80,63,170),re.fillRect(Re*64,Oe*171-Re%2*80+513,63,170)});S.wrapS=S.wrapT=Zn,S.repeat.set(8,8),d.add(Dt(new Pt({map:S,roughness:.55})));let N=ne(256,256,re=>{re.fillStyle="#ffe3da",re.fillRect(0,0,256,256),re.fillStyle="#ffd0c6";for(let Re=0;Re<4;Re++)for(let Oe=0;Oe<4;Oe++)re.beginPath(),re.arc(32+Re*64+Oe%2*32,32+Oe*64,7,0,7),re.fill()});N.wrapS=N.wrapT=Zn,N.repeat.set(7,4);let p=q(new Ai(14,8),new Pt({map:N,roughness:.95}),0,4,-2.3);d.add(p,A(14,.22,.08,v("#fff",.6),0,.11,-2.25,.02));let _=q(new cn(1.7,1.7,.03,48),v("#fff4ec",1),0,.012,0);_.castShadow=!1;let C=de($(1.55,.035,v("#ff9db6",1),0,.03,0),u/2);C.scale.z=.4,d.add(_,C);let O=Y(A(1.5,1.5,.1,v("#fff",.5),0,0,0,.05)),X=le(1.32,1.32,ne(256,256,re=>{let Re=re.createLinearGradient(0,0,0,256);Re.addColorStop(0,"#8fd0ff"),Re.addColorStop(1,"#e4f6ff"),re.fillStyle=Re,re.fillRect(0,0,256,256),re.fillStyle="#fff",[[70,80,26],[100,74,32],[130,84,24],[190,130,18],[210,126,22]].forEach(Oe=>{re.beginPath(),re.arc(...Oe,0,7),re.fill()}),re.fillStyle="#7cc36a",re.beginPath(),re.ellipse(80,270,150,70,0,0,7),re.ellipse(220,275,120,60,0,0,7),re.fill()}));X.position.z=.055,O.add(X,A(.06,1.4,.06,v("#fff",.5),0,0,.06,.01),A(1.4,.06,.06,v("#fff",.5),0,0,.06,.01)),O.position.set(-1.35,2.35,-2.22),d.add(O);for(let re of[-1,1])for(let Re=0;Re<4;Re++)d.add(F(.08,.1,1.8,v(Re%2?"#ff8fab":"#ff9fb8",.9),-1.35+re*(.72+Re*.1),2.35,-2.1));let K=Y(A(1.5,.07,.35,f,0,0,0,.02));["#ff6b8b","#6bb7ff","#ffd166","#7fd1ae","#b48cff"].forEach((re,Re)=>{let Oe=A(.1,.36+.05*(Re%3),.24,v(re,.7),-.6+Re*.12,.22,0,.01);Re==4&&(Oe.rotation.z=-.2),K.add(Oe)}),K.add(F(.12,.09,.2,v("#fff",.4),.42,.14,0));for(let re=0;re<9;re++){let Re=L(.09,v("#5fae5a",.7),.42+h(re*2.4)*.13,.34+a(re)*.2,c(re*2.4)*.1,10);Re.scale.y=1.5,K.add(Re)}K.position.set(1.4,2.2,-2.1),d.add(K);let ce=Y(F(.18,.2,.05,f,0,.025,0),F(.025,.025,1.7,f,0,.85,0),q(new cn(.2,.34,.4,28,1,!0),new Pt({color:"#fff0c9",emissive:"#ffcf7a",emissiveIntensity:.7,side:2}),0,1.8,0));return ce.position.set(2.05,0,-1.6),d.add(ce),{g:d,bg:new Qe("#ffe3da"),li:[1.05,.5,"#fff1e2"]}}},taman:{n:"Taman",f:()=>{let d=Y(),w=ne(256,256,S=>{S.fillStyle="#8fd16c",S.fillRect(0,0,256,256);for(let N=0;N<900;N++)S.fillStyle=["#7cc25a","#a0dc7c","#86ca62"][N%3],S.fillRect(a(N)*256,a(N+.5)*256,3,7)});w.wrapS=w.wrapT=Zn,w.repeat.set(12,12),d.add(Dt(new Pt({map:w,roughness:1}))),[[-4,-7,3.4,"#9bd87c"],[3,-8,4.2,"#8dcf6d"],[0,-11,5.5,"#b1e39a"]].forEach(([S,N,p,_])=>d.add(l(L(p,v(_,1),S,-.4,N),1.4,.5,.6)));let f=(S,N,p)=>{let _=Y(F(.12,.18,1.1,v("#a0714a",.9),0,.55,0));[[0,1.6,0,.6],[-.4,1.35,.1,.42],[.42,1.4,0,.45],[.1,2,.05,.42]].forEach((C,O)=>_.add(q(new Hs(C[3],2),v(O%2?"#5fb85c":"#6cc566",.9),C[0],C[1],C[2])));for(let C=0;C<7;C++)_.add(L(.06,v("#ff5d6c",.4),h(C*2.4)*.6,1.3+a(C)*.8,.35+a(C+2)*.15,10));return _.position.set(S,0,N),_.scale.setScalar(p),_};d.add(f(-2,-1.9,1.1),f(2.3,-2.5,1.35),f(.6,-4.5,1.2));for(let S=0;S<13;S++){let N=-3+S*.5;d.add(A(.2,.62,.05,v("#fff",.7),N,.31,-2.9,.04))}d.add(A(7,.08,.04,v("#fff",.7),0,.42,-2.94,.01),A(7,.08,.04,v("#fff",.7),0,.2,-2.94,.01));for(let S=0;S<26;S++){let N=(a(S)-.5)*5.4,p=-.7-a(S+4)*1.9,_=Bt[S%5];d.add(F(.01,.01,.16,v("#4f9a45"),N,.08,p,6),l(L(.055,v(_,.6),N,.18,p,10),1,.6,1),L(.025,v("#fff3a6",.6),N,.205,p+.01,8))}for(let[S,N,p,_]of[[-2,3.3,-6,1],[1.8,3.7,-7,1.3],[.2,2.9,-9,1.1]]){let C=Y();[[0,0,.4],[-.4,-.06,.28],[.42,-.05,.3],[.15,.18,.3]].forEach(O=>C.add(L(O[2],v("#fff",1,0,{emissive:"#fff",emissiveIntensity:.35}),O[0],O[1],0,16))),C.position.set(S,N,p),C.scale.setScalar(_),C.userData.awan=1,C.traverse(O=>O.castShadow=!1),d.add(C)}return{g:d,bg:zn("#7cc9ff","#d8f1ff","#fff"),li:[1.35,.8,"#fff6e2"]}}},malam:{n:"Kota malam",f:()=>{let d=Y(Dt(v("#38406e",.6)));for(let w=0;w<13;w++){let f=1.2+a(w)*2.3,S=.6+a(w+4)*.35,N=-3.8+w*.63,p=-4.2-a(w+2)*1.6,_=ne(64,128,C=>{C.fillStyle=["#232a55","#2b2f63","#1d2348"][w%3],C.fillRect(0,0,64,128);for(let O=0;O<4;O++)for(let X=0;X<9;X++)C.fillStyle=a(w*50+O*9+X)>.45?["#ffdc82","#ffc466","#ffeeb5"][(O+X)%3]:"#141938",C.fillRect(6+O*14,6+X*14,9,8)});d.add(q(new ri(S,f,.6),new Pt({map:_,emissiveMap:_,emissive:"#fff",emissiveIntensity:.55,roughness:.8}),N,f/2,p))}d.add(new Gt(new Gs(.38,40),new Zt({color:"#fff1c4"}))),d.children.at(-1).position.set(1.7,3.55,-7);for(let w=0;w<70;w++){let f=new Gt(new Gs(.012+.016*a(w),6),new Zt({color:"#fff"}));f.position.set((a(w+1)-.5)*8,1.6+a(w+2)*4,-7.5),d.add(f)}for(let w=0;w<12;w++)d.add(F(.02,.02,.5,v("#8b93c9",.4,.6),-3.3+w*.6,.25,-1.7));return d.add(de(F(.03,.03,7,v("#8b93c9",.4,.6),0,.5,-1.7),0,0,u/2)),{g:d,bg:zn("#0e1236","#2b2f6e","#6a4a8c"),li:[.95,.95,"#cfd6ff"]}}},panggung:{n:"Panggung",f:()=>{let d=Y(Dt(v("#7a2f58",.3)));for(let f=0;f<22;f++)d.add(F(.2,.2,6,v(f%2?"#b91f4e":"#cf2a5b",.8),-3.4+f*.33,3,-2.4,14));d.add(F(1.5,1.6,.12,v("#3b1b3c",.3),0,-.055,0,48));let w=["#ff5d86","#ffd23f","#4fc3ff"];[-1.5,0,1.5].forEach((f,S)=>{let N=new Gt(new en(.75,4.4,32,1,!0),new Zt({color:w[S],transparent:!0,opacity:.17,side:2,depthWrite:!1,blending:ca}));N.geometry.translate(0,-2.2,0),N.position.set(f*1.1,4.2,-.9),N.userData.sorot=S,d.add(N)});for(let f=0;f<18;f++){let S=L(.05,new Zt({color:"#fff2b0"}),-1.7+f*.2,.03,0,10),N=f/17*u;S.position.set(-h(N)*1.56,.02,c(N)*1.56),S.userData.lampu=f,d.add(S)}return{g:d,bg:new Qe("#3a1030"),li:[1.35,.75,"#ffe3ee"]}}},dapur:{n:"Dapur",f:()=>{let d=Y(),w=ne(256,256,p=>{for(let _=0;_<4;_++)for(let C=0;C<4;C++)p.fillStyle=(_+C)%2?"#fff":"#bfe8de",p.fillRect(_*64,C*64,64,64)});w.wrapS=w.wrapT=Zn,w.repeat.set(10,10),d.add(Dt(new Pt({map:w,roughness:.35})));let f=ne(128,128,p=>{p.fillStyle="#fff",p.fillRect(0,0,128,128),p.fillStyle="#fff1cf",p.fillRect(3,3,122,122)});f.wrapS=f.wrapT=Zn,f.repeat.set(28,14),d.add(q(new Ai(14,7),new Pt({map:f,roughness:.35}),0,3.5,-2.4));let S=v("#ff9b85",.5);for(let p=0;p<5;p++)d.add(A(.94,.95,.6,S,-2+p,.48,-2,.03),F(.03,.03,.04,v("#fff",.2,.6),-1.7+p,.7,-1.68).rotateX(u/2),A(.94,.7,.4,S,-2+p,3,-2.15,.03));d.add(A(5.2,.08,.72,v("#fffaf0",.3),0,1,-2,.02));let N=Y(F(.24,.22,.28,v("#cfd6df",.2,.8),0,.18,0),de($(.24,.02,v("#cfd6df",.2,.8),0,.32,0),u/2),F(.24,.24,.03,v("#cfd6df",.2,.8),0,.34,0),L(.04,v("#222"),0,.38,0,12));N.position.set(-1.2,1.04,-2),d.add(N);for(let p=0;p<3;p++)d.add(F(.08,.08,.26+.05*p,v(["#ff6b6b","#ffd166","#6bcb9b"][p],.35),1+p*.22,1.18,-2.05));return{g:d,bg:new Qe("#fff1cf"),li:[1,.48,"#fff4e0"]}}},bukit:{n:"Senja",f:()=>{let d=Y(Dt(v("#e98a7a",1)));[[-3,-6,3,"#d96f78"],[3.4,-7,3.8,"#c45f7c"],[0,-10,5.5,"#a5558a"]].forEach(([f,S,N,p])=>d.add(l(L(N,v(p,1),f,-.5,S),1.5,.55,.5)));let w=new Gt(new Gs(1.1,48),new Zt({color:"#fff0b8"}));w.position.set(.9,2.2,-13),d.add(w);for(let f of[-2.1,2.2]){let S=Y(j([[0,0],[.1,.9],[.35,1.9]],.07,v("#7a3f52",.9)));for(let N=0;N<7;N++){let p=N/7*u*2,_=L(.5,v("#7c3f63",.9),.35+h(p)*.42,1.9,c(p)*.42,12);_.scale.set(1,.12,.28),_.rotation.set(0,-p,0),_.rotation.z=-.35,S.add(_)}S.position.set(f,0,-2.4),S.scale.x=f>0?-1:1,d.add(S)}return{g:d,bg:zn("#7a5fc0","#ff9e8c","#ffd9a0"),li:[1.6,1,"#ffd2b0"]}}}},ni=[{},{}],Dn={},Vn={},yn=720,Gn=d=>{d>yn&&(yn=d,P.setSize(d,d,!1))},pi,H,oe={},he=0,fe=null,ae=null;function We(){P=new gr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),P.setPixelRatio(1),yn=230,P.setSize(yn,yn,!1),P.shadowMap.enabled=!0,P.clippingPlanes=[new $n(e(0,1,0),.02)],P.shadowMap.type=Bh,P.outputColorSpace=Wt,b=new yr,x=new Tn(30,1,.1,60),H=new qt,b.add(H),R=new Ga("#fff","#ffe3ea",1.5),E=new Ar("#fff",2.1),E.position.set(-2.6,5,3.6),E.castShadow=!0,E.shadow.mapSize.set(256,256),Object.assign(E.shadow.camera,{left:-3.4,right:3.4,top:3.8,bottom:-2.4,near:.5,far:14}),E.shadow.bias=-.004,E.shadow.normalBias=.05,E.shadow.radius=5,G=new Ar("#fff",1),G.position.set(3,3,-3.5),b.add(R,E,G);let d=new yr;d.background=new Qe("#8a8088"),[[0,4,0,6,.1,6,3],[-4,1,2,.1,3,3,4],[4,2,1,.1,3,2,2.4],[0,1,5,3,1.6,.1,1.6]].forEach(f=>{let S=new Gt(new ri(f[3],f[4],f[5]),new Zt({color:new Qe(f[6],f[6],f[6])}));S.position.set(f[0],f[1],f[2]),d.add(S)}),I=new Vs(P).fromScene(d,.04).texture,b.environment=I,tt=ne(384,512,()=>{}),Ne=ne(512,512,nt),mt(),ct=Ne.image}let Le=(d,w)=>{let f=ni[d][w];return f||(f=ni[d][w]=new lt(w),H.add(f.root)),f},st=d=>{let w=Dn[d];if(!w){w=Dn[d]=Se[d]();let f=new qt;return f.add(w),f.userData=w.userData,Dn[d]=f,f}return w};function Je(d,w,f=[0,0,0],S=1,N){let p=st(d);return(N||H).add(p),p.visible=!0,p.position.set(...w),p.rotation.set(...f),Array.isArray(S)?p.scale.set(...S):p.scale.setScalar(g(1e-4,S)),p.userData}let ut=(d,w,f,S,N)=>Je(w,f,S,N,d.g),ft=d=>Object.assign(oe,d);function pt(){let d=P.getContext();if(d.isContextLost())return!1;let w=d.getParameter(d.FRAMEBUFFER_BINDING),f=d.getParameter(d.COLOR_CLEAR_VALUE),S=d.isEnabled(d.SCISSOR_TEST),N=new Uint8Array(4);return d.bindFramebuffer(d.FRAMEBUFFER,null),d.disable(d.SCISSOR_TEST),d.clearColor(0,0,0,1),d.clear(d.COLOR_BUFFER_BIT),d.readPixels(0,0,1,1,d.RGBA,d.UNSIGNED_BYTE,N),d.clearColor(f[0],f[1],f[2],f[3]),S&&d.enable(d.SCISSOR_TEST),d.bindFramebuffer(d.FRAMEBUFFER,w),N[3]>250}function It(){for(let d=0;d<3;d++){if(pt())return!0;P.resetState(),P.setSize(yn+2,yn+2,!1),P.setSize(yn,yn,!1)}return pt()}let tn=0;function zt(d,w,f,S=J){(tn++<60||tn%150==0)&&It();let N=z[d.mutu]||z.sedang,p=d.dur,_=S.canvas.width/720;if(f=y(p-.001,T(f*N.fps+.001)/N.fps),w.media||Gn(N.px),he=0,fe=null,S.setTransform(1,0,0,1,0,0),S.clearRect(0,0,S.canvas.width,S.canvas.height),S.setTransform(_,0,0,_,0,0),w.media){if(ae){let ye=ae.videoWidth||ae.naturalWidth||ae.width,Pe=ae.videoHeight||ae.naturalHeight||ae.height,et=d.zoom||1;if(ye&&Pe){let Nt=(d.fit=="muat"?y(720/ye,720/Pe):g(720/ye,720/Pe))*et,Rn=d.gerak?.04*c(f/p*u*2):0;S.fillStyle="#fff",S.fillRect(0,0,720,720);let Yt=Nt*(1+Rn);S.drawImage(ae,720/2-ye*Yt/2+(d.mx||0)*720,720/2-Pe*Yt/2+(d.my||0)*720,ye*Yt,Pe*Yt)}}else S.fillStyle="#ffe3ec",S.fillRect(0,0,720,720),S.fillStyle="#8f2b4c",S.textAlign="center",S.font='700 38px "Baloo 2",sans-serif',S.fillText("Unggah foto atau video di tab Tokoh",720/2,720/2);yt(S,d,f);return}for(let ye in Dn)Dn[ye].visible=!1;for(let ye of ni)for(let Pe in ye)ye[Pe].root.visible=!1;for(let ye in ze)ze[ye].n=0;let C=d.chars.slice(0,w.n??1).map((ye,Pe)=>{let et=Le(Pe,ye.sp),Tt=[ye.sp,ye.col,ye.acc,ye.m,ye.w,ye.e,ye.g,Ee[ye.m]?.v].join();return et.lk!=Tt&&(et.lk=Tt,et.look(ye)),et.root.visible=!0,et.reset(),et});Vn[d.bg]||(Vn[d.bg]=di[d.bg].f());let O=Vn[d.bg];if(pi!=O){pi&&b.remove(pi.g),b.add(O.g),pi=O,b.background=O.bg;let ye=O.li||[1.6,1.15,"#fff"];E.intensity=ye[0]*1.25,R.intensity=ye[1]*.95,E.color.set(ye[2]),b.environment=I}O.g.traverse(ye=>{ye.userData.awan&&(ye.userData.x0??=ye.position.x,ye.position.x=ye.userData.x0+c(f/p*u*2)*.25),ye.userData.sorot!=null&&ye.rotation.set(.15,0,c(f*2+ye.userData.sorot*2)*.3),ye.userData.lampu!=null&&ye.material.color.set((ye.userData.lampu+T(f*6))%3?"#a8703a":"#fff6c8")}),oe={d:6.4,y:.35,x:0,ty:1.12,tz:0,yaw:.13*c(f/p*u*2),roll:0,fov:30,shake:0};let X=d.w||1;w.a(f*X,{A:C[0],B:C[1],D:p*X,place:Je,hold:ut,cam:ft,put:it,fx:Sn,st:d,flash:ye=>he=g(he,ye),tint:ye=>fe=ye}),C.forEach((ye,Pe)=>ye.apply(f*X+Pe*.9));for(let ye in ze){let Pe=ze[ye];Pe.m.count=Pe.n,Pe.m.visible=Pe.n>0,Pe.m.instanceMatrix.needsUpdate=!0,Pe.m.instanceColor.needsUpdate=!0}let K=oe,ce=d.zoom||1,re=K.yaw+(d.yaw||0),Re=K.d/ce,Oe=K.shake*(a(T(f*24))-.5),Ce=K.shake*(a(T(f*24)+9)-.5),Ae=K.x-(d.mx||0)*2,ke=K.ty+(d.my||0)*2;x.fov=K.fov,x.position.set(Ae+c(re)*Re+Oe,g(.12,ke+K.y+Ce),K.tz+h(re)*Re),x.up.set(c(K.roll),h(K.roll),0),x.lookAt(Ae+Oe,ke+Ce,K.tz),x.updateProjectionMatrix(),P.setViewport(0,0,N.px,N.px),P.render(b,x),S.drawImage(P.domElement,0,yn-N.px,N.px,N.px,0,0,720,720),fe&&(S.fillStyle=fe,S.fillRect(0,0,720,720)),he>0&&(S.fillStyle=`rgba(255,255,255,${t(he)})`,S.fillRect(0,0,720,720)),yt(S,d,f)}let _n={polos:["Polos","400","Arial"],meme:["Meme","400","Anton"],bulat:["Bulat","800",'"Baloo 2"'],komik:["Komik","400",'"Luckiest Guy"'],tangan:["Tulisan tangan","700",'"Gaegu"'],gelembung:["Gelembung","400",'"Rubik Bubbles"'],ketik:["Mesin tik","700",'"Courier Prime"']};function Ct(d,w){let f=_n[w.f]||_n.polos,S=w.sz*7.2;d.font=`${f[1]} ${S}px ${f[2]},sans-serif`;let N=w.x.split(`
`),p=g(...N.map(C=>d.measureText(C).width),20),_=S;return p>720*.9&&(_=S*720*.9/p,p=720*.9,d.font=`${f[1]} ${_}px ${f[2]},sans-serif`),{L:N,sz:_,w:p,h:_*1.08*N.length}}function yt(d,w,f){for(let S of w.caps){if(f<S.a||f>=S.b||!S.x)continue;let N=Ct(d,S),p=f-S.a,_=S.b-f,C=1,O=(S.r||0)*u/180,X=0,K=N.L,ce=1;if(S.an=="pop"&&(C=r(p,0,.28)*(_<.12?_/.12:1)),S.an=="goyang"&&(O+=c(f*14)*.05,C=r(p,0,.2)),S.an=="lompat"&&(X=-m(c(f*7))*26),S.an=="denyut"&&(C=1+.09*c(f*11)),S.an=="pudar"&&(ce=y(1,p*4,_*4)),S.an=="ketik"){let Oe=T(p*16);K=N.L.map(Ce=>{let Ae=Ce.slice(0,g(0,Oe));return Oe-=Ce.length,Ae})}S.an=="getar"&&(X=(a(T(f*30))-.5)*12,O+=(a(T(f*30)+3)-.5)*.06),d.save(),d.globalAlpha=ce,d.translate(S.px*720,S.py*720+X),d.rotate(O),d.scale(C,C),d.textAlign="center",d.textBaseline="middle",d.lineJoin="round";let re=N.sz*1.08,Re=-(N.L.length-1)*re/2;S.gb&&(d.fillStyle=S.s,d.beginPath(),d.roundRect(-N.w/2-26,-N.h/2-10,N.w+52,N.h+20,y(38,N.h/2)),d.fill()),K.forEach((Oe,Ce)=>{let Ae=Re+Ce*re+N.sz*.05;!S.gb&&S.s&&(d.strokeStyle=S.s,d.lineWidth=N.sz*(S.f=="polos"?.16:S.f=="meme"?.14:.22),d.strokeText(Oe,0,Ae)),d.fillStyle=S.c,d.fillText(Oe,0,Ae)}),d.restore()}}function Ri(d){let w=Ne.image,f=w.getContext("2d");if(f.clearRect(0,0,512,512),d){let S=d.naturalWidth||d.width,N=d.naturalHeight||d.height,p=g(512/S,512/N);f.drawImage(d,256-S*p/2,(512-N*p)/2,S*p,N*p)}else nt(f,512,512);Ne.needsUpdate=!0,mt(),d&&B("foto",w,()=>{Ne.needsUpdate=!0,mt()})}function Ut(d,w){if(!w.sh)return;let f=d.width,S=d.getContext("2d",{willReadFrequently:!0}),N=S.getImageData(0,0,f,f),p=N.data,_=new Uint8ClampedArray(p),C=w.sh,O=w.k;for(let X=0;X<f;X++)for(let K=0;K<f;K++){let ce=(X*f+K)*4;if(!_[ce+3])continue;let re=X?ce-f*4:ce,Re=X<f-1?ce+f*4:ce,Oe=K?ce-4:ce,Ce=K<f-1?ce+4:ce;for(let Ae=0;Ae<3;Ae++){let ke=_[ce+Ae]*(1+4*C*.5)-(_[re+Ae]+_[Re+Ae]+_[Oe+Ae]+_[Ce+Ae])*C*.5;p[ce+Ae]=(ke-128)*O+128+4}C>.6&&(p[ce+3]=_[ce+3]>120?255:0)}S.putImageData(N,0,0)}let an=d=>{let w=z[d.mutu]||z.sedang,f=an[w.px]||(an[w.px]=document.createElement("canvas"));return f.width!=w.px&&(f.width=f.height=w.px),f},Hn=document.createElement("canvas");Hn.width=Hn.height=720;let En=d=>d.userData.foto||d.map===Ne||d.map===tt?"foto":d.uniforms?.map?.value===xe.f1&&Ee.f1.foto?"f1":d.uniforms?.map?.value===xe.f2&&Ee.f2.foto?"f2":"";function ii(d,w,f,S){let N={};for(let p in Fe){let _=Fe[p];_&&z[_].px>f.px&&(N[_]=N[_]||[]).push(p)}for(let p in N){let _=z[p].px,C=new Map,O=!1;if(b.traverseVisible(K=>{let ce=K.material;if(!ce)return;let re=En(ce),Re=!!re&&N[p].includes(re);Re&&(O=!0,K.renderOrder=g(K.renderOrder,5)),C.has(ce)||(C.set(ce,[ce.colorWrite,ce.depthWrite]),ce.colorWrite=Re,!Re&&ce.transparent&&(ce.depthWrite=!1))}),O){Gn(_);let K=b.background,ce=P.shadowMap.autoUpdate;b.background=null,P.shadowMap.autoUpdate=!1,P.setViewport(0,0,_,_),P.render(b,x),b.background=K,P.shadowMap.autoUpdate=ce}if(C.forEach((K,ce)=>{ce.colorWrite=K[0],ce.depthWrite=K[1]}),!O)continue;let X=Hn.getContext("2d");X.setTransform(1,0,0,1,0,0),X.globalCompositeOperation="source-over",X.clearRect(0,0,720,720),X.imageSmoothingQuality="high",X.drawImage(P.domElement,0,yn-_,_,_,0,0,720,720),X.globalCompositeOperation="source-atop",fe&&(X.fillStyle=fe,X.fillRect(0,0,720,720)),he>0&&(X.fillStyle=`rgba(255,255,255,${t(he)})`,X.fillRect(0,0,720,720)),X.globalCompositeOperation="destination-out",yt(X,d,y(d.dur-.001,T(w*f.fps+.001)/f.fps)),X.globalCompositeOperation="source-over",S.drawImage(Hn,0,0,S.canvas.width,S.canvas.height)}}async function Kt(d,w,f,S){if(!It())throw Error("Grafis HP sempat terputus, jadi stikernya dibatalkan supaya tidak kosong. Tutup lalu buka lagi studionya, lalu coba sekali lagi.");let N=w.media?[]:Xe(d);N.length&&await Promise.all(N.map(me)).catch(()=>{});let p=z[d.mutu]||z.sedang,_=S.getContext("2d"),C=d.bg=="bening"&&!w.media;if(p.px==720&&S.width==720){zt(d,w,f,_);return}let O=an(d);zt(d,w,f,O.getContext("2d",{willReadFrequently:!0}));let X=null;!w.media&&Object.values(Fe).some(ce=>ce&&z[ce].px>p.px)&&(X=document.createElement("canvas"),X.width=X.height=720,ii(d,f,p,X.getContext("2d"))),Ut(O,p);let K=O;if(p.q&&!C){let ce=await new Promise(re=>O.toBlob(re,"image/jpeg",p.q));if(ce)try{K=await createImageBitmap(ce)}catch{}}_.setTransform(1,0,0,1,0,0),_.clearRect(0,0,S.width,S.height),_.imageSmoothingEnabled=!0,_.imageSmoothingQuality="low",_.drawImage(K,0,0,S.width,S.height),K.close?.(),X&&_.drawImage(X,0,0,S.width,S.height)}return{get ver(){return Be},init:We,load:De,draw:zt,shot:Kt,fotoQ:Fe,QS:z,FACES:Ee,EKS:Z,POLA:qe,WARNA:$e,norm:Te,PEOPLE:ge,setFace:se,faceTex:xe,out:V,S:720,SPEC:at,ACC:Ke,BG:di,FONTS:_n,capBox:Ct,setPhoto:Ri,setMedia:d=>ae=d,get media(){return ae},U:{clamp:t,lerp:i,E:s,B:r,H:a,on:o,WR:Bt}}})();var Mn=(()=>{let e=Object.fromEntries(`meong|Meong|Kucing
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
`).map(h=>{let[u,...m]=h.split("|");return[u,m]})),t=Object.fromEntries(`sax|Sax 80-an|Romantis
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
`).map(h=>{let[u,...m]=h.split("|");return[u,m]})),i={},s=new OfflineAudioContext(1,1,48e3),r=h=>i[h]=i[h]||fetch(h+".mp3").then(u=>{if(!u.ok)throw Error(h);return u.arrayBuffer()}).then(u=>new Promise((m,g)=>s.decodeAudioData(u,m,g))).catch(u=>{throw delete i[h],u}),a=h=>r("s/"+h),o=h=>r("m/"+h);async function c(h,u,m=h.dur){let g=h.sfx.filter(I=>e[I.s]&&I.t<m),y=await Promise.all(g.map(I=>a(I.s).catch(()=>null))),T=h.mus&&t[h.mus]&&h.musV>0?await o(h.mus).catch(()=>null):null,P=new OfflineAudioContext(2,Math.ceil(48e3*m),48e3),b=P.createDynamicsCompressor(),x=P.createGain();b.threshold.value=-10,b.ratio.value=10,b.attack.value=.003,b.release.value=.15,x.connect(b).connect(P.destination);let E=(I,z,V,J=1,U=0,v)=>{let q=P.createBufferSource(),Y=P.createGain();q.buffer=I,q.playbackRate.value=J,Y.gain.setValueAtTime(V,0),v&&(Y.gain.setValueAtTime(V,Math.max(0,m-.45)),Y.gain.linearRampToValueAtTime(0,m)),q.connect(Y).connect(x),q.start(Math.max(0,z),U)};T&&E(T,0,h.musV*.62,1,0,1),g.forEach((I,z)=>y[z]&&E(y[z],I.t,(I.v??.85)*1,I.p||1));for(let I of h.clips||[]){let z=u[I.id];z&&I.t<m&&E(z,I.t,I.v??1,I.p||1,I.o||0)}let R=await P.startRendering(),G=0;for(let I=0;I<2;I++)for(let z of R.getChannelData(I)){let V=z<0?-z:z;V>G&&(G=V)}if(G>.001){let I=Math.min(2.4,.94/G);for(let z=0;z<2;z++){let V=R.getChannelData(z);for(let J=0;J<V.length;J++)V[J]*=I}}return R}return{SR:48e3,S:e,MU:t,sfx:a,mus:o,mix:c}})();var oi=(()=>{let{clamp:n,lerp:e,E:t,B:i,H:s,on:r}=vt.U,{sin:a,cos:o,PI:c,abs:h,max:u,min:m,floor:g}=Math,y=(l,L,F="polos",$="hitam")=>({sp:l,col:L,acc:F,m:$}),T=(l,L,F,$,k,M=13,A={})=>({x:l,a:L,b:F,px:$,py:k,sz:M,f:"bulat",c:"#ffffff",s:"#c81e56",an:"pop",r:0,...A}),P={c:"#1d1420",s:"#ffffff"},b=(l,L,F)=>r(l,L,F)&&a(l*22)>-.2?"buka":"w",x=(l,L=8,F=.08)=>h(a(l*L))*F,E=[{id:"jepret",nm:"Nemu kamera",k:"Sayang",dur:9,bg:"putih",chars:[y("kucing","#17161a")],mus:"usil",musV:.45,foto:1,th:8.2,sfx:[["langkah",.9],["jreng",1.15],["langkah",1.9],["langkah",2.15],["langkah",2.4],["pop",2.75],["hmm",3.5],["jepret",5,1],["motor",5.5,.8],["swoosh",6.6],["kerlip",7.35],["meong",7.9]],caps:[],a(l,{A:L,place:F,hold:$,cam:k,fx:M,flash:A}){let D=L.p,ee=t(l,1.7,2.7),j=l>=2.7;if(D.x=e(.75,-.05,ee),D.lid=.55*(l<1?1:0),D.brow=.5,D.mouth=l>7.4?"w":"datar",D.blush=l>7.4?1:.35,l<1&&(D.lx=0),r(l,1,2.7)&&(D.lx=-1,D.ly=-.35,D.y=h(a(t(l,1.05,1.4)*c))*.22,D.hy=-.45,D.ear=-.1),r(l,1.7,2.7)&&(D.walk=l*16,D.ry=-.9*a(ee*c)),r(l,1.05,2)&&F("seru",[D.x,2.33+.03*a(l*20),0],[0,0,0],i(l,1.05,1.3)*1.05),!j)F("kamera",[-.95,.24,.35],[0,.5,0],.95);else{let _e=l>6.5?t(l,6.5,6.9):0;$(L,"kamera",[e(0,-.2,_e),e(.72,.62,_e)+.06*(1-i(l,2.7,3)),.82],[r(l,3.1,4.2)?.5*a((l-3.1)*2.85):0,r(l,3.1,4.2)?.7*a((l-3.1)*5.7):.05,-.06-.12*_e],.98),D.aL=[1.28,-.12+.12*_e],D.aR=[e(1.28,1.15,_e),e(-.12,.75,_e)],r(l,3,4.3)&&(D.hx=.28,D.ly=-1,D.lid=.35,D.hy=.25*a(l*3),F("titik",[D.x,2.5,.1],[0,0,0],i(l,3.05,3.3)*(1+.05*a(l*12))))}r(l,4.3,5.05)&&(D.ly=.1,D.mouth="gembung");let ne=l-5.02;ne>0&&A(1-ne/.42),r(l,5,5.3)&&(D.sq=.93);let le=t(l,4.4,5);if(k({d:e(6.6,4.9,le)-.25*t(l,6.8,8.5),ty:e(1.18,1.08,le),x:e(0,.12,t(l,6.6,7)),yaw:e(0,-.12,le)+.18*t(l,6.5,8)}),l>5.45){let _e=t(l,5.5,6.4),Me=t(l,6.55,7),Ee=e(.62,1.12,Me),qe=$(L,"foto",[e(0,.88,Me),e(e(.56,.27,_e),1.02,Me),e(.98,.78,Me)],[0,-.12*Me,-.13*Me+(l>7?a((l-7)*22)*.09*u(0,1-(l-7)*1.6):0)],Ee);qe.dev.opacity=1-t(l,7.1,7.7),r(l,5.5,6.4)&&(D.ly=-.8),l>6.6&&(D.lx=.7,D.hy=.15),l>7.6&&(D.lx=.1,D.hy=0,D.mouth="buka",D.hz=.07*a((l-7.6)*7),D.brow=0,M.kerlip(l,7,.85,1.05,1.1,1.1,1.1))}}},{id:"bunga",nm:"Buat kamu",k:"Sayang",dur:5,bg:"pink",chars:[y("beruang","#e2b07a","pita")],mus:"manis",musV:.5,th:3.2,sfx:[["langkah",.2],["langkah",.45],["langkah",.7],["swoosh",1.4],["ting",1.75],["celoteh",2,.8,"buat kamu"],["kerlip",3]],caps:[T("buat kamuuu",1.9,4.9,.5,.13,15)],a(l,{A:L,hold:F,cam:$,fx:k}){let M=L.p,A=t(l,0,1);M.z=e(-1.6,0,A),l<1&&(M.walk=l*17);let D=i(l,1.4,1.9),ee=l<1.4;M.keep=1,M.aL=ee?[-.9,.1]:[1.35*D,-.12],M.aR=ee?[-.9,.1]:[1.35*D,-.12],M.eye=l>2.2?"senang":"buka",M.mouth=l<1.4?"w":b(l,2,2.9)=="buka"?"buka":"senyum",M.blush=1.2,M.hz=.1*a(l*3.4),M.rz=.05*a(l*3.4),ee&&(M.lx=.7,M.ly=.4),ee||F(L,"buket",[0,.78+.02*a(l*5),.5+.42*D],[.28,a(l*2)*.3,.06],.35+.72*D),$({d:e(6.6,5.4,t(l,1.2,2.4)),ty:1.2,yaw:.2*a(l*1.1)}),k.hati(l,2,12,0,1.1,.1,{w:2.2,gap:.2})}},{id:"cium",nm:"Mwah!",k:"Sayang",dur:4,bg:"pink",chars:[y("kelinci","#fbf4f1","pita")],mus:"manis",musV:.45,th:2.05,sfx:[["swoosh",1],["kecup",1.75,1],["kerlip",2.1],["ting",2.6]],caps:[T("MWAH!",1.75,3.8,.5,.86,21,{f:"komik",an:"goyang",r:-6})],a(l,{A:L,cam:F,fx:$,put:k}){let M=L.p,A=t(l,.9,1.75)*(1-t(l,2.3,2.8));M.z=A*1.5,M.rx=.18*A,M.eye=r(l,1.2,2.5)?"merem":"senang",M.mouth=r(l,1,2.4)?"cium":"buka",M.aL=[.5+A*.6,.5],M.aR=[.5+A*.6,.5],M.blush=1.3,M.hz=.12*a(l*4)*(1-A),M.y=h(a(l*6))*.06*(1-A),F({d:6,ty:1.25-.22*A,yaw:.1*a(l*2)}),$.hati(l,1.8,20,0,1.1,1.2,{w:2.4,gap:.06,h:1.2})}},{id:"peluk",nm:"Pelukaaan",k:"Sayang",dur:5,bg:"taman",n:2,chars:[y("beruang","#a8693f","syal"),y("kelinci","#f7bfd0","bunga")],mus:"manis",musV:.5,th:3,sfx:[["langkah",.2],["langkah",.4],["langkah",.6],["langkah",.8],["langkah",1],["boing",1.45,1],["kerlip",1.8],["detak",2.4,.7]],caps:[T("kangen bgttt",1.8,4.9,.5,.12,14)],a(l,{A:L,B:F,cam:$,fx:k}){let M=t(l,0,1.4),A=t(l,1.25,1.5);[[L,-1],[F,1]].forEach(([D,ee])=>{let j=D.p;j.x=ee*e(2.3,.52,M),j.ry=-ee*e(1.2,1.05,A),l<1.4?(j.walk=l*20,j.mouth="buka",j.aL=[1.5,.3],j.aR=[1.5,.3],j.keep=1):(j.aL=[1.5,-.1],j.aR=[1.5,-.1],j.eye="senang",j.mouth="senyum",j.sq=1+.09*a((l-1.4)*14)*u(0,1-(l-1.4)*1.5),j.rz=.07*a(l*3),j.hz=-ee*.02),j.blush=1.2}),$({d:e(7.4,5.6,t(l,.8,2)),ty:1.15,yaw:e(-.25,.25,l/5)}),k.hati(l,1.5,18,0,1.5,.2,{w:1.4,gap:.14})}},{id:"kangen",nm:"Kangen kamu",k:"Sayang",dur:6,bg:"kamar",chars:[y("kucing","#f7f1e8","pita")],mus:"sedih",musV:.45,foto:1,th:3.4,sfx:[["hmm",.7],["hela",1.8],["meong",3.6],["detak",4.4,.7]],caps:[T("kangen...",.8,5.8,.5,.9,14,{an:"pudar"})],a(l,{A:L,hold:F,cam:$,fx:k}){let M=L.p,A=t(l,3.1,3.7);F(L,"bingkai",[0,e(.72,.66,A),e(.95,.72,A)],[-.12+.1*A,.1*a(l*1.5),.08*a(l*2.2)],e(.86,.86,A)),M.aL=[1.25,-.05+.1*A],M.aR=[1.25,-.05+.1*A],M.hx=.12,M.hz=.13*a(l*1.6),M.rz=.05*a(l*1.6),M.ly=-.8,M.eye=A>.5?"merem":"buka",M.mouth=A>.5?"w":"sedih",M.brow=-.8*(1-A),M.blush=1,$({d:e(6.2,5,t(l,.3,3.5)),ty:1.12,yaw:e(.25,-.1,l/6)}),k.hati(l,3.5,10,0,1.6,.4,{w:1.5,gap:.22})}},{id:"ciluk",nm:"Ciluk baa!",k:"Usil",dur:5,bg:"langit",chars:[y("beruang","#f3a9bd","polos")],mus:"usil",musV:.45,th:2.75,sfx:[["ketuk",.5],["ketuk",.75],["hmm",1.3],["boing",2.4,1],["ta-da",2.5,.8],["kerlip",3]],caps:[T("ciluk...",.5,2.2,.5,.13,13,P),T("BAAA!",2.45,4.8,.5,.12,22,{f:"komik",an:"goyang"})],a(l,{A:L,place:F,cam:$,fx:k}){let M=L.p,A=i(l,2.35,2.75),D=r(l,1,2.2)?t(l,1,1.3)*(1-t(l,1.9,2.2)):0;M.y=-1.5+D*.95+A*1.6,M.lx=r(l,1.35,1.65)?-1:r(l,1.65,1.9)?1:0,M.aL=A>.1?[.6,2.5]:[1.2,.1],M.aR=A>.1?[.6,2.5]:[1.2,.1],M.mouth=A>.1?"lebar":"datar",M.eye=A>.6?"senang":"buka",M.hz=A>.5?.1*a(l*7):0;let ee=r(l,.5,1)?.04*a(l*50):0;F("kardus",[ee,0,0],[0,ee,0],[1.25,1.2*(1+.12*a((l-2.35)*20)*u(0,1-(l-2.35)*2)*(l>2.35)),1.5]),$({d:6.6,ty:1.2,yaw:.22*a(l*1.2)}),l>2.4&&k.kertas(l,2.4,50,{y:1})}},{id:"ngakak",nm:"Ngakak guling",k:"Usil",dur:4,bg:"kuning",chars:[y("kapibara","#a9744a")],mus:"usil",musV:.4,th:2,sfx:[["tawa",.15,1],["gubrak",.95,.7],["tawa",1.3,1],["tawa",2.6,1]],caps:[T("WKWKWK",.2,3.9,.5,.13,19,{f:"komik",an:"getar"})],a(l,{A:L,cam:F,fx:$}){let k=L.p,M=i(l,.7,1.1);k.rz=1.45*M+(l>1?.13*a(l*13):0),k.y=.42*m(1,M)+(l>1?h(a(l*13))*.05:0),k.x=.75*M,k.hz=.1*a(l*26),k.eye="senang",k.mouth="lebar",k.aL=[1.2+.35*a(l*26),-.1],k.aR=[1.2+.35*o(l*26),-.1],l>1?(k.lL=.9*a(l*22),k.lR=-.9*a(l*22)):k.hx=-.3,$.air(l,{p:{...k,ry:0,x:-.15,y:-.5}},12),F({d:6,ty:e(1.1,.85,M),yaw:.15*a(l*2),roll:.03*a(l*6)})}},{id:"kaget",nm:"HAH?!",k:"Usil",dur:3.5,bg:"putih",chars:[y("kucing","#f0a24e")],mus:"",musV:.5,th:1.9,sfx:[["tik",.2],["tik",.55],["jeng",1.05,1],["meongkaget",1.15]],caps:[T("HAHH?!",1.1,3.4,.5,.88,21,{f:"komik",an:"getar"})],a(l,{A:L,cam:F,fx:$,flash:k}){let M=L.p;if(l<1.05)M.lx=a(l*5),M.mouth="w";else{let D=l-1.05;M.y=.55*u(0,a(m(1,D/.45)*c)),M.eye="kaget",M.mouth="o",M.aL=[.5,2.3+.1*a(l*40)],M.aR=[.5,2.3+.1*a(l*40)],M.ear=-.15,M.tail=.3,M.sq=D>.45?1+.16*a((D-.45)*22)*u(0,1-(D-.45)*2):1.1,$.gerak(l,0,1.3,-.8,22,"#e5345a"),D<.12&&k(.7-D*6)}let A=t(l,1.05,1.25)+.35*t(l,1.9,2);F({d:6.4-1.7*A,ty:1.2,shake:l>1.05?.1*u(0,1-(l-1.05)*.8):0,roll:l>1.9?-.12:0,yaw:0})}},{id:"zonk",nm:"Kado zonk",k:"Usil",dur:5,bg:"pink",chars:[y("bebek","#ffd84a","pesta")],mus:"usil",musV:.45,th:2.75,sfx:[["hmm",.5],["drum",1,.8],["boing",2.3,1],["gubrak",2.4,.9],["sedihtrompet",3.1,.9]],caps:[T("ZONK!",2.5,4.8,.5,.12,22,{f:"komik",an:"goyang"})],a(l,{A:L,place:F,cam:$,fx:k}){let M=L.p,A=t(l,2.2,2.32);M.x=.62,M.ry=-.35;let D=F("kado",[-.95,0,.35],[0,.3,0],r(l,1,2.2)?1+.03*a(l*40):1);if(D.tutup.position.set(-.1*A-(l>2.3?m(.9,(l-2.3)*1.6):0),.55+A*.5+(l>2.3?u(-1,(l-2.3)*3-(l-2.3)**2*7):0),0),D.tutup.rotation.z=A*1.2,l>2.25){let ee=i(l,2.25,2.5);F("tinju",[-.95+.35*ee,.4,.35],[0,0,-.75-.1*a(l*16)*u(0,1-(l-2.5))],1.35*ee)}if(l<2.35)M.aL=[1.1,.3],M.aR=[1.1,-.1],M.lx=-.8,M.ly=-.6,M.eye="bintang",M.mouth="buka",M.y=h(a(l*9))*.08;else{let ee=l-2.35;if(M.rz=-1.35*i(l,2.35,2.75),M.x=e(.62,.1,t(l,2.35,2.7)),M.y=.35,M.z=-.3,M.eye="silang",M.mouth="o",M.aL=[0,1.8],M.aR=[0,1.8],M.lL=.5*a(l*10)*u(0,1-ee),ee>.3)for(let j=0;j<4;j++){let ne=l*3+j*c/2;k.kerlip(l+j,1,M.x+1.05+o(ne)*.45,1+a(ne)*.15,.4,.05,.05)}}$({d:7,ty:1.1,yaw:.12*a(l),shake:r(l,2.3,2.7)?.09:0,x:.12})}},{id:"nangis",nm:"Nangis kejer",k:"Drama",dur:5,bg:"langit",chars:[y("kelinci","#c9a789")],mus:"sedih",musV:.5,th:2.6,sfx:[["nangis",.3,1],["nangis",1.9,1],["nangis",3.5,1]],caps:[T("huwaaaa",.4,4.8,.5,.13,17,{an:"getar",s:"#2c5fd0"})],a(l,{A:L,put:F,cam:$,fx:k}){let M=L.p;M.eye="merem",M.mouth="mewek",M.brow=-1,M.hx=-.22+.05*a(l*16),M.hz=.06*a(l*8),M.aL=[.2,.5+.3*a(l*16)],M.aR=[.2,.5-.3*a(l*16)],M.sq=1+.025*a(l*16),M.ear=.25,M.lL=1.3,M.lR=1.3,M.y=-.2,k.air(l,L,24);let A=.5+1.1*t(l,0,4.6);F("titik",0,0,.35,A*2,"#8fd2ff",0,0,0,.03),F("titik",.1,.006,.4,A*1.5,"#b4e3ff",0,0,0,.03),$({d:e(6.4,5.4,l/5),ty:.98,yaw:.12*a(l*1.3)})}},{id:"ngambek",nm:"Ngambek",k:"Drama",dur:6,bg:"putih",chars:[y("kucing","#8c8f98","pita")],mus:"usil",musV:.35,th:1.2,sfx:[["hmph",.4,1],["ketuk",.9],["ketuk",1.2],["swoosh",2],["hmm",3.6],["hmph",4.8,1]],caps:[T("au ah gelap",.5,2.1,.5,.13,14),T("...bujuk dong",3.6,5.9,.5,.13,13,{...P,an:"ketik"})],a(l,{A:L,place:F,cam:$,fx:k,hold:M}){let A=L.p,D=t(l,2,2.5),ee=r(l,3.4,4.7)?t(l,3.4,3.8)*(1-t(l,4.45,4.7)):0;A.ry=D*c*.94-ee*1.05,A.hy=ee*-1.2,A.lx=ee>.3?-1:0,A.aL=[1.15,-.55],A.aR=[1.15,-.55],A.brow=1,A.lid=.5,A.mouth=l<2?"gembung":"datar",A.blush=1.2,r(l,.8,1.5)&&(A.lR=u(0,a(l*20))*.5,A.sq=1-.04*u(0,-a(l*20))),A.tail=.6*a(l*7),(l<2||l>4.7)&&F("marah",[.72,2.15,.3],[0,0,.2],(1+.13*a(l*12))*(l<2?i(l,.3,.6):i(l,4.7,5))),r(l,.4,1.6)&&k.asap(l%.8,0,-.7,2,0,6,.7),$({d:6,ty:1.2,yaw:.1*a(l)+ee*-.35})}},{id:"maaf",nm:"Maafin aku",k:"Drama",dur:5,bg:"pink",chars:[y("panda","#fbfaf6")],mus:"sedih",musV:.45,papan:"MAAF YA",th:2.6,sfx:[["hela",.4],["celoteh",1.1,.8,"maaf ya sayang"],["hiks",2.8],["ting",3.8]],caps:[T("janji ga lagi",2.8,4.9,.5,.92,12,{an:"pudar"})],a(l,{A:L,hold:F,st:$,cam:k,fx:M}){let A=L.p,D=t(l,.2,.7);A.y=-.24*D,A.lL=-1.2*D,A.lR=-1.2*D,F(L,"papan",[0,.72+.03*a(l*3),.86],[-.08,.08*a(l*1.6),.05*a(l*2.3)],1.02).tulis($.papan||"MAAF"),A.aL=[1.3,.12],A.aR=[1.3,.12],A.brow=-1,A.ly=.5,A.mouth="sedih",A.hz=.12*a(l*1.8),A.hx=.05,k({d:5.8,ty:1,yaw:.15*a(l*1.2)}),l>3.6&&M.hati(l,3.6,7,0,1.5,.2,{w:1.6})}},{id:"php",nm:"Nunggu balasan",k:"Drama",dur:6,bg:"kamar",chars:[y("kapibara","#c39466","headphone")],mus:"sedih",musV:.4,th:2.6,sfx:[["ketik",.3],["kirim",1.3],["tik",2],["tik",2.6],["tik",3.2],["tik",3.8],["hela",4.3]],caps:[T("dibaca doang...",1.6,5.9,.5,.9,13,{an:"ketik"})],a(l,{A:L,hold:F,cam:$,fx:k,place:M}){let A=L.p;F(L,"hp",[0,.72,.85],[-.35,c+.25*a(l*.8)-.55,0],.92),A.aL=[1.25,-.12],A.aR=[1.25,-.12+(l<1.3?.1*a(l*40):0)],A.hx=.2,A.ly=-1;let D=g(l*2)%4;A.lx=l>2?[-.3,0,.3,0][D]:0,A.mouth=l<1.5?"senyum":l<3.6?"datar":"sedih",A.brow=l>2?-.8:0,A.lid=l>2.4?.4:0,A.hz=l>4?.18*t(l,4,4.8):0,A.sq=1-.07*t(l,4.2,5),r(l,1.7,4.2)&&M("titik",[0,2.35,.1],[0,0,0],1+.08*a(l*10)),$({d:e(6,4.9,l/6),ty:1.15,yaw:e(-.35,.15,l/6)})}},{id:"cintaprtm",nm:"Klepek-klepek",k:"Sayang",dur:5,bg:"taman",chars:[y("katak","#79c255","mahkota")],mus:"manis",musV:.5,th:2.7,sfx:[["ribbit",.4],["jreng",1.05],["detak",1.4,1],["detak",2.1,1],["detak",2.8,1],["gubrak",3.9,.8]],caps:[T("meleleh akuuu",1.3,4.9,.5,.12,13)],a(l,{A:L,hold:F,cam:$,fx:k}){let M=L.p,A=u(0,a(l*8.97));l<1.05?(M.lx=-.5,M.hy=-.2):l<3.8?(M.eye="cinta",M.mouth="lebar",M.aL=[1.2,-.2],M.aR=[1.2,-.2],F(L,"hati",[0,.8,.55+.35*A],[0,.2*a(l*3),0],.42+.3*A),M.y=.05*A,M.sq=1+.04*A,M.hz=.08*a(l*4.5)):(M.eye="cinta",M.mouth="ombak",M.rx=-1.4*i(l,3.8,4.2),M.y=.3,M.lL=.6+.2*a(l*14),M.lR=.6-.2*a(l*14),M.aL=[0,1.3],M.aR=[0,1.3]),M.blush=1.4,$({d:e(6.2,5.4,t(l,1,2)),ty:1.1,yaw:.25*a(l*1.1)}),l>1.05&&k.hati(l,1.1,20,0,1.5,.2,{w:2.2,gap:.16})}},{id:"koplo",nm:"Joget koplo",k:"Joget",dur:6.4,bg:"panggung",chars:[y("kucing","#f0a24e","hitam")],mus:"koplo",musV:.9,th:2.3,sfx:[["tepuk",5.2,.7]],caps:[T("AWEEE TARIK SIS",3.2,6.3,.5,.9,12,{f:"komik",an:"denyut"})],a(l,{A:L,cam:F,fx:$,put:k}){let M=L.p,A=l*2.5*c,D=a(A),ee=g(l/1.6)%4;M.y=h(a(A))*.09,M.sq=1-.05*o(A*2),M.rz=.12*D,M.hz=-.18*D,M.x=.18*D,M.mouth="lebar",ee==0&&(M.aL=[1.6,1.1+.5*D],M.aR=[1.6,1.1-.5*D]),ee==1&&(M.aL=[.4,2.3+.4*D],M.aR=[1,.5],M.lR=.5*u(0,D)),ee==2&&(M.ry=l%1.6/1.6*c*2,M.aL=[.2,1.7],M.aR=[.2,1.7]),ee==3&&(M.aL=[1.3+.5*D,.2],M.aR=[1.3-.5*D,.2],M.lL=.5*u(0,-D),M.lR=.5*u(0,D)),$.not(l,0,1,.2,2.2,5),F({d:6-.25*h(D),ty:1.15,yaw:.35*a(l/6.4*c*2),roll:.04*D}),l>4.8&&$.kertas(l,4.8,60,{y:.4})}},{id:"jedag",nm:"Jedag-jedug foto",k:"Joget",dur:6,bg:"malam",chars:[y("panda","#fbfaf6","headphone")],mus:"jedag",musV:.95,foto:1,th:3.1,sfx:[["swoosh",2.8,.7]],caps:[T("CAKEP BGT",3,5.9,.5,.1,16,{f:"tebal",an:"denyut",c:"#ffe14a",s:"#1c1240"})],a(l,{A:L,hold:F,cam:$,fx:k,flash:M,tint:A}){let D=L.p,ee=l*2,j=ee%1,ne=g(ee),le=Math.exp(-j*5);D.sq=1-.12*le,D.hx=.18*le,D.y=.12*a(m(1,j*1.4)*c);let _e=t(l,2.8,3.1);D.aL=[e(1.2,1.6,_e),e(.5,.5,_e)],D.aR=[e(1.2,1.6,_e),e(.5,.5,_e)],D.mouth=ne%2?"buka":"lebar",D.eye=ne%4==3?"senang":"buka",D.rz=(ne%2?1:-1)*.1*le,l>2.8&&F(L,"bingkai",[0,.78,1],[0,(1-_e)*3+.12*a(l*4),(ne%2?1:-1)*.08*le],e(.2,1.05,_e)*(1+.12*le)),$({d:e(6.2,5,_e)-le*.7,ty:1.2,roll:(ne%2?1:-1)*.1*le,yaw:(ne%2?1:-1)*.2,shake:.06*le}),M(le*.3-.05);let Me=["255,60,130","60,140,255","255,210,60","130,90,255"][ne%4];A(`rgba(${Me},${.22*le})`),l>2.9&&k.kerlip(l,9,0,1.2,1.2,2.8,2.2)}},{id:"nyanyi",nm:"Konser gitar",k:"Joget",dur:7,bg:"panggung",chars:[y("beruang","#a8693f","hitam")],mus:"akustik",musV:.85,th:3,sfx:[["celoteh",1,.7,"aku sayang kamu"],["celoteh",3.4,.7,"selamanya selamanya"],["tepuk",5.4,.8]],caps:[T("spesial buat kamu",.8,5.3,.5,.12,13)],a(l,{A:L,hold:F,place:$,cam:k,fx:M,put:A}){let D=L.p,ee=a(l*5);F(L,"gitar",[-.05,.62,.55],[-.1,0,-1.05+.03*ee],1),D.aL=[1+.3*a(l*20)*(a(l*5)>-.3),.05],D.aR=[1.15,.45+.07*a(l*2)],D.rz=.07*ee,D.hz=.12*a(l*2.5),D.y=h(ee)*.04,D.mouth=(r(l,1,2.8)||r(l,3.4,5.2))&&a(l*19)>-.3?"buka":"senyum",$("mik",[-.62,1.18,1],[.4,.6,-.7],1.1),$("bola",[1.05,2.35,-.6],[0,l*1.2,0],.8),M.not(l,0,1.1,.3,2.4,6),k({d:e(6.4,5.3,t(l,0,4)),ty:1.2,yaw:.38*a(l/7*c*2)}),l>5.3&&M.kertas(l,5.3,60,{y:.5})}},{id:"semangat",nm:"Semangat!",k:"Ucapan",dur:5,bg:"taman",chars:[y("kelinci","#ffe3a8","pita")],mus:"ceria",musV:.7,th:1.35,sfx:[["tepuk",.2,.6],["boing",1.2],["boing",2.2],["boing",3.2],["ta-da",4]],caps:[T("SEMANGAT!",.2,4.9,.5,.89,17,{f:"komik",an:"lompat"})],a(l,{A:L,hold:F,cam:$,fx:k}){let M=L.p,A=h(a(l*c)),D=a(l*c*4);M.y=A*.42,M.sq=1+.1*(A-.4);let ee=g(l)%2;M.aL=ee?[.3,2.5+.25*D]:[1.4,.5+.3*D],M.aR=ee?[.3,2.5-.25*D]:[1.4,.5-.3*D],M.eye="senang",M.mouth="lebar",M.lL=-.3*A,M.lR=.4*A;let j=(ne,le)=>{let _e=t(ne[1],1,2),Me=.55+.33*_e,Ee=ne[0],qe=ne[1];return[le*(.31+.2*_e+a(qe)*Me),.84-o(qe)*o(Ee)*Me+.05,o(qe)*a(Ee)*Me+.12]};F(L,"pompomL",j(M.aL,-1),[l*4,l*3,0],1.15),F(L,"pompomR",j(M.aR,1),[l*4,-l*3,0],1.15),$({d:6.6,ty:1.3,yaw:.22*a(l*1.3)}),k.kertas(l,.2,40,{jatuh:1})}},{id:"siap",nm:"Siap bos!",k:"Ucapan",dur:3.5,bg:"kuning",chars:[y("bebek","#ffd84a","helm")],mus:"ceria",musV:.5,th:1.6,sfx:[["langkah",.15],["langkah",.35],["langkah",.55],["kwek",.95,1],["ting",1.05,1]],caps:[T("SIAP BOS!",.95,3.4,.5,.12,18,{f:"komik"})],a(l,{A:L,cam:F,fx:$,put:k}){let M=L.p,A=t(l,0,.75);if(M.x=e(-2.4,0,A),l<.75)M.walk=l*24,M.ry=1.1;else{let D=i(l,.85,1.1);M.aR=[2.25*D,.5*D],M.aL=[0,.08],M.sq=1+.1*a((l-.85)*20)*u(0,1-(l-.85)*2)*(l>.85),M.mouth=r(l,.95,1.4)?"buka":"w",M.eye=r(l,1.5,2.3)?"kedip":"buka",M.hz=-.06*D}l>1&&k("bintang",.75,1.85,.5,.65*a(n((l-1)/.6)*c),"#fff",0,0,l*2),F({d:e(6.6,5.3,t(l,.8,1.2)),ty:1.2,yaw:.1*a(l*2)})}},{id:"makasih",nm:"Makasih ya",k:"Ucapan",dur:4.4,bg:"langit",chars:[y("panda","#fbfaf6","bunga")],mus:"manis",musV:.55,th:.8,sfx:[["ting",.3],["celoteh",.6,.8,"makasih yaa"],["swoosh",1.6,.5],["kerlip",2.8]],caps:[T("makasiii",.3,4.3,.5,.12,17)],a(l,{A:L,cam:F,fx:$}){let k=L.p,M=a(n((l-1.5)/1.2)*c);k.rx=.75*M,k.z=-.25*M,k.aL=[1.45,-.42],k.aR=[1.45,-.42],k.eye=r(l,1.4,2.8)?"merem":"senang",k.mouth=r(l,.6,1.5)&&a(l*22)>-.2?"buka":"senyum",k.hz=.1*a(l*5)*(1-M),k.blush=1.2,F({d:5.8,ty:1.15,yaw:.18*a(l*1.4)}),$.hati(l,2.6,12,0,1.4,.2,{w:2,gap:.1})}},{id:"ultah",nm:"Selamat ulang tahun",k:"Ucapan",dur:7,bg:"kamar",chars:[y("beruang","#f6ead9","pesta")],mus:"kotak",musV:.7,th:5.1,sfx:[["tepuk",1,.5],["hirup",3.2],["tiup",3.8,1],["ta-da",4.4],["terompet",4.7,.7],["tepuk",5,.8]],caps:[T("Selamat ultah!",4.4,6.9,.5,.11,14)],a(l,{A:L,place:F,cam:$,fx:k,put:M}){let A=L.p;if(A.z=-.55,F("kue",[0,0,.55],[0,.35*a(l*.7),0],.98).api.forEach((ee,j)=>{let ne=l<3.9+j*.06;ee.visible=ne,ee.scale.set(.8,1.6+.35*a(l*22+j*2)-(r(l,3.75,3.95)?.8:0),.8)}),F("balon",[-1.25,2.05+.06*a(l*1.6),-.6],[0,0,.05*a(l*1.3)],1),l<3){A.mouth="buka",A.hz=.13*a(l*5),A.rz=.05*a(l*5);let ee=h(a(l*10));A.aL=[1.4,-.5+.35*ee],A.aR=[1.4,-.5+.35*ee],A.eye=l>1.6?"senang":"buka"}else l<3.75?(A.hx=-.22*t(l,3,3.5),A.mouth="gembung",A.sq=1+.06*t(l,3,3.6)):l<4.3?(A.hx=.3,A.mouth="o2",A.eye="merem"):(A.y=h(a(l*8))*.14,A.aL=[.4,2.3],A.aR=[.4,2.3],A.eye="senang",A.mouth="lebar");r(l,3.95,4.7)&&k.asap(l,3.95,0,.78,.55,5,.4),l>4.35&&k.kertas(l,4.35,90,{y:.5}),$({d:e(6.5,5.6,t(l,2.8,3.8)),ty:1.12,yaw:e(-.28,.2,l/7)})}},{id:"taunbaru",nm:"Tahun Baru 2027",k:"Ucapan",dur:8,bg:"malam",chars:[y("kucing","#17161a","pesta")],mus:"pesta",musV:.7,baru:1,th:4.35,sfx:[["tik",.2],["tik",.9],["tik",1.6],["luncur",1.9],["ledak",2.45,1],["terompet",2.7,.9],["luncur",3.1],["ledak",3.65,.9],["ledak",4.3,.8],["terompet",4.7,.8],["ledak",5.1,.9],["tepuk",5.4,.6],["ledak",6.2,.9]],caps:[T("3",.1,.8,.5,.2,30,{f:"komik"}),T("2",.8,1.5,.5,.2,30,{f:"komik"}),T("1",1.5,2.3,.5,.2,30,{f:"komik"}),T("Selamat Tahun Baru!",2.7,7.9,.5,.92,11,{c:"#ffe58a",s:"#2b1458"})],a(l,{A:L,hold:F,place:$,cam:k,fx:M}){let A=L.p,D=l>2.4;A.y=D?h(a(l*6))*.12:0,A.aL=D?[.3,2.2+.25*a(l*12)]:[.1,.3],A.aR=[1.55,-.15],A.eye=D&&a(l*1.6)>0?"senang":"buka",A.lx=D?0:.5*a(l*4),A.ly=D?.4:0;let ee=r(l,2.7,3.5)||r(l,4.7,5.5);A.mouth=ee?"o2":D?"lebar":"w",A.hx=D?-.08:0,F(L,"terompet",[.05,ee?.98:.75,ee?.98:.8],[ee?-.15:.15,.15,0],ee?.95+.04*a(l*60):.85),D&&$("angka",[0,2.72,-1],[0,.1*a(l*2),0],.72*i(l,2.4,2.9)*(1+.03*a(l*8))),[[2.45,-1.3,3,"#ff4f7f"],[3.65,1.35,2.8,"#4fc3ff"],[4.3,-.7,3.6,"#ffd23f"],[5.1,1.2,3.5,"#7dffa8"],[6.2,-1.35,2.7,"#c78cff"],[6.7,.9,3.1,"#ff8a3d"]].forEach(([j,ne,le,_e])=>M.api(l,j,ne,le,-2.6,_e,1.05)),D&&M.kertas(l,2.5,70,{jatuh:1}),k({d:e(6,7.6,t(l,2,2.7)),ty:e(1.2,1.62,t(l,2,2.7)),y:.1,yaw:.2*a(l/8*c*2),shake:r(l,2.45,2.8)?.06:0})}},{id:"tidur",nm:"Met bobo",k:"Harian",dur:6,bg:"kamar",chars:[y("kapibara","#a9744a")],mus:"nina",musV:.6,th:3,sfx:[["ngorok",.8,.7],["ngorok",2.9,.7],["ngorok",5,.6]],caps:[T("met boboo",.4,5.9,.5,.12,15,{an:"pudar",s:"#4753c9"})],a(l,{A:L,place:F,cam:$,fx:k,tint:M,put:A}){let D=L.p,ee=a(l*c*2/2.1);D.rx=-1.25,D.y=.22,D.z=.6,D.hx=.5,D.eye="merem",D.mouth=ee>0?"o2":"w",D.brow=0,F("bantal",[0,.18,-.72],[.3,0,0],[1.6,1.2,1.2]),F("selimut",[0,.02,.42],[0,0,0],[1.08,1.32+.08*ee,1.05]);let j=.12+.12*u(0,ee);A("air",.17,.86,.08,j,"#cfeaff",0,0,-.6),k.z(l,.45,1.25,-.4),M("rgba(38,30,110,.27)"),$({d:5,ty:.72,y:2.3,yaw:.3*a(l/6*c*2),tz:-.1})}},{id:"mie",nm:"Makan mie",k:"Harian",dur:5,bg:"dapur",chars:[y("panda","#fde3ea")],mus:"usil",musV:.4,th:1.7,sfx:[["slurp",1.1,1],["kunyah",2.2],["slurp",3.1,1],["ting",4.2]],caps:[T("nyam nyam",2.1,4.9,.5,.11,14)],a(l,{A:L,place:F,hold:$,cam:k,fx:M,put:A}){let D=L.p,ee=l%2,j=t(ee,.5,1)*(1-t(ee,1.6,1.95));D.z=-.3,F("meja",[0,-.12,.5],[0,0,0],[1.05,1,.9]),F("mangkuk",[0,.76,.55],[0,.2,0],.98),F("sumpit",[.22,e(.98,1.2,j),e(.6,.52,j)],[-.5,.2,-.55],[.95,e(1,.95,j),.95]),D.aR=[1.25+.35*j,-.1],D.aL=[1.1,.1],D.hx=.12+.1*j,D.ly=-.7,D.mouth=j>.4?"o2":l>2?a(l*18)>0?"gembung":"w":"buka",D.eye=j>.8||l>4?"senang":"buka",D.blush=1.2;for(let ne=0;ne<6;ne++){let le=(l*.6+ne/6)%1;A("uap",(s(ne)-.5)*.5+a(le*5+ne)*.06,.95+le*.8,.8,.15*a(le*c),"#fff")}k({d:5.2,ty:1.15,y:.55,yaw:.22*a(l*1.25)})}},{id:"boba",nm:"Jajan boba",k:"Harian",dur:5,bg:"pink",chars:[y("bebek","#ffb0c4","bunga")],mus:"ceria",musV:.5,th:3.1,sfx:[["kocok",.3],["tusuk",1.1],["slurp",1.8,1],["ahh",3],["kerlip",3.2]],caps:[T("jajan duluuu",3,4.9,.5,.12,14)],a(l,{A:L,hold:F,cam:$,fx:k}){let M=L.p,A=t(l,1.4,1.8)*(1-t(l,2.8,3.05)),D=r(l,.2,1)?a(l*40)*.09:0;F(L,"boba",[0,.62+.12*A+D,.86],[-.06,.3*a(l*2),D*.6],1.05),M.aL=[1.25+D,-.1],M.aR=[1.25+D,-.1],M.hx=.13*A,M.eye=l>3?"bintang":A>.5?"merem":"buka",M.ly=-.5,M.mouth=l>3?"buka":"w",M.sq=1-.04*A*a(l*16),M.y=l>3?h(a(l*7))*.13:0,M.blush=1.2,$({d:e(6,5.1,t(l,1,2)),ty:1.12,yaw:.22*a(l*1.2)}),l>3&&k.kerlip(l,12,0,1.4,.5,2.4,2)}},{id:"pagi",nm:"Selamat pagi",k:"Harian",dur:5,bg:"dapur",chars:[y("kucing","#d9b48a","bulat")],mus:"santai",musV:.6,th:3.4,sfx:[["nguap",.3,1],["tuang",1.8,.6],["ahh",3],["meong",3.7]],caps:[T("pagiii",2.8,4.9,.5,.12,17)],a(l,{A:L,hold:F,cam:$,fx:k,put:M}){let A=L.p;if(l<1.7){let D=a(n(l/1.6)*c);A.aL=[.2,.3+2.3*D],A.aR=[.2,.3+2.3*D],A.eye="merem",A.mouth="o",A.hx=-.2*D,A.sq=1+.09*D}else{let D=t(l,2.4,2.8)*(1-t(l,3.1,3.3));F(L,"kopi",[0,.66+.17*D,.88],[-.35*D,-.3,0],1.1*i(l,1.7,2)),A.aL=[1.3,-.12],A.aR=[1.3,-.12],A.eye=l>3.2?"senang":"buka",A.lid=l<2.4?.6:0,A.mouth=l>3.2?"buka":"w",A.hz=l>3.2?.1*a(l*6):0;for(let ee=0;ee<5;ee++){let j=(l*.7+ee/5)%1;M("uap",a(j*6+ee)*.05,.85+j*.6,1.05,.12*a(j*c),"#fff")}}$({d:e(6.4,5.3,t(l,1.5,3)),ty:1.2,yaw:e(-.25,.2,l/5)})}},{id:"lembur",nm:"Lembur tugas",k:"Harian",dur:5,bg:"kamar",chars:[y("dino","#5fbf9a","headphone")],mus:"tegang",musV:.55,th:2.6,sfx:[["ketik",.2,1],["ketik",1.2,1],["ketik",2.2,1],["alarm",3.2,.7],["gubrak",4.2,1]],caps:[T("DEADLINE!!",.3,4,.5,.12,15,{f:"komik",an:"getar"}),T("udah lah...",4.1,5,.5,.12,14,P)],a(l,{A:L,place:F,cam:$,fx:k,tint:M}){let A=L.p,D=t(l,4.05,4.25);A.z=-.35,F("meja",[0,-.1,.45],[0,0,0],1),F("laptop",[0,.62,.5],[0,c,0],.82),F("kopi",[.72,.72,.35],[0,.4,0],.75);let ee=a(l*46);A.aL=[1.3+.17*ee*(1-D),.05],A.aR=[1.3-.17*ee*(1-D),.05],A.hx=.1+.55*D,A.y=-.02-.12*D,A.eye=D>.5?"silang":l>2.4?"kaget":"buka",A.ly=-.7,A.lx=.4*a(l*9),A.mouth=D>.5?"ombak":"gigi",A.hz=.04*a(l*30)*(1-D),r(l,1.5,4.1)&&k.asap(l%.7,0,.5*a(g(l/.7)*2),1.95,0,6,.8,"#ddd"),r(l,3.1,4.1)&&M(`rgba(255,20,40,${.16+.14*a(l*18)})`),$({d:5.4,ty:1.1,y:.5,yaw:.3*a(l*1.1),shake:r(l,4.15,4.5)?.08:r(l,3,4.1)?.03:0})}},{id:"gajian",nm:"Hujan duit",k:"Harian",dur:5,bg:"kuning",chars:[y("kapibara","#7d5236","hitam")],mus:"santai",musV:.75,th:2.6,sfx:[["koin",.3,1],["koin",.9],["koin",1.5],["koin",2.4],["koin",3.3],["ta-da",.6]],caps:[T("GAJIAN COY",.4,4.9,.5,.9,17,{f:"komik",an:"denyut"})],a(l,{A:L,cam:F,fx:$}){let k=L.p,M=a(l*6.3);k.rz=.1*M,k.hz=-.12*M,k.y=h(M)*.07,k.aL=[.4,2.1+.3*M],k.aR=[.4,2.1-.3*M],k.mouth="lebar",k.ry=.25*M,$.uang(l,0,70),F({d:5.9,ty:1.2,y:e(-.4,.5,l/5),yaw:.3*a(l*1.25)})}},{id:"hujan",nm:"Sepayung berdua",k:"Sayang",dur:6,bg:"langit",n:2,chars:[y("katak","#79c255"),y("bebek","#fffaf0","syal")],mus:"santai",musV:.55,th:3.2,sfx:[["hujan",0,.7],["petir",.5,.6],["ribbit",2.3],["kwek",3.2,.7],["detak",4.4,.7]],caps:[T("berdua aja",2.4,5.9,.5,.92,13)],a(l,{A:L,B:F,place:$,cam:k,fx:M,tint:A}){let D=t(l,.7,2),ee=L.p,j=F.p;j.x=.52,j.ry=-.2,ee.x=e(-2.6,-.5,D),l<2?(ee.walk=l*15,ee.ry=.9*(1-t(l,1.8,2.1)),ee.keep=1,j.sq=1-.02*a(l*40),j.brow=-1,j.eye=l<1.6?"merem":"buka",j.mouth="sedih"):(ee.eye="senang",j.eye=l>2.6?"cinta":"buka",ee.mouth="senyum",j.hz=.12*t(l,2.4,3),ee.hz=-.12*t(l,2.4,3)),ee.aR=[1.35,.25],ee.aL=[.3,.3],$("payung",[ee.x+.45,2.72+.03*a(l*4),.12],[.05,l*.12,-.04],1.38),M.hujan(l,150),A(r(l,.5,.58)||r(l,.66,.72)?"rgba(255,255,255,.6)":"rgba(50,70,130,.18)"),k({d:7.4,ty:1.45,yaw:.2*a(l*1.05)}),l>2.6&&M.hati(l,2.6,10,0,1.4,.5,{w:.8,gap:.3})}},{id:"dadah",nm:"Dadaah",k:"Ucapan",dur:5,bg:"bukit",chars:[y("dino","#f59a86","syal")],mus:"santai",musV:.6,th:1.2,sfx:[["celoteh",.3,.8,"dadah"],["langkah",2.4],["langkah",2.7],["langkah",3],["langkah",3.3],["langkah",3.6],["langkah",3.9]],caps:[T("dadaaah",.3,4.9,.5,.12,17)],a(l,{A:L,cam:F,fx:$}){let k=L.p,M=t(l,2,2.4),A=t(l,2.2,5);k.aR=[.3,2.4+.45*a(l*13)],k.eye=l<2?"senang":"buka",k.mouth=r(l,.3,1.6)?"buka":"w",k.ry=M*c*.93,k.z=-A*3.1,k.x=.5*A,l>2.3&&(k.walk=l*12,k.keep=1,k.hy=r(l,3.2,4.2)?-.9*a((l-3.2)*c):0),F({d:6,ty:1.15,yaw:.15*a(l*1.2)})}},{id:"goyang",nm:"Goyang gemoy",dur:6.4,n:1,th:1.15,a(l,{A:L,cam:F,fx:$}){let k=L.p,M=l*1.87*c,A=a(M),D=g(l/1.6)%4;k.x=.12*A,k.rz=.15*A,k.hz=-.2*A,k.sq=1-.07*h(o(M)),k.y=h(A)*.05,(D==1||D==3)&&(k.ry=c*t(l%1.6,0,.3)*(1-t(l%1.6,1.3,1.6))),k.aL=D==2?[.3,2.1+.4*A]:[.9,.5+.3*A],k.aR=D==2?[.3,2.1-.4*A]:[.9,.5-.3*A],k.mouth=D==2?"lebar":"senyum",k.eye=D==2?"senang":"buka",k.lL=.4*u(0,A),k.lR=.4*u(0,-A),F({d:5.7,ty:1.05,yaw:0})}},{id:"mental",nm:"Mental-mental",dur:4.8,n:1,th:.95,a(l,{A:L,place:F,cam:$}){let k=L.p,M=.8,A=l%M/M,D=4*A*(1-A),ee=g(l/M);F("bantalan",[0,-.02-.05*u(0,1-D*6),-0],[0,0,0],[1,1-.5*u(0,1-D*5),1]),k.y=.2+D*1.15,k.sq=D<.18?.68+D*1.8:1+.12*(1-h(A-.5)*2),k.rz=ee%3==2?-A*c*2:.08*a(l*5),ee%3==2&&(k.x=a(k.rz),k.y+=1-o(k.rz)),k.aL=[.2,1.2+D],k.aR=[.2,1.2+D],k.mouth=D>.5?"lebar":"w",k.eye=D>.5?"senang":"buka",k.lL=.4*D,k.lR=.4*D,$({d:7.2,ty:1.6,yaw:0})}},{id:"cubit",nm:"Cubit pipi",dur:5,n:1,th:1.9,a(l,{A:L,place:F,cam:$}){let k=L.p,M=t(l,.5,.9)*(1-t(l,3.7,3.85)),A=M*(.75+.25*a(l*9)),D=L.gm*.1+.66+.3*A;k.hw=1+.42*A+(l>3.75?.14*a((l-3.75)*26)*u(0,1-(l-3.75)*1.2):0);let ee=l<.5?1-t(l,0,.5):t(l,3.8,4.3);F("jariL",[D-.06+ee*1.6,1.18,.46],[0,-.2,0],1.35),F("jariR",[-D+.06-ee*1.6,1.18,.46],[0,.2,0],1.35),k.mouth=M>.5?"datar":l>3.9?"sedih":"w",k.brow=M>.5?-.8:l>3.9?.6:0,k.eye=r(l,2.4,3.2)?"senang":"buka",k.aL=[.3+.4*M*h(a(l*12)),.5],k.aR=[.3+.4*M*h(o(l*12)),.5],k.hz=.06*a(l*7)*M,$({d:4.9,ty:1.22,yaw:0})}},{id:"gelinding",nm:"Gelinding",dur:5,n:1,th:2.55,a(l,{A:L,cam:F,fx:$}){let k=L.p,M=l/5,A=e(-3,3,M),D=-(A+3)*1.55;k.rz=D,k.x=A-a(D)*-.95,k.y=1.2-o(D)*.95+.04*h(a(l*9)),k.aL=[.4,1.5],k.aR=[.4,1.5],k.lL=.3,k.lR=.3,k.mouth="datar",k.blink=0,F({d:6.6,ty:1.05,yaw:0})}},{id:"lari",nm:"Lari nyamperin",dur:4.5,n:1,th:2.5,a(l,{A:L,cam:F,fx:$}){let k=L.p,M=l<2.9?t(l,-.8,3.4):1,A=l>2.9;if(k.z=e(-11,3.35,m(1,l/2.9)**1.25),k.x=(1-m(1,l/2.9))*.7*a(l*4),!A)k.walk=l*21,k.keep=1,k.aL=[.4,1.5+.5*a(l*21)],k.aR=[.4,1.5-.5*a(l*21)],k.mouth="lebar";else{let D=l-2.9;k.sq=1+.16*a(D*20)*u(0,1-D*1.6),k.hw=1+.22*u(0,1-D*4),k.mouth="cium",k.eye=D<.7?"merem":"senang",k.aL=[1.3,.7],k.aR=[1.3,.7]}F({d:7.1,ty:e(1,1.18,t(l,1.5,2.9)),yaw:0,shake:A?.07*u(0,1-(l-2.9)*3):0}),A&&$.hati(l,3,10,0,1.2,3.5,{w:1.4,gap:.09,h:.7})}},{id:"ngemil",nm:"Ngemil terus",dur:5,n:1,th:1.5,a(l,{A:L,hold:F,cam:$,put:k}){let M=L.p,A=l%1.25,D=t(A,.15,.45)*(1-t(A,.75,.95)),ee=A>.45&&A<1.15;if(F(L,"donat",[.02,e(.62,.98,D),e(.95,.86,D)],[0,0,g(l/1.25)*.7],1.25*(1-.12*(g(l/1.25)%4))),M.aL=[1.25+.3*D,-.1],M.aR=[1.25+.3*D,-.1],M.hx=.08*D,M.mouth=D>.5?"lebar":ee&&a(l*24)>0?"gembung":"w",M.eye=ee?"senang":"buka",M.hw=1+(ee?.05*h(a(l*24)):0),M.ly=-.6*(1-D),A>.5)for(let j=0;j<7;j++){let ne=A-.5;k("kertas",(s(j)-.5)*.5*(1+ne),.95-ne*ne*2.2+ne*(.5+s(j+3)*.5),1,.4,"#d99a55",ne*7+j,ne*5,j)}$({d:5.2,ty:1.1,yaw:0})}},{id:"dompet",nm:"Isi dompet",foto:1,dur:6,n:1,th:4.2,a(l,{A:L,hold:F,cam:$}){let k=L.p,M=t(l,1.5,2.1),A=t(l,2.4,3),D=F(L,"dompet",[0,e(.68,.86,A),e(.62,.95,A)],[-.1,0,.03*a(l*3)],e(1.15,1.75,A));D.tutup.rotation.x=M*2.7,k.aL=[1.25+.25*A,-.05],k.aR=[1.25+.25*A,-.05+.25*a(n((l-1.4)/.7)*c)],k.ly=l<2.4?-.9:0,k.hx=l<2.4?.2:-.05,k.hz=l>3?.12*a((l-3)*5):0,k.lx=l>4.4?.8*a(l*3):0,k.eye=l>3&&l<4.4?"senang":"buka",k.mouth=l>3?"senyum":"datar",$({d:e(6.2,5,A),ty:1.2,yaw:0})}},{id:"tunjukhp",nm:"Nih calon aku",foto:1,dur:6,n:1,th:3.8,a(l,{A:L,hold:F,cam:$}){let k=L.p,M=t(l,2,2.35),A=r(l,.6,1.8)?.12*a(l*30):0;F(L,"hpfoto",[e(0,.42,M),e(.72,1,M),.95],[e(-.3,0,M),c*(1-M),e(0,-.08,M)],e(1,1.75,M)),k.aL=[1.2+A*(1-M),e(0,.1,M)],k.aR=[e(1.2,1.5,M),e(-.05,.3,M)],k.ly=l<2?-1:0,k.hx=l<2?.2:0,k.lx=l>2.6?.7:0,k.x=-.35*M,k.eye=r(l,3.4,4.6)?"senang":"buka",k.mouth=l<2?"datar":l>3.3?"lebar":"w",k.hz=l>3.3?.1*a(l*9):0,k.brow=l<2?.5:0,$({d:e(6,5.7,M),ty:1.2,yaw:0})}},{id:"kaosfoto",nm:"Kaos muka dia",foto:1,dur:6.4,n:1,th:2.2,a(l,{A:L,hold:F,cam:$,put:k}){let M=L.p,A=l*2.2*c,D=a(A),ee=g(l/1.6)%4;F(L,"kaosfoto",[0,.59,L.org?-.06:.02],[0,0,0],[1.02+.44*L.gm*(L.org?.45:1),1.02+.04*L.gm,1.02+.4*L.gm*(L.org?.45:1)]),M.rz=.13*D,M.x=.14*D,M.y=h(D)*.06,M.hz=-.16*D,M.aL=ee%2?[.3,2.2+.3*D]:[.2,.95+.3*D],M.aR=ee%2?[.3,2.2-.3*D]:[.2,.95-.3*D],M.lL=.5*u(0,D),M.lR=.5*u(0,-D),M.mouth="datar",M.ry=ee==2?a(l%1.6/1.6*c*2)*.5:0,$({d:e(6.2,4.6,t(l,3.2,3.4)*(1-t(l,4.8,5))),ty:e(1.1,.85,t(l,3.2,3.4)*(1-t(l,4.8,5))),yaw:0})}},{id:"spanduk",nm:"Milik saya",foto:1,dur:5.5,n:1,th:3.6,a(l,{A:L,place:F,cam:$}){let k=L.p,M=i(l,.9,1.35);F("spanduk",[0,e(5,2.02,M),-.75],[0,0,.02*a((l-1.3)*9)*u(0,1-(l-1.3)*.5)*(l>1.3)],1.12),k.y=0,k.s=.78,k.x=.78,k.z=.4,l<.9?(k.ly=1,k.hx=-.15):l<1.7?(k.eye="kaget",k.mouth="o",k.aL=[.2,1.4],k.aR=[.2,1.4]):(k.aL=[.3,2.35+.1*a(l*16)],k.aR=[1.15,-.5],k.mouth="senyum",k.brow=.7,k.hz=.05*a(l*5)),$({d:6.5,ty:1.35,yaw:0,shake:r(l,1.15,1.5)?.1:0})}},{id:"lukis",nm:"Lukisan mahakarya",foto:1,dur:7,n:1,th:5.4,a(l,{A:L,place:F,hold:$,cam:k}){let M=L.p,A=t(l,3.6,4.1);if(F("kanvas",[e(.72,.62,A),0,e(.2,.35,A)],[0,e(-2.35,-.12,A),0],e(1,1.12,A)),M.x=e(-.62,-.72,A),M.ry=e(.75,.1,A),l<3.6){let D=a(l*11);M.aR=[1.55+.22*D,.35+.2*o(l*7)],$(L,"kuas",[.55+.1*o(l*7),1.12+.16*D,.62],[-1.1,0,-.5],1),M.lx=.6,M.brow=.5,M.mouth="gembung",M.hz=.07*a(l*2.5),M.aL=[.6,.6]}else $(L,"kuas",[-.5,.62,.4],[-.6,0,.4],1),M.aL=[.7,.4],M.aR=[.25,1.5],M.mouth="lebar",M.eye=l>4.8?"senang":"buka",M.y=h(a(l*7))*.07*(l>4.6);k({d:6.3,ty:1.12,yaw:0,x:0})}},{id:"buronan",nm:"Dicari! Pencuri hati",foto:1,dur:6.5,n:1,th:4.8,a(l,{A:L,place:F,hold:$,cam:k}){let M=L.p,A=t(l,3.6,4.3),D=r(l,.6,3)?u(0,a(l*9.4)):0;F("poster",[.6,1.42,-.35],[0,0,-.03+.02*D],1.32),M.x=-.62,M.z=.2,l<3.2?(M.ry=.9,M.aR=[1.5+.9*D,.35],$(L,"palu",[.5,.98+.42*D,.62-.1*D],[-.3-1.1*(1-D)+.4,0,-.3],1),M.lx=.4,M.brow=.8,M.mouth="gigi"):(M.ry=e(.9,0,t(l,3.2,3.5)),M.aR=[1.15,-.45],M.aL=[1.15,-.45],M.mouth="datar",M.lid=.6,M.brow=.8,M.lx=.5*a(l*1.5)),k({d:e(6.5,5.2,A),x:e(0,.12,A),ty:1.25,yaw:0,shake:D>.95?.04:0})}},{id:"tv",nm:"Nonton kamu doang",foto:1,dur:6.5,n:1,th:4.6,a(l,{A:L,place:F,cam:$,fx:k}){let M=L.p,A=l>1.4,D=F("tv",[.48,0,-.1],[0,-.22,0],1.22);D.semut.visible=!A||r(l,1.75,1.85),D.semut.material.map.offset.set(s(g(l*20)),s(g(l*20)+7)),M.x=-.82,M.z=.35,M.ry=e(1.05,.5,t(l,2.6,3)),M.lL=1.35,M.lR=1.35,M.y=-.22,M.lx=.8,A?l<2.6?(M.eye="kaget",M.mouth="o"):(M.eye="cinta",M.mouth="lebar",M.aL=[1.3,-.2],M.aR=[1.3,-.1],M.hz=.1*a(l*5)):(M.lid=.6,M.mouth="datar",M.aR=[.9+.5*u(0,a(l*18)),.5]),$({d:e(6.4,5.8,t(l,2,4)),ty:1,yaw:0,x:-.02}),l>2.8&&k.hati(l,2.8,8,-.7,1.6,.3,{w:.8,gap:.4})}},{id:"guling",nm:"Bobo sama guling",foto:1,dur:6,n:1,th:3,a(l,{A:L,place:F,cam:$,fx:k}){let M=L.p,A=a(l*3);M.rz=1.5,M.x=.55,M.y=.46,M.z=0,M.ry=0,M.aL=[1.25,-.3],M.aR=[1.35,-.2],M.lL=.7,M.lR=.5,M.eye=l<1?"buka":"merem",M.lid=l<1?.8:0,M.mouth=A>.3&&l>1?"o2":"senyum",M.sq=1+.025*A,M.hx=.12,F("guling",[.72,.42,.6],[0,0,1.52+.03*A],.86),F("bantal",[-1.05,.16,-.1],[0,0,0],[1.35,1.2,1.1]),k.z(l,-.9,1.25,.2),$({d:6,ty:.85,yaw:0,y:.5})}},{id:"jalan",nm:"Foto jalan kaki",foto:1,dur:5.5,n:0,th:3,a(l,{place:L,cam:F,fx:$}){let k=t(l,0,2.2),M=l*13,A=l<2.2,D=r(l,2.3,3.1)?h(a((l-2.3)*c/.4))*.35:0,ee=e(-3,0,k),j=L("fotokaki",[ee,(A?h(a(M))*.06:0)+D,0],[0,A?.35:l>3.2?.1*a(l*4):0,(A?.07*a(M):0)+(l>3.2?.09*a(l*8):0)],1.12);j.kk.forEach((ne,le)=>ne.rotation.x=A?(le?1:-1)*a(M)*.8:0),j.tt.forEach((ne,le)=>{let _e=le?1:-1;ne.rotation.z=_e*(l>3.2?2.2+.35*a(l*16):.35),ne.rotation.x=A?-_e*a(M)*.7:0}),F({d:6.2,ty:1.05,yaw:0}),l>3.2&&$.hati(l,3.2,8,0,1.5,.3,{w:2.2,gap:.22})}},{id:"balonfoto",nm:"Jangan pergi",foto:1,dur:6.5,n:1,th:2.6,a(l,{A:L,place:F,cam:$}){let k=L.p,M=t(l,1.6,6.4);if(F("balonfoto",[e(.45,.75,M)+.06*a(l*2),e(1.05,3.6,M),.25],[0,.12*a(l*1.7),.06*a(l*1.9)],1.1),k.x=-.5,k.ly=e(.2,1,t(l,1.6,2.4)),k.lx=.7,k.hx=-.22*t(l,1.6,2.4),k.hz=-.12,l<1.5)k.aR=[.6,1.5],k.mouth="senyum";else if(l<4.4){let A=h(a((l-1.5)*5.4));k.y=A*.42,k.aL=[.3,2.5],k.aR=[.3,2.4],k.mouth="mewek",k.brow=-1}else{let A=t(l,4.4,4.8);k.lL=1.35*A,k.lR=1.35*A,k.y=-.22*A,k.hx=.3*A,k.hz=0,k.ly=-1,k.mouth="sedih",k.brow=-1,k.sq=.95}$({d:7,ty:1.45,yaw:0})}},{id:"figura",nm:"Mandangin foto kamu",foto:1,dur:6.5,n:1,th:3.4,a(l,{A:L,place:F,cam:$}){let k=L.p,M=t(l,1,4);F("bingkai",[.55,1.62,-.6],[0,0,.025*a(l*1.4)],1.45),k.x=-.62,k.z=.35,k.ry=e(.55,.75,M),k.hx=-.12,k.hz=.13*a(l*1.1),k.lx=.6,k.ly=.5,k.aL=[1.4,-.35],k.aR=[1.5,-.3],k.mouth=l>2.4?"sedih":"datar",k.brow=-.9,k.lid=.4,k.sq=1-.05*t(l,3,3.5),$({d:e(6.6,5.8,M),ty:1.25,yaw:0})}},{id:"dansa",nm:"Dansa berdua",muka:2,dur:7,n:2,th:2.1,a(l,{A:L,B:F,cam:$,fx:k}){let M=l*1.35,A=a(l*5.6);[[L,0],[F,c]].forEach(([D,ee])=>{let j=D.p,ne=M+ee;j.x=o(ne)*.6,j.z=a(ne)*.6,j.ry=-ne-c/2+0,j.ry=Math.atan2(-o(ne),-a(ne)),j.aL=[1.45,.1],j.aR=[1.45,.45],j.y=h(A)*.06,j.rz=.05*A,j.hz=.08*A,j.mouth="senyum",j.eye=l>3.5?"merem":"buka"}),$({d:e(6.6,5.6,t(l,2,5)),ty:1.15,yaw:0}),k.hati(l,2,12,0,1.8,0,{w:2.6,gap:.4})}},{id:"nikah",nm:"Saaah!",muka:2,dur:7,n:2,th:4.6,a(l,{A:L,B:F,place:$,cam:k,fx:M}){let A=t(l,0,2.2),D=l>3.4;$("gerbang",[0,0,-.8],[0,0,0],1.15),[[L,-1],[F,1]].forEach(([ee,j])=>{let ne=ee.p;ne.x=j*e(1.9,.56,A),l<2.2?(ne.walk=l*9,ne.ry=-j*.9):ne.ry=-j*e(.9,D?.12:.75,t(l,2.2,D?3.5:2.5)),ne.mouth=D?"lebar":"datar",ne.eye=D&&l>4.4?"senang":"buka",ne.lx=D?0:-j*.8,ne.aL=j<0?[.2,D?2.3+.2*a(l*14):.2]:[.9,.1],ne.aR=j>0?[.2,D?2.3+.2*a(l*14):.2]:[.9,.1],D&&(ne.y=h(a(l*7+j))*.08)}),k({d:e(7,6.2,t(l,2.4,3.6)),ty:1.3,yaw:0}),D&&M.kertas(l,3.4,90,{y:1.2})}},{id:"muter",nm:"Muter terus",muka:1,dur:5,n:1,th:.6,a(l,{A:L,cam:F}){let $=L.p,k=l<1?l*l*4:4+(l-1)*(l<3.2,9);$.ry=l<4.2?k*c*.5:Math.round((4+3.2*9)*.5/2)*2*c,$.aL=[0,1.65],$.aR=[0,1.65],$.mouth=l>4.2?"ombak":"datar",$.eye=l>4.2?"silang":"buka",$.rz=l>4.2?.2*a(l*7):0,$.blink=0,F({d:e(6.4,4.3,t(l,1,3.6)),ty:e(1.1,1.25,t(l,1,3.6)),yaw:0,shake:.05*t(l,2,3.5)})}},{id:"zoommuka",nm:"Zoom muka pelan",muka:1,dur:5,n:1,th:3.6,a(l,{A:L,cam:F}){let $=L.p,k=t(l,.4,4.4);$.blink=0,$.mouth="datar",$.eye=l>4.5?"kaget":"buka",$.hz=.02*a(l*20)*k,F({d:e(6.6,1.95,k*k),ty:e(1.1,1.3,k),y:0,yaw:0,tz:.2})}},{id:"media",nm:"Foto/video sendiri",k:"Punyaku",media:1,dur:5,bg:"putih",chars:[y("kucing","#17161a")],mus:"usil",musV:.5,th:0,sfx:[["ting",.3]],caps:[T("tulis di sini",.3,4.9,.5,.88,14)],a(){}}],R=y("polos","","polos"),G=(l,L="tabby",F="polos",$)=>y(l,$||vt.SPEC[l].cols[0]||"",F,L),I=(l,L="polos",F={})=>({...G("polos",l,L),...F}),z=(l,L)=>({...l,e:L}),V=(l,L,F,$,k,M=9)=>T(l,L,F,$,k,M,{f:"polos",c:"#111111",s:"",an:"diam"}),J=(l,L,F,$=.9,k=13,M="diam")=>T(l,L,F,.5,$,k,{f:"meme",c:"#ffffff",s:"#000000",an:M}),U={goyang:[[I("babi")],"tuba",1,"babi.3 babilucu3.3 babi24.9",[]],mental:[[I("babi","polos",{g:1.3})],"gemoy",1,"kuika0 kuika.8 kuika1.6 kuika2.4 kuika3.2 kuika4 babilucu2",[]],cubit:[[I("babi","polos",{e:"melas"})],"gemoy",.85,"babilucu.9 babi31.9 tonjok3.8 babi4.2",[]],gelinding:[[I("babi","polos",{g:1.4})],"tuba",.9,"babilucu.6 babi22 babilucu3.6",[]],lari:[[I("anjing")],"cancan",.9,"langkah.2 langkah.6 langkah1 langkah1.4 langkah1.8 langkah2.2 langkah2.6 boom2.85 kecup3.1 guk3.6",[]],ngemil:[[I("hamster")],"tuba",.85,"seruput2.4 seruput21.65 seruput22.9 seruput24.15",[]],jepret:[[I("hitam")],"sax",.85,"jeng1.05 pop?meong4@2.6 klik4.4 jepret5 motor5.45 wus6.6 meong7.7",[]],bunga:[[I("babi","pita")],"drakor",.85,"wus1.4 cling1.8",[V(`buat kamu
yg paling
cantik`,2,5,.81,.17,6.4)]],cium:[[I("babi")],"baper",.8,"wus1 kecup1.72 kecup1.95 babilucu2.5",[]],peluk:[[G("beruang","f1"),G("kelinci","f2")],"canon",.85,"wus.8 tonjok1.4 kecup2",[V(`kangen
bgt woi`,1.7,5,.5,.09,8)]],kangen:[[z(I("hamster"),"melas")],"gymno",.9,"napas1.8 kecup3.5",[]],ciluk:[[I("pocong")],"entertainer",.7,"ketok.4 derit1 boom2.35 jeng2.4",[]],ngakak:[[I("monyet")],"",.6,"tawa3.1 tawa4.9 gubrak.95 tawatupai3",[]],kaget:[[I("ayam")],"",.6,"tiktok0 boom1.05 ayam1.3",[]],zonk:[[I("bebek","pesta")],"entertainer",.6,"drumroll.7 tonjok2.35 gubrak2.6 trombon2.75",[J("ZONK",2.6,5,.14,18)]],nangis:[[z(I("babi"),"melas")],"biola",0,"nangis.2 babi42.6 nangis22.9 biolasedih1.4",[]],ngambek:[[z(I("abu"),"julid")],"",.5,"napas.4 ketok.8 jangkrik2.2 meong43.7",[V("dah lah",2.3,3.6,.5,.12,9),V("bujuk kek",4,6,.5,.12,9)]],maaf:[[z(I("anjing"),"melas")],"swanlake",.85,"guk22.6 napas3.6",[]],php:[[I("emot","headphone")],"moonlight",.9,"ngetik.2 klik1.4 tiktok2 napas4.4",[V(`2 jam
bls "oh"`,1.7,6,.82,.14,8)]],koplo:[[I("ayam","hitam")],"koplo",1,"",[]],jedag:[[I("katak","hitam")],"dj",1,"wus2.8",[]],nyanyi:[[G("jas","f1","hitam")],"jiwang",1,"penonton5.2",[]],siap:[[I("kapibara","helmproyek")],"",.5,"langkah.2 langkah.5 tok.95",[J("SIAP NDAN",1,3.5)]],ultah:[[G("kaos","f1","pesta","#e43c3c")],"ultah",1,"tepuk4.5 penonton4.8 wus3.8",[]],taunbaru:[[I("hitam","pesta")],"auld",.9,"kembangapi2.4 kembangapi4.6 penonton2.7 meong6.6",[J("3",.1,.8,.2,26),J("2",.8,1.5,.2,26),J("1",1.5,2.3,.2,26)]],tidur:[[I("kapibara")],"gymno",.7,"ngorok.6 ngorok2.7 ngorok4.6",[]],mie:[[I("babi")],"keroncong",.8,"seruput1 seruput23 babilucu4.2",[]],gajian:[[I("sapi","hitam")],"koplo",1,"penonton.3",[J("GAJIAN",.3,5)]],dadah:[[I("alien")],"cancan",.8,"pesawat1.8 siul.3",[V(`dah ya
w cabut`,.3,2.2,.8,.16,8)]],pagi:[[z(I("koala","bulat"),"ngantuk")],"bossa",.9,"tuang1.5 seruput2.5 napas.4",[]],lembur:[[z(I("panda","headphone"),"panik")],"raja",1,"ngetik.1 ngetik1.5 ngetik2.7 alarm3 tonjok4.15",[]],dompet:[[I("hitam")],"sax",.9,"derit1.5 malaikat2.3",[J("INI PACAR GW",2.6,6,.93,11)]],tunjukhp:[[I("monyet")],"drakor",.85,"ngetik.4 wus2 malaikat2.4 tawa3.6",[V(`mah, ini
calonku`,2.5,6,.2,.14,8)]],kaosfoto:[[G("kaos","babi","hitam")],"koplo",1,"",[]],spanduk:[[I("harimau","hitam")],"nikahan",0,"wus.8 boom1.2 klakson2 klakson2.7 penonton2.4",[]],lukis:[[I("kapibara","peci")],"habanera",.9,"jeng4 tepuk4.5",[]],buronan:[[I("rakun")],"raja",.8,"ketok.6 ketok1.8 jengjeng3.7",[]],tv:[[I("hamster")],"drakor",.85,"klik.3 klik.6 klik1.4 boom1.75 detak2.7",[]],guling:[[I("anjing")],"angsa",.85,"guk2.3 ngorok2 ngorok4",[V(`met bobo
sayang`,.6,6,.76,.14,8)]],jalan:[[],"entertainer",.85,"langkah.2 langkah.7 langkah1.2 langkah1.7 meong2.3 cling3.2",[V(`paket
buat kamu`,3,5.5,.5,.09,8)]],balonfoto:[[z(I("babi"),"melas")],"swanlake",.95,"wus1.5 babilucu1.8 babi22.7 babi33.6 nangis24.7",[]],figura:[[z(I("pocong"),"melas")],"moonlight",.95,"jangkrik.5 napas3.4",[V(`lg apa ya
dia skrg`,2.2,6.5,.24,.12,7.5)]],dansa:[[G("jas","f1"),G("gaun","f2")],"danube",1,"",[]],nikah:[[G("jas","f1","peci"),G("gaun","f2")],"nikahan",.95,"lonceng.1 penonton3.4 tepuk4",[J("SAH!",3.4,7,.13,18)]],muter:[[I("kentang")],"dj",1,"gubrak4.2",[]],zoommuka:[[I("hitam")],"moonlight",.8,"boom4.45",[]]},v=Object.keys(Mn.S).sort((l,L)=>L.length-l.length),q={Gemoy:["goyang","mental","cubit","gelinding","lari","ngemil"],"Pakai foto":["jepret","dompet","tunjukhp","tv","spanduk","kaosfoto","jalan","buronan","lukis","guling","balonfoto","figura","kangen","jedag"],"Pakai wajah":["bunga","peluk","nikah","dansa","nyanyi","ultah","zoommuka","muter"],Reaksi:["kaget","ngakak","nangis","ngambek","cium","ciluk","zonk","maaf","siap"],Harian:["koplo","php","tidur","mie","pagi","lembur","gajian","dadah","taunbaru"]},Y=[];for(let l in q)for(let L of q[l]){let F=E.find(k=>k.id==L),$=U[L];F.k=l,F.chars=$[0].length?$[0]:[I("hitam")],F.mus=$[1]=="biola"?"":$[1],F.musV=$[2],F.sfx=$[3].split(" ").filter(Boolean).map(k=>{k=k.split("?").pop();let M=v.find(A=>k.startsWith(A)&&/^@?\d*\.?\d+$/.test(k.slice(A.length)));return[M,+k.slice(M.length).replace("@",""),.85]}),F.caps=$[4],F.bg=["taunbaru"].includes(L)?"malam":["nyanyi"].includes(L)?"panggung":"putih",F.muka==null&&l=="Pakai wajah"&&(F.muka=F.n||1),Y.push(F)}let de=E.find(l=>l.id=="media");return de.mus="",de.sfx=[],de.caps=[J("tulis di sini",0,5)],Y.push(de),Y})();var Zl=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},te=(n,e,t)=>(Zl(n,e,"read from private field"),t?t.call(n):e.get(n)),xt=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},fn=(n,e,t,i)=>(Zl(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),r1=(n,e,t,i)=>({set _(s){fn(n,e,s,t)},get _(){return te(n,e,i)}}),Mt=(n,e,t)=>(Zl(n,e,"access private method"),t),wt=new Uint8Array(8),ui=new DataView(wt.buffer),un=n=>[(n%256+256)%256],kt=n=>(ui.setUint16(0,n,!1),[wt[0],wt[1]]),a1=n=>(ui.setInt16(0,n,!1),[wt[0],wt[1]]),hu=n=>(ui.setUint32(0,n,!1),[wt[1],wt[2],wt[3]]),je=n=>(ui.setUint32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),o1=n=>(ui.setInt32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),fs=n=>(ui.setUint32(0,Math.floor(n/2**32),!1),ui.setUint32(4,n,!1),[wt[0],wt[1],wt[2],wt[3],wt[4],wt[5],wt[6],wt[7]]),Jl=n=>(ui.setInt16(0,2**8*n,!1),[wt[0],wt[1]]),ci=n=>(ui.setInt32(0,2**16*n,!1),[wt[0],wt[1],wt[2],wt[3]]),zl=n=>(ui.setInt32(0,2**30*n,!1),[wt[0],wt[1],wt[2],wt[3]]),ei=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},Qa=n=>n&&n[n.length-1],Kl=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},hi=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},uu=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},fu=uu(0),du=n=>[ci(n[0]),ci(n[1]),zl(n[2]),ci(n[3]),ci(n[4]),zl(n[5]),ci(n[6]),ci(n[7]),zl(n[8])],Rr=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Rr):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Rr(t)])),Js=n=>n>=0&&n<2**32,rn=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Ft=(n,e,t,i,s)=>rn(n,[un(e),hu(t),i??[]],s),l1=n=>{let e=512;return n.fragmented?rn("ftyp",[ei("iso5"),je(e),ei("iso5"),ei("iso6"),ei("mp41")]):rn("ftyp",[ei("isom"),je(e),ei("isom"),n.holdsAvc?ei("avc1"):[],ei("mp41")])},Vl=n=>({type:"mdat",largeSize:n}),c1=n=>({type:"free",size:n}),$a=(n,e,t=!1)=>rn("moov",null,[h1(e,n),...n.map(i=>u1(i,e)),t?F1(n):null]),h1=(n,e)=>{let t=hi(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=Kl(a.samples);return o.presentationTimestamp+o.duration})),Wl),i=Math.max(...e.map(a=>a.id))+1,s=!Js(n)||!Js(t),r=s?fs:je;return Ft("mvhd",+s,0,[r(n),r(n),je(Wl),r(t),ci(1),Jl(1),Array(10).fill(0),du(fu),Array(24).fill(0),je(i)])},u1=(n,e)=>rn("trak",null,[f1(n,e),d1(n,e)]),f1=(n,e)=>{let t=Kl(n.samples),i=hi(t?t.presentationTimestamp+t.duration:0,Wl),s=!Js(e)||!Js(i),r=s?fs:je,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?uu(n.info.rotation):n.info.rotation:a=fu,Ft("tkhd",+s,3,[r(e),r(e),je(n.id),je(0),r(i),Array(8).fill(0),kt(0),kt(0),Jl(n.info.type==="audio"?1:0),kt(0),du(a),ci(n.info.type==="video"?n.info.width:0),ci(n.info.type==="video"?n.info.height:0)])},d1=(n,e)=>rn("mdia",null,[p1(n,e),m1(n.info.type==="video"?"vide":"soun"),g1(n)]),p1=(n,e)=>{let t=Kl(n.samples),i=hi(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!Js(e)||!Js(i),r=s?fs:je;return Ft("mdhd",+s,0,[r(e),r(e),je(n.timescale),r(i),kt(21956),kt(0)])},m1=n=>Ft("hdlr",0,0,[ei("mhlr"),ei(n),je(0),je(0),je(0),ei("mp4-muxer-hdlr",!0)]),g1=n=>rn("minf",null,[n.info.type==="video"?y1():_1(),x1(),M1(n)]),y1=()=>Ft("vmhd",0,1,[kt(0),kt(0),kt(0),kt(0)]),_1=()=>Ft("smhd",0,0,[kt(0),kt(0)]),x1=()=>rn("dinf",null,[v1()]),v1=()=>Ft("dref",0,0,[je(1)],[b1()]),b1=()=>Ft("url ",0,1),M1=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return rn("stbl",null,[S1(n),L1(n),I1(n),U1(n),D1(n),N1(n),e?O1(n):null])},S1=n=>Ft("stsd",0,0,[je(1)],[n.info.type==="video"?w1(Y1[n.info.codec],n):R1(Z1[n.info.codec],n)]),w1=(n,e)=>rn(n,[Array(6).fill(0),kt(1),kt(0),kt(0),Array(12).fill(0),kt(e.info.width),kt(e.info.height),je(4718592),je(4718592),je(0),kt(1),Array(32).fill(0),kt(24),a1(65535)],[j1[e.info.codec](e)]),T1=n=>n.info.decoderConfig&&rn("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),E1=n=>n.info.decoderConfig&&rn("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),A1=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Ft("vpcC",1,0,[un(i),un(s),un(o),un(2),un(2),un(2),kt(0)])},C1=()=>{let t=(1<<7)+1;return rn("av1C",[t,0,0,0])},R1=(n,e)=>rn(n,[Array(6).fill(0),kt(1),kt(0),kt(0),je(0),kt(e.info.numberOfChannels),kt(16),kt(0),kt(0),ci(e.info.sampleRate)],[J1[e.info.codec](e)]),P1=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return Ft("esds",0,0,[je(58753152),un(32+e.byteLength),kt(1),un(0),je(75530368),un(18+e.byteLength),un(64),un(21),hu(0),je(130071),je(130071),je(92307584),un(e.byteLength),...e,je(109084800),un(1),un(2)])},k1=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),t=s.getInt16(14,!0)}return rn("dOps",[un(0),un(n.info.numberOfChannels),kt(e),je(n.info.sampleRate),Jl(t),un(0)])},L1=n=>Ft("stts",0,0,[je(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[je(e.sampleCount),je(e.sampleDelta)])]),I1=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Ft("stss",0,0,[je(e.length),e.map(([t])=>je(t+1))])},U1=n=>Ft("stsc",0,0,[je(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[je(e.firstChunk),je(e.samplesPerChunk),je(1)])]),D1=n=>Ft("stsz",0,0,[je(0),je(n.samples.length),n.samples.map(e=>je(e.size))]),N1=n=>n.finalizedChunks.length>0&&Qa(n.finalizedChunks).offset>=2**32?Ft("co64",0,0,[je(n.finalizedChunks.length),n.finalizedChunks.map(e=>fs(e.offset))]):Ft("stco",0,0,[je(n.finalizedChunks.length),n.finalizedChunks.map(e=>je(e.offset))]),O1=n=>Ft("ctts",0,0,[je(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[je(e.sampleCount),je(e.sampleCompositionTimeOffset)])]),F1=n=>rn("mvex",null,n.map(B1)),B1=n=>Ft("trex",0,0,[je(n.id),je(1),je(0),je(0),je(0)]),cu=(n,e)=>rn("moof",null,[z1(n),...e.map(V1)]),z1=n=>Ft("mfhd",0,0,[je(n)]),pu=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},V1=n=>rn("traf",null,[G1(n),H1(n),W1(n)]),G1=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:pu(t)};return Ft("tfhd",0,e,[je(n.id),je(i.duration),je(i.size),je(i.flags)])},H1=n=>Ft("tfdt",1,0,[fs(hi(n.currentChunk.startTimestamp,n.timescale))]),W1=n=>{let e=n.currentChunk.samples.map(P=>P.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(P=>P.size),i=n.currentChunk.samples.map(pu),s=n.currentChunk.samples.map(P=>hi(P.presentationTimestamp-P.decodeTimestamp,n.timescale)),r=new Set(e),a=new Set(t),o=new Set(i),c=new Set(s),h=o.size===2&&i[0]!==i[1],u=r.size>1,m=a.size>1,g=!h&&o.size>1,y=c.size>1||[...c].some(P=>P!==0),T=0;return T|=1,T|=4*+h,T|=256*+u,T|=512*+m,T|=1024*+g,T|=2048*+y,Ft("trun",1,T,[je(n.currentChunk.samples.length),je(n.currentChunk.offset-n.currentChunk.moofOffset||0),h?je(i[0]):[],n.currentChunk.samples.map((P,b)=>[u?je(e[b]):[],m?je(t[b]):[],g?je(i[b]):[],y?o1(s[b]):[]])])},X1=n=>rn("mfra",null,[...n.map(q1),$1()]),q1=(n,e)=>Ft("tfra",1,0,[je(n.id),je(63),je(n.finalizedChunks.length),n.finalizedChunks.map(i=>[fs(hi(i.startTimestamp,n.timescale)),fs(i.moofOffset),je(e+1),je(1),je(1)])]),$1=()=>Ft("mfro",0,0,[je(0)]),Y1={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},j1={avc:T1,hevc:E1,vp9:A1,av1:C1},Z1={aac:"mp4a",opus:"Opus"},J1={aac:P1,opus:k1};var ao=class{},Ql=class extends ao{constructor(){super(...arguments),this.buffer=null}},mu=class extends ao{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer.")}},K1=class extends ao{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},os,Ys,ec=class{constructor(){this.pos=0,xt(this,os,new Uint8Array(8)),xt(this,Ys,new DataView(te(this,os).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){te(this,Ys).setUint32(0,n,!1),this.write(te(this,os).subarray(0,4))}writeU64(n){te(this,Ys).setUint32(0,Math.floor(n/2**32),!1),te(this,Ys).setUint32(4,n,!1),this.write(te(this,os).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)te(this,Ys).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(te(this,os));n.length%8!==0&&this.write(te(this,os).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};os=new WeakMap;Ys=new WeakMap;var Ya,us,Ir,Cr,ja,Gl,Q1=class extends ec{constructor(n){super(),xt(this,ja),xt(this,Ya,void 0),xt(this,us,new ArrayBuffer(2**16)),xt(this,Ir,new Uint8Array(te(this,us))),xt(this,Cr,0),fn(this,Ya,n)}write(n){Mt(this,ja,Gl).call(this,this.pos+n.byteLength),te(this,Ir).set(n,this.pos),this.pos+=n.byteLength,fn(this,Cr,Math.max(te(this,Cr),this.pos))}finalize(){Mt(this,ja,Gl).call(this,this.pos),te(this,Ya).buffer=te(this,us).slice(0,Math.max(te(this,Cr),this.pos))}};Ya=new WeakMap;us=new WeakMap;Ir=new WeakMap;Cr=new WeakMap;ja=new WeakSet;Gl=function(n){let e=te(this,us).byteLength;for(;e<n;)e*=2;if(e===te(this,us).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(te(this,Ir),0),fn(this,us,t),fn(this,Ir,i)};var Za,ls,gu=class extends ec{constructor(n){super(),xt(this,Za,void 0),xt(this,ls,[]),fn(this,Za,n)}write(n){te(this,ls).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(te(this,ls).length===0)return;let n=[],e=[...te(this,ls)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],s=e[t];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of te(this,ls))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);te(this,Za).options.onData?.(t.data,t.start)}te(this,ls).length=0}finalize(){}};Za=new WeakMap;ls=new WeakMap;var ey=2**24,ty=2,eo,ti,Un,to,Hl,tc,yu,nc,_u,Pr,no,xu=class extends ec{constructor(n){if(super(),xt(this,to),xt(this,tc),xt(this,nc),xt(this,Pr),xt(this,eo,void 0),xt(this,ti,void 0),xt(this,Un,[]),fn(this,eo,n),fn(this,ti,n.options?.chunkSize??ey),!Number.isInteger(te(this,ti))||te(this,ti)<2**10)throw new Error("Invalid StreamTarget options: chunkSize must be an integer not smaller than 1024.")}write(n){Mt(this,to,Hl).call(this,n,this.pos),Mt(this,Pr,no).call(this),this.pos+=n.byteLength}finalize(){Mt(this,Pr,no).call(this,!0)}};eo=new WeakMap;ti=new WeakMap;Un=new WeakMap;to=new WeakSet;Hl=function(n,e){let t=te(this,Un).findIndex(o=>o.start<=e&&e<o.start+te(this,ti));t===-1&&(t=Mt(this,nc,_u).call(this,e));let i=te(this,Un)[t],s=e-i.start,r=n.subarray(0,Math.min(te(this,ti)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(Mt(this,tc,yu).call(this,i,a),i.written[0].start===0&&i.written[0].end===te(this,ti)&&(i.shouldFlush=!0),te(this,Un).length>ty){for(let o=0;o<te(this,Un).length-1;o++)te(this,Un)[o].shouldFlush=!0;Mt(this,Pr,no).call(this)}r.byteLength<n.byteLength&&Mt(this,to,Hl).call(this,n.subarray(r.byteLength),e+r.byteLength)};tc=new WeakSet;yu=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};nc=new WeakSet;_u=function(n){let t={start:Math.floor(n/te(this,ti))*te(this,ti),data:new Uint8Array(te(this,ti)),written:[],shouldFlush:!1};return te(this,Un).push(t),te(this,Un).sort((i,s)=>i.start-s.start),te(this,Un).indexOf(t)};Pr=new WeakSet;no=function(n=!1){for(let e=0;e<te(this,Un).length;e++){let t=te(this,Un)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)te(this,eo).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);te(this,Un).splice(e--,1)}}};var ny=class extends xu{constructor(n){super(new mu({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunkSize:n.options?.chunkSize}))}},Wl=1e3,iy=["avc","hevc","vp9","av1"],sy=["aac","opus"],ry=2082844800,ay=["strict","offset","cross-track-offset"],rt,ht,io,In,gn,hn,js,Zs,ic,cs,hs,kr,Xl,vu,ql,bu,sc,Mu,$l,Su,rc,wu,Ja,Yl,li,Ci,ac,Tu,Lr,so,ro,oc,Ks,Ur,Ka,jl,Eu=class{constructor(n){if(xt(this,Xl),xt(this,ql),xt(this,sc),xt(this,$l),xt(this,rc),xt(this,Ja),xt(this,li),xt(this,ac),xt(this,Lr),xt(this,ro),xt(this,Ks),xt(this,Ka),xt(this,rt,void 0),xt(this,ht,void 0),xt(this,io,void 0),xt(this,In,void 0),xt(this,gn,null),xt(this,hn,null),xt(this,js,Math.floor(Date.now()/1e3)+ry),xt(this,Zs,[]),xt(this,ic,1),xt(this,cs,[]),xt(this,hs,[]),xt(this,kr,!1),Mt(this,Xl,vu).call(this,n),n.video=Rr(n.video),n.audio=Rr(n.audio),n.fastStart=Rr(n.fastStart),this.target=n.target,fn(this,rt,{firstTimestampBehavior:"strict",...n}),n.target instanceof Ql)fn(this,ht,new Q1(n.target));else if(n.target instanceof mu)fn(this,ht,n.target.options?.chunked?new xu(n.target):new gu(n.target));else if(n.target instanceof K1)fn(this,ht,new ny(n.target));else throw new Error(`Invalid target: ${n.target}`);Mt(this,$l,Su).call(this),Mt(this,ql,bu).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(Mt(this,Ka,jl).call(this),!te(this,rt).video)throw new Error("No video track declared.");if(typeof te(this,rt).fastStart=="object"&&te(this,gn).samples.length===te(this,rt).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${te(this,rt).fastStart.expectedVideoChunks}).`);let a=Mt(this,Ja,Yl).call(this,te(this,gn),n,e,t,i,s,r);if(te(this,rt).fastStart==="fragmented"&&te(this,hn)){for(;te(this,hs).length>0&&te(this,hs)[0].decodeTimestamp<=a.decodeTimestamp;){let o=te(this,hs).shift();Mt(this,li,Ci).call(this,te(this,hn),o)}a.decodeTimestamp<=te(this,hn).lastDecodeTimestamp?Mt(this,li,Ci).call(this,te(this,gn),a):te(this,cs).push(a)}else Mt(this,li,Ci).call(this,te(this,gn),a)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(Mt(this,Ka,jl).call(this),!te(this,rt).audio)throw new Error("No audio track declared.");if(typeof te(this,rt).fastStart=="object"&&te(this,hn).samples.length===te(this,rt).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${te(this,rt).fastStart.expectedAudioChunks}).`);let r=Mt(this,Ja,Yl).call(this,te(this,hn),n,e,t,i,s);if(te(this,rt).fastStart==="fragmented"&&te(this,gn)){for(;te(this,cs).length>0&&te(this,cs)[0].decodeTimestamp<=r.decodeTimestamp;){let a=te(this,cs).shift();Mt(this,li,Ci).call(this,te(this,gn),a)}r.decodeTimestamp<=te(this,gn).lastDecodeTimestamp?Mt(this,li,Ci).call(this,te(this,hn),r):te(this,hs).push(r)}else Mt(this,li,Ci).call(this,te(this,hn),r)}finalize(){if(te(this,kr))throw new Error("Cannot finalize a muxer more than once.");if(te(this,rt).fastStart==="fragmented"){for(let e of te(this,cs))Mt(this,li,Ci).call(this,te(this,gn),e);for(let e of te(this,hs))Mt(this,li,Ci).call(this,te(this,hn),e);Mt(this,ro,oc).call(this,!1)}else te(this,gn)&&Mt(this,Lr,so).call(this,te(this,gn)),te(this,hn)&&Mt(this,Lr,so).call(this,te(this,hn));let n=[te(this,gn),te(this,hn)].filter(Boolean);if(te(this,rt).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=$a(n,te(this,js)),r=te(this,ht).measureBox(s);e=te(this,ht).measureBox(te(this,In));let a=te(this,ht).pos+r+e;for(let o of te(this,Zs)){o.offset=a;for(let{data:c}of o.samples)a+=c.byteLength,e+=c.byteLength}if(a<2**32)break;e>=2**32&&(te(this,In).largeSize=!0)}let t=$a(n,te(this,js));te(this,ht).writeBox(t),te(this,In).size=e,te(this,ht).writeBox(te(this,In));for(let i of te(this,Zs))for(let s of i.samples)te(this,ht).write(s.data),s.data=null}else if(te(this,rt).fastStart==="fragmented"){let e=te(this,ht).pos,t=X1(n);te(this,ht).writeBox(t);let i=te(this,ht).pos-e;te(this,ht).seek(te(this,ht).pos-4),te(this,ht).writeU32(i)}else{let e=te(this,ht).offsets.get(te(this,In)),t=te(this,ht).pos-e;te(this,In).size=t,te(this,In).largeSize=t>=2**32,te(this,ht).patchBox(te(this,In));let i=$a(n,te(this,js));if(typeof te(this,rt).fastStart=="object"){te(this,ht).seek(te(this,io)),te(this,ht).writeBox(i);let s=e-te(this,ht).pos;te(this,ht).writeBox(c1(s))}else te(this,ht).writeBox(i)}Mt(this,Ks,Ur).call(this),te(this,ht).finalize(),fn(this,kr,!0)}};rt=new WeakMap;ht=new WeakMap;io=new WeakMap;In=new WeakMap;gn=new WeakMap;hn=new WeakMap;js=new WeakMap;Zs=new WeakMap;ic=new WeakMap;cs=new WeakMap;hs=new WeakMap;kr=new WeakMap;Xl=new WeakSet;vu=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof ao))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!iy.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!sy.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!ay.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.")};ql=new WeakSet;bu=function(){if(te(this,ht).writeBox(l1({holdsAvc:te(this,rt).video?.codec==="avc",fragmented:te(this,rt).fastStart==="fragmented"})),fn(this,io,te(this,ht).pos),te(this,rt).fastStart==="in-memory")fn(this,In,Vl(!1));else if(te(this,rt).fastStart!=="fragmented"){if(typeof te(this,rt).fastStart=="object"){let n=Mt(this,sc,Mu).call(this);te(this,ht).seek(te(this,ht).pos+n)}fn(this,In,Vl(!0)),te(this,ht).writeBox(te(this,In))}Mt(this,Ks,Ur).call(this)};sc=new WeakSet;Mu=function(){if(typeof te(this,rt).fastStart!="object")return;let n=0,e=[te(this,rt).fastStart.expectedVideoChunks,te(this,rt).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};$l=new WeakSet;Su=function(){if(te(this,rt).video&&fn(this,gn,{id:1,info:{type:"video",codec:te(this,rt).video.codec,width:te(this,rt).video.width,height:te(this,rt).video.height,rotation:te(this,rt).video.rotation??0,decoderConfig:null},timescale:te(this,rt).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),te(this,rt).audio&&(fn(this,hn,{id:te(this,rt).video?2:1,info:{type:"audio",codec:te(this,rt).audio.codec,numberOfChannels:te(this,rt).audio.numberOfChannels,sampleRate:te(this,rt).audio.sampleRate,decoderConfig:null},timescale:te(this,rt).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),te(this,rt).audio.codec==="aac")){let n=Mt(this,rc,wu).call(this,2,te(this,rt).audio.sampleRate,te(this,rt).audio.numberOfChannels);te(this,hn).info.decoderConfig={codec:te(this,rt).audio.codec,description:n,numberOfChannels:te(this,rt).audio.numberOfChannels,sampleRate:te(this,rt).audio.sampleRate}}};rc=new WeakSet;wu=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=e.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let c=new Uint8Array(a.length/8);for(let h=0;h<a.length;h+=8)c[h/8]=parseInt(a.slice(h,h+8),2);return c};Ja=new WeakSet;Yl=function(n,e,t,i,s,r,a){let o=i/1e6,c=(i-(a??0))/1e6,h=s/1e6,u=Mt(this,ac,Tu).call(this,o,c,n);return o=u.presentationTimestamp,c=u.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:c,duration:h,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:hi(h,n.timescale)}};li=new WeakSet;Ci=function(n,e){te(this,rt).fastStart!=="fragmented"&&n.samples.push(e);let t=hi(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=hi(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,te(this,rt).fastStart!=="fragmented"){let a=Qa(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=Qa(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,te(this,rt).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:hi(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(te(this,rt).fastStart==="fragmented"){let r=te(this,gn)??te(this,hn);n===r&&e.type==="key"&&s>=1&&(i=!0,Mt(this,ro,oc).call(this))}else i=s>=.5}i&&(n.currentChunk&&Mt(this,Lr,so).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};ac=new WeakSet;Tu=function(n,e,t){let i=te(this,rt).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(te(this,rt).firstTimestampBehavior==="offset"||te(this,rt).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let a;te(this,rt).firstTimestampBehavior==="offset"?a=t.firstDecodeTimestamp:a=Math.min(te(this,gn)?.firstDecodeTimestamp??1/0,te(this,hn)?.firstDecodeTimestamp??1/0),e-=a,n-=a}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Lr=new WeakSet;so=function(n){if(te(this,rt).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),te(this,Zs).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Qa(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),te(this,rt).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=te(this,ht).pos;for(let e of n.currentChunk.samples)te(this,ht).write(e.data),e.data=null;Mt(this,Ks,Ur).call(this)}};ro=new WeakSet;oc=function(n=!0){if(te(this,rt).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[te(this,gn),te(this,hn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=r1(this,ic)._++;if(t===1){let o=$a(e,te(this,js),!0);te(this,ht).writeBox(o)}let i=te(this,ht).pos,s=cu(t,e);te(this,ht).writeBox(s);{let o=Vl(!1),c=0;for(let u of e)for(let m of u.currentChunk.samples)c+=m.size;let h=te(this,ht).measureBox(o)+c;h>=2**32&&(o.largeSize=!0,h=te(this,ht).measureBox(o)+c),o.size=h,te(this,ht).writeBox(o)}for(let o of e){o.currentChunk.offset=te(this,ht).pos,o.currentChunk.moofOffset=i;for(let c of o.currentChunk.samples)te(this,ht).write(c.data),c.data=null}let r=te(this,ht).pos;te(this,ht).seek(te(this,ht).offsets.get(s));let a=cu(t,e);te(this,ht).writeBox(a),te(this,ht).seek(r);for(let o of e)o.finalizedChunks.push(o.currentChunk),te(this,Zs).push(o.currentChunk),o.currentChunk=null;n&&Mt(this,Ks,Ur).call(this)};Ks=new WeakSet;Ur=function(){te(this,ht)instanceof gu&&te(this,ht).flush()};Ka=new WeakSet;jl=function(){if(te(this,kr))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Wi=(()=>{let e=vt.S,t=()=>new Promise(I=>setTimeout(I)),i=()=>{let I=document.createElement("canvas");return I.width=I.height=e,I};async function s(I,z){if(!I||I.tagName!="VIDEO")return;I.pause();let V=Math.min(z%(I.duration||1),(I.duration||1)-.03);Math.abs(I.currentTime-V)<.004||await new Promise(J=>{let U=()=>{I.removeEventListener("seeked",U),J()};I.addEventListener("seeked",U),I.currentTime=V,setTimeout(U,1200)})}let r=(I,z)=>{let V=I.getContext("2d");V.fillStyle="#fff",V.fillRect(0,0,I.width,I.height),V.drawImage(z,0,0,I.width,I.height)};async function a(I,z){try{return typeof self[I]<"u"&&(await self[I].isConfigSupported(z)).supported}catch{return!1}}async function o(I,z,V,J,U){let v={codec:"avc1.42e01f",width:e,height:e,bitrate:35e5,framerate:24,avc:{format:"avc"}},q={codec:"mp4a.40.2",sampleRate:48e3,numberOfChannels:2,bitrate:112e3},Y={...q,codec:"opus"},de=await a("VideoEncoder",v),l=await a("AudioEncoder",q),L=typeof MediaRecorder<"u"&&["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4;codecs=avc1.42E01E,mp4a.40.2"].find(k=>MediaRecorder.isTypeSupported(k));if(de&&l)return h(I,z,V,J,U,v,q,"aac");if(L)return u(I,z,V,J,U,L,"mp4");if(de&&await a("AudioEncoder",Y))return h(I,z,V,J,U,v,Y,"opus");if(typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported("video/mp4"))return u(I,z,V,J,U,"video/mp4","mp4");let $=typeof MediaRecorder<"u"&&["video/webm;codecs=vp9,opus","video/webm"].find(k=>MediaRecorder.isTypeSupported(k));if($)return u(I,z,V,J,U,$,"webm");throw Error("Browser ini belum bisa membuat video. Coba Chrome atau Safari versi terbaru.")}async function c(I,z,V){let J=document.createElement("canvas");J.width=J.height=180;let U=i(),v=J.getContext("2d",{willReadFrequently:!0}),q=async de=>(await s(vt.media,de),await vt.shot(I,z,de,U),v.fillStyle="#fff",v.fillRect(0,0,180,180),v.drawImage(U,0,0,180,180),v.getImageData(0,0,180,180).data),Y=0;for(let de=0;de<8;de++){let l=(de+.5)/8*I.dur,L=await q(l),F=await q(Math.min(I.dur-.001,l+1/V)),$=0;for(let k=0;k<L.length;k+=4)$+=Math.abs(L[k]-F[k])+Math.abs(L[k+1]-F[k+1])+Math.abs(L[k+2]-F[k+2]);Y+=$/(L.length/4*3)}return Y/8}async function h(I,z,V,J,U,v,q,Y){let de=vt.QS[I.mutu],l=z.media&&vt.media?.tagName=="VIDEO"?Math.max(de.fps,14):de.fps,L=await c(I,z,l),F=L*l,$=Math.round(Math.min(35e5,Math.max(45e4,3e5+6500*F+Math.max(0,F-150)*6e3))),k=new Ql,M=new Eu({target:k,fastStart:"in-memory",video:{codec:"avc",width:e,height:e},audio:{codec:Y,numberOfChannels:2,sampleRate:48e3}}),A,D={...v,framerate:l,bitrate:$,bitrateMode:"variable",latencyMode:"quality"};for(let we of["avc1.64001f","avc1.4d001f",v.codec])if(await a("VideoEncoder",{...D,codec:we})){D.codec=we;break}let ee=new VideoEncoder({output:(we,$e)=>M.addVideoChunk(we,$e),error:we=>A=we});ee.configure(D);let j=i(),ne=i(),le=Math.ceil(I.dur*l-.001);for(let we=0;we<le;we++){if(U.stop)throw Error("batal");if(A)throw A;await s(vt.media,we/l),await vt.shot(I,z,we/l,ne),r(j,ne);let $e=Math.round(we*1e6/l),Z=Math.round(Math.min(I.dur,(we+1)/l)*1e6),Te=new VideoFrame(j,{timestamp:$e,duration:Z-$e});for(ee.encode(Te,{keyFrame:we==0}),Te.close(),J((we+1)/le*.92),we%2==0&&await t();ee.encodeQueueSize>6;)await new Promise(ue=>setTimeout(ue,8))}await ee.flush();let _e=new AudioEncoder({output:(we,$e)=>M.addAudioChunk(we,$e),error:we=>A=we});_e.configure(q);let Me=V.getChannelData(0),Ee=V.getChannelData(1),qe=4800;for(let we=0;we<Me.length;we+=qe){let $e=Math.min(qe,Me.length-we),Z=new Float32Array($e*2);Z.set(Me.subarray(we,we+$e),0),Z.set(Ee.subarray(we,we+$e),$e);let Te=new AudioData({format:"f32-planar",sampleRate:48e3,numberOfFrames:$e,numberOfChannels:2,timestamp:Math.round(we/48e3*1e6),data:Z});_e.encode(Te),Te.close()}if(await _e.flush(),A)throw A;return M.finalize(),ee.close(),_e.close(),J(1),{blob:new Blob([k.buffer],{type:"video/mp4"}),ext:"mp4",kind:Y}}async function u(I,z,V,J,U,v,q){let Y=i(),de=i(),l=de.getContext("2d"),L=new(self.AudioContext||webkitAudioContext)({sampleRate:48e3});await L.resume();let F=L.createMediaStreamDestination(),$=L.createBufferSource();$.buffer=V,$.connect(F),await vt.shot(I,z,0,de),r(Y,de);let k=Y.captureStream(24);F.stream.getAudioTracks().forEach(le=>k.addTrack(le));let M=new MediaRecorder(k,{mimeType:v,videoBitsPerSecond:{burik:11e5,sedang:16e5,hd:3e6}[I.mutu]||16e5,audioBitsPerSecond:112e3}),A=[];M.ondataavailable=le=>le.data.size&&A.push(le.data);let D=new Promise(le=>M.onstop=le),ee=vt.media,j=ee&&ee.tagName=="VIDEO";j&&(await s(ee,0),ee.muted=!0,await ee.play().catch(()=>{})),M.start();let ne=L.currentTime+.03;if($.start(ne),await new Promise(le=>{let _e=async()=>{let Me=L.currentTime-ne;if(U.stop||Me>=I.dur)return le();await vt.shot(I,z,Math.max(0,Me),de),r(Y,de),J(Math.max(0,Me/I.dur)),requestAnimationFrame(_e)};_e()}),M.stop(),await D,j&&ee.pause(),L.close(),U.stop)throw Error("batal");return{blob:new Blob(A,{type:v.split(";")[0]}),ext:q,kind:"rekam"}}let m=(I,z,V)=>{I[z]=V&255,I[z+1]=V>>8&255,I[z+2]=V>>16&255},g=(I,z)=>{let V=z.length+(z.length&1),J=new Uint8Array(8+V);for(let U=0;U<4;U++)J[U]=I.charCodeAt(U);return new DataView(J.buffer).setUint32(4,z.length,!0),J.set(z,8),J},y=I=>{let z=I.reduce((U,v)=>U+v.length,0),V=new Uint8Array(z),J=0;for(let U of I)V.set(U,J),J+=U.length;return V};async function T(I,z,V,J,U=49e4){let q=document.createElement("canvas"),Y=i(),de=Y.getContext("2d");q.width=q.height=512;let l=q.getContext("2d"),L=I.dur>7?8:I.dur>5?10:12,F=.62;L=Math.min(L,vt.QS[I.mutu].fps);for(let k=0;k<5;k++){let M=Math.round(I.dur*L),A=[],D=0,ee=!1,j=!1,ne=null,le=[],_e=Math.round(1e3/L);for(let we=0;we<M;we++){if(J.stop)throw Error("batal");await s(vt.media,we/L),await vt.shot(I,z,we/L,Y),l.clearRect(0,0,512,512),l.drawImage(Y,0,0,512,512);let $e=l.getImageData(0,0,512,512).data,Z=new Uint32Array($e.buffer),Te=512,ue=512,xe=-1,pe=-1;if(ne){for(let Ie=0,Ye=0;Ie<512;Ie++)for(let at=0;at<512;at++,Ye++)if(Z[Ye]!==ne[Ye]){let ge=Ye*4;Math.abs($e[ge]-$[ge])+Math.abs($e[ge+1]-$[ge+1])+Math.abs($e[ge+2]-$[ge+2])+Math.abs($e[ge+3]-$[ge+3])>6&&(at<Te&&(Te=at),at>xe&&(xe=at),Ie<ue&&(ue=Ie),Ie>pe&&(pe=Ie))}}else Te=ue=0,xe=pe=511;ne=Z;var $=$e;if(xe<0&&we==M-1&&A.length==1&&(Te=ue=0,xe=pe=1),xe<0){let Ie=A[A.length-1],Ye=(Ie[20]|Ie[21]<<8|Ie[22]<<16)+_e;m(Ie,20,Ye);continue}Te&=-2,ue&=-2;let Be=xe-Te+1,Fe=pe-ue+1,W=q;(Be<512||Fe<512)&&(W=document.createElement("canvas"),W.width=Be,W.height=Fe,W.getContext("2d").drawImage(q,Te,ue,Be,Fe,0,0,Be,Fe));let B=await new Promise(Ie=>W.toBlob(Ie,"image/webp",F));if(!B||B.type!="image/webp")throw Error("Browser ini belum bisa membuat WebP. Pakai MP4 saja, hasilnya sama di WhatsApp.");let se=new Uint8Array(await B.arrayBuffer()),ve=new DataView(se.buffer),be=[],me=12;for(;me+8<=se.length;){let Ie=String.fromCharCode(...se.subarray(me,me+4)),Ye=ve.getUint32(me+4,!0);(Ie=="ALPH"||Ie=="VP8 "||Ie=="VP8L")&&(be.push(se.slice(me,me+8+Ye+(Ye&1))),Ie!="VP8 "&&(ee=!0)),me+=8+Ye+(Ye&1)}let Xe=new Uint8Array(16);m(Xe,0,Te/2),m(Xe,3,ue/2),m(Xe,6,Be-1),m(Xe,9,Fe-1),m(Xe,12,_e),Xe[15]=2;let De=g("ANMF",y([Xe,...be]));if(A.push(De),D+=De.length,V((we+1)/M),we%3==0&&await t(),D>U&&we<M*.9&&k<4){D=D/(we+1)*M,j=!0;break}}if((j||D>U)&&k<4){let we=U/D;we<.6&&L>6&&(L=Math.max(6,Math.round(L*.75))),F=Math.max(.12,F*Math.min(.85,we));continue}let Me=new Uint8Array(10);Me[0]=2|(ee?16:0),m(Me,4,511),m(Me,7,511);let Ee=y([g("VP8X",Me),g("ANIM",new Uint8Array([0,0,0,0,0,0])),...A]),qe=new Uint8Array(12);return qe.set([82,73,70,70]),new DataView(qe.buffer).setUint32(4,Ee.length+4,!0),qe.set([87,69,66,80],8),{blob:new Blob([qe,Ee],{type:"image/webp"}),ext:"webp",fps:L,q:F}}}async function P(I,z,V){let J=i();await s(vt.media,V),await vt.shot(I,z,V,J);let U=document.createElement("canvas");return U.width=U.height=512,U.getContext("2d").drawImage(J,0,0,512,512),{blob:await new Promise(v=>U.toBlob(v,"image/png")),ext:"png"}}let b=(()=>{let I=new Uint32Array(256);for(let z=0;z<256;z++){let V=z<<24;for(let J=0;J<8;J++)V=V&2147483648?V<<1^79764919:V<<1;I[z]=V>>>0}return z=>{let V=0;for(let J of z)V=(V<<8^I[V>>>24^J])>>>0;return V}})();function x(I,z,V,J,U){let v=[];for(let l of I){let L=l.length;for(;L>=255;)v.push(255),L-=255;v.push(L)}let q=new Uint8Array(27+v.length),Y=new DataView(q.buffer);q.set([79,103,103,83,0,z]),Y.setBigUint64(6,BigInt(V),!0),Y.setUint32(14,J,!0),Y.setUint32(18,U,!0),q[26]=v.length,q.set(v,27);let de=y([q,...I]);return new DataView(de.buffer).setUint32(22,b(de),!0),de}async function E(I,z=9.9){let V={codec:"opus",sampleRate:48e3,numberOfChannels:1,bitrate:48e3};if(!await a("AudioEncoder",V))throw Error('Pembuat suara belum tersedia. Perbarui "Android System WebView" di Play Store, lalu coba lagi.');let J=Math.min(I.length,Math.floor(z*48e3)),U=I.getChannelData(0),v=I.numberOfChannels>1?I.getChannelData(1):U,q=null,Y,de=[],l=new AudioEncoder({output:(le,_e)=>{let Me=new Uint8Array(le.byteLength);le.copyTo(Me),de.push(Me);let Ee=_e?.decoderConfig?.description;Ee&&!q&&(q=new Uint8Array(Ee.buffer?Ee.buffer.slice(Ee.byteOffset,Ee.byteOffset+Ee.byteLength):Ee).slice())},error:le=>Y=le});l.configure(V);let L=le=>new TextEncoder().encode(le),F=312,$=Math.ceil((J+4800)/960)*960;for(let le=0;le<$;le+=4800){let _e=Math.min(4800,$-le),Me=new Float32Array(_e);for(let qe=0;qe<_e&&le+qe<J;qe++)Me[qe]=(U[le+qe]+v[le+qe])/2;let Ee=new AudioData({format:"f32-planar",sampleRate:48e3,numberOfFrames:_e,numberOfChannels:1,timestamp:Math.round(le/48e3*1e6),data:Me});l.encode(Ee),Ee.close()}if(await l.flush(),l.close(),Y)throw Y;if(!q||q.length<19||String.fromCharCode(...q.slice(0,8))!="OpusHead"){q=new Uint8Array(19),q.set(L("OpusHead")),q[8]=1,q[9]=1;let le=new DataView(q.buffer);le.setUint16(10,F,!0),le.setUint32(12,48e3,!0)}F=q[10]|q[11]<<8;let k=L("studio-stiker"),M=new Uint8Array(16+k.length);M.set(L("OpusTags")),new DataView(M.buffer).setUint32(8,k.length,!0),M.set(k,12);let A=F+J,D=Math.ceil(A/960),ee=de.slice(0,D),j=Math.random()*4e9>>>0,ne=[x([q],2,0,j,0),x([M],0,0,j,1)];for(let le=0,_e=2;le<ee.length;le+=50){let Me=ee.slice(le,le+50),Ee=le+50>=ee.length;ne.push(x(Me,Ee?4:0,Ee?A:(le+Me.length)*960,j,_e++))}return{blob:new Blob(ne,{type:"audio/ogg"}),ext:"opus",detik:J/48e3}}async function R(I,z,V){let J=i();await s(vt.media,V),await vt.shot(I,z,V,J);let U=document.createElement("canvas");U.width=U.height=96;let v=U.getContext("2d");return v.imageSmoothingQuality="high",v.drawImage(J,0,0,96,96),new Promise(q=>U.toBlob(q,"image/png"))}return{mp4:o,webp:T,png:P,opus:E,bisaOpus:()=>a("AudioEncoder",{codec:"opus",sampleRate:48e3,numberOfChannels:1,bitrate:48e3}),ikon:R,seek:s}})();{let lt=function(p){if(requestAnimationFrame(lt),!Xe||ee||document.hidden){me=p;return}if(p-me<30)return;let _=Math.min(.1,(p-me)/1e3);me=p,M&&(L?D=(l.currentTime-k)%E.dur:D=(D+_)%E.dur,D<0&&(D=0)),$&&!tt&&A&&at();let C=vt.media,O=Ee(E);if(O.media&&C&&C.tagName=="VIDEO"){let ce=D%(C.duration||1);M?(C.paused&&C.play().catch(()=>{}),Math.abs(C.currentTime-ce)>.25&&(C.currentTime=ce)):(C.paused||C.pause(),Math.abs(C.currentTime-ce)>.05&&!C.seeking&&(C.currentTime=ce))}let X=O.media&&C?.tagName=="VIDEO"?p:Math.floor(D*o[E.mutu].fps+.001)+JSON.stringify([E,vt.ver,Ye]);!De&&X!==Ie&&(Ie=X,De=!0,vt.shot(E,O,D,ot).catch(console.error).finally(()=>De=!1));let K=n("ph");K&&(K.style.left=D/E.dur*100+"%"),Ge()},Ke=function(){n("snd").innerHTML=x(A?"v1":"v0"),n("snd").setAttribute("aria-label",A?"Matikan suara":"Nyalakan suara"),n("pl").innerHTML=x(M?"ps":"pl")},St=function(){let p=E.dur,_="";for(let O=0;O<p;O++)_+=`<i style="left:${O/p*100}%"><b>${O?O+"d":""}</b></i>`;E.caps.forEach((O,X)=>_+=`<div class="cp${I?.k=="caps"&&I.i==X?" s":""}" data-k="caps" data-i="${X}" style="left:${O.a/p*100}%;width:${(Math.min(O.b,p)-O.a)/p*100}%">${T(O.x)}</div>`);let C={};E.sfx.map((O,X)=>[O.t,X]).sort((O,X)=>O[0]-X[0]).forEach(([,O],X)=>C[O]=X%2),E.sfx.forEach((O,X)=>O.t<p&&(_+=`<div class="fxm${C[X]?" l1":""}${I?.k=="sfx"&&I.i==X?" s":""}" data-k="sfx" data-i="${X}" style="left:${O.t/p*100}%">${T(Mn.S[O.s][0])}</div>`)),E.clips.forEach((O,X)=>_+=`<div class="fxm kl l1${I?.k=="clips"&&I.i==X?" s":""}" data-k="clips" data-i="${X}" style="left:${O.t/p*100}%">${T(O.n)}</div>`),n("tl").innerHTML=_+'<div id="ph"></div>'},Ge=function(){let p=n("sel"),_=I?.k=="caps"&&E.caps[I.i];if(!_||D<_.a||D>=_.b){p.style.display="none";return}let C=vt.capBox(Ze,_);Object.assign(p.style,{display:"block",left:(_.px-C.w/2/e-.02)*100+"%",top:(_.py-C.h/2/e-.01)*100+"%",width:(C.w/e+.04)*100+"%",height:(C.h/e+.02)*100+"%",transform:`rotate(${_.r||0}deg)`})},it=function(){n("pn").innerHTML=Jt[R](),R=="template"&&Bt(),R=="tokoh"&&pi(),R=="teks"&&S(1),oe()},fi=function(p){let _=E,C=Te(zn(qe(p)));j&&!Ee(C).media&&(C.chars=C.chars.map((O,X)=>X==0?y(_.chars[0]):O)),q=Mn.MU[C.mus]?.[1]||q,E=C,I=null,D=0,se(),F=null,M||(M=!0,Ke()),Be()},Gn=function(p){let _=V[p];Ye++,vt.fotoQ[p]=_?.q||"",_?.im&&yn(Vn.getContext("2d"),512,_);let C=_?.im?Vn:null;p=="foto"?vt.setPhoto(C):vt.setFace(p,C),xe(),pi()},pi=function(){document.querySelectorAll("[data-ed]").forEach(p=>{let _=p.dataset.ed,C=V[_];if(!C?.im)return;let O=p.getContext("2d"),X=p.width;if(yn(O,X,C),_=="foto")return;O.fillStyle="rgba(251,230,237,.8)",O.beginPath(),O.rect(0,0,X,X),O.moveTo(X*.99,X/2),O.ellipse(X/2,X/2,X*.49,X*.49,0,0,7,!0),O.fill(),O.strokeStyle="#fff",O.lineWidth=5;let K=()=>{O.beginPath();for(let ce of[.3,.7])O.moveTo(X*(ce+.085),X*.4),O.ellipse(X*ce,X*.4,X*.085,X*.055,0,0,7);O.moveTo(X*.35,X*.75),O.lineTo(X*.65,X*.75),O.stroke()};K(),O.strokeStyle="#c81e56",O.lineWidth=2.5,K()})},tn=function(p){let _=Je.kirim(p||It);if(_!="ok"){let C=n("gm");C?C.textContent=_:ue(_)}},_n=function(){let p=JSON.parse(Je.daftar());ae.innerHTML=`<h2>Paket stikerku</h2>${p.length?p.map(_=>`<h2 style="font-size:17px;margin:14px 0 4px">${T(_.nama)} (${_.stiker.length})</h2>${_.stiker.length<3?'<p class="n" style="margin:0 0 6px">WhatsApp butuh minimal 3 stiker, jadi sementara dilengkapi stiker bonus.</p>':""}<div class="pk">${_.stiker.map(C=>`<div><img src="paket/${_.id}/${C.berkas}" alt="${T(C.nama)}"><button class="ic" data-s="buang" data-p="${_.id}" data-f="${C.berkas}" aria-label="Hapus ${T(C.nama)}">${x("x")}</button></div>`).join("")}</div><button class="b h" style="width:100%" data-s="kirimwa" data-p="${_.id}">Tambah atau perbarui di WhatsApp</button>`).join(""):'<p class="n">Belum ada stiker. Buat satu, lalu pilih Tambah ke WhatsApp.</p>'}<p class="n" id="gm"></p><button class="b" data-s="back">Kembali</button>`,ae.open||ae.showModal()},En=function(){an=[...oi],Hn||d()},n=p=>document.getElementById(p),e=vt.S,{SPEC:t,ACC:i,BG:s,FONTS:r,FACES:a,QS:o,EKS:c,POLA:h,WARNA:u,norm:m}=vt,{clamp:g}=vt.U,y=p=>JSON.parse(JSON.stringify(p)),T=p=>String(p).replace(/[&<>"']/g,_=>"&#"+_.charCodeAt(0)+";"),P="studio-stiker-v2",b={v1:'<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',v0:'<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>',pl:'<path d="M8 5v14l11-7z" fill="currentColor"/>',ps:'<path d="M8 5v14M16 5v14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',pv:'<path d="M8 5v14l11-7z"/>',mic:'<path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3zM6 12a6 6 0 0 0 12 0M12 18v3"/>',up:'<path d="M12 16V5M7 10l5-5 5 5M5 19h14"/>',plus:'<path d="M12 5v14M5 12h14"/>'},x=p=>`<svg class="i" viewBox="0 0 24 24">${b[p]}</svg>`,E,R="template",G="Semua",I=null,z={},V={},J="sedang",U=!1,v=!0,q="Romantis",Y=[],de=[],l=null,L=null,F=null,$=!0,k=0,M=!0,A=!1,D=0,ee=!1,j=!1,ne="Semua",le=!1,_e=null,Me="",Ee=p=>oi.find(_=>_.id==p.tpl),qe=p=>{let _=oi.find(C=>C.id==p);return{mutu:J,tpl:p,dur:_.dur,chars:y(_.chars).map(m),bg:_.bg,mus:_.mus,musV:_.musV,sfx:_.sfx.map(([C,O,X,K])=>({s:C,t:O,v:X??.8,...K?{x:K}:{}})),caps:y(_.caps),clips:[],zoom:1,yaw:0,mx:0,my:0,papan:_.papan||"",fit:"penuh",gerak:0}},we="https://github.com/Yersolid07/studio-stiker/releases/latest/download/studio-stiker.apk",$e=4.95,Z=(p,_)=>{let C=Ee(p);if(_=Math.round(g(_,2,self.StikerApp?9.9:10)*20)/20,C.media)return p.dur=_,p.caps.forEach(K=>{K.b=Math.min(K.b,_),K.a=Math.min(K.a,Math.max(0,_-.2))}),p;let O=_/p.dur,X=K=>Math.round(K*O*100)/100;for(let K of p.sfx)K.t=X(K.t);for(let K of p.caps)K.a=X(K.a),K.b=X(K.b);for(let K of p.clips)K.t=X(K.t);return p.dur=_,p.w=C.dur/_,p},Te=p=>v&&p.dur>$e?Z(p,$e):p,ue=p=>{let _=n("ts");_.textContent=p,_.classList.add("on"),clearTimeout(ue.t),ue.t=setTimeout(()=>_.classList.remove("on"),2600)},xe=()=>{try{localStorage.setItem(P,JSON.stringify({st:{...E,clips:[]},lock:j,mutu:J,utama:U,pas5:v,ph:Object.fromEntries(Object.entries(V).map(([p,_])=>[p,{u:_.u,x:_.x,y:_.y,z:_.z,r:_.r,q:_.q||""}]))}))}catch{}},pe="",Be=()=>{let p=JSON.stringify(E);p!=pe&&(pe&&(Y.push(pe),Y.length>60&&Y.shift(),de=[]),pe=p,$=!0,xe(),Fe(),St(),oe(),Xe&&S())},Fe=()=>{n("undo").disabled=!Y.length,n("redo").disabled=!de.length},W=(p,_)=>{p.length&&(_.push(pe),pe=p.pop(),E=JSON.parse(pe),I=null,$=!0,xe(),Fe(),St(),it())};n("undo").onclick=()=>W(Y,de),n("redo").onclick=()=>W(de,Y);let B=()=>(l=l||new(self.AudioContext||webkitAudioContext)({latencyHint:"interactive"}),l.state!="running"&&l.resume(),l),se=()=>{if(L){try{L.stop()}catch{}L=null}},ve=()=>{se(),!(!A||!M||!F||ee)&&(L=l.createBufferSource(),L.buffer=F,L.loop=!0,L.connect(l.destination),k=l.currentTime-D,L.start(0,D%F.duration))},be=!1,me=0,Xe=!1,De=!1,Ie="",Ye=0;async function at(){if(!be){be=!0,$=!1;try{F=await Mn.mix(y(E),z),A&&ve()}catch(p){console.error(p)}be=!1}}let ge=()=>L?(l.currentTime-k)%E.dur:D,ot=n("cv"),Ze=ot.getContext("2d");n("snd").onclick=()=>{A=!A,A?(B(),M||(M=!0),D=0,ve()):se(),Ke()},n("pl").onclick=()=>{M=!M,M?ve():(D=ge(),se()),Ke()};let Ne=p=>{D=g(p,0,E.dur-.01),L&&ve()};async function ct(p){B();try{let _=await Mn.sfx(p);if(ct.s)try{ct.s.stop()}catch{}let C=l.createBufferSource();C.buffer=_,C.connect(l.destination),ct.s=C,L&&(se(),C.onended=()=>ve()),C.start()}catch{ue("Suara belum termuat, coba lagi")}}let tt=null;n("tl").onpointerdown=p=>{let _=n("tl").getBoundingClientRect(),C=p.target.closest("[data-k]");if(n("tl").setPointerCapture(p.pointerId),C){let O=C.dataset.k,X=+C.dataset.i,K=E[O][X];tt={k:O,i:X,x:p.clientX,o:y(K),w:_.width,mv:0},I={k:O,i:X},St()}else tt={sc:1,w:_.width,l:_.left},se(),Ne((p.clientX-_.left)/_.width*E.dur)},n("tl").onpointermove=p=>{if(!tt)return;if(tt.sc){Ne((p.clientX-tt.l)/tt.w*E.dur);return}let _=(p.clientX-tt.x)/tt.w*E.dur;if(Math.abs(p.clientX-tt.x)>4&&(tt.mv=1),!tt.mv)return;let C=E[tt.k][tt.i],O=X=>Math.round(X*20)/20;if(tt.k=="caps"){let X=tt.o.b-tt.o.a,K=O(g(tt.o.a+_,0,Math.max(0,E.dur-X)));C.a=K,C.b=O(K+X)}else C.t=O(g(tt.o.t+_,0,E.dur-.1));St()},n("tl").onpointerup=n("tl").onpointercancel=()=>{let p=tt;if(tt=null,!p)return;if(p.sc){ve();return}Be(),R=p.k=="caps"?"teks":"suara",nt(),it(),document.querySelector(`[data-li="${p.k}${p.i}"]`)?.scrollIntoView({block:"nearest"})};let mt=p=>{let _=ot.getBoundingClientRect();return[(p.clientX-_.left)/_.width,(p.clientY-_.top)/_.height]},Se=null,Q=new Map;ot.onpointerdown=p=>{ot.setPointerCapture(p.pointerId),Q.set(p.pointerId,[p.clientX,p.clientY]);let[_,C]=mt(p);if(Q.size==2){let[O,X]=[...Q.values()];Se={z:E.zoom,d:Math.hypot(O[0]-X[0],O[1]-X[1])};return}for(let O=E.caps.length-1;O>=0;O--){let X=E.caps[O];if(D<X.a||D>=X.b)continue;let K=vt.capBox(Ze,X);if(Math.abs(_-X.px)<K.w/2/e+.03&&Math.abs(C-X.py)<K.h/2/e+.03){I={k:"caps",i:O},Se={c:X,x:_,y:C,px:X.px,py:X.py},St(),R="teks",nt(),it();return}}I?.k=="caps"&&(I=null,St()),Se={g:1,x:_,y:C,mx:E.mx,my:E.my}},ot.onpointermove=p=>{if(!Se)return;if(Q.has(p.pointerId)&&Q.set(p.pointerId,[p.clientX,p.clientY]),Se.d){if(Q.size<2)return;let[O,X]=[...Q.values()];E.zoom=g(Se.z*Math.hypot(O[0]-X[0],O[1]-X[1])/Se.d,.5,2.5);return}let[_,C]=mt(p);Se.c?(Se.c.px=g(Se.px+_-Se.x,.05,.95),Se.c.py=g(Se.py+C-Se.y,.05,.95)):Math.abs(_-Se.x)+Math.abs(C-Se.y)>.02&&(E.mx=g(Se.mx+_-Se.x,-.6,.6),E.my=g(Se.my+C-Se.y,-.6,.6))},ot.onpointerup=ot.onpointercancel=p=>{Q.delete(p.pointerId),Se&&!Q.size&&(Se=null,Be(),R=="latar"&&it())};let He={template:"Template",tokoh:"Tokoh",teks:"Teks",suara:"Suara",latar:"Gaya"},nt=()=>n("nav").innerHTML=Object.entries(He).map(([p,_])=>`<button role="tab" aria-selected="${p==R}" data-t="${p}">${_}</button>`).join("");n("nav").onclick=p=>{let _=p.target.closest("[data-t]");_&&(R=_.dataset.t,nt(),it(),n("pn").scrollTop=0)};let ze=(p,_,C,O)=>`<button class="c" data-a="${p}" data-v="${T(_)}" aria-pressed="${!!O}">${T(C)}</button>`,gt=(p,_,C,O,X,K,ce,re=Re=>Re)=>`<label class="f">${_}<input type="range" id="${p}" data-r="${ce}" min="${O}" max="${X}" step="${K}" value="${C}"><output>${re(+C)}</output></label>`,dt={pct:p=>Math.round(p*100)+"%",dt:p=>p.toFixed(1)+"d",n:p=>p,x:p=>p.toFixed(2)+"x",dg:p=>Math.round(p)+"\xB0"},Lt={},Jt={template(){return`<div class="row" style="margin-bottom:8px"><button class="b k" data-a="acakt">Acak tokohnya</button></div><div class="row sc">${["Semua",...new Set(oi.map(_=>_.k))].map(_=>ze("kat",_,_,_==G)).join("")}<button class="c" data-a="acak">Acak</button></div>${V.f1?`<div class="row" style="margin-top:8px">${ze("utama",1,"Wajahku jadi pemeran utama",U)}</div>`:""}<div class="gt" style="margin-top:10px">${oi.filter(_=>G=="Semua"||_.k==G).map(_=>`<button class="t" data-a="tpl" data-v="${_.id}" aria-pressed="${_.id==E.tpl}"><canvas width="200" height="200" data-th="${_.id}"></canvas>${T(_.nm)}</button>`).join("")}</div>`},tokoh(){let p=Ee(E);if(p.media)return`<h2>Foto atau video</h2><p class="n">${Me?T(Me):"Yang diambil bagian awalnya, sesuai durasi di tab Gaya. Suara aslinya ikut dipakai. File tetap di perangkatmu."}</p><div class="row"><button class="b k" data-a="fmed">${x("up")}${Me?"Ganti file":"Pilih file"}</button>${ze("fit","penuh","Penuhi kotak",E.fit!="muat")}${ze("fit","muat","Tampil utuh",E.fit=="muat")}${ze("gerak",1,"Goyang pelan",E.gerak)}</div><p class="n">Geser gambar di pratinjau untuk mengatur posisi, cubit untuk memperbesar.</p>`;let _=(X,K,ce)=>{let re=V[X];return`<h2>${K}</h2>${re?`<div class="ed"><canvas width="264" height="264" data-ed="${X}" aria-label="Geser untuk mengatur posisi foto"></canvas>${gt("z"+X,"Zoom",re.z,.5,4,.02,`@${X}.z:n`,dt.n)}${gt("r"+X,"Putar",re.r,-45,45,1,`@${X}.r:n`,dt.n)}<div style="grid-column:1/-1"><p class="n" style="margin:8px 0 6px">Kualitas ${ce?"wajah":"foto"} ini</p><div class="row pq">${[["","Ikut stiker"],...Object.entries(o).map(([Re,Oe])=>[Re,Oe.n])].map(([Re,Oe])=>ze("pq",X+":"+Re,Oe,(re.q||"")==Re)).join("")}</div></div><div class="row" style="grid-column:1/-1;margin-top:8px"><button class="b" data-a="ffoto" data-v="${X}">Ganti</button><button class="b" data-a="xfoto" data-v="${X}">Hapus</button></div></div>${ce?'<p class="n">Paskan mata dan mulut ke garis. Dari situ wajahmu bisa kedip, melotot, dan mangap.</p>':""}`:`<div class="row"><button class="b k" data-a="ffoto" data-v="${X}">${x("up")}${ce?"Pasang wajah":"Pasang foto"}</button></div>`}`},C=E.chars.slice(0,p.n??1).map(X=>X.m),O="";return p.foto&&(O+=_("foto","Foto di dalam stiker")),O+=_("f1","Wajahku",1),(C.includes("f2")||V.f2||p.n==2)&&(O+=_("f2","Wajah ke-2",1)),p.papan&&(O+=`<h2>Tulisan di papan</h2><input type="text" id="papan" maxlength="18" value="${T(E.papan)}">`),E.chars.slice(0,p.n??1).forEach((X,K)=>{let ce=t[X.sp];O+=`<h2>${p.n>1?"Tokoh "+(K+1):"Tokoh"}</h2><p class="n" style="margin:0 0 4px">Muka</p><div class="fg sc2">${Object.entries(a).map(([re,Re])=>`<button class="fc" data-a="m${K}" data-v="${re}" aria-pressed="${re==X.m}"><i style="background-image:url(${Re.u?V[re]?ni(re):"":`f/${re=="kucing"?"tabby":re}.webp`})"></i>${Re.n}</button>`).join("")}</div><p class="n" style="margin:10px 0 4px">Warna</p><div class="row sc">${ze("w"+K,"","Asli",!X.w)}${X.m=="kucing"?h.map(re=>`<button class="sw" data-a="w${K}" data-v="@${re}" style="background:url(f/bulu_${re}.webp) center/90px" aria-label="Kucing ${re}" aria-pressed="${X.w=="@"+re}"></button>`).join(""):""}${u.map(re=>`<button class="sw" data-a="w${K}" data-v="${re}" style="background:${re}" aria-label="Warna ${re}" aria-pressed="${re==X.w}"></button>`).join("")}<input type="color" id="cw${K}" data-w="${K}" value="${X.w?.[0]=="#"?X.w:"#f79ab4"}" aria-label="Warna bebas"></div><p class="n" style="margin:10px 0 4px">Ekspresi</p><div class="row sc">${Object.entries(c).map(([re,Re])=>ze("e"+K,re,Re.n,re==(X.e||"biasa"))).join("")}</div>${gt("gm"+K,"Gemoy",X.g??a[X.m].g??.15,0,1.6,.05,`chars.${K}.g:pct`,dt.pct)}<p class="n" style="margin:8px 0 6px">Kostum</p><div class="row sc">${Object.entries(t).map(([re,Re])=>ze("sp"+K,re,Re.n,re==X.sp)).join("")}</div>${ce.cols.length?`<div class="row sc" style="margin-top:8px">${ce.cols.map(re=>`<button class="sw" data-a="col${K}" data-v="${re}" style="background:${re}" aria-label="Warna ${re}" aria-pressed="${re==X.col}"></button>`).join("")}<input type="color" id="cc${K}" data-c="${K}" value="${X.col||ce.cols[0]}" aria-label="Warna lain"></div>`:""}<p class="n" style="margin:8px 0 6px">Aksesori</p><div class="row sc">${Object.entries(i).map(([re,Re])=>ze("acc"+K,re,Re.n,re==X.acc)).join("")}</div>`}),O+(p.n??1?`<h2>Saat ganti template</h2><div class="row">${ze("lock",1,"Tetap pakai tokoh ini",j)}</div>`:"")},teks(){return`<button class="b k" data-a="addcap">${x("plus")}Tambah teks</button><p class="n">Geser teks langsung di pratinjau, atau geser bloknya di garis waktu.</p>`+E.caps.map((p,_)=>{let C=I?.k=="caps"&&I.i==_;return`<div class="li" data-li="caps${_}"><div class="row"><button style="flex:1;text-align:left;min-height:44px;display:flex;align-items:center;gap:8px" data-a="sel" data-k="caps" data-v="${_}"><strong>${T(p.x)||"(kosong)"}</strong><small>${p.a.toFixed(1)}-${p.b.toFixed(1)}d</small></button><button class="ic" data-a="del" data-k="caps" data-v="${_}" aria-label="Hapus teks">${x("x")}</button></div>${C?`<textarea id="cx${_}" data-p="caps.${_}.x">${T(p.x)}</textarea><div class="row sc" style="margin:8px -12px 0;padding-inline:12px">${Object.entries(r).map(([O,X])=>`<button class="c" data-a="cf" data-v="${O}" aria-pressed="${O==p.f}" style='font-family:${X[2]};font-weight:${X[1]}'>${X[0]}</button>`).join("")}</div><div class="row sc" style="margin:8px -12px 0;padding-inline:12px">${Object.entries({pop:"Muncul",goyang:"Goyang",lompat:"Lompat",denyut:"Denyut",getar:"Getar",ketik:"Ketik",pudar:"Pudar",diam:"Diam"}).map(([O,X])=>ze("can",O,X,O==p.an)).join("")}</div><div class="row" style="margin-top:8px"><input type="color" id="c1${_}" data-p="caps.${_}.c" value="${p.c}" aria-label="Warna huruf"><span>Huruf</span><input type="color" id="c2${_}" data-p="caps.${_}.s" value="${p.s}" aria-label="Warna garis tepi"><span>Tepi</span>${ze("cgb",1,"Gelembung",p.gb)}</div>${gt("cs"+_,"Ukuran",p.sz,6,34,1,`caps.${_}.sz:n`,dt.n)}${gt("cr"+_,"Miring",p.r||0,-30,30,1,`caps.${_}.r:dg`,dt.dg)}${gt("ca"+_,"Mulai",p.a,0,E.dur-.2,.1,`caps.${_}.a:dt`,dt.dt)}${gt("cb"+_,"Selesai",Math.min(p.b,E.dur),.2,E.dur,.1,`caps.${_}.b:dt`,dt.dt)}`:""}</div>`}).join("")},suara(){let p=["Semua",...new Set(Object.values(Mn.S).map(C=>C[1]))],_=(C,O,X,K)=>{let ce=I?.k==C&&I.i==X;return`<div class="li" data-li="${C}${X}"><div class="row"><button style="flex:1;text-align:left;min-height:44px;display:flex;align-items:center;gap:8px" data-a="sel" data-k="${C}" data-v="${X}"><strong>${T(K)}</strong><small>${O.t.toFixed(2)}d</small></button><button class="ic" data-a="del" data-k="${C}" data-v="${X}" aria-label="Hapus suara">${x("x")}</button></div>${ce?`${gt("sv"+X,"Volume",O.v,0,1.5,.05,`${C}.${X}.v:pct`,dt.pct)}${gt("stt"+X,"Waktu",O.t,0,E.dur-.1,.05,`${C}.${X}.t:dt`,dt.dt)}${gt("sp"+X,"Tinggi suara",O.p||1,.5,2,.05,`${C}.${X}.p:x`,dt.x)}${C=="clips"?gt("so"+X,"Potong awal",O.o||0,0,Math.max(.1,Math.min(60,(z[O.id]?.duration||1)-.1)),.1,`${C}.${X}.o:dt`,dt.dt):""}`:""}</div>`};return`<h2>Lagu</h2><div class="row sc">${["Romantis","Galau","Usil","Joget"].map(C=>ze("kmus",C,C,C==q)).join("")}</div><div class="row" style="margin-top:8px">${ze("mus","","Tanpa lagu",!E.mus)}${Object.entries(Mn.MU).filter(([C,O])=>O[1]==q||C==E.mus).map(([C,O])=>ze("mus",C,O[0],C==E.mus)).join("")}</div>${gt("mv","Volume lagu",E.musV,0,1,.05,"musV:pct",dt.pct)}
<h2>Lagu atau suaramu sendiri</h2><p class="n">Mau lagu yang lagi viral? Pilih file lagu, atau video yang ada lagunya. Suaranya langsung diambil.</p><div class="row"><button class="b k" data-a="faud">${x("up")}Ambil dari audio atau video</button>${le?"":`<button class="b ${_e?"h":""}" data-a="mic">${x("mic")}${_e?"Berhenti":"Rekam"}</button>`}</div>
<h2>Tambah efek suara</h2><p class="n">Ketuk untuk memasang di posisi garis waktu sekarang.</p><div class="row sc">${p.map(C=>ze("gfx",C,C,C==ne)).join("")}</div><div class="row" style="margin-top:8px">${Object.entries(Mn.S).filter(([,C])=>ne=="Semua"||C[1]==ne).map(([C,O])=>ze("addfx",C,O[0])).join("")}</div>
<h2>Terpasang</h2>${E.clips.map((C,O)=>_("clips",C,O,C.n)).join("")}${E.sfx.map((C,O)=>[C,O]).sort((C,O)=>C[0].t-O[0].t).map(([C,O])=>_("sfx",C,O,Mn.S[C.s][0])).join("")||(E.clips.length?"":'<p class="n">Belum ada efek.</p>')}<p class="n" style="margin-top:18px">Efek: rekaman CC0 dari koleksi ESC-50 (Freesound). Lagu: karya domain publik dan aransemen baru, dimainkan dengan GeneralUser GS.</p>`},latar(){let p=Ee(E);return`<h2>Kualitas gambar</h2><div class="row">${Object.entries(o).map(([_,C])=>ze("mutu",_,C.n,_==E.mutu)).join("")}</div><h2>Durasi</h2><div class="row">${ze("d5",1,"Pas WhatsApp, 5 detik",v)}${ze("d5",0,p.media?"Sampai 10 detik":"Asli, "+p.dur+" detik",!v)}</div>${gt("du","Durasi",E.dur,2,10,.1,"@dur:dt",dt.dt)}<p class="n">${Je?"Lewat aplikasi ini, stiker bersuara bisa sampai 10 detik.":E.dur>5?"Lebih dari 5 detik akan dipotong oleh pembuat stiker bawaan WhatsApp. Supaya utuh sampai 10 detik, pakai aplikasi Android studio ini.":"Seluruh adegan muat di batas 5 detik WhatsApp."}</p>`+(p.media?"":`<h2>Latar</h2><div class="row">${Object.entries(s).map(([_,C])=>ze("bg",_,C.n,_==E.bg)).join("")}</div>${E.bg=="bening"?'<p class="n">Transparan hanya berlaku untuk WebP dan PNG. Di MP4, latarnya menjadi putih.</p>':""}`)+`<h2>Kamera</h2>${gt("zm","Perbesar",E.zoom,.5,2.5,.05,"zoom:x",dt.x)}${p.media?"":gt("yw","Putar",E.yaw,-1.2,1.2,.05,"yaw:dr",_=>Math.round(_*57.3)+"\xB0")}<div class="row"><button class="b" data-a="rcam">Reset kamera</button><button class="b" data-a="rtpl">Reset template</button></div><p class="n">Kamera juga bisa digeser dan dicubit langsung di pratinjau.</p>`}};dt.dr=p=>Math.round(p*57.3)+"\xB0";let Bt=()=>document.querySelectorAll("[data-th]").forEach(p=>{let _=Lt[p.dataset.th];_&&!p.done&&(p.getContext("2d").drawImage(_,0,0),p.done=1)}),Sn=(p,_)=>{let C=p.split("."),O=C.pop();C.reduce((X,K)=>X[K],E)[O]=_};n("pn").addEventListener("input",p=>{let _=p.target;if(_.dataset.r){let[C,O]=_.dataset.r.split(":"),X=+_.value;if(C=="@dur"){Z(E,X),_.nextElementSibling.textContent=dt[O](X),St();return}if(C[0]=="@"){let[ce,re]=C.slice(1).split(".");V[ce][re]=X,Gn(ce);return}Sn(C,X);let K=C.match(/caps\.(\d+)\.(a|b)/);if(K){let ce=E.caps[K[1]];ce.b<ce.a+.2&&(K[2]=="a"?ce.b=Math.min(E.dur,ce.a+.2):ce.a=Math.max(0,ce.b-.2))}_.nextElementSibling.textContent=dt[O](X),St()}else _.dataset.p?(Sn(_.dataset.p,_.value),St(),_.tagName=="TEXTAREA"&&(_.closest(".li").querySelector("strong").textContent=_.value)):_.dataset.w!=null?E.chars[_.dataset.w].w=_.value:_.dataset.c!=null?E.chars[_.dataset.c].col=_.value:_.id=="papan"&&(E.papan=_.value.toUpperCase())}),n("pn").addEventListener("change",p=>{p.target.id=="du"?(v=E.dur<=5,D=Math.min(D,E.dur-.05),se(),F=null,Be(),Dt()):p.target.dataset.r?.[0]=="@"?En():p.target.matches("input,textarea")&&Be()});let zn=p=>(U&&V.f1&&!p.chars.slice(0,2).some(_=>_.m=="f1")&&(p.chars[0].m="f1"),p);n("pn").addEventListener("click",async p=>{let _=p.target.closest("[data-a]");if(!_)return;let C=_.dataset.a,O=_.dataset.v,X=_.dataset.k,K=I?.k=="caps"?E.caps[I.i]:null,ce;if(C=="kat")return G=O,it();if(C=="gfx")return ne=O,Dt();if(C=="d5")return v=O=="1",v?Te(E):Ee(E).media||Z(E,Ee(E).dur),D=0,se(),F=null,Be(),Dt();if(C=="pq"){let[re,Re]=O.split(":");return V[re].q=Re,Gn(re),Dt()}if(C=="kmus")return q=O,Dt();if(C=="mutu")return J=E.mutu=O,Be(),Dt();if(C=="utama")return U=!U,U&&zn(E),Be(),En(),Dt();if(C=="acakt"){let re=Oe=>{let Ce=Object.keys(Oe).filter(Ae=>!a[Ae]?.u||V[Ae]);return Ce[Math.floor(Math.random()*Ce.length)]},Re=Ee(E);E.chars.slice(0,Re.n??1).forEach(Oe=>{Oe.m=re(a),Oe.w=Math.random()<.35?u[Math.floor(Math.random()*u.length)]:Oe.m=="kucing"?"@"+h[Math.floor(Math.random()*5)]:"",Oe.e=re(c),delete Oe.g,Math.random()<.5?(Oe.sp=re(t),Oe.col=t[Oe.sp].cols[0]||""):Oe.sp="polos",Oe.acc=Math.random()<.5?re(i):"polos"}),Be();return}if(C=="tpl"||C=="acak"){fi(C=="tpl"?O:oi[Math.floor(Math.random()*(oi.length-1))].id),document.querySelectorAll(".t").forEach(re=>re.setAttribute("aria-pressed",re.dataset.v==E.tpl)),E.tpl=="media"&&(R="tokoh",nt(),it());return}if(ce=C.match(/^(sp|col|acc|m|w|e)(\d)$/)){let re=E.chars[ce[2]];re[ce[1]]=O,ce[1]=="sp"&&(re.col=t[O].cols[0]||""),ce[1]=="m"&&(re.w="",delete re.g),ce[1]=="m"&&a[O].u&&!V[O]&&ue("Pasang "+a[O].n.toLowerCase()+" dulu di atas")}else if(C=="lock")j=!j;else if(C=="bg")E.bg=O;else if(C=="fit")E.fit=O;else if(C=="gerak")E.gerak=E.gerak?0:1;else if(C=="mus")E.mus=O,O&&!E.musV&&(E.musV=.6),!A&&O&&(A=!0,B(),Ke());else if(C=="addfx"){let re={s:O,t:Math.round(Math.min(ge(),E.dur-.1)*20)/20,v:.85};E.sfx.push(re),I={k:"sfx",i:E.sfx.length-1},ct(O),ue(Mn.S[O][0]+" dipasang di "+re.t.toFixed(1)+" detik")}else if(C=="addcap"){let re=Math.min(ge(),E.dur-1);E.caps.push({x:"teks baru",a:Math.round(re*10)/10,b:E.dur,px:.5,py:.12,sz:9,f:"polos",c:"#111111",s:"#ffffff",an:"diam",r:0}),I={k:"caps",i:E.caps.length-1},Ne(re+.35)}else if(C=="sel"){let re=+O;if(I?.k==X&&I.i==re)I=null;else{I={k:X,i:re};let Re=E[X][re];X=="caps"&&(ge()<Re.a||ge()>=Re.b)&&Ne(Re.a+.35),X=="sfx"&&ct(Re.s)}return St(),Dt()}else if(C=="del")E[X].splice(+O,1),I=null;else if(C=="cf")K.f=O;else if(C=="can")K.an=O;else if(C=="cgb")K.gb=!K.gb;else if(C=="rcam")Object.assign(E,{zoom:1,yaw:0,mx:0,my:0});else if(C=="rtpl")fi(E.tpl);else if(C=="ffoto")return Dn=O,n("fFoto").click();if(C=="fmed")return n("fMed").click();if(C=="faud")return B(),n("fAud").click();if(C=="xfoto")delete V[O],O=="f1"&&(U=!1),Gn(O),En();else if(C=="mic")return fe();Be(),Dt()});let Dt=()=>{let p=n("pn").scrollTop,_=[...document.querySelectorAll(".sc,.sc2")].map(C=>C.scrollLeft);it(),n("pn").scrollTop=p,document.querySelectorAll(".sc,.sc2").forEach((C,O)=>C.scrollLeft=_[O]||0)},di=p=>new Promise((_,C)=>{let O=new Image;O.onload=()=>_(O),O.onerror=()=>C(Error("gambar")),O.src=p}),ni=p=>vt.faceTex[p].image.toDataURL("image/jpeg",.7),Dn="foto",Vn=document.createElement("canvas");Vn.width=Vn.height=512;let yn=(p,_,C)=>{let O=C.im,X=Math.max(_/O.width,_/O.height)*C.z;p.save(),p.fillStyle="#888",p.fillRect(0,0,_,_),p.translate(_/2+C.x*_,_/2+C.y*_),p.rotate(C.r*Math.PI/180),p.drawImage(O,-O.width*X/2,-O.height*X/2,O.width*X,O.height*X),p.restore()},H=null;n("pn").addEventListener("pointerdown",p=>{let _=p.target.dataset?.ed;_&&(p.target.setPointerCapture(p.pointerId),H={k:_,x:p.clientX,y:p.clientY,w:p.target.clientWidth,p:{...V[_]}})}),n("pn").addEventListener("pointermove",p=>{H&&(V[H.k].x=g(H.p.x+(p.clientX-H.x)/H.w,-1.5,1.5),V[H.k].y=g(H.p.y+(p.clientY-H.y)/H.w,-1.5,1.5),Gn(H.k))});for(let p of["pointerup","pointercancel"])n("pn").addEventListener(p,()=>{H&&(H=null,En())});n("fFoto").onchange=async p=>{let _=p.target.files[0],C=Dn;if(p.target.value="",!!_)try{let O=URL.createObjectURL(_),X=await di(O),K=document.createElement("canvas"),ce=Math.min(1,720/Math.max(X.naturalWidth,X.naturalHeight));K.width=Math.round(X.naturalWidth*ce),K.height=Math.round(X.naturalHeight*ce),K.getContext("2d").drawImage(X,0,0,K.width,K.height),URL.revokeObjectURL(O),V[C]={q:V[C]?.q||"",im:K,u:K.toDataURL("image/jpeg",.82),x:0,y:0,z:1,r:0},Gn(C),C!="foto"&&Ee(E).n!==0&&!E.chars.slice(0,Ee(E).n??1).some(re=>re.m==C)&&(E.chars[C=="f2"&&Ee(E).n==2?1:0].m=C,Be()),R="tokoh",nt(),it(),n("pn").scrollTop=0,En(),ue(C=="foto"?"Foto terpasang":"Wajah terpasang, tinggal dipaskan")}catch(O){console.error(O),ue("Foto ini tidak bisa dibuka. Coba JPG atau PNG.")}},n("pf").onclick=()=>{Dn=n("pf").dataset.k,n("fFoto").click()};let oe=()=>{let p=Ee(E),_=E.chars.slice(0,p.n??1).map(O=>O.m),C=p.foto&&!V.foto?"foto":_.includes("f1")&&!V.f1?"f1":_.includes("f2")&&!V.f2?"f2":"";n("pf").hidden=!C,n("pf").dataset.k=C,n("pf").textContent=C=="foto"?"Pasang fotomu":C=="f1"?"Pasang wajahmu":"Pasang wajah ke-2"};n("fMed").onchange=async p=>{let _=p.target.files[0];if(p.target.value="",!_)return;let C=URL.createObjectURL(_);try{if(_.type.startsWith("video")){let O=document.createElement("video");O.muted=!0,O.playsInline=!0,O.preload="auto",O.src=C,await new Promise((X,K)=>{O.onloadeddata=X,O.onerror=K,setTimeout(K,15e3)}),vt.setMedia(O),E.dur=Math.round(g(O.duration||5,1,v?$e:10)*10)/10,v&&O.duration>$e+.3&&setTimeout(()=>ue("Diambil 5 detik pertama, sesuai batas WhatsApp"),2700),E.caps.forEach(X=>X.b=Math.min(X.b,E.dur)),E.mus="",B();try{let X=await l.decodeAudioData(await _.arrayBuffer());z.asli=X,E.clips=E.clips.filter(K=>K.id!="asli"),E.clips.push({id:"asli",n:"Suara asli",t:0,v:1,p:1})}catch{ue("Video terpasang, tapi suaranya tidak terbaca")}}else vt.setMedia(await di(C));Me=_.name,D=0,Be(),Dt()}catch{ue("File ini tidak bisa dibuka. Coba MP4, JPG, atau PNG.")}};async function he(p,_){let C=await B().decodeAudioData(p),O="k"+Date.now();z[O]=C,E.clips.push({id:O,n:_,t:0,v:1,p:1,o:0}),I={k:"clips",i:E.clips.length-1},A||(A=!0,Ke()),Be(),Dt()}n("fAud").onchange=async p=>{let _=p.target.files[0];if(p.target.value="",!!_)try{await he(await _.arrayBuffer(),_.name.replace(/\.\w+$/,"").slice(0,18)),ue("Audio terpasang")}catch{ue("Audio ini tidak terbaca. Coba MP3, M4A, atau WAV.")}};async function fe(){if(_e){_e.stop();return}try{let p=await navigator.mediaDevices.getUserMedia({audio:!0}),_=new MediaRecorder(p),C=[];se(),_.ondataavailable=O=>C.push(O.data),_.onstop=async()=>{p.getTracks().forEach(O=>O.stop()),_e=null,clearTimeout(_.tm);try{await he(await new Blob(C,{type:_.mimeType}).arrayBuffer(),"Rekaman")}catch{ue("Rekaman kosong, coba lagi")}Dt()},_.start(),_e=_,_.tm=setTimeout(()=>_e&&_e.stop(),1e4),Dt(),ue("Merekam, maksimal 10 detik")}catch{le=!0,Dt(),ue("Mikrofon tidak tersedia di sini. Rekam di perekam HP, lalu unggah audionya.")}}let ae=n("dlg"),We={},Le=null,st=null,Je=self.StikerApp||null,ut=async p=>{let _=new Uint8Array(await p.arrayBuffer()),C="";for(let O=0;O<_.length;O+=8190)C+=btoa(String.fromCharCode(..._.subarray(O,O+8190)));return C},ft=self.claude;ft?.use&&ft.use("downloads").then(p=>st=p).catch(()=>{}),n("save").onclick=()=>{ee||(ae.innerHTML=`<h2>Simpan stiker</h2><p class="n" style="margin:0 0 6px">Kualitas gambar</p><div class="row" style="margin-bottom:14px">${Object.entries(o).map(([p,_])=>`<button class="c" style="${p==E.mutu?"":"background:var(--pink2)"}" data-q="${p}" aria-pressed="${p==E.mutu}">${_.n}</button>`).join("")}</div><p class="n" style="margin:0 0 6px">Durasi</p><div class="row" style="margin-bottom:14px">${[[1,"5 detik"],[0,Ee(E).media?"Sampai 10 detik":"Asli, "+Ee(E).dur+" detik"]].map(([p,_])=>`<button class="c" style="${v==!!p?"":"background:var(--pink2)"}" data-d="${p}" aria-pressed="${v==!!p}">${_}</button>`).join("")}</div><p class="n" style="margin:-6px 0 14px">${Je?"Lewat aplikasi ini, stiker bersuara bisa sampai 10 detik.":E.dur>5?`WhatsApp bawaan akan memotongnya jadi 5 detik. Supaya utuh, pakai <a href="${we}">aplikasi Android studio ini</a>.`:"Muat penuh di pembuat stiker bawaan WhatsApp."}</p><div class="op">${Je?'<button class="b h" data-s="wa">Tambah ke WhatsApp<small>bersuara</small></button><button class="b" data-s="paket">Paket stikerku<small>lihat, kirim, hapus</small></button>':""}<button class="b ${Je?"":"h"}" data-s="mp4">MP4 bersuara<small>${Je?"video ke galeri":"untuk stiker WhatsApp"}</small></button><button class="b" data-s="webp">WebP bergerak<small>tanpa suara, di bawah 500 KB</small></button><button class="b" data-s="png">PNG diam<small>gambar pada posisi sekarang</small></button><button class="b" data-s="x" style="justify-content:center;background:none">Tutup</button></div>`,ae.open||ae.showModal())},ae.addEventListener("cancel",()=>{We.stop=!0}),ae.onclick=async p=>{let _=p.target.closest("[data-d]")?.dataset.d;if(_)return v=_=="1",v?Te(E):Ee(E).media||Z(E,Ee(E).dur),D=0,se(),F=null,Be(),R=="latar"&&it(),n("save").onclick();let C=p.target.closest("[data-q]")?.dataset.q;if(C){J=E.mutu=C,Be(),R=="latar"&&it(),ae.querySelectorAll("[data-q]").forEach(X=>{X.setAttribute("aria-pressed",X.dataset.q==C),X.style.cssText=X.dataset.q==C?"":"background:var(--pink2)"});return}let O=p.target.closest("[data-s]")?.dataset.s;if(O){if(O=="x"){We.stop=!0,ae.close();return}if(O=="get")return Ut();if(O=="kirim")return Ri();if(O=="paket")return _n();if(O=="kirimwa")return tn(p.target.closest("[data-p]")?.dataset.p);if(O=="buang"){let X=p.target.closest("[data-f]");return Je.hapus(X.dataset.p,X.dataset.f),_n()}if(O=="wa")return zt();if(O=="back")return n("save").onclick();pt(O)}};async function pt(p){let _=ge(),C=Ee(E),O=y(E);ee=!0,se(),We={};let X=We;ae.innerHTML='<h2>Merender stiker</h2><div class="pg"><div id="pg"></div></div><p class="n" id="pt">Biarkan halaman ini tetap terbuka.</p><button class="b" data-s="x">Batal</button>';let K=ce=>{let re=n("pg");re&&(re.style.width=ce*100+"%")};try{if(await S(),await document.fonts?.ready,p=="mp4"){let Re=await Mn.mix(O,z);Le=await Wi.mp4(O,C,Re,K,X)}else p=="webp"?Le=await Wi.webp(O,C,K,X):Le=await Wi.png(O,C,_);if(X.stop)throw Error("batal");Le.name="stiker-"+(p=="mp4","")+C.nm.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+"."+Le.ext,Le.url&&URL.revokeObjectURL(Le.url),Le.url=URL.createObjectURL(Le.blob);let ce=p=="mp4",re=Le.blob.size/1024;ae.innerHTML=`<h2>Stiker siap</h2>${ce?`<video src="${Le.url}" controls playsinline loop></video>`:`<img src="${Le.url}" alt="Hasil stiker">`}<button class="b h" style="width:100%" data-s="get">Simpan (${re>1024?(re/1024).toFixed(1)+" MB":Math.round(re)+" KB"})</button>${yt()?'<button class="b k" style="width:100%;margin-top:8px" data-s="kirim">Bagikan ke WhatsApp atau aplikasi lain</button>':""}<p class="n" id="gm">${Le.ext=="webm"?"Browser ini hanya bisa membuat WebM. Buka studio di Chrome atau Safari terbaru untuk MP4.":Le.kind=="opus"?"Suara di file ini memakai format Opus. Kalau di WhatsApp tidak berbunyi, buka studio lewat Chrome di Android atau Safari di iPhone.":""}</p>${ce&&O.dur>5?`<p class="n">Stiker ini ${O.dur} detik. Di pembuat stiker bawaan WhatsApp hanya 5 detik pertama yang terpakai. Supaya utuh, buat stikernya lewat <a href="${we}">aplikasi Android studio ini</a>.</p>`:ce?"<ol><li>Pastikan videonya ada di galeri. Di iPhone, pilih Simpan Video.</li><li>Di WhatsApp, buka chat, buka panel stiker, lalu pilih Buat stiker.</li><li>Pilih video ini, ketuk ikon audio, lalu pakai suara asli video.</li><li>Kirim. Penerima mengetuk ikon speaker untuk mendengarnya.</li></ol>":p=="webp"?'<p class="n">WebP dipasang lewat aplikasi pembuat paket stiker. Untuk stiker bersuara, pakai MP4.</p>':""}<button class="b" data-s="back">Format lain</button>`}catch(ce){ce.message=="batal"||X.stop||(console.error(ce),ae.innerHTML=`<h2>Belum berhasil</h2><p class="n">${T(ce.message||ce)}</p><button class="b k" data-s="back">Coba format lain</button>`)}ee=!1,me=0,D=_,ve()}let It="";self.hasilWA=(p,_)=>{let C=n("gm"),O=p=="ok"?"Paket sudah ada di WhatsApp. Buka panel stiker untuk memakainya.":_?"WhatsApp menolak paketnya: "+_:"Belum jadi ditambahkan. Ketuk Buka WhatsApp untuk mencoba lagi.";C&&ae.open?C.textContent=O:ue(O)};async function zt(){let p=Ee(E),_=y(E);_.dur=Math.min(9.9,_.dur),ee=!0,se(),We={};let C=We,O=ge();ae.innerHTML='<h2>Membuat stiker</h2><div class="pg"><div id="pg"></div></div><p class="n">Biarkan aplikasi tetap terbuka.</p><button class="b" data-s="x">Batal</button>';let X=K=>{let ce=n("pg");ce&&(ce.style.width=K*100+"%")};try{if(!await Wi.bisaOpus())throw Error("Android System WebView di HP ini terlalu lama. Perbarui lewat Play Store, lalu buka lagi aplikasinya.");await S();let K=await Wi.webp(_,p,Ce=>X(Ce*.9),C,48e4),ce=await Mn.mix(_,z),re=await Wi.opus(ce),Re=await Wi.ikon(_,p,(p.th||_.dur/2)/(_.w||1));if(C.stop)throw Error("batal");X(1);let Oe=JSON.parse(Je.tambah(p.nm,await ut(K.blob),await ut(re.blob),await ut(Re)));if(Oe.galat)throw Error(Oe.galat);It=Oe.paket,Le?.url&&URL.revokeObjectURL(Le.url),Le={blob:K.blob,ext:"webp",url:URL.createObjectURL(K.blob)},ae.innerHTML=`<h2>Stiker masuk paket</h2><img src="${Le.url}" alt="Hasil stiker"><button class="b h" style="width:100%" data-s="kirimwa">Buka WhatsApp</button><p class="n" id="gm">Setujui penambahan paket di WhatsApp. Suaranya diputar saat stikernya diketuk.</p><div class="row"><button class="b" style="background:var(--pink2)" data-s="paket">Paket stikerku</button><button class="b" data-s="x">Tutup</button></div>`,tn(Oe.paket)}catch(K){K.message=="batal"||C.stop||(console.error(K),ae.innerHTML=`<h2>Belum berhasil</h2><p class="n">${T(K.message||K)}</p><button class="b k" data-s="back">Kembali</button>`)}ee=!1,me=0,D=O,ve()}let Ct=()=>new File([Le.blob],Le.name,{type:Le.blob.type}),yt=()=>{if(Je)return!0;try{return!self.claude&&!!navigator.canShare?.({files:[Ct()]})}catch{return!1}};async function Ri(){if(Je){let p=Je.bagikan(Le.name,Le.blob.type,await ut(Le.blob));p!="ok"&&(n("gm").textContent="Belum bisa dibagikan: "+p);return}try{await navigator.share({files:[Ct()]})}catch(p){p.name!="AbortError"&&(n("gm").textContent="Belum bisa dibagikan dari browser ini. Simpan dulu, lalu kirim dari galeri.")}}async function Ut(){let p=n("gm");if(Je){try{let _=Je.unduh(Le.name,Le.blob.type,await ut(Le.blob));p.textContent=_=="ok"?"Tersimpan di galeri, folder Studio Stiker.":"Belum bisa menyimpan: "+_}catch(_){p.textContent="Belum bisa menyimpan: "+_.message}return}if(!st){let _=document.createElement("a");_.href=Le.url,_.download=Le.name,_.click(),p.textContent="Tersimpan di folder unduhan. Di iPhone, tekan Bagikan lalu Simpan Video supaya masuk galeri.";return}try{await st.save({filename:Le.name,data:Le.blob}),p.textContent="Tersimpan sebagai "+Le.name}catch(_){p.textContent=_?.code=="declined"?"Penyimpanan dibatalkan. Ketuk lagi kalau mau menyimpan.":_?.code=="rate_limited"?"Tunggu sebentar, lalu ketuk lagi.":_?.code=="host_unavailable"?"Aplikasi ini belum bisa menyimpan file. Buka studio ini lewat browser di HP, lalu simpan dari sana.":"Belum bisa menyimpan di sini. Coba buka studio ini lewat browser."}}let an=[],Hn=!1,ii=new Image;ii.src="t.webp";let Kt=(p,_)=>p.foto&&V.foto||_.chars.slice(0,p.n??1).some(C=>a[C.m].u&&V[C.m])||U&&V.f1&&(p.n??1);async function d(){Hn=!0,await ii.decode?.().catch(()=>{});let p=document.createElement("canvas");p.width=p.height=240;let _=ii.naturalWidth>100;for(let C of an){let O=zn(qe(C.id));if(C.q=!_||Kt(C,O),!C.q){let X=oi.indexOf(C),K=document.createElement("canvas");K.width=K.height=200,K.getContext("2d").drawImage(ii,X%8*200,Math.floor(X/8)*200,200,200,0,0,200,200),w(C,K)}}for(an=an.filter(C=>C.q);an.length;){if(ee||De){await new Promise(K=>setTimeout(K,12));continue}let C=an.shift(),O=document.createElement("canvas");O.width=O.height=200;let X=O.getContext("2d");De=!0;try{await vt.shot({...zn(qe(C.id)),mutu:"sedang"},C,C.th,p),X.drawImage(p,0,0,200,200)}catch(K){console.error(K)}De=!1,Ie="",w(C,O),await new Promise(K=>setTimeout(K,20))}Hn=!1}let w=(p,_)=>{Lt[p.id]=_;let C=document.querySelector(`[data-th="${p.id}"]`);C&&(C.done=0,Bt())},f=0;async function S(p){let _=new Set(E.caps.map(X=>X.f)),C={meme:"Anton",komik:"Luckiest+Guy",tangan:"Gaegu:wght@700",gelembung:"Rubik+Bubbles",ketik:"Courier+Prime:wght@700"},O=Object.keys(C).filter(X=>(p||_.has(X))&&!S[X]);if(O.length)for(let X of O){S[X]=1;let K=document.createElement("link");K.rel="stylesheet",K.href="https://fonts.googleapis.com/css2?family="+C[X]+"&display=swap",document.head.append(K),await new Promise(re=>{K.onload=K.onerror=re,setTimeout(re,4e3)});let ce=r[X];await document.fonts?.load(`${ce[1]} 40px ${ce[2]}`).catch(()=>{}),Ye++}}async function N(p){let _=p?.st,C={};try{C=JSON.parse(localStorage.getItem(P))||{}}catch{}j=!!C.lock,J=o[C.mutu]?C.mutu:"sedang",U=!!C.utama,v=self.StikerApp?!1:C.pas5!==!1,_=_||C.st,E=_&&oi.some(O=>O.id==_.tpl)?{...qe(_.tpl),..._}:qe("jepret"),Te(E),E.clips=(E.clips||[]).filter(O=>z[O.id]),E.sfx=E.sfx.filter(O=>Mn.S[O.s]),E.chars.forEach(O=>{t[O.sp]||(O.sp="polos"),m(O)}),s[E.bg]||(E.bg="putih"),o[E.mutu]||(E.mutu=J),q=Mn.MU[E.mus]?.[1]||q,nt(),it(),Ke(),Be();try{vt.init(),await vt.load(E)}catch(O){throw n("wr").innerHTML='<p style="padding:20px;background:#fff;border-radius:12px">Gambar belum bisa dimuat. Muat ulang halaman, atau buka lewat Chrome atau Safari terbaru.</p>',O}for(let O of["foto","f1","f2"]){let X=C.ph?.[O];if(X?.u)try{let K=await di(X.u);V[O]={...X,im:K}}catch{}}for(let O in V)Gn(O);it(),S(),Xe=!0,requestAnimationFrame(lt),En()}self.claude?.hot?.snapshot?.(()=>({st:{...E,clips:[]}})),self.claude?.hot?.ready?self.claude.hot.ready(N):N(self.claude?.hot?.data),addEventListener("keydown",p=>{p.target.matches("input,textarea")||ae.open||(p.code=="Space"&&p.target==document.body&&(p.preventDefault(),n("pl").click()),(p.ctrlKey||p.metaKey)&&p.key=="z"&&(p.preventDefault(),n(p.shiftKey?"redo":"undo").click()))}),self.__st={get st(){return E},clips:z,ph:V}}

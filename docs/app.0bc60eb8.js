var Tu=0,ac=1,Eu=2;var Nh=0,Oh=1,Au=2,yi=3,Fi=0,Tn=1,_i=2;var Di=0,ks=1,aa=2,oc=3,lc=4,Cu=5,qi=100,Ru=101,Pu=102,cc=103,hc=104,ku=200,Lu=201,Iu=202,Uu=203,zo=204,Vo=205,Du=206,Nu=207,Ou=208,Fu=209,Bu=210,zu=211,Vu=212,Gu=213,Hu=214,Wu=0,Xu=1,qu=2,oa=3,$u=4,Yu=5,ju=6,Zu=7,Rl=0,Ju=1,Ku=2,Ni=0,Qu=1,ef=2,tf=3,nf=4,sf=5,rf=6;var Fh=300,Us=301,Ds=302,Go=303,Ho=304,za=306,$n=1e3,Xn=1001,Wo=1002,un=1003,uc=1004;var so=1005;var Dn=1006,af=1007;var cr=1008;var Oi=1009,of=1010,lf=1011,Pl=1012,Bh=1013,Ii=1014,Ui=1015,hr=1016,zh=1017,Vh=1018,Yi=1020,cf=1021,qn=1023,hf=1024,uf=1025,ji=1026,Ns=1027,ff=1028,Gh=1029,df=1030,Hh=1031,Wh=1033,ro=33776,ao=33777,oo=33778,lo=33779,fc=35840,dc=35841,pc=35842,mc=35843,Xh=36196,gc=37492,yc=37496,_c=37808,xc=37809,vc=37810,bc=37811,Mc=37812,Sc=37813,wc=37814,Tc=37815,Ec=37816,Ac=37817,Cc=37818,Rc=37819,Pc=37820,kc=37821,co=36492,Lc=36494,Ic=36495,pf=36283,Uc=36284,Dc=36285,Nc=36286;var la=2300,ca=2301,ho=2302,Oc=2400,Fc=2401,Bc=2402;var qh=3e3,Zi=3001,mf=3200,gf=3201,kl=0,yf=1,Nn="",Wt="srgb",vi="srgb-linear",Ll="display-p3",Va="display-p3-linear",ha="linear",Ot="srgb",ua="rec709",fa="p3";var hs=7680;var zc=519,_f=512,xf=513,vf=514,$h=515,bf=516,Mf=517,Sf=518,wf=519,Vc=35044;var Gc="300 es",Xo=1035,xi=2e3,da=2001,Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,qo=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function an(n,e,t){return Math.max(e,Math.min(t,n))}function Tf(n,e){return(n%e+e)%e}function fo(n,e,t){return(1-t)*n+t*e}function Hc(n){return(n&n-1)===0&&n!==0}function $o(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var De=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class n{constructor(e,t,i,s,r,a,o,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,h)}set(e,t,i,s,r,a,o,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],u=i[4],p=i[7],m=i[2],g=i[5],S=i[8],C=s[0],x=s[3],y=s[6],w=s[1],A=s[4],R=s[7],O=s[2],z=s[5],G=s[8];return r[0]=a*C+o*w+c*O,r[3]=a*x+o*A+c*z,r[6]=a*y+o*R+c*G,r[1]=h*C+u*w+p*O,r[4]=h*x+u*A+p*z,r[7]=h*y+u*R+p*G,r[2]=m*C+g*w+S*O,r[5]=m*x+g*A+S*z,r[8]=m*y+g*R+S*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-i*r*u+i*o*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],p=u*a-o*h,m=o*c-u*r,g=h*r-a*c,S=t*p+i*m+s*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/S;return e[0]=p*C,e[1]=(s*h-u*i)*C,e[2]=(o*i-s*a)*C,e[3]=m*C,e[4]=(u*t-s*c)*C,e[5]=(s*r-o*t)*C,e[6]=g*C,e[7]=(i*c-h*t)*C,e[8]=(a*t-i*r)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(po.makeScale(e,t)),this}rotate(e){return this.premultiply(po.makeRotation(-e)),this}translate(e,t){return this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},po=new bt;function Yh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ef(){let n=ur("canvas");return n.style.display="block",n}var Wc={};function sr(n){n in Wc||(Wc[n]=!0,console.warn(n))}var Xc=new bt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qc=new bt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ir={[vi]:{transfer:ha,primaries:ua,toReference:n=>n,fromReference:n=>n},[Wt]:{transfer:Ot,primaries:ua,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Va]:{transfer:ha,primaries:fa,toReference:n=>n.applyMatrix3(qc),fromReference:n=>n.applyMatrix3(Xc)},[Ll]:{transfer:Ot,primaries:fa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(qc),fromReference:n=>n.applyMatrix3(Xc).convertLinearToSRGB()}},Af=new Set([vi,Va]),Pt={enabled:!0,_workingColorSpace:vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Af.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Ir[e].toReference,s=Ir[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Ir[n].primaries},getTransfer:function(n){return n===Nn?ha:Ir[n].transfer}};function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var us,pa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{us===void 0&&(us=ur("canvas")),us.width=e.width,us.height=e.height;let i=us.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=us}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cf=0,ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Hs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(go(s[a].image)):r.push(go(s[a]))}else r=go(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function go(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rf=0,Rn=class n extends Bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xn,s=Xn,r=Dn,a=cr,o=qn,c=Oi,h=n.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Hs(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Zi?Wt:Nn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Wt?Zi:qh}set encoding(e){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Zi?Wt:Nn}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Fh;Rn.DEFAULT_ANISOTROPY=1;var Xt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],u=c[4],p=c[8],m=c[1],g=c[5],S=c[9],C=c[2],x=c[6],y=c[10];if(Math.abs(u-m)<.01&&Math.abs(p-C)<.01&&Math.abs(S-x)<.01){if(Math.abs(u+m)<.1&&Math.abs(p+C)<.1&&Math.abs(S+x)<.1&&Math.abs(h+g+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(h+1)/2,R=(g+1)/2,O=(y+1)/2,z=(u+m)/4,G=(p+C)/4,Q=(S+x)/4;return A>R&&A>O?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=z/i,r=G/i):R>O?R<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),i=z/s,r=Q/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=G/r,s=Q/r),this.set(i,s,r,t),this}let w=Math.sqrt((x-S)*(x-S)+(p-C)*(p-C)+(m-u)*(m-u));return Math.abs(w)<.001&&(w=1),this.x=(x-S)/w,this.y=(p-C)/w,this.z=(m-u)/w,this.w=Math.acos((h+g+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends Bi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Zi?Wt:Nn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ma(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Yo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ga=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jo=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],h=i[s+1],u=i[s+2],p=i[s+3],m=r[a+0],g=r[a+1],S=r[a+2],C=r[a+3];if(o===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=p;return}if(o===1){e[t+0]=m,e[t+1]=g,e[t+2]=S,e[t+3]=C;return}if(p!==C||c!==m||h!==g||u!==S){let x=1-o,y=c*m+h*g+u*S+p*C,w=y>=0?1:-1,A=1-y*y;if(A>Number.EPSILON){let O=Math.sqrt(A),z=Math.atan2(O,y*w);x=Math.sin(x*z)/O,o=Math.sin(o*z)/O}let R=o*w;if(c=c*x+m*R,h=h*x+g*R,u=u*x+S*R,p=p*x+C*R,x===1-o){let O=1/Math.sqrt(c*c+h*h+u*u+p*p);c*=O,h*=O,u*=O,p*=O}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],h=i[s+2],u=i[s+3],p=r[a],m=r[a+1],g=r[a+2],S=r[a+3];return e[t]=o*S+u*p+c*g-h*m,e[t+1]=c*S+u*m+h*p-o*g,e[t+2]=h*S+u*g+o*m-c*p,e[t+3]=u*S-o*p-c*m-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(i/2),u=o(s/2),p=o(r/2),m=c(i/2),g=c(s/2),S=c(r/2);switch(a){case"XYZ":this._x=m*u*p+h*g*S,this._y=h*g*p-m*u*S,this._z=h*u*S+m*g*p,this._w=h*u*p-m*g*S;break;case"YXZ":this._x=m*u*p+h*g*S,this._y=h*g*p-m*u*S,this._z=h*u*S-m*g*p,this._w=h*u*p+m*g*S;break;case"ZXY":this._x=m*u*p-h*g*S,this._y=h*g*p+m*u*S,this._z=h*u*S+m*g*p,this._w=h*u*p-m*g*S;break;case"ZYX":this._x=m*u*p-h*g*S,this._y=h*g*p+m*u*S,this._z=h*u*S-m*g*p,this._w=h*u*p+m*g*S;break;case"YZX":this._x=m*u*p+h*g*S,this._y=h*g*p+m*u*S,this._z=h*u*S-m*g*p,this._w=h*u*p-m*g*S;break;case"XZY":this._x=m*u*p-h*g*S,this._y=h*g*p-m*u*S,this._z=h*u*S+m*g*p,this._w=h*u*p+m*g*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],u=t[6],p=t[10],m=i+o+p;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(u-c)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(i>o&&i>p){let g=2*Math.sqrt(1+i-o-p);this._w=(u-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(o>p){let g=2*Math.sqrt(1+o-i-p);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+p-i-o);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-i*h,this._z=r*u+a*h+i*c-s*o,this._w=a*u-i*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let g=1-t;return this._w=g*a+t*this._w,this._x=g*i+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,o),p=Math.sin((1-t)*u)/h,m=Math.sin(t*u)/h;return this._w=a*p+this._w*m,this._x=i*p+this._x*m,this._y=s*p+this._y*m,this._z=r*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},se=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*i),u=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+c*h+a*p-o*u,this.y=i+c*u+o*h-r*p,this.z=s+c*p+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new se,$c=new zi,Mi=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ur.copy(i.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),Dr.subVectors(this.max,Ks),fs.subVectors(e.a,Ks),ds.subVectors(e.b,Ks),ps.subVectors(e.c,Ks),Ci.subVectors(ds,fs),Ri.subVectors(ps,ds),Vi.subVectors(fs,ps);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Vi.z,Vi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Vi.z,0,-Vi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Vi.y,Vi.x,0];return!_o(t,fs,ds,ps,Dr)||(t=[1,0,0,0,1,0,0,0,1],!_o(t,fs,ds,ps,Dr))?!1:(Nr.crossVectors(Ci,Ri),t=[Nr.x,Nr.y,Nr.z],_o(t,fs,ds,ps,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fi=[new se,new se,new se,new se,new se,new se,new se,new se],Vn=new se,Ur=new Mi,fs=new se,ds=new se,ps=new se,Ci=new se,Ri=new se,Vi=new se,Ks=new se,Dr=new se,Nr=new se,Gi=new se;function _o(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Gi.fromArray(n,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=e.dot(Gi),h=t.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var Pf=new Mi,Qs=new se,xo=new se,Ji=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(xo)),this.expandByPoint(Qs.copy(e.center).sub(xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new se,vo=new se,Or=new se,Pi=new se,bo=new se,Fr=new se,Mo=new se,Zo=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vo.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Or),o=Pi.dot(this.direction),c=-Pi.dot(Or),h=Pi.lengthSq(),u=Math.abs(1-a*a),p,m,g,S;if(u>0)if(p=a*c-o,m=a*o-c,S=r*u,p>=0)if(m>=-S)if(m<=S){let C=1/u;p*=C,m*=C,g=p*(p+a*m+2*o)+m*(a*p+m+2*c)+h}else m=r,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*c)+h;else m=-r,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*c)+h;else m<=-S?(p=Math.max(0,-(-a*r+o)),m=p>0?-r:Math.min(Math.max(-r,-c),r),g=-p*p+m*(m+2*c)+h):m<=S?(p=0,m=Math.min(Math.max(-r,-c),r),g=m*(m+2*c)+h):(p=Math.max(0,-(a*r+o)),m=p>0?r:Math.min(Math.max(-r,-c),r),g=-p*p+m*(m+2*c)+h);else m=a>0?-r:r,p=Math.max(0,-(a*m+o)),g=-p*p+m*(m+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(vo).addScaledVector(Or,m),g}intersectSphere(e,t){di.subVectors(e.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,m=this.origin;return h>=0?(i=(e.min.x-m.x)*h,s=(e.max.x-m.x)*h):(i=(e.max.x-m.x)*h,s=(e.min.x-m.x)*h),u>=0?(r=(e.min.y-m.y)*u,a=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,a=(e.min.y-m.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-m.z)*p,c=(e.max.z-m.z)*p):(o=(e.max.z-m.z)*p,c=(e.min.z-m.z)*p),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,s,r){bo.subVectors(t,e),Fr.subVectors(i,e),Mo.crossVectors(bo,Fr);let a=this.direction.dot(Mo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pi.subVectors(this.origin,e);let c=o*this.direction.dot(Fr.crossVectors(Pi,Fr));if(c<0)return null;let h=o*this.direction.dot(bo.cross(Pi));if(h<0||c+h>a)return null;let u=-o*Pi.dot(Mo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class n{constructor(e,t,i,s,r,a,o,c,h,u,p,m,g,S,C,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,h,u,p,m,g,S,C,x)}set(e,t,i,s,r,a,o,c,h,u,p,m,g,S,C,x){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=c,y[2]=h,y[6]=u,y[10]=p,y[14]=m,y[3]=g,y[7]=S,y[11]=C,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let m=a*u,g=a*p,S=o*u,C=o*p;t[0]=c*u,t[4]=-c*p,t[8]=h,t[1]=g+S*h,t[5]=m-C*h,t[9]=-o*c,t[2]=C-m*h,t[6]=S+g*h,t[10]=a*c}else if(e.order==="YXZ"){let m=c*u,g=c*p,S=h*u,C=h*p;t[0]=m+C*o,t[4]=S*o-g,t[8]=a*h,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=g*o-S,t[6]=C+m*o,t[10]=a*c}else if(e.order==="ZXY"){let m=c*u,g=c*p,S=h*u,C=h*p;t[0]=m-C*o,t[4]=-a*p,t[8]=S+g*o,t[1]=g+S*o,t[5]=a*u,t[9]=C-m*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let m=a*u,g=a*p,S=o*u,C=o*p;t[0]=c*u,t[4]=S*h-g,t[8]=m*h+C,t[1]=c*p,t[5]=C*h+m,t[9]=g*h-S,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let m=a*c,g=a*h,S=o*c,C=o*h;t[0]=c*u,t[4]=C-m*p,t[8]=S*p+g,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=g*p+S,t[10]=m-C*p}else if(e.order==="XZY"){let m=a*c,g=a*h,S=o*c,C=o*h;t[0]=c*u,t[4]=-p,t[8]=h*u,t[1]=m*p+C,t[5]=a*u,t[9]=g*p-S,t[2]=S*p-g,t[6]=o*u,t[10]=C*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kf,e,Lf)}lookAt(e,t,i){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),ki.crossVectors(i,An),ki.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),ki.crossVectors(i,An)),ki.normalize(),Br.crossVectors(An,ki),s[0]=ki.x,s[4]=Br.x,s[8]=An.x,s[1]=ki.y,s[5]=Br.y,s[9]=An.y,s[2]=ki.z,s[6]=Br.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],u=i[1],p=i[5],m=i[9],g=i[13],S=i[2],C=i[6],x=i[10],y=i[14],w=i[3],A=i[7],R=i[11],O=i[15],z=s[0],G=s[4],Q=s[8],D=s[12],_=s[1],j=s[5],Z=s[9],de=s[13],l=s[2],L=s[6],N=s[10],q=s[14],P=s[3],v=s[7],T=s[11],I=s[15];return r[0]=a*z+o*_+c*l+h*P,r[4]=a*G+o*j+c*L+h*v,r[8]=a*Q+o*Z+c*N+h*T,r[12]=a*D+o*de+c*q+h*I,r[1]=u*z+p*_+m*l+g*P,r[5]=u*G+p*j+m*L+g*v,r[9]=u*Q+p*Z+m*N+g*T,r[13]=u*D+p*de+m*q+g*I,r[2]=S*z+C*_+x*l+y*P,r[6]=S*G+C*j+x*L+y*v,r[10]=S*Q+C*Z+x*N+y*T,r[14]=S*D+C*de+x*q+y*I,r[3]=w*z+A*_+R*l+O*P,r[7]=w*G+A*j+R*L+O*v,r[11]=w*Q+A*Z+R*N+O*T,r[15]=w*D+A*de+R*q+O*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],u=e[2],p=e[6],m=e[10],g=e[14],S=e[3],C=e[7],x=e[11],y=e[15];return S*(+r*c*p-s*h*p-r*o*m+i*h*m+s*o*g-i*c*g)+C*(+t*c*g-t*h*m+r*a*m-s*a*g+s*h*u-r*c*u)+x*(+t*h*p-t*o*g-r*a*p+i*a*g+r*o*u-i*h*u)+y*(-s*o*u-t*c*p+t*o*m+s*a*p-i*a*m+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],p=e[9],m=e[10],g=e[11],S=e[12],C=e[13],x=e[14],y=e[15],w=p*x*h-C*m*h+C*c*g-o*x*g-p*c*y+o*m*y,A=S*m*h-u*x*h-S*c*g+a*x*g+u*c*y-a*m*y,R=u*C*h-S*p*h+S*o*g-a*C*g-u*o*y+a*p*y,O=S*p*c-u*C*c-S*o*m+a*C*m+u*o*x-a*p*x,z=t*w+i*A+s*R+r*O;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return e[0]=w*G,e[1]=(C*m*r-p*x*r-C*s*g+i*x*g+p*s*y-i*m*y)*G,e[2]=(o*x*r-C*c*r+C*s*h-i*x*h-o*s*y+i*c*y)*G,e[3]=(p*c*r-o*m*r-p*s*h+i*m*h+o*s*g-i*c*g)*G,e[4]=A*G,e[5]=(u*x*r-S*m*r+S*s*g-t*x*g-u*s*y+t*m*y)*G,e[6]=(S*c*r-a*x*r-S*s*h+t*x*h+a*s*y-t*c*y)*G,e[7]=(a*m*r-u*c*r+u*s*h-t*m*h-a*s*g+t*c*g)*G,e[8]=R*G,e[9]=(S*p*r-u*C*r-S*i*g+t*C*g+u*i*y-t*p*y)*G,e[10]=(a*C*r-S*o*r+S*i*h-t*C*h-a*i*y+t*o*y)*G,e[11]=(u*o*r-a*p*r-u*i*h+t*p*h+a*i*g-t*o*g)*G,e[12]=O*G,e[13]=(u*C*s-S*p*s+S*i*m-t*C*m-u*i*x+t*p*x)*G,e[14]=(S*o*s-a*C*s-S*i*c+t*C*c+a*i*x-t*o*x)*G,e[15]=(a*p*s-u*o*s+u*i*c-t*p*c-a*i*m+t*o*m)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+i,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,u=a+a,p=o+o,m=r*h,g=r*u,S=r*p,C=a*u,x=a*p,y=o*p,w=c*h,A=c*u,R=c*p,O=i.x,z=i.y,G=i.z;return s[0]=(1-(C+y))*O,s[1]=(g+R)*O,s[2]=(S-A)*O,s[3]=0,s[4]=(g-R)*z,s[5]=(1-(m+y))*z,s[6]=(x+w)*z,s[7]=0,s[8]=(S+A)*G,s[9]=(x-w)*G,s[10]=(1-(m+C))*G,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),a=ms.set(s[4],s[5],s[6]).length(),o=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let h=1/r,u=1/a,p=1/o;return Gn.elements[0]*=h,Gn.elements[1]*=h,Gn.elements[2]*=h,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=p,Gn.elements[9]*=p,Gn.elements[10]*=p,t.setFromRotationMatrix(Gn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=xi){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s),g,S;if(o===xi)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===da)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=xi){let c=this.elements,h=1/(t-e),u=1/(i-s),p=1/(a-r),m=(t+e)*h,g=(i+s)*u,S,C;if(o===xi)S=(a+r)*p,C=-2*p;else if(o===da)S=r*p,C=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=C,c[14]=-S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ms=new se,Gn=new $t,kf=new se(0,0,0),Lf=new se(1,1,1),ki=new se,Br=new se,An=new se,Yc=new $t,jc=new zi,ya=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],p=s[2],m=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ya.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},If=0,Zc=new se,gs=new zi,pi=new $t,zr=new se,er=new se,Uf=new se,Df=new zi,Jc=new se(1,0,0),Kc=new se(0,1,0),Qc=new se(0,0,1),Nf={type:"added"},Of={type:"removed"},fn=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new se,t=new ya,i=new zi,s=new se(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new bt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zr.copy(e):zr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(er,zr,this.up):pi.lookAt(zr,er,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(pi),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Nf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Of)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let p=c[h];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),u=a(e.images),p=a(e.shapes),m=a(e.skeletons),g=a(e.animations),S=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),g.length>0&&(i.animations=g),S.length>0&&(i.nodes=S)}return i.object=s,i;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};fn.DEFAULT_UP=new se(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new se,mi=new se,So=new se,gi=new se,ys=new se,_s=new se,eh=new se,wo=new se,To=new se,Eo=new se,Vr=!1,As=class n{constructor(e=new se,t=new se,i=new se){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hn.subVectors(s,t),mi.subVectors(i,t),So.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(mi),c=Hn.dot(So),h=mi.dot(mi),u=mi.dot(So),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let m=1/p,g=(h*c-o*u)*m,S=(a*u-o*c)*m;return r.set(1-g-S,S,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getUV(e,t,i,s,r,a,o,c){return Vr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vr=!0),this.getInterpolation(e,t,i,s,r,a,o,c)}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(a,gi.y),c.addScaledVector(o,gi.z),c)}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),mi.subVectors(e,t),Hn.cross(mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Hn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Vr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vr=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),_s.subVectors(r,i),wo.subVectors(e,i);let c=ys.dot(wo),h=_s.dot(wo);if(c<=0&&h<=0)return t.copy(i);To.subVectors(e,s);let u=ys.dot(To),p=_s.dot(To);if(u>=0&&p<=u)return t.copy(s);let m=c*p-u*h;if(m<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(ys,a);Eo.subVectors(e,r);let g=ys.dot(Eo),S=_s.dot(Eo);if(S>=0&&g<=S)return t.copy(r);let C=g*h-c*S;if(C<=0&&h>=0&&S<=0)return o=h/(h-S),t.copy(i).addScaledVector(_s,o);let x=u*S-g*p;if(x<=0&&p-u>=0&&g-S>=0)return eh.subVectors(r,s),o=(p-u)/(p-u+(g-S)),t.copy(s).addScaledVector(eh,o);let y=1/(x+C+m);return a=C*y,o=m*y,t.copy(i).addScaledVector(ys,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Ao(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Pt.workingColorSpace){if(e=Tf(e,1),t=an(t,0,1),i=an(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ao(a,r,e+1/3),this.g=Ao(a,r,e),this.b=Ao(a,r,e-1/3)}return Pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=jh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Pt.fromWorkingColorSpace(yn.copy(this),e),Math.round(an(yn.r*255,0,255))*65536+Math.round(an(yn.g*255,0,255))*256+Math.round(an(yn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(yn.copy(this),t);let i=yn.r,s=yn.g,r=yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let p=a-o;switch(h=u<=.5?p/(a+o):p/(2-a-o),a){case i:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-i)/p+2;break;case r:c=(i-s)/p+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Wt){Pt.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,s=yn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Gr);let i=fo(Li.h,Gr.h,t),s=fo(Li.s,Gr.s,t),r=fo(Li.l,Gr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ke;Ke.NAMES=jh;var Ff=0,Si=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=ks,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vo,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zo&&(i.blendSrc=this.blendSrc),this.blendDst!==Vo&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==oa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zt=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new se,Hr=new De,_n=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vc&&(e.usage=this.usage),e}};var xa=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var va=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Bf=0,Un=new $t,Co=new fn,xs=new se,Cn=new Mi,tr=new Mi,rn=new se,dn=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?va:xa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new bt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Et(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new se,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Cn.min,tr.min),Cn.expandByPoint(rn),rn.addVectors(Cn.max,tr.max),Cn.expandByPoint(rn)):(Cn.expandByPoint(tr.min),Cn.expandByPoint(tr.max))}Cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)rn.fromBufferAttribute(o,h),c&&(xs.fromBufferAttribute(e,h),rn.add(xs)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,h=[],u=[];for(let _=0;_<o;_++)h[_]=new se,u[_]=new se;let p=new se,m=new se,g=new se,S=new De,C=new De,x=new De,y=new se,w=new se;function A(_,j,Z){p.fromArray(s,_*3),m.fromArray(s,j*3),g.fromArray(s,Z*3),S.fromArray(a,_*2),C.fromArray(a,j*2),x.fromArray(a,Z*2),m.sub(p),g.sub(p),C.sub(S),x.sub(S);let de=1/(C.x*x.y-x.x*C.y);isFinite(de)&&(y.copy(m).multiplyScalar(x.y).addScaledVector(g,-C.y).multiplyScalar(de),w.copy(g).multiplyScalar(C.x).addScaledVector(m,-x.x).multiplyScalar(de),h[_].add(y),h[j].add(y),h[Z].add(y),u[_].add(w),u[j].add(w),u[Z].add(w))}let R=this.groups;R.length===0&&(R=[{start:0,count:i.length}]);for(let _=0,j=R.length;_<j;++_){let Z=R[_],de=Z.start,l=Z.count;for(let L=de,N=de+l;L<N;L+=3)A(i[L+0],i[L+1],i[L+2])}let O=new se,z=new se,G=new se,Q=new se;function D(_){G.fromArray(r,_*3),Q.copy(G);let j=h[_];O.copy(j),O.sub(G.multiplyScalar(G.dot(j))).normalize(),z.crossVectors(Q,j);let de=z.dot(u[_])<0?-1:1;c[_*4]=O.x,c[_*4+1]=O.y,c[_*4+2]=O.z,c[_*4+3]=de}for(let _=0,j=R.length;_<j;++_){let Z=R[_],de=Z.start,l=Z.count;for(let L=de,N=de+l;L<N;L+=3)D(i[L+0]),D(i[L+1]),D(i[L+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,g=i.count;m<g;m++)i.setXYZ(m,0,0,0);let s=new se,r=new se,a=new se,o=new se,c=new se,h=new se,u=new se,p=new se;if(e)for(let m=0,g=e.count;m<g;m+=3){let S=e.getX(m+0),C=e.getX(m+1),x=e.getX(m+2);s.fromBufferAttribute(t,S),r.fromBufferAttribute(t,C),a.fromBufferAttribute(t,x),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(i,S),c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,x),o.add(u),c.add(u),h.add(u),i.setXYZ(S,o.x,o.y,o.z),i.setXYZ(C,c.x,c.y,c.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let m=0,g=t.count;m<g;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,c){let h=o.array,u=o.itemSize,p=o.normalized,m=new h.constructor(c.length*u),g=0,S=0;for(let C=0,x=c.length;C<x;C++){o.isInterleavedBufferAttribute?g=c[C]*o.data.stride+o.offset:g=c[C]*u;for(let y=0;y<u;y++)m[S++]=h[g++]}return new _n(m,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=e(c,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,p=h.length;u<p;u++){let m=h[u],g=e(m,i);c.push(g)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let p=0,m=h.length;p<m;p++){let g=h[p];u.push(g.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],p=r[h];for(let m=0,g=p.length;m<g;m++)u.push(p[m].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new $t,Hi=new Zo,Wr=new Ji,nh=new se,vs=new se,bs=new se,Ms=new se,Ro=new se,Xr=new se,qr=new De,$r=new De,Yr=new De,ih=new se,sh=new se,rh=new se,jr=new se,Zr=new se,Gt=class extends fn{constructor(e=new dn,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=o[c],p=r[c];u!==0&&(Ro.fromBufferAttribute(p,e),a?Xr.addScaledVector(Ro,u):Xr.addScaledVector(Ro.sub(t),u))}t.add(Xr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(Wr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Wr,nh)===null||Hi.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(th),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,m=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,C=m.length;S<C;S++){let x=m[S],y=a[x.materialIndex],w=Math.max(x.start,g.start),A=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let R=w,O=A;R<O;R+=3){let z=o.getX(R),G=o.getX(R+1),Q=o.getX(R+2);s=Jr(this,y,e,i,h,u,p,z,G,Q),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let S=Math.max(0,g.start),C=Math.min(o.count,g.start+g.count);for(let x=S,y=C;x<y;x+=3){let w=o.getX(x),A=o.getX(x+1),R=o.getX(x+2);s=Jr(this,a,e,i,h,u,p,w,A,R),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let S=0,C=m.length;S<C;S++){let x=m[S],y=a[x.materialIndex],w=Math.max(x.start,g.start),A=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let R=w,O=A;R<O;R+=3){let z=R,G=R+1,Q=R+2;s=Jr(this,y,e,i,h,u,p,z,G,Q),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let S=Math.max(0,g.start),C=Math.min(c.count,g.start+g.count);for(let x=S,y=C;x<y;x+=3){let w=x,A=x+1,R=x+2;s=Jr(this,a,e,i,h,u,p,w,A,R),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function zf(n,e,t,i,s,r,a,o){let c;if(e.side===Tn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Fi,o),c===null)return null;Zr.copy(o),Zr.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Zr);return h<t.near||h>t.far?null:{distance:h,point:Zr.clone(),object:n}}function Jr(n,e,t,i,s,r,a,o,c,h){n.getVertexPosition(o,vs),n.getVertexPosition(c,bs),n.getVertexPosition(h,Ms);let u=zf(n,e,t,i,vs,bs,Ms,jr);if(u){s&&(qr.fromBufferAttribute(s,o),$r.fromBufferAttribute(s,c),Yr.fromBufferAttribute(s,h),u.uv=As.getInterpolation(jr,vs,bs,Ms,qr,$r,Yr,new De)),r&&(qr.fromBufferAttribute(r,o),$r.fromBufferAttribute(r,c),Yr.fromBufferAttribute(r,h),u.uv1=As.getInterpolation(jr,vs,bs,Ms,qr,$r,Yr,new De),u.uv2=u.uv1),a&&(ih.fromBufferAttribute(a,o),sh.fromBufferAttribute(a,c),rh.fromBufferAttribute(a,h),u.normal=As.getInterpolation(jr,vs,bs,Ms,ih,sh,rh,new se),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:c,c:h,normal:new se,materialIndex:0};As.getNormal(vs,bs,Ms,p.normal),u.face=p}return u}var ni=class n extends dn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],p=[],m=0,g=0;S("z","y","x",-1,-1,i,t,e,a,r,0),S("z","y","x",1,-1,i,t,-e,a,r,1),S("x","z","y",1,1,e,i,t,s,a,2),S("x","z","y",1,-1,e,i,-t,s,a,3),S("x","y","z",1,-1,e,t,i,s,r,4),S("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(p,2));function S(C,x,y,w,A,R,O,z,G,Q,D){let _=R/G,j=O/Q,Z=R/2,de=O/2,l=z/2,L=G+1,N=Q+1,q=0,P=0,v=new se;for(let T=0;T<N;T++){let I=T*j-de;for(let ie=0;ie<L;ie++){let J=ie*_-Z;v[C]=J*w,v[x]=I*A,v[y]=l,h.push(v.x,v.y,v.z),v[C]=0,v[x]=0,v[y]=z>0?1:-1,u.push(v.x,v.y,v.z),p.push(ie/G),p.push(1-T/Q),q+=1}}for(let T=0;T<Q;T++)for(let I=0;I<G;I++){let ie=m+I+L*T,J=m+I+L*(T+1),ee=m+(I+1)+L*(T+1),pe=m+(I+1)+L*T;c.push(ie,J,pe),c.push(J,ee,pe),P+=6}o.addGroup(g,P,D),g+=P,m+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=Os(n[t]);for(let s in i)e[s]=i[s]}return e}function Vf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zh(n){return n.getRenderTarget()===null?n.outputColorSpace:Pt.workingColorSpace}var Gf={clone:Os,merge:Mn},Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ba=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Sn=class extends ba{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/h,s*=a.width/c,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=-90,ws=1,Jo=class extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Ss,ws,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Ss,ws,e,t);r.layers=this.layers,this.add(r);let a=new Sn(Ss,ws,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Ss,ws,e,t);o.layers=this.layers,this.add(o);let c=new Sn(Ss,ws,e,t);c.layers=this.layers,this.add(c);let h=new Sn(Ss,ws,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let h of t)this.remove(h);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let C=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=C,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(p,m,g),e.xr.enabled=S,i.texture.needsPMREMUpdate=!0}},Ma=class extends Rn{constructor(e,t,i,s,r,a,o,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:Us,super(e,t,i,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Zi?Wt:Nn),this.texture=new Ma(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Di});r.uniforms.tEquirect.value=t;let a=new Gt(s,r),o=t.minFilter;return t.minFilter===cr&&(t.minFilter=Dn),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Po=new se,Xf=new se,qf=new bt,Wn=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Po.subVectors(i,t).cross(Xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Po),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qf.getNormalMatrix(e),s=this.coplanarPoint(Po).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Ji,Kr=new se,fr=class{constructor(e=new Wn,t=new Wn,i=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],u=s[5],p=s[6],m=s[7],g=s[8],S=s[9],C=s[10],x=s[11],y=s[12],w=s[13],A=s[14],R=s[15];if(i[0].setComponents(c-r,m-h,x-g,R-y).normalize(),i[1].setComponents(c+r,m+h,x+g,R+y).normalize(),i[2].setComponents(c+a,m+u,x+S,R+w).normalize(),i[3].setComponents(c-a,m-u,x-S,R-w).normalize(),i[4].setComponents(c-o,m-p,x-C,R-A).normalize(),t===xi)i[5].setComponents(c+o,m+p,x+C,R+A).normalize();else if(t===da)i[5].setComponents(o,p,C,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Kr.x=s.normal.x>0?e.max.x:e.min.x,Kr.y=s.normal.y>0?e.max.y:e.min.y,Kr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $f(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,u){let p=h.array,m=h.usage,g=p.byteLength,S=n.createBuffer();n.bindBuffer(u,S),n.bufferData(u,p,m),h.onUploadCallback();let C;if(p instanceof Float32Array)C=n.FLOAT;else if(p instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)C=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else C=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)C=n.SHORT;else if(p instanceof Uint32Array)C=n.UNSIGNED_INT;else if(p instanceof Int32Array)C=n.INT;else if(p instanceof Int8Array)C=n.BYTE;else if(p instanceof Uint8Array)C=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)C=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:C,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:g}}function r(h,u,p){let m=u.array,g=u._updateRange,S=u.updateRanges;if(n.bindBuffer(p,h),g.count===-1&&S.length===0&&n.bufferSubData(p,0,m),S.length!==0){for(let C=0,x=S.length;C<x;C++){let y=S[C];t?n.bufferSubData(p,y.start*m.BYTES_PER_ELEMENT,m,y.start,y.count):n.bufferSubData(p,y.start*m.BYTES_PER_ELEMENT,m.subarray(y.start,y.start+y.count))}u.clearUpdateRanges()}g.count!==-1&&(t?n.bufferSubData(p,g.offset*m.BYTES_PER_ELEMENT,m,g.offset,g.count):n.bufferSubData(p,g.offset*m.BYTES_PER_ELEMENT,m.subarray(g.offset,g.offset+g.count)),g.count=-1),u.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);u&&(n.deleteBuffer(u.buffer),i.delete(h))}function c(h,u){if(h.isGLBufferAttribute){let m=i.get(h);(!m||m.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let p=i.get(h);if(p===void 0)i.set(h,s(h,u));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,u),p.version=h.version}}return{get:a,remove:o,update:c}}var wi=class n extends dn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),h=o+1,u=c+1,p=e/o,m=t/c,g=[],S=[],C=[],x=[];for(let y=0;y<u;y++){let w=y*m-a;for(let A=0;A<h;A++){let R=A*p-r;S.push(R,-w,0),C.push(0,0,1),x.push(A/o),x.push(1-y/c)}}for(let y=0;y<c;y++)for(let w=0;w<o;w++){let A=w+h*y,R=w+h*(y+1),O=w+1+h*(y+1),z=w+1+h*y;g.push(A,R,z),g.push(R,O,z)}this.setIndex(g),this.setAttribute("position",new Et(S,3)),this.setAttribute("normal",new Et(C,3)),this.setAttribute("uv",new Et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Yf=`#ifdef USE_ALPHAHASH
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
}`,_t={alphahash_fragment:Yf,alphahash_pars_fragment:jf,alphamap_fragment:Zf,alphamap_pars_fragment:Jf,alphatest_fragment:Kf,alphatest_pars_fragment:Qf,aomap_fragment:ed,aomap_pars_fragment:td,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:sd,beginnormal_vertex:rd,bsdfs:ad,iridescence_fragment:od,bumpmap_pars_fragment:ld,clipping_planes_fragment:cd,clipping_planes_pars_fragment:hd,clipping_planes_pars_vertex:ud,clipping_planes_vertex:fd,color_fragment:dd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:yd,cube_uv_reflection_fragment:_d,defaultnormal_vertex:xd,displacementmap_pars_vertex:vd,displacementmap_vertex:bd,emissivemap_fragment:Md,emissivemap_pars_fragment:Sd,colorspace_fragment:wd,colorspace_pars_fragment:Td,envmap_fragment:Ed,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Cd,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:Vd,envmap_vertex:Pd,fog_vertex:kd,fog_pars_vertex:Ld,fog_fragment:Id,fog_pars_fragment:Ud,gradientmap_pars_fragment:Dd,lightmap_fragment:Nd,lightmap_pars_fragment:Od,lights_lambert_fragment:Fd,lights_lambert_pars_fragment:Bd,lights_pars_begin:zd,lights_toon_fragment:Gd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Wd,lights_phong_pars_fragment:Xd,lights_physical_fragment:qd,lights_physical_pars_fragment:$d,lights_fragment_begin:Yd,lights_fragment_maps:jd,lights_fragment_end:Zd,logdepthbuf_fragment:Jd,logdepthbuf_pars_fragment:Kd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:ep,map_fragment:tp,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphcolor_vertex:op,morphnormal_vertex:lp,morphtarget_pars_vertex:cp,morphtarget_vertex:hp,normal_fragment_begin:up,normal_fragment_maps:fp,normal_pars_fragment:dp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:yp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:xp,iridescence_pars_fragment:vp,opaque_fragment:bp,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:wp,dithering_fragment:Tp,dithering_pars_fragment:Ep,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Pp,shadowmap_vertex:kp,shadowmask_pars_fragment:Lp,skinbase_vertex:Ip,skinning_pars_vertex:Up,skinning_vertex:Dp,skinnormal_vertex:Np,specularmap_fragment:Op,specularmap_pars_fragment:Fp,tonemapping_fragment:Bp,tonemapping_pars_fragment:zp,transmission_fragment:Vp,transmission_pars_fragment:Gp,uv_pars_fragment:Hp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:qp,background_vert:$p,background_frag:Yp,backgroundCube_vert:jp,backgroundCube_frag:Zp,cube_vert:Jp,cube_frag:Kp,depth_vert:Qp,depth_frag:em,distanceRGBA_vert:tm,distanceRGBA_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:am,meshbasic_vert:om,meshbasic_frag:lm,meshlambert_vert:cm,meshlambert_frag:hm,meshmatcap_vert:um,meshmatcap_frag:fm,meshnormal_vert:dm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:ym,meshphysical_frag:_m,meshtoon_vert:xm,meshtoon_frag:vm,points_vert:bm,points_frag:Mm,shadow_vert:Sm,shadow_frag:wm,sprite_vert:Tm,sprite_frag:Em},Ge={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},ti={basic:{uniforms:Mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ke(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Mn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Mn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ke(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Mn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Mn([Ge.points,Ge.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Mn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Mn([Ge.common,Ge.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Mn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Mn([Ge.sprite,Ge.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Mn([Ge.common,Ge.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Mn([Ge.lights,Ge.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};ti.physical={uniforms:Mn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Qr={r:0,b:0,g:0};function Am(n,e,t,i,s,r,a){let o=new Ke(0),c=r===!0?0:1,h,u,p=null,m=0,g=null;function S(x,y){let w=!1,A=y.isScene===!0?y.background:null;A&&A.isTexture&&(A=(y.backgroundBlurriness>0?t:e).get(A)),A===null?C(o,c):A&&A.isColor&&(C(A,1),w=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),A&&(A.isCubeTexture||A.mapping===za)?(u===void 0&&(u=new Gt(new ni(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Os(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,z,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=Pt.getTransfer(A.colorSpace)!==Ot,(p!==A||m!==A.version||g!==n.toneMapping)&&(u.material.needsUpdate=!0,p=A,m=A.version,g=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new Gt(new wi(2,2),new Yn({name:"BackgroundMaterial",uniforms:Os(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Pt.getTransfer(A.colorSpace)!==Ot,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(p!==A||m!==A.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,p=A,m=A.version,g=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function C(x,y){x.getRGB(Qr,Zh(n)),i.buffers.color.setClear(Qr.r,Qr.g,Qr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),c=y,C(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,C(o,c)},render:S}}function Cm(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=x(null),h=c,u=!1;function p(l,L,N,q,P){let v=!1;if(a){let T=C(q,N,L);h!==T&&(h=T,g(h.object)),v=y(l,q,N,P),v&&w(l,q,N,P)}else{let T=L.wireframe===!0;(h.geometry!==q.id||h.program!==N.id||h.wireframe!==T)&&(h.geometry=q.id,h.program=N.id,h.wireframe=T,v=!0)}P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(v||u)&&(u=!1,Q(l,L,N,q),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function m(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function g(l){return i.isWebGL2?n.bindVertexArray(l):r.bindVertexArrayOES(l)}function S(l){return i.isWebGL2?n.deleteVertexArray(l):r.deleteVertexArrayOES(l)}function C(l,L,N){let q=N.wireframe===!0,P=o[l.id];P===void 0&&(P={},o[l.id]=P);let v=P[L.id];v===void 0&&(v={},P[L.id]=v);let T=v[q];return T===void 0&&(T=x(m()),v[q]=T),T}function x(l){let L=[],N=[],q=[];for(let P=0;P<s;P++)L[P]=0,N[P]=0,q[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:q,object:l,attributes:{},index:null}}function y(l,L,N,q){let P=h.attributes,v=L.attributes,T=0,I=N.getAttributes();for(let ie in I)if(I[ie].location>=0){let ee=P[ie],pe=v[ie];if(pe===void 0&&(ie==="instanceMatrix"&&l.instanceMatrix&&(pe=l.instanceMatrix),ie==="instanceColor"&&l.instanceColor&&(pe=l.instanceColor)),ee===void 0||ee.attribute!==pe||pe&&ee.data!==pe.data)return!0;T++}return h.attributesNum!==T||h.index!==q}function w(l,L,N,q){let P={},v=L.attributes,T=0,I=N.getAttributes();for(let ie in I)if(I[ie].location>=0){let ee=v[ie];ee===void 0&&(ie==="instanceMatrix"&&l.instanceMatrix&&(ee=l.instanceMatrix),ie==="instanceColor"&&l.instanceColor&&(ee=l.instanceColor));let pe={};pe.attribute=ee,ee&&ee.data&&(pe.data=ee.data),P[ie]=pe,T++}h.attributes=P,h.attributesNum=T,h.index=q}function A(){let l=h.newAttributes;for(let L=0,N=l.length;L<N;L++)l[L]=0}function R(l){O(l,0)}function O(l,L){let N=h.newAttributes,q=h.enabledAttributes,P=h.attributeDivisors;N[l]=1,q[l]===0&&(n.enableVertexAttribArray(l),q[l]=1),P[l]!==L&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](l,L),P[l]=L)}function z(){let l=h.newAttributes,L=h.enabledAttributes;for(let N=0,q=L.length;N<q;N++)L[N]!==l[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function G(l,L,N,q,P,v,T){T===!0?n.vertexAttribIPointer(l,L,N,P,v):n.vertexAttribPointer(l,L,N,q,P,v)}function Q(l,L,N,q){if(i.isWebGL2===!1&&(l.isInstancedMesh||q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;A();let P=q.attributes,v=N.getAttributes(),T=L.defaultAttributeValues;for(let I in v){let ie=v[I];if(ie.location>=0){let J=P[I];if(J===void 0&&(I==="instanceMatrix"&&l.instanceMatrix&&(J=l.instanceMatrix),I==="instanceColor"&&l.instanceColor&&(J=l.instanceColor)),J!==void 0){let ee=J.normalized,pe=J.itemSize,be=t.get(J);if(be===void 0)continue;let Ce=be.buffer,Pe=be.type,ke=be.bytesPerElement,Be=i.isWebGL2===!0&&(Pe===n.INT||Pe===n.UNSIGNED_INT||J.gpuType===Bh);if(J.isInterleavedBufferAttribute){let Qe=J.data,K=Qe.stride,Le=J.offset;if(Qe.isInstancedInterleavedBuffer){for(let me=0;me<ie.locationSize;me++)O(ie.location+me,Qe.meshPerAttribute);l.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Qe.meshPerAttribute*Qe.count)}else for(let me=0;me<ie.locationSize;me++)R(ie.location+me);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let me=0;me<ie.locationSize;me++)G(ie.location+me,pe/ie.locationSize,Pe,ee,K*ke,(Le+pe/ie.locationSize*me)*ke,Be)}else{if(J.isInstancedBufferAttribute){for(let Qe=0;Qe<ie.locationSize;Qe++)O(ie.location+Qe,J.meshPerAttribute);l.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Qe=0;Qe<ie.locationSize;Qe++)R(ie.location+Qe);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let Qe=0;Qe<ie.locationSize;Qe++)G(ie.location+Qe,pe/ie.locationSize,Pe,ee,pe*ke,pe/ie.locationSize*Qe*ke,Be)}}else if(T!==void 0){let ee=T[I];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(ie.location,ee);break;case 3:n.vertexAttrib3fv(ie.location,ee);break;case 4:n.vertexAttrib4fv(ie.location,ee);break;default:n.vertexAttrib1fv(ie.location,ee)}}}}z()}function D(){Z();for(let l in o){let L=o[l];for(let N in L){let q=L[N];for(let P in q)S(q[P].object),delete q[P];delete L[N]}delete o[l]}}function _(l){if(o[l.id]===void 0)return;let L=o[l.id];for(let N in L){let q=L[N];for(let P in q)S(q[P].object),delete q[P];delete L[N]}delete o[l.id]}function j(l){for(let L in o){let N=o[L];if(N[l.id]===void 0)continue;let q=N[l.id];for(let P in q)S(q[P].object),delete q[P];delete N[l.id]}}function Z(){de(),u=!0,h!==c&&(h=c,g(h.object))}function de(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:p,reset:Z,resetDefaultState:de,dispose:D,releaseStatesOfGeometry:_,releaseStatesOfProgram:j,initAttributes:A,enableAttribute:R,disableUnusedAttributes:z}}function Rm(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,p){n.drawArrays(r,u,p),t.update(p,r,1)}function c(u,p,m){if(m===0)return;let g,S;if(s)g=n,S="drawArraysInstanced";else if(g=e.get("ANGLE_instanced_arrays"),S="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[S](r,u,p,m),t.update(p,r,m)}function h(u,p,m){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let S=0;S<m;S++)this.render(u[S],p[S]);else{g.multiDrawArraysWEBGL(r,u,0,p,0,m);let S=0;for(let C=0;C<m;C++)S+=p[C];t.update(S,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Pm(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let G=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(G){if(G==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),S=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),C=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,R=a||e.has("OES_texture_float"),O=A&&R,z=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:S,maxAttributes:C,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:w,vertexTextures:A,floatFragmentTextures:R,floatVertexTextures:O,maxSamples:z}}function km(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Wn,o=new bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let g=p.length!==0||m||i!==0||s;return s=m,i=p.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){t=u(p,m,0)},this.setState=function(p,m,g){let S=p.clippingPlanes,C=p.clipIntersection,x=p.clipShadows,y=n.get(p);if(!s||S===null||S.length===0||r&&!x)r?u(null):h();else{let w=r?0:i,A=w*4,R=y.clippingState||null;c.value=R,R=u(S,m,A,g);for(let O=0;O!==A;++O)R[O]=t[O];y.clippingState=R,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=w}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,m,g,S){let C=p!==null?p.length:0,x=null;if(C!==0){if(x=c.value,S!==!0||x===null){let y=g+C*4,w=m.matrixWorldInverse;o.getNormalMatrix(w),(x===null||x.length<y)&&(x=new Float32Array(y));for(let A=0,R=g;A!==C;++A,R+=4)a.copy(p[A]).applyMatrix4(w,o),a.normal.toArray(x,R),x[R+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,x}}function Lm(n){let e=new WeakMap;function t(a,o){return o===Go?a.mapping=Us:o===Ho&&(a.mapping=Ds),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Go||o===Ho)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Ko(c.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Sa=class extends ba{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cs=4,ah=[.125,.215,.35,.446,.526,.582],$i=20,ko=new Sa,oh=new Ke,Lo=null,Io=0,Uo=0,Xi=(1+Math.sqrt(5))/2,Ts=1/Xi,lh=[new se(1,1,1),new se(-1,1,1),new se(1,1,-1),new se(-1,1,-1),new se(0,Xi,Ts),new se(0,Xi,-Ts),new se(Ts,0,Xi),new se(-Ts,0,Xi),new se(Xi,Ts,0),new se(-Xi,Ts,0)],Fs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Io,Uo),e.scissorTest=!1,ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Us||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:hr,format:qn,colorSpace:vi,depthBuffer:!1},s=ch(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Im(r)),this._blurMaterial=Um(r,e,t)}return s}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,ko)}_sceneToCubeUV(e,t,i,s){let o=new Sn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,m=u.toneMapping;u.getClearColor(oh),u.toneMapping=Ni,u.autoClear=!1;let g=new Zt({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),S=new Gt(new ni,g),C=!1,x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,C=!0):(g.color.copy(oh),C=!0);for(let y=0;y<6;y++){let w=y%3;w===0?(o.up.set(0,c[y],0),o.lookAt(h[y],0,0)):w===1?(o.up.set(0,0,c[y]),o.lookAt(0,h[y],0)):(o.up.set(0,c[y],0),o.lookAt(0,0,h[y]));let A=this._cubeSize;ea(s,w*A,y>2?A:0,A,A),u.setRenderTarget(s),C&&u.render(S,o),u.render(e,o)}S.geometry.dispose(),S.material.dispose(),u.toneMapping=m,u.autoClear=p,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Us||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ea(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,ko)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lh[(s-1)%lh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new Gt(this._lodPlanes[s],h),m=h.uniforms,g=this._sizeLods[i]-1,S=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*$i-1),C=r/S,x=isFinite(r)?1+Math.floor(u*C):$i;x>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${$i}`);let y=[],w=0;for(let G=0;G<$i;++G){let Q=G/C,D=Math.exp(-Q*Q/2);y.push(D),G===0?w+=D:G<x&&(w+=2*D)}for(let G=0;G<y.length;G++)y[G]=y[G]/w;m.envMap.value=e.texture,m.samples.value=x,m.weights.value=y,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:A}=this;m.dTheta.value=S,m.mipInt.value=A-i;let R=this._sizeLods[s],O=3*R*(s>A-Cs?s-A+Cs:0),z=4*(this._cubeSize-R);ea(t,O,z,3*R,2*R),c.setRenderTarget(t),c.render(p,ko)}};function Im(n){let e=[],t=[],i=[],s=n,r=n-Cs+1+ah.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Cs?c=ah[a-n+Cs-1]:a===0&&(c=0),i.push(c);let h=1/(o-2),u=-h,p=1+h,m=[u,u,p,u,p,p,u,u,p,p,u,p],g=6,S=6,C=3,x=2,y=1,w=new Float32Array(C*S*g),A=new Float32Array(x*S*g),R=new Float32Array(y*S*g);for(let z=0;z<g;z++){let G=z%3*2/3-1,Q=z>2?0:-1,D=[G,Q,0,G+2/3,Q,0,G+2/3,Q+1,0,G,Q,0,G+2/3,Q+1,0,G,Q+1,0];w.set(D,C*S*z),A.set(m,x*S*z);let _=[z,z,z,z,z,z];R.set(_,y*S*z)}let O=new dn;O.setAttribute("position",new _n(w,C)),O.setAttribute("uv",new _n(A,x)),O.setAttribute("faceIndex",new _n(R,y)),e.push(O),s>Cs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ch(n,e,t){let i=new bi(n,e,t);return i.texture.mapping=za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ea(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Um(n,e,t){let i=new Float32Array($i),s=new se(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Il(),fragmentShader:`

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
	`}function Dm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,h=c===Go||c===Ho,u=c===Us||c===Ds;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let p=e.get(o);return t===null&&(t=new Fs(n)),p=h?t.fromEquirectangular(o,p):t.fromCubemap(o,p),e.set(o,p),p.texture}else{if(e.has(o))return e.get(o).texture;{let p=o.image;if(h&&p&&p.height>0||u&&p&&s(p)){t===null&&(t=new Fs(n));let m=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,m),o.addEventListener("dispose",r),m.texture}else return null}}}return o}function s(o){let c=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Nm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Om(n,e,t,i){let s={},r=new WeakMap;function a(p){let m=p.target;m.index!==null&&e.remove(m.index);for(let S in m.attributes)e.remove(m.attributes[S]);for(let S in m.morphAttributes){let C=m.morphAttributes[S];for(let x=0,y=C.length;x<y;x++)e.remove(C[x])}m.removeEventListener("dispose",a),delete s[m.id];let g=r.get(m);g&&(e.remove(g),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(p,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,t.memory.geometries++),m}function c(p){let m=p.attributes;for(let S in m)e.update(m[S],n.ARRAY_BUFFER);let g=p.morphAttributes;for(let S in g){let C=g[S];for(let x=0,y=C.length;x<y;x++)e.update(C[x],n.ARRAY_BUFFER)}}function h(p){let m=[],g=p.index,S=p.attributes.position,C=0;if(g!==null){let w=g.array;C=g.version;for(let A=0,R=w.length;A<R;A+=3){let O=w[A+0],z=w[A+1],G=w[A+2];m.push(O,z,z,G,G,O)}}else if(S!==void 0){let w=S.array;C=S.version;for(let A=0,R=w.length/3-1;A<R;A+=3){let O=A+0,z=A+1,G=A+2;m.push(O,z,z,G,G,O)}}else return;let x=new(Yh(m)?va:xa)(m,1);x.version=C;let y=r.get(p);y&&e.remove(y),r.set(p,x)}function u(p){let m=r.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&h(p)}else h(p);return r.get(p)}return{get:o,update:c,getWireframeAttribute:u}}function Fm(n,e,t,i){let s=i.isWebGL2,r;function a(g){r=g}let o,c;function h(g){o=g.type,c=g.bytesPerElement}function u(g,S){n.drawElements(r,S,o,g*c),t.update(S,r,1)}function p(g,S,C){if(C===0)return;let x,y;if(s)x=n,y="drawElementsInstanced";else if(x=e.get("ANGLE_instanced_arrays"),y="drawElementsInstancedANGLE",x===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[y](r,S,o,g*c,C),t.update(S,r,C)}function m(g,S,C){if(C===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<C;y++)this.render(g[y]/c,S[y]);else{x.multiDrawElementsWEBGL(r,S,0,o,g,0,C);let y=0;for(let w=0;w<C;w++)y+=S[w];t.update(y,r,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=p,this.renderMultiDraw=m}function Bm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zm(n,e){return n[0]-e[0]}function Vm(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Gm(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Xt,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function c(h,u,p){let m=h.morphTargetInfluences;if(e.isWebGL2===!0){let g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,S=g!==void 0?g.length:0,C=r.get(u);if(C===void 0||C.count!==S){let l=function(){Z.dispose(),r.delete(u),u.removeEventListener("dispose",l)};C!==void 0&&C.texture.dispose();let w=u.morphAttributes.position!==void 0,A=u.morphAttributes.normal!==void 0,R=u.morphAttributes.color!==void 0,O=u.morphAttributes.position||[],z=u.morphAttributes.normal||[],G=u.morphAttributes.color||[],Q=0;w===!0&&(Q=1),A===!0&&(Q=2),R===!0&&(Q=3);let D=u.attributes.position.count*Q,_=1;D>e.maxTextureSize&&(_=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let j=new Float32Array(D*_*4*S),Z=new ga(j,D,_,S);Z.type=Ui,Z.needsUpdate=!0;let de=Q*4;for(let L=0;L<S;L++){let N=O[L],q=z[L],P=G[L],v=D*_*4*L;for(let T=0;T<N.count;T++){let I=T*de;w===!0&&(a.fromBufferAttribute(N,T),j[v+I+0]=a.x,j[v+I+1]=a.y,j[v+I+2]=a.z,j[v+I+3]=0),A===!0&&(a.fromBufferAttribute(q,T),j[v+I+4]=a.x,j[v+I+5]=a.y,j[v+I+6]=a.z,j[v+I+7]=0),R===!0&&(a.fromBufferAttribute(P,T),j[v+I+8]=a.x,j[v+I+9]=a.y,j[v+I+10]=a.z,j[v+I+11]=P.itemSize===4?a.w:1)}}C={count:S,texture:Z,size:new De(D,_)},r.set(u,C),u.addEventListener("dispose",l)}let x=0;for(let w=0;w<m.length;w++)x+=m[w];let y=u.morphTargetsRelative?1:1-x;p.getUniforms().setValue(n,"morphTargetBaseInfluence",y),p.getUniforms().setValue(n,"morphTargetInfluences",m),p.getUniforms().setValue(n,"morphTargetsTexture",C.texture,t),p.getUniforms().setValue(n,"morphTargetsTextureSize",C.size)}else{let g=m===void 0?0:m.length,S=i[u.id];if(S===void 0||S.length!==g){S=[];for(let A=0;A<g;A++)S[A]=[A,0];i[u.id]=S}for(let A=0;A<g;A++){let R=S[A];R[0]=A,R[1]=m[A]}S.sort(Vm);for(let A=0;A<8;A++)A<g&&S[A][1]?(o[A][0]=S[A][0],o[A][1]=S[A][1]):(o[A][0]=Number.MAX_SAFE_INTEGER,o[A][1]=0);o.sort(zm);let C=u.morphAttributes.position,x=u.morphAttributes.normal,y=0;for(let A=0;A<8;A++){let R=o[A],O=R[0],z=R[1];O!==Number.MAX_SAFE_INTEGER&&z?(C&&u.getAttribute("morphTarget"+A)!==C[O]&&u.setAttribute("morphTarget"+A,C[O]),x&&u.getAttribute("morphNormal"+A)!==x[O]&&u.setAttribute("morphNormal"+A,x[O]),s[A]=z,y+=z):(C&&u.hasAttribute("morphTarget"+A)===!0&&u.deleteAttribute("morphTarget"+A),x&&u.hasAttribute("morphNormal"+A)===!0&&u.deleteAttribute("morphNormal"+A),s[A]=0)}let w=u.morphTargetsRelative?1:1-y;p.getUniforms().setValue(n,"morphTargetBaseInfluence",w),p.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function Hm(n,e,t,i){let s=new WeakMap;function r(c){let h=i.render.frame,u=c.geometry,p=e.get(c,u);if(s.get(p)!==h&&(e.update(p),s.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return p}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var wa=class extends Rn{constructor(e,t,i,s,r,a,o,c,h,u){if(u=u!==void 0?u:ji,u!==ji&&u!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ji&&(i=Ii),i===void 0&&u===Ns&&(i=Yi),super(null,s,r,a,o,c,u,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kh=new Rn,Qh=new wa(1,1);Qh.compareFunction=$h;var eu=new ga,tu=new jo,nu=new Ma,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Ws(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ga(n,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function $m(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Ym(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;gh.set(i),n.uniformMatrix2fv(this.addr,!1,gh),nn(t,i)}}function jm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;mh.set(i),n.uniformMatrix3fv(this.addr,!1,mh),nn(t,i)}}function Zm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;ph.set(i),n.uniformMatrix4fv(this.addr,!1,ph),nn(t,i)}}function Jm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Km(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function Qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function t0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function i0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function s0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function r0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Qh:Kh;t.setTexture2D(e||r,s)}function a0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tu,s)}function o0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||nu,s)}function l0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||eu,s)}function c0(n){switch(n){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return $m;case 35674:return Ym;case 35675:return jm;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Km;case 35668:case 35672:return Qm;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(n,e){n.uniform1fv(this.addr,e)}function u0(n,e){let t=Ws(e,this.size,2);n.uniform2fv(this.addr,t)}function f0(n,e){let t=Ws(e,this.size,3);n.uniform3fv(this.addr,t)}function d0(n,e){let t=Ws(e,this.size,4);n.uniform4fv(this.addr,t)}function p0(n,e){let t=Ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m0(n,e){let t=Ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g0(n,e){let t=Ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y0(n,e){n.uniform1iv(this.addr,e)}function _0(n,e){n.uniform2iv(this.addr,e)}function x0(n,e){n.uniform3iv(this.addr,e)}function v0(n,e){n.uniform4iv(this.addr,e)}function b0(n,e){n.uniform1uiv(this.addr,e)}function M0(n,e){n.uniform2uiv(this.addr,e)}function S0(n,e){n.uniform3uiv(this.addr,e)}function w0(n,e){n.uniform4uiv(this.addr,e)}function T0(n,e,t){let i=this.cache,s=e.length,r=Ga(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kh,r[a])}function E0(n,e,t){let i=this.cache,s=e.length,r=Ga(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tu,r[a])}function A0(n,e,t){let i=this.cache,s=e.length,r=Ga(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||nu,r[a])}function C0(n,e,t){let i=this.cache,s=e.length,r=Ga(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||eu,r[a])}function R0(n){switch(n){case 5126:return h0;case 35664:return u0;case 35665:return f0;case 35666:return d0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return y0;case 35667:case 35671:return _0;case 35668:case 35672:return x0;case 35669:case 35673:return v0;case 5125:return b0;case 36294:return M0;case 36295:return S0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return C0}}var Qo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c0(t.type)}},el=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R0(t.type)}},tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Do=/(\w+)(\])?(\[|\.)?/g;function yh(n,e){n.seq.push(e),n.map[e.id]=e}function P0(n,e,t){let i=n.name,s=i.length;for(Do.lastIndex=0;;){let r=Do.exec(i),a=Do.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){yh(t,h===void 0?new Qo(o,n,e):new el(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new tl(o),yh(t,p)),t=p}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);P0(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function _h(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var k0=37297,L0=0;function I0(n,e){let t=n.split(`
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
`+w);let R=A+y+a,O=A+w+o,z=_h(s,s.VERTEX_SHADER,R),G=_h(s,s.FRAGMENT_SHADER,O);s.attachShader(x,z),s.attachShader(x,G),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function Q(Z){if(n.debug.checkShaderErrors){let de=s.getProgramInfoLog(x).trim(),l=s.getShaderInfoLog(z).trim(),L=s.getShaderInfoLog(G).trim(),N=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,z,G);else{let P=xh(s,z,"vertex"),v=xh(s,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Program Info Log: `+de+`
`+P+`
`+v)}else de!==""?console.warn("THREE.WebGLProgram: Program Info Log:",de):(l===""||L==="")&&(q=!1);q&&(Z.diagnostics={runnable:N,programLog:de,vertexShader:{log:l,prefix:y},fragmentShader:{log:L,prefix:w}})}s.deleteShader(z),s.deleteShader(G),D=new Is(s,x),_=z0(s,x)}let D;this.getUniforms=function(){return D===void 0&&Q(this),D};let _;this.getAttributes=function(){return _===void 0&&Q(this),_};let j=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(x,k0)),j},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=z,this.fragmentShader=G,this}var K0=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sl(e),t.set(e,i)),i}},sl=class{constructor(e){this.id=K0++,this.code=e,this.usedTimes=0}};function Q0(n,e,t,i,s,r,a){let o=new _a,c=new il,h=[],u=s.isWebGL2,p=s.logarithmicDepthBuffer,m=s.vertexTextures,g=s.precision,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(D){return D===0?"uv":`uv${D}`}function x(D,_,j,Z,de){let l=Z.fog,L=de.geometry,N=D.isMeshStandardMaterial?Z.environment:null,q=(D.isMeshStandardMaterial?t:e).get(D.envMap||N),P=q&&q.mapping===za?q.image.height:null,v=S[D.type];D.precision!==null&&(g=s.getMaxPrecision(D.precision),g!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",g,"instead."));let T=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,I=T!==void 0?T.length:0,ie=0;L.morphAttributes.position!==void 0&&(ie=1),L.morphAttributes.normal!==void 0&&(ie=2),L.morphAttributes.color!==void 0&&(ie=3);let J,ee,pe,be;if(v){let Jt=ti[v];J=Jt.vertexShader,ee=Jt.fragmentShader}else J=D.vertexShader,ee=D.fragmentShader,c.update(D),pe=c.getVertexShaderID(D),be=c.getFragmentShaderID(D);let Ce=n.getRenderTarget(),Pe=de.isInstancedMesh===!0,ke=de.isBatchedMesh===!0,Be=!!D.map,Qe=!!D.matcap,K=!!q,Le=!!D.aoMap,me=!!D.lightMap,Te=!!D.bumpMap,ge=!!D.normalMap,ze=!!D.displacementMap,Oe=!!D.emissiveMap,W=!!D.metalnessMap,F=!!D.roughnessMap,oe=D.anisotropy>0,we=D.clearcoat>0,Me=D.iridescence>0,ve=D.sheen>0,qe=D.transmission>0,Re=oe&&!!D.anisotropyMap,Fe=we&&!!D.clearcoatMap,Ze=we&&!!D.clearcoatNormalMap,st=we&&!!D.clearcoatRoughnessMap,Ee=Me&&!!D.iridescenceMap,ot=Me&&!!D.iridescenceThicknessMap,Ye=ve&&!!D.sheenColorMap,lt=ve&&!!D.sheenRoughnessMap,Je=!!D.specularMap,Ne=!!D.specularColorMap,ct=!!D.specularIntensityMap,tt=qe&&!!D.transmissionMap,St=qe&&!!D.thicknessMap,mt=!!D.gradientMap,Ae=!!D.alphaMap,te=D.alphaTest>0,He=!!D.alphaHash,We=!!D.extensions,nt=!!L.attributes.uv1,Ve=!!L.attributes.uv2,gt=!!L.attributes.uv3,pt=Ni;return D.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(pt=n.toneMapping),{isWebGL2:u,shaderID:v,shaderType:D.type,shaderName:D.name,vertexShader:J,fragmentShader:ee,defines:D.defines,customVertexShaderID:pe,customFragmentShaderID:be,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:g,batching:ke,instancing:Pe,instancingColor:Pe&&de.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:vi,map:Be,matcap:Qe,envMap:K,envMapMode:K&&q.mapping,envMapCubeUVHeight:P,aoMap:Le,lightMap:me,bumpMap:Te,normalMap:ge,displacementMap:m&&ze,emissiveMap:Oe,normalMapObjectSpace:ge&&D.normalMapType===yf,normalMapTangentSpace:ge&&D.normalMapType===kl,metalnessMap:W,roughnessMap:F,anisotropy:oe,anisotropyMap:Re,clearcoat:we,clearcoatMap:Fe,clearcoatNormalMap:Ze,clearcoatRoughnessMap:st,iridescence:Me,iridescenceMap:Ee,iridescenceThicknessMap:ot,sheen:ve,sheenColorMap:Ye,sheenRoughnessMap:lt,specularMap:Je,specularColorMap:Ne,specularIntensityMap:ct,transmission:qe,transmissionMap:tt,thicknessMap:St,gradientMap:mt,opaque:D.transparent===!1&&D.blending===ks,alphaMap:Ae,alphaTest:te,alphaHash:He,combine:D.combine,mapUv:Be&&C(D.map.channel),aoMapUv:Le&&C(D.aoMap.channel),lightMapUv:me&&C(D.lightMap.channel),bumpMapUv:Te&&C(D.bumpMap.channel),normalMapUv:ge&&C(D.normalMap.channel),displacementMapUv:ze&&C(D.displacementMap.channel),emissiveMapUv:Oe&&C(D.emissiveMap.channel),metalnessMapUv:W&&C(D.metalnessMap.channel),roughnessMapUv:F&&C(D.roughnessMap.channel),anisotropyMapUv:Re&&C(D.anisotropyMap.channel),clearcoatMapUv:Fe&&C(D.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&C(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&C(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&C(D.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&C(D.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&C(D.sheenColorMap.channel),sheenRoughnessMapUv:lt&&C(D.sheenRoughnessMap.channel),specularMapUv:Je&&C(D.specularMap.channel),specularColorMapUv:Ne&&C(D.specularColorMap.channel),specularIntensityMapUv:ct&&C(D.specularIntensityMap.channel),transmissionMapUv:tt&&C(D.transmissionMap.channel),thicknessMapUv:St&&C(D.thicknessMap.channel),alphaMapUv:Ae&&C(D.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ge||oe),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:nt,vertexUv2s:Ve,vertexUv3s:gt,pointsUvs:de.isPoints===!0&&!!L.attributes.uv&&(Be||Ae),fog:!!l,useFog:D.fog===!0,fogExp2:l&&l.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:de.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:ie,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:D.dithering,shadowMapEnabled:n.shadowMap.enabled&&j.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Be&&D.map.isVideoTexture===!0&&Pt.getTransfer(D.map.colorSpace)===Ot,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===_i,flipSided:D.side===Tn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionDerivatives:We&&D.extensions.derivatives===!0,extensionFragDepth:We&&D.extensions.fragDepth===!0,extensionDrawBuffers:We&&D.extensions.drawBuffers===!0,extensionShaderTextureLOD:We&&D.extensions.shaderTextureLOD===!0,extensionClipCullDistance:We&&D.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()}}function y(D){let _=[];if(D.shaderID?_.push(D.shaderID):(_.push(D.customVertexShaderID),_.push(D.customFragmentShaderID)),D.defines!==void 0)for(let j in D.defines)_.push(j),_.push(D.defines[j]);return D.isRawShaderMaterial===!1&&(w(_,D),A(_,D),_.push(n.outputColorSpace)),_.push(D.customProgramCacheKey),_.join()}function w(D,_){D.push(_.precision),D.push(_.outputColorSpace),D.push(_.envMapMode),D.push(_.envMapCubeUVHeight),D.push(_.mapUv),D.push(_.alphaMapUv),D.push(_.lightMapUv),D.push(_.aoMapUv),D.push(_.bumpMapUv),D.push(_.normalMapUv),D.push(_.displacementMapUv),D.push(_.emissiveMapUv),D.push(_.metalnessMapUv),D.push(_.roughnessMapUv),D.push(_.anisotropyMapUv),D.push(_.clearcoatMapUv),D.push(_.clearcoatNormalMapUv),D.push(_.clearcoatRoughnessMapUv),D.push(_.iridescenceMapUv),D.push(_.iridescenceThicknessMapUv),D.push(_.sheenColorMapUv),D.push(_.sheenRoughnessMapUv),D.push(_.specularMapUv),D.push(_.specularColorMapUv),D.push(_.specularIntensityMapUv),D.push(_.transmissionMapUv),D.push(_.thicknessMapUv),D.push(_.combine),D.push(_.fogExp2),D.push(_.sizeAttenuation),D.push(_.morphTargetsCount),D.push(_.morphAttributeCount),D.push(_.numDirLights),D.push(_.numPointLights),D.push(_.numSpotLights),D.push(_.numSpotLightMaps),D.push(_.numHemiLights),D.push(_.numRectAreaLights),D.push(_.numDirLightShadows),D.push(_.numPointLightShadows),D.push(_.numSpotLightShadows),D.push(_.numSpotLightShadowsWithMaps),D.push(_.numLightProbes),D.push(_.shadowMapType),D.push(_.toneMapping),D.push(_.numClippingPlanes),D.push(_.numClipIntersection),D.push(_.depthPacking)}function A(D,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),D.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),D.push(o.mask)}function R(D){let _=S[D.type],j;if(_){let Z=ti[_];j=Gf.clone(Z.uniforms)}else j=D.uniforms;return j}function O(D,_){let j;for(let Z=0,de=h.length;Z<de;Z++){let l=h[Z];if(l.cacheKey===_){j=l,++j.usedTimes;break}}return j===void 0&&(j=new J0(n,_,D,r),h.push(j)),j}function z(D){if(--D.usedTimes===0){let _=h.indexOf(D);h[_]=h[h.length-1],h.pop(),D.destroy()}}function G(D){c.remove(D)}function Q(){c.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:R,acquireProgram:O,releaseProgram:z,releaseShaderCache:G,programs:h,dispose:Q}}function eg(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function tg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Th(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p,m,g,S,C,x){let y=n[e];return y===void 0?(y={id:p.id,object:p,geometry:m,material:g,groupOrder:S,renderOrder:p.renderOrder,z:C,group:x},n[e]=y):(y.id=p.id,y.object=p,y.geometry=m,y.material=g,y.groupOrder=S,y.renderOrder=p.renderOrder,y.z=C,y.group=x),e++,y}function o(p,m,g,S,C,x){let y=a(p,m,g,S,C,x);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(p,m,g,S,C,x){let y=a(p,m,g,S,C,x);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(p,m){t.length>1&&t.sort(p||tg),i.length>1&&i.sort(m||wh),s.length>1&&s.sort(m||wh)}function u(){for(let p=e,m=n.length;p<m;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function ng(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Th,n.set(i,[a])):s>=r.length?(a=new Th,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ig(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new se,color:new Ke};break;case"SpotLight":t={position:new se,direction:new se,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new se,halfWidth:new se,halfHeight:new se};break}return n[e.id]=t,t}}}function sg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rg=0;function ag(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function og(n,e){let t=new ig,i=sg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new se);let r=new se,a=new $t,o=new $t;function c(u,p){let m=0,g=0,S=0;for(let Z=0;Z<9;Z++)s.probe[Z].set(0,0,0);let C=0,x=0,y=0,w=0,A=0,R=0,O=0,z=0,G=0,Q=0,D=0;u.sort(ag);let _=p===!0?Math.PI:1;for(let Z=0,de=u.length;Z<de;Z++){let l=u[Z],L=l.color,N=l.intensity,q=l.distance,P=l.shadow&&l.shadow.map?l.shadow.map.texture:null;if(l.isAmbientLight)m+=L.r*N*_,g+=L.g*N*_,S+=L.b*N*_;else if(l.isLightProbe){for(let v=0;v<9;v++)s.probe[v].addScaledVector(l.sh.coefficients[v],N);D++}else if(l.isDirectionalLight){let v=t.get(l);if(v.color.copy(l.color).multiplyScalar(l.intensity*_),l.castShadow){let T=l.shadow,I=i.get(l);I.shadowBias=T.bias,I.shadowNormalBias=T.normalBias,I.shadowRadius=T.radius,I.shadowMapSize=T.mapSize,s.directionalShadow[C]=I,s.directionalShadowMap[C]=P,s.directionalShadowMatrix[C]=l.shadow.matrix,R++}s.directional[C]=v,C++}else if(l.isSpotLight){let v=t.get(l);v.position.setFromMatrixPosition(l.matrixWorld),v.color.copy(L).multiplyScalar(N*_),v.distance=q,v.coneCos=Math.cos(l.angle),v.penumbraCos=Math.cos(l.angle*(1-l.penumbra)),v.decay=l.decay,s.spot[y]=v;let T=l.shadow;if(l.map&&(s.spotLightMap[G]=l.map,G++,T.updateMatrices(l),l.castShadow&&Q++),s.spotLightMatrix[y]=T.matrix,l.castShadow){let I=i.get(l);I.shadowBias=T.bias,I.shadowNormalBias=T.normalBias,I.shadowRadius=T.radius,I.shadowMapSize=T.mapSize,s.spotShadow[y]=I,s.spotShadowMap[y]=P,z++}y++}else if(l.isRectAreaLight){let v=t.get(l);v.color.copy(L).multiplyScalar(N),v.halfWidth.set(l.width*.5,0,0),v.halfHeight.set(0,l.height*.5,0),s.rectArea[w]=v,w++}else if(l.isPointLight){let v=t.get(l);if(v.color.copy(l.color).multiplyScalar(l.intensity*_),v.distance=l.distance,v.decay=l.decay,l.castShadow){let T=l.shadow,I=i.get(l);I.shadowBias=T.bias,I.shadowNormalBias=T.normalBias,I.shadowRadius=T.radius,I.shadowMapSize=T.mapSize,I.shadowCameraNear=T.camera.near,I.shadowCameraFar=T.camera.far,s.pointShadow[x]=I,s.pointShadowMap[x]=P,s.pointShadowMatrix[x]=l.shadow.matrix,O++}s.point[x]=v,x++}else if(l.isHemisphereLight){let v=t.get(l);v.skyColor.copy(l.color).multiplyScalar(N*_),v.groundColor.copy(l.groundColor).multiplyScalar(N*_),s.hemi[A]=v,A++}}w>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_FLOAT_1,s.rectAreaLTC2=Ge.LTC_FLOAT_2):(s.rectAreaLTC1=Ge.LTC_HALF_1,s.rectAreaLTC2=Ge.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_FLOAT_1,s.rectAreaLTC2=Ge.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_HALF_1,s.rectAreaLTC2=Ge.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=m,s.ambient[1]=g,s.ambient[2]=S;let j=s.hash;(j.directionalLength!==C||j.pointLength!==x||j.spotLength!==y||j.rectAreaLength!==w||j.hemiLength!==A||j.numDirectionalShadows!==R||j.numPointShadows!==O||j.numSpotShadows!==z||j.numSpotMaps!==G||j.numLightProbes!==D)&&(s.directional.length=C,s.spot.length=y,s.rectArea.length=w,s.point.length=x,s.hemi.length=A,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=z,s.spotShadowMap.length=z,s.directionalShadowMatrix.length=R,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=z+G-Q,s.spotLightMap.length=G,s.numSpotLightShadowsWithMaps=Q,s.numLightProbes=D,j.directionalLength=C,j.pointLength=x,j.spotLength=y,j.rectAreaLength=w,j.hemiLength=A,j.numDirectionalShadows=R,j.numPointShadows=O,j.numSpotShadows=z,j.numSpotMaps=G,j.numLightProbes=D,s.version=rg++)}function h(u,p){let m=0,g=0,S=0,C=0,x=0,y=p.matrixWorldInverse;for(let w=0,A=u.length;w<A;w++){let R=u[w];if(R.isDirectionalLight){let O=s.directional[m];O.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(y),m++}else if(R.isSpotLight){let O=s.spot[S];O.position.setFromMatrixPosition(R.matrixWorld),O.position.applyMatrix4(y),O.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(y),S++}else if(R.isRectAreaLight){let O=s.rectArea[C];O.position.setFromMatrixPosition(R.matrixWorld),O.position.applyMatrix4(y),o.identity(),a.copy(R.matrixWorld),a.premultiply(y),o.extractRotation(a),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),O.halfWidth.applyMatrix4(o),O.halfHeight.applyMatrix4(o),C++}else if(R.isPointLight){let O=s.point[g];O.position.setFromMatrixPosition(R.matrixWorld),O.position.applyMatrix4(y),g++}else if(R.isHemisphereLight){let O=s.hemi[x];O.direction.setFromMatrixPosition(R.matrixWorld),O.direction.transformDirection(y),x++}}}return{setup:c,setupView:h,state:s}}function Eh(n,e){let t=new og(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(p){i.push(p)}function o(p){s.push(p)}function c(p){t.setup(i,p)}function h(p){t.setupView(i,p)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function lg(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),c;return o===void 0?(c=new Eh(n,e),t.set(r,[c])):a>=o.length?(c=new Eh(n,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var rl=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},cg=`void main() {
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
}`;function ug(n,e,t){let i=new fr,s=new De,r=new De,a=new Xt,o=new rl({depthPacking:gf}),c=new al,h={},u=t.maxTextureSize,p={[Fi]:Tn,[Tn]:Fi,[_i]:_i},m=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:cg,fragmentShader:hg}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let S=new dn;S.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new Gt(S,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let y=this.type;this.render=function(z,G,Q){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||z.length===0)return;let D=n.getRenderTarget(),_=n.getActiveCubeFace(),j=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Di),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let de=y!==yi&&this.type===yi,l=y===yi&&this.type!==yi;for(let L=0,N=z.length;L<N;L++){let q=z[L],P=q.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let v=P.getFrameExtents();if(s.multiply(v),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/v.x),s.x=r.x*v.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/v.y),s.y=r.y*v.y,P.mapSize.y=r.y)),P.map===null||de===!0||l===!0){let I=this.type!==yi?{minFilter:un,magFilter:un}:{};P.map!==null&&P.map.dispose(),P.map=new bi(s.x,s.y,I),P.map.texture.name=q.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();let T=P.getViewportCount();for(let I=0;I<T;I++){let ie=P.getViewport(I);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),Z.viewport(a),P.updateMatrices(q,I),i=P.getFrustum(),R(G,Q,P.camera,q,this.type)}P.isPointLightShadow!==!0&&this.type===yi&&w(P,Q),P.needsUpdate=!1}y=this.type,x.needsUpdate=!1,n.setRenderTarget(D,_,j)};function w(z,G){let Q=e.update(C);m.defines.VSM_SAMPLES!==z.blurSamples&&(m.defines.VSM_SAMPLES=z.blurSamples,g.defines.VSM_SAMPLES=z.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new bi(s.x,s.y)),m.uniforms.shadow_pass.value=z.map.texture,m.uniforms.resolution.value=z.mapSize,m.uniforms.radius.value=z.radius,n.setRenderTarget(z.mapPass),n.clear(),n.renderBufferDirect(G,null,Q,m,C,null),g.uniforms.shadow_pass.value=z.mapPass.texture,g.uniforms.resolution.value=z.mapSize,g.uniforms.radius.value=z.radius,n.setRenderTarget(z.map),n.clear(),n.renderBufferDirect(G,null,Q,g,C,null)}function A(z,G,Q,D){let _=null,j=Q.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(j!==void 0)_=j;else if(_=Q.isPointLight===!0?c:o,n.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0){let Z=_.uuid,de=G.uuid,l=h[Z];l===void 0&&(l={},h[Z]=l);let L=l[de];L===void 0&&(L=_.clone(),l[de]=L,G.addEventListener("dispose",O)),_=L}if(_.visible=G.visible,_.wireframe=G.wireframe,D===yi?_.side=G.shadowSide!==null?G.shadowSide:G.side:_.side=G.shadowSide!==null?G.shadowSide:p[G.side],_.alphaMap=G.alphaMap,_.alphaTest=G.alphaTest,_.map=G.map,_.clipShadows=G.clipShadows,_.clippingPlanes=G.clippingPlanes,_.clipIntersection=G.clipIntersection,_.displacementMap=G.displacementMap,_.displacementScale=G.displacementScale,_.displacementBias=G.displacementBias,_.wireframeLinewidth=G.wireframeLinewidth,_.linewidth=G.linewidth,Q.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let Z=n.properties.get(_);Z.light=Q}return _}function R(z,G,Q,D,_){if(z.visible===!1)return;if(z.layers.test(G.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&_===yi)&&(!z.frustumCulled||i.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,z.matrixWorld);let de=e.update(z),l=z.material;if(Array.isArray(l)){let L=de.groups;for(let N=0,q=L.length;N<q;N++){let P=L[N],v=l[P.materialIndex];if(v&&v.visible){let T=A(z,v,D,_);z.onBeforeShadow(n,z,G,Q,de,T,P),n.renderBufferDirect(Q,null,de,T,z,P),z.onAfterShadow(n,z,G,Q,de,T,P)}}}else if(l.visible){let L=A(z,l,D,_);z.onBeforeShadow(n,z,G,Q,de,L,null),n.renderBufferDirect(Q,null,de,L,z,null),z.onAfterShadow(n,z,G,Q,de,L,null)}}let Z=z.children;for(let de=0,l=Z.length;de<l;de++)R(Z[de],G,Q,D,_)}function O(z){z.target.removeEventListener("dispose",O);for(let Q in h){let D=h[Q],_=z.target.uuid;_ in D&&(D[_].dispose(),delete D[_])}}}function fg(n,e,t){let i=t.isWebGL2;function s(){let te=!1,He=new Xt,We=null,nt=new Xt(0,0,0,0);return{setMask:function(Ve){We!==Ve&&!te&&(n.colorMask(Ve,Ve,Ve,Ve),We=Ve)},setLocked:function(Ve){te=Ve},setClear:function(Ve,gt,pt,It,Jt){Jt===!0&&(Ve*=It,gt*=It,pt*=It),He.set(Ve,gt,pt,It),nt.equals(He)===!1&&(n.clearColor(Ve,gt,pt,It),nt.copy(He))},reset:function(){te=!1,We=null,nt.set(-1,0,0,0)}}}function r(){let te=!1,He=null,We=null,nt=null;return{setTest:function(Ve){Ve?ke(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(Ve){He!==Ve&&!te&&(n.depthMask(Ve),He=Ve)},setFunc:function(Ve){if(We!==Ve){switch(Ve){case Wu:n.depthFunc(n.NEVER);break;case Xu:n.depthFunc(n.ALWAYS);break;case qu:n.depthFunc(n.LESS);break;case oa:n.depthFunc(n.LEQUAL);break;case $u:n.depthFunc(n.EQUAL);break;case Yu:n.depthFunc(n.GEQUAL);break;case ju:n.depthFunc(n.GREATER);break;case Zu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}We=Ve}},setLocked:function(Ve){te=Ve},setClear:function(Ve){nt!==Ve&&(n.clearDepth(Ve),nt=Ve)},reset:function(){te=!1,He=null,We=null,nt=null}}}function a(){let te=!1,He=null,We=null,nt=null,Ve=null,gt=null,pt=null,It=null,Jt=null;return{setTest:function(it){te||(it?ke(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(it){He!==it&&!te&&(n.stencilMask(it),He=it)},setFunc:function(it,Bt,vn){(We!==it||nt!==Bt||Ve!==vn)&&(n.stencilFunc(it,Bt,vn),We=it,nt=Bt,Ve=vn)},setOp:function(it,Bt,vn){(gt!==it||pt!==Bt||It!==vn)&&(n.stencilOp(it,Bt,vn),gt=it,pt=Bt,It=vn)},setLocked:function(it){te=it},setClear:function(it){Jt!==it&&(n.clearStencil(it),Jt=it)},reset:function(){te=!1,He=null,We=null,nt=null,Ve=null,gt=null,pt=null,It=null,Jt=null}}}let o=new s,c=new r,h=new a,u=new WeakMap,p=new WeakMap,m={},g={},S=new WeakMap,C=[],x=null,y=!1,w=null,A=null,R=null,O=null,z=null,G=null,Q=null,D=new Ke(0,0,0),_=0,j=!1,Z=null,de=null,l=null,L=null,N=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,v=0,T=n.getParameter(n.VERSION);T.indexOf("WebGL")!==-1?(v=parseFloat(/^WebGL (\d)/.exec(T)[1]),P=v>=1):T.indexOf("OpenGL ES")!==-1&&(v=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),P=v>=2);let I=null,ie={},J=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),pe=new Xt().fromArray(J),be=new Xt().fromArray(ee);function Ce(te,He,We,nt){let Ve=new Uint8Array(4),gt=n.createTexture();n.bindTexture(te,gt),n.texParameteri(te,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(te,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pt=0;pt<We;pt++)i&&(te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY)?n.texImage3D(He,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,Ve):n.texImage2D(He+pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ve);return gt}let Pe={};Pe[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Pe[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),ke(n.DEPTH_TEST),c.setFunc(oa),Oe(!1),W(ac),ke(n.CULL_FACE),ge(Di);function ke(te){m[te]!==!0&&(n.enable(te),m[te]=!0)}function Be(te){m[te]!==!1&&(n.disable(te),m[te]=!1)}function Qe(te,He){return g[te]!==He?(n.bindFramebuffer(te,He),g[te]=He,i&&(te===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=He),te===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=He)),!0):!1}function K(te,He){let We=C,nt=!1;if(te)if(We=S.get(He),We===void 0&&(We=[],S.set(He,We)),te.isWebGLMultipleRenderTargets){let Ve=te.texture;if(We.length!==Ve.length||We[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,pt=Ve.length;gt<pt;gt++)We[gt]=n.COLOR_ATTACHMENT0+gt;We.length=Ve.length,nt=!0}}else We[0]!==n.COLOR_ATTACHMENT0&&(We[0]=n.COLOR_ATTACHMENT0,nt=!0);else We[0]!==n.BACK&&(We[0]=n.BACK,nt=!0);nt&&(t.isWebGL2?n.drawBuffers(We):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(We))}function Le(te){return x!==te?(n.useProgram(te),x=te,!0):!1}let me={[qi]:n.FUNC_ADD,[Ru]:n.FUNC_SUBTRACT,[Pu]:n.FUNC_REVERSE_SUBTRACT};if(i)me[cc]=n.MIN,me[hc]=n.MAX;else{let te=e.get("EXT_blend_minmax");te!==null&&(me[cc]=te.MIN_EXT,me[hc]=te.MAX_EXT)}let Te={[ku]:n.ZERO,[Lu]:n.ONE,[Iu]:n.SRC_COLOR,[zo]:n.SRC_ALPHA,[Bu]:n.SRC_ALPHA_SATURATE,[Ou]:n.DST_COLOR,[Du]:n.DST_ALPHA,[Uu]:n.ONE_MINUS_SRC_COLOR,[Vo]:n.ONE_MINUS_SRC_ALPHA,[Fu]:n.ONE_MINUS_DST_COLOR,[Nu]:n.ONE_MINUS_DST_ALPHA,[zu]:n.CONSTANT_COLOR,[Vu]:n.ONE_MINUS_CONSTANT_COLOR,[Gu]:n.CONSTANT_ALPHA,[Hu]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(te,He,We,nt,Ve,gt,pt,It,Jt,it){if(te===Di){y===!0&&(Be(n.BLEND),y=!1);return}if(y===!1&&(ke(n.BLEND),y=!0),te!==Cu){if(te!==w||it!==j){if((A!==qi||z!==qi)&&(n.blendEquation(n.FUNC_ADD),A=qi,z=qi),it)switch(te){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case aa:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}else switch(te){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case aa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}R=null,O=null,G=null,Q=null,D.set(0,0,0),_=0,w=te,j=it}return}Ve=Ve||He,gt=gt||We,pt=pt||nt,(He!==A||Ve!==z)&&(n.blendEquationSeparate(me[He],me[Ve]),A=He,z=Ve),(We!==R||nt!==O||gt!==G||pt!==Q)&&(n.blendFuncSeparate(Te[We],Te[nt],Te[gt],Te[pt]),R=We,O=nt,G=gt,Q=pt),(It.equals(D)===!1||Jt!==_)&&(n.blendColor(It.r,It.g,It.b,Jt),D.copy(It),_=Jt),w=te,j=!1}function ze(te,He){te.side===_i?Be(n.CULL_FACE):ke(n.CULL_FACE);let We=te.side===Tn;He&&(We=!We),Oe(We),te.blending===ks&&te.transparent===!1?ge(Di):ge(te.blending,te.blendEquation,te.blendSrc,te.blendDst,te.blendEquationAlpha,te.blendSrcAlpha,te.blendDstAlpha,te.blendColor,te.blendAlpha,te.premultipliedAlpha),c.setFunc(te.depthFunc),c.setTest(te.depthTest),c.setMask(te.depthWrite),o.setMask(te.colorWrite);let nt=te.stencilWrite;h.setTest(nt),nt&&(h.setMask(te.stencilWriteMask),h.setFunc(te.stencilFunc,te.stencilRef,te.stencilFuncMask),h.setOp(te.stencilFail,te.stencilZFail,te.stencilZPass)),oe(te.polygonOffset,te.polygonOffsetFactor,te.polygonOffsetUnits),te.alphaToCoverage===!0?ke(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(te){Z!==te&&(te?n.frontFace(n.CW):n.frontFace(n.CCW),Z=te)}function W(te){te!==Tu?(ke(n.CULL_FACE),te!==de&&(te===ac?n.cullFace(n.BACK):te===Eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),de=te}function F(te){te!==l&&(P&&n.lineWidth(te),l=te)}function oe(te,He,We){te?(ke(n.POLYGON_OFFSET_FILL),(L!==He||N!==We)&&(n.polygonOffset(He,We),L=He,N=We)):Be(n.POLYGON_OFFSET_FILL)}function we(te){te?ke(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function Me(te){te===void 0&&(te=n.TEXTURE0+q-1),I!==te&&(n.activeTexture(te),I=te)}function ve(te,He,We){We===void 0&&(I===null?We=n.TEXTURE0+q-1:We=I);let nt=ie[We];nt===void 0&&(nt={type:void 0,texture:void 0},ie[We]=nt),(nt.type!==te||nt.texture!==He)&&(I!==We&&(n.activeTexture(We),I=We),n.bindTexture(te,He||Pe[te]),nt.type=te,nt.texture=He)}function qe(){let te=ie[I];te!==void 0&&te.type!==void 0&&(n.bindTexture(te.type,null),te.type=void 0,te.texture=void 0)}function Re(){try{n.compressedTexImage2D.apply(n,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Fe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ze(){try{n.texSubImage2D.apply(n,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function st(){try{n.texSubImage3D.apply(n,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ee(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ye(){try{n.texStorage2D.apply(n,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Je(){try{n.texImage2D.apply(n,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function ct(te){pe.equals(te)===!1&&(n.scissor(te.x,te.y,te.z,te.w),pe.copy(te))}function tt(te){be.equals(te)===!1&&(n.viewport(te.x,te.y,te.z,te.w),be.copy(te))}function St(te,He){let We=p.get(He);We===void 0&&(We=new WeakMap,p.set(He,We));let nt=We.get(te);nt===void 0&&(nt=n.getUniformBlockIndex(He,te.name),We.set(te,nt))}function mt(te,He){let nt=p.get(He).get(te);u.get(He)!==nt&&(n.uniformBlockBinding(He,nt,te.__bindingPointIndex),u.set(He,nt))}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),m={},I=null,ie={},g={},S=new WeakMap,C=[],x=null,y=!1,w=null,A=null,R=null,O=null,z=null,G=null,Q=null,D=new Ke(0,0,0),_=0,j=!1,Z=null,de=null,l=null,L=null,N=null,pe.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:ke,disable:Be,bindFramebuffer:Qe,drawBuffers:K,useProgram:Le,setBlending:ge,setMaterial:ze,setFlipSided:Oe,setCullFace:W,setLineWidth:F,setPolygonOffset:oe,setScissorTest:we,activeTexture:Me,bindTexture:ve,unbindTexture:qe,compressedTexImage2D:Re,compressedTexImage3D:Fe,texImage2D:Je,texImage3D:Ne,updateUBOMapping:St,uniformBlockBinding:mt,texStorage2D:Ye,texStorage3D:lt,texSubImage2D:Ze,texSubImage3D:st,compressedTexSubImage2D:Ee,compressedTexSubImage3D:ot,scissor:ct,viewport:tt,reset:Ae}}function dg(n,e,t,i,s,r,a){let o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,p,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(W,F){return g?new OffscreenCanvas(W,F):ur("canvas")}function C(W,F,oe,we){let Me=1;if((W.width>we||W.height>we)&&(Me=we/Math.max(W.width,W.height)),Me<1||F===!0)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap){let ve=F?$o:Math.floor,qe=ve(Me*W.width),Re=ve(Me*W.height);p===void 0&&(p=S(qe,Re));let Fe=oe?S(qe,Re):p;return Fe.width=qe,Fe.height=Re,Fe.getContext("2d").drawImage(W,0,0,qe,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+qe+"x"+Re+")."),Fe}else return"data"in W&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),W;return W}function x(W){return Hc(W.width)&&Hc(W.height)}function y(W){return o?!1:W.wrapS!==Xn||W.wrapT!==Xn||W.minFilter!==un&&W.minFilter!==Dn}function w(W,F){return W.generateMipmaps&&F&&W.minFilter!==un&&W.minFilter!==Dn}function A(W){n.generateMipmap(W)}function R(W,F,oe,we,Me=!1){if(o===!1)return F;if(W!==null){if(n[W]!==void 0)return n[W];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let ve=F;if(F===n.RED&&(oe===n.FLOAT&&(ve=n.R32F),oe===n.HALF_FLOAT&&(ve=n.R16F),oe===n.UNSIGNED_BYTE&&(ve=n.R8)),F===n.RED_INTEGER&&(oe===n.UNSIGNED_BYTE&&(ve=n.R8UI),oe===n.UNSIGNED_SHORT&&(ve=n.R16UI),oe===n.UNSIGNED_INT&&(ve=n.R32UI),oe===n.BYTE&&(ve=n.R8I),oe===n.SHORT&&(ve=n.R16I),oe===n.INT&&(ve=n.R32I)),F===n.RG&&(oe===n.FLOAT&&(ve=n.RG32F),oe===n.HALF_FLOAT&&(ve=n.RG16F),oe===n.UNSIGNED_BYTE&&(ve=n.RG8)),F===n.RGBA){let qe=Me?ha:Pt.getTransfer(we);oe===n.FLOAT&&(ve=n.RGBA32F),oe===n.HALF_FLOAT&&(ve=n.RGBA16F),oe===n.UNSIGNED_BYTE&&(ve=qe===Ot?n.SRGB8_ALPHA8:n.RGBA8),oe===n.UNSIGNED_SHORT_4_4_4_4&&(ve=n.RGBA4),oe===n.UNSIGNED_SHORT_5_5_5_1&&(ve=n.RGB5_A1)}return(ve===n.R16F||ve===n.R32F||ve===n.RG16F||ve===n.RG32F||ve===n.RGBA16F||ve===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function O(W,F,oe){return w(W,oe)===!0||W.isFramebufferTexture&&W.minFilter!==un&&W.minFilter!==Dn?Math.log2(Math.max(F.width,F.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?F.mipmaps.length:1}function z(W){return W===un||W===uc||W===so?n.NEAREST:n.LINEAR}function G(W){let F=W.target;F.removeEventListener("dispose",G),D(F),F.isVideoTexture&&u.delete(F)}function Q(W){let F=W.target;F.removeEventListener("dispose",Q),j(F)}function D(W){let F=i.get(W);if(F.__webglInit===void 0)return;let oe=W.source,we=m.get(oe);if(we){let Me=we[F.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&_(W),Object.keys(we).length===0&&m.delete(oe)}i.remove(W)}function _(W){let F=i.get(W);n.deleteTexture(F.__webglTexture);let oe=W.source,we=m.get(oe);delete we[F.__cacheKey],a.memory.textures--}function j(W){let F=W.texture,oe=i.get(W),we=i.get(F);if(we.__webglTexture!==void 0&&(n.deleteTexture(we.__webglTexture),a.memory.textures--),W.depthTexture&&W.depthTexture.dispose(),W.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(oe.__webglFramebuffer[Me]))for(let ve=0;ve<oe.__webglFramebuffer[Me].length;ve++)n.deleteFramebuffer(oe.__webglFramebuffer[Me][ve]);else n.deleteFramebuffer(oe.__webglFramebuffer[Me]);oe.__webglDepthbuffer&&n.deleteRenderbuffer(oe.__webglDepthbuffer[Me])}else{if(Array.isArray(oe.__webglFramebuffer))for(let Me=0;Me<oe.__webglFramebuffer.length;Me++)n.deleteFramebuffer(oe.__webglFramebuffer[Me]);else n.deleteFramebuffer(oe.__webglFramebuffer);if(oe.__webglDepthbuffer&&n.deleteRenderbuffer(oe.__webglDepthbuffer),oe.__webglMultisampledFramebuffer&&n.deleteFramebuffer(oe.__webglMultisampledFramebuffer),oe.__webglColorRenderbuffer)for(let Me=0;Me<oe.__webglColorRenderbuffer.length;Me++)oe.__webglColorRenderbuffer[Me]&&n.deleteRenderbuffer(oe.__webglColorRenderbuffer[Me]);oe.__webglDepthRenderbuffer&&n.deleteRenderbuffer(oe.__webglDepthRenderbuffer)}if(W.isWebGLMultipleRenderTargets)for(let Me=0,ve=F.length;Me<ve;Me++){let qe=i.get(F[Me]);qe.__webglTexture&&(n.deleteTexture(qe.__webglTexture),a.memory.textures--),i.remove(F[Me])}i.remove(F),i.remove(W)}let Z=0;function de(){Z=0}function l(){let W=Z;return W>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+W+" texture units while this GPU supports only "+s.maxTextures),Z+=1,W}function L(W){let F=[];return F.push(W.wrapS),F.push(W.wrapT),F.push(W.wrapR||0),F.push(W.magFilter),F.push(W.minFilter),F.push(W.anisotropy),F.push(W.internalFormat),F.push(W.format),F.push(W.type),F.push(W.generateMipmaps),F.push(W.premultiplyAlpha),F.push(W.flipY),F.push(W.unpackAlignment),F.push(W.colorSpace),F.join()}function N(W,F){let oe=i.get(W);if(W.isVideoTexture&&ze(W),W.isRenderTargetTexture===!1&&W.version>0&&oe.__version!==W.version){let we=W.image;if(we===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(oe,W,F);return}}t.bindTexture(n.TEXTURE_2D,oe.__webglTexture,n.TEXTURE0+F)}function q(W,F){let oe=i.get(W);if(W.version>0&&oe.__version!==W.version){pe(oe,W,F);return}t.bindTexture(n.TEXTURE_2D_ARRAY,oe.__webglTexture,n.TEXTURE0+F)}function P(W,F){let oe=i.get(W);if(W.version>0&&oe.__version!==W.version){pe(oe,W,F);return}t.bindTexture(n.TEXTURE_3D,oe.__webglTexture,n.TEXTURE0+F)}function v(W,F){let oe=i.get(W);if(W.version>0&&oe.__version!==W.version){be(oe,W,F);return}t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture,n.TEXTURE0+F)}let T={[$n]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},I={[un]:n.NEAREST,[uc]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[af]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},ie={[_f]:n.NEVER,[wf]:n.ALWAYS,[xf]:n.LESS,[$h]:n.LEQUAL,[vf]:n.EQUAL,[Sf]:n.GEQUAL,[bf]:n.GREATER,[Mf]:n.NOTEQUAL};function J(W,F,oe){if(oe?(n.texParameteri(W,n.TEXTURE_WRAP_S,T[F.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,T[F.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,T[F.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,I[F.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,I[F.minFilter])):(n.texParameteri(W,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(W,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(F.wrapS!==Xn||F.wrapT!==Xn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(W,n.TEXTURE_MAG_FILTER,z(F.magFilter)),n.texParameteri(W,n.TEXTURE_MIN_FILTER,z(F.minFilter)),F.minFilter!==un&&F.minFilter!==Dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),F.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,ie[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let we=e.get("EXT_texture_filter_anisotropic");if(F.magFilter===un||F.minFilter!==so&&F.minFilter!==cr||F.type===Ui&&e.has("OES_texture_float_linear")===!1||o===!1&&F.type===hr&&e.has("OES_texture_half_float_linear")===!1)return;(F.anisotropy>1||i.get(F).__currentAnisotropy)&&(n.texParameterf(W,we.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,s.getMaxAnisotropy())),i.get(F).__currentAnisotropy=F.anisotropy)}}function ee(W,F){let oe=!1;W.__webglInit===void 0&&(W.__webglInit=!0,F.addEventListener("dispose",G));let we=F.source,Me=m.get(we);Me===void 0&&(Me={},m.set(we,Me));let ve=L(F);if(ve!==W.__cacheKey){Me[ve]===void 0&&(Me[ve]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,oe=!0),Me[ve].usedTimes++;let qe=Me[W.__cacheKey];qe!==void 0&&(Me[W.__cacheKey].usedTimes--,qe.usedTimes===0&&_(F)),W.__cacheKey=ve,W.__webglTexture=Me[ve].texture}return oe}function pe(W,F,oe){let we=n.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(we=n.TEXTURE_2D_ARRAY),F.isData3DTexture&&(we=n.TEXTURE_3D);let Me=ee(W,F),ve=F.source;t.bindTexture(we,W.__webglTexture,n.TEXTURE0+oe);let qe=i.get(ve);if(ve.version!==qe.__version||Me===!0){t.activeTexture(n.TEXTURE0+oe);let Re=Pt.getPrimaries(Pt.workingColorSpace),Fe=F.colorSpace===Nn?null:Pt.getPrimaries(F.colorSpace),Ze=F.colorSpace===Nn||Re===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,F.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,F.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let st=y(F)&&x(F.image)===!1,Ee=C(F.image,st,!1,s.maxTextureSize);Ee=Oe(F,Ee);let ot=x(Ee)||o,Ye=r.convert(F.format,F.colorSpace),lt=r.convert(F.type),Je=R(F.internalFormat,Ye,lt,F.colorSpace,F.isVideoTexture);J(we,F,ot);let Ne,ct=F.mipmaps,tt=o&&F.isVideoTexture!==!0&&Je!==Xh,St=qe.__version===void 0||Me===!0,mt=O(F,Ee,ot);if(F.isDepthTexture)Je=n.DEPTH_COMPONENT,o?F.type===Ui?Je=n.DEPTH_COMPONENT32F:F.type===Ii?Je=n.DEPTH_COMPONENT24:F.type===Yi?Je=n.DEPTH24_STENCIL8:Je=n.DEPTH_COMPONENT16:F.type===Ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),F.format===ji&&Je===n.DEPTH_COMPONENT&&F.type!==Pl&&F.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),F.type=Ii,lt=r.convert(F.type)),F.format===Ns&&Je===n.DEPTH_COMPONENT&&(Je=n.DEPTH_STENCIL,F.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),F.type=Yi,lt=r.convert(F.type))),St&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Je,Ee.width,Ee.height):t.texImage2D(n.TEXTURE_2D,0,Je,Ee.width,Ee.height,0,Ye,lt,null));else if(F.isDataTexture)if(ct.length>0&&ot){tt&&St&&t.texStorage2D(n.TEXTURE_2D,mt,Je,ct[0].width,ct[0].height);for(let Ae=0,te=ct.length;Ae<te;Ae++)Ne=ct[Ae],tt?t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,Ne.width,Ne.height,Ye,lt,Ne.data):t.texImage2D(n.TEXTURE_2D,Ae,Je,Ne.width,Ne.height,0,Ye,lt,Ne.data);F.generateMipmaps=!1}else tt?(St&&t.texStorage2D(n.TEXTURE_2D,mt,Je,Ee.width,Ee.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Ye,lt,Ee.data)):t.texImage2D(n.TEXTURE_2D,0,Je,Ee.width,Ee.height,0,Ye,lt,Ee.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){tt&&St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Je,ct[0].width,ct[0].height,Ee.depth);for(let Ae=0,te=ct.length;Ae<te;Ae++)Ne=ct[Ae],F.format!==qn?Ye!==null?tt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,Ne.width,Ne.height,Ee.depth,Ye,Ne.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ae,Je,Ne.width,Ne.height,Ee.depth,0,Ne.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,Ne.width,Ne.height,Ee.depth,Ye,lt,Ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ae,Je,Ne.width,Ne.height,Ee.depth,0,Ye,lt,Ne.data)}else{tt&&St&&t.texStorage2D(n.TEXTURE_2D,mt,Je,ct[0].width,ct[0].height);for(let Ae=0,te=ct.length;Ae<te;Ae++)Ne=ct[Ae],F.format!==qn?Ye!==null?tt?t.compressedTexSubImage2D(n.TEXTURE_2D,Ae,0,0,Ne.width,Ne.height,Ye,Ne.data):t.compressedTexImage2D(n.TEXTURE_2D,Ae,Je,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,Ne.width,Ne.height,Ye,lt,Ne.data):t.texImage2D(n.TEXTURE_2D,Ae,Je,Ne.width,Ne.height,0,Ye,lt,Ne.data)}else if(F.isDataArrayTexture)tt?(St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Je,Ee.width,Ee.height,Ee.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ye,lt,Ee.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Je,Ee.width,Ee.height,Ee.depth,0,Ye,lt,Ee.data);else if(F.isData3DTexture)tt?(St&&t.texStorage3D(n.TEXTURE_3D,mt,Je,Ee.width,Ee.height,Ee.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ye,lt,Ee.data)):t.texImage3D(n.TEXTURE_3D,0,Je,Ee.width,Ee.height,Ee.depth,0,Ye,lt,Ee.data);else if(F.isFramebufferTexture){if(St)if(tt)t.texStorage2D(n.TEXTURE_2D,mt,Je,Ee.width,Ee.height);else{let Ae=Ee.width,te=Ee.height;for(let He=0;He<mt;He++)t.texImage2D(n.TEXTURE_2D,He,Je,Ae,te,0,Ye,lt,null),Ae>>=1,te>>=1}}else if(ct.length>0&&ot){tt&&St&&t.texStorage2D(n.TEXTURE_2D,mt,Je,ct[0].width,ct[0].height);for(let Ae=0,te=ct.length;Ae<te;Ae++)Ne=ct[Ae],tt?t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,Ye,lt,Ne):t.texImage2D(n.TEXTURE_2D,Ae,Je,Ye,lt,Ne);F.generateMipmaps=!1}else tt?(St&&t.texStorage2D(n.TEXTURE_2D,mt,Je,Ee.width,Ee.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ye,lt,Ee)):t.texImage2D(n.TEXTURE_2D,0,Je,Ye,lt,Ee);w(F,ot)&&A(we),qe.__version=ve.version,F.onUpdate&&F.onUpdate(F)}W.__version=F.version}function be(W,F,oe){if(F.image.length!==6)return;let we=ee(W,F),Me=F.source;t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+oe);let ve=i.get(Me);if(Me.version!==ve.__version||we===!0){t.activeTexture(n.TEXTURE0+oe);let qe=Pt.getPrimaries(Pt.workingColorSpace),Re=F.colorSpace===Nn?null:Pt.getPrimaries(F.colorSpace),Fe=F.colorSpace===Nn||qe===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,F.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,F.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ze=F.isCompressedTexture||F.image[0].isCompressedTexture,st=F.image[0]&&F.image[0].isDataTexture,Ee=[];for(let Ae=0;Ae<6;Ae++)!Ze&&!st?Ee[Ae]=C(F.image[Ae],!1,!0,s.maxCubemapSize):Ee[Ae]=st?F.image[Ae].image:F.image[Ae],Ee[Ae]=Oe(F,Ee[Ae]);let ot=Ee[0],Ye=x(ot)||o,lt=r.convert(F.format,F.colorSpace),Je=r.convert(F.type),Ne=R(F.internalFormat,lt,Je,F.colorSpace),ct=o&&F.isVideoTexture!==!0,tt=ve.__version===void 0||we===!0,St=O(F,ot,Ye);J(n.TEXTURE_CUBE_MAP,F,Ye);let mt;if(Ze){ct&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Ne,ot.width,ot.height);for(let Ae=0;Ae<6;Ae++){mt=Ee[Ae].mipmaps;for(let te=0;te<mt.length;te++){let He=mt[te];F.format!==qn?lt!==null?ct?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,te,0,0,He.width,He.height,lt,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,te,Ne,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,te,0,0,He.width,He.height,lt,Je,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,te,Ne,He.width,He.height,0,lt,Je,He.data)}}}else{mt=F.mipmaps,ct&&tt&&(mt.length>0&&St++,t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Ne,Ee[0].width,Ee[0].height));for(let Ae=0;Ae<6;Ae++)if(st){ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Ee[Ae].width,Ee[Ae].height,lt,Je,Ee[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ne,Ee[Ae].width,Ee[Ae].height,0,lt,Je,Ee[Ae].data);for(let te=0;te<mt.length;te++){let We=mt[te].image[Ae].image;ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,te+1,0,0,We.width,We.height,lt,Je,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,te+1,Ne,We.width,We.height,0,lt,Je,We.data)}}else{ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,lt,Je,Ee[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ne,lt,Je,Ee[Ae]);for(let te=0;te<mt.length;te++){let He=mt[te];ct?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,te+1,0,0,lt,Je,He.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,te+1,Ne,lt,Je,He.image[Ae])}}}w(F,Ye)&&A(n.TEXTURE_CUBE_MAP),ve.__version=Me.version,F.onUpdate&&F.onUpdate(F)}W.__version=F.version}function Ce(W,F,oe,we,Me,ve){let qe=r.convert(oe.format,oe.colorSpace),Re=r.convert(oe.type),Fe=R(oe.internalFormat,qe,Re,oe.colorSpace);if(!i.get(F).__hasExternalTextures){let st=Math.max(1,F.width>>ve),Ee=Math.max(1,F.height>>ve);Me===n.TEXTURE_3D||Me===n.TEXTURE_2D_ARRAY?t.texImage3D(Me,ve,Fe,st,Ee,F.depth,0,qe,Re,null):t.texImage2D(Me,ve,Fe,st,Ee,0,qe,Re,null)}t.bindFramebuffer(n.FRAMEBUFFER,W),ge(F)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,Me,i.get(oe).__webglTexture,0,Te(F)):(Me===n.TEXTURE_2D||Me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,we,Me,i.get(oe).__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(W,F,oe){if(n.bindRenderbuffer(n.RENDERBUFFER,W),F.depthBuffer&&!F.stencilBuffer){let we=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(oe||ge(F)){let Me=F.depthTexture;Me&&Me.isDepthTexture&&(Me.type===Ui?we=n.DEPTH_COMPONENT32F:Me.type===Ii&&(we=n.DEPTH_COMPONENT24));let ve=Te(F);ge(F)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,we,F.width,F.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,we,F.width,F.height)}else n.renderbufferStorage(n.RENDERBUFFER,we,F.width,F.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,W)}else if(F.depthBuffer&&F.stencilBuffer){let we=Te(F);oe&&ge(F)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,n.DEPTH24_STENCIL8,F.width,F.height):ge(F)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,n.DEPTH24_STENCIL8,F.width,F.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,W)}else{let we=F.isWebGLMultipleRenderTargets===!0?F.texture:[F.texture];for(let Me=0;Me<we.length;Me++){let ve=we[Me],qe=r.convert(ve.format,ve.colorSpace),Re=r.convert(ve.type),Fe=R(ve.internalFormat,qe,Re,ve.colorSpace),Ze=Te(F);oe&&ge(F)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,Fe,F.width,F.height):ge(F)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze,Fe,F.width,F.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,F.width,F.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(W,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,W),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(F.depthTexture).__webglTexture||F.depthTexture.image.width!==F.width||F.depthTexture.image.height!==F.height)&&(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),N(F.depthTexture,0);let we=i.get(F.depthTexture).__webglTexture,Me=Te(F);if(F.depthTexture.format===ji)ge(F)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,we,0,Me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,we,0);else if(F.depthTexture.format===Ns)ge(F)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,we,0,Me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function Be(W){let F=i.get(W),oe=W.isWebGLCubeRenderTarget===!0;if(W.depthTexture&&!F.__autoAllocateDepthBuffer){if(oe)throw new Error("target.depthTexture not supported in Cube render targets");ke(F.__webglFramebuffer,W)}else if(oe){F.__webglDepthbuffer=[];for(let we=0;we<6;we++)t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer[we]),F.__webglDepthbuffer[we]=n.createRenderbuffer(),Pe(F.__webglDepthbuffer[we],W,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer=n.createRenderbuffer(),Pe(F.__webglDepthbuffer,W,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(W,F,oe){let we=i.get(W);F!==void 0&&Ce(we.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),oe!==void 0&&Be(W)}function K(W){let F=W.texture,oe=i.get(W),we=i.get(F);W.addEventListener("dispose",Q),W.isWebGLMultipleRenderTargets!==!0&&(we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture()),we.__version=F.version,a.memory.textures++);let Me=W.isWebGLCubeRenderTarget===!0,ve=W.isWebGLMultipleRenderTargets===!0,qe=x(W)||o;if(Me){oe.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(o&&F.mipmaps&&F.mipmaps.length>0){oe.__webglFramebuffer[Re]=[];for(let Fe=0;Fe<F.mipmaps.length;Fe++)oe.__webglFramebuffer[Re][Fe]=n.createFramebuffer()}else oe.__webglFramebuffer[Re]=n.createFramebuffer()}else{if(o&&F.mipmaps&&F.mipmaps.length>0){oe.__webglFramebuffer=[];for(let Re=0;Re<F.mipmaps.length;Re++)oe.__webglFramebuffer[Re]=n.createFramebuffer()}else oe.__webglFramebuffer=n.createFramebuffer();if(ve)if(s.drawBuffers){let Re=W.texture;for(let Fe=0,Ze=Re.length;Fe<Ze;Fe++){let st=i.get(Re[Fe]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&W.samples>0&&ge(W)===!1){let Re=ve?F:[F];oe.__webglMultisampledFramebuffer=n.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let Fe=0;Fe<Re.length;Fe++){let Ze=Re[Fe];oe.__webglColorRenderbuffer[Fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,oe.__webglColorRenderbuffer[Fe]);let st=r.convert(Ze.format,Ze.colorSpace),Ee=r.convert(Ze.type),ot=R(Ze.internalFormat,st,Ee,Ze.colorSpace,W.isXRRenderTarget===!0),Ye=Te(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,ot,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,oe.__webglColorRenderbuffer[Fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(oe.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(oe.__webglDepthRenderbuffer,W,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,we.__webglTexture),J(n.TEXTURE_CUBE_MAP,F,qe);for(let Re=0;Re<6;Re++)if(o&&F.mipmaps&&F.mipmaps.length>0)for(let Fe=0;Fe<F.mipmaps.length;Fe++)Ce(oe.__webglFramebuffer[Re][Fe],W,F,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Fe);else Ce(oe.__webglFramebuffer[Re],W,F,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);w(F,qe)&&A(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){let Re=W.texture;for(let Fe=0,Ze=Re.length;Fe<Ze;Fe++){let st=Re[Fe],Ee=i.get(st);t.bindTexture(n.TEXTURE_2D,Ee.__webglTexture),J(n.TEXTURE_2D,st,qe),Ce(oe.__webglFramebuffer,W,st,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,0),w(st,qe)&&A(n.TEXTURE_2D)}t.unbindTexture()}else{let Re=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(o?Re=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Re,we.__webglTexture),J(Re,F,qe),o&&F.mipmaps&&F.mipmaps.length>0)for(let Fe=0;Fe<F.mipmaps.length;Fe++)Ce(oe.__webglFramebuffer[Fe],W,F,n.COLOR_ATTACHMENT0,Re,Fe);else Ce(oe.__webglFramebuffer,W,F,n.COLOR_ATTACHMENT0,Re,0);w(F,qe)&&A(Re),t.unbindTexture()}W.depthBuffer&&Be(W)}function Le(W){let F=x(W)||o,oe=W.isWebGLMultipleRenderTargets===!0?W.texture:[W.texture];for(let we=0,Me=oe.length;we<Me;we++){let ve=oe[we];if(w(ve,F)){let qe=W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Re=i.get(ve).__webglTexture;t.bindTexture(qe,Re),A(qe),t.unbindTexture()}}}function me(W){if(o&&W.samples>0&&ge(W)===!1){let F=W.isWebGLMultipleRenderTargets?W.texture:[W.texture],oe=W.width,we=W.height,Me=n.COLOR_BUFFER_BIT,ve=[],qe=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(W),Fe=W.isWebGLMultipleRenderTargets===!0;if(Fe)for(let Ze=0;Ze<F.length;Ze++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ze=0;Ze<F.length;Ze++){ve.push(n.COLOR_ATTACHMENT0+Ze),W.depthBuffer&&ve.push(qe);let st=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(st===!1&&(W.depthBuffer&&(Me|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&(Me|=n.STENCIL_BUFFER_BIT)),Fe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ze]),st===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[qe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[qe])),Fe){let Ee=i.get(F[Ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,oe,we,0,0,oe,we,Me,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Fe)for(let Ze=0;Ze<F.length;Ze++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ze,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ze]);let st=i.get(F[Ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ze,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function Te(W){return Math.min(s.maxSamples,W.samples)}function ge(W){let F=i.get(W);return o&&W.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function ze(W){let F=a.render.frame;u.get(W)!==F&&(u.set(W,F),W.update())}function Oe(W,F){let oe=W.colorSpace,we=W.format,Me=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||W.format===Xo||oe!==vi&&oe!==Nn&&(Pt.getTransfer(oe)===Ot?o===!1?e.has("EXT_sRGB")===!0&&we===qn?(W.format=Xo,W.minFilter=Dn,W.generateMipmaps=!1):F=pa.sRGBToLinear(F):(we!==qn||Me!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",oe)),F}this.allocateTextureUnit=l,this.resetTextureUnits=de,this.setTexture2D=N,this.setTexture2DArray=q,this.setTexture3D=P,this.setTextureCube=v,this.rebindTextures=Qe,this.setupRenderTarget=K,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ge}function pg(n,e,t){let i=t.isWebGL2;function s(r,a=Nn){let o,c=Pt.getTransfer(a);if(r===Oi)return n.UNSIGNED_BYTE;if(r===zh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Vh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===of)return n.BYTE;if(r===lf)return n.SHORT;if(r===Pl)return n.UNSIGNED_SHORT;if(r===Bh)return n.INT;if(r===Ii)return n.UNSIGNED_INT;if(r===Ui)return n.FLOAT;if(r===hr)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===cf)return n.ALPHA;if(r===qn)return n.RGBA;if(r===hf)return n.LUMINANCE;if(r===uf)return n.LUMINANCE_ALPHA;if(r===ji)return n.DEPTH_COMPONENT;if(r===Ns)return n.DEPTH_STENCIL;if(r===Xo)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ff)return n.RED;if(r===Gh)return n.RED_INTEGER;if(r===df)return n.RG;if(r===Hh)return n.RG_INTEGER;if(r===Wh)return n.RGBA_INTEGER;if(r===ro||r===ao||r===oo||r===lo)if(c===Ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ro)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ro)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ao)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===oo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===lo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fc||r===dc||r===pc||r===mc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===fc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===mc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===gc||r===yc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===gc)return c===Ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===yc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_c||r===xc||r===vc||r===bc||r===Mc||r===Sc||r===wc||r===Tc||r===Ec||r===Ac||r===Cc||r===Rc||r===Pc||r===kc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===_c)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===bc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Sc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Tc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ec)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ac)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Cc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Pc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===kc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===co||r===Lc||r===Ic)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===co)return c===Ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Lc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ic)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===pf||r===Uc||r===Dc||r===Nc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===co)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Uc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Dc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Yi?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ol=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qt=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let C of e.hand.values()){let x=t.getJointPose(C,i),y=this._getHandJoint(h,C);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}let u=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],m=u.position.distanceTo(p.position),g=.02,S=.005;h.inputState.pinching&&m>g+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=g-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ll=class extends Bi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,p=null,m=null,g=null,S=null,C=t.getContextAttributes(),x=null,y=null,w=[],A=[],R=new De,O=null,z=new Sn;z.layers.enable(1),z.viewport=new Xt;let G=new Sn;G.layers.enable(2),G.viewport=new Xt;let Q=[z,G],D=new ol;D.layers.enable(1),D.layers.enable(2);let _=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ee=w[J];return ee===void 0&&(ee=new rr,w[J]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(J){let ee=w[J];return ee===void 0&&(ee=new rr,w[J]=ee),ee.getGripSpace()},this.getHand=function(J){let ee=w[J];return ee===void 0&&(ee=new rr,w[J]=ee),ee.getHandSpace()};function Z(J){let ee=A.indexOf(J.inputSource);if(ee===-1)return;let pe=w[ee];pe!==void 0&&(pe.update(J.inputSource,J.frame,h||a),pe.dispatchEvent({type:J.type,data:J.inputSource}))}function de(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",de),s.removeEventListener("inputsourceschange",l);for(let J=0;J<w.length;J++){let ee=A[J];ee!==null&&(A[J]=null,w[J].disconnect(ee))}_=null,j=null,e.setRenderTarget(x),g=null,m=null,p=null,s=null,y=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(O),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return p},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",de),s.addEventListener("inputsourceschange",l),C.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:s.renderState.layers===void 0?C.antialias:!0,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new bi(g.framebufferWidth,g.framebufferHeight,{format:qn,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil})}else{let ee=null,pe=null,be=null;C.depth&&(be=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=C.stencil?Ns:ji,pe=C.stencil?Yi:Ii);let Ce={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};p=new XRWebGLBinding(s,t),m=p.createProjectionLayer(Ce),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new bi(m.textureWidth,m.textureHeight,{format:qn,type:Oi,depthTexture:new wa(m.textureWidth,m.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0});let Pe=e.properties.get(y);Pe.__ignoreDepthValues=m.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function l(J){for(let ee=0;ee<J.removed.length;ee++){let pe=J.removed[ee],be=A.indexOf(pe);be>=0&&(A[be]=null,w[be].disconnect(pe))}for(let ee=0;ee<J.added.length;ee++){let pe=J.added[ee],be=A.indexOf(pe);if(be===-1){for(let Pe=0;Pe<w.length;Pe++)if(Pe>=A.length){A.push(pe),be=Pe;break}else if(A[Pe]===null){A[Pe]=pe,be=Pe;break}if(be===-1)break}let Ce=w[be];Ce&&Ce.connect(pe)}}let L=new se,N=new se;function q(J,ee,pe){L.setFromMatrixPosition(ee.matrixWorld),N.setFromMatrixPosition(pe.matrixWorld);let be=L.distanceTo(N),Ce=ee.projectionMatrix.elements,Pe=pe.projectionMatrix.elements,ke=Ce[14]/(Ce[10]-1),Be=Ce[14]/(Ce[10]+1),Qe=(Ce[9]+1)/Ce[5],K=(Ce[9]-1)/Ce[5],Le=(Ce[8]-1)/Ce[0],me=(Pe[8]+1)/Pe[0],Te=ke*Le,ge=ke*me,ze=be/(-Le+me),Oe=ze*-Le;ee.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Oe),J.translateZ(ze),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let W=ke+ze,F=Be+ze,oe=Te-Oe,we=ge+(be-Oe),Me=Qe*Be/F*W,ve=K*Be/F*W;J.projectionMatrix.makePerspective(oe,we,Me,ve,W,F),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function P(J,ee){ee===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ee.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;D.near=G.near=z.near=J.near,D.far=G.far=z.far=J.far,(_!==D.near||j!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),_=D.near,j=D.far);let ee=J.parent,pe=D.cameras;P(D,ee);for(let be=0;be<pe.length;be++)P(pe[be],ee);pe.length===2?q(D,z,G):D.projectionMatrix.copy(z.projectionMatrix),v(J,D,ee)};function v(J,ee,pe){pe===null?J.matrix.copy(ee.matrixWorld):(J.matrix.copy(pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(ee.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ee.projectionMatrix),J.projectionMatrixInverse.copy(ee.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(m===null&&g===null))return c},this.setFoveation=function(J){c=J,m!==null&&(m.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)};let T=null;function I(J,ee){if(u=ee.getViewerPose(h||a),S=ee,u!==null){let pe=u.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let be=!1;pe.length!==D.cameras.length&&(D.cameras.length=0,be=!0);for(let Ce=0;Ce<pe.length;Ce++){let Pe=pe[Ce],ke=null;if(g!==null)ke=g.getViewport(Pe);else{let Qe=p.getViewSubImage(m,Pe);ke=Qe.viewport,Ce===0&&(e.setRenderTargetTextures(y,Qe.colorTexture,m.ignoreDepthValues?void 0:Qe.depthStencilTexture),e.setRenderTarget(y))}let Be=Q[Ce];Be===void 0&&(Be=new Sn,Be.layers.enable(Ce),Be.viewport=new Xt,Q[Ce]=Be),Be.matrix.fromArray(Pe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Pe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(ke.x,ke.y,ke.width,ke.height),Ce===0&&(D.matrix.copy(Be.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),be===!0&&D.cameras.push(Be)}}for(let pe=0;pe<w.length;pe++){let be=A[pe],Ce=w[pe];be!==null&&Ce!==void 0&&Ce.update(be,ee,h||a)}T&&T(J,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),S=null}let ie=new Jh;ie.setAnimationLoop(I),this.setAnimationLoop=function(J){T=J},this.dispose=function(){}}};function gg(n,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function i(x,y){y.color.getRGB(x.fogColor.value,Zh(n)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function s(x,y,w,A,R){y.isMeshBasicMaterial||y.isMeshLambertMaterial?r(x,y):y.isMeshToonMaterial?(r(x,y),p(x,y)):y.isMeshPhongMaterial?(r(x,y),u(x,y)):y.isMeshStandardMaterial?(r(x,y),m(x,y),y.isMeshPhysicalMaterial&&g(x,y,R)):y.isMeshMatcapMaterial?(r(x,y),S(x,y)):y.isMeshDepthMaterial?r(x,y):y.isMeshDistanceMaterial?(r(x,y),C(x,y)):y.isMeshNormalMaterial?r(x,y):y.isLineBasicMaterial?(a(x,y),y.isLineDashedMaterial&&o(x,y)):y.isPointsMaterial?c(x,y,w,A):y.isSpriteMaterial?h(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Tn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Tn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);let w=e.get(y).envMap;if(w&&(x.envMap.value=w,x.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap){x.lightMap.value=y.lightMap;let A=n._useLegacyLights===!0?Math.PI:1;x.lightMapIntensity.value=y.lightMapIntensity*A,t(y.lightMap,x.lightMapTransform)}y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function a(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function o(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function c(x,y,w,A){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*w,x.scale.value=A*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function h(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function u(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function p(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function m(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),e.get(y).envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function g(x,y,w){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Tn&&x.clearcoatNormalScale.value.negate())),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function S(x,y){y.matcap&&(x.matcap.value=y.matcap)}function C(x,y){let w=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yg(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(w,A){let R=A.program;i.uniformBlockBinding(w,R)}function h(w,A){let R=s[w.id];R===void 0&&(S(w),R=u(w),s[w.id]=R,w.addEventListener("dispose",x));let O=A.program;i.updateUBOMapping(w,O);let z=e.render.frame;r[w.id]!==z&&(m(w),r[w.id]=z)}function u(w){let A=p();w.__bindingPointIndex=A;let R=n.createBuffer(),O=w.__size,z=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,O,z),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,R),R}function p(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(w){let A=s[w.id],R=w.uniforms,O=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let z=0,G=R.length;z<G;z++){let Q=Array.isArray(R[z])?R[z]:[R[z]];for(let D=0,_=Q.length;D<_;D++){let j=Q[D];if(g(j,z,D,O)===!0){let Z=j.__offset,de=Array.isArray(j.value)?j.value:[j.value],l=0;for(let L=0;L<de.length;L++){let N=de[L],q=C(N);typeof N=="number"||typeof N=="boolean"?(j.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,Z+l,j.__data)):N.isMatrix3?(j.__data[0]=N.elements[0],j.__data[1]=N.elements[1],j.__data[2]=N.elements[2],j.__data[3]=0,j.__data[4]=N.elements[3],j.__data[5]=N.elements[4],j.__data[6]=N.elements[5],j.__data[7]=0,j.__data[8]=N.elements[6],j.__data[9]=N.elements[7],j.__data[10]=N.elements[8],j.__data[11]=0):(N.toArray(j.__data,l),l+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Z,j.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(w,A,R,O){let z=w.value,G=A+"_"+R;if(O[G]===void 0)return typeof z=="number"||typeof z=="boolean"?O[G]=z:O[G]=z.clone(),!0;{let Q=O[G];if(typeof z=="number"||typeof z=="boolean"){if(Q!==z)return O[G]=z,!0}else if(Q.equals(z)===!1)return Q.copy(z),!0}return!1}function S(w){let A=w.uniforms,R=0,O=16;for(let G=0,Q=A.length;G<Q;G++){let D=Array.isArray(A[G])?A[G]:[A[G]];for(let _=0,j=D.length;_<j;_++){let Z=D[_],de=Array.isArray(Z.value)?Z.value:[Z.value];for(let l=0,L=de.length;l<L;l++){let N=de[l],q=C(N),P=R%O;P!==0&&O-P<q.boundary&&(R+=O-P),Z.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=R,R+=q.storage}}}let z=R%O;return z>0&&(R+=O-z),w.__size=R,w.__cache={},this}function C(w){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),A}function x(w){let A=w.target;A.removeEventListener("dispose",x);let R=a.indexOf(A.__bindingPointIndex);a.splice(R,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function y(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:h,dispose:y}}var dr=class{constructor(e={}){let{canvas:t=Ef(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let m;i!==null?m=i.getContextAttributes().alpha:m=a;let g=new Uint32Array(4),S=new Int32Array(4),C=null,x=null,y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this._useLegacyLights=!1,this.toneMapping=Ni,this.toneMappingExposure=1;let A=this,R=!1,O=0,z=0,G=null,Q=-1,D=null,_=new Xt,j=new Xt,Z=null,de=new Ke(0),l=0,L=t.width,N=t.height,q=1,P=null,v=null,T=new Xt(0,0,L,N),I=new Xt(0,0,L,N),ie=!1,J=new fr,ee=!1,pe=!1,be=null,Ce=new $t,Pe=new De,ke=new se,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Qe(){return G===null?q:1}let K=i;function Le(H,he){for(let ue=0;ue<H.length;ue++){let fe=H[ue],le=t.getContext(fe,he);if(le!==null)return le}return null}try{let H={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",te,!1),t.addEventListener("webglcontextcreationerror",He,!1),K===null){let he=["webgl2","webgl","experimental-webgl"];if(A.isWebGL1Renderer===!0&&he.shift(),K=Le(he,H),K===null)throw Le(he)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&K instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),K.getShaderPrecisionFormat===void 0&&(K.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let me,Te,ge,ze,Oe,W,F,oe,we,Me,ve,qe,Re,Fe,Ze,st,Ee,ot,Ye,lt,Je,Ne,ct,tt;function St(){me=new Nm(K),Te=new Pm(K,me,e),me.init(Te),Ne=new pg(K,me,Te),ge=new fg(K,me,Te),ze=new Bm(K),Oe=new eg,W=new dg(K,me,ge,Oe,Te,Ne,ze),F=new Lm(A),oe=new Dm(A),we=new $f(K,Te),ct=new Cm(K,me,we,Te),Me=new Om(K,we,ze,ct),ve=new Hm(K,Me,we,ze),Ye=new Gm(K,Te,W),st=new km(Oe),qe=new Q0(A,F,oe,me,Te,ct,st),Re=new gg(A,Oe),Fe=new ng,Ze=new lg(me,Te),ot=new Am(A,F,oe,ge,ve,m,c),Ee=new ug(A,ve,Te),tt=new yg(K,ze,Te,ge),lt=new Rm(K,me,ze,Te),Je=new Fm(K,me,ze,Te),ze.programs=qe.programs,A.capabilities=Te,A.extensions=me,A.properties=Oe,A.renderLists=Fe,A.shadowMap=Ee,A.state=ge,A.info=ze}St();let mt=new ll(A,K);this.xr=mt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let H=me.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=me.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(H){H!==void 0&&(q=H,this.setSize(L,N,!1))},this.getSize=function(H){return H.set(L,N)},this.setSize=function(H,he,ue=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=H,N=he,t.width=Math.floor(H*q),t.height=Math.floor(he*q),ue===!0&&(t.style.width=H+"px",t.style.height=he+"px"),this.setViewport(0,0,H,he)},this.getDrawingBufferSize=function(H){return H.set(L*q,N*q).floor()},this.setDrawingBufferSize=function(H,he,ue){L=H,N=he,q=ue,t.width=Math.floor(H*ue),t.height=Math.floor(he*ue),this.setViewport(0,0,H,he)},this.getCurrentViewport=function(H){return H.copy(_)},this.getViewport=function(H){return H.copy(T)},this.setViewport=function(H,he,ue,fe){H.isVector4?T.set(H.x,H.y,H.z,H.w):T.set(H,he,ue,fe),ge.viewport(_.copy(T).multiplyScalar(q).floor())},this.getScissor=function(H){return H.copy(I)},this.setScissor=function(H,he,ue,fe){H.isVector4?I.set(H.x,H.y,H.z,H.w):I.set(H,he,ue,fe),ge.scissor(j.copy(I).multiplyScalar(q).floor())},this.getScissorTest=function(){return ie},this.setScissorTest=function(H){ge.setScissorTest(ie=H)},this.setOpaqueSort=function(H){P=H},this.setTransparentSort=function(H){v=H},this.getClearColor=function(H){return H.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(H=!0,he=!0,ue=!0){let fe=0;if(H){let le=!1;if(G!==null){let Xe=G.texture.format;le=Xe===Wh||Xe===Hh||Xe===Gh}if(le){let Xe=G.texture.type,Ue=Xe===Oi||Xe===Ii||Xe===Pl||Xe===Yi||Xe===zh||Xe===Vh,rt=ot.getClearColor(),je=ot.getClearAlpha(),ut=rt.r,ft=rt.g,dt=rt.b;Ue?(g[0]=ut,g[1]=ft,g[2]=dt,g[3]=je,K.clearBufferuiv(K.COLOR,0,g)):(S[0]=ut,S[1]=ft,S[2]=dt,S[3]=je,K.clearBufferiv(K.COLOR,0,S))}else fe|=K.COLOR_BUFFER_BIT}he&&(fe|=K.DEPTH_BUFFER_BIT),ue&&(fe|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",te,!1),t.removeEventListener("webglcontextcreationerror",He,!1),Fe.dispose(),Ze.dispose(),Oe.dispose(),F.dispose(),oe.dispose(),ve.dispose(),ct.dispose(),tt.dispose(),qe.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Jt),mt.removeEventListener("sessionend",it),be&&(be.dispose(),be=null),Bt.stop()};function Ae(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function te(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let H=ze.autoReset,he=Ee.enabled,ue=Ee.autoUpdate,fe=Ee.needsUpdate,le=Ee.type;St(),ze.autoReset=H,Ee.enabled=he,Ee.autoUpdate=ue,Ee.needsUpdate=fe,Ee.type=le}function He(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function We(H){let he=H.target;he.removeEventListener("dispose",We),nt(he)}function nt(H){Ve(H),Oe.remove(H)}function Ve(H){let he=Oe.get(H).programs;he!==void 0&&(he.forEach(function(ue){qe.releaseProgram(ue)}),H.isShaderMaterial&&qe.releaseShaderCache(H))}this.renderBufferDirect=function(H,he,ue,fe,le,Xe){he===null&&(he=Be);let Ue=le.isMesh&&le.matrixWorld.determinant()<0,rt=In(H,he,ue,fe,le);ge.setMaterial(fe,Ue);let je=ue.index,ut=1;if(fe.wireframe===!0){if(je=Me.getWireframeAttribute(ue),je===void 0)return;ut=2}let ft=ue.drawRange,dt=ue.attributes.position,Rt=ft.start*ut,en=(ft.start+ft.count)*ut;Xe!==null&&(Rt=Math.max(Rt,Xe.start*ut),en=Math.min(en,(Xe.start+Xe.count)*ut)),je!==null?(Rt=Math.max(Rt,0),en=Math.min(en,je.count)):dt!=null&&(Rt=Math.max(Rt,0),en=Math.min(en,dt.count));let zt=en-Rt;if(zt<0||zt===1/0)return;ct.setup(le,fe,rt,ue,je);let bn,Ct=lt;if(je!==null&&(bn=we.get(je),Ct=Je,Ct.setIndex(bn)),le.isMesh)fe.wireframe===!0?(ge.setLineWidth(fe.wireframeLinewidth*Qe()),Ct.setMode(K.LINES)):Ct.setMode(K.TRIANGLES);else if(le.isLine){let yt=fe.linewidth;yt===void 0&&(yt=1),ge.setLineWidth(yt*Qe()),le.isLineSegments?Ct.setMode(K.LINES):le.isLineLoop?Ct.setMode(K.LINE_LOOP):Ct.setMode(K.LINE_STRIP)}else le.isPoints?Ct.setMode(K.POINTS):le.isSprite&&Ct.setMode(K.TRIANGLES);if(le.isBatchedMesh)Ct.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else if(le.isInstancedMesh)Ct.renderInstances(Rt,zt,le.count);else if(ue.isInstancedBufferGeometry){let yt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,ei=Math.min(ue.instanceCount,yt);Ct.renderInstances(Rt,zt,ei)}else Ct.render(Rt,zt)};function gt(H,he,ue){H.transparent===!0&&H.side===_i&&H.forceSinglePass===!1?(H.side=Tn,H.needsUpdate=!0,Qn(H,he,ue),H.side=Fi,H.needsUpdate=!0,Qn(H,he,ue),H.side=_i):Qn(H,he,ue)}this.compile=function(H,he,ue=null){ue===null&&(ue=H),x=Ze.get(ue),x.init(),w.push(x),ue.traverseVisible(function(le){le.isLight&&le.layers.test(he.layers)&&(x.pushLight(le),le.castShadow&&x.pushShadow(le))}),H!==ue&&H.traverseVisible(function(le){le.isLight&&le.layers.test(he.layers)&&(x.pushLight(le),le.castShadow&&x.pushShadow(le))}),x.setupLights(A._useLegacyLights);let fe=new Set;return H.traverse(function(le){let Xe=le.material;if(Xe)if(Array.isArray(Xe))for(let Ue=0;Ue<Xe.length;Ue++){let rt=Xe[Ue];gt(rt,ue,le),fe.add(rt)}else gt(Xe,ue,le),fe.add(Xe)}),w.pop(),x=null,fe},this.compileAsync=function(H,he,ue=null){let fe=this.compile(H,he,ue);return new Promise(le=>{function Xe(){if(fe.forEach(function(Ue){Oe.get(Ue).currentProgram.isReady()&&fe.delete(Ue)}),fe.size===0){le(H);return}setTimeout(Xe,10)}me.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let pt=null;function It(H){pt&&pt(H)}function Jt(){Bt.stop()}function it(){Bt.start()}let Bt=new Jh;Bt.setAnimationLoop(It),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(H){pt=H,mt.setAnimationLoop(H),H===null?Bt.stop():Bt.start()},mt.addEventListener("sessionstart",Jt),mt.addEventListener("sessionend",it),this.render=function(H,he){if(he!==void 0&&he.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),he.parent===null&&he.matrixWorldAutoUpdate===!0&&he.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(he),he=mt.getCamera()),H.isScene===!0&&H.onBeforeRender(A,H,he,G),x=Ze.get(H,w.length),x.init(),w.push(x),Ce.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),J.setFromProjectionMatrix(Ce),pe=this.localClippingEnabled,ee=st.init(this.clippingPlanes,pe),C=Fe.get(H,y.length),C.init(),y.push(C),vn(H,he,0,A.sortObjects),C.finish(),A.sortObjects===!0&&C.sort(P,v),this.info.render.frame++,ee===!0&&st.beginShadows();let ue=x.state.shadowsArray;if(Ee.render(ue,H,he),ee===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset(),ot.render(C,H),x.setupLights(A._useLegacyLights),he.isArrayCamera){let fe=he.cameras;for(let le=0,Xe=fe.length;le<Xe;le++){let Ue=fe[le];Fn(C,H,Ue,Ue.viewport)}}else Fn(C,H,he);G!==null&&(W.updateMultisampleRenderTarget(G),W.updateRenderTargetMipmap(G)),H.isScene===!0&&H.onAfterRender(A,H,he),ct.resetDefaultState(),Q=-1,D=null,w.pop(),w.length>0?x=w[w.length-1]:x=null,y.pop(),y.length>0?C=y[y.length-1]:C=null};function vn(H,he,ue,fe){if(H.visible===!1)return;if(H.layers.test(he.layers)){if(H.isGroup)ue=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(he);else if(H.isLight)x.pushLight(H),H.castShadow&&x.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||J.intersectsSprite(H)){fe&&ke.setFromMatrixPosition(H.matrixWorld).applyMatrix4(Ce);let Ue=ve.update(H),rt=H.material;rt.visible&&C.push(H,Ue,rt,ue,ke.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||J.intersectsObject(H))){let Ue=ve.update(H),rt=H.material;if(fe&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),ke.copy(H.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ke.copy(Ue.boundingSphere.center)),ke.applyMatrix4(H.matrixWorld).applyMatrix4(Ce)),Array.isArray(rt)){let je=Ue.groups;for(let ut=0,ft=je.length;ut<ft;ut++){let dt=je[ut],Rt=rt[dt.materialIndex];Rt&&Rt.visible&&C.push(H,Ue,Rt,ue,ke.z,dt)}}else rt.visible&&C.push(H,Ue,rt,ue,ke.z,null)}}let Xe=H.children;for(let Ue=0,rt=Xe.length;Ue<rt;Ue++)vn(Xe[Ue],he,ue,fe)}function Fn(H,he,ue,fe){let le=H.opaque,Xe=H.transmissive,Ue=H.transparent;x.setupLightsView(ue),ee===!0&&st.setGlobalState(A.clippingPlanes,ue),Xe.length>0&&ci(le,Xe,he,ue),fe&&ge.viewport(_.copy(fe)),le.length>0&&Ut(le,he,ue),Xe.length>0&&Ut(Xe,he,ue),Ue.length>0&&Ut(Ue,he,ue),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ci(H,he,ue,fe){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;let Xe=Te.isWebGL2;be===null&&(be=new bi(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")?hr:Oi,minFilter:cr,samples:Xe?4:0})),A.getDrawingBufferSize(Pe),Xe?be.setSize(Pe.x,Pe.y):be.setSize($o(Pe.x),$o(Pe.y));let Ue=A.getRenderTarget();A.setRenderTarget(be),A.getClearColor(de),l=A.getClearAlpha(),l<1&&A.setClearColor(16777215,.5),A.clear();let rt=A.toneMapping;A.toneMapping=Ni,Ut(H,ue,fe),W.updateMultisampleRenderTarget(be),W.updateRenderTargetMipmap(be);let je=!1;for(let ut=0,ft=he.length;ut<ft;ut++){let dt=he[ut],Rt=dt.object,en=dt.geometry,zt=dt.material,bn=dt.group;if(zt.side===_i&&Rt.layers.test(fe.layers)){let Ct=zt.side;zt.side=Tn,zt.needsUpdate=!0,hi(Rt,ue,fe,en,zt,bn),zt.side=Ct,zt.needsUpdate=!0,je=!0}}je===!0&&(W.updateMultisampleRenderTarget(be),W.updateRenderTargetMipmap(be)),A.setRenderTarget(Ue),A.setClearColor(de,l),A.toneMapping=rt}function Ut(H,he,ue){let fe=he.isScene===!0?he.overrideMaterial:null;for(let le=0,Xe=H.length;le<Xe;le++){let Ue=H[le],rt=Ue.object,je=Ue.geometry,ut=fe===null?Ue.material:fe,ft=Ue.group;rt.layers.test(ue.layers)&&hi(rt,he,ue,je,ut,ft)}}function hi(H,he,ue,fe,le,Xe){H.onBeforeRender(A,he,ue,fe,le,Xe),H.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),le.onBeforeRender(A,he,ue,fe,H,Xe),le.transparent===!0&&le.side===_i&&le.forceSinglePass===!1?(le.side=Tn,le.needsUpdate=!0,A.renderBufferDirect(ue,he,fe,le,H,Xe),le.side=Fi,le.needsUpdate=!0,A.renderBufferDirect(ue,he,fe,le,H,Xe),le.side=_i):A.renderBufferDirect(ue,he,fe,le,H,Xe),H.onAfterRender(A,he,ue,fe,le,Xe)}function Qn(H,he,ue){he.isScene!==!0&&(he=Be);let fe=Oe.get(H),le=x.state.lights,Xe=x.state.shadowsArray,Ue=le.state.version,rt=qe.getParameters(H,le.state,Xe,he,ue),je=qe.getProgramCacheKey(rt),ut=fe.programs;fe.environment=H.isMeshStandardMaterial?he.environment:null,fe.fog=he.fog,fe.envMap=(H.isMeshStandardMaterial?oe:F).get(H.envMap||fe.environment),ut===void 0&&(H.addEventListener("dispose",We),ut=new Map,fe.programs=ut);let ft=ut.get(je);if(ft!==void 0){if(fe.currentProgram===ft&&fe.lightsStateVersion===Ue)return Bn(H,rt),ft}else rt.uniforms=qe.getUniforms(H),H.onBuild(ue,rt,A),H.onBeforeCompile(rt,A),ft=qe.acquireProgram(rt,je),ut.set(je,ft),fe.uniforms=rt.uniforms;let dt=fe.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(dt.clippingPlanes=st.uniform),Bn(H,rt),fe.needsLights=ui(H),fe.lightsStateVersion=Ue,fe.needsLights&&(dt.ambientLightColor.value=le.state.ambient,dt.lightProbe.value=le.state.probe,dt.directionalLights.value=le.state.directional,dt.directionalLightShadows.value=le.state.directionalShadow,dt.spotLights.value=le.state.spot,dt.spotLightShadows.value=le.state.spotShadow,dt.rectAreaLights.value=le.state.rectArea,dt.ltc_1.value=le.state.rectAreaLTC1,dt.ltc_2.value=le.state.rectAreaLTC2,dt.pointLights.value=le.state.point,dt.pointLightShadows.value=le.state.pointShadow,dt.hemisphereLights.value=le.state.hemi,dt.directionalShadowMap.value=le.state.directionalShadowMap,dt.directionalShadowMatrix.value=le.state.directionalShadowMatrix,dt.spotShadowMap.value=le.state.spotShadowMap,dt.spotLightMatrix.value=le.state.spotLightMatrix,dt.spotLightMap.value=le.state.spotLightMap,dt.pointShadowMap.value=le.state.pointShadowMap,dt.pointShadowMatrix.value=le.state.pointShadowMatrix),fe.currentProgram=ft,fe.uniformsList=null,ft}function Ln(H){if(H.uniformsList===null){let he=H.currentProgram.getUniforms();H.uniformsList=Is.seqWithValue(he.seq,H.uniforms)}return H.uniformsList}function Bn(H,he){let ue=Oe.get(H);ue.outputColorSpace=he.outputColorSpace,ue.batching=he.batching,ue.instancing=he.instancing,ue.instancingColor=he.instancingColor,ue.skinning=he.skinning,ue.morphTargets=he.morphTargets,ue.morphNormals=he.morphNormals,ue.morphColors=he.morphColors,ue.morphTargetsCount=he.morphTargetsCount,ue.numClippingPlanes=he.numClippingPlanes,ue.numIntersection=he.numClipIntersection,ue.vertexAlphas=he.vertexAlphas,ue.vertexTangents=he.vertexTangents,ue.toneMapping=he.toneMapping}function In(H,he,ue,fe,le){he.isScene!==!0&&(he=Be),W.resetTextureUnits();let Xe=he.fog,Ue=fe.isMeshStandardMaterial?he.environment:null,rt=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:vi,je=(fe.isMeshStandardMaterial?oe:F).get(fe.envMap||Ue),ut=fe.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,ft=!!ue.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),dt=!!ue.morphAttributes.position,Rt=!!ue.morphAttributes.normal,en=!!ue.morphAttributes.color,zt=Ni;fe.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(zt=A.toneMapping);let bn=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Ct=bn!==void 0?bn.length:0,yt=Oe.get(fe),ei=x.state.lights;if(ee===!0&&(pe===!0||H!==D)){let X=H===D&&fe.id===Q;st.setState(fe,H,X)}let Dt=!1;fe.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==ei.state.version||yt.outputColorSpace!==rt||le.isBatchedMesh&&yt.batching===!1||!le.isBatchedMesh&&yt.batching===!0||le.isInstancedMesh&&yt.instancing===!1||!le.isInstancedMesh&&yt.instancing===!0||le.isSkinnedMesh&&yt.skinning===!1||!le.isSkinnedMesh&&yt.skinning===!0||le.isInstancedMesh&&yt.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&yt.instancingColor===!1&&le.instanceColor!==null||yt.envMap!==je||fe.fog===!0&&yt.fog!==Xe||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==st.numPlanes||yt.numIntersection!==st.numIntersection)||yt.vertexAlphas!==ut||yt.vertexTangents!==ft||yt.morphTargets!==dt||yt.morphNormals!==Rt||yt.morphColors!==en||yt.toneMapping!==zt||Te.isWebGL2===!0&&yt.morphTargetsCount!==Ct)&&(Dt=!0):(Dt=!0,yt.__version=fe.version);let mn=yt.currentProgram;Dt===!0&&(mn=Qn(fe,he,le));let Ei=!1,d=!1,b=!1,f=mn.getUniforms(),M=yt.uniforms;if(ge.useProgram(mn.program)&&(Ei=!0,d=!0,b=!0),fe.id!==Q&&(Q=fe.id,d=!0),Ei||D!==H){f.setValue(K,"projectionMatrix",H.projectionMatrix),f.setValue(K,"viewMatrix",H.matrixWorldInverse);let X=f.map.cameraPosition;X!==void 0&&X.setValue(K,ke.setFromMatrixPosition(H.matrixWorld)),Te.logarithmicDepthBuffer&&f.setValue(K,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&f.setValue(K,"isOrthographic",H.isOrthographicCamera===!0),D!==H&&(D=H,d=!0,b=!0)}if(le.isSkinnedMesh){f.setOptional(K,le,"bindMatrix"),f.setOptional(K,le,"bindMatrixInverse");let X=le.skeleton;X&&(Te.floatVertexTextures?(X.boneTexture===null&&X.computeBoneTexture(),f.setValue(K,"boneTexture",X.boneTexture,W)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}le.isBatchedMesh&&(f.setOptional(K,le,"batchingTexture"),f.setValue(K,"batchingTexture",le._matricesTexture,W));let U=ue.morphAttributes;if((U.position!==void 0||U.normal!==void 0||U.color!==void 0&&Te.isWebGL2===!0)&&Ye.update(le,ue,mn),(d||yt.receiveShadow!==le.receiveShadow)&&(yt.receiveShadow=le.receiveShadow,f.setValue(K,"receiveShadow",le.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(M.envMap.value=je,M.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),d&&(f.setValue(K,"toneMappingExposure",A.toneMappingExposure),yt.needsLights&&zn(M,b),Xe&&fe.fog===!0&&Re.refreshFogUniforms(M,Xe),Re.refreshMaterialUniforms(M,fe,q,N,be),Is.upload(K,Ln(yt),M,W)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Is.upload(K,Ln(yt),M,W),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&f.setValue(K,"center",le.center),f.setValue(K,"modelViewMatrix",le.modelViewMatrix),f.setValue(K,"normalMatrix",le.normalMatrix),f.setValue(K,"modelMatrix",le.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let X=fe.uniformsGroups;for(let $=0,ae=X.length;$<ae;$++)if(Te.isWebGL2){let E=X[$];tt.update(E,mn),tt.bind(E,mn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return mn}function zn(H,he){H.ambientLightColor.needsUpdate=he,H.lightProbe.needsUpdate=he,H.directionalLights.needsUpdate=he,H.directionalLightShadows.needsUpdate=he,H.pointLights.needsUpdate=he,H.pointLightShadows.needsUpdate=he,H.spotLights.needsUpdate=he,H.spotLightShadows.needsUpdate=he,H.rectAreaLights.needsUpdate=he,H.hemisphereLights.needsUpdate=he}function ui(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(H,he,ue){Oe.get(H.texture).__webglTexture=he,Oe.get(H.depthTexture).__webglTexture=ue;let fe=Oe.get(H);fe.__hasExternalTextures=!0,fe.__hasExternalTextures&&(fe.__autoAllocateDepthBuffer=ue===void 0,fe.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),fe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(H,he){let ue=Oe.get(H);ue.__webglFramebuffer=he,ue.__useDefaultFramebuffer=he===void 0},this.setRenderTarget=function(H,he=0,ue=0){G=H,O=he,z=ue;let fe=!0,le=null,Xe=!1,Ue=!1;if(H){let je=Oe.get(H);je.__useDefaultFramebuffer!==void 0?(ge.bindFramebuffer(K.FRAMEBUFFER,null),fe=!1):je.__webglFramebuffer===void 0?W.setupRenderTarget(H):je.__hasExternalTextures&&W.rebindTextures(H,Oe.get(H.texture).__webglTexture,Oe.get(H.depthTexture).__webglTexture);let ut=H.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Ue=!0);let ft=Oe.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(ft[he])?le=ft[he][ue]:le=ft[he],Xe=!0):Te.isWebGL2&&H.samples>0&&W.useMultisampledRTT(H)===!1?le=Oe.get(H).__webglMultisampledFramebuffer:Array.isArray(ft)?le=ft[ue]:le=ft,_.copy(H.viewport),j.copy(H.scissor),Z=H.scissorTest}else _.copy(T).multiplyScalar(q).floor(),j.copy(I).multiplyScalar(q).floor(),Z=ie;if(ge.bindFramebuffer(K.FRAMEBUFFER,le)&&Te.drawBuffers&&fe&&ge.drawBuffers(H,le),ge.viewport(_),ge.scissor(j),ge.setScissorTest(Z),Xe){let je=Oe.get(H.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+he,je.__webglTexture,ue)}else if(Ue){let je=Oe.get(H.texture),ut=he||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,je.__webglTexture,ue||0,ut)}Q=-1},this.readRenderTargetPixels=function(H,he,ue,fe,le,Xe,Ue){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rt=Oe.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Ue!==void 0&&(rt=rt[Ue]),rt){ge.bindFramebuffer(K.FRAMEBUFFER,rt);try{let je=H.texture,ut=je.format,ft=je.type;if(ut!==qn&&Ne.convert(ut)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let dt=ft===hr&&(me.has("EXT_color_buffer_half_float")||Te.isWebGL2&&me.has("EXT_color_buffer_float"));if(ft!==Oi&&Ne.convert(ft)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ft===Ui&&(Te.isWebGL2||me.has("OES_texture_float")||me.has("WEBGL_color_buffer_float")))&&!dt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}he>=0&&he<=H.width-fe&&ue>=0&&ue<=H.height-le&&K.readPixels(he,ue,fe,le,Ne.convert(ut),Ne.convert(ft),Xe)}finally{let je=G!==null?Oe.get(G).__webglFramebuffer:null;ge.bindFramebuffer(K.FRAMEBUFFER,je)}}},this.copyFramebufferToTexture=function(H,he,ue=0){let fe=Math.pow(2,-ue),le=Math.floor(he.image.width*fe),Xe=Math.floor(he.image.height*fe);W.setTexture2D(he,0),K.copyTexSubImage2D(K.TEXTURE_2D,ue,0,0,H.x,H.y,le,Xe),ge.unbindTexture()},this.copyTextureToTexture=function(H,he,ue,fe=0){let le=he.image.width,Xe=he.image.height,Ue=Ne.convert(ue.format),rt=Ne.convert(ue.type);W.setTexture2D(ue,0),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,ue.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,ue.unpackAlignment),he.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,fe,H.x,H.y,le,Xe,Ue,rt,he.image.data):he.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,fe,H.x,H.y,he.mipmaps[0].width,he.mipmaps[0].height,Ue,he.mipmaps[0].data):K.texSubImage2D(K.TEXTURE_2D,fe,H.x,H.y,Ue,rt,he.image),fe===0&&ue.generateMipmaps&&K.generateMipmap(K.TEXTURE_2D),ge.unbindTexture()},this.copyTextureToTexture3D=function(H,he,ue,fe,le=0){if(A.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Xe=H.max.x-H.min.x+1,Ue=H.max.y-H.min.y+1,rt=H.max.z-H.min.z+1,je=Ne.convert(fe.format),ut=Ne.convert(fe.type),ft;if(fe.isData3DTexture)W.setTexture3D(fe,0),ft=K.TEXTURE_3D;else if(fe.isDataArrayTexture||fe.isCompressedArrayTexture)W.setTexture2DArray(fe,0),ft=K.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,fe.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,fe.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,fe.unpackAlignment);let dt=K.getParameter(K.UNPACK_ROW_LENGTH),Rt=K.getParameter(K.UNPACK_IMAGE_HEIGHT),en=K.getParameter(K.UNPACK_SKIP_PIXELS),zt=K.getParameter(K.UNPACK_SKIP_ROWS),bn=K.getParameter(K.UNPACK_SKIP_IMAGES),Ct=ue.isCompressedTexture?ue.mipmaps[le]:ue.image;K.pixelStorei(K.UNPACK_ROW_LENGTH,Ct.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ct.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,H.min.x),K.pixelStorei(K.UNPACK_SKIP_ROWS,H.min.y),K.pixelStorei(K.UNPACK_SKIP_IMAGES,H.min.z),ue.isDataTexture||ue.isData3DTexture?K.texSubImage3D(ft,le,he.x,he.y,he.z,Xe,Ue,rt,je,ut,Ct.data):ue.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),K.compressedTexSubImage3D(ft,le,he.x,he.y,he.z,Xe,Ue,rt,je,Ct.data)):K.texSubImage3D(ft,le,he.x,he.y,he.z,Xe,Ue,rt,je,ut,Ct),K.pixelStorei(K.UNPACK_ROW_LENGTH,dt),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Rt),K.pixelStorei(K.UNPACK_SKIP_PIXELS,en),K.pixelStorei(K.UNPACK_SKIP_ROWS,zt),K.pixelStorei(K.UNPACK_SKIP_IMAGES,bn),le===0&&fe.generateMipmaps&&K.generateMipmap(ft),ge.unbindTexture()},this.initTexture=function(H){H.isCubeTexture?W.setTextureCube(H,0):H.isData3DTexture?W.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?W.setTexture2DArray(H,0):W.setTexture2D(H,0),ge.unbindTexture()},this.resetState=function(){O=0,z=0,G=null,ge.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ll?"display-p3":"srgb",t.unpackColorSpace=Pt.workingColorSpace===Va?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Wt?Zi:qh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Zi?Wt:vi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},cl=class extends dr{};cl.prototype.isWebGL1Renderer=!0;var pr=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Ta=class extends _n{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new $t,Ah=new $t,ta=[],Ch=new Mi,_g=new $t,nr=new Gt,ir=new Ji,Ea=class extends Gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ta(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),Ch.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),ir.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(i),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Ah.multiplyMatrices(i,Es),nr.matrixWorld=Ah,nr.raycast(e,ta);for(let a=0,o=ta.length;a<o;a++){let c=ta[a];c.instanceId=r,c.object=this,t.push(c)}ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ta(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var mr=class extends Rn{constructor(e,t,i,s,r,a,o,c,h){super(e,t,i,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],m=i[s+1]-u,g=(a-u)/m;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new De:new se);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new se,s=[],r=[],a=[],o=new se,c=new $t;for(let g=0;g<=e;g++){let S=g/e;s[g]=this.getTangentAt(S,new se)}r[0]=new se,a[0]=new se;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),p<=h&&(h=p,i.set(0,1,0)),m<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(an(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(o,S))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(an(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let S=1;S<=e;S++)r[S].applyMatrix4(c.makeRotationAxis(s[S],g*S)),a[S].crossVectors(s[S],r[S])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},gr=class extends On{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new De,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=c-this.aX,g=h-this.aY;c=m*u-g*p+this.aX,h=m*p+g*u+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends gr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ul(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,u,p){let m=(a-r)/h-(o-r)/(h+u)+(o-a)/u,g=(o-a)/u-(c-a)/(u+p)+(c-o)/p;m*=u,g*=u,s(a,o,m,g)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var na=new se,No=new Ul,Oo=new Ul,Fo=new Ul,Ki=class extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new se){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),h=na);let p=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=na),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,S=Math.pow(h.distanceToSquared(p),g),C=Math.pow(p.distanceToSquared(m),g),x=Math.pow(m.distanceToSquared(u),g);C<1e-4&&(C=1),S<1e-4&&(S=C),x<1e-4&&(x=C),No.initNonuniformCatmullRom(h.x,p.x,m.x,u.x,S,C,x),Oo.initNonuniformCatmullRom(h.y,p.y,m.y,u.y,S,C,x),Fo.initNonuniformCatmullRom(h.z,p.z,m.z,u.z,S,C,x)}else this.curveType==="catmullrom"&&(No.initCatmullRom(h.x,p.x,m.x,u.x,this.tension),Oo.initCatmullRom(h.y,p.y,m.y,u.y,this.tension),Fo.initCatmullRom(h.z,p.z,m.z,u.z,this.tension));return i.set(No.calc(c),Oo.calc(c),Fo.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function xg(n,e){let t=1-n;return t*t*e}function vg(n,e){return 2*(1-n)*n*e}function bg(n,e){return n*n*e}function ar(n,e,t,i){return xg(n,e)+vg(n,t)+bg(n,i)}function Mg(n,e){let t=1-n;return t*t*t*e}function Sg(n,e){let t=1-n;return 3*t*t*n*e}function wg(n,e){return 3*(1-n)*n*n*e}function Tg(n,e){return n*n*n*e}function or(n,e,t,i,s){return Mg(n,e)+Sg(n,t)+wg(n,i)+Tg(n,s)}var Aa=class extends On{constructor(e=new De,t=new De,i=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new De){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends On{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y),or(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends On{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends On{constructor(e=new se,t=new se){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends On{constructor(e=new De,t=new De,i=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new De){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends On{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y),ar(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Rh(o,c.x,h.x,u.x,p.x),Rh(o,c.y,h.y,u.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},La=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Ki,CubicBezierCurve:Aa,CubicBezierCurve3:ul,EllipseCurve:gr,LineCurve:Ca,LineCurve3:fl,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Pa,SplineCurve:ka}),dl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let h=0;h<c.length;h++){let u=c[h];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new La[s.type]().fromJSON(s))}return this}},yr=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ca(this.currentPoint.clone(),new De(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ra(this.currentPoint.clone(),new De(e,t),new De(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Aa(this.currentPoint.clone(),new De(e,t),new De(i,s),new De(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ka(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let h=new gr(e,t,i,s,r,a,o,c);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_r=class n extends dn{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=an(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],h=[],u=1/t,p=new se,m=new De,g=new se,S=new se,C=new se,x=0,y=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:x=e[w+1].x-e[w].x,y=e[w+1].y-e[w].y,g.x=y*1,g.y=-x,g.z=y*0,C.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:c.push(C.x,C.y,C.z);break;default:x=e[w+1].x-e[w].x,y=e[w+1].y-e[w].y,g.x=y*1,g.y=-x,g.z=y*0,S.copy(g),g.x+=C.x,g.y+=C.y,g.z+=C.z,g.normalize(),c.push(g.x,g.y,g.z),C.copy(S)}for(let w=0;w<=t;w++){let A=i+w*u*s,R=Math.sin(A),O=Math.cos(A);for(let z=0;z<=e.length-1;z++){p.x=e[z].x*R,p.y=e[z].y,p.z=e[z].x*O,a.push(p.x,p.y,p.z),m.x=w/t,m.y=z/(e.length-1),o.push(m.x,m.y);let G=c[3*z+0]*R,Q=c[3*z+1],D=c[3*z+0]*O;h.push(G,Q,D)}}for(let w=0;w<t;w++)for(let A=0;A<e.length-1;A++){let R=A+w*e.length,O=R,z=R+e.length,G=R+e.length+1,Q=R+1;r.push(O,z,Q),r.push(G,Q,z)}this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("uv",new Et(o,2)),this.setAttribute("normal",new Et(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ii=class n extends _r{constructor(e=1,t=1,i=4,s=8){let r=new yr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Bs=class n extends dn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],h=new se,u=new De;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,m=3;p<=t;p++,m+=3){let g=i+p/t*s;h.x=e*Math.cos(g),h.y=e*Math.sin(g),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[m]/e+1)/2,u.y=(a[m+1]/e+1)/2,c.push(u.x,u.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},on=class n extends dn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],m=[],g=[],S=0,C=[],x=i/2,y=0;w(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(m,3)),this.setAttribute("uv",new Et(g,2));function w(){let R=new se,O=new se,z=0,G=(t-e)/i;for(let Q=0;Q<=r;Q++){let D=[],_=Q/r,j=_*(t-e)+e;for(let Z=0;Z<=s;Z++){let de=Z/s,l=de*c+o,L=Math.sin(l),N=Math.cos(l);O.x=j*L,O.y=-_*i+x,O.z=j*N,p.push(O.x,O.y,O.z),R.set(L,G,N).normalize(),m.push(R.x,R.y,R.z),g.push(de,1-_),D.push(S++)}C.push(D)}for(let Q=0;Q<s;Q++)for(let D=0;D<r;D++){let _=C[D][Q],j=C[D+1][Q],Z=C[D+1][Q+1],de=C[D][Q+1];u.push(_,j,de),u.push(j,Z,de),z+=6}h.addGroup(y,z,0),y+=z}function A(R){let O=S,z=new De,G=new se,Q=0,D=R===!0?e:t,_=R===!0?1:-1;for(let Z=1;Z<=s;Z++)p.push(0,x*_,0),m.push(0,_,0),g.push(.5,.5),S++;let j=S;for(let Z=0;Z<=s;Z++){let l=Z/s*c+o,L=Math.cos(l),N=Math.sin(l);G.x=D*N,G.y=x*_,G.z=D*L,p.push(G.x,G.y,G.z),m.push(0,_,0),z.x=L*.5+.5,z.y=N*.5*_+.5,g.push(z.x,z.y),S++}for(let Z=0;Z<s;Z++){let de=O+Z,l=j+Z;R===!0?u.push(l,l+1,de):u.push(l+1,l,de),Q+=3}h.addGroup(y,Q,R===!0?1:2),y+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qt=class n extends on{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pl=class n extends dn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),u(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let A=new se,R=new se,O=new se;for(let z=0;z<t.length;z+=3)g(t[z+0],A),g(t[z+1],R),g(t[z+2],O),c(A,R,O,w)}function c(w,A,R,O){let z=O+1,G=[];for(let Q=0;Q<=z;Q++){G[Q]=[];let D=w.clone().lerp(R,Q/z),_=A.clone().lerp(R,Q/z),j=z-Q;for(let Z=0;Z<=j;Z++)Z===0&&Q===z?G[Q][Z]=D:G[Q][Z]=D.clone().lerp(_,Z/j)}for(let Q=0;Q<z;Q++)for(let D=0;D<2*(z-Q)-1;D++){let _=Math.floor(D/2);D%2===0?(m(G[Q][_+1]),m(G[Q+1][_]),m(G[Q][_])):(m(G[Q][_+1]),m(G[Q+1][_+1]),m(G[Q+1][_]))}}function h(w){let A=new se;for(let R=0;R<r.length;R+=3)A.x=r[R+0],A.y=r[R+1],A.z=r[R+2],A.normalize().multiplyScalar(w),r[R+0]=A.x,r[R+1]=A.y,r[R+2]=A.z}function u(){let w=new se;for(let A=0;A<r.length;A+=3){w.x=r[A+0],w.y=r[A+1],w.z=r[A+2];let R=x(w)/2/Math.PI+.5,O=y(w)/Math.PI+.5;a.push(R,1-O)}S(),p()}function p(){for(let w=0;w<a.length;w+=6){let A=a[w+0],R=a[w+2],O=a[w+4],z=Math.max(A,R,O),G=Math.min(A,R,O);z>.9&&G<.1&&(A<.2&&(a[w+0]+=1),R<.2&&(a[w+2]+=1),O<.2&&(a[w+4]+=1))}}function m(w){r.push(w.x,w.y,w.z)}function g(w,A){let R=w*3;A.x=e[R+0],A.y=e[R+1],A.z=e[R+2]}function S(){let w=new se,A=new se,R=new se,O=new se,z=new De,G=new De,Q=new De;for(let D=0,_=0;D<r.length;D+=9,_+=6){w.set(r[D+0],r[D+1],r[D+2]),A.set(r[D+3],r[D+4],r[D+5]),R.set(r[D+6],r[D+7],r[D+8]),z.set(a[_+0],a[_+1]),G.set(a[_+2],a[_+3]),Q.set(a[_+4],a[_+5]),O.copy(w).add(A).add(R).divideScalar(3);let j=x(O);C(z,_+0,w,j),C(G,_+2,A,j),C(Q,_+4,R,j)}}function C(w,A,R,O){O<0&&w.x===1&&(a[A]=w.x-1),R.x===0&&R.z===0&&(a[A]=O/2/Math.PI+.5)}function x(w){return Math.atan2(w.z,-w.x)}function y(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var jn=class extends yr{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new yr().fromJSON(s))}return this}},Eg={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=iu(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h,u,p,m,g;if(i&&(r=kg(n,e,r,t)),n.length>80*t){o=h=n[0],c=u=n[1];for(let S=t;S<s;S+=t)p=n[S],m=n[S+1],p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m);g=Math.max(h-o,u-c),g=g!==0?32767/g:0}return xr(r,a,t,o,c,g,0),a}};function iu(n,e,t,i,s){let r,a;if(s===Gg(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Ph(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Ph(r,n[r],n[r+1],a);return a&&Ha(a,a.next)&&(br(a),a=a.next),a}function Qi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ha(t,t.next)||Ht(t.prev,t,t.next)===0)){if(br(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Ng(n,i,s,r);let o=n,c,h;for(;n.prev!==n.next;){if(c=n.prev,h=n.next,r?Cg(n,i,s,r):Ag(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),br(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=Rg(Qi(n),e,t),xr(n,e,t,i,s,r,2)):a===2&&Pg(n,e,t,i,s,r):xr(Qi(n),e,t,i,s,r,1);break}}}function Ag(n){let e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,h=i.y,u=s<r?s<a?s:a:r<a?r:a,p=o<c?o<h?o:h:c<h?c:h,m=s>r?s>a?s:a:r>a?r:a,g=o>c?o>h?o:h:c>h?c:h,S=i.next;for(;S!==e;){if(S.x>=u&&S.x<=m&&S.y>=p&&S.y<=g&&Ps(s,o,r,c,a,h,S.x,S.y)&&Ht(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function Cg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,u=s.y,p=r.y,m=a.y,g=o<c?o<h?o:h:c<h?c:h,S=u<p?u<m?u:m:p<m?p:m,C=o>c?o>h?o:h:c>h?c:h,x=u>p?u>m?u:m:p>m?p:m,y=ml(g,S,e,t,i),w=ml(C,x,e,t,i),A=n.prevZ,R=n.nextZ;for(;A&&A.z>=y&&R&&R.z<=w;){if(A.x>=g&&A.x<=C&&A.y>=S&&A.y<=x&&A!==s&&A!==a&&Ps(o,u,c,p,h,m,A.x,A.y)&&Ht(A.prev,A,A.next)>=0||(A=A.prevZ,R.x>=g&&R.x<=C&&R.y>=S&&R.y<=x&&R!==s&&R!==a&&Ps(o,u,c,p,h,m,R.x,R.y)&&Ht(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;A&&A.z>=y;){if(A.x>=g&&A.x<=C&&A.y>=S&&A.y<=x&&A!==s&&A!==a&&Ps(o,u,c,p,h,m,A.x,A.y)&&Ht(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;R&&R.z<=w;){if(R.x>=g&&R.x<=C&&R.y>=S&&R.y<=x&&R!==s&&R!==a&&Ps(o,u,c,p,h,m,R.x,R.y)&&Ht(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function Rg(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ha(s,r)&&su(s,i,i.next,r)&&vr(s,r)&&vr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),br(i),br(i.next),i=n=r),i=i.next}while(i!==n);return Qi(i)}function Pg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bg(a,o)){let c=ru(a,o);a=Qi(a,a.next),c=Qi(c,c.next),xr(a,e,t,i,s,r,0),xr(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function kg(n,e,t,i){let s=[],r,a,o,c,h;for(r=0,a=e.length;r<a;r++)o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,h=iu(n,o,c,i,!1),h===h.next&&(h.steiner=!0),s.push(Fg(h));for(s.sort(Lg),r=0;r<s.length;r++)t=Ig(s[r],t);return t}function Lg(n,e){return n.x-e.x}function Ig(n,e){let t=Ug(n,e);if(!t)return e;let i=ru(t,n);return Qi(i,i.next),Qi(t,t.next)}function Ug(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let m=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=r&&m>i&&(i=m,s=t.x<t.next.x?t:t.next,m===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,h=s.y,u=1/0,p;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Ps(a<h?r:i,a,c,h,a<h?i:r,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(r-t.x),vr(t,n)&&(p<u||p===u&&(t.x>s.x||t.x===s.x&&Dg(s,t)))&&(s=t,u=p)),t=t.next;while(t!==o);return s}function Dg(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function Ng(n,e,t,i){let s=n;do s.z===0&&(s.z=ml(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Og(s)}function Og(n){let e,t,i,s,r,a,o,c,h=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<h&&(o++,i=i.nextZ,!!i);e++);for(c=h;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,h*=2}while(a>1);return n}function ml(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ps(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Bg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zg(n,e)&&(vr(n,e)&&vr(e,n)&&Vg(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||Ha(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ha(n,e){return n.x===e.x&&n.y===e.y}function su(n,e,t,i){let s=sa(Ht(n,e,t)),r=sa(Ht(n,e,i)),a=sa(Ht(t,i,n)),o=sa(Ht(t,i,e));return!!(s!==r&&a!==o||s===0&&ia(n,t,e)||r===0&&ia(n,i,e)||a===0&&ia(t,n,i)||o===0&&ia(t,e,i))}function ia(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function sa(n){return n>0?1:n<0?-1:0}function zg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&su(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function vr(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function Vg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ru(n,e){let t=new gl(n.i,n.x,n.y),i=new gl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ph(n,e,t,i){let s=new gl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function br(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var lr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];kh(e),Lh(i,e);let a=e.length;t.forEach(kh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Lh(i,t[c]);let o=Eg.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function kh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Lh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ia=class n extends dn{constructor(e=new jn([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let h=e[o];a(h)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function a(o){let c=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:g-.1,C=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Hg,A,R=!1,O,z,G,Q;y&&(A=y.getSpacedPoints(u),R=!0,m=!1,O=y.computeFrenetFrames(u,!1),z=new se,G=new se,Q=new se),m||(x=0,g=0,S=0,C=0);let D=o.extractPoints(h),_=D.shape,j=D.holes;if(!lr.isClockWise(_)){_=_.reverse();for(let K=0,Le=j.length;K<Le;K++){let me=j[K];lr.isClockWise(me)&&(j[K]=me.reverse())}}let de=lr.triangulateShape(_,j),l=_;for(let K=0,Le=j.length;K<Le;K++){let me=j[K];_=_.concat(me)}function L(K,Le,me){return Le||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(Le,me)}let N=_.length,q=de.length;function P(K,Le,me){let Te,ge,ze,Oe=K.x-Le.x,W=K.y-Le.y,F=me.x-K.x,oe=me.y-K.y,we=Oe*Oe+W*W,Me=Oe*oe-W*F;if(Math.abs(Me)>Number.EPSILON){let ve=Math.sqrt(we),qe=Math.sqrt(F*F+oe*oe),Re=Le.x-W/ve,Fe=Le.y+Oe/ve,Ze=me.x-oe/qe,st=me.y+F/qe,Ee=((Ze-Re)*oe-(st-Fe)*F)/(Oe*oe-W*F);Te=Re+Oe*Ee-K.x,ge=Fe+W*Ee-K.y;let ot=Te*Te+ge*ge;if(ot<=2)return new De(Te,ge);ze=Math.sqrt(ot/2)}else{let ve=!1;Oe>Number.EPSILON?F>Number.EPSILON&&(ve=!0):Oe<-Number.EPSILON?F<-Number.EPSILON&&(ve=!0):Math.sign(W)===Math.sign(oe)&&(ve=!0),ve?(Te=-W,ge=Oe,ze=Math.sqrt(we)):(Te=Oe,ge=W,ze=Math.sqrt(we/2))}return new De(Te/ze,ge/ze)}let v=[];for(let K=0,Le=l.length,me=Le-1,Te=K+1;K<Le;K++,me++,Te++)me===Le&&(me=0),Te===Le&&(Te=0),v[K]=P(l[K],l[me],l[Te]);let T=[],I,ie=v.concat();for(let K=0,Le=j.length;K<Le;K++){let me=j[K];I=[];for(let Te=0,ge=me.length,ze=ge-1,Oe=Te+1;Te<ge;Te++,ze++,Oe++)ze===ge&&(ze=0),Oe===ge&&(Oe=0),I[Te]=P(me[Te],me[ze],me[Oe]);T.push(I),ie=ie.concat(I)}for(let K=0;K<x;K++){let Le=K/x,me=g*Math.cos(Le*Math.PI/2),Te=S*Math.sin(Le*Math.PI/2)+C;for(let ge=0,ze=l.length;ge<ze;ge++){let Oe=L(l[ge],v[ge],Te);Ce(Oe.x,Oe.y,-me)}for(let ge=0,ze=j.length;ge<ze;ge++){let Oe=j[ge];I=T[ge];for(let W=0,F=Oe.length;W<F;W++){let oe=L(Oe[W],I[W],Te);Ce(oe.x,oe.y,-me)}}}let J=S+C;for(let K=0;K<N;K++){let Le=m?L(_[K],ie[K],J):_[K];R?(G.copy(O.normals[0]).multiplyScalar(Le.x),z.copy(O.binormals[0]).multiplyScalar(Le.y),Q.copy(A[0]).add(G).add(z),Ce(Q.x,Q.y,Q.z)):Ce(Le.x,Le.y,0)}for(let K=1;K<=u;K++)for(let Le=0;Le<N;Le++){let me=m?L(_[Le],ie[Le],J):_[Le];R?(G.copy(O.normals[K]).multiplyScalar(me.x),z.copy(O.binormals[K]).multiplyScalar(me.y),Q.copy(A[K]).add(G).add(z),Ce(Q.x,Q.y,Q.z)):Ce(me.x,me.y,p/u*K)}for(let K=x-1;K>=0;K--){let Le=K/x,me=g*Math.cos(Le*Math.PI/2),Te=S*Math.sin(Le*Math.PI/2)+C;for(let ge=0,ze=l.length;ge<ze;ge++){let Oe=L(l[ge],v[ge],Te);Ce(Oe.x,Oe.y,p+me)}for(let ge=0,ze=j.length;ge<ze;ge++){let Oe=j[ge];I=T[ge];for(let W=0,F=Oe.length;W<F;W++){let oe=L(Oe[W],I[W],Te);R?Ce(oe.x,oe.y+A[u-1].y,A[u-1].x+me):Ce(oe.x,oe.y,p+me)}}}ee(),pe();function ee(){let K=s.length/3;if(m){let Le=0,me=N*Le;for(let Te=0;Te<q;Te++){let ge=de[Te];Pe(ge[2]+me,ge[1]+me,ge[0]+me)}Le=u+x*2,me=N*Le;for(let Te=0;Te<q;Te++){let ge=de[Te];Pe(ge[0]+me,ge[1]+me,ge[2]+me)}}else{for(let Le=0;Le<q;Le++){let me=de[Le];Pe(me[2],me[1],me[0])}for(let Le=0;Le<q;Le++){let me=de[Le];Pe(me[0]+N*u,me[1]+N*u,me[2]+N*u)}}i.addGroup(K,s.length/3-K,0)}function pe(){let K=s.length/3,Le=0;be(l,Le),Le+=l.length;for(let me=0,Te=j.length;me<Te;me++){let ge=j[me];be(ge,Le),Le+=ge.length}i.addGroup(K,s.length/3-K,1)}function be(K,Le){let me=K.length;for(;--me>=0;){let Te=me,ge=me-1;ge<0&&(ge=K.length-1);for(let ze=0,Oe=u+x*2;ze<Oe;ze++){let W=N*ze,F=N*(ze+1),oe=Le+Te+W,we=Le+ge+W,Me=Le+ge+F,ve=Le+Te+F;ke(oe,we,Me,ve)}}}function Ce(K,Le,me){c.push(K),c.push(Le),c.push(me)}function Pe(K,Le,me){Be(K),Be(Le),Be(me);let Te=s.length/3,ge=w.generateTopUV(i,s,Te-3,Te-2,Te-1);Qe(ge[0]),Qe(ge[1]),Qe(ge[2])}function ke(K,Le,me,Te){Be(K),Be(Le),Be(Te),Be(Le),Be(me),Be(Te);let ge=s.length/3,ze=w.generateSideWallUV(i,s,ge-6,ge-3,ge-2,ge-1);Qe(ze[0]),Qe(ze[1]),Qe(ze[3]),Qe(ze[1]),Qe(ze[2]),Qe(ze[3])}function Be(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function Qe(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Wg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new La[s.type]().fromJSON(s)),new n(i,e.options)}},Hg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],h=e[s*3],u=e[s*3+1];return[new De(r,a),new De(o,c),new De(h,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],h=e[i*3],u=e[i*3+1],p=e[i*3+2],m=e[s*3],g=e[s*3+1],S=e[s*3+2],C=e[r*3],x=e[r*3+1],y=e[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new De(a,1-c),new De(h,1-p),new De(m,1-S),new De(C,1-y)]:[new De(o,1-c),new De(u,1-p),new De(g,1-S),new De(x,1-y)]}};function Wg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zs=class n extends pl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var At=class n extends dn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),h=0,u=[],p=new se,m=new se,g=[],S=[],C=[],x=[];for(let y=0;y<=i;y++){let w=[],A=y/i,R=0;y===0&&a===0?R=.5/t:y===i&&c===Math.PI&&(R=-.5/t);for(let O=0;O<=t;O++){let z=O/t;p.x=-e*Math.cos(s+z*r)*Math.sin(a+A*o),p.y=e*Math.cos(a+A*o),p.z=e*Math.sin(s+z*r)*Math.sin(a+A*o),S.push(p.x,p.y,p.z),m.copy(p).normalize(),C.push(m.x,m.y,m.z),x.push(z+R,1-A),w.push(h++)}u.push(w)}for(let y=0;y<i;y++)for(let w=0;w<t;w++){let A=u[y][w+1],R=u[y][w],O=u[y+1][w],z=u[y+1][w+1];(y!==0||a>0)&&g.push(A,R,z),(y!==i-1||c<Math.PI)&&g.push(R,O,z)}this.setIndex(g),this.setAttribute("position",new Et(S,3)),this.setAttribute("normal",new Et(C,3)),this.setAttribute("uv",new Et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ua=class n extends dn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],h=[],u=new se,p=new se,m=new se;for(let g=0;g<=i;g++)for(let S=0;S<=s;S++){let C=S/s*r,x=g/i*Math.PI*2;p.x=(e+t*Math.cos(x))*Math.cos(C),p.y=(e+t*Math.cos(x))*Math.sin(C),p.z=t*Math.sin(x),o.push(p.x,p.y,p.z),u.x=e*Math.cos(C),u.y=e*Math.sin(C),m.subVectors(p,u).normalize(),c.push(m.x,m.y,m.z),h.push(S/s),h.push(g/i)}for(let g=1;g<=i;g++)for(let S=1;S<=s;S++){let C=(s+1)*g+S-1,x=(s+1)*(g-1)+S-1,y=(s+1)*(g-1)+S,w=(s+1)*g+S;a.push(C,x,w),a.push(x,y,w)}this.setIndex(a),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vs=class n extends dn{constructor(e=new Pa(new se(-1,-1,0),new se(-1,1,0),new se(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new se,c=new se,h=new De,u=new se,p=[],m=[],g=[],S=[];C(),this.setIndex(S),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(m,3)),this.setAttribute("uv",new Et(g,2));function C(){for(let A=0;A<t;A++)x(A);x(r===!1?t:0),w(),y()}function x(A){u=e.getPointAt(A/t,u);let R=a.normals[A],O=a.binormals[A];for(let z=0;z<=s;z++){let G=z/s*Math.PI*2,Q=Math.sin(G),D=-Math.cos(G);c.x=D*R.x+Q*O.x,c.y=D*R.y+Q*O.y,c.z=D*R.z+Q*O.z,c.normalize(),m.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,p.push(o.x,o.y,o.z)}}function y(){for(let A=1;A<=t;A++)for(let R=1;R<=s;R++){let O=(s+1)*(A-1)+(R-1),z=(s+1)*A+(R-1),G=(s+1)*A+R,Q=(s+1)*(A-1)+R;S.push(O,z,Q),S.push(z,G,Q)}}function w(){for(let A=0;A<=t;A++)for(let R=0;R<=s;R++)h.x=A/t,h.y=R/s,g.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new La[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Da=class extends Si{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var kt=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},es=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Na=class extends Si{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ke(16777215),this.specular=new Ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ra(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Gs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Gs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,o=2*t-i;break;case Bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fc:a=e,c=2*i-t;break;case Bc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,u=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,g=this._weightNext,S=(i-t)/(s-t),C=S*S,x=C*S,y=-m*x+2*m*C-m*S,w=(1+m)*x+(-1.5-2*m)*C+(-.5+m)*S+1,A=(-1-g)*x+(1.5+g)*C+.5*S,R=g*x-g*C;for(let O=0;O!==o;++O)r[O]=y*a[u+O]+w*a[h+O]+A*a[c+O]+R*a[p+O];return r}},_l=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,u=(i-t)/(s-t),p=1-u;for(let m=0;m!==o;++m)r[m]=a[h+m]*p+a[c+m]*u;return r}},xl=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case ca:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Xg(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ho,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)c=!0;else{let p=o*i,m=p-i,g=p+i;for(let S=0;S!==i;++S){let C=t[p+S];if(C!==t[m+S]||C!==t[g+S]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*i,m=a*i;for(let g=0;g!==i;++g)t[m+g]=t[p+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,h=0;h!==i;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=ca;var ts=class extends Zn{};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=la;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Zn{};vl.prototype.ValueTypeName="color";var bl=class extends Zn{};bl.prototype.ValueTypeName="number";var Ml=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),h=e*o;for(let u=h+o;h!==u;h+=4)zi.slerpFlat(r,0,a,h-o,a,h,c);return r}},Mr=class extends Zn{InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.DefaultInterpolation=ca;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Zn{};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=la;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Zn{};Sl.prototype.ValueTypeName="vector";var Ih={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},wl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return h.push(u,p),this},this.removeHandler=function(u){let p=h.indexOf(u);return p!==-1&&h.splice(p,2),this},this.getHandler=function(u){for(let p=0,m=h.length;p<m;p+=2){let g=h[p],S=h[p+1];if(g.global&&(g.lastIndex=0),g.test(u))return S}return null}}},qg=new wl,Sr=class{constructor(e){this.manager=e!==void 0?e:qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tl=class extends Sr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ih.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ur("img");function c(){u(),Ih.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(p){u(),s&&s(p),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Oa=class extends Sr{constructor(e){super(e)}load(e,t,i,s){let r=new Rn,a=new Tl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Fa=class extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ba=class extends Fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bo=new $t,Uh=new se,Dh=new se,El=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uh),Dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dh),t.updateMatrixWorld(),Bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Al=class extends El{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Dl="\\[\\]\\.:\\/",$g=new RegExp("["+Dl+"]","g"),Nl="[^"+Dl+"]",Yg="[^"+Dl.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Nl),Zg=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),Qg=new RegExp("^"+jg+Zg+Jg+Kg+"$"),e1=["material","materials","bones","map"],Cl=class{constructor(e,t,i){let s=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Cl;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var vt=(()=>{let e=(d,b,f)=>new se(d,b,f),t=(d,b=0,f=1)=>Math.max(b,Math.min(f,d)),i=(d,b,f)=>d+(b-d)*f,s=(d,b,f)=>{let M=t((d-b)/(f-b));return M*M*(3-2*M)},r=(d,b,f)=>{let M=t((d-b)/(f-b))-1;return M<=-1?0:1+2.7*M*M*M+1.7*M*M},a=d=>{let b=Math.sin(d*127.1+11.7)*43758.5453;return b-Math.floor(b)},o=(d,b,f)=>d>=b&&d<f,{sin:c,cos:h,PI:u,abs:p,max:m,min:g,floor:S}=Math,C,x,y,w,A,R,O,z={burik:{n:"Burik",px:150,q:.16,fps:9,sh:.9,k:1.22},sedang:{n:"Sedang",px:230,q:.34,fps:14,sh:.5,k:1.08},hd:{n:"HD",px:720,q:0,fps:24,sh:0,k:1}},G=document.createElement("canvas");G.width=G.height=720;let Q=G.getContext("2d"),D={},_=(d,b=.5,f=0,M={})=>{let U=[d,b,f,JSON.stringify(M)].join();return D[U]||(D[U]=new kt({color:d,roughness:m(.45,b),metalness:f*.3,...M}))},j=(d,b,f=0,M=0,U=0)=>{let X=new Gt(d,b);return X.position.set(f,M,U),X.castShadow=!0,X.receiveShadow=!0,X},Z=(...d)=>{let b=new qt;return d.forEach(f=>f&&b.add(f)),b},de=(d,b=0,f=0,M=0)=>(d.rotation.set(b,f,M),d),l=(d,b,f=b,M=b)=>(d.scale.set(b,f,M),d),L=(d,b,f,M,U,X=28)=>j(new At(d,X,Math.round(X*.7)),b,f,M,U),N=(d,b,f,M,U,X,$,ae=28)=>j(new on(d,b,f,ae),M,U,X,$),q=(d,b,f,M,U,X,$=u*2)=>j(new Ua(d,b,10,32,$),f,M,U,X);function P(d,b,f){let M=new jn,U=-d/2,X=-b/2;return M.moveTo(U+f,X),M.lineTo(U+d-f,X),M.quadraticCurveTo(U+d,X,U+d,X+f),M.lineTo(U+d,X+b-f),M.quadraticCurveTo(U+d,X+b,U+d-f,X+b),M.lineTo(U+f,X+b),M.quadraticCurveTo(U,X+b,U,X+b-f),M.lineTo(U,X+f),M.quadraticCurveTo(U,X,U+f,X),M}let v=(d,b,f=.02)=>{let M=new Ia(d,{depth:m(.001,b-2*f),bevelThickness:f,bevelSize:f,bevelSegments:3,curveSegments:14});return M.translate(0,0,-(b-2*f)/2),M},T=(d,b,f,M,U,X,$,ae=.04)=>{let E=g(ae*.6,f*.3,.03);return j(v(P(d-2*E,b-2*E,m(.002,ae-E)),f,E),M,U,X,$)},I=()=>{let d=new jn;return d.moveTo(0,-.5),d.bezierCurveTo(-.75,.05,-.5,.55,-.22,.5),d.bezierCurveTo(-.08,.48,0,.36,0,.28),d.bezierCurveTo(0,.36,.08,.48,.22,.5),d.bezierCurveTo(.5,.55,.75,.05,0,-.5),d},ie=(d=5,b=.5,f=.24)=>{let M=new jn;for(let U=0;U<d*2;U++){let X=u/2+U*u/d,$=U%2?f:b;M[U?"lineTo":"moveTo"](h(X)*$,c(X)*$)}return M.closePath(),M},J=(d,b,f,M=!1,U=60)=>j(new Vs(new Ki(d.map(X=>e(X[0],X[1],X[2]||0)),M,"catmullrom",.5),U,b,14,M),f);function ee(d,b,f){let M=document.createElement("canvas");M.width=d,M.height=b,f(M.getContext("2d"),d,b);let U=new mr(M);return U.colorSpace=Wt,U.anisotropy=4,U}let pe=(d,b,f,M={})=>new Gt(new wi(d,b),new Zt({map:f,...M})),be={ex:.3,ey:.6,er:.075,my:.25,mw:.17},Pe={kucing:{n:"Kucing",c:"#d9d5cf",...{ex:.3,ey:.615,er:.09,my:.165,mw:.15,g:.15,ear:"kucing"},kaki:"#f4efe8"},babi:{n:"Babi gemoy",c:"#f7a9ba",ex:.27,ey:.575,er:.066,my:.235,mw:.12,g:1,ear:"babi",sn:"babi",perut:"#ffcad5",kaki:"#d77f95"},anjing:{n:"Shiba",c:"#dd9850",ex:.3,ey:.6,er:.052,my:.235,mw:.16,g:.4,ear:"anjing",sn:"anjing",perut:"#fbf1e2",kaki:"#fbf1e2"},hamster:{n:"Hamster",c:"#e0a15e",ex:.265,ey:.555,er:.078,my:.35,mw:.09,g:.95,ear:"bulat",e:[.13,.42,.5,"#f3a9a4"],perut:"#fbf1e2",kaki:"#f3a9a4"},kelinci:{n:"Kelinci",c:"#f6f1ea",ex:.24,ey:.59,er:.064,my:.345,mw:.09,g:.5,ear:"panjang",kaki:"#ffffff"},rakun:{n:"Rakun",c:"#8d8890",ex:.335,ey:.61,er:.055,my:.185,mw:.12,g:.3,ear:"bulat",e:[.16,.44,.46,"#d9d4d6"],kaki:"#3a363a"},kapibara:{n:"Kapibara",c:"#a97a4e",ex:.22,ey:.64,er:.047,my:.2,mw:.13,g:.6,ear:"bulat",e:[.09,.4,.52],sn:"kapibara",kaki:"#5b3c26"},panda:{n:"Panda",c:"#f7f4ee",ex:.295,ey:.59,er:.05,my:.24,mw:.1,g:.75,ear:"bulat",e:[.17,.45,.46,"","#1c191c"],sn:"panda",lengan:"#211e21",kaki:"#211e21"},koala:{n:"Koala",c:"#9aa0a8",ex:.27,ey:.57,er:.042,my:.19,mw:.09,g:.6,ear:"bulat",e:[.24,.55,.34,"#e8e4e4"],sn:"koala",perut:"#dcdcdc",kaki:"#6d727a"},monyet:{n:"Monyet",c:"#7a4a2b",ex:.36,ey:.58,er:.062,my:.26,mw:.17,g:.25,ear:"bulat",e:[.17,.64,.05,"#efc09a"],perut:"#efc09a",kaki:"#efc09a"},sapi:{n:"Sapi",c:"#f7f3ec",ex:.24,ey:.6,er:.056,my:.2,mw:.14,g:.55,ear:"sapi",sn:"sapi",kaki:"#3a2f2c"},harimau:{n:"Harimau",c:"#ee8f2c",ex:.3,ey:.585,er:.062,my:.215,mw:.13,g:.4,ear:"bulat",e:[.15,.43,.48,"#fdf3e4"],sn:"harimau",perut:"#fdf3e4",kaki:"#fdf3e4"},bebek:{n:"Bebek",c:"#ffd338",ex:.27,ey:.6,er:.06,my:.36,mw:.12,g:.7,ear:"jambul",sn:"bebek",kaki:"#ff8c1a",nm:1},ayam:{n:"Ayam",c:"#fbf8f2",ex:.28,ey:.58,er:.055,my:.36,mw:.1,g:.6,ear:"jengger",sn:"ayam",kaki:"#ff9d2e",nm:1},katak:{n:"Katak",c:"#6cb93c",ex:.24,ey:.68,er:.1,my:.31,mw:.3,g:.5,ear:"katak",perut:"#e6efb4",kaki:"#4f9430"},emot:{n:"Emot datar",c:"#ffce2e",ex:.31,ey:.6,er:.075,my:.3,mw:.17,g:.1,kaki:"#ffffff"},pocong:{n:"Pocong",c:"#ece9e0",ex:.35,ey:.58,er:.05,my:.28,mw:.08,g:.3,ear:"pocong",nk:1},kentang:{n:"Kentang",c:"#c99a5b",ex:.33,ey:.58,er:.058,my:.29,mw:.08,g:.9,ear:"tunas",nk:1},alien:{n:"Alien",c:"#a9cf9b",ex:.3,ey:.54,er:.11,my:.22,mw:.07,g:0,ear:"antena"},f1:{n:"Wajahku",u:1},f2:{n:"Wajah ke-2",u:1}},ke=["hitam","oren","tabby","putih","abu"],Be={hitam:"#1b1a1d",tabby:"#b08a63",oren:"#dd8436",putih:"#d9d5cf",abu:"#868c98"},Qe=["#f79ab4","#ffffff","#ffd338","#ee8f2c","#e5423c","#8fd06a","#3fb6a8","#5b9bf0","#9a78e0","#8a5a38","#8b9099","#2a282d"],K={biasa:{n:"Biasa"},melas:{n:"Melas",bul:1.45,til:-.75,cur:-1},julid:{n:"Julid",lid:.42,til:.6,cur:-.3},juling:{n:"Juling",crs:1,bul:1.12},melotot:{n:"Melotot",bul:1.75},ngantuk:{n:"Ngantuk",lid:.52,cur:-.2},nyengir:{n:"Nyengir",cur:1.5,squ:.55},manyun:{n:"Manyun",puc:.9,til:.3},panik:{n:"Panik",bul:1.4,opn:.45,cur:-1.2,til:-.4}},Le=d=>(ke.includes(d.m)&&(d.w="@"+d.m,d.m="kucing"),Pe[d.m]||(d.m="kucing"),d),me=d=>d.m!="kucing"?d.m:d.w?.[0]=="@"?d.w.slice(1):d.w?"putih":"hitam",Te={},ge={},ze=0,Oe={foto:"",f1:"",f2:""},W={};async function F(d,b,f){let M=Oe[d],U={burik:60,sedang:130}[M],X=W[d]=(W[d]||0)+1;if(!U)return;let $=document.createElement("canvas");$.width=$.height=U;let ae=$.getContext("2d",{willReadFrequently:!0});ae.imageSmoothingQuality="high",ae.drawImage(b,0,0,U,U),Ct($,z[M]);let E=$,k=await new Promise(V=>$.toBlob(V,"image/jpeg",M=="burik"?.18:.4));if(k)try{E=await createImageBitmap(k)}catch{}if(W[d]!=X)return;let B=b.getContext("2d");B.imageSmoothingQuality="low",B.drawImage(E,0,0,b.width,b.height),E.close?.(),f(),ze++}function oe(d,b){let f=Te[d],M=f.image,U=M.getContext("2d"),X=Pe[d=="f1"?"babi":"anjing"],$={ex:X.ex,ey:X.ey,er:X.er,my:X.my,mw:X.mw};if(b)U.drawImage(b,0,0,384,384),Object.assign(Pe[d],be,{foto:1,sn:"",ear:"kucing",g:.2,perut:"",kaki:""});else{let Y=Te[d=="f1"?"babi":"anjing"]?.image;Y&&U.drawImage(Y,0,0,384,384),Object.assign(Pe[d],$,{foto:0,sn:X.sn,ear:X.ear,g:X.g,perut:X.perut,kaki:X.kaki})}f.needsUpdate=!0;let ae=U.getImageData(150,250,84,30).data,E=0,k=0,B=0,V=ae.length/4;for(let Y=0;Y<ae.length;Y+=4)E+=ae[Y],k+=ae[Y+1],B+=ae[Y+2];Pe[d].c="#"+[E,k,B].map(Y=>Math.round(Y/V).toString(16).padStart(2,"0")).join(""),Pe[d].v=(Pe[d].v||0)+1,b&&F(d,M,()=>f.needsUpdate=!0)}let we=(d,b)=>new Promise((f,M)=>new Oa().load(d,U=>{U.colorSpace=Wt,b&&(U.wrapS=U.wrapT=$n,U.repeat.set(3,2)),f(U)},0,M)),Me={},ve=d=>Me[d]=Me[d]||Promise.all([we("f/"+d+".webp"),we("f/bulu_"+d+".webp",1)]).then(([b,f])=>{Te[d]=b,ge[d]=f}).catch(b=>{throw delete Me[d],b}),qe=d=>(d.chars||[]).map(b=>me(Le(b))).filter(b=>!Pe[b]?.u&&!Te[b]);async function Re(d){for(let b of["f1","f2"])Te[b]=ee(384,384,()=>{});await Promise.all(["hitam","rakun","babi","anjing"].map(ve)),d&&await Promise.all(qe(d).map(ve)).catch(()=>{});for(let b of["f1","f2"])oe(b);bn(null)}let Fe="varying vec2 vU;varying float vW;uniform vec4 bx;void main(){vU=(position.xy-bx.xy)/bx.zw*.5+.5;vec4 w=modelMatrix*vec4(position,1.);vW=w.y;gl_Position=projectionMatrix*viewMatrix*w;}",Ze=`varying vec2 vU;varying float vW;uniform sampler2D map;uniform vec4 ey;uniform vec4 mo;uniform float bul,squ,opn,cur,til,puc,tee,wav,bl,crs,tn;uniform vec3 bs,tg;uniform vec2 lid,lk;uniform vec3 rim;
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
}`,st={polos:{n:"Badan kucing",cols:[]},kelinci:{n:"Kelinci",cols:["#f7a8c4","#ffffff","#b9a4e6","#ffe08a"]},beruang:{n:"Beruang",cols:["#9a5f36","#e8c08d","#f4b6c6","#6b4a3a"]},bebek:{n:"Bebek",cols:["#ffd21f","#ffffff","#ff9ec0","#8fd3f0"]},katak:{n:"Katak",cols:["#58b53c","#9bd54a","#3fae9c","#ef8fa8"]},dino:{n:"Dino",cols:["#3da66b","#7c86dc","#ef7b62","#a673d6"]},babi:{n:"Babi",cols:["#f49ab0","#f7bccb","#c98a7a"]},pisang:{n:"Pisang",cols:["#ffd92e","#b6d63a","#ff9f6b"]},jas:{n:"Pakai jas",cols:["#1e2028","#2b3f73","#5a5f6b","#7a1f2e"]},gaun:{n:"Pakai gaun",cols:["#ffffff","#f7b4c8","#c9304c","#bcd4f5"]},kaos:{n:"Pakai kaos",cols:["#ffffff","#e43c3c","#2f7be0","#222222","#ffd21f"]}},Ee=["jas","gaun","kaos"],ot=[.63,.62,.52],Ye=(d={})=>new Na({shininess:28,specular:"#333333",...d});class lt{constructor(b){let f=this;f.sp=b,f.org=Ee.includes(b),f.plain=b=="polos",f.mb=Ye(),f.ml=Ye(),f.mk=Ye(),f.mp=Ye(),f.md=Ye(),f.ms=Ye({color:"#e8b48c"}),f.mw=Ye({color:"#fff8ee"}),f.root=new qt,f.g=new qt,f.root.add(f.g);let M=(ce,ye,Se,xe,Ie,et=20)=>{let Tt=new At(ce,et,14);return Tt.scale(ye,Se,xe),Tt.computeVertexNormals(),j(Tt,Ie)},U=f.body=new qt;if(U.position.y=.58,f.g.add(U),b=="gaun"){let ce=j(new on(.17,.6,.78,18),f.mb,0,-.14,0);U.add(ce,M(.25,1,.9,.8,f.mb)),U.children[1].position.y=.24}else if(f.org){if(U.add(M(.33,1,1.12,.72,f.mb)),b=="jas"){let ce=j(new Qt(.13,.36,3),f.mw,0,.12,.2);ce.rotation.set(u-.18,0,0),ce.scale.z=.35;let ye=T(.055,.3,.03,Ye({color:"#c21f35"}),0,.08,.255,.01);ye.rotation.x=-.1,U.add(ce,ye)}}else{U.add(M(.36,.95,1.12,.85,f.mb));let ce=f.bel=M(.27,.95,1.08,.8,f.plain?f.mp:f.mw);ce.position.set(0,-.03,.13),U.add(ce)}let X=f.head=new qt;X.position.y=1.3,f.g.add(X);let $=M(1,...ot,f.org?f.md:f.mb,26);X.add($);let ae=(ce,ye,Se,xe,Ie,et)=>{let Tt=new qt;Tt.position.set(ce,ye,0);let Nt=new ii(xe,Se,5,10);return Nt.translate(0,-Se/2-xe*.3,0),Tt.add(j(Nt,Ie)),et&&Tt.add(j(new At(xe*1.12,10,8),et,0,-Se-xe*.55,0)),Tt},E=f.org?f.ms:f.plain?f.mk:null,k=b=="gaun"?f.ms:b=="kaos"?Ye({color:"#34507e"}):f.plain?f.ml:f.mb;f.aL=ae(-.31,.84,.33,.085,b=="gaun"?f.ms:f.plain?f.ml:f.mb,E),f.aR=ae(.31,.84,.33,.085,b=="gaun"?f.ms:f.plain?f.ml:f.mb,E),f.lL=ae(-.15,.28,.12,.105,k,f.org?Ye({color:"#17171a"}):f.plain?f.mk:null),f.lR=ae(.15,.28,.12,.105,k,f.org?Ye({color:"#17171a"}):f.plain?f.mk:null),f.g.add(f.aL,f.aR,f.lL,f.lR),f.ears=[];let B=(ce,ye,Se,xe,Ie)=>{let et=Z(ce);et.position.set(ye,Se,xe),et.rotation.z=Ie,et.userData.rz=Ie,X.add(et),f.ears.push(et)},V=Ye({color:"#f0899f"});for(let ce of[-1,1]){if(b=="kelinci"){let ye=new ii(.11,.5,5,12);ye.scale(1,1,.5),ye.translate(0,.36,0);let Se=new ii(.06,.42,5,10);Se.scale(1,1,.4),Se.translate(0,.36,.04),B(Z(j(ye,f.mb),j(Se,V)),ce*.22,.5,0,-ce*.14)}if(b=="beruang"&&B(Z(M(.18,1,1,.6,f.mb,14),l(j(new At(.11,12,10),f.mw,0,0,.07),1,1,.6)),ce*.46,.46,0,-ce*.3),b=="babi"){let ye=j(new Qt(.16,.3,10),f.mb,0,.1,0);ye.scale.z=.5,B(ye,ce*.42,.46,.05,-ce*.6)}if(b=="katak"){let ye=j(new At(.13,14,10),f.mw,0,.03,.09);B(Z(j(new At(.17,14,10),f.mb),ye,j(new At(.065,10,8),Ye({color:"#111"}),0,.03,.18)),ce*.33,.56,.08,0)}}if(b=="bebek"){let ce=Ye({color:"#ff8c1a"});X.add(l(j(new At(.2,16,10),ce,0,.5,.42),1.35,.32,1.1));for(let ye of[-1,1])X.add(j(new At(.05,10,8),Ye({color:"#111"}),ye*.2,.62,.27))}if(b=="dino"){let ce=Ye({color:"#ffd21f"});for(let ye=0;ye<6;ye++){let Se=ye*.42-.1,xe=j(new Qt(.1,.2,4),ce);xe.position.set(0,.63*h(Se),-.54*c(Se)),xe.rotation.x=-Se,X.add(xe)}for(let ye=-3;ye<4;ye++){let Se=j(new Qt(.045,.1,4),f.mw,ye*.1,.5-.02*ye*ye,.36+0*ye);Se.rotation.x=u,X.add(Se)}for(let ye of[-1,1])X.add(j(new At(.06,10,8),Ye({color:"#111"}),ye*.3,.56,.2))}if(b=="pisang"){let ce=j(new on(.05,.17,.36,10),f.mb,.03,.72,0);ce.rotation.z=-.2,X.add(ce,j(new on(.055,.055,.08,10),Ye({color:"#5b3a1a"}),.075,.92,0))}if(b=="gaun"){let ce=j(new At(.72,18,12,u,u,0,u*.62),Ye({color:"#fff",transparent:!0,opacity:.75,side:2}),0,.02,-.02);ce.scale.set(1,1.15,.95),X.add(ce)}f.cy=f.org?0:-.05,f.rx=f.org||f.plain?.6:.47,f.ry=f.org?.6:f.plain?.57:.5;let Y=new At(1.012,40,30,.25,u-.5,.2,u-.4);Y.scale(...ot),Y.scale(1,1,1.02);let re=f.fu={map:{value:null},ey:{value:new Xt},mo:{value:new Xt},bx:{value:new Xt(0,f.cy,f.rx,f.ry)},rim:{value:new se},bl:{value:f.plain?1:0},lid:{value:new De},lk:{value:new De}};for(let ce of["bul","squ","opn","cur","til","puc","tee","wav","crs","tn"])re[ce]={value:0};re.bs={value:new Ke},re.tg={value:new Ke};let _e=new Gt(Y,new Yn({uniforms:re,vertexShader:Fe,fragmentShader:Ze,transparent:!0}));if(_e.renderOrder=2,X.add(_e),f.eyes=[-1,1].map(ce=>{let ye=new qt,Se=j(v(I(),.12,.03),new Zt({color:"#f0183f"}));l(Se,.34,.34,.4);let xe=j(v(ie(),.12,.03),new Zt({color:"#ffc400"}));l(xe,.36,.36,.4);let Ie=new Zt({color:"#0a0a0a"}),et=Z(de(T(.27,.05,.03,Ie,0,0,0,.005),0,0,.75),de(T(.27,.05,.03,Ie,0,0,0,.005),0,0,-.75));return ye.add(Se,xe,et),X.add(ye),{e:ye,h:Se,st:xe,x:et,s:ce}}),f.earF=new qt,f.snF=new qt,X.add(f.earF,f.snF),f.tail=new qt,f.tail.position.set(0,.4,-.28),f.g.add(f.tail),!f.plain)if(b=="dino"){let ce=new Qt(.2,.7,12);ce.rotateX(-u/2-.25),ce.translate(0,-.05,-.3),f.tail.add(j(ce,f.mb))}else!f.org&&b!="katak"&&b!="pisang"&&f.tail.add(j(new At(.12,12,10),f.mw));f.acc={},f.accG=new qt,X.add(f.accG),f.p={}}look(b){let f=this;Le(b);let M=Pe[b.m],U={...be,...M},X=me(b);f.F=U,f.E=K[b.e]||K.biasa,f.gm=b.g??M.g??.15;let $=b.w&&b.w[0]=="#"?b.w:"",ae=b.m=="kucing"?Be[$?"putih":X]:M.c,E=f.fu,k=!!M.foto;E.map.value=Te[X]||Te.hitam,E.ey.value.set(U.ex,U.ey,U.er,0),E.mo.value.set(.5,U.my,U.mw,0),E.tn.value=$&&!k?1:0,E.bs.value.set(ae),$&&E.tg.value.set($);let B=$||ae,V=(re,_e)=>"#"+new Ke(re).multiplyScalar(_e).getHexString(),Y=(re,_e)=>"#"+new Ke(re).lerp(new Ke("#fff"),_e).getHexString();if(f.nm=M.nm,f.plain){let re=ge[b.m=="f1"?k?"hitam":"babi":b.m=="f2"?k?"hitam":"anjing":X];f.rx=k?.47:.6,f.ry=k?.5:.57,E.bx.value.set(0,f.cy,f.rx,f.ry),E.bl.value=k?0:1;let _e=new Ke("#fff");if($){let ce=new Ke($),ye=new Ke(k?"#ffffff":ae);_e.setRGB(g(1.5,ce.r/m(.05,ye.r)),g(1.5,ce.g/m(.05,ye.g)),g(1.5,ce.b/m(.05,ye.b)))}f.mb.map=$&&k?null:re,f.mb.color.copy(_e),M.lengan?(f.ml.map=null,f.ml.color.set($?V($,.35):M.lengan)):(f.ml.map=f.mb.map,f.ml.color.copy(_e)),M.kaki&&!(b.m=="kucing"&&["hitam","putih"].includes(X)&&!$)?(f.mk.map=null,f.mk.color.set($&&!["anjing","kucing","kelinci","harimau","monyet","bebek","ayam","emot"].includes(b.m)?V($,.6):M.kaki)):(f.mk.map=f.mb.map,f.mk.color.copy(_e)),f.bel.visible=!!M.perut,M.perut&&f.mp.color.set($&&["babi","katak","koala"].includes(b.m)?Y($,.5):M.perut),f.mb.emissive.set(B).multiplyScalar(.15),f.ml.emissive.copy(M.lengan?f.ml.color:f.mb.emissive).multiplyScalar(M.lengan?.1:1),f.mk.emissive.copy(f.mk.map?f.mb.emissive:f.mk.color).multiplyScalar(f.mk.map?1:.14),f.mp.emissive.copy(f.mp.color).multiplyScalar(.14),[f.mb,f.ml,f.mk].forEach(ce=>ce.needsUpdate=!0)}else f.mb.color.set(b.col||st[f.sp].cols[0]),f.ms.color.set(k?M.c:B);f.fitur(U,b,B,V,Y),f.md.color.set(k?"#2b201c":B),f.mb.needsUpdate=!0,f.eyes.forEach(re=>{let _e=.5+re.s*(.5-U.ex),ce=(_e-.5)*2*f.rx,ye=f.cy+(U.ey-.5)*2*f.ry;re.e.position.set(ce,ye,ot[2]*Math.sqrt(m(0,1-(ce/ot[0])**2-(ye/ot[1])**2))+.05),re.e.rotation.y=re.s*.35}),f.eyY=f.eyes[0].e.position.y,f.accG.clear(),Je[b.acc]?.f&&f.accG.add(Je[b.acc].f(f))}fitur(b,f,M,U,X){let $=this,ae=$.earF,E=$.snF,k=(...ye)=>{ye.forEach(Se=>ae.add(Se))};ae.clear(),E.clear(),$.jaw=null;let B=$.plain?$.mb:Ye({color:M}),V=(ye,Se=28)=>Ye({color:ye,shininess:Se,emissive:new Ke(ye).multiplyScalar(.14)}),Y=(ye,Se,xe,Ie,et,Tt=1,Nt=1,En=1,Yt=18)=>l(j(new At(ye,Yt,Math.round(Yt*.7)),Se,xe,Ie,et),Tt,Nt,En);if($.plain||$.org){$.ears=$.plain?[]:$.ears;let ye=(Se,xe,Ie,et,Tt)=>{let Nt=Z(Se);return Nt.position.set(xe,Ie,et),Nt.rotation.z=Tt,Nt.userData.rz=Tt,ae.add(Nt),$.ears.push(Nt),Nt};$.org&&($.ears=[]);for(let Se of[-1,1]){let xe=b.ear;if(xe=="kucing"||xe=="anjing"||xe=="babi"){let Ie=new jn,et=xe=="kucing"?.4:xe=="anjing"?.34:.36;Ie.moveTo(-.2,0),Ie.quadraticCurveTo(-.12,et*.75,.01,et),Ie.quadraticCurveTo(.05,et*1.02,.08,et*.85),Ie.quadraticCurveTo(.17,et*.5,.21,0),Ie.lineTo(-.2,0);let Tt=Z(j(v(Ie,.1,.03),B)),Nt=j(v(Ie,.03,.005),V(xe=="anjing"?"#fbeedd":xe=="babi"?U(M,.82):me(f)=="hitam"&&f.m=="kucing"?"#4a3033":"#e59aa2"),0,.02,.05);l(Nt,.6,.68,1),Tt.add(Nt),l(Tt,Se,1,1);let En=ye(Tt,Se*(xe=="babi"?.4:.36),xe=="babi"?.44:.42,xe=="babi"?.12:.02,-Se*(xe=="babi"?.5:.26));xe=="babi"&&(Tt.rotation.x=.85,Tt.position.z=.02)}if(xe=="bulat"){let[Ie,et,Tt,Nt,En]=b.e,Yt=Z(Y(Ie,En?V(En):B,0,0,0,1,1,.55));Nt&&Yt.add(Y(Ie*.64,V(Nt),0,-Ie*.05,Ie*.34,1,1,.5)),ye(Yt,Se*et,Tt,0,-Se*.25)}if(xe=="panjang"){let Ie=new ii(.11,.5,6,14);Ie.scale(1,1,.5),Ie.translate(0,.34,0);let et=new ii(.06,.42,5,10);et.scale(1,1,.4),et.translate(0,.34,.04),ye(Z(j(Ie,B),j(et,V("#f6a3b2"))),Se*.2,.48,0,-Se*(Se>0?.12:.2))}if(xe=="sapi"){ye(Z(Y(.17,B,0,0,0,1.25,.62,.45),Y(.1,V("#f0a3a8"),0,-.01,.06,1.25,.6,.4)),Se*.7,.26,0,-Se*.25);let Ie=j(new Qt(.07,.24,12),V("#e9dcc0"),Se*.24,.62,0);Ie.rotation.z=-Se*.3,k(Ie)}if(xe=="katak"&&ye(Z(Y(.19,B,0,0,0)),Se*.31,.42,.12,0),xe=="antena"){let Ie=N(.012,.012,.34,V("#6f9a62"),Se*.2,.7,0,8);Ie.rotation.z=-Se*.3,k(Ie,Y(.055,V("#e8f06a",80),Se*.255,.87,0))}}if(b.ear=="jambul")for(let Se=-1;Se<2;Se++){let xe=j(new Qt(.04,.22,8),B,Se*.05,.68,0);xe.rotation.z=-Se*.45,k(xe)}if(b.ear=="jengger"&&[[-.13,.6,.09],[0,.67,.115],[.13,.61,.09]].forEach(([Se,xe,Ie])=>k(Y(Ie,V("#e02b2b"),0,xe,-Se,.55,1,1))),b.ear=="tunas"){k(N(.015,.02,.16,V("#5f8f3a"),.05,.68,0,8));for(let Se of[-1,1]){let xe=Y(.09,V("#7cc04a"),.05+Se*.08,.78,0,1.1,.3,.6);xe.rotation.z=Se*.5,k(xe)}}if(b.ear=="pocong"){let Se=j(new Qt(.17,.34,14),B,0,.86,0);Se.rotation.x=u,k(Se,de(q(.075,.03,V("#cfc9b8"),0,.7,0),u/2),Y(.12,B,0,.62,0,1.2,.7,1))}}let re=(ye,Se,xe=0)=>{let Ie=(ye-.5)*2*$.rx,et=$.cy+(Se-.5)*2*$.ry;return[Ie,et,ot[2]*Math.sqrt(m(.02,1-(Ie/ot[0])**2-(et/ot[1])**2))+xe]},_e=$.rx/.6,ce=(ye,Se,xe,Ie,et,Tt,Nt,En)=>{let Yt=re(xe,Ie,et*_e),Zs=Y(ye*_e,Se,...Yt,Tt,Nt,En);return E.add(Zs),Zs};if(b.sn=="babi"){let ye=V(U(M,.93),50),Se=re(.5,.4,.05*_e),xe=new jn;xe.absellipse(0,0,.135*_e,.1*_e,0,u*2);let Ie=j(v(xe,.17*_e,.035*_e),ye,...Se);Ie.rotation.x=.04,E.add(Ie);for(let et of[-1,1]){let Tt=Y(.03*_e,V(U(M,.38),5),Se[0]+et*.052*_e,Se[1]+.004,Se[2]+.083*_e,.8,1.25,.35);E.add(Tt)}}if(b.sn=="anjing"&&(ce(.17,V("#fbf1e2"),.5,.35,0,1.05,.72,.8),ce(.058,V("#17120f",90),.5,.425,.115,1.25,.85,.8)),b.sn=="kapibara"){let ye=ce(.25,V(U(M,.92)),.5,.33,-.02,1.02,.8,.95);for(let Se of[-1,1])ce(.026,V("#2a1810"),.5+Se*.065,.4,.195,1,.75,.5)}if(b.sn=="panda"&&(ce(.14,V("#ffffff"),.5,.335,0,1.1,.75,.7),ce(.052,V("#17120f",90),.5,.385,.085,1.3,.8,.7)),b.sn=="koala"&&ce(.13,V("#2b272b",70),.5,.42,.02,.72,1.05,.7),b.sn=="sapi"){let ye=V(f.w?U(M,.85):"#f2aeb0",40);ce(.21,ye,.5,.33,-0,1.25,.78,.7);for(let Se of[-1,1])ce(.032,V("#6d3a40",5),.5+Se*.09,.365,.135,1,1.2,.5)}if(b.sn=="harimau"&&ce(.05,V("#e0788a",60),.5,.385,.02,1.35,.85,.7),b.sn=="bebek"){let ye=V("#ff8c1a",60);ce(.17,ye,.5,.42,.05,1.2,.36,1);let Se=ce(.15,V("#e87410",40),.5,.385,.035,1.05,.3,.85);$.jaw=[Se,Se.position.y]}if(b.sn=="ayam"){let ye=V("#ffa62e",60),Se=(Ie,et,Tt,Nt)=>{let En=re(.5,et,.07*_e),Yt=j(new Qt(.085*_e,Tt*_e,12),Nt,...En);return Yt.rotation.x=u/2+Ie,Yt.scale.x=1.15,E.add(Yt),Yt};Se(.12,.43,.26,ye);let xe=Se(-.06,.395,.2,V("#e88a1a",40));$.jaw=[xe,xe.position.y];for(let Ie of[-1,1])ce(.055,V("#e02b2b"),.5+Ie*.045,.29,.05,.8,1.35,.6)}if($.tail.visible=!($.plain&&b.nk),$.plain){$.tail.clear();let ye=b.ear,Se=(xe,Ie)=>j(new Vs(new Ki(xe.map(et=>e(...et))),26,Ie,8),B);if(ye=="kucing")$.tail.add(Se([[0,0,0],[.1,0,-.2],[.34,.14,-.28],[.46,.42,-.22],[.38,.66,-.2]],.05));else if(ye=="babi"){let xe=[];for(let Ie=0;Ie<=16;Ie++)xe.push([h(Ie*.8)*.055,.06+c(Ie*.8)*.055,-.08-Ie*.013]);$.tail.add(Se(xe,.022))}else if(ye=="anjing"){let xe=[];for(let Ie=0;Ie<=12;Ie++)xe.push([.02,.12+c(Ie*.42-1.2)*.15,-.12-h(Ie*.42-1.2)*.13]);$.tail.add(Se(xe,.065))}else["harimau","monyet","rakun","sapi"].includes(f.m)?$.tail.add(Se([[0,0,0],[-.08,-.02,-.22],[-.34,.1,-.3],[-.5,.36,-.24],[-.42,.6,-.2]],f.m=="rakun"?.085:.042)):["katak","emot","alien","pocong","kentang"].includes(f.m)||$.tail.add(Y(f.m=="kelinci"?.13:.09,B,0,.02,-.04))}}reset(){this.p={hw:1,x:0,y:0,z:0,ry:0,rx:0,rz:0,sq:1,s:1,hx:0,hy:0,hz:0,aL:[.05,.22],aR:[.05,.22],lL:0,lR:0,eye:"buka",lx:0,ly:0,lid:0,mouth:"w",brow:0,blush:1,walk:null,tail:0,ear:0,blink:1}}apply(b){let f=this,M=f.p,U=f.fu,X=M.y,$=M.rz,ae=M.aL,E=M.aR,k=M.lL,B=M.lR;if(M.walk!=null){let jt=M.walk;k+=c(jt)*.8,B-=c(jt)*.8,X+=p(h(jt))*.05,$+=c(jt)*.09,M.keep||(ae=[ae[0]-c(jt)*.5,ae[1]],E=[E[0]+c(jt)*.5,E[1]])}f.root.position.set(M.x,X,M.z),f.root.rotation.set(M.rx,M.ry,$),f.root.scale.setScalar(M.s);let V=M.sq,Y=f.gm,re=M.walk!=null?c(M.walk*2)*.035*Y:c(b*7)*.012*Y;f.g.scale.set(1/Math.sqrt(V),V,1/Math.sqrt(V));let _e=f.org?.45:1;f.body.scale.set(1+.55*Y*_e+re,1+.04*Y-re,1+.46*Y*_e+re),f.head.scale.set((1+.13*Y)*M.hw,1-.02*Y-(M.hw-1)*.35,1+.05*Y),f.head.rotation.set(M.hx,M.hy,M.hz),f.aL.rotation.set(-ae[0],0,-ae[1]),f.aR.rotation.set(-E[0],0,E[1]),[[f.aL,ae,-1],[f.aR,E,1]].forEach(([jt,Ai,wu])=>{let Lr=m(s(Ai[1],1,2),s(Ai[0],1.7,2.2));jt.position.set(wu*(.29+.22*Lr+.1*Y),.84+.07*Lr-.03*Y,.08*Lr);let rc=1+.38*Y;jt.scale.set(rc,1+.6*Lr,rc)}),f.lL.position.x=-.15-.06*Y,f.lR.position.x=.15+.06*Y;for(let jt of[f.lL,f.lR])jt.scale.set(1+.35*Y,1,1+.35*Y);f.lL.rotation.x=-k,f.lR.rotation.x=-B,f.tail.rotation.set(0,c(b*2.6)*.25+M.tail,0),f.ears.forEach((jt,Ai)=>{jt.rotation.z=jt.userData.rz+(Ai?-1:1)*M.ear});let ce=M.eye,ye=M.mouth,Se=(b+.7)%3.1,xe=M.blink&&Se<.16&&ce=="buka"?1:0,Ie=(jt,Ai)=>U[jt].value=Ai,et=f.E,Tt={senyum:1.3,buka:.6,lebar:1,sedih:-1.6,mewek:-1.6,gigi:.4}[ye]||(ce=="senang"?.9:0),Nt={buka:.55,lebar:1,o:.85,o2:.4,mewek:.6,gigi:.42}[ye]||0,En={cium:1,gembung:.6,o:.35,o2:.6}[ye]||0;Ie("bul",(ce=="kaget"?1.75:ce=="kecil"?.7:1)*(ce=="kaget"?g(1.15,et.bul||1):et.bul||1)),Ie("squ",ce=="senang"?.42:et.squ||1),Ie("til",(M.brow||0)*.8+(et.til||0));let Yt=m(xe,M.lid*.45,et.lid||0,ce=="merem"?1:0);ce=="kaget"&&(Yt=0),U.lid.value.set(Yt,ce=="kedip"?1:Yt),U.lk.value.set(M.lx,M.ly),Ie("crs",et.crs||0);let Zs=m(Nt,et.opn||0);Ie("opn",f.nm?0:Zs),f.jaw&&(f.jaw[0].position.y=f.jaw[1]-.075*Zs,f.jaw[0].rotation.z=0),Ie("cur",Tt||et.cur||0),Ie("puc",En||et.puc||0),Ie("tee",ye=="gigi"||ye=="lebar"?1:0),Ie("wav",ye=="ombak"?1:0),f.eyes.forEach(jt=>{jt.h.visible=ce=="cinta",jt.st.visible=ce=="bintang",jt.x.visible=ce=="silang";let Ai=1+.13*c(b*11);jt.e.scale.setScalar(Ai)})}}let Je={polos:{n:"Polos"},pita:{n:"Pita",f:()=>{let d=_("#ff4f7f",.55),b=Z(L(.06,d));for(let f of[-1,1]){let M=j(new Qt(.12,.2,20),d,f*.12,0,0);M.rotation.z=f*u/2,M.scale.z=.55,b.add(M)}return b.position.set(.3,.56,.2),b.rotation.set(-.3,.2,-.35),b}},pesta:{n:"Topi pesta",f:()=>{let d=ee(256,128,(M,U,X)=>{M.fillStyle="#ff4f7f",M.fillRect(0,0,U,X);let $=["#ffd23f","#ffffff","#3fc1ff"];for(let ae=0;ae<8;ae++)M.fillStyle=$[ae%3],M.beginPath(),M.moveTo(ae*32,0),M.lineTo(ae*32+14,0),M.lineTo(ae*32+46,X),M.lineTo(ae*32+32,X),M.fill()}),b=j(new Qt(.22,.46,32),new kt({map:d,roughness:.5}),0,.22,0),f=Z(b,L(.07,_("#ffd23f",.8),0,.46,0));return f.position.set(.06,.5,.05),f.rotation.z=-.12,f}},mahkota:{n:"Mahkota",f:()=>{let d=_("#ffc53a",.22,.85),b=Z(j(new on(.24,.22,.12,32,1,!0),new kt({color:"#ffc53a",roughness:.22,metalness:.85,side:2})));for(let f=0;f<7;f++){let M=f/7*u*2,U=j(new Qt(.055,.16,12),d,c(M)*.235,.12,h(M)*.235);b.add(U,L(.028,_(f%2?"#ff3d6e":"#3fb6ff",.1),c(M)*.235,.21,h(M)*.235,12))}return b.position.set(0,.58,.02),b}},hitam:{n:"Kacamata hitam",f:d=>{let b=_("#050505",.4),f=_("#ffffff",.4),M=Z(T(1.06,.055,.06,b,0,.1,0,.002));for(let $ of[-1,1])M.add(T(.38,.055,.06,b,$*.24,.05,0,.002),T(.32,.055,.06,b,$*.24,0,0,.002),T(.2,.055,.06,b,$*.24,-.05,0,.002),T(.055,.055,.065,f,$*.24-.1,.05,0,.002),T(.055,.055,.065,f,$*.24-.045,0,0,.002));return M.position.set(0,d.eyY,.62),M;let U=_("#0b0b10",.06,.3),X=Z();for(let $ of[-1,1]){let ae=T(.3,.2,.05,U,$*.2,0,0,.08);ae.rotation.y=$*.28,X.add(ae)}return X.add(T(.12,.035,.04,U,0,.05,.03,.01)),X.position.set(0,d.sp=="katak"?.42:.04,d.sp=="katak"?.6:.68),X}},bulat:{n:"Kacamata bulat",f:d=>{let b=_("#d19a3a",.2,.9),f=Z();for(let M of[-1,1]){let U=q(.15,.014,b,M*.22,0,0);U.rotation.y=M*.3,f.add(U)}return f.add(N(.01,.01,.12,b,0,.03,.03).rotateZ(u/2)),f.position.set(0,d.eyY,.6),f}},headphone:{n:"Headphone",f:()=>{let d=_("#ff5d8a",.35),b=Z(q(.66,.04,d,0,0,0,u));for(let f of[-1,1]){let M=N(.17,.17,.13,d,f*.68,-.02,0);M.rotation.z=u/2;let U=N(.12,.12,.15,_("#fff",.4),f*.68,-.02,0);U.rotation.z=u/2,b.add(M,U)}return b}},syal:{n:"Syal",f:()=>{let d=_("#e23b4e",.95),b=_("#fff3e4",.95),f=q(.33,.1,d,0,-.56,.02);f.rotation.x=u/2,f.scale.z=.9;let M=T(.17,.36,.08,d,.2,-.74,.33,.03),U=T(.17,.05,.085,b,.2,-.84,.33,.01);return Z(f,M,U)}},peci:{n:"Peci",f:()=>{let d=Z(j(new on(.4,.43,.3,24),_("#141316",.8)));return d.scale.z=.85,d.position.set(0,.6,-.02),d.rotation.x=-.08,d}},helmproyek:{n:"Helm proyek",f:()=>{let d=_("#ffd21f",.35),b=j(new At(.56,22,10,0,u*2,0,u/2),d);b.scale.set(1,.72,.9);let f=j(new on(.66,.66,.04,24),d,0,0,.05);f.scale.z=.95;let M=Z(b,f,T(.1,.05,.95,d,0,.4,0,.01));return M.position.set(0,.38,0),M.rotation.x=-.14,M}},santa:{n:"Topi Santa",f:()=>{let d=_("#dd2136",.9),b=_("#ffffff",.95),f=j(new Vs(new Ki([e(0,0,0),e(.02,.25,0),e(.2,.4,0),e(.42,.28,.03)]),20,.1,14),d),M=j(new Qt(.34,.5,28),d,0,.2,0),U=q(.34,.075,b,0,0,0);U.rotation.x=u/2;let X=Z(M,f,U,L(.09,b,.45,.24,.03));return X.position.set(.02,.5,.02),X.rotation.z=-.1,X}},bunga:{n:"Bunga telinga",f:()=>{let d=Z(L(.05,_("#ffd23f",.6)));for(let b=0;b<6;b++){let f=b/6*u*2,M=L(.065,_("#fff",.7),h(f)*.085,c(f)*.085,0,14);M.scale.z=.45,d.add(M)}return d.position.set(.42,.36,.38),d.rotation.set(-.3,.7,0),d}},helm:{n:"Topi kuncup",f:()=>{let d=_("#57a845",.5),b=M=>{let U=L(.13,d,M*.12,.17,0,18);return U.scale.set(1.1,.25,.6),U.rotation.z=M*.5,U},f=Z(N(.018,.022,.2,d,0,.07,0),b(1),b(-1));return f.position.set(0,.56,.02),f}}},Ne,ct,tt,St,mt=()=>{let d=tt.image,b=d.getContext("2d");b.fillStyle="#d9b77e",b.fillRect(0,0,384,512),b.fillStyle="rgba(120,70,20,.18)";for(let f=0;f<40;f++)b.fillRect(a(f)*384,a(f+9)*512,30*a(f+3),3);b.fillStyle="#2a1708",b.textAlign="center",b.font="900 82px Georgia,serif",b.fillText("DICARI",192,86),b.drawImage(Ne.image,62,108,260,260),b.globalCompositeOperation="color",b.fillStyle="#a8783c",b.fillRect(62,108,260,260),b.globalCompositeOperation="source-over",b.strokeStyle="#2a1708",b.lineWidth=6,b.strokeRect(62,108,260,260),b.font="700 34px Georgia,serif",b.fillText("PENCURI HATI",192,416),b.font="700 30px Georgia,serif",b.fillText("Hadiah: seblak 1",192,466),tt.needsUpdate=!0},Ae={kamera(){let d=_("#f6ead0",.42),b=_("#1c1a20",.35),f=_("#e5345a",.3),M=_("#cfd3da",.2,.9),U=Z(T(.62,.4,.26,d,0,0,0,.07),T(.66,.13,.36,d,0,-.17,.04,.05),T(.625,.05,.265,f,0,.02,0,.01)),X=Z(N(.15,.16,.1,b),N(.125,.13,.12,M),N(.1,.1,.14,b),N(.075,.075,.145,_("#25305c",.05,.4)),L(.022,_("#fff",.1,0,{emissive:"#fff"}),-.025,.075,-.025,10));return X.rotation.x=u/2,X.position.set(0,.03,.17),U.add(X,T(.14,.09,.04,_("#fff",.15,0,{emissive:"#fff6d0",emissiveIntensity:.35}),.2,.12,.13,.02),T(.1,.07,.04,b,-.2,.12,.13,.02),N(.035,.035,.05,f,-.22,.22,.02),T(.46,.02,.03,b,0,-.19,.215,.005),T(.18,.09,.16,d,.12,.23,-.02,.03)),U},foto(){let d=Z(T(.62,.74,.03,_("#fffdf7",.6),0,0,0,.02)),b=pe(.52,.52,Ne);b.position.set(0,.05,.0165);let f=pe(.52,.52,ee(8,8,M=>{M.fillStyle="#5b7480",M.fillRect(0,0,8,8)}),{transparent:!0});return f.position.set(0,.05,.0175),d.add(b,f),d.userData.dev=f.material,f.material.userData.foto=1,d},bingkai(){let d=Z(T(.86,.86,.07,_("#7a4a22",.6),0,0,0,.02),T(.74,.74,.08,_("#d8a83c",.5),0,0,0,.01)),b=pe(.66,.66,Ne);return b.position.z=.045,d.add(b),d},hp(){let d=Z(T(.36,.68,.05,_("#24202c",.25),0,0,0,.06));return d.userData.scr=pe(.31,.62,ee(256,512,We)),d.userData.scr.position.z=.0265,d.add(d.userData.scr,N(.03,.03,.02,_("#111",.1),-.1,.26,-.03).rotateX(u/2)),d},hpfoto(){let d=Z(T(.5,.875,.05,_("#24202c",.25),0,0,0,.07)),b=pe(.45,.45*1.8,Ne),f=b.geometry.attributes.uv;for(let M=0;M<4;M++)f.setX(M,.5+(f.getX(M)-.5)/1.8);return b.position.z=.0265,d.add(b),d},buket(){let d=Z(),b=j(new Qt(.24,.6,28,1,!0),new kt({color:"#fff2dc",roughness:.8,side:2}),0,-.2,0);b.rotation.x=u,d.add(b),["#ff4f7f","#ff8fb0","#ffd23f","#ffffff","#ff6b4a","#c78cff","#ff4f7f"].forEach((U,X)=>{let $=X*2.4,ae=X?.13:0,E=Z(L(.035,_(X==2?"#a86a1c":"#ffd23f",.6),0,.03,0,12));for(let k=0;k<7;k++){let B=k/7*u*2,V=L(.05,_(U,.7),h(B)*.065,0,c(B)*.065,12);V.scale.y=.5,E.add(V)}E.position.set(h($)*ae,.15+(X?0:.06),c($)*ae),E.rotation.set(c($)*.5,0,-h($)*.5),d.add(E)});for(let U=0;U<8;U++){let X=U*.8,$=L(.07,_("#4fa35a",.7),h(X)*.2,.09,c(X)*.2,10);$.scale.set(1,.35,.6),d.add($)}let M=q(.1,.02,_("#ff4f7f",.5),0,-.22,0);return M.rotation.x=u/2,d.add(M),d},hati(){return Z(l(j(v(I(),.36,.14),_("#ff2f5e",.18)),1))},mangkuk(){let d=Z(),b=[];for(let $=0;$<=12;$++){let ae=$/12*u/2;b.push(new De(.12+.26*c(ae),-.2+.22*(1-h(ae))))}let f=j(new _r(b,40),new kt({color:"#e33e4b",roughness:.25,side:2}));d.add(f,N(.13,.15,.05,_("#e33e4b",.25),0,-.21,0),de(q(.38,.018,_("#fff",.3),0,.02,0),u/2));let M=d.userData.isi=Z(N(.355,.34,.03,_("#e0a04a",.2),0,-.02,0));for(let $=0;$<9;$++){let ae=q(.09+.03*($%4),.017,_("#ffe08a",.5),(a($)-.5)*.25,.01,(a($+9)-.5)*.25);ae.rotation.x=u/2+(a($+3)-.5)*.5,M.add(ae)}for(let $=0;$<3;$++)M.add(L(.075,_("#8a5a3c",.7),.14-.12*$,.03,-.15+.03*$,16));let U=L(.085,_("#fff",.4),.17,.03,.1,16);U.scale.y=.5;let X=L(.05,_("#ffb11f",.3),.17,.055,.1,14);X.scale.y=.5,M.add(U,X);for(let $=0;$<8;$++)M.add(T(.03,.012,.03,_("#4caf50",.6),(a($+20)-.5)*.5,.025,(a($+30)-.5)*.5,.004));return d.add(M),d},sumpit(){let d=Z();for(let b of[-1,1]){let f=N(.014,.009,.75,_("#8b5a2b",.6),b*.03,.2,0);f.rotation.z=b*.05,d.add(f)}for(let b=0;b<5;b++)d.add(J([[(b-2)*.018,-.12],[(b-2)*.022+.01,-.3],[(b-2)*.018-.01,-.5]],.011,_("#ffe08a",.5),!1,10));return d},boba(){let d=Z(j(new on(.18,.135,.46,32),new es({color:"#e7b98a",roughness:.12,transmission:0,clearcoat:1})),N(.192,.192,.03,_("#fff",.2),0,.24,0)),b=l(L(.185,new es({color:"#fff",roughness:.05,transparent:!0,opacity:.45}),0,.25,0),1,.55,1);b.castShadow=!1,d.add(b,de(N(.026,.026,.55,_("#ff4f7f",.3),.04,.42,0),0,0,-.12));for(let M=0;M<18;M++){let U=M*2.4,X=-.19+.045*S(M/7);d.add(L(.03,_("#2a1712",.15),h(U)*(.137+.004*S(M/7)),X,c(U)*(.137+.004*S(M/7)),12))}let f=j(v(I(),.05,.01),_("#fff",.4),0,.05,.165);return l(f,.14),d.add(f),d},kopi(){let d=Z(j(new on(.17,.14,.28,32),_("#fff6e8",.25)),N(.15,.15,.01,_("#4b2a1a",.2),0,.137,0),de(q(.09,.025,_("#fff6e8",.25),.2,0,0),0,0,0)),b=j(v(I(),.04,.01),_("#ff4f7f",.4),0,0,.158);return l(b,.12),d.add(b),d},kue(){let d=Z(N(.62,.62,.03,_("#fff",.2),0,.015,0),N(.46,.46,.26,_("#ffc3d2",.6),0,.16,0),N(.32,.32,.22,_("#fff3e0",.6),0,.4,0));for(let b=0;b<16;b++){let f=b/16*u*2;if(d.add(L(.055,_("#fff",.5),h(f)*.44,.29,c(f)*.44,12)),b<11){let M=b/11*u*2;d.add(L(.045,_("#ff6d92",.5),h(M)*.3,.51,c(M)*.3,12))}}for(let b=0;b<6;b++){let f=b/6*u*2,M=j(new Qt(.045,.09,14),_("#e8243c",.3),h(f)*.39,.335,c(f)*.39);M.rotation.x=u,d.add(M)}d.userData.api=[];for(let b=0;b<3;b++){let f=(b-1)*.15;d.add(N(.018,.018,.18,_(["#3fb6ff","#ffd23f","#7ed36b"][b],.4),f,.6,.02));let M=l(L(.035,new Zt({color:"#ffb52e"}),f,.73,.02,12),.8,1.6,.8);M.castShadow=!1,d.add(M),d.userData.api.push(M)}return d},kado(){let d=Z(T(.62,.5,.62,_("#7d5bd6",.45),0,.25,0,.03));d.add(T(.12,.505,.63,_("#ffd23f",.35),0,.25,0,.01),T(.63,.505,.12,_("#ffd23f",.35),0,.25,0,.01));let b=d.userData.tutup=Z(T(.68,.12,.68,_("#8f6fe6",.45),0,0,0,.03),T(.12,.125,.69,_("#ffd23f",.35),0,0,0,.01),T(.69,.125,.12,_("#ffd23f",.35),0,0,0,.01));for(let f of[-1,1]){let M=q(.1,.032,_("#ffd23f",.35),f*.1,.13,0);M.rotation.z=f*.4,b.add(M)}return b.position.y=.55,d.add(b),d},tinju(){let d=Z(),b=_("#e8263d",.25);d.add(l(L(.22,b,0,.62,0),1,1.05,.95),l(L(.09,b,.19,.56,.06),1,1.4,1),N(.13,.13,.12,_("#fff",.5),0,.4,0));let f=[];for(let M=0;M<60;M++)f.push([h(M*.7)*.08,M/60*.4,c(M*.7)*.08]);return d.add(J(f,.016,_("#c7ccd4",.2,.9),!1,160)),d},mik(){return Z(N(.045,.03,.34,_("#2a2630",.3)),L(.085,_("#c9ced6",.35,.8),0,.21,0),de(q(.075,.014,_("#ff4f7f",.3),0,.17,0),u/2))},gitar(){let d=_("#d9893d",.3),b=new jn;b.moveTo(0,-.32),b.bezierCurveTo(-.34,-.32,-.32,-.02,-.17,.02),b.bezierCurveTo(-.1,.06,-.24,.12,-.2,.24),b.bezierCurveTo(-.14,.36,.14,.36,.2,.24),b.bezierCurveTo(.24,.12,.1,.06,.17,.02),b.bezierCurveTo(.32,-.02,.34,-.32,0,-.32);let f=Z(j(v(b,.12,.02),d),de(N(.075,.075,.005,_("#2b1609",.5),0,.05,.062),u/2),T(.06,.6,.04,_("#4a2b18",.5),0,.62,.05,.01),T(.1,.14,.04,d,0,.96,.05,.02),T(.16,.03,.03,_("#4a2b18",.5),0,-.16,.07,.005));for(let M=0;M<4;M++){let U=N(.003,.003,1.08,_("#eee",.2,.8),-.018+M*.012,.38,.082);f.add(U)}return f},toa(){let d=Z(j(new on(.09,.27,.42,32,1,!0),new kt({color:"#fff",roughness:.3,side:2})),N(.1,.1,.16,_("#e8344f",.3),0,.27,0),de(q(.27,.025,_("#e8344f",.3),0,-.21,0),u/2),T(.06,.2,.07,_("#2a2630",.4),0,.22,-.15,.02));return d.rotation.x=-u/2,Z(d)},papan(){let d=Z(T(1.15,.6,.05,_("#f1cf9b",.7),0,0,0,.05),N(.028,.028,.7,_("#b97b45",.7),0,-.5,-.02)),b=document.createElement("canvas");b.width=512,b.height=256;let f=new mr(b);f.colorSpace=Wt;let M=pe(1.05,.525,f,{transparent:!0});return M.position.z=.028,d.add(M),d.userData.tulis=U=>{if(d.userData.x==U)return;d.userData.x=U;let X=b.getContext("2d");X.clearRect(0,0,512,256),X.fillStyle="#b01f45",X.textAlign="center",X.textBaseline="middle";let $=150;do X.font=`800 ${$}px "Baloo 2",sans-serif`,$-=6;while(X.measureText(U).width>470&&$>30);X.fillText(U,256,136),f.needsUpdate=!0},d},laptop(){let d=_("#c9cfd9",.3,.6),b=Z(T(.8,.52,.03,d,0,.26,0,.03)),f=pe(.73,.45,ee(256,160,(U,X,$)=>{U.fillStyle="#1d2440",U.fillRect(0,0,X,$);for(let ae=0;ae<9;ae++)U.fillStyle=["#ff8fb0","#7be0c3","#ffd479","#9db4ff"][ae%4],U.fillRect(14+ae%3*14,14+ae*15,40+a(ae)*120,7)}));f.position.set(0,.26,.017);let M=l(j(v(I(),.03,.01),_("#fff",.3)),.12);return M.position.set(0,.26,-.018),b.add(f,M),b.position.set(0,.02,-.26),b.rotation.x=-.2,Z(T(.8,.03,.52,d,0,0,0,.02),T(.7,.012,.26,_("#2c3040",.6),0,.018,-.06,.005),b)},meja(){let d=_("#dba56c",.55),b=Z(T(1.9,.08,.8,d,0,.62,0,.03));for(let f of[-.85,.85])for(let M of[-.3,.3])b.add(N(.04,.03,.6,d,f,.3,M));return b},bantal(){let d=l(L(.42,_("#ffd3de",.95)),1.25,.42,.8);return Z(d)},selimut(){let d=ee(256,256,f=>{f.fillStyle="#8fb7f2",f.fillRect(0,0,256,256),f.fillStyle="#fff";for(let M=0;M<5;M++)for(let U=0;U<5;U++)f.beginPath(),f.arc(M*52+U%2*26,U*52+14,8,0,7),f.fill()}),b=new At(.7,40,26,0,u*2,0,u/2);return b.scale(1.15,.72,1.02),Z(j(b,new kt({map:d,roughness:.95})),de(l(q(.72,.07,_("#fff",.95),0,.03,0),1.12,1,1),u/2))},payung(){let d=Z(),b=8;for(let f=0;f<b;f++){let M=new At(.95,8,10,f/b*u*2,u*2/b,0,1.15);M.scale(1,.62,1),d.add(j(M,new kt({color:f%2?"#fff":"#ff5d86",roughness:.5,side:2}),0,-.35,0))}return d.add(N(.018,.018,1.35,_("#6b4630",.5),0,-.42,0),q(.07,.018,_("#6b4630",.5),.07,-1.1,0,-u),L(.03,_("#6b4630"),0,.26,0)),d},terompet(){let d=Z(j(new on(.16,.03,.55,28,1,!0),new kt({map:ee(128,128,b=>{b.fillStyle="#ffd23f",b.fillRect(0,0,128,128),b.fillStyle="#e8344f";for(let f=0;f<8;f+=2)b.fillRect(0,f*16,128,16)}),side:2,roughness:.35})));for(let b=0;b<12;b++){let f=b/12*u*2,M=T(.03,.12,.01,_(["#3fb6ff","#ff4f7f","#7ed36b"][b%3],.5),h(f)*.18,.3,c(f)*.18,.004);M.rotation.z=-h(f)*.6,M.rotation.x=c(f)*.6,d.add(M)}return d.rotation.x=u/2,Z(d)},balon(){let d=Z();return[["#ff4f7f",-.22,0],["#3fb6ff",.22,.05],["#ffd23f",0,.35]].forEach(([b,f,M])=>{let U=l(L(.23,new es({color:b,roughness:.15,clearcoat:1}),f,M,0),1,1.18,1);d.add(U,J([[f,M-.27],[f*.5,-.6],[0,-1]],.005,_("#fff",.5),!1,10))}),d},dompet(){let d=_("#6b3f22",.8),b=Z(T(.62,.46,.05,d,0,0,0,.03)),f=pe(.4,.36,Ne),M=f.geometry.attributes.uv;f.position.set(0,0,.03);let U=new qt,X=T(.62,.46,.05,d,0,.23,0,.03),$=pe(.5,.34,ee(64,48,ae=>{ae.fillStyle="#8a5633",ae.fillRect(0,0,64,48),ae.fillStyle="#e34b5c",ae.fillRect(6,8,40,26),ae.fillStyle="#4d86d6",ae.fillRect(12,14,44,28)}));return $.position.set(0,.23,-.03),$.rotation.y=u,U.add(X,$),U.position.set(0,-.23,.05),b.add(f,U),b.userData.tutup=U,b},kaosfoto(){let d=new At(.365,24,16,u/2-.8,1.6,u/2-.78,1.56);return d.scale(.99,1.14,.9),Z(new Gt(d,new Zt({map:Ne})))},spanduk(){let d=Z(T(2.7,1.5,.03,_("#e3202f",.8),0,0,0,.01)),b=pe(1.2,1.2,Ne);b.position.set(-.6,0,.02);let f=ee(384,384,U=>{U.fillStyle="#fff",U.textAlign="center",U.font='900 92px "Arial Black",Arial,sans-serif',["MILIK","SAYA"].forEach((X,$)=>U.fillText(X,192,140+$*96))}),M=pe(1.3,1.3,f,{transparent:!0});M.position.set(.66,0,.02),d.add(b,M);for(let U of[-1,1])d.add(N(.008,.008,2.4,_("#777"),U*1.3,1.9,0,6));return d},kanvas(){let d=_("#b57a45",.8),b=Z(T(1.02,1.02,.06,_("#fff",.8),0,1,0,.01)),f=pe(.94,.94,Ne);f.position.set(0,1,.035),b.add(f);for(let U of[-1,1]){let X=N(.03,.03,1.75,d,U*.38,.8,-.08,8);X.rotation.z=-U*.12,b.add(X)}let M=N(.03,.03,1.7,d,0,.75,-.4,8);return M.rotation.x=.35,b.add(M,T(1.1,.05,.14,d,0,.46,.02,.01)),b},kuas(){return Z(N(.018,.018,.42,_("#d9a05b",.7),0,0,0,8),N(.028,.012,.1,_("#e3203f",.8),0,.25,0,8))},poster(){let d=Z(T(.96,1.28,.02,_("#b9925a",.9),0,0,0,.005)),b=pe(.94,1.26,tt);b.position.z=.013,d.add(b);for(let f of[-1,1])d.add(j(new At(.03,8,6),_("#777"),f*.4,.57,.02));return d},palu(){let d=Z(N(.028,.028,.5,_("#c98f4e",.8),0,0,0,8)),b=N(.07,.07,.26,_("#777b84",.5,.8),0,.26,0,10);return b.rotation.x=u/2,d.add(b),d},tv(){let d=Z(T(1.3,1.05,.7,_("#5a4636",.7),0,.62,-.1,.06),T(.98,.8,.04,_("#1b1b1e",.4),-.1,.64,.26,.08)),b=pe(.84,.68,Ne);b.position.set(-.1,.64,.285);let f=ee(48,40,U=>{for(let X=0;X<1920;X++){let $=a(X)*255|0;U.fillStyle=`rgb(${$},${$},${$})`,U.fillRect(X%48,X/48|0,1,1)}});f.magFilter=un,f.wrapS=f.wrapT=$n;let M=pe(.84,.68,f,{transparent:!0});M.position.set(-.1,.64,.29),d.add(b,M);for(let U of[.84,.66])d.add(N(.05,.05,.05,_("#c9b37a"),.51,U,.27,12).rotateX(u/2));for(let U of[-1,1]){let X=N(.01,.01,.7,_("#999"),U*.2,1.42,-.1,6);X.rotation.z=-U*.5,d.add(X)}for(let U of[-1,1])d.add(N(.03,.02,.2,_("#3a2c20"),U*.5,.05,-.1,8));return d.userData.semut=M,M.material.userData.foto=1,d},guling(){let d=new ii(.3,1,6,16);d.scale(1,1,.7);let b=j(d,_("#f3f0f7",.95)),f=pe(.5,.72,Ne),M=f.geometry.attributes.uv;for(let U=0;U<4;U++)M.setX(U,.5+(M.getX(U)-.5)*.7);return f.position.set(0,.08,.215),Z(b,f)},fotokaki(){let d=Z(T(1.1,1.26,.05,_("#fffef8",.8),0,.98,0,.02)),b=pe(.94,.94,Ne);b.position.set(0,1.06,.03),d.add(b);let f=_("#e8b48c",.8),M=_("#1a1a1c",.7),U=(X,$,ae)=>{let E=new qt;return E.position.set(X,$,0),E.add(N(.04,.035,ae,f,0,-ae/2,0,8)),E};return d.userData.kk=[-1,1].map(X=>{let $=U(X*.24,.38,.32);return $.add(l(j(new At(.08,10,8),M,0,-.33,.05),1,.6,1.6)),d.add($),$}),d.userData.tt=[-1,1].map(X=>{let $=U(X*.55,.95,.42);return $.add(j(new At(.06,10,8),f,0,-.44,0)),d.add($),$}),d},balonfoto(){let d=Z();[["#e3203f",-.2,1.5],["#2f7be0",.22,1.55],["#ffd21f",0,1.86]].forEach(([M,U,X])=>d.add(l(L(.24,Ye({color:M,shininess:60}),U,X,0,16),1,1.16,1),J([[U,X-.28],[U*.4,.9],[0,.45]],.007,_("#555"),!1,8)));let b=Z(T(.72,.84,.03,_("#fffef8",.8),0,0,0,.01)),f=pe(.6,.6,Ne);return f.position.set(0,.05,.018),b.add(f),d.add(b),d},kuefoto(){let d=Z(Ae.kue());d.userData=d.children[0].userData;let b=Z(T(.52,.52,.03,_("#fff"),0,0,0,.02)),f=pe(.46,.46,Ne);return f.position.z=.018,b.add(f,N(.012,.012,.3,_("#ddd"),0,-.38,0,6)),b.position.set(0,.98,-.14),d.add(b),d},gerbang(){let d=Z(),b=_("#ffffff",.6),f=q(1.25,.06,b,0,1.35,0,u);d.add(f);for(let M of[-1,1])d.add(N(.06,.06,1.35,b,M*1.25,.67,0,10));for(let M=0;M<30;M++){let U=M/29*u,X=["#e3203f","#ffffff","#f7a8c4"][M%3];d.add(j(new zs(.1+.05*a(M),0),_(X,.9),-h(U)*1.25+(a(M+2)-.5)*.1,1.35+c(U)*1.25,.05))}return d},donat(){let d=Z(de(q(.17,.085,_("#d99a55",.8),0,0,0),0)),b=q(.17,.088,_("#ff8fb3",.4),0,0,.018);b.scale.z=.82,d.add(b);for(let f=0;f<16;f++){let M=f*2.4,U=T(.03,.011,.011,_(Bt[f%6],.6),h(M)*(.13+.08*a(f)),c(M)*(.13+.08*a(f)),.092,.003);U.rotation.z=M*2,d.add(U)}return d},jariL(){return te(1)},jariR(){return te(-1)},bantalan(){return Z(T(2.2,.22,1.3,_("#5b9bf0",.8),0,.11,0,.08))},kardus(){let d=_("#c99a62",.85),b=_("#b5854e",.85),f=Z(T(1.3,.75,.05,d,0,.375,.45,.01),T(1.3,.75,.05,d,0,.375,-.45,.01));for(let U of[-1,1]){f.add(T(.05,.75,.9,b,U*.63,.375,0,.01));let X=T(.45,.03,.9,d,U*.84,.7,0,.01);X.rotation.z=-U*.6,f.add(X)}let M=pe(.36,.36,ee(128,128,U=>{U.strokeStyle="#7a5227",U.lineWidth=8,U.lineCap="round",U.beginPath(),U.moveTo(40,100),U.lineTo(40,30),U.moveTo(20,50),U.lineTo(40,28),U.lineTo(60,50),U.moveTo(92,100),U.lineTo(92,30),U.moveTo(72,50),U.lineTo(92,28),U.lineTo(112,50),U.stroke()}),{transparent:!0});return M.position.set(.35,.4,.478),f.add(M),f},pompomL(){return He("#ff4f7f")},pompomR(){return He("#ffd23f")},angka(){let d=new kt({color:"#ffc23a",roughness:.14,metalness:.9}),b={2:[[-.26,.28],[-.1,.5],[.16,.48],[.25,.26],[.05,-.06],[-.26,-.45],[-.02,-.46],[.28,-.44]],0:null,7:[[-.27,.44],[0,.46],[.27,.45],[.12,.08],[-.03,-.25],[-.1,-.5]]},f=Z();return[2,0,2,7].forEach((M,U)=>{let X=M?J(b[M],.115,d):J([[0,.48],[-.25,.25],[-.26,-.2],[0,-.48],[.26,-.2],[.25,.25]],.115,d,!0);if(M){let $=b[M];X.add(L(.115,d,...$[0],0,16),L(.115,d,...$.at(-1),0,16))}X.position.x=(U-1.5)*.82,f.add(X)}),f},seru(){let d=_("#ff1f3d",.2,0,{emissive:"#c0001c",emissiveIntensity:.35});return Z(N(.085,.045,.36,d,0,.26,0),L(.085,d,0,.26+.18,0),L(.065,d,0,-.03,0))},tanya(){let d=_("#3b6bff",.2,0,{emissive:"#1636c0",emissiveIntensity:.35});return Z(J([[-.13,.3],[-.08,.43],[.08,.44],[.13,.3],[.02,.18],[0,.08]],.045,d),L(.055,d,0,-.05,0),L(.045,d,-.13,.3,0),L(.045,d,0,.08,0))},titik(){let d=_("#3a49c9",.25,0,{emissive:"#1c2a90",emissiveIntensity:.3});return Z(L(.06,d,-.18,0,0),L(.06,d,0,0,0),L(.06,d,.18,0,0))},marah(){let d=_("#ff2b3f",.3,0,{emissive:"#c0001c",emissiveIntensity:.3}),b=Z();for(let f=0;f<4;f++){let M=q(.1,.028,d,0,0,0,u/2),U=f*u/2;M.position.set(h(U+u/4)*.19,c(U+u/4)*.19,0),M.rotation.z=U+u,b.add(M)}return b},bola(){let d=new kt({color:"#fff",metalness:1,roughness:.12,flatShading:!0});return Z(j(new zs(.32,3),d),N(.012,.012,1.4,_("#888",.3,.8),0,1,0))}};function te(d){let b=_("#efc09a",.7),f=Z(),M=(X,$,ae,E,k)=>{let B=j(new ii(.075,ae,5,10),b,X,$,0);B.rotation.z=E,f.add(B)};M(-.02,.09,.24,d*1.35),M(-.02,-.09,.2,d*1.8),f.add(l(j(new At(.17,14,10),b,d*.26,0,0),1,1.05,.7));let U=N(.1,.12,.8,_("#e5423c",.8),d*.72,-.02,0,12);return U.rotation.z=u/2,f.add(U),f}function He(d){let b=Z();for(let f=0;f<46;f++){let M=1-2*(f+.5)/46,U=f*2.4,X=Math.sqrt(1-M*M),$=j(new Qt(.028,.24,5),_(f%3?d:"#fff",.4));$.position.set(h(U)*X*.13,M*.13,c(U)*X*.13),$.lookAt($.position.clone().multiplyScalar(3)),$.rotateX(u/2),b.add($)}return b}function We(d,b,f){d.fillStyle="#f8d5e2",d.fillRect(0,0,b,f),d.fillStyle="#fff",d.fillRect(0,0,b,58),d.fillStyle="#ff8fb0",d.beginPath(),d.arc(38,30,17,0,7),d.fill(),d.fillStyle="#333",d.fillRect(66,24,90,12);let M=(U,X,$,ae,E)=>{d.fillStyle=E?"#ff9dbb":"#fff",d.beginPath(),d.roundRect(U,X,$,40,16),d.fill(),d.fillStyle=E?"#fff":"#c9b3bd",d.fillRect(U+14,X+16,$-46,8),E&&(d.strokeStyle="#fff",d.lineWidth=3,d.beginPath(),d.moveTo(U+$-24,X+22),d.lineTo(U+$-18,X+28),d.lineTo(U+$-9,X+15),d.stroke())};M(14,80,120,40),M(80,140,160,40,1),M(110,196,130,40,1),M(60,252,180,40,1),M(130,308,110,40,1),M(90,364,150,40,1),M(120,420,120,40,1)}function nt(d,b,f){let M=Te.rakun?.image;d.fillStyle="#8a8f98",d.fillRect(0,0,b,f),M&&d.drawImage(M,0,0,b,f),d.fillStyle="rgba(0,0,0,.62)",d.fillRect(0,f*.8,b,f*.2),d.fillStyle="#fff",d.textAlign="center",d.font=`700 ${f*.1}px Arial,sans-serif`,d.fillText("FOTOMU DI SINI",b/2,f*.935)}let Ve={},gt={hati:[()=>v(I(),.35,.12),()=>new kt({roughness:.2,emissive:"#a00018",emissiveIntensity:.5})],bintang:[()=>v(ie(4,.5,.13),.12,.03),()=>new Zt],kertas:[()=>new ni(.09,.14,.006),()=>new kt({roughness:.4})],titik:[()=>new At(.5,18,8),()=>new Zt],air:[()=>{let d=new At(.5,14,12),b=d.attributes.position;for(let f=0;f<b.count;f++){let M=b.getY(f);if(M>0){let U=1-M*1.7;b.setX(f,b.getX(f)*m(.06,U)),b.setZ(f,b.getZ(f)*m(.06,U)),b.setY(f,M*1.6)}}return d.computeVertexNormals(),d},()=>new es({roughness:.05,clearcoat:1,emissive:"#1f6fd0",emissiveIntensity:.3})],z:[()=>{let d=new jn;return[[-.4,.5],[.42,.5],[.42,.3],[-.1,-.28],[.42,-.28],[.42,-.5],[-.42,-.5],[-.42,-.3],[.1,.28],[-.4,.28]].forEach((b,f)=>d[f?"lineTo":"moveTo"](...b)),v(d,.25,.05)},()=>new kt({roughness:.3})],not:[()=>{let d=v(P(.1,.8,.03),.14,.03);d.translate(.22,.25,0);let b=new At(.25,16,12);b.scale(1.1,.8,.6),b.translate(0,-.2,0);let f=v(P(.3,.14,.03),.14,.03);return f.rotateZ(-.5),f.translate(.36,.56,0),pt([d,b,f])},()=>new kt({roughness:.25})],uang:[()=>new ni(.42,.2,.008),()=>new kt({roughness:.7,map:ee(256,128,d=>{d.fillStyle="#fff",d.fillRect(0,0,256,128),d.strokeStyle="#b8b8c8",d.lineWidth=6,d.strokeRect(10,10,236,108),d.fillStyle="#d8d8e6",d.beginPath(),d.arc(128,64,34,0,7),d.fill(),d.fillStyle="#8c8ca8",d.font="800 34px sans-serif",d.textAlign="center",d.fillText("Rp",128,76),d.fillRect(24,24,36,10),d.fillRect(196,94,36,10)})})],asap:[()=>new At(.5,14,10),()=>new kt({roughness:1,transparent:!0,opacity:.75})],uap:[()=>new At(.5,14,10),()=>new Zt({transparent:!0,opacity:.28,depthWrite:!1})],hujan:[()=>new on(.006,.006,.3,5),()=>new Zt({transparent:!0,opacity:.65})]};function pt(d){let b=0;d=d.map($=>$.index?$.toNonIndexed():$),d.forEach($=>b+=$.attributes.position.count);let f=new Float32Array(b*3),M=new Float32Array(b*3),U=0;d.forEach($=>{f.set($.attributes.position.array,U),M.set($.attributes.normal.array,U),U+=$.attributes.position.array.length});let X=new dn;return X.setAttribute("position",new _n(f,3)),X.setAttribute("normal",new _n(M,3)),X}let It=new fn,Jt=new Ke;function it(d,b,f,M,U=.1,X="#fff",$=0,ae=0,E=0,k){if(U<=.001)return;let B=Ve[d];if(!B){let V=new Ea(gt[d][0](),gt[d][1](),420);V.frustumCulled=!1,V.castShadow=!["titik","asap","hujan","bintang"].includes(d),V.setColorAt(0,Jt),x.add(V),B=Ve[d]={m:V,n:0}}B.n>=420||(It.position.set(b,f,M),It.rotation.set($,ae,E),It.scale.set(U,k||U,U),It.updateMatrix(),B.m.setMatrixAt(B.n,It.matrix),B.m.setColorAt(B.n,Jt.set(X)),B.n++)}let Bt=["#ff4f7f","#ffd23f","#3fb6ff","#7ed36b","#c78cff","#ff8a3d"],vn={kerlip(){},hati(d,b,f,M,U,X,$={}){for(let ae=0;ae<f;ae++){let E=d-b-ae*($.gap??.13),k=$.L||1.7;if(E<0||E>k)continue;let B=E/k;it("hati",M+(a(ae)-.5)*($.w||1.2)+c(E*4+ae)*.08,U+B*($.h||1.3),X+(a(ae+5)-.5)*.4,(.1+.12*a(ae+2))*g(1,E*7)*(1-s(B,.7,1)),"#f0183f",0,c(E*3+ae)*.7,c(E*2+ae)*.25)}},kilau(d,b,f,M,U,X=1.6,$=1.8,ae="#ffc93a"){for(let E=0;E<b;E++){let k=(d*.9+a(E))%1,B=S(d*.9+a(E));it("bintang",f+(a(E+B*7)-.5)*X,M+(a(E+B*3+40)-.5)*$,U+a(E+3)*.3,c(k*u)*(.08+.13*a(E+9)),ae,0,0,k*.8)}},kertas(d,b,f,M={}){for(let U=0;U<f;U++){let X=d-b-a(U)*(M.sp??.25);if(X<0)continue;let $,ae;if(M.jatuh){let E=(X*.45+a(U+7))%1;$=(a(U)-.5)*4+c(X*2+U)*.2,ae=3.4-E*3.6}else{let E=2.2+a(U+1)*2.6;$=(a(U+3)-.5)*3.6*(1-Math.exp(-X*1.6))+(M.x||0),ae=m(.01,(M.y??.6)+E*X*Math.exp(-X*.55)-.95*X*X*.8)}it("kertas",$,ae,(a(U+6)-.5)*1.6+(M.z||0),1,Bt[U%6],X*5*(ae>.02)+U,X*4*(ae>.02)+U,U)}},api(d,b,f,M,U,X,$=1){let ae=d-b;if(!(ae<-.55||ae>1.5)){if(ae<0){let E=(ae+.55)/.55;for(let k=0;k<5;k++)it("titik",f+c(E*20+k)*.02,i(0,M,E)-k*.09,U,.05-.008*k,"#ffe6a0");return}for(let E=0;E<54;E++){let k=1-2*(E+.5)/54,B=E*2.4,V=Math.sqrt(1-k*k),Y=(1-Math.exp(-ae*3.2))*$,re=1-s(ae,.7,1.5);for(let _e=0;_e<3;_e++){let ce=Y*(1-_e*.09);it("titik",f+h(B)*V*ce,M+k*ce-ae*ae*.22,U+c(B)*V*ce*.6,(.055-.014*_e)*re*(ae>.5&&a(E+S(d*18))>.6?.3:1),_e?X:"#fff3cf")}}}},air(d,b,f=14){let M=b.p;for(let U of[-1,1])for(let X=0;X<f/2;X++){let $=(d*1.25+X/(f/2)+(U>0?.09:0))%1,ae=U*(.3+$*.62),E=1.42+$*.75-$*$*1.95;it("air",M.x+ae*h(M.ry)+.55*c(M.ry),m(.03,E)+M.y,M.z+.55*h(M.ry)-ae*c(M.ry),.09*(1-$*.3),"#7cc8ff",0,0,-U*(.7-$*1.6))}},z(d,b,f,M){for(let U=0;U<3;U++){let X=(d*.42+U/3)%1;it("z",b+X*.55+c(X*6)*.06,f+X*.9,M,.06+.17*X*(1-s(X,.8,1)),["#5b74ff","#8a6bff","#3fb6ff"][U],0,-.2,c(X*5)*.25)}},not(d,b,f,M,U=1.6,X=5){for(let $=0;$<X;$++){let ae=(d*.55+$/X)%1;it("not",b+($%2?1:-1)*(U*.35+ae*.4),f+ae*1.1,M,.24*c(g(1,ae*4)*u/2)*(1-s(ae,.75,1)),Bt[$%6],0,0,c(d*6+$)*.3)}},uang(d,b,f){for(let M=0;M<f;M++){let U=d-b-a(M)*.6;if(U<0)continue;let X=(U*.42+a(M+7))%1;it("uang",(a(M+S(U*.42+a(M+7))*3)-.5)*3.6+c(U*2.4+M)*.25,3.3-X*3.4,(a(M+2)-.5)*1.7,1,["#ff8a9c","#8fb4ff","#ff8a9c","#9fe0a8"][M%4],1.2+c(U*4+M),U*2+M,c(U*3+M)*.6)}},asap(d,b,f,M,U,X=8,$=1,ae="#fff"){for(let E=0;E<X;E++){let k=(d-b)*1.5-a(E)*.2;if(k<0||k>1)continue;let B=E/X*u*2;it("asap",f+h(B)*.5*k*$,M+p(c(B))*.25*k*$,U+c(B)*.3*k,.34*c(g(1,k*3)*u/2)*(1-k)*$,ae)}},hujan(d,b=130){for(let f=0;f<b;f++){let M=(d*1.9+a(f))%1;it("hujan",(a(f+3)-.5)*4.6,3.6-M*3.8,(a(f+8)-.5)*3-.2,1,"#d5ecff"),M>.93&&it("titik",(a(f+3)-.5)*4.6,.03,(a(f+8)-.5)*3-.2,.05,"#d5ecff")}},gerak(d,b,f,M,U=14,X="#1b1420"){for(let $=0;$<U;$++){let ae=$/U*u*2+a($+S(d*14))*.3,E=1.35+a($+S(d*14)*3)*.3;it("titik",b+h(ae)*E,f+c(ae)*E,M,.035,X,0,0,ae,.035),it("titik",b+h(ae)*(E+.1),f+c(ae)*(E+.1),M,.025,X)}}},Fn=(d,b,f)=>ee(16,512,(M,U,X)=>{let $=M.createLinearGradient(0,0,0,X);$.addColorStop(0,d),$.addColorStop(.6,b),$.addColorStop(1,f||b),M.fillStyle=$,M.fillRect(0,0,U,X)}),ci=()=>{let d=new Gt(new wi(30,30),new Da({opacity:.3}));return d.rotation.x=-u/2,d.receiveShadow=!0,d},Ut=(d,b=0)=>{let f=new Gt(new wi(40,40),d);return f.rotation.x=-u/2,f.position.y=b,f.receiveShadow=!0,f},hi={putih:{n:"Putih",f:()=>({g:Z(ci()),bg:new Ke("#fff")})},bening:{n:"Transparan",f:()=>({g:Z(),bg:null})},pink:{n:"Pink",f:()=>({g:Z(ci()),bg:new Ke("#ffd0de")})},langit:{n:"Biru",f:()=>({g:Z(ci()),bg:new Ke("#bfe3ff")})},kuning:{n:"Kuning",f:()=>({g:Z(ci()),bg:new Ke("#ffe08a")})},kamar:{n:"Kamar",f:()=>{let d=Z(),b=_("#ffdfd6",.95),f=_("#c98f5e",.7),M=ee(512,512,Y=>{for(let re=0;re<8;re++)for(let _e=0;_e<3;_e++)Y.fillStyle=["#d9a878","#d09c6b","#e0b286"][(re*2+_e)%3],Y.fillRect(re*64,_e*171-re%2*80,63,170),Y.fillRect(re*64,_e*171-re%2*80+513,63,170)});M.wrapS=M.wrapT=$n,M.repeat.set(8,8),d.add(Ut(new kt({map:M,roughness:.55})));let U=ee(256,256,Y=>{Y.fillStyle="#ffe3da",Y.fillRect(0,0,256,256),Y.fillStyle="#ffd0c6";for(let re=0;re<4;re++)for(let _e=0;_e<4;_e++)Y.beginPath(),Y.arc(32+re*64+_e%2*32,32+_e*64,7,0,7),Y.fill()});U.wrapS=U.wrapT=$n,U.repeat.set(7,4);let X=j(new wi(14,8),new kt({map:U,roughness:.95}),0,4,-2.3);d.add(X,T(14,.22,.08,_("#fff",.6),0,.11,-2.25,.02));let $=j(new on(1.7,1.7,.03,48),_("#fff4ec",1),0,.012,0);$.castShadow=!1;let ae=de(q(1.55,.035,_("#ff9db6",1),0,.03,0),u/2);ae.scale.z=.4,d.add($,ae);let E=Z(T(1.5,1.5,.1,_("#fff",.5),0,0,0,.05)),k=pe(1.32,1.32,ee(256,256,Y=>{let re=Y.createLinearGradient(0,0,0,256);re.addColorStop(0,"#8fd0ff"),re.addColorStop(1,"#e4f6ff"),Y.fillStyle=re,Y.fillRect(0,0,256,256),Y.fillStyle="#fff",[[70,80,26],[100,74,32],[130,84,24],[190,130,18],[210,126,22]].forEach(_e=>{Y.beginPath(),Y.arc(..._e,0,7),Y.fill()}),Y.fillStyle="#7cc36a",Y.beginPath(),Y.ellipse(80,270,150,70,0,0,7),Y.ellipse(220,275,120,60,0,0,7),Y.fill()}));k.position.z=.055,E.add(k,T(.06,1.4,.06,_("#fff",.5),0,0,.06,.01),T(1.4,.06,.06,_("#fff",.5),0,0,.06,.01)),E.position.set(-1.35,2.35,-2.22),d.add(E);for(let Y of[-1,1])for(let re=0;re<4;re++)d.add(N(.08,.1,1.8,_(re%2?"#ff8fab":"#ff9fb8",.9),-1.35+Y*(.72+re*.1),2.35,-2.1));let B=Z(T(1.5,.07,.35,f,0,0,0,.02));["#ff6b8b","#6bb7ff","#ffd166","#7fd1ae","#b48cff"].forEach((Y,re)=>{let _e=T(.1,.36+.05*(re%3),.24,_(Y,.7),-.6+re*.12,.22,0,.01);re==4&&(_e.rotation.z=-.2),B.add(_e)}),B.add(N(.12,.09,.2,_("#fff",.4),.42,.14,0));for(let Y=0;Y<9;Y++){let re=L(.09,_("#5fae5a",.7),.42+h(Y*2.4)*.13,.34+a(Y)*.2,c(Y*2.4)*.1,10);re.scale.y=1.5,B.add(re)}B.position.set(1.4,2.2,-2.1),d.add(B);let V=Z(N(.18,.2,.05,f,0,.025,0),N(.025,.025,1.7,f,0,.85,0),j(new on(.2,.34,.4,28,1,!0),new kt({color:"#fff0c9",emissive:"#ffcf7a",emissiveIntensity:.7,side:2}),0,1.8,0));return V.position.set(2.05,0,-1.6),d.add(V),{g:d,bg:new Ke("#ffe3da"),li:[1.05,.5,"#fff1e2"]}}},taman:{n:"Taman",f:()=>{let d=Z(),b=ee(256,256,M=>{M.fillStyle="#8fd16c",M.fillRect(0,0,256,256);for(let U=0;U<900;U++)M.fillStyle=["#7cc25a","#a0dc7c","#86ca62"][U%3],M.fillRect(a(U)*256,a(U+.5)*256,3,7)});b.wrapS=b.wrapT=$n,b.repeat.set(12,12),d.add(Ut(new kt({map:b,roughness:1}))),[[-4,-7,3.4,"#9bd87c"],[3,-8,4.2,"#8dcf6d"],[0,-11,5.5,"#b1e39a"]].forEach(([M,U,X,$])=>d.add(l(L(X,_($,1),M,-.4,U),1.4,.5,.6)));let f=(M,U,X)=>{let $=Z(N(.12,.18,1.1,_("#a0714a",.9),0,.55,0));[[0,1.6,0,.6],[-.4,1.35,.1,.42],[.42,1.4,0,.45],[.1,2,.05,.42]].forEach((ae,E)=>$.add(j(new zs(ae[3],2),_(E%2?"#5fb85c":"#6cc566",.9),ae[0],ae[1],ae[2])));for(let ae=0;ae<7;ae++)$.add(L(.06,_("#ff5d6c",.4),h(ae*2.4)*.6,1.3+a(ae)*.8,.35+a(ae+2)*.15,10));return $.position.set(M,0,U),$.scale.setScalar(X),$};d.add(f(-2,-1.9,1.1),f(2.3,-2.5,1.35),f(.6,-4.5,1.2));for(let M=0;M<13;M++){let U=-3+M*.5;d.add(T(.2,.62,.05,_("#fff",.7),U,.31,-2.9,.04))}d.add(T(7,.08,.04,_("#fff",.7),0,.42,-2.94,.01),T(7,.08,.04,_("#fff",.7),0,.2,-2.94,.01));for(let M=0;M<26;M++){let U=(a(M)-.5)*5.4,X=-.7-a(M+4)*1.9,$=Bt[M%5];d.add(N(.01,.01,.16,_("#4f9a45"),U,.08,X,6),l(L(.055,_($,.6),U,.18,X,10),1,.6,1),L(.025,_("#fff3a6",.6),U,.205,X+.01,8))}for(let[M,U,X,$]of[[-2,3.3,-6,1],[1.8,3.7,-7,1.3],[.2,2.9,-9,1.1]]){let ae=Z();[[0,0,.4],[-.4,-.06,.28],[.42,-.05,.3],[.15,.18,.3]].forEach(E=>ae.add(L(E[2],_("#fff",1,0,{emissive:"#fff",emissiveIntensity:.35}),E[0],E[1],0,16))),ae.position.set(M,U,X),ae.scale.setScalar($),ae.userData.awan=1,ae.traverse(E=>E.castShadow=!1),d.add(ae)}return{g:d,bg:Fn("#7cc9ff","#d8f1ff","#fff"),li:[1.35,.8,"#fff6e2"]}}},malam:{n:"Kota malam",f:()=>{let d=Z(Ut(_("#38406e",.6)));for(let b=0;b<13;b++){let f=1.2+a(b)*2.3,M=.6+a(b+4)*.35,U=-3.8+b*.63,X=-4.2-a(b+2)*1.6,$=ee(64,128,ae=>{ae.fillStyle=["#232a55","#2b2f63","#1d2348"][b%3],ae.fillRect(0,0,64,128);for(let E=0;E<4;E++)for(let k=0;k<9;k++)ae.fillStyle=a(b*50+E*9+k)>.45?["#ffdc82","#ffc466","#ffeeb5"][(E+k)%3]:"#141938",ae.fillRect(6+E*14,6+k*14,9,8)});d.add(j(new ni(M,f,.6),new kt({map:$,emissiveMap:$,emissive:"#fff",emissiveIntensity:.55,roughness:.8}),U,f/2,X))}d.add(new Gt(new Bs(.38,40),new Zt({color:"#fff1c4"}))),d.children.at(-1).position.set(1.7,3.55,-7);for(let b=0;b<70;b++){let f=new Gt(new Bs(.012+.016*a(b),6),new Zt({color:"#fff"}));f.position.set((a(b+1)-.5)*8,1.6+a(b+2)*4,-7.5),d.add(f)}for(let b=0;b<12;b++)d.add(N(.02,.02,.5,_("#8b93c9",.4,.6),-3.3+b*.6,.25,-1.7));return d.add(de(N(.03,.03,7,_("#8b93c9",.4,.6),0,.5,-1.7),0,0,u/2)),{g:d,bg:Fn("#0e1236","#2b2f6e","#6a4a8c"),li:[.95,.95,"#cfd6ff"]}}},panggung:{n:"Panggung",f:()=>{let d=Z(Ut(_("#7a2f58",.3)));for(let f=0;f<22;f++)d.add(N(.2,.2,6,_(f%2?"#b91f4e":"#cf2a5b",.8),-3.4+f*.33,3,-2.4,14));d.add(N(1.5,1.6,.12,_("#3b1b3c",.3),0,-.055,0,48));let b=["#ff5d86","#ffd23f","#4fc3ff"];[-1.5,0,1.5].forEach((f,M)=>{let U=new Gt(new Qt(.75,4.4,32,1,!0),new Zt({color:b[M],transparent:!0,opacity:.17,side:2,depthWrite:!1,blending:aa}));U.geometry.translate(0,-2.2,0),U.position.set(f*1.1,4.2,-.9),U.userData.sorot=M,d.add(U)});for(let f=0;f<18;f++){let M=L(.05,new Zt({color:"#fff2b0"}),-1.7+f*.2,.03,0,10),U=f/17*u;M.position.set(-h(U)*1.56,.02,c(U)*1.56),M.userData.lampu=f,d.add(M)}return{g:d,bg:new Ke("#3a1030"),li:[1.35,.75,"#ffe3ee"]}}},dapur:{n:"Dapur",f:()=>{let d=Z(),b=ee(256,256,X=>{for(let $=0;$<4;$++)for(let ae=0;ae<4;ae++)X.fillStyle=($+ae)%2?"#fff":"#bfe8de",X.fillRect($*64,ae*64,64,64)});b.wrapS=b.wrapT=$n,b.repeat.set(10,10),d.add(Ut(new kt({map:b,roughness:.35})));let f=ee(128,128,X=>{X.fillStyle="#fff",X.fillRect(0,0,128,128),X.fillStyle="#fff1cf",X.fillRect(3,3,122,122)});f.wrapS=f.wrapT=$n,f.repeat.set(28,14),d.add(j(new wi(14,7),new kt({map:f,roughness:.35}),0,3.5,-2.4));let M=_("#ff9b85",.5);for(let X=0;X<5;X++)d.add(T(.94,.95,.6,M,-2+X,.48,-2,.03),N(.03,.03,.04,_("#fff",.2,.6),-1.7+X,.7,-1.68).rotateX(u/2),T(.94,.7,.4,M,-2+X,3,-2.15,.03));d.add(T(5.2,.08,.72,_("#fffaf0",.3),0,1,-2,.02));let U=Z(N(.24,.22,.28,_("#cfd6df",.2,.8),0,.18,0),de(q(.24,.02,_("#cfd6df",.2,.8),0,.32,0),u/2),N(.24,.24,.03,_("#cfd6df",.2,.8),0,.34,0),L(.04,_("#222"),0,.38,0,12));U.position.set(-1.2,1.04,-2),d.add(U);for(let X=0;X<3;X++)d.add(N(.08,.08,.26+.05*X,_(["#ff6b6b","#ffd166","#6bcb9b"][X],.35),1+X*.22,1.18,-2.05));return{g:d,bg:new Ke("#fff1cf"),li:[1,.48,"#fff4e0"]}}},bukit:{n:"Senja",f:()=>{let d=Z(Ut(_("#e98a7a",1)));[[-3,-6,3,"#d96f78"],[3.4,-7,3.8,"#c45f7c"],[0,-10,5.5,"#a5558a"]].forEach(([f,M,U,X])=>d.add(l(L(U,_(X,1),f,-.5,M),1.5,.55,.5)));let b=new Gt(new Bs(1.1,48),new Zt({color:"#fff0b8"}));b.position.set(.9,2.2,-13),d.add(b);for(let f of[-2.1,2.2]){let M=Z(J([[0,0],[.1,.9],[.35,1.9]],.07,_("#7a3f52",.9)));for(let U=0;U<7;U++){let X=U/7*u*2,$=L(.5,_("#7c3f63",.9),.35+h(X)*.42,1.9,c(X)*.42,12);$.scale.set(1,.12,.28),$.rotation.set(0,-X,0),$.rotation.z=-.35,M.add($)}M.position.set(f,0,-2.4),M.scale.x=f>0?-1:1,d.add(M)}return{g:d,bg:Fn("#7a5fc0","#ff9e8c","#ffd9a0"),li:[1.6,1,"#ffd2b0"]}}}},Qn=[{},{}],Ln={},Bn={},In=720,zn=d=>{d>In&&(In=d,C.setSize(d,d,!1))},ui,H,he={},ue=0,fe=null,le=null;function Xe(){C=new dr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),C.setPixelRatio(1),In=230,C.setSize(In,In,!1),C.shadowMap.enabled=!0,C.clippingPlanes=[new Wn(e(0,1,0),.02)],C.shadowMap.type=Nh,C.outputColorSpace=Wt,x=new pr,y=new Sn(30,1,.1,60),H=new qt,x.add(H),A=new Ba("#fff","#ffe3ea",1.5),w=new wr("#fff",2.1),w.position.set(-2.6,5,3.6),w.castShadow=!0,w.shadow.mapSize.set(256,256),Object.assign(w.shadow.camera,{left:-3.4,right:3.4,top:3.8,bottom:-2.4,near:.5,far:14}),w.shadow.bias=-.004,w.shadow.normalBias=.05,w.shadow.radius=5,R=new wr("#fff",1),R.position.set(3,3,-3.5),x.add(A,w,R);let d=new pr;d.background=new Ke("#8a8088"),[[0,4,0,6,.1,6,3],[-4,1,2,.1,3,3,4],[4,2,1,.1,3,2,2.4],[0,1,5,3,1.6,.1,1.6]].forEach(f=>{let M=new Gt(new ni(f[3],f[4],f[5]),new Zt({color:new Ke(f[6],f[6],f[6])}));M.position.set(f[0],f[1],f[2]),d.add(M)}),O=new Fs(C).fromScene(d,.04).texture,x.environment=O,tt=ee(384,512,()=>{}),Ne=ee(512,512,nt),mt(),ct=Ne.image}let Ue=(d,b)=>{let f=Qn[d][b];return f||(f=Qn[d][b]=new lt(b),H.add(f.root)),f},rt=d=>{let b=Ln[d];if(!b){b=Ln[d]=Ae[d]();let f=new qt;return f.add(b),f.userData=b.userData,Ln[d]=f,f}return b};function je(d,b,f=[0,0,0],M=1,U){let X=rt(d);return(U||H).add(X),X.visible=!0,X.position.set(...b),X.rotation.set(...f),Array.isArray(M)?X.scale.set(...M):X.scale.setScalar(m(1e-4,M)),X.userData}let ut=(d,b,f,M,U)=>je(b,f,M,U,d.g),ft=d=>Object.assign(he,d);function dt(d,b,f,M=Q){let U=z[d.mutu]||z.sedang,X=d.dur,$=M.canvas.width/720;if(f=g(X-.001,S(f*U.fps+.001)/U.fps),b.media||zn(U.px),ue=0,fe=null,M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,M.canvas.width,M.canvas.height),M.setTransform($,0,0,$,0,0),b.media){if(le){let xe=le.videoWidth||le.naturalWidth||le.width,Ie=le.videoHeight||le.naturalHeight||le.height,et=d.zoom||1;if(xe&&Ie){let Nt=(d.fit=="muat"?g(720/xe,720/Ie):m(720/xe,720/Ie))*et,En=d.gerak?.04*c(f/X*u*2):0;M.fillStyle="#fff",M.fillRect(0,0,720,720);let Yt=Nt*(1+En);M.drawImage(le,720/2-xe*Yt/2+(d.mx||0)*720,720/2-Ie*Yt/2+(d.my||0)*720,xe*Yt,Ie*Yt)}}else M.fillStyle="#ffe3ec",M.fillRect(0,0,720,720),M.fillStyle="#8f2b4c",M.textAlign="center",M.font='700 38px "Baloo 2",sans-serif',M.fillText("Unggah foto atau video di tab Tokoh",720/2,720/2);zt(M,d,f);return}for(let xe in Ln)Ln[xe].visible=!1;for(let xe of Qn)for(let Ie in xe)xe[Ie].root.visible=!1;for(let xe in Ve)Ve[xe].n=0;let ae=d.chars.slice(0,b.n??1).map((xe,Ie)=>{let et=Ue(Ie,xe.sp),Tt=[xe.sp,xe.col,xe.acc,xe.m,xe.w,xe.e,xe.g,Pe[xe.m]?.v].join();return et.lk!=Tt&&(et.lk=Tt,et.look(xe)),et.root.visible=!0,et.reset(),et});Bn[d.bg]||(Bn[d.bg]=hi[d.bg].f());let E=Bn[d.bg];if(ui!=E){ui&&x.remove(ui.g),x.add(E.g),ui=E,x.background=E.bg;let xe=E.li||[1.6,1.15,"#fff"];w.intensity=xe[0]*1.25,A.intensity=xe[1]*.95,w.color.set(xe[2]),x.environment=O}E.g.traverse(xe=>{xe.userData.awan&&(xe.userData.x0??=xe.position.x,xe.position.x=xe.userData.x0+c(f/X*u*2)*.25),xe.userData.sorot!=null&&xe.rotation.set(.15,0,c(f*2+xe.userData.sorot*2)*.3),xe.userData.lampu!=null&&xe.material.color.set((xe.userData.lampu+S(f*6))%3?"#a8703a":"#fff6c8")}),he={d:6.4,y:.35,x:0,ty:1.12,tz:0,yaw:.13*c(f/X*u*2),roll:0,fov:30,shake:0};let k=d.w||1;b.a(f*k,{A:ae[0],B:ae[1],D:X*k,place:je,hold:ut,cam:ft,put:it,fx:vn,st:d,flash:xe=>ue=m(ue,xe),tint:xe=>fe=xe}),ae.forEach((xe,Ie)=>xe.apply(f*k+Ie*.9));for(let xe in Ve){let Ie=Ve[xe];Ie.m.count=Ie.n,Ie.m.visible=Ie.n>0,Ie.m.instanceMatrix.needsUpdate=!0,Ie.m.instanceColor.needsUpdate=!0}let B=he,V=d.zoom||1,Y=B.yaw+(d.yaw||0),re=B.d/V,_e=B.shake*(a(S(f*24))-.5),ce=B.shake*(a(S(f*24)+9)-.5),ye=B.x-(d.mx||0)*2,Se=B.ty+(d.my||0)*2;y.fov=B.fov,y.position.set(ye+c(Y)*re+_e,m(.12,Se+B.y+ce),B.tz+h(Y)*re),y.up.set(c(B.roll),h(B.roll),0),y.lookAt(ye+_e,Se+ce,B.tz),y.updateProjectionMatrix(),C.setViewport(0,0,U.px,U.px),C.render(x,y),M.drawImage(C.domElement,0,In-U.px,U.px,U.px,0,0,720,720),fe&&(M.fillStyle=fe,M.fillRect(0,0,720,720)),ue>0&&(M.fillStyle=`rgba(255,255,255,${t(ue)})`,M.fillRect(0,0,720,720)),zt(M,d,f)}let Rt={polos:["Polos","400","Arial"],meme:["Meme","400","Anton"],bulat:["Bulat","800",'"Baloo 2"'],komik:["Komik","400",'"Luckiest Guy"'],tangan:["Tulisan tangan","700",'"Gaegu"'],gelembung:["Gelembung","400",'"Rubik Bubbles"'],ketik:["Mesin tik","700",'"Courier Prime"']};function en(d,b){let f=Rt[b.f]||Rt.polos,M=b.sz*7.2;d.font=`${f[1]} ${M}px ${f[2]},sans-serif`;let U=b.x.split(`
`),X=m(...U.map(ae=>d.measureText(ae).width),20),$=M;return X>720*.9&&($=M*720*.9/X,X=720*.9,d.font=`${f[1]} ${$}px ${f[2]},sans-serif`),{L:U,sz:$,w:X,h:$*1.08*U.length}}function zt(d,b,f){for(let M of b.caps){if(f<M.a||f>=M.b||!M.x)continue;let U=en(d,M),X=f-M.a,$=M.b-f,ae=1,E=(M.r||0)*u/180,k=0,B=U.L,V=1;if(M.an=="pop"&&(ae=r(X,0,.28)*($<.12?$/.12:1)),M.an=="goyang"&&(E+=c(f*14)*.05,ae=r(X,0,.2)),M.an=="lompat"&&(k=-p(c(f*7))*26),M.an=="denyut"&&(ae=1+.09*c(f*11)),M.an=="pudar"&&(V=g(1,X*4,$*4)),M.an=="ketik"){let _e=S(X*16);B=U.L.map(ce=>{let ye=ce.slice(0,m(0,_e));return _e-=ce.length,ye})}M.an=="getar"&&(k=(a(S(f*30))-.5)*12,E+=(a(S(f*30)+3)-.5)*.06),d.save(),d.globalAlpha=V,d.translate(M.px*720,M.py*720+k),d.rotate(E),d.scale(ae,ae),d.textAlign="center",d.textBaseline="middle",d.lineJoin="round";let Y=U.sz*1.08,re=-(U.L.length-1)*Y/2;M.gb&&(d.fillStyle=M.s,d.beginPath(),d.roundRect(-U.w/2-26,-U.h/2-10,U.w+52,U.h+20,g(38,U.h/2)),d.fill()),B.forEach((_e,ce)=>{let ye=re+ce*Y+U.sz*.05;!M.gb&&M.s&&(d.strokeStyle=M.s,d.lineWidth=U.sz*(M.f=="polos"?.16:M.f=="meme"?.14:.22),d.strokeText(_e,0,ye)),d.fillStyle=M.c,d.fillText(_e,0,ye)}),d.restore()}}function bn(d){let b=Ne.image,f=b.getContext("2d");if(f.clearRect(0,0,512,512),d){let M=d.naturalWidth||d.width,U=d.naturalHeight||d.height,X=m(512/M,512/U);f.drawImage(d,256-M*X/2,(512-U*X)/2,M*X,U*X)}else nt(f,512,512);Ne.needsUpdate=!0,mt(),d&&F("foto",b,()=>{Ne.needsUpdate=!0,mt()})}function Ct(d,b){if(!b.sh)return;let f=d.width,M=d.getContext("2d",{willReadFrequently:!0}),U=M.getImageData(0,0,f,f),X=U.data,$=new Uint8ClampedArray(X),ae=b.sh,E=b.k;for(let k=0;k<f;k++)for(let B=0;B<f;B++){let V=(k*f+B)*4;if(!$[V+3])continue;let Y=k?V-f*4:V,re=k<f-1?V+f*4:V,_e=B?V-4:V,ce=B<f-1?V+4:V;for(let ye=0;ye<3;ye++){let Se=$[V+ye]*(1+4*ae*.5)-($[Y+ye]+$[re+ye]+$[_e+ye]+$[ce+ye])*ae*.5;X[V+ye]=(Se-128)*E+128+4}ae>.6&&(X[V+3]=$[V+3]>120?255:0)}M.putImageData(U,0,0)}let yt=d=>{let b=z[d.mutu]||z.sedang,f=yt[b.px]||(yt[b.px]=document.createElement("canvas"));return f.width!=b.px&&(f.width=f.height=b.px),f},ei=document.createElement("canvas");ei.width=ei.height=720;let Dt=d=>d.userData.foto||d.map===Ne||d.map===tt?"foto":d.uniforms?.map?.value===Te.f1&&Pe.f1.foto?"f1":d.uniforms?.map?.value===Te.f2&&Pe.f2.foto?"f2":"";function mn(d,b,f,M){let U={};for(let X in Oe){let $=Oe[X];$&&z[$].px>f.px&&(U[$]=U[$]||[]).push(X)}for(let X in U){let $=z[X].px,ae=new Map,E=!1;if(x.traverseVisible(B=>{let V=B.material;if(!V)return;let Y=Dt(V),re=!!Y&&U[X].includes(Y);re&&(E=!0,B.renderOrder=m(B.renderOrder,5)),ae.has(V)||(ae.set(V,[V.colorWrite,V.depthWrite]),V.colorWrite=re,!re&&V.transparent&&(V.depthWrite=!1))}),E){zn($);let B=x.background,V=C.shadowMap.autoUpdate;x.background=null,C.shadowMap.autoUpdate=!1,C.setViewport(0,0,$,$),C.render(x,y),x.background=B,C.shadowMap.autoUpdate=V}if(ae.forEach((B,V)=>{V.colorWrite=B[0],V.depthWrite=B[1]}),!E)continue;let k=ei.getContext("2d");k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.clearRect(0,0,720,720),k.imageSmoothingQuality="high",k.drawImage(C.domElement,0,In-$,$,$,0,0,720,720),k.globalCompositeOperation="source-atop",fe&&(k.fillStyle=fe,k.fillRect(0,0,720,720)),ue>0&&(k.fillStyle=`rgba(255,255,255,${t(ue)})`,k.fillRect(0,0,720,720)),k.globalCompositeOperation="destination-out",zt(k,d,g(d.dur-.001,S(b*f.fps+.001)/f.fps)),k.globalCompositeOperation="source-over",M.drawImage(ei,0,0,M.canvas.width,M.canvas.height)}}async function Ei(d,b,f,M){let U=b.media?[]:qe(d);U.length&&await Promise.all(U.map(ve)).catch(()=>{});let X=z[d.mutu]||z.sedang,$=M.getContext("2d"),ae=d.bg=="bening"&&!b.media;if(X.px==720&&M.width==720){dt(d,b,f,$);return}let E=yt(d);dt(d,b,f,E.getContext("2d",{willReadFrequently:!0}));let k=null;!b.media&&Object.values(Oe).some(V=>V&&z[V].px>X.px)&&(k=document.createElement("canvas"),k.width=k.height=720,mn(d,f,X,k.getContext("2d"))),Ct(E,X);let B=E;if(X.q&&!ae){let V=await new Promise(Y=>E.toBlob(Y,"image/jpeg",X.q));if(V)try{B=await createImageBitmap(V)}catch{}}$.setTransform(1,0,0,1,0,0),$.clearRect(0,0,M.width,M.height),$.imageSmoothingEnabled=!0,$.imageSmoothingQuality="low",$.drawImage(B,0,0,M.width,M.height),B.close?.(),k&&$.drawImage(k,0,0,M.width,M.height)}return{get ver(){return ze},init:Xe,load:Re,draw:dt,shot:Ei,fotoQ:Oe,QS:z,FACES:Pe,EKS:K,POLA:ke,WARNA:Qe,norm:Le,PEOPLE:Ee,setFace:oe,faceTex:Te,out:G,S:720,SPEC:st,ACC:Je,BG:hi,FONTS:Rt,capBox:en,setPhoto:bn,setMedia:d=>le=d,get media(){return le},U:{clamp:t,lerp:i,E:s,B:r,H:a,on:o,WR:Bt}}})();var xn=(()=>{let e=Object.fromEntries(`meong|Meong|Kucing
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
`).map(h=>{let[u,...p]=h.split("|");return[u,p]})),i={},s=new OfflineAudioContext(1,1,48e3),r=h=>i[h]=i[h]||fetch(h+".mp3").then(u=>{if(!u.ok)throw Error(h);return u.arrayBuffer()}).then(u=>new Promise((p,m)=>s.decodeAudioData(u,p,m))).catch(u=>{throw delete i[h],u}),a=h=>r("s/"+h),o=h=>r("m/"+h);async function c(h,u,p=h.dur){let m=h.sfx.filter(O=>e[O.s]&&O.t<p),g=await Promise.all(m.map(O=>a(O.s).catch(()=>null))),S=h.mus&&t[h.mus]&&h.musV>0?await o(h.mus).catch(()=>null):null,C=new OfflineAudioContext(2,Math.ceil(48e3*p),48e3),x=C.createDynamicsCompressor(),y=C.createGain();x.threshold.value=-10,x.ratio.value=10,x.attack.value=.003,x.release.value=.15,y.connect(x).connect(C.destination);let w=(O,z,G,Q=1,D=0,_)=>{let j=C.createBufferSource(),Z=C.createGain();j.buffer=O,j.playbackRate.value=Q,Z.gain.setValueAtTime(G,0),_&&(Z.gain.setValueAtTime(G,Math.max(0,p-.45)),Z.gain.linearRampToValueAtTime(0,p)),j.connect(Z).connect(y),j.start(Math.max(0,z),D)};S&&w(S,0,h.musV*.62,1,0,1),m.forEach((O,z)=>g[z]&&w(g[z],O.t,(O.v??.85)*1,O.p||1));for(let O of h.clips||[]){let z=u[O.id];z&&O.t<p&&w(z,O.t,O.v??1,O.p||1,O.o||0)}let A=await C.startRendering(),R=0;for(let O=0;O<2;O++)for(let z of A.getChannelData(O)){let G=z<0?-z:z;G>R&&(R=G)}if(R>.001){let O=Math.min(2.4,.94/R);for(let z=0;z<2;z++){let G=A.getChannelData(z);for(let Q=0;Q<G.length;Q++)G[Q]*=O}}return A}return{SR:48e3,S:e,MU:t,sfx:a,mus:o,mix:c}})();var si=(()=>{let{clamp:n,lerp:e,E:t,B:i,H:s,on:r}=vt.U,{sin:a,cos:o,PI:c,abs:h,max:u,min:p,floor:m}=Math,g=(l,L,N="polos",q="hitam")=>({sp:l,col:L,acc:N,m:q}),S=(l,L,N,q,P,v=13,T={})=>({x:l,a:L,b:N,px:q,py:P,sz:v,f:"bulat",c:"#ffffff",s:"#c81e56",an:"pop",r:0,...T}),C={c:"#1d1420",s:"#ffffff"},x=(l,L,N)=>r(l,L,N)&&a(l*22)>-.2?"buka":"w",y=(l,L=8,N=.08)=>h(a(l*L))*N,w=[{id:"jepret",nm:"Nemu kamera",k:"Sayang",dur:9,bg:"putih",chars:[g("kucing","#17161a")],mus:"usil",musV:.45,foto:1,th:8.2,sfx:[["langkah",.9],["jreng",1.15],["langkah",1.9],["langkah",2.15],["langkah",2.4],["pop",2.75],["hmm",3.5],["jepret",5,1],["motor",5.5,.8],["swoosh",6.6],["kerlip",7.35],["meong",7.9]],caps:[],a(l,{A:L,place:N,hold:q,cam:P,fx:v,flash:T}){let I=L.p,ie=t(l,1.7,2.7),J=l>=2.7;if(I.x=e(.75,-.05,ie),I.lid=.55*(l<1?1:0),I.brow=.5,I.mouth=l>7.4?"w":"datar",I.blush=l>7.4?1:.35,l<1&&(I.lx=0),r(l,1,2.7)&&(I.lx=-1,I.ly=-.35,I.y=h(a(t(l,1.05,1.4)*c))*.22,I.hy=-.45,I.ear=-.1),r(l,1.7,2.7)&&(I.walk=l*16,I.ry=-.9*a(ie*c)),r(l,1.05,2)&&N("seru",[I.x,2.33+.03*a(l*20),0],[0,0,0],i(l,1.05,1.3)*1.05),!J)N("kamera",[-.95,.24,.35],[0,.5,0],.95);else{let be=l>6.5?t(l,6.5,6.9):0;q(L,"kamera",[e(0,-.2,be),e(.72,.62,be)+.06*(1-i(l,2.7,3)),.82],[r(l,3.1,4.2)?.5*a((l-3.1)*2.85):0,r(l,3.1,4.2)?.7*a((l-3.1)*5.7):.05,-.06-.12*be],.98),I.aL=[1.28,-.12+.12*be],I.aR=[e(1.28,1.15,be),e(-.12,.75,be)],r(l,3,4.3)&&(I.hx=.28,I.ly=-1,I.lid=.35,I.hy=.25*a(l*3),N("titik",[I.x,2.5,.1],[0,0,0],i(l,3.05,3.3)*(1+.05*a(l*12))))}r(l,4.3,5.05)&&(I.ly=.1,I.mouth="gembung");let ee=l-5.02;ee>0&&T(1-ee/.42),r(l,5,5.3)&&(I.sq=.93);let pe=t(l,4.4,5);if(P({d:e(6.6,4.9,pe)-.25*t(l,6.8,8.5),ty:e(1.18,1.08,pe),x:e(0,.12,t(l,6.6,7)),yaw:e(0,-.12,pe)+.18*t(l,6.5,8)}),l>5.45){let be=t(l,5.5,6.4),Ce=t(l,6.55,7),Pe=e(.62,1.12,Ce),ke=q(L,"foto",[e(0,.88,Ce),e(e(.56,.27,be),1.02,Ce),e(.98,.78,Ce)],[0,-.12*Ce,-.13*Ce+(l>7?a((l-7)*22)*.09*u(0,1-(l-7)*1.6):0)],Pe);ke.dev.opacity=1-t(l,7.1,7.7),r(l,5.5,6.4)&&(I.ly=-.8),l>6.6&&(I.lx=.7,I.hy=.15),l>7.6&&(I.lx=.1,I.hy=0,I.mouth="buka",I.hz=.07*a((l-7.6)*7),I.brow=0,v.kerlip(l,7,.85,1.05,1.1,1.1,1.1))}}},{id:"bunga",nm:"Buat kamu",k:"Sayang",dur:5,bg:"pink",chars:[g("beruang","#e2b07a","pita")],mus:"manis",musV:.5,th:3.2,sfx:[["langkah",.2],["langkah",.45],["langkah",.7],["swoosh",1.4],["ting",1.75],["celoteh",2,.8,"buat kamu"],["kerlip",3]],caps:[S("buat kamuuu",1.9,4.9,.5,.13,15)],a(l,{A:L,hold:N,cam:q,fx:P}){let v=L.p,T=t(l,0,1);v.z=e(-1.6,0,T),l<1&&(v.walk=l*17);let I=i(l,1.4,1.9),ie=l<1.4;v.keep=1,v.aL=ie?[-.9,.1]:[1.35*I,-.12],v.aR=ie?[-.9,.1]:[1.35*I,-.12],v.eye=l>2.2?"senang":"buka",v.mouth=l<1.4?"w":x(l,2,2.9)=="buka"?"buka":"senyum",v.blush=1.2,v.hz=.1*a(l*3.4),v.rz=.05*a(l*3.4),ie&&(v.lx=.7,v.ly=.4),ie||N(L,"buket",[0,.78+.02*a(l*5),.5+.42*I],[.28,a(l*2)*.3,.06],.35+.72*I),q({d:e(6.6,5.4,t(l,1.2,2.4)),ty:1.2,yaw:.2*a(l*1.1)}),P.hati(l,2,12,0,1.1,.1,{w:2.2,gap:.2})}},{id:"cium",nm:"Mwah!",k:"Sayang",dur:4,bg:"pink",chars:[g("kelinci","#fbf4f1","pita")],mus:"manis",musV:.45,th:2.05,sfx:[["swoosh",1],["kecup",1.75,1],["kerlip",2.1],["ting",2.6]],caps:[S("MWAH!",1.75,3.8,.5,.86,21,{f:"komik",an:"goyang",r:-6})],a(l,{A:L,cam:N,fx:q,put:P}){let v=L.p,T=t(l,.9,1.75)*(1-t(l,2.3,2.8));v.z=T*1.5,v.rx=.18*T,v.eye=r(l,1.2,2.5)?"merem":"senang",v.mouth=r(l,1,2.4)?"cium":"buka",v.aL=[.5+T*.6,.5],v.aR=[.5+T*.6,.5],v.blush=1.3,v.hz=.12*a(l*4)*(1-T),v.y=h(a(l*6))*.06*(1-T),N({d:6,ty:1.25-.22*T,yaw:.1*a(l*2)}),q.hati(l,1.8,20,0,1.1,1.2,{w:2.4,gap:.06,h:1.2})}},{id:"peluk",nm:"Pelukaaan",k:"Sayang",dur:5,bg:"taman",n:2,chars:[g("beruang","#a8693f","syal"),g("kelinci","#f7bfd0","bunga")],mus:"manis",musV:.5,th:3,sfx:[["langkah",.2],["langkah",.4],["langkah",.6],["langkah",.8],["langkah",1],["boing",1.45,1],["kerlip",1.8],["detak",2.4,.7]],caps:[S("kangen bgttt",1.8,4.9,.5,.12,14)],a(l,{A:L,B:N,cam:q,fx:P}){let v=t(l,0,1.4),T=t(l,1.25,1.5);[[L,-1],[N,1]].forEach(([I,ie])=>{let J=I.p;J.x=ie*e(2.3,.52,v),J.ry=-ie*e(1.2,1.05,T),l<1.4?(J.walk=l*20,J.mouth="buka",J.aL=[1.5,.3],J.aR=[1.5,.3],J.keep=1):(J.aL=[1.5,-.1],J.aR=[1.5,-.1],J.eye="senang",J.mouth="senyum",J.sq=1+.09*a((l-1.4)*14)*u(0,1-(l-1.4)*1.5),J.rz=.07*a(l*3),J.hz=-ie*.02),J.blush=1.2}),q({d:e(7.4,5.6,t(l,.8,2)),ty:1.15,yaw:e(-.25,.25,l/5)}),P.hati(l,1.5,18,0,1.5,.2,{w:1.4,gap:.14})}},{id:"kangen",nm:"Kangen kamu",k:"Sayang",dur:6,bg:"kamar",chars:[g("kucing","#f7f1e8","pita")],mus:"sedih",musV:.45,foto:1,th:3.4,sfx:[["hmm",.7],["hela",1.8],["meong",3.6],["detak",4.4,.7]],caps:[S("kangen...",.8,5.8,.5,.9,14,{an:"pudar"})],a(l,{A:L,hold:N,cam:q,fx:P}){let v=L.p,T=t(l,3.1,3.7);N(L,"bingkai",[0,e(.72,.66,T),e(.95,.72,T)],[-.12+.1*T,.1*a(l*1.5),.08*a(l*2.2)],e(.86,.86,T)),v.aL=[1.25,-.05+.1*T],v.aR=[1.25,-.05+.1*T],v.hx=.12,v.hz=.13*a(l*1.6),v.rz=.05*a(l*1.6),v.ly=-.8,v.eye=T>.5?"merem":"buka",v.mouth=T>.5?"w":"sedih",v.brow=-.8*(1-T),v.blush=1,q({d:e(6.2,5,t(l,.3,3.5)),ty:1.12,yaw:e(.25,-.1,l/6)}),P.hati(l,3.5,10,0,1.6,.4,{w:1.5,gap:.22})}},{id:"ciluk",nm:"Ciluk baa!",k:"Usil",dur:5,bg:"langit",chars:[g("beruang","#f3a9bd","polos")],mus:"usil",musV:.45,th:2.75,sfx:[["ketuk",.5],["ketuk",.75],["hmm",1.3],["boing",2.4,1],["ta-da",2.5,.8],["kerlip",3]],caps:[S("ciluk...",.5,2.2,.5,.13,13,C),S("BAAA!",2.45,4.8,.5,.12,22,{f:"komik",an:"goyang"})],a(l,{A:L,place:N,cam:q,fx:P}){let v=L.p,T=i(l,2.35,2.75),I=r(l,1,2.2)?t(l,1,1.3)*(1-t(l,1.9,2.2)):0;v.y=-1.5+I*.95+T*1.6,v.lx=r(l,1.35,1.65)?-1:r(l,1.65,1.9)?1:0,v.aL=T>.1?[.6,2.5]:[1.2,.1],v.aR=T>.1?[.6,2.5]:[1.2,.1],v.mouth=T>.1?"lebar":"datar",v.eye=T>.6?"senang":"buka",v.hz=T>.5?.1*a(l*7):0;let ie=r(l,.5,1)?.04*a(l*50):0;N("kardus",[ie,0,0],[0,ie,0],[1.25,1.2*(1+.12*a((l-2.35)*20)*u(0,1-(l-2.35)*2)*(l>2.35)),1.5]),q({d:6.6,ty:1.2,yaw:.22*a(l*1.2)}),l>2.4&&P.kertas(l,2.4,50,{y:1})}},{id:"ngakak",nm:"Ngakak guling",k:"Usil",dur:4,bg:"kuning",chars:[g("kapibara","#a9744a")],mus:"usil",musV:.4,th:2,sfx:[["tawa",.15,1],["gubrak",.95,.7],["tawa",1.3,1],["tawa",2.6,1]],caps:[S("WKWKWK",.2,3.9,.5,.13,19,{f:"komik",an:"getar"})],a(l,{A:L,cam:N,fx:q}){let P=L.p,v=i(l,.7,1.1);P.rz=1.45*v+(l>1?.13*a(l*13):0),P.y=.42*p(1,v)+(l>1?h(a(l*13))*.05:0),P.x=.75*v,P.hz=.1*a(l*26),P.eye="senang",P.mouth="lebar",P.aL=[1.2+.35*a(l*26),-.1],P.aR=[1.2+.35*o(l*26),-.1],l>1?(P.lL=.9*a(l*22),P.lR=-.9*a(l*22)):P.hx=-.3,q.air(l,{p:{...P,ry:0,x:-.15,y:-.5}},12),N({d:6,ty:e(1.1,.85,v),yaw:.15*a(l*2),roll:.03*a(l*6)})}},{id:"kaget",nm:"HAH?!",k:"Usil",dur:3.5,bg:"putih",chars:[g("kucing","#f0a24e")],mus:"",musV:.5,th:1.9,sfx:[["tik",.2],["tik",.55],["jeng",1.05,1],["meongkaget",1.15]],caps:[S("HAHH?!",1.1,3.4,.5,.88,21,{f:"komik",an:"getar"})],a(l,{A:L,cam:N,fx:q,flash:P}){let v=L.p;if(l<1.05)v.lx=a(l*5),v.mouth="w";else{let I=l-1.05;v.y=.55*u(0,a(p(1,I/.45)*c)),v.eye="kaget",v.mouth="o",v.aL=[.5,2.3+.1*a(l*40)],v.aR=[.5,2.3+.1*a(l*40)],v.ear=-.15,v.tail=.3,v.sq=I>.45?1+.16*a((I-.45)*22)*u(0,1-(I-.45)*2):1.1,q.gerak(l,0,1.3,-.8,22,"#e5345a"),I<.12&&P(.7-I*6)}let T=t(l,1.05,1.25)+.35*t(l,1.9,2);N({d:6.4-1.7*T,ty:1.2,shake:l>1.05?.1*u(0,1-(l-1.05)*.8):0,roll:l>1.9?-.12:0,yaw:0})}},{id:"zonk",nm:"Kado zonk",k:"Usil",dur:5,bg:"pink",chars:[g("bebek","#ffd84a","pesta")],mus:"usil",musV:.45,th:2.75,sfx:[["hmm",.5],["drum",1,.8],["boing",2.3,1],["gubrak",2.4,.9],["sedihtrompet",3.1,.9]],caps:[S("ZONK!",2.5,4.8,.5,.12,22,{f:"komik",an:"goyang"})],a(l,{A:L,place:N,cam:q,fx:P}){let v=L.p,T=t(l,2.2,2.32);v.x=.62,v.ry=-.35;let I=N("kado",[-.95,0,.35],[0,.3,0],r(l,1,2.2)?1+.03*a(l*40):1);if(I.tutup.position.set(-.1*T-(l>2.3?p(.9,(l-2.3)*1.6):0),.55+T*.5+(l>2.3?u(-1,(l-2.3)*3-(l-2.3)**2*7):0),0),I.tutup.rotation.z=T*1.2,l>2.25){let ie=i(l,2.25,2.5);N("tinju",[-.95+.35*ie,.4,.35],[0,0,-.75-.1*a(l*16)*u(0,1-(l-2.5))],1.35*ie)}if(l<2.35)v.aL=[1.1,.3],v.aR=[1.1,-.1],v.lx=-.8,v.ly=-.6,v.eye="bintang",v.mouth="buka",v.y=h(a(l*9))*.08;else{let ie=l-2.35;if(v.rz=-1.35*i(l,2.35,2.75),v.x=e(.62,.1,t(l,2.35,2.7)),v.y=.35,v.z=-.3,v.eye="silang",v.mouth="o",v.aL=[0,1.8],v.aR=[0,1.8],v.lL=.5*a(l*10)*u(0,1-ie),ie>.3)for(let J=0;J<4;J++){let ee=l*3+J*c/2;P.kerlip(l+J,1,v.x+1.05+o(ee)*.45,1+a(ee)*.15,.4,.05,.05)}}q({d:7,ty:1.1,yaw:.12*a(l),shake:r(l,2.3,2.7)?.09:0,x:.12})}},{id:"nangis",nm:"Nangis kejer",k:"Drama",dur:5,bg:"langit",chars:[g("kelinci","#c9a789")],mus:"sedih",musV:.5,th:2.6,sfx:[["nangis",.3,1],["nangis",1.9,1],["nangis",3.5,1]],caps:[S("huwaaaa",.4,4.8,.5,.13,17,{an:"getar",s:"#2c5fd0"})],a(l,{A:L,put:N,cam:q,fx:P}){let v=L.p;v.eye="merem",v.mouth="mewek",v.brow=-1,v.hx=-.22+.05*a(l*16),v.hz=.06*a(l*8),v.aL=[.2,.5+.3*a(l*16)],v.aR=[.2,.5-.3*a(l*16)],v.sq=1+.025*a(l*16),v.ear=.25,v.lL=1.3,v.lR=1.3,v.y=-.2,P.air(l,L,24);let T=.5+1.1*t(l,0,4.6);N("titik",0,0,.35,T*2,"#8fd2ff",0,0,0,.03),N("titik",.1,.006,.4,T*1.5,"#b4e3ff",0,0,0,.03),q({d:e(6.4,5.4,l/5),ty:.98,yaw:.12*a(l*1.3)})}},{id:"ngambek",nm:"Ngambek",k:"Drama",dur:6,bg:"putih",chars:[g("kucing","#8c8f98","pita")],mus:"usil",musV:.35,th:1.2,sfx:[["hmph",.4,1],["ketuk",.9],["ketuk",1.2],["swoosh",2],["hmm",3.6],["hmph",4.8,1]],caps:[S("au ah gelap",.5,2.1,.5,.13,14),S("...bujuk dong",3.6,5.9,.5,.13,13,{...C,an:"ketik"})],a(l,{A:L,place:N,cam:q,fx:P,hold:v}){let T=L.p,I=t(l,2,2.5),ie=r(l,3.4,4.7)?t(l,3.4,3.8)*(1-t(l,4.45,4.7)):0;T.ry=I*c*.94-ie*1.05,T.hy=ie*-1.2,T.lx=ie>.3?-1:0,T.aL=[1.15,-.55],T.aR=[1.15,-.55],T.brow=1,T.lid=.5,T.mouth=l<2?"gembung":"datar",T.blush=1.2,r(l,.8,1.5)&&(T.lR=u(0,a(l*20))*.5,T.sq=1-.04*u(0,-a(l*20))),T.tail=.6*a(l*7),(l<2||l>4.7)&&N("marah",[.72,2.15,.3],[0,0,.2],(1+.13*a(l*12))*(l<2?i(l,.3,.6):i(l,4.7,5))),r(l,.4,1.6)&&P.asap(l%.8,0,-.7,2,0,6,.7),q({d:6,ty:1.2,yaw:.1*a(l)+ie*-.35})}},{id:"maaf",nm:"Maafin aku",k:"Drama",dur:5,bg:"pink",chars:[g("panda","#fbfaf6")],mus:"sedih",musV:.45,papan:"MAAF YA",th:2.6,sfx:[["hela",.4],["celoteh",1.1,.8,"maaf ya sayang"],["hiks",2.8],["ting",3.8]],caps:[S("janji ga lagi",2.8,4.9,.5,.92,12,{an:"pudar"})],a(l,{A:L,hold:N,st:q,cam:P,fx:v}){let T=L.p,I=t(l,.2,.7);T.y=-.24*I,T.lL=-1.2*I,T.lR=-1.2*I,N(L,"papan",[0,.72+.03*a(l*3),.86],[-.08,.08*a(l*1.6),.05*a(l*2.3)],1.02).tulis(q.papan||"MAAF"),T.aL=[1.3,.12],T.aR=[1.3,.12],T.brow=-1,T.ly=.5,T.mouth="sedih",T.hz=.12*a(l*1.8),T.hx=.05,P({d:5.8,ty:1,yaw:.15*a(l*1.2)}),l>3.6&&v.hati(l,3.6,7,0,1.5,.2,{w:1.6})}},{id:"php",nm:"Nunggu balasan",k:"Drama",dur:6,bg:"kamar",chars:[g("kapibara","#c39466","headphone")],mus:"sedih",musV:.4,th:2.6,sfx:[["ketik",.3],["kirim",1.3],["tik",2],["tik",2.6],["tik",3.2],["tik",3.8],["hela",4.3]],caps:[S("dibaca doang...",1.6,5.9,.5,.9,13,{an:"ketik"})],a(l,{A:L,hold:N,cam:q,fx:P,place:v}){let T=L.p;N(L,"hp",[0,.72,.85],[-.35,c+.25*a(l*.8)-.55,0],.92),T.aL=[1.25,-.12],T.aR=[1.25,-.12+(l<1.3?.1*a(l*40):0)],T.hx=.2,T.ly=-1;let I=m(l*2)%4;T.lx=l>2?[-.3,0,.3,0][I]:0,T.mouth=l<1.5?"senyum":l<3.6?"datar":"sedih",T.brow=l>2?-.8:0,T.lid=l>2.4?.4:0,T.hz=l>4?.18*t(l,4,4.8):0,T.sq=1-.07*t(l,4.2,5),r(l,1.7,4.2)&&v("titik",[0,2.35,.1],[0,0,0],1+.08*a(l*10)),q({d:e(6,4.9,l/6),ty:1.15,yaw:e(-.35,.15,l/6)})}},{id:"cintaprtm",nm:"Klepek-klepek",k:"Sayang",dur:5,bg:"taman",chars:[g("katak","#79c255","mahkota")],mus:"manis",musV:.5,th:2.7,sfx:[["ribbit",.4],["jreng",1.05],["detak",1.4,1],["detak",2.1,1],["detak",2.8,1],["gubrak",3.9,.8]],caps:[S("meleleh akuuu",1.3,4.9,.5,.12,13)],a(l,{A:L,hold:N,cam:q,fx:P}){let v=L.p,T=u(0,a(l*8.97));l<1.05?(v.lx=-.5,v.hy=-.2):l<3.8?(v.eye="cinta",v.mouth="lebar",v.aL=[1.2,-.2],v.aR=[1.2,-.2],N(L,"hati",[0,.8,.55+.35*T],[0,.2*a(l*3),0],.42+.3*T),v.y=.05*T,v.sq=1+.04*T,v.hz=.08*a(l*4.5)):(v.eye="cinta",v.mouth="ombak",v.rx=-1.4*i(l,3.8,4.2),v.y=.3,v.lL=.6+.2*a(l*14),v.lR=.6-.2*a(l*14),v.aL=[0,1.3],v.aR=[0,1.3]),v.blush=1.4,q({d:e(6.2,5.4,t(l,1,2)),ty:1.1,yaw:.25*a(l*1.1)}),l>1.05&&P.hati(l,1.1,20,0,1.5,.2,{w:2.2,gap:.16})}},{id:"koplo",nm:"Joget koplo",k:"Joget",dur:6.4,bg:"panggung",chars:[g("kucing","#f0a24e","hitam")],mus:"koplo",musV:.9,th:2.3,sfx:[["tepuk",5.2,.7]],caps:[S("AWEEE TARIK SIS",3.2,6.3,.5,.9,12,{f:"komik",an:"denyut"})],a(l,{A:L,cam:N,fx:q,put:P}){let v=L.p,T=l*2.5*c,I=a(T),ie=m(l/1.6)%4;v.y=h(a(T))*.09,v.sq=1-.05*o(T*2),v.rz=.12*I,v.hz=-.18*I,v.x=.18*I,v.mouth="lebar",ie==0&&(v.aL=[1.6,1.1+.5*I],v.aR=[1.6,1.1-.5*I]),ie==1&&(v.aL=[.4,2.3+.4*I],v.aR=[1,.5],v.lR=.5*u(0,I)),ie==2&&(v.ry=l%1.6/1.6*c*2,v.aL=[.2,1.7],v.aR=[.2,1.7]),ie==3&&(v.aL=[1.3+.5*I,.2],v.aR=[1.3-.5*I,.2],v.lL=.5*u(0,-I),v.lR=.5*u(0,I)),q.not(l,0,1,.2,2.2,5),N({d:6-.25*h(I),ty:1.15,yaw:.35*a(l/6.4*c*2),roll:.04*I}),l>4.8&&q.kertas(l,4.8,60,{y:.4})}},{id:"jedag",nm:"Jedag-jedug foto",k:"Joget",dur:6,bg:"malam",chars:[g("panda","#fbfaf6","headphone")],mus:"jedag",musV:.95,foto:1,th:3.1,sfx:[["swoosh",2.8,.7]],caps:[S("CAKEP BGT",3,5.9,.5,.1,16,{f:"tebal",an:"denyut",c:"#ffe14a",s:"#1c1240"})],a(l,{A:L,hold:N,cam:q,fx:P,flash:v,tint:T}){let I=L.p,ie=l*2,J=ie%1,ee=m(ie),pe=Math.exp(-J*5);I.sq=1-.12*pe,I.hx=.18*pe,I.y=.12*a(p(1,J*1.4)*c);let be=t(l,2.8,3.1);I.aL=[e(1.2,1.6,be),e(.5,.5,be)],I.aR=[e(1.2,1.6,be),e(.5,.5,be)],I.mouth=ee%2?"buka":"lebar",I.eye=ee%4==3?"senang":"buka",I.rz=(ee%2?1:-1)*.1*pe,l>2.8&&N(L,"bingkai",[0,.78,1],[0,(1-be)*3+.12*a(l*4),(ee%2?1:-1)*.08*pe],e(.2,1.05,be)*(1+.12*pe)),q({d:e(6.2,5,be)-pe*.7,ty:1.2,roll:(ee%2?1:-1)*.1*pe,yaw:(ee%2?1:-1)*.2,shake:.06*pe}),v(pe*.3-.05);let Ce=["255,60,130","60,140,255","255,210,60","130,90,255"][ee%4];T(`rgba(${Ce},${.22*pe})`),l>2.9&&P.kerlip(l,9,0,1.2,1.2,2.8,2.2)}},{id:"nyanyi",nm:"Konser gitar",k:"Joget",dur:7,bg:"panggung",chars:[g("beruang","#a8693f","hitam")],mus:"akustik",musV:.85,th:3,sfx:[["celoteh",1,.7,"aku sayang kamu"],["celoteh",3.4,.7,"selamanya selamanya"],["tepuk",5.4,.8]],caps:[S("spesial buat kamu",.8,5.3,.5,.12,13)],a(l,{A:L,hold:N,place:q,cam:P,fx:v,put:T}){let I=L.p,ie=a(l*5);N(L,"gitar",[-.05,.62,.55],[-.1,0,-1.05+.03*ie],1),I.aL=[1+.3*a(l*20)*(a(l*5)>-.3),.05],I.aR=[1.15,.45+.07*a(l*2)],I.rz=.07*ie,I.hz=.12*a(l*2.5),I.y=h(ie)*.04,I.mouth=(r(l,1,2.8)||r(l,3.4,5.2))&&a(l*19)>-.3?"buka":"senyum",q("mik",[-.62,1.18,1],[.4,.6,-.7],1.1),q("bola",[1.05,2.35,-.6],[0,l*1.2,0],.8),v.not(l,0,1.1,.3,2.4,6),P({d:e(6.4,5.3,t(l,0,4)),ty:1.2,yaw:.38*a(l/7*c*2)}),l>5.3&&v.kertas(l,5.3,60,{y:.5})}},{id:"semangat",nm:"Semangat!",k:"Ucapan",dur:5,bg:"taman",chars:[g("kelinci","#ffe3a8","pita")],mus:"ceria",musV:.7,th:1.35,sfx:[["tepuk",.2,.6],["boing",1.2],["boing",2.2],["boing",3.2],["ta-da",4]],caps:[S("SEMANGAT!",.2,4.9,.5,.89,17,{f:"komik",an:"lompat"})],a(l,{A:L,hold:N,cam:q,fx:P}){let v=L.p,T=h(a(l*c)),I=a(l*c*4);v.y=T*.42,v.sq=1+.1*(T-.4);let ie=m(l)%2;v.aL=ie?[.3,2.5+.25*I]:[1.4,.5+.3*I],v.aR=ie?[.3,2.5-.25*I]:[1.4,.5-.3*I],v.eye="senang",v.mouth="lebar",v.lL=-.3*T,v.lR=.4*T;let J=(ee,pe)=>{let be=t(ee[1],1,2),Ce=.55+.33*be,Pe=ee[0],ke=ee[1];return[pe*(.31+.2*be+a(ke)*Ce),.84-o(ke)*o(Pe)*Ce+.05,o(ke)*a(Pe)*Ce+.12]};N(L,"pompomL",J(v.aL,-1),[l*4,l*3,0],1.15),N(L,"pompomR",J(v.aR,1),[l*4,-l*3,0],1.15),q({d:6.6,ty:1.3,yaw:.22*a(l*1.3)}),P.kertas(l,.2,40,{jatuh:1})}},{id:"siap",nm:"Siap bos!",k:"Ucapan",dur:3.5,bg:"kuning",chars:[g("bebek","#ffd84a","helm")],mus:"ceria",musV:.5,th:1.6,sfx:[["langkah",.15],["langkah",.35],["langkah",.55],["kwek",.95,1],["ting",1.05,1]],caps:[S("SIAP BOS!",.95,3.4,.5,.12,18,{f:"komik"})],a(l,{A:L,cam:N,fx:q,put:P}){let v=L.p,T=t(l,0,.75);if(v.x=e(-2.4,0,T),l<.75)v.walk=l*24,v.ry=1.1;else{let I=i(l,.85,1.1);v.aR=[2.25*I,.5*I],v.aL=[0,.08],v.sq=1+.1*a((l-.85)*20)*u(0,1-(l-.85)*2)*(l>.85),v.mouth=r(l,.95,1.4)?"buka":"w",v.eye=r(l,1.5,2.3)?"kedip":"buka",v.hz=-.06*I}l>1&&P("bintang",.75,1.85,.5,.65*a(n((l-1)/.6)*c),"#fff",0,0,l*2),N({d:e(6.6,5.3,t(l,.8,1.2)),ty:1.2,yaw:.1*a(l*2)})}},{id:"makasih",nm:"Makasih ya",k:"Ucapan",dur:4.4,bg:"langit",chars:[g("panda","#fbfaf6","bunga")],mus:"manis",musV:.55,th:.8,sfx:[["ting",.3],["celoteh",.6,.8,"makasih yaa"],["swoosh",1.6,.5],["kerlip",2.8]],caps:[S("makasiii",.3,4.3,.5,.12,17)],a(l,{A:L,cam:N,fx:q}){let P=L.p,v=a(n((l-1.5)/1.2)*c);P.rx=.75*v,P.z=-.25*v,P.aL=[1.45,-.42],P.aR=[1.45,-.42],P.eye=r(l,1.4,2.8)?"merem":"senang",P.mouth=r(l,.6,1.5)&&a(l*22)>-.2?"buka":"senyum",P.hz=.1*a(l*5)*(1-v),P.blush=1.2,N({d:5.8,ty:1.15,yaw:.18*a(l*1.4)}),q.hati(l,2.6,12,0,1.4,.2,{w:2,gap:.1})}},{id:"ultah",nm:"Selamat ulang tahun",k:"Ucapan",dur:7,bg:"kamar",chars:[g("beruang","#f6ead9","pesta")],mus:"kotak",musV:.7,th:5.1,sfx:[["tepuk",1,.5],["hirup",3.2],["tiup",3.8,1],["ta-da",4.4],["terompet",4.7,.7],["tepuk",5,.8]],caps:[S("Selamat ultah!",4.4,6.9,.5,.11,14)],a(l,{A:L,place:N,cam:q,fx:P,put:v}){let T=L.p;if(T.z=-.55,N("kue",[0,0,.55],[0,.35*a(l*.7),0],.98).api.forEach((ie,J)=>{let ee=l<3.9+J*.06;ie.visible=ee,ie.scale.set(.8,1.6+.35*a(l*22+J*2)-(r(l,3.75,3.95)?.8:0),.8)}),N("balon",[-1.25,2.05+.06*a(l*1.6),-.6],[0,0,.05*a(l*1.3)],1),l<3){T.mouth="buka",T.hz=.13*a(l*5),T.rz=.05*a(l*5);let ie=h(a(l*10));T.aL=[1.4,-.5+.35*ie],T.aR=[1.4,-.5+.35*ie],T.eye=l>1.6?"senang":"buka"}else l<3.75?(T.hx=-.22*t(l,3,3.5),T.mouth="gembung",T.sq=1+.06*t(l,3,3.6)):l<4.3?(T.hx=.3,T.mouth="o2",T.eye="merem"):(T.y=h(a(l*8))*.14,T.aL=[.4,2.3],T.aR=[.4,2.3],T.eye="senang",T.mouth="lebar");r(l,3.95,4.7)&&P.asap(l,3.95,0,.78,.55,5,.4),l>4.35&&P.kertas(l,4.35,90,{y:.5}),q({d:e(6.5,5.6,t(l,2.8,3.8)),ty:1.12,yaw:e(-.28,.2,l/7)})}},{id:"taunbaru",nm:"Tahun Baru 2027",k:"Ucapan",dur:8,bg:"malam",chars:[g("kucing","#17161a","pesta")],mus:"pesta",musV:.7,baru:1,th:4.35,sfx:[["tik",.2],["tik",.9],["tik",1.6],["luncur",1.9],["ledak",2.45,1],["terompet",2.7,.9],["luncur",3.1],["ledak",3.65,.9],["ledak",4.3,.8],["terompet",4.7,.8],["ledak",5.1,.9],["tepuk",5.4,.6],["ledak",6.2,.9]],caps:[S("3",.1,.8,.5,.2,30,{f:"komik"}),S("2",.8,1.5,.5,.2,30,{f:"komik"}),S("1",1.5,2.3,.5,.2,30,{f:"komik"}),S("Selamat Tahun Baru!",2.7,7.9,.5,.92,11,{c:"#ffe58a",s:"#2b1458"})],a(l,{A:L,hold:N,place:q,cam:P,fx:v}){let T=L.p,I=l>2.4;T.y=I?h(a(l*6))*.12:0,T.aL=I?[.3,2.2+.25*a(l*12)]:[.1,.3],T.aR=[1.55,-.15],T.eye=I&&a(l*1.6)>0?"senang":"buka",T.lx=I?0:.5*a(l*4),T.ly=I?.4:0;let ie=r(l,2.7,3.5)||r(l,4.7,5.5);T.mouth=ie?"o2":I?"lebar":"w",T.hx=I?-.08:0,N(L,"terompet",[.05,ie?.98:.75,ie?.98:.8],[ie?-.15:.15,.15,0],ie?.95+.04*a(l*60):.85),I&&q("angka",[0,2.72,-1],[0,.1*a(l*2),0],.72*i(l,2.4,2.9)*(1+.03*a(l*8))),[[2.45,-1.3,3,"#ff4f7f"],[3.65,1.35,2.8,"#4fc3ff"],[4.3,-.7,3.6,"#ffd23f"],[5.1,1.2,3.5,"#7dffa8"],[6.2,-1.35,2.7,"#c78cff"],[6.7,.9,3.1,"#ff8a3d"]].forEach(([J,ee,pe,be])=>v.api(l,J,ee,pe,-2.6,be,1.05)),I&&v.kertas(l,2.5,70,{jatuh:1}),P({d:e(6,7.6,t(l,2,2.7)),ty:e(1.2,1.62,t(l,2,2.7)),y:.1,yaw:.2*a(l/8*c*2),shake:r(l,2.45,2.8)?.06:0})}},{id:"tidur",nm:"Met bobo",k:"Harian",dur:6,bg:"kamar",chars:[g("kapibara","#a9744a")],mus:"nina",musV:.6,th:3,sfx:[["ngorok",.8,.7],["ngorok",2.9,.7],["ngorok",5,.6]],caps:[S("met boboo",.4,5.9,.5,.12,15,{an:"pudar",s:"#4753c9"})],a(l,{A:L,place:N,cam:q,fx:P,tint:v,put:T}){let I=L.p,ie=a(l*c*2/2.1);I.rx=-1.25,I.y=.22,I.z=.6,I.hx=.5,I.eye="merem",I.mouth=ie>0?"o2":"w",I.brow=0,N("bantal",[0,.18,-.72],[.3,0,0],[1.6,1.2,1.2]),N("selimut",[0,.02,.42],[0,0,0],[1.08,1.32+.08*ie,1.05]);let J=.12+.12*u(0,ie);T("air",.17,.86,.08,J,"#cfeaff",0,0,-.6),P.z(l,.45,1.25,-.4),v("rgba(38,30,110,.27)"),q({d:5,ty:.72,y:2.3,yaw:.3*a(l/6*c*2),tz:-.1})}},{id:"mie",nm:"Makan mie",k:"Harian",dur:5,bg:"dapur",chars:[g("panda","#fde3ea")],mus:"usil",musV:.4,th:1.7,sfx:[["slurp",1.1,1],["kunyah",2.2],["slurp",3.1,1],["ting",4.2]],caps:[S("nyam nyam",2.1,4.9,.5,.11,14)],a(l,{A:L,place:N,hold:q,cam:P,fx:v,put:T}){let I=L.p,ie=l%2,J=t(ie,.5,1)*(1-t(ie,1.6,1.95));I.z=-.3,N("meja",[0,-.12,.5],[0,0,0],[1.05,1,.9]),N("mangkuk",[0,.76,.55],[0,.2,0],.98),N("sumpit",[.22,e(.98,1.2,J),e(.6,.52,J)],[-.5,.2,-.55],[.95,e(1,.95,J),.95]),I.aR=[1.25+.35*J,-.1],I.aL=[1.1,.1],I.hx=.12+.1*J,I.ly=-.7,I.mouth=J>.4?"o2":l>2?a(l*18)>0?"gembung":"w":"buka",I.eye=J>.8||l>4?"senang":"buka",I.blush=1.2;for(let ee=0;ee<6;ee++){let pe=(l*.6+ee/6)%1;T("uap",(s(ee)-.5)*.5+a(pe*5+ee)*.06,.95+pe*.8,.8,.15*a(pe*c),"#fff")}P({d:5.2,ty:1.15,y:.55,yaw:.22*a(l*1.25)})}},{id:"boba",nm:"Jajan boba",k:"Harian",dur:5,bg:"pink",chars:[g("bebek","#ffb0c4","bunga")],mus:"ceria",musV:.5,th:3.1,sfx:[["kocok",.3],["tusuk",1.1],["slurp",1.8,1],["ahh",3],["kerlip",3.2]],caps:[S("jajan duluuu",3,4.9,.5,.12,14)],a(l,{A:L,hold:N,cam:q,fx:P}){let v=L.p,T=t(l,1.4,1.8)*(1-t(l,2.8,3.05)),I=r(l,.2,1)?a(l*40)*.09:0;N(L,"boba",[0,.62+.12*T+I,.86],[-.06,.3*a(l*2),I*.6],1.05),v.aL=[1.25+I,-.1],v.aR=[1.25+I,-.1],v.hx=.13*T,v.eye=l>3?"bintang":T>.5?"merem":"buka",v.ly=-.5,v.mouth=l>3?"buka":"w",v.sq=1-.04*T*a(l*16),v.y=l>3?h(a(l*7))*.13:0,v.blush=1.2,q({d:e(6,5.1,t(l,1,2)),ty:1.12,yaw:.22*a(l*1.2)}),l>3&&P.kerlip(l,12,0,1.4,.5,2.4,2)}},{id:"pagi",nm:"Selamat pagi",k:"Harian",dur:5,bg:"dapur",chars:[g("kucing","#d9b48a","bulat")],mus:"santai",musV:.6,th:3.4,sfx:[["nguap",.3,1],["tuang",1.8,.6],["ahh",3],["meong",3.7]],caps:[S("pagiii",2.8,4.9,.5,.12,17)],a(l,{A:L,hold:N,cam:q,fx:P,put:v}){let T=L.p;if(l<1.7){let I=a(n(l/1.6)*c);T.aL=[.2,.3+2.3*I],T.aR=[.2,.3+2.3*I],T.eye="merem",T.mouth="o",T.hx=-.2*I,T.sq=1+.09*I}else{let I=t(l,2.4,2.8)*(1-t(l,3.1,3.3));N(L,"kopi",[0,.66+.17*I,.88],[-.35*I,-.3,0],1.1*i(l,1.7,2)),T.aL=[1.3,-.12],T.aR=[1.3,-.12],T.eye=l>3.2?"senang":"buka",T.lid=l<2.4?.6:0,T.mouth=l>3.2?"buka":"w",T.hz=l>3.2?.1*a(l*6):0;for(let ie=0;ie<5;ie++){let J=(l*.7+ie/5)%1;v("uap",a(J*6+ie)*.05,.85+J*.6,1.05,.12*a(J*c),"#fff")}}q({d:e(6.4,5.3,t(l,1.5,3)),ty:1.2,yaw:e(-.25,.2,l/5)})}},{id:"lembur",nm:"Lembur tugas",k:"Harian",dur:5,bg:"kamar",chars:[g("dino","#5fbf9a","headphone")],mus:"tegang",musV:.55,th:2.6,sfx:[["ketik",.2,1],["ketik",1.2,1],["ketik",2.2,1],["alarm",3.2,.7],["gubrak",4.2,1]],caps:[S("DEADLINE!!",.3,4,.5,.12,15,{f:"komik",an:"getar"}),S("udah lah...",4.1,5,.5,.12,14,C)],a(l,{A:L,place:N,cam:q,fx:P,tint:v}){let T=L.p,I=t(l,4.05,4.25);T.z=-.35,N("meja",[0,-.1,.45],[0,0,0],1),N("laptop",[0,.62,.5],[0,c,0],.82),N("kopi",[.72,.72,.35],[0,.4,0],.75);let ie=a(l*46);T.aL=[1.3+.17*ie*(1-I),.05],T.aR=[1.3-.17*ie*(1-I),.05],T.hx=.1+.55*I,T.y=-.02-.12*I,T.eye=I>.5?"silang":l>2.4?"kaget":"buka",T.ly=-.7,T.lx=.4*a(l*9),T.mouth=I>.5?"ombak":"gigi",T.hz=.04*a(l*30)*(1-I),r(l,1.5,4.1)&&P.asap(l%.7,0,.5*a(m(l/.7)*2),1.95,0,6,.8,"#ddd"),r(l,3.1,4.1)&&v(`rgba(255,20,40,${.16+.14*a(l*18)})`),q({d:5.4,ty:1.1,y:.5,yaw:.3*a(l*1.1),shake:r(l,4.15,4.5)?.08:r(l,3,4.1)?.03:0})}},{id:"gajian",nm:"Hujan duit",k:"Harian",dur:5,bg:"kuning",chars:[g("kapibara","#7d5236","hitam")],mus:"santai",musV:.75,th:2.6,sfx:[["koin",.3,1],["koin",.9],["koin",1.5],["koin",2.4],["koin",3.3],["ta-da",.6]],caps:[S("GAJIAN COY",.4,4.9,.5,.9,17,{f:"komik",an:"denyut"})],a(l,{A:L,cam:N,fx:q}){let P=L.p,v=a(l*6.3);P.rz=.1*v,P.hz=-.12*v,P.y=h(v)*.07,P.aL=[.4,2.1+.3*v],P.aR=[.4,2.1-.3*v],P.mouth="lebar",P.ry=.25*v,q.uang(l,0,70),N({d:5.9,ty:1.2,y:e(-.4,.5,l/5),yaw:.3*a(l*1.25)})}},{id:"hujan",nm:"Sepayung berdua",k:"Sayang",dur:6,bg:"langit",n:2,chars:[g("katak","#79c255"),g("bebek","#fffaf0","syal")],mus:"santai",musV:.55,th:3.2,sfx:[["hujan",0,.7],["petir",.5,.6],["ribbit",2.3],["kwek",3.2,.7],["detak",4.4,.7]],caps:[S("berdua aja",2.4,5.9,.5,.92,13)],a(l,{A:L,B:N,place:q,cam:P,fx:v,tint:T}){let I=t(l,.7,2),ie=L.p,J=N.p;J.x=.52,J.ry=-.2,ie.x=e(-2.6,-.5,I),l<2?(ie.walk=l*15,ie.ry=.9*(1-t(l,1.8,2.1)),ie.keep=1,J.sq=1-.02*a(l*40),J.brow=-1,J.eye=l<1.6?"merem":"buka",J.mouth="sedih"):(ie.eye="senang",J.eye=l>2.6?"cinta":"buka",ie.mouth="senyum",J.hz=.12*t(l,2.4,3),ie.hz=-.12*t(l,2.4,3)),ie.aR=[1.35,.25],ie.aL=[.3,.3],q("payung",[ie.x+.45,2.72+.03*a(l*4),.12],[.05,l*.12,-.04],1.38),v.hujan(l,150),T(r(l,.5,.58)||r(l,.66,.72)?"rgba(255,255,255,.6)":"rgba(50,70,130,.18)"),P({d:7.4,ty:1.45,yaw:.2*a(l*1.05)}),l>2.6&&v.hati(l,2.6,10,0,1.4,.5,{w:.8,gap:.3})}},{id:"dadah",nm:"Dadaah",k:"Ucapan",dur:5,bg:"bukit",chars:[g("dino","#f59a86","syal")],mus:"santai",musV:.6,th:1.2,sfx:[["celoteh",.3,.8,"dadah"],["langkah",2.4],["langkah",2.7],["langkah",3],["langkah",3.3],["langkah",3.6],["langkah",3.9]],caps:[S("dadaaah",.3,4.9,.5,.12,17)],a(l,{A:L,cam:N,fx:q}){let P=L.p,v=t(l,2,2.4),T=t(l,2.2,5);P.aR=[.3,2.4+.45*a(l*13)],P.eye=l<2?"senang":"buka",P.mouth=r(l,.3,1.6)?"buka":"w",P.ry=v*c*.93,P.z=-T*3.1,P.x=.5*T,l>2.3&&(P.walk=l*12,P.keep=1,P.hy=r(l,3.2,4.2)?-.9*a((l-3.2)*c):0),N({d:6,ty:1.15,yaw:.15*a(l*1.2)})}},{id:"goyang",nm:"Goyang gemoy",dur:6.4,n:1,th:1.15,a(l,{A:L,cam:N,fx:q}){let P=L.p,v=l*1.87*c,T=a(v),I=m(l/1.6)%4;P.x=.12*T,P.rz=.15*T,P.hz=-.2*T,P.sq=1-.07*h(o(v)),P.y=h(T)*.05,(I==1||I==3)&&(P.ry=c*t(l%1.6,0,.3)*(1-t(l%1.6,1.3,1.6))),P.aL=I==2?[.3,2.1+.4*T]:[.9,.5+.3*T],P.aR=I==2?[.3,2.1-.4*T]:[.9,.5-.3*T],P.mouth=I==2?"lebar":"senyum",P.eye=I==2?"senang":"buka",P.lL=.4*u(0,T),P.lR=.4*u(0,-T),N({d:5.7,ty:1.05,yaw:0})}},{id:"mental",nm:"Mental-mental",dur:4.8,n:1,th:.95,a(l,{A:L,place:N,cam:q}){let P=L.p,v=.8,T=l%v/v,I=4*T*(1-T),ie=m(l/v);N("bantalan",[0,-.02-.05*u(0,1-I*6),-0],[0,0,0],[1,1-.5*u(0,1-I*5),1]),P.y=.2+I*1.15,P.sq=I<.18?.68+I*1.8:1+.12*(1-h(T-.5)*2),P.rz=ie%3==2?-T*c*2:.08*a(l*5),ie%3==2&&(P.x=a(P.rz),P.y+=1-o(P.rz)),P.aL=[.2,1.2+I],P.aR=[.2,1.2+I],P.mouth=I>.5?"lebar":"w",P.eye=I>.5?"senang":"buka",P.lL=.4*I,P.lR=.4*I,q({d:7.2,ty:1.6,yaw:0})}},{id:"cubit",nm:"Cubit pipi",dur:5,n:1,th:1.9,a(l,{A:L,place:N,cam:q}){let P=L.p,v=t(l,.5,.9)*(1-t(l,3.7,3.85)),T=v*(.75+.25*a(l*9)),I=L.gm*.1+.66+.3*T;P.hw=1+.42*T+(l>3.75?.14*a((l-3.75)*26)*u(0,1-(l-3.75)*1.2):0);let ie=l<.5?1-t(l,0,.5):t(l,3.8,4.3);N("jariL",[I-.06+ie*1.6,1.18,.46],[0,-.2,0],1.35),N("jariR",[-I+.06-ie*1.6,1.18,.46],[0,.2,0],1.35),P.mouth=v>.5?"datar":l>3.9?"sedih":"w",P.brow=v>.5?-.8:l>3.9?.6:0,P.eye=r(l,2.4,3.2)?"senang":"buka",P.aL=[.3+.4*v*h(a(l*12)),.5],P.aR=[.3+.4*v*h(o(l*12)),.5],P.hz=.06*a(l*7)*v,q({d:4.9,ty:1.22,yaw:0})}},{id:"gelinding",nm:"Gelinding",dur:5,n:1,th:2.55,a(l,{A:L,cam:N,fx:q}){let P=L.p,v=l/5,T=e(-3,3,v),I=-(T+3)*1.55;P.rz=I,P.x=T-a(I)*-.95,P.y=1.2-o(I)*.95+.04*h(a(l*9)),P.aL=[.4,1.5],P.aR=[.4,1.5],P.lL=.3,P.lR=.3,P.mouth="datar",P.blink=0,N({d:6.6,ty:1.05,yaw:0})}},{id:"lari",nm:"Lari nyamperin",dur:4.5,n:1,th:2.5,a(l,{A:L,cam:N,fx:q}){let P=L.p,v=l<2.9?t(l,-.8,3.4):1,T=l>2.9;if(P.z=e(-11,3.35,p(1,l/2.9)**1.25),P.x=(1-p(1,l/2.9))*.7*a(l*4),!T)P.walk=l*21,P.keep=1,P.aL=[.4,1.5+.5*a(l*21)],P.aR=[.4,1.5-.5*a(l*21)],P.mouth="lebar";else{let I=l-2.9;P.sq=1+.16*a(I*20)*u(0,1-I*1.6),P.hw=1+.22*u(0,1-I*4),P.mouth="cium",P.eye=I<.7?"merem":"senang",P.aL=[1.3,.7],P.aR=[1.3,.7]}N({d:7.1,ty:e(1,1.18,t(l,1.5,2.9)),yaw:0,shake:T?.07*u(0,1-(l-2.9)*3):0}),T&&q.hati(l,3,10,0,1.2,3.5,{w:1.4,gap:.09,h:.7})}},{id:"ngemil",nm:"Ngemil terus",dur:5,n:1,th:1.5,a(l,{A:L,hold:N,cam:q,put:P}){let v=L.p,T=l%1.25,I=t(T,.15,.45)*(1-t(T,.75,.95)),ie=T>.45&&T<1.15;if(N(L,"donat",[.02,e(.62,.98,I),e(.95,.86,I)],[0,0,m(l/1.25)*.7],1.25*(1-.12*(m(l/1.25)%4))),v.aL=[1.25+.3*I,-.1],v.aR=[1.25+.3*I,-.1],v.hx=.08*I,v.mouth=I>.5?"lebar":ie&&a(l*24)>0?"gembung":"w",v.eye=ie?"senang":"buka",v.hw=1+(ie?.05*h(a(l*24)):0),v.ly=-.6*(1-I),T>.5)for(let J=0;J<7;J++){let ee=T-.5;P("kertas",(s(J)-.5)*.5*(1+ee),.95-ee*ee*2.2+ee*(.5+s(J+3)*.5),1,.4,"#d99a55",ee*7+J,ee*5,J)}q({d:5.2,ty:1.1,yaw:0})}},{id:"dompet",nm:"Isi dompet",foto:1,dur:6,n:1,th:4.2,a(l,{A:L,hold:N,cam:q}){let P=L.p,v=t(l,1.5,2.1),T=t(l,2.4,3),I=N(L,"dompet",[0,e(.68,.86,T),e(.62,.95,T)],[-.1,0,.03*a(l*3)],e(1.15,1.75,T));I.tutup.rotation.x=v*2.7,P.aL=[1.25+.25*T,-.05],P.aR=[1.25+.25*T,-.05+.25*a(n((l-1.4)/.7)*c)],P.ly=l<2.4?-.9:0,P.hx=l<2.4?.2:-.05,P.hz=l>3?.12*a((l-3)*5):0,P.lx=l>4.4?.8*a(l*3):0,P.eye=l>3&&l<4.4?"senang":"buka",P.mouth=l>3?"senyum":"datar",q({d:e(6.2,5,T),ty:1.2,yaw:0})}},{id:"tunjukhp",nm:"Nih calon aku",foto:1,dur:6,n:1,th:3.8,a(l,{A:L,hold:N,cam:q}){let P=L.p,v=t(l,2,2.35),T=r(l,.6,1.8)?.12*a(l*30):0;N(L,"hpfoto",[e(0,.42,v),e(.72,1,v),.95],[e(-.3,0,v),c*(1-v),e(0,-.08,v)],e(1,1.75,v)),P.aL=[1.2+T*(1-v),e(0,.1,v)],P.aR=[e(1.2,1.5,v),e(-.05,.3,v)],P.ly=l<2?-1:0,P.hx=l<2?.2:0,P.lx=l>2.6?.7:0,P.x=-.35*v,P.eye=r(l,3.4,4.6)?"senang":"buka",P.mouth=l<2?"datar":l>3.3?"lebar":"w",P.hz=l>3.3?.1*a(l*9):0,P.brow=l<2?.5:0,q({d:e(6,5.7,v),ty:1.2,yaw:0})}},{id:"kaosfoto",nm:"Kaos muka dia",foto:1,dur:6.4,n:1,th:2.2,a(l,{A:L,hold:N,cam:q,put:P}){let v=L.p,T=l*2.2*c,I=a(T),ie=m(l/1.6)%4;N(L,"kaosfoto",[0,.59,L.org?-.06:.02],[0,0,0],[1.02+.44*L.gm*(L.org?.45:1),1.02+.04*L.gm,1.02+.4*L.gm*(L.org?.45:1)]),v.rz=.13*I,v.x=.14*I,v.y=h(I)*.06,v.hz=-.16*I,v.aL=ie%2?[.3,2.2+.3*I]:[.2,.95+.3*I],v.aR=ie%2?[.3,2.2-.3*I]:[.2,.95-.3*I],v.lL=.5*u(0,I),v.lR=.5*u(0,-I),v.mouth="datar",v.ry=ie==2?a(l%1.6/1.6*c*2)*.5:0,q({d:e(6.2,4.6,t(l,3.2,3.4)*(1-t(l,4.8,5))),ty:e(1.1,.85,t(l,3.2,3.4)*(1-t(l,4.8,5))),yaw:0})}},{id:"spanduk",nm:"Milik saya",foto:1,dur:5.5,n:1,th:3.6,a(l,{A:L,place:N,cam:q}){let P=L.p,v=i(l,.9,1.35);N("spanduk",[0,e(5,2.02,v),-.75],[0,0,.02*a((l-1.3)*9)*u(0,1-(l-1.3)*.5)*(l>1.3)],1.12),P.y=0,P.s=.78,P.x=.78,P.z=.4,l<.9?(P.ly=1,P.hx=-.15):l<1.7?(P.eye="kaget",P.mouth="o",P.aL=[.2,1.4],P.aR=[.2,1.4]):(P.aL=[.3,2.35+.1*a(l*16)],P.aR=[1.15,-.5],P.mouth="senyum",P.brow=.7,P.hz=.05*a(l*5)),q({d:6.5,ty:1.35,yaw:0,shake:r(l,1.15,1.5)?.1:0})}},{id:"lukis",nm:"Lukisan mahakarya",foto:1,dur:7,n:1,th:5.4,a(l,{A:L,place:N,hold:q,cam:P}){let v=L.p,T=t(l,3.6,4.1);if(N("kanvas",[e(.72,.62,T),0,e(.2,.35,T)],[0,e(-2.35,-.12,T),0],e(1,1.12,T)),v.x=e(-.62,-.72,T),v.ry=e(.75,.1,T),l<3.6){let I=a(l*11);v.aR=[1.55+.22*I,.35+.2*o(l*7)],q(L,"kuas",[.55+.1*o(l*7),1.12+.16*I,.62],[-1.1,0,-.5],1),v.lx=.6,v.brow=.5,v.mouth="gembung",v.hz=.07*a(l*2.5),v.aL=[.6,.6]}else q(L,"kuas",[-.5,.62,.4],[-.6,0,.4],1),v.aL=[.7,.4],v.aR=[.25,1.5],v.mouth="lebar",v.eye=l>4.8?"senang":"buka",v.y=h(a(l*7))*.07*(l>4.6);P({d:6.3,ty:1.12,yaw:0,x:0})}},{id:"buronan",nm:"Dicari! Pencuri hati",foto:1,dur:6.5,n:1,th:4.8,a(l,{A:L,place:N,hold:q,cam:P}){let v=L.p,T=t(l,3.6,4.3),I=r(l,.6,3)?u(0,a(l*9.4)):0;N("poster",[.6,1.42,-.35],[0,0,-.03+.02*I],1.32),v.x=-.62,v.z=.2,l<3.2?(v.ry=.9,v.aR=[1.5+.9*I,.35],q(L,"palu",[.5,.98+.42*I,.62-.1*I],[-.3-1.1*(1-I)+.4,0,-.3],1),v.lx=.4,v.brow=.8,v.mouth="gigi"):(v.ry=e(.9,0,t(l,3.2,3.5)),v.aR=[1.15,-.45],v.aL=[1.15,-.45],v.mouth="datar",v.lid=.6,v.brow=.8,v.lx=.5*a(l*1.5)),P({d:e(6.5,5.2,T),x:e(0,.12,T),ty:1.25,yaw:0,shake:I>.95?.04:0})}},{id:"tv",nm:"Nonton kamu doang",foto:1,dur:6.5,n:1,th:4.6,a(l,{A:L,place:N,cam:q,fx:P}){let v=L.p,T=l>1.4,I=N("tv",[.48,0,-.1],[0,-.22,0],1.22);I.semut.visible=!T||r(l,1.75,1.85),I.semut.material.map.offset.set(s(m(l*20)),s(m(l*20)+7)),v.x=-.82,v.z=.35,v.ry=e(1.05,.5,t(l,2.6,3)),v.lL=1.35,v.lR=1.35,v.y=-.22,v.lx=.8,T?l<2.6?(v.eye="kaget",v.mouth="o"):(v.eye="cinta",v.mouth="lebar",v.aL=[1.3,-.2],v.aR=[1.3,-.1],v.hz=.1*a(l*5)):(v.lid=.6,v.mouth="datar",v.aR=[.9+.5*u(0,a(l*18)),.5]),q({d:e(6.4,5.8,t(l,2,4)),ty:1,yaw:0,x:-.02}),l>2.8&&P.hati(l,2.8,8,-.7,1.6,.3,{w:.8,gap:.4})}},{id:"guling",nm:"Bobo sama guling",foto:1,dur:6,n:1,th:3,a(l,{A:L,place:N,cam:q,fx:P}){let v=L.p,T=a(l*3);v.rz=1.5,v.x=.55,v.y=.46,v.z=0,v.ry=0,v.aL=[1.25,-.3],v.aR=[1.35,-.2],v.lL=.7,v.lR=.5,v.eye=l<1?"buka":"merem",v.lid=l<1?.8:0,v.mouth=T>.3&&l>1?"o2":"senyum",v.sq=1+.025*T,v.hx=.12,N("guling",[.72,.42,.6],[0,0,1.52+.03*T],.86),N("bantal",[-1.05,.16,-.1],[0,0,0],[1.35,1.2,1.1]),P.z(l,-.9,1.25,.2),q({d:6,ty:.85,yaw:0,y:.5})}},{id:"jalan",nm:"Foto jalan kaki",foto:1,dur:5.5,n:0,th:3,a(l,{place:L,cam:N,fx:q}){let P=t(l,0,2.2),v=l*13,T=l<2.2,I=r(l,2.3,3.1)?h(a((l-2.3)*c/.4))*.35:0,ie=e(-3,0,P),J=L("fotokaki",[ie,(T?h(a(v))*.06:0)+I,0],[0,T?.35:l>3.2?.1*a(l*4):0,(T?.07*a(v):0)+(l>3.2?.09*a(l*8):0)],1.12);J.kk.forEach((ee,pe)=>ee.rotation.x=T?(pe?1:-1)*a(v)*.8:0),J.tt.forEach((ee,pe)=>{let be=pe?1:-1;ee.rotation.z=be*(l>3.2?2.2+.35*a(l*16):.35),ee.rotation.x=T?-be*a(v)*.7:0}),N({d:6.2,ty:1.05,yaw:0}),l>3.2&&q.hati(l,3.2,8,0,1.5,.3,{w:2.2,gap:.22})}},{id:"balonfoto",nm:"Jangan pergi",foto:1,dur:6.5,n:1,th:2.6,a(l,{A:L,place:N,cam:q}){let P=L.p,v=t(l,1.6,6.4);if(N("balonfoto",[e(.45,.75,v)+.06*a(l*2),e(1.05,3.6,v),.25],[0,.12*a(l*1.7),.06*a(l*1.9)],1.1),P.x=-.5,P.ly=e(.2,1,t(l,1.6,2.4)),P.lx=.7,P.hx=-.22*t(l,1.6,2.4),P.hz=-.12,l<1.5)P.aR=[.6,1.5],P.mouth="senyum";else if(l<4.4){let T=h(a((l-1.5)*5.4));P.y=T*.42,P.aL=[.3,2.5],P.aR=[.3,2.4],P.mouth="mewek",P.brow=-1}else{let T=t(l,4.4,4.8);P.lL=1.35*T,P.lR=1.35*T,P.y=-.22*T,P.hx=.3*T,P.hz=0,P.ly=-1,P.mouth="sedih",P.brow=-1,P.sq=.95}q({d:7,ty:1.45,yaw:0})}},{id:"figura",nm:"Mandangin foto kamu",foto:1,dur:6.5,n:1,th:3.4,a(l,{A:L,place:N,cam:q}){let P=L.p,v=t(l,1,4);N("bingkai",[.55,1.62,-.6],[0,0,.025*a(l*1.4)],1.45),P.x=-.62,P.z=.35,P.ry=e(.55,.75,v),P.hx=-.12,P.hz=.13*a(l*1.1),P.lx=.6,P.ly=.5,P.aL=[1.4,-.35],P.aR=[1.5,-.3],P.mouth=l>2.4?"sedih":"datar",P.brow=-.9,P.lid=.4,P.sq=1-.05*t(l,3,3.5),q({d:e(6.6,5.8,v),ty:1.25,yaw:0})}},{id:"dansa",nm:"Dansa berdua",muka:2,dur:7,n:2,th:2.1,a(l,{A:L,B:N,cam:q,fx:P}){let v=l*1.35,T=a(l*5.6);[[L,0],[N,c]].forEach(([I,ie])=>{let J=I.p,ee=v+ie;J.x=o(ee)*.6,J.z=a(ee)*.6,J.ry=-ee-c/2+0,J.ry=Math.atan2(-o(ee),-a(ee)),J.aL=[1.45,.1],J.aR=[1.45,.45],J.y=h(T)*.06,J.rz=.05*T,J.hz=.08*T,J.mouth="senyum",J.eye=l>3.5?"merem":"buka"}),q({d:e(6.6,5.6,t(l,2,5)),ty:1.15,yaw:0}),P.hati(l,2,12,0,1.8,0,{w:2.6,gap:.4})}},{id:"nikah",nm:"Saaah!",muka:2,dur:7,n:2,th:4.6,a(l,{A:L,B:N,place:q,cam:P,fx:v}){let T=t(l,0,2.2),I=l>3.4;q("gerbang",[0,0,-.8],[0,0,0],1.15),[[L,-1],[N,1]].forEach(([ie,J])=>{let ee=ie.p;ee.x=J*e(1.9,.56,T),l<2.2?(ee.walk=l*9,ee.ry=-J*.9):ee.ry=-J*e(.9,I?.12:.75,t(l,2.2,I?3.5:2.5)),ee.mouth=I?"lebar":"datar",ee.eye=I&&l>4.4?"senang":"buka",ee.lx=I?0:-J*.8,ee.aL=J<0?[.2,I?2.3+.2*a(l*14):.2]:[.9,.1],ee.aR=J>0?[.2,I?2.3+.2*a(l*14):.2]:[.9,.1],I&&(ee.y=h(a(l*7+J))*.08)}),P({d:e(7,6.2,t(l,2.4,3.6)),ty:1.3,yaw:0}),I&&v.kertas(l,3.4,90,{y:1.2})}},{id:"muter",nm:"Muter terus",muka:1,dur:5,n:1,th:.6,a(l,{A:L,cam:N}){let q=L.p,P=l<1?l*l*4:4+(l-1)*(l<3.2,9);q.ry=l<4.2?P*c*.5:Math.round((4+3.2*9)*.5/2)*2*c,q.aL=[0,1.65],q.aR=[0,1.65],q.mouth=l>4.2?"ombak":"datar",q.eye=l>4.2?"silang":"buka",q.rz=l>4.2?.2*a(l*7):0,q.blink=0,N({d:e(6.4,4.3,t(l,1,3.6)),ty:e(1.1,1.25,t(l,1,3.6)),yaw:0,shake:.05*t(l,2,3.5)})}},{id:"zoommuka",nm:"Zoom muka pelan",muka:1,dur:5,n:1,th:3.6,a(l,{A:L,cam:N}){let q=L.p,P=t(l,.4,4.4);q.blink=0,q.mouth="datar",q.eye=l>4.5?"kaget":"buka",q.hz=.02*a(l*20)*P,N({d:e(6.6,1.95,P*P),ty:e(1.1,1.3,P),y:0,yaw:0,tz:.2})}},{id:"media",nm:"Foto/video sendiri",k:"Punyaku",media:1,dur:5,bg:"putih",chars:[g("kucing","#17161a")],mus:"usil",musV:.5,th:0,sfx:[["ting",.3]],caps:[S("tulis di sini",.3,4.9,.5,.88,14)],a(){}}],A=g("polos","","polos"),R=(l,L="tabby",N="polos",q)=>g(l,q||vt.SPEC[l].cols[0]||"",N,L),O=(l,L="polos",N={})=>({...R("polos",l,L),...N}),z=(l,L)=>({...l,e:L}),G=(l,L,N,q,P,v=9)=>S(l,L,N,q,P,v,{f:"polos",c:"#111111",s:"",an:"diam"}),Q=(l,L,N,q=.9,P=13,v="diam")=>S(l,L,N,.5,q,P,{f:"meme",c:"#ffffff",s:"#000000",an:v}),D={goyang:[[O("babi")],"tuba",1,"babi.3 babilucu3.3 babi24.9",[]],mental:[[O("babi","polos",{g:1.3})],"gemoy",1,"kuika0 kuika.8 kuika1.6 kuika2.4 kuika3.2 kuika4 babilucu2",[]],cubit:[[O("babi","polos",{e:"melas"})],"gemoy",.85,"babilucu.9 babi31.9 tonjok3.8 babi4.2",[]],gelinding:[[O("babi","polos",{g:1.4})],"tuba",.9,"babilucu.6 babi22 babilucu3.6",[]],lari:[[O("anjing")],"cancan",.9,"langkah.2 langkah.6 langkah1 langkah1.4 langkah1.8 langkah2.2 langkah2.6 boom2.85 kecup3.1 guk3.6",[]],ngemil:[[O("hamster")],"tuba",.85,"seruput2.4 seruput21.65 seruput22.9 seruput24.15",[]],jepret:[[O("hitam")],"sax",.85,"jeng1.05 pop?meong4@2.6 klik4.4 jepret5 motor5.45 wus6.6 meong7.7",[]],bunga:[[O("babi","pita")],"drakor",.85,"wus1.4 cling1.8",[G(`buat kamu
yg paling
cantik`,2,5,.81,.17,6.4)]],cium:[[O("babi")],"baper",.8,"wus1 kecup1.72 kecup1.95 babilucu2.5",[]],peluk:[[R("beruang","f1"),R("kelinci","f2")],"canon",.85,"wus.8 tonjok1.4 kecup2",[G(`kangen
bgt woi`,1.7,5,.5,.09,8)]],kangen:[[z(O("hamster"),"melas")],"gymno",.9,"napas1.8 kecup3.5",[]],ciluk:[[O("pocong")],"entertainer",.7,"ketok.4 derit1 boom2.35 jeng2.4",[]],ngakak:[[O("monyet")],"",.6,"tawa3.1 tawa4.9 gubrak.95 tawatupai3",[]],kaget:[[O("ayam")],"",.6,"tiktok0 boom1.05 ayam1.3",[]],zonk:[[O("bebek","pesta")],"entertainer",.6,"drumroll.7 tonjok2.35 gubrak2.6 trombon2.75",[Q("ZONK",2.6,5,.14,18)]],nangis:[[z(O("babi"),"melas")],"biola",0,"nangis.2 babi42.6 nangis22.9 biolasedih1.4",[]],ngambek:[[z(O("abu"),"julid")],"",.5,"napas.4 ketok.8 jangkrik2.2 meong43.7",[G("dah lah",2.3,3.6,.5,.12,9),G("bujuk kek",4,6,.5,.12,9)]],maaf:[[z(O("anjing"),"melas")],"swanlake",.85,"guk22.6 napas3.6",[]],php:[[O("emot","headphone")],"moonlight",.9,"ngetik.2 klik1.4 tiktok2 napas4.4",[G(`2 jam
bls "oh"`,1.7,6,.82,.14,8)]],koplo:[[O("ayam","hitam")],"koplo",1,"",[]],jedag:[[O("katak","hitam")],"dj",1,"wus2.8",[]],nyanyi:[[R("jas","f1","hitam")],"jiwang",1,"penonton5.2",[]],siap:[[O("kapibara","helmproyek")],"",.5,"langkah.2 langkah.5 tok.95",[Q("SIAP NDAN",1,3.5)]],ultah:[[R("kaos","f1","pesta","#e43c3c")],"ultah",1,"tepuk4.5 penonton4.8 wus3.8",[]],taunbaru:[[O("hitam","pesta")],"auld",.9,"kembangapi2.4 kembangapi4.6 penonton2.7 meong6.6",[Q("3",.1,.8,.2,26),Q("2",.8,1.5,.2,26),Q("1",1.5,2.3,.2,26)]],tidur:[[O("kapibara")],"gymno",.7,"ngorok.6 ngorok2.7 ngorok4.6",[]],mie:[[O("babi")],"keroncong",.8,"seruput1 seruput23 babilucu4.2",[]],gajian:[[O("sapi","hitam")],"koplo",1,"penonton.3",[Q("GAJIAN",.3,5)]],dadah:[[O("alien")],"cancan",.8,"pesawat1.8 siul.3",[G(`dah ya
w cabut`,.3,2.2,.8,.16,8)]],pagi:[[z(O("koala","bulat"),"ngantuk")],"bossa",.9,"tuang1.5 seruput2.5 napas.4",[]],lembur:[[z(O("panda","headphone"),"panik")],"raja",1,"ngetik.1 ngetik1.5 ngetik2.7 alarm3 tonjok4.15",[]],dompet:[[O("hitam")],"sax",.9,"derit1.5 malaikat2.3",[Q("INI PACAR GW",2.6,6,.93,11)]],tunjukhp:[[O("monyet")],"drakor",.85,"ngetik.4 wus2 malaikat2.4 tawa3.6",[G(`mah, ini
calonku`,2.5,6,.2,.14,8)]],kaosfoto:[[R("kaos","babi","hitam")],"koplo",1,"",[]],spanduk:[[O("harimau","hitam")],"nikahan",0,"wus.8 boom1.2 klakson2 klakson2.7 penonton2.4",[]],lukis:[[O("kapibara","peci")],"habanera",.9,"jeng4 tepuk4.5",[]],buronan:[[O("rakun")],"raja",.8,"ketok.6 ketok1.8 jengjeng3.7",[]],tv:[[O("hamster")],"drakor",.85,"klik.3 klik.6 klik1.4 boom1.75 detak2.7",[]],guling:[[O("anjing")],"angsa",.85,"guk2.3 ngorok2 ngorok4",[G(`met bobo
sayang`,.6,6,.76,.14,8)]],jalan:[[],"entertainer",.85,"langkah.2 langkah.7 langkah1.2 langkah1.7 meong2.3 cling3.2",[G(`paket
buat kamu`,3,5.5,.5,.09,8)]],balonfoto:[[z(O("babi"),"melas")],"swanlake",.95,"wus1.5 babilucu1.8 babi22.7 babi33.6 nangis24.7",[]],figura:[[z(O("pocong"),"melas")],"moonlight",.95,"jangkrik.5 napas3.4",[G(`lg apa ya
dia skrg`,2.2,6.5,.24,.12,7.5)]],dansa:[[R("jas","f1"),R("gaun","f2")],"danube",1,"",[]],nikah:[[R("jas","f1","peci"),R("gaun","f2")],"nikahan",.95,"lonceng.1 penonton3.4 tepuk4",[Q("SAH!",3.4,7,.13,18)]],muter:[[O("kentang")],"dj",1,"gubrak4.2",[]],zoommuka:[[O("hitam")],"moonlight",.8,"boom4.45",[]]},_=Object.keys(xn.S).sort((l,L)=>L.length-l.length),j={Gemoy:["goyang","mental","cubit","gelinding","lari","ngemil"],"Pakai foto":["jepret","dompet","tunjukhp","tv","spanduk","kaosfoto","jalan","buronan","lukis","guling","balonfoto","figura","kangen","jedag"],"Pakai wajah":["bunga","peluk","nikah","dansa","nyanyi","ultah","zoommuka","muter"],Reaksi:["kaget","ngakak","nangis","ngambek","cium","ciluk","zonk","maaf","siap"],Harian:["koplo","php","tidur","mie","pagi","lembur","gajian","dadah","taunbaru"]},Z=[];for(let l in j)for(let L of j[l]){let N=w.find(P=>P.id==L),q=D[L];N.k=l,N.chars=q[0].length?q[0]:[O("hitam")],N.mus=q[1]=="biola"?"":q[1],N.musV=q[2],N.sfx=q[3].split(" ").filter(Boolean).map(P=>{P=P.split("?").pop();let v=_.find(T=>P.startsWith(T)&&/^@?\d*\.?\d+$/.test(P.slice(T.length)));return[v,+P.slice(v.length).replace("@",""),.85]}),N.caps=q[4],N.bg=["taunbaru"].includes(L)?"malam":["nyanyi"].includes(L)?"panggung":"putih",N.muka==null&&l=="Pakai wajah"&&(N.muka=N.n||1),Z.push(N)}let de=w.find(l=>l.id=="media");return de.mus="",de.sfx=[],de.caps=[Q("tulis di sini",0,5)],Z.push(de),Z})();var $l=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},ne=(n,e,t)=>($l(n,e,"read from private field"),t?t.call(n):e.get(n)),xt=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},hn=(n,e,t,i)=>($l(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),n1=(n,e,t,i)=>({set _(s){hn(n,e,s,t)},get _(){return ne(n,e,i)}}),Mt=(n,e,t)=>($l(n,e,"access private method"),t),wt=new Uint8Array(8),li=new DataView(wt.buffer),cn=n=>[(n%256+256)%256],Lt=n=>(li.setUint16(0,n,!1),[wt[0],wt[1]]),i1=n=>(li.setInt16(0,n,!1),[wt[0],wt[1]]),ou=n=>(li.setUint32(0,n,!1),[wt[1],wt[2],wt[3]]),$e=n=>(li.setUint32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),s1=n=>(li.setInt32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),ls=n=>(li.setUint32(0,Math.floor(n/2**32),!1),li.setUint32(4,n,!1),[wt[0],wt[1],wt[2],wt[3],wt[4],wt[5],wt[6],wt[7]]),Yl=n=>(li.setInt16(0,2**8*n,!1),[wt[0],wt[1]]),ai=n=>(li.setInt32(0,2**16*n,!1),[wt[0],wt[1],wt[2],wt[3]]),Ol=n=>(li.setInt32(0,2**30*n,!1),[wt[0],wt[1],wt[2],wt[3]]),Jn=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},Za=n=>n&&n[n.length-1],jl=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},oi=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},lu=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},cu=lu(0),hu=n=>[ai(n[0]),ai(n[1]),Ol(n[2]),ai(n[3]),ai(n[4]),Ol(n[5]),ai(n[6]),ai(n[7]),Ol(n[8])],Er=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Er):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Er(t)])),Ys=n=>n>=0&&n<2**32,sn=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Ft=(n,e,t,i,s)=>sn(n,[cn(e),ou(t),i??[]],s),r1=n=>{let e=512;return n.fragmented?sn("ftyp",[Jn("iso5"),$e(e),Jn("iso5"),Jn("iso6"),Jn("mp41")]):sn("ftyp",[Jn("isom"),$e(e),Jn("isom"),n.holdsAvc?Jn("avc1"):[],Jn("mp41")])},Fl=n=>({type:"mdat",largeSize:n}),a1=n=>({type:"free",size:n}),Wa=(n,e,t=!1)=>sn("moov",null,[o1(e,n),...n.map(i=>l1(i,e)),t?D1(n):null]),o1=(n,e)=>{let t=oi(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=jl(a.samples);return o.presentationTimestamp+o.duration})),Vl),i=Math.max(...e.map(a=>a.id))+1,s=!Ys(n)||!Ys(t),r=s?ls:$e;return Ft("mvhd",+s,0,[r(n),r(n),$e(Vl),r(t),ai(1),Yl(1),Array(10).fill(0),hu(cu),Array(24).fill(0),$e(i)])},l1=(n,e)=>sn("trak",null,[c1(n,e),h1(n,e)]),c1=(n,e)=>{let t=jl(n.samples),i=oi(t?t.presentationTimestamp+t.duration:0,Vl),s=!Ys(e)||!Ys(i),r=s?ls:$e,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?lu(n.info.rotation):n.info.rotation:a=cu,Ft("tkhd",+s,3,[r(e),r(e),$e(n.id),$e(0),r(i),Array(8).fill(0),Lt(0),Lt(0),Yl(n.info.type==="audio"?1:0),Lt(0),hu(a),ai(n.info.type==="video"?n.info.width:0),ai(n.info.type==="video"?n.info.height:0)])},h1=(n,e)=>sn("mdia",null,[u1(n,e),f1(n.info.type==="video"?"vide":"soun"),d1(n)]),u1=(n,e)=>{let t=jl(n.samples),i=oi(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!Ys(e)||!Ys(i),r=s?ls:$e;return Ft("mdhd",+s,0,[r(e),r(e),$e(n.timescale),r(i),Lt(21956),Lt(0)])},f1=n=>Ft("hdlr",0,0,[Jn("mhlr"),Jn(n),$e(0),$e(0),$e(0),Jn("mp4-muxer-hdlr",!0)]),d1=n=>sn("minf",null,[n.info.type==="video"?p1():m1(),g1(),x1(n)]),p1=()=>Ft("vmhd",0,1,[Lt(0),Lt(0),Lt(0),Lt(0)]),m1=()=>Ft("smhd",0,0,[Lt(0),Lt(0)]),g1=()=>sn("dinf",null,[y1()]),y1=()=>Ft("dref",0,0,[$e(1)],[_1()]),_1=()=>Ft("url ",0,1),x1=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return sn("stbl",null,[v1(n),R1(n),P1(n),k1(n),L1(n),I1(n),e?U1(n):null])},v1=n=>Ft("stsd",0,0,[$e(1)],[n.info.type==="video"?b1(X1[n.info.codec],n):E1($1[n.info.codec],n)]),b1=(n,e)=>sn(n,[Array(6).fill(0),Lt(1),Lt(0),Lt(0),Array(12).fill(0),Lt(e.info.width),Lt(e.info.height),$e(4718592),$e(4718592),$e(0),Lt(1),Array(32).fill(0),Lt(24),i1(65535)],[q1[e.info.codec](e)]),M1=n=>n.info.decoderConfig&&sn("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),S1=n=>n.info.decoderConfig&&sn("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),w1=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Ft("vpcC",1,0,[cn(i),cn(s),cn(o),cn(2),cn(2),cn(2),Lt(0)])},T1=()=>{let t=(1<<7)+1;return sn("av1C",[t,0,0,0])},E1=(n,e)=>sn(n,[Array(6).fill(0),Lt(1),Lt(0),Lt(0),$e(0),Lt(e.info.numberOfChannels),Lt(16),Lt(0),Lt(0),ai(e.info.sampleRate)],[Y1[e.info.codec](e)]),A1=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return Ft("esds",0,0,[$e(58753152),cn(32+e.byteLength),Lt(1),cn(0),$e(75530368),cn(18+e.byteLength),cn(64),cn(21),ou(0),$e(130071),$e(130071),$e(92307584),cn(e.byteLength),...e,$e(109084800),cn(1),cn(2)])},C1=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),t=s.getInt16(14,!0)}return sn("dOps",[cn(0),cn(n.info.numberOfChannels),Lt(e),$e(n.info.sampleRate),Yl(t),cn(0)])},R1=n=>Ft("stts",0,0,[$e(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[$e(e.sampleCount),$e(e.sampleDelta)])]),P1=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Ft("stss",0,0,[$e(e.length),e.map(([t])=>$e(t+1))])},k1=n=>Ft("stsc",0,0,[$e(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[$e(e.firstChunk),$e(e.samplesPerChunk),$e(1)])]),L1=n=>Ft("stsz",0,0,[$e(0),$e(n.samples.length),n.samples.map(e=>$e(e.size))]),I1=n=>n.finalizedChunks.length>0&&Za(n.finalizedChunks).offset>=2**32?Ft("co64",0,0,[$e(n.finalizedChunks.length),n.finalizedChunks.map(e=>ls(e.offset))]):Ft("stco",0,0,[$e(n.finalizedChunks.length),n.finalizedChunks.map(e=>$e(e.offset))]),U1=n=>Ft("ctts",0,0,[$e(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[$e(e.sampleCount),$e(e.sampleCompositionTimeOffset)])]),D1=n=>sn("mvex",null,n.map(N1)),N1=n=>Ft("trex",0,0,[$e(n.id),$e(1),$e(0),$e(0),$e(0)]),au=(n,e)=>sn("moof",null,[O1(n),...e.map(F1)]),O1=n=>Ft("mfhd",0,0,[$e(n)]),uu=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},F1=n=>sn("traf",null,[B1(n),z1(n),V1(n)]),B1=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:uu(t)};return Ft("tfhd",0,e,[$e(n.id),$e(i.duration),$e(i.size),$e(i.flags)])},z1=n=>Ft("tfdt",1,0,[ls(oi(n.currentChunk.startTimestamp,n.timescale))]),V1=n=>{let e=n.currentChunk.samples.map(C=>C.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(C=>C.size),i=n.currentChunk.samples.map(uu),s=n.currentChunk.samples.map(C=>oi(C.presentationTimestamp-C.decodeTimestamp,n.timescale)),r=new Set(e),a=new Set(t),o=new Set(i),c=new Set(s),h=o.size===2&&i[0]!==i[1],u=r.size>1,p=a.size>1,m=!h&&o.size>1,g=c.size>1||[...c].some(C=>C!==0),S=0;return S|=1,S|=4*+h,S|=256*+u,S|=512*+p,S|=1024*+m,S|=2048*+g,Ft("trun",1,S,[$e(n.currentChunk.samples.length),$e(n.currentChunk.offset-n.currentChunk.moofOffset||0),h?$e(i[0]):[],n.currentChunk.samples.map((C,x)=>[u?$e(e[x]):[],p?$e(t[x]):[],m?$e(i[x]):[],g?s1(s[x]):[]])])},G1=n=>sn("mfra",null,[...n.map(H1),W1()]),H1=(n,e)=>Ft("tfra",1,0,[$e(n.id),$e(63),$e(n.finalizedChunks.length),n.finalizedChunks.map(i=>[ls(oi(i.startTimestamp,n.timescale)),ls(i.moofOffset),$e(e+1),$e(1),$e(1)])]),W1=()=>Ft("mfro",0,0,[$e(0)]),X1={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},q1={avc:M1,hevc:S1,vp9:w1,av1:T1},$1={aac:"mp4a",opus:"Opus"},Y1={aac:A1,opus:C1};var io=class{},Zl=class extends io{constructor(){super(...arguments),this.buffer=null}},fu=class extends io{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer.")}},j1=class extends io{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},is,Xs,Jl=class{constructor(){this.pos=0,xt(this,is,new Uint8Array(8)),xt(this,Xs,new DataView(ne(this,is).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){ne(this,Xs).setUint32(0,n,!1),this.write(ne(this,is).subarray(0,4))}writeU64(n){ne(this,Xs).setUint32(0,Math.floor(n/2**32),!1),ne(this,Xs).setUint32(4,n,!1),this.write(ne(this,is).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)ne(this,Xs).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(ne(this,is));n.length%8!==0&&this.write(ne(this,is).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};is=new WeakMap;Xs=new WeakMap;var Xa,os,Pr,Tr,qa,Bl,Z1=class extends Jl{constructor(n){super(),xt(this,qa),xt(this,Xa,void 0),xt(this,os,new ArrayBuffer(2**16)),xt(this,Pr,new Uint8Array(ne(this,os))),xt(this,Tr,0),hn(this,Xa,n)}write(n){Mt(this,qa,Bl).call(this,this.pos+n.byteLength),ne(this,Pr).set(n,this.pos),this.pos+=n.byteLength,hn(this,Tr,Math.max(ne(this,Tr),this.pos))}finalize(){Mt(this,qa,Bl).call(this,this.pos),ne(this,Xa).buffer=ne(this,os).slice(0,Math.max(ne(this,Tr),this.pos))}};Xa=new WeakMap;os=new WeakMap;Pr=new WeakMap;Tr=new WeakMap;qa=new WeakSet;Bl=function(n){let e=ne(this,os).byteLength;for(;e<n;)e*=2;if(e===ne(this,os).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(ne(this,Pr),0),hn(this,os,t),hn(this,Pr,i)};var $a,ss,du=class extends Jl{constructor(n){super(),xt(this,$a,void 0),xt(this,ss,[]),hn(this,$a,n)}write(n){ne(this,ss).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(ne(this,ss).length===0)return;let n=[],e=[...ne(this,ss)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],s=e[t];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of ne(this,ss))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);ne(this,$a).options.onData?.(t.data,t.start)}ne(this,ss).length=0}finalize(){}};$a=new WeakMap;ss=new WeakMap;var J1=2**24,K1=2,Ja,Kn,kn,Ka,zl,Kl,pu,Ql,mu,Ar,Qa,gu=class extends Jl{constructor(n){if(super(),xt(this,Ka),xt(this,Kl),xt(this,Ql),xt(this,Ar),xt(this,Ja,void 0),xt(this,Kn,void 0),xt(this,kn,[]),hn(this,Ja,n),hn(this,Kn,n.options?.chunkSize??J1),!Number.isInteger(ne(this,Kn))||ne(this,Kn)<2**10)throw new Error("Invalid StreamTarget options: chunkSize must be an integer not smaller than 1024.")}write(n){Mt(this,Ka,zl).call(this,n,this.pos),Mt(this,Ar,Qa).call(this),this.pos+=n.byteLength}finalize(){Mt(this,Ar,Qa).call(this,!0)}};Ja=new WeakMap;Kn=new WeakMap;kn=new WeakMap;Ka=new WeakSet;zl=function(n,e){let t=ne(this,kn).findIndex(o=>o.start<=e&&e<o.start+ne(this,Kn));t===-1&&(t=Mt(this,Ql,mu).call(this,e));let i=ne(this,kn)[t],s=e-i.start,r=n.subarray(0,Math.min(ne(this,Kn)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(Mt(this,Kl,pu).call(this,i,a),i.written[0].start===0&&i.written[0].end===ne(this,Kn)&&(i.shouldFlush=!0),ne(this,kn).length>K1){for(let o=0;o<ne(this,kn).length-1;o++)ne(this,kn)[o].shouldFlush=!0;Mt(this,Ar,Qa).call(this)}r.byteLength<n.byteLength&&Mt(this,Ka,zl).call(this,n.subarray(r.byteLength),e+r.byteLength)};Kl=new WeakSet;pu=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Ql=new WeakSet;mu=function(n){let t={start:Math.floor(n/ne(this,Kn))*ne(this,Kn),data:new Uint8Array(ne(this,Kn)),written:[],shouldFlush:!1};return ne(this,kn).push(t),ne(this,kn).sort((i,s)=>i.start-s.start),ne(this,kn).indexOf(t)};Ar=new WeakSet;Qa=function(n=!1){for(let e=0;e<ne(this,kn).length;e++){let t=ne(this,kn)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)ne(this,Ja).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);ne(this,kn).splice(e--,1)}}};var Q1=class extends gu{constructor(n){super(new fu({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunkSize:n.options?.chunkSize}))}},Vl=1e3,ey=["avc","hevc","vp9","av1"],ty=["aac","opus"],ny=2082844800,iy=["strict","offset","cross-track-offset"],at,ht,eo,Pn,pn,ln,qs,$s,ec,rs,as,Cr,Gl,yu,Hl,_u,tc,xu,Wl,vu,nc,bu,Ya,Xl,ri,Ti,ic,Mu,Rr,to,no,sc,js,kr,ja,ql,Su=class{constructor(n){if(xt(this,Gl),xt(this,Hl),xt(this,tc),xt(this,Wl),xt(this,nc),xt(this,Ya),xt(this,ri),xt(this,ic),xt(this,Rr),xt(this,no),xt(this,js),xt(this,ja),xt(this,at,void 0),xt(this,ht,void 0),xt(this,eo,void 0),xt(this,Pn,void 0),xt(this,pn,null),xt(this,ln,null),xt(this,qs,Math.floor(Date.now()/1e3)+ny),xt(this,$s,[]),xt(this,ec,1),xt(this,rs,[]),xt(this,as,[]),xt(this,Cr,!1),Mt(this,Gl,yu).call(this,n),n.video=Er(n.video),n.audio=Er(n.audio),n.fastStart=Er(n.fastStart),this.target=n.target,hn(this,at,{firstTimestampBehavior:"strict",...n}),n.target instanceof Zl)hn(this,ht,new Z1(n.target));else if(n.target instanceof fu)hn(this,ht,n.target.options?.chunked?new gu(n.target):new du(n.target));else if(n.target instanceof j1)hn(this,ht,new Q1(n.target));else throw new Error(`Invalid target: ${n.target}`);Mt(this,Wl,vu).call(this),Mt(this,Hl,_u).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(Mt(this,ja,ql).call(this),!ne(this,at).video)throw new Error("No video track declared.");if(typeof ne(this,at).fastStart=="object"&&ne(this,pn).samples.length===ne(this,at).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${ne(this,at).fastStart.expectedVideoChunks}).`);let a=Mt(this,Ya,Xl).call(this,ne(this,pn),n,e,t,i,s,r);if(ne(this,at).fastStart==="fragmented"&&ne(this,ln)){for(;ne(this,as).length>0&&ne(this,as)[0].decodeTimestamp<=a.decodeTimestamp;){let o=ne(this,as).shift();Mt(this,ri,Ti).call(this,ne(this,ln),o)}a.decodeTimestamp<=ne(this,ln).lastDecodeTimestamp?Mt(this,ri,Ti).call(this,ne(this,pn),a):ne(this,rs).push(a)}else Mt(this,ri,Ti).call(this,ne(this,pn),a)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(Mt(this,ja,ql).call(this),!ne(this,at).audio)throw new Error("No audio track declared.");if(typeof ne(this,at).fastStart=="object"&&ne(this,ln).samples.length===ne(this,at).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${ne(this,at).fastStart.expectedAudioChunks}).`);let r=Mt(this,Ya,Xl).call(this,ne(this,ln),n,e,t,i,s);if(ne(this,at).fastStart==="fragmented"&&ne(this,pn)){for(;ne(this,rs).length>0&&ne(this,rs)[0].decodeTimestamp<=r.decodeTimestamp;){let a=ne(this,rs).shift();Mt(this,ri,Ti).call(this,ne(this,pn),a)}r.decodeTimestamp<=ne(this,pn).lastDecodeTimestamp?Mt(this,ri,Ti).call(this,ne(this,ln),r):ne(this,as).push(r)}else Mt(this,ri,Ti).call(this,ne(this,ln),r)}finalize(){if(ne(this,Cr))throw new Error("Cannot finalize a muxer more than once.");if(ne(this,at).fastStart==="fragmented"){for(let e of ne(this,rs))Mt(this,ri,Ti).call(this,ne(this,pn),e);for(let e of ne(this,as))Mt(this,ri,Ti).call(this,ne(this,ln),e);Mt(this,no,sc).call(this,!1)}else ne(this,pn)&&Mt(this,Rr,to).call(this,ne(this,pn)),ne(this,ln)&&Mt(this,Rr,to).call(this,ne(this,ln));let n=[ne(this,pn),ne(this,ln)].filter(Boolean);if(ne(this,at).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=Wa(n,ne(this,qs)),r=ne(this,ht).measureBox(s);e=ne(this,ht).measureBox(ne(this,Pn));let a=ne(this,ht).pos+r+e;for(let o of ne(this,$s)){o.offset=a;for(let{data:c}of o.samples)a+=c.byteLength,e+=c.byteLength}if(a<2**32)break;e>=2**32&&(ne(this,Pn).largeSize=!0)}let t=Wa(n,ne(this,qs));ne(this,ht).writeBox(t),ne(this,Pn).size=e,ne(this,ht).writeBox(ne(this,Pn));for(let i of ne(this,$s))for(let s of i.samples)ne(this,ht).write(s.data),s.data=null}else if(ne(this,at).fastStart==="fragmented"){let e=ne(this,ht).pos,t=G1(n);ne(this,ht).writeBox(t);let i=ne(this,ht).pos-e;ne(this,ht).seek(ne(this,ht).pos-4),ne(this,ht).writeU32(i)}else{let e=ne(this,ht).offsets.get(ne(this,Pn)),t=ne(this,ht).pos-e;ne(this,Pn).size=t,ne(this,Pn).largeSize=t>=2**32,ne(this,ht).patchBox(ne(this,Pn));let i=Wa(n,ne(this,qs));if(typeof ne(this,at).fastStart=="object"){ne(this,ht).seek(ne(this,eo)),ne(this,ht).writeBox(i);let s=e-ne(this,ht).pos;ne(this,ht).writeBox(a1(s))}else ne(this,ht).writeBox(i)}Mt(this,js,kr).call(this),ne(this,ht).finalize(),hn(this,Cr,!0)}};at=new WeakMap;ht=new WeakMap;eo=new WeakMap;Pn=new WeakMap;pn=new WeakMap;ln=new WeakMap;qs=new WeakMap;$s=new WeakMap;ec=new WeakMap;rs=new WeakMap;as=new WeakMap;Cr=new WeakMap;Gl=new WeakSet;yu=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof io))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!ey.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!ty.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!iy.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.")};Hl=new WeakSet;_u=function(){if(ne(this,ht).writeBox(r1({holdsAvc:ne(this,at).video?.codec==="avc",fragmented:ne(this,at).fastStart==="fragmented"})),hn(this,eo,ne(this,ht).pos),ne(this,at).fastStart==="in-memory")hn(this,Pn,Fl(!1));else if(ne(this,at).fastStart!=="fragmented"){if(typeof ne(this,at).fastStart=="object"){let n=Mt(this,tc,xu).call(this);ne(this,ht).seek(ne(this,ht).pos+n)}hn(this,Pn,Fl(!0)),ne(this,ht).writeBox(ne(this,Pn))}Mt(this,js,kr).call(this)};tc=new WeakSet;xu=function(){if(typeof ne(this,at).fastStart!="object")return;let n=0,e=[ne(this,at).fastStart.expectedVideoChunks,ne(this,at).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};Wl=new WeakSet;vu=function(){if(ne(this,at).video&&hn(this,pn,{id:1,info:{type:"video",codec:ne(this,at).video.codec,width:ne(this,at).video.width,height:ne(this,at).video.height,rotation:ne(this,at).video.rotation??0,decoderConfig:null},timescale:ne(this,at).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),ne(this,at).audio&&(hn(this,ln,{id:ne(this,at).video?2:1,info:{type:"audio",codec:ne(this,at).audio.codec,numberOfChannels:ne(this,at).audio.numberOfChannels,sampleRate:ne(this,at).audio.sampleRate,decoderConfig:null},timescale:ne(this,at).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),ne(this,at).audio.codec==="aac")){let n=Mt(this,nc,bu).call(this,2,ne(this,at).audio.sampleRate,ne(this,at).audio.numberOfChannels);ne(this,ln).info.decoderConfig={codec:ne(this,at).audio.codec,description:n,numberOfChannels:ne(this,at).audio.numberOfChannels,sampleRate:ne(this,at).audio.sampleRate}}};nc=new WeakSet;bu=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=e.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let c=new Uint8Array(a.length/8);for(let h=0;h<a.length;h+=8)c[h/8]=parseInt(a.slice(h,h+8),2);return c};Ya=new WeakSet;Xl=function(n,e,t,i,s,r,a){let o=i/1e6,c=(i-(a??0))/1e6,h=s/1e6,u=Mt(this,ic,Mu).call(this,o,c,n);return o=u.presentationTimestamp,c=u.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:c,duration:h,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:oi(h,n.timescale)}};ri=new WeakSet;Ti=function(n,e){ne(this,at).fastStart!=="fragmented"&&n.samples.push(e);let t=oi(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=oi(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,ne(this,at).fastStart!=="fragmented"){let a=Za(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=Za(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,ne(this,at).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:oi(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(ne(this,at).fastStart==="fragmented"){let r=ne(this,pn)??ne(this,ln);n===r&&e.type==="key"&&s>=1&&(i=!0,Mt(this,no,sc).call(this))}else i=s>=.5}i&&(n.currentChunk&&Mt(this,Rr,to).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};ic=new WeakSet;Mu=function(n,e,t){let i=ne(this,at).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(ne(this,at).firstTimestampBehavior==="offset"||ne(this,at).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let a;ne(this,at).firstTimestampBehavior==="offset"?a=t.firstDecodeTimestamp:a=Math.min(ne(this,pn)?.firstDecodeTimestamp??1/0,ne(this,ln)?.firstDecodeTimestamp??1/0),e-=a,n-=a}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Rr=new WeakSet;to=function(n){if(ne(this,at).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),ne(this,$s).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Za(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),ne(this,at).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=ne(this,ht).pos;for(let e of n.currentChunk.samples)ne(this,ht).write(e.data),e.data=null;Mt(this,js,kr).call(this)}};no=new WeakSet;sc=function(n=!0){if(ne(this,at).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[ne(this,pn),ne(this,ln)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=n1(this,ec)._++;if(t===1){let o=Wa(e,ne(this,qs),!0);ne(this,ht).writeBox(o)}let i=ne(this,ht).pos,s=au(t,e);ne(this,ht).writeBox(s);{let o=Fl(!1),c=0;for(let u of e)for(let p of u.currentChunk.samples)c+=p.size;let h=ne(this,ht).measureBox(o)+c;h>=2**32&&(o.largeSize=!0,h=ne(this,ht).measureBox(o)+c),o.size=h,ne(this,ht).writeBox(o)}for(let o of e){o.currentChunk.offset=ne(this,ht).pos,o.currentChunk.moofOffset=i;for(let c of o.currentChunk.samples)ne(this,ht).write(c.data),c.data=null}let r=ne(this,ht).pos;ne(this,ht).seek(ne(this,ht).offsets.get(s));let a=au(t,e);ne(this,ht).writeBox(a),ne(this,ht).seek(r);for(let o of e)o.finalizedChunks.push(o.currentChunk),ne(this,$s).push(o.currentChunk),o.currentChunk=null;n&&Mt(this,js,kr).call(this)};js=new WeakSet;kr=function(){ne(this,ht)instanceof du&&ne(this,ht).flush()};ja=new WeakSet;ql=function(){if(ne(this,Cr))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var cs=(()=>{let e=vt.S,t=()=>new Promise(R=>setTimeout(R)),i=()=>{let R=document.createElement("canvas");return R.width=R.height=e,R};async function s(R,O){if(!R||R.tagName!="VIDEO")return;R.pause();let z=Math.min(O%(R.duration||1),(R.duration||1)-.03);Math.abs(R.currentTime-z)<.004||await new Promise(G=>{let Q=()=>{R.removeEventListener("seeked",Q),G()};R.addEventListener("seeked",Q),R.currentTime=z,setTimeout(Q,1200)})}let r=(R,O)=>{let z=R.getContext("2d");z.fillStyle="#fff",z.fillRect(0,0,R.width,R.height),z.drawImage(O,0,0,R.width,R.height)};async function a(R,O){try{return typeof self[R]<"u"&&(await self[R].isConfigSupported(O)).supported}catch{return!1}}async function o(R,O,z,G,Q){let D={codec:"avc1.42e01f",width:e,height:e,bitrate:35e5,framerate:24,avc:{format:"avc"}},_={codec:"mp4a.40.2",sampleRate:48e3,numberOfChannels:2,bitrate:112e3},j={..._,codec:"opus"},Z=await a("VideoEncoder",D),de=await a("AudioEncoder",_),l=typeof MediaRecorder<"u"&&["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4;codecs=avc1.42E01E,mp4a.40.2"].find(q=>MediaRecorder.isTypeSupported(q));if(Z&&de)return h(R,O,z,G,Q,D,_,"aac");if(l)return u(R,O,z,G,Q,l,"mp4");if(Z&&await a("AudioEncoder",j))return h(R,O,z,G,Q,D,j,"opus");if(typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported("video/mp4"))return u(R,O,z,G,Q,"video/mp4","mp4");let N=typeof MediaRecorder<"u"&&["video/webm;codecs=vp9,opus","video/webm"].find(q=>MediaRecorder.isTypeSupported(q));if(N)return u(R,O,z,G,Q,N,"webm");throw Error("Browser ini belum bisa membuat video. Coba Chrome atau Safari versi terbaru.")}async function c(R,O,z){let G=document.createElement("canvas");G.width=G.height=180;let Q=i(),D=G.getContext("2d",{willReadFrequently:!0}),_=async Z=>(await s(vt.media,Z),await vt.shot(R,O,Z,Q),D.fillStyle="#fff",D.fillRect(0,0,180,180),D.drawImage(Q,0,0,180,180),D.getImageData(0,0,180,180).data),j=0;for(let Z=0;Z<8;Z++){let de=(Z+.5)/8*R.dur,l=await _(de),L=await _(Math.min(R.dur-.001,de+1/z)),N=0;for(let q=0;q<l.length;q+=4)N+=Math.abs(l[q]-L[q])+Math.abs(l[q+1]-L[q+1])+Math.abs(l[q+2]-L[q+2]);j+=N/(l.length/4*3)}return j/8}async function h(R,O,z,G,Q,D,_,j){let Z=vt.QS[R.mutu],de=O.media&&vt.media?.tagName=="VIDEO"?Math.max(Z.fps,14):Z.fps,l=await c(R,O,de),L=l*de,N=Math.round(Math.min(35e5,Math.max(45e4,3e5+6500*L+Math.max(0,L-150)*6e3))),q=new Zl,P=new Su({target:q,fastStart:"in-memory",video:{codec:"avc",width:e,height:e},audio:{codec:j,numberOfChannels:2,sampleRate:48e3}}),v,T={...D,framerate:de,bitrate:N,bitrateMode:"variable",latencyMode:"quality"};for(let ke of["avc1.64001f","avc1.4d001f",D.codec])if(await a("VideoEncoder",{...T,codec:ke})){T.codec=ke;break}let I=new VideoEncoder({output:(ke,Be)=>P.addVideoChunk(ke,Be),error:ke=>v=ke});I.configure(T);let ie=i(),J=i(),ee=Math.ceil(R.dur*de-.001);for(let ke=0;ke<ee;ke++){if(Q.stop)throw Error("batal");if(v)throw v;await s(vt.media,ke/de),await vt.shot(R,O,ke/de,J),r(ie,J);let Be=Math.round(ke*1e6/de),Qe=Math.round(Math.min(R.dur,(ke+1)/de)*1e6),K=new VideoFrame(ie,{timestamp:Be,duration:Qe-Be});for(I.encode(K,{keyFrame:ke==0}),K.close(),G((ke+1)/ee*.92),ke%2==0&&await t();I.encodeQueueSize>6;)await new Promise(Le=>setTimeout(Le,8))}await I.flush();let pe=new AudioEncoder({output:(ke,Be)=>P.addAudioChunk(ke,Be),error:ke=>v=ke});pe.configure(_);let be=z.getChannelData(0),Ce=z.getChannelData(1),Pe=4800;for(let ke=0;ke<be.length;ke+=Pe){let Be=Math.min(Pe,be.length-ke),Qe=new Float32Array(Be*2);Qe.set(be.subarray(ke,ke+Be),0),Qe.set(Ce.subarray(ke,ke+Be),Be);let K=new AudioData({format:"f32-planar",sampleRate:48e3,numberOfFrames:Be,numberOfChannels:2,timestamp:Math.round(ke/48e3*1e6),data:Qe});pe.encode(K),K.close()}if(await pe.flush(),v)throw v;return P.finalize(),I.close(),pe.close(),G(1),{blob:new Blob([q.buffer],{type:"video/mp4"}),ext:"mp4",kind:j}}async function u(R,O,z,G,Q,D,_){let j=i(),Z=i(),de=Z.getContext("2d"),l=new(self.AudioContext||webkitAudioContext)({sampleRate:48e3});await l.resume();let L=l.createMediaStreamDestination(),N=l.createBufferSource();N.buffer=z,N.connect(L),await vt.shot(R,O,0,Z),r(j,Z);let q=j.captureStream(24);L.stream.getAudioTracks().forEach(ee=>q.addTrack(ee));let P=new MediaRecorder(q,{mimeType:D,videoBitsPerSecond:{burik:11e5,sedang:16e5,hd:3e6}[R.mutu]||16e5,audioBitsPerSecond:112e3}),v=[];P.ondataavailable=ee=>ee.data.size&&v.push(ee.data);let T=new Promise(ee=>P.onstop=ee),I=vt.media,ie=I&&I.tagName=="VIDEO";ie&&(await s(I,0),I.muted=!0,await I.play().catch(()=>{})),P.start();let J=l.currentTime+.03;if(N.start(J),await new Promise(ee=>{let pe=async()=>{let be=l.currentTime-J;if(Q.stop||be>=R.dur)return ee();await vt.shot(R,O,Math.max(0,be),Z),r(j,Z),G(Math.max(0,be/R.dur)),requestAnimationFrame(pe)};pe()}),P.stop(),await T,ie&&I.pause(),l.close(),Q.stop)throw Error("batal");return{blob:new Blob(v,{type:D.split(";")[0]}),ext:_,kind:"rekam"}}let p=(R,O,z)=>{R[O]=z&255,R[O+1]=z>>8&255,R[O+2]=z>>16&255},m=(R,O)=>{let z=O.length+(O.length&1),G=new Uint8Array(8+z);for(let Q=0;Q<4;Q++)G[Q]=R.charCodeAt(Q);return new DataView(G.buffer).setUint32(4,O.length,!0),G.set(O,8),G},g=R=>{let O=R.reduce((Q,D)=>Q+D.length,0),z=new Uint8Array(O),G=0;for(let Q of R)z.set(Q,G),G+=Q.length;return z};async function S(R,O,z,G,Q=49e4){let _=document.createElement("canvas"),j=i(),Z=j.getContext("2d");_.width=_.height=512;let de=_.getContext("2d"),l=R.dur>7?8:R.dur>5?10:12,L=.62;l=Math.min(l,vt.QS[R.mutu].fps);for(let q=0;q<5;q++){let P=Math.round(R.dur*l),v=[],T=0,I=!1,ie=!1,J=null,ee=[],pe=Math.round(1e3/l);for(let ke=0;ke<P;ke++){if(G.stop)throw Error("batal");await s(vt.media,ke/l),await vt.shot(R,O,ke/l,j),de.clearRect(0,0,512,512),de.drawImage(j,0,0,512,512);let Be=de.getImageData(0,0,512,512).data,Qe=new Uint32Array(Be.buffer),K=512,Le=512,me=-1,Te=-1;if(J){for(let Re=0,Fe=0;Re<512;Re++)for(let Ze=0;Ze<512;Ze++,Fe++)if(Qe[Fe]!==J[Fe]){let st=Fe*4;Math.abs(Be[st]-N[st])+Math.abs(Be[st+1]-N[st+1])+Math.abs(Be[st+2]-N[st+2])+Math.abs(Be[st+3]-N[st+3])>6&&(Ze<K&&(K=Ze),Ze>me&&(me=Ze),Re<Le&&(Le=Re),Re>Te&&(Te=Re))}}else K=Le=0,me=Te=511;J=Qe;var N=Be;if(me<0){let Re=v[v.length-1],Fe=(Re[20]|Re[21]<<8|Re[22]<<16)+pe;p(Re,20,Fe);continue}K&=-2,Le&=-2;let ge=me-K+1,ze=Te-Le+1,Oe=_;(ge<512||ze<512)&&(Oe=document.createElement("canvas"),Oe.width=ge,Oe.height=ze,Oe.getContext("2d").drawImage(_,K,Le,ge,ze,0,0,ge,ze));let W=await new Promise(Re=>Oe.toBlob(Re,"image/webp",L));if(!W||W.type!="image/webp")throw Error("Browser ini belum bisa membuat WebP. Pakai MP4 saja, hasilnya sama di WhatsApp.");let F=new Uint8Array(await W.arrayBuffer()),oe=new DataView(F.buffer),we=[],Me=12;for(;Me+8<=F.length;){let Re=String.fromCharCode(...F.subarray(Me,Me+4)),Fe=oe.getUint32(Me+4,!0);(Re=="ALPH"||Re=="VP8 "||Re=="VP8L")&&(we.push(F.slice(Me,Me+8+Fe+(Fe&1))),Re!="VP8 "&&(I=!0)),Me+=8+Fe+(Fe&1)}let ve=new Uint8Array(16);p(ve,0,K/2),p(ve,3,Le/2),p(ve,6,ge-1),p(ve,9,ze-1),p(ve,12,pe),ve[15]=2;let qe=m("ANMF",g([ve,...we]));if(v.push(qe),T+=qe.length,z((ke+1)/P),ke%3==0&&await t(),T>Q&&ke<P*.9&&q<4){T=T/(ke+1)*P,ie=!0;break}}if((ie||T>Q)&&q<4){let ke=Q/T;ke<.6&&l>6&&(l=Math.max(6,Math.round(l*.75))),L=Math.max(.12,L*Math.min(.85,ke));continue}let be=new Uint8Array(10);be[0]=2|(I?16:0),p(be,4,511),p(be,7,511);let Ce=g([m("VP8X",be),m("ANIM",new Uint8Array([0,0,0,0,0,0])),...v]),Pe=new Uint8Array(12);return Pe.set([82,73,70,70]),new DataView(Pe.buffer).setUint32(4,Ce.length+4,!0),Pe.set([87,69,66,80],8),{blob:new Blob([Pe,Ce],{type:"image/webp"}),ext:"webp",fps:l,q:L}}}async function C(R,O,z){let G=i();await s(vt.media,z),await vt.shot(R,O,z,G);let Q=document.createElement("canvas");return Q.width=Q.height=512,Q.getContext("2d").drawImage(G,0,0,512,512),{blob:await new Promise(D=>Q.toBlob(D,"image/png")),ext:"png"}}let x=(()=>{let R=new Uint32Array(256);for(let O=0;O<256;O++){let z=O<<24;for(let G=0;G<8;G++)z=z&2147483648?z<<1^79764919:z<<1;R[O]=z>>>0}return O=>{let z=0;for(let G of O)z=(z<<8^R[z>>>24^G])>>>0;return z}})();function y(R,O,z,G,Q){let D=[];for(let de of R){let l=de.length;for(;l>=255;)D.push(255),l-=255;D.push(l)}let _=new Uint8Array(27+D.length),j=new DataView(_.buffer);_.set([79,103,103,83,0,O]),j.setBigUint64(6,BigInt(z),!0),j.setUint32(14,G,!0),j.setUint32(18,Q,!0),_[26]=D.length,_.set(D,27);let Z=g([_,...R]);return new DataView(Z.buffer).setUint32(22,x(Z),!0),Z}async function w(R,O=9.9){let z={codec:"opus",sampleRate:48e3,numberOfChannels:1,bitrate:48e3};if(!await a("AudioEncoder",z))throw Error('Pembuat suara belum tersedia. Perbarui "Android System WebView" di Play Store, lalu coba lagi.');let G=Math.min(R.length,Math.floor(O*48e3)),Q=R.getChannelData(0),D=R.numberOfChannels>1?R.getChannelData(1):Q,_=null,j,Z=[],de=new AudioEncoder({output:(ee,pe)=>{let be=new Uint8Array(ee.byteLength);ee.copyTo(be),Z.push(be);let Ce=pe?.decoderConfig?.description;Ce&&!_&&(_=new Uint8Array(Ce.buffer?Ce.buffer.slice(Ce.byteOffset,Ce.byteOffset+Ce.byteLength):Ce).slice())},error:ee=>j=ee});de.configure(z);let l=ee=>new TextEncoder().encode(ee),L=312,N=Math.ceil((G+4800)/960)*960;for(let ee=0;ee<N;ee+=4800){let pe=Math.min(4800,N-ee),be=new Float32Array(pe);for(let Pe=0;Pe<pe&&ee+Pe<G;Pe++)be[Pe]=(Q[ee+Pe]+D[ee+Pe])/2;let Ce=new AudioData({format:"f32-planar",sampleRate:48e3,numberOfFrames:pe,numberOfChannels:1,timestamp:Math.round(ee/48e3*1e6),data:be});de.encode(Ce),Ce.close()}if(await de.flush(),de.close(),j)throw j;if(!_||_.length<19||String.fromCharCode(..._.slice(0,8))!="OpusHead"){_=new Uint8Array(19),_.set(l("OpusHead")),_[8]=1,_[9]=1;let ee=new DataView(_.buffer);ee.setUint16(10,L,!0),ee.setUint32(12,48e3,!0)}L=_[10]|_[11]<<8;let q=l("studio-stiker"),P=new Uint8Array(16+q.length);P.set(l("OpusTags")),new DataView(P.buffer).setUint32(8,q.length,!0),P.set(q,12);let v=L+G,T=Math.ceil(v/960),I=Z.slice(0,T),ie=Math.random()*4e9>>>0,J=[y([_],2,0,ie,0),y([P],0,0,ie,1)];for(let ee=0,pe=2;ee<I.length;ee+=50){let be=I.slice(ee,ee+50),Ce=ee+50>=I.length;J.push(y(be,Ce?4:0,Ce?v:(ee+be.length)*960,ie,pe++))}return{blob:new Blob(J,{type:"audio/ogg"}),ext:"opus",detik:G/48e3}}async function A(R,O,z){let G=i();await s(vt.media,z),await vt.shot(R,O,z,G);let Q=document.createElement("canvas");Q.width=Q.height=96;let D=Q.getContext("2d");return D.imageSmoothingQuality="high",D.drawImage(G,0,0,96,96),new Promise(_=>Q.toBlob(_,"image/png"))}return{mp4:o,webp:S,png:C,opus:w,ikon:A,seek:s}})();{let lt=function(E){if(requestAnimationFrame(lt),!qe||ie||document.hidden){ve=E;return}if(E-ve<30)return;let k=Math.min(.1,(E-ve)/1e3);ve=E,v&&(L?I=(l.currentTime-P)%w.dur:I=(I+k)%w.dur,I<0&&(I=0)),q&&!tt&&T&&st();let B=vt.media,V=Pe(w);if(V.media&&B&&B.tagName=="VIDEO"){let _e=I%(B.duration||1);v?(B.paused&&B.play().catch(()=>{}),Math.abs(B.currentTime-_e)>.25&&(B.currentTime=_e)):(B.paused||B.pause(),Math.abs(B.currentTime-_e)>.05&&!B.seeking&&(B.currentTime=_e))}let Y=V.media&&B?.tagName=="VIDEO"?E:Math.floor(I*o[w.mutu].fps+.001)+JSON.stringify([w,vt.ver,Ze]);!Re&&Y!==Fe&&(Fe=Y,Re=!0,vt.shot(w,V,I,ot).catch(console.error).finally(()=>Re=!1));let re=n("ph");re&&(re.style.left=I/w.dur*100+"%"),He()},Je=function(){n("snd").innerHTML=y(T?"v1":"v0"),n("snd").setAttribute("aria-label",T?"Matikan suara":"Nyalakan suara"),n("pl").innerHTML=y(v?"ps":"pl")},St=function(){let E=w.dur,k="";for(let V=0;V<E;V++)k+=`<i style="left:${V/E*100}%"><b>${V?V+"d":""}</b></i>`;w.caps.forEach((V,Y)=>k+=`<div class="cp${O?.k=="caps"&&O.i==Y?" s":""}" data-k="caps" data-i="${Y}" style="left:${V.a/E*100}%;width:${(Math.min(V.b,E)-V.a)/E*100}%">${S(V.x)}</div>`);let B={};w.sfx.map((V,Y)=>[V.t,Y]).sort((V,Y)=>V[0]-Y[0]).forEach(([,V],Y)=>B[V]=Y%2),w.sfx.forEach((V,Y)=>V.t<E&&(k+=`<div class="fxm${B[Y]?" l1":""}${O?.k=="sfx"&&O.i==Y?" s":""}" data-k="sfx" data-i="${Y}" style="left:${V.t/E*100}%">${S(xn.S[V.s][0])}</div>`)),w.clips.forEach((V,Y)=>k+=`<div class="fxm kl l1${O?.k=="clips"&&O.i==Y?" s":""}" data-k="clips" data-i="${Y}" style="left:${V.t/E*100}%">${S(V.n)}</div>`),n("tl").innerHTML=k+'<div id="ph"></div>'},He=function(){let E=n("sel"),k=O?.k=="caps"&&w.caps[O.i];if(!k||I<k.a||I>=k.b){E.style.display="none";return}let B=vt.capBox(Ye,k);Object.assign(E.style,{display:"block",left:(k.px-B.w/2/e-.02)*100+"%",top:(k.py-B.h/2/e-.01)*100+"%",width:(B.w/e+.04)*100+"%",height:(B.h/e+.02)*100+"%",transform:`rotate(${k.r||0}deg)`})},it=function(){n("pn").innerHTML=Jt[A](),A=="template"&&Bt(),A=="tokoh"&&ui(),A=="teks"&&$(1),he()},ci=function(E){let k=w,B=Le(Fn(ke(E)));J&&!Pe(B).media&&(B.chars=B.chars.map((V,Y)=>Y==0?g(k.chars[0]):V)),j=xn.MU[B.mus]?.[1]||j,w=B,O=null,I=0,oe(),N=null,v||(v=!0,Je()),ze()},zn=function(E){let k=G[E];Ze++,vt.fotoQ[E]=k?.q||"",k?.im&&In(Bn.getContext("2d"),512,k);let B=k?.im?Bn:null;E=="foto"?vt.setPhoto(B):vt.setFace(E,B),Te(),ui()},ui=function(){document.querySelectorAll("[data-ed]").forEach(E=>{let k=E.dataset.ed,B=G[k];if(!B?.im)return;let V=E.getContext("2d"),Y=E.width;if(In(V,Y,B),k=="foto")return;V.fillStyle="rgba(251,230,237,.8)",V.beginPath(),V.rect(0,0,Y,Y),V.moveTo(Y*.99,Y/2),V.ellipse(Y/2,Y/2,Y*.49,Y*.49,0,0,7,!0),V.fill(),V.strokeStyle="#fff",V.lineWidth=5;let re=()=>{V.beginPath();for(let _e of[.3,.7])V.moveTo(Y*(_e+.085),Y*.4),V.ellipse(Y*_e,Y*.4,Y*.085,Y*.055,0,0,7);V.moveTo(Y*.35,Y*.75),V.lineTo(Y*.65,Y*.75),V.stroke()};re(),V.strokeStyle="#c81e56",V.lineWidth=2.5,re()})},en=function(E){let k=je.kirim(E||Rt);if(k!="ok"){let B=n("gm");B?B.textContent=k:me(k)}},bn=function(){let E=JSON.parse(je.daftar());le.innerHTML=`<h2>Paket stikerku</h2>${E.length?E.map(k=>`<h2 style="font-size:17px;margin:14px 0 4px">${S(k.nama)} (${k.stiker.length})</h2>${k.stiker.length<3?'<p class="n" style="margin:0 0 6px">WhatsApp butuh minimal 3 stiker, jadi sementara dilengkapi stiker bonus.</p>':""}<div class="pk">${k.stiker.map(B=>`<div><img src="paket/${k.id}/${B.berkas}" alt="${S(B.nama)}"><button class="ic" data-s="buang" data-p="${k.id}" data-f="${B.berkas}" aria-label="Hapus ${S(B.nama)}">${y("x")}</button></div>`).join("")}</div><button class="b h" style="width:100%" data-s="kirimwa" data-p="${k.id}">Tambah atau perbarui di WhatsApp</button>`).join(""):'<p class="n">Belum ada stiker. Buat satu, lalu pilih Tambah ke WhatsApp.</p>'}<p class="n" id="gm"></p><button class="b" data-s="back">Kembali</button>`,le.open||le.showModal()},d=function(){mn=[...si],Ei||M()},n=E=>document.getElementById(E),e=vt.S,{SPEC:t,ACC:i,BG:s,FONTS:r,FACES:a,QS:o,EKS:c,POLA:h,WARNA:u,norm:p}=vt,{clamp:m}=vt.U,g=E=>JSON.parse(JSON.stringify(E)),S=E=>String(E).replace(/[&<>"']/g,k=>"&#"+k.charCodeAt(0)+";"),C="studio-stiker-v2",x={v1:'<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',v0:'<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>',pl:'<path d="M8 5v14l11-7z" fill="currentColor"/>',ps:'<path d="M8 5v14M16 5v14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',pv:'<path d="M8 5v14l11-7z"/>',mic:'<path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3zM6 12a6 6 0 0 0 12 0M12 18v3"/>',up:'<path d="M12 16V5M7 10l5-5 5 5M5 19h14"/>',plus:'<path d="M12 5v14M5 12h14"/>'},y=E=>`<svg class="i" viewBox="0 0 24 24">${x[E]}</svg>`,w,A="template",R="Semua",O=null,z={},G={},Q="sedang",D=!1,_=!0,j="Romantis",Z=[],de=[],l=null,L=null,N=null,q=!0,P=0,v=!0,T=!1,I=0,ie=!1,J=!1,ee="Semua",pe=!1,be=null,Ce="",Pe=E=>si.find(k=>k.id==E.tpl),ke=E=>{let k=si.find(B=>B.id==E);return{mutu:Q,tpl:E,dur:k.dur,chars:g(k.chars).map(p),bg:k.bg,mus:k.mus,musV:k.musV,sfx:k.sfx.map(([B,V,Y,re])=>({s:B,t:V,v:Y??.8,...re?{x:re}:{}})),caps:g(k.caps),clips:[],zoom:1,yaw:0,mx:0,my:0,papan:k.papan||"",fit:"penuh",gerak:0}},Be="https://github.com/Yersolid07/studio-stiker/releases/latest/download/studio-stiker.apk",Qe=4.95,K=(E,k)=>{let B=Pe(E);if(k=Math.round(m(k,2,self.StikerApp?9.9:10)*20)/20,B.media)return E.dur=k,E.caps.forEach(re=>{re.b=Math.min(re.b,k),re.a=Math.min(re.a,Math.max(0,k-.2))}),E;let V=k/E.dur,Y=re=>Math.round(re*V*100)/100;for(let re of E.sfx)re.t=Y(re.t);for(let re of E.caps)re.a=Y(re.a),re.b=Y(re.b);for(let re of E.clips)re.t=Y(re.t);return E.dur=k,E.w=B.dur/k,E},Le=E=>_&&E.dur>Qe?K(E,Qe):E,me=E=>{let k=n("ts");k.textContent=E,k.classList.add("on"),clearTimeout(me.t),me.t=setTimeout(()=>k.classList.remove("on"),2600)},Te=()=>{try{localStorage.setItem(C,JSON.stringify({st:{...w,clips:[]},lock:J,mutu:Q,utama:D,pas5:_,ph:Object.fromEntries(Object.entries(G).map(([E,k])=>[E,{u:k.u,x:k.x,y:k.y,z:k.z,r:k.r,q:k.q||""}]))}))}catch{}},ge="",ze=()=>{let E=JSON.stringify(w);E!=ge&&(ge&&(Z.push(ge),Z.length>60&&Z.shift(),de=[]),ge=E,q=!0,Te(),Oe(),St(),he(),qe&&$())},Oe=()=>{n("undo").disabled=!Z.length,n("redo").disabled=!de.length},W=(E,k)=>{E.length&&(k.push(ge),ge=E.pop(),w=JSON.parse(ge),O=null,q=!0,Te(),Oe(),St(),it())};n("undo").onclick=()=>W(Z,de),n("redo").onclick=()=>W(de,Z);let F=()=>(l=l||new(self.AudioContext||webkitAudioContext)({latencyHint:"interactive"}),l.state!="running"&&l.resume(),l),oe=()=>{if(L){try{L.stop()}catch{}L=null}},we=()=>{oe(),!(!T||!v||!N||ie)&&(L=l.createBufferSource(),L.buffer=N,L.loop=!0,L.connect(l.destination),P=l.currentTime-I,L.start(0,I%N.duration))},Me=!1,ve=0,qe=!1,Re=!1,Fe="",Ze=0;async function st(){if(!Me){Me=!0,q=!1;try{N=await xn.mix(g(w),z),T&&we()}catch(E){console.error(E)}Me=!1}}let Ee=()=>L?(l.currentTime-P)%w.dur:I,ot=n("cv"),Ye=ot.getContext("2d");n("snd").onclick=()=>{T=!T,T?(F(),v||(v=!0),I=0,we()):oe(),Je()},n("pl").onclick=()=>{v=!v,v?we():(I=Ee(),oe()),Je()};let Ne=E=>{I=m(E,0,w.dur-.01),L&&we()};async function ct(E){F();try{let k=await xn.sfx(E);if(ct.s)try{ct.s.stop()}catch{}let B=l.createBufferSource();B.buffer=k,B.connect(l.destination),ct.s=B,L&&(oe(),B.onended=()=>we()),B.start()}catch{me("Suara belum termuat, coba lagi")}}let tt=null;n("tl").onpointerdown=E=>{let k=n("tl").getBoundingClientRect(),B=E.target.closest("[data-k]");if(n("tl").setPointerCapture(E.pointerId),B){let V=B.dataset.k,Y=+B.dataset.i,re=w[V][Y];tt={k:V,i:Y,x:E.clientX,o:g(re),w:k.width,mv:0},O={k:V,i:Y},St()}else tt={sc:1,w:k.width,l:k.left},oe(),Ne((E.clientX-k.left)/k.width*w.dur)},n("tl").onpointermove=E=>{if(!tt)return;if(tt.sc){Ne((E.clientX-tt.l)/tt.w*w.dur);return}let k=(E.clientX-tt.x)/tt.w*w.dur;if(Math.abs(E.clientX-tt.x)>4&&(tt.mv=1),!tt.mv)return;let B=w[tt.k][tt.i],V=Y=>Math.round(Y*20)/20;if(tt.k=="caps"){let Y=tt.o.b-tt.o.a,re=V(m(tt.o.a+k,0,Math.max(0,w.dur-Y)));B.a=re,B.b=V(re+Y)}else B.t=V(m(tt.o.t+k,0,w.dur-.1));St()},n("tl").onpointerup=n("tl").onpointercancel=()=>{let E=tt;if(tt=null,!E)return;if(E.sc){we();return}ze(),A=E.k=="caps"?"teks":"suara",nt(),it(),document.querySelector(`[data-li="${E.k}${E.i}"]`)?.scrollIntoView({block:"nearest"})};let mt=E=>{let k=ot.getBoundingClientRect();return[(E.clientX-k.left)/k.width,(E.clientY-k.top)/k.height]},Ae=null,te=new Map;ot.onpointerdown=E=>{ot.setPointerCapture(E.pointerId),te.set(E.pointerId,[E.clientX,E.clientY]);let[k,B]=mt(E);if(te.size==2){let[V,Y]=[...te.values()];Ae={z:w.zoom,d:Math.hypot(V[0]-Y[0],V[1]-Y[1])};return}for(let V=w.caps.length-1;V>=0;V--){let Y=w.caps[V];if(I<Y.a||I>=Y.b)continue;let re=vt.capBox(Ye,Y);if(Math.abs(k-Y.px)<re.w/2/e+.03&&Math.abs(B-Y.py)<re.h/2/e+.03){O={k:"caps",i:V},Ae={c:Y,x:k,y:B,px:Y.px,py:Y.py},St(),A="teks",nt(),it();return}}O?.k=="caps"&&(O=null,St()),Ae={g:1,x:k,y:B,mx:w.mx,my:w.my}},ot.onpointermove=E=>{if(!Ae)return;if(te.has(E.pointerId)&&te.set(E.pointerId,[E.clientX,E.clientY]),Ae.d){if(te.size<2)return;let[V,Y]=[...te.values()];w.zoom=m(Ae.z*Math.hypot(V[0]-Y[0],V[1]-Y[1])/Ae.d,.5,2.5);return}let[k,B]=mt(E);Ae.c?(Ae.c.px=m(Ae.px+k-Ae.x,.05,.95),Ae.c.py=m(Ae.py+B-Ae.y,.05,.95)):Math.abs(k-Ae.x)+Math.abs(B-Ae.y)>.02&&(w.mx=m(Ae.mx+k-Ae.x,-.6,.6),w.my=m(Ae.my+B-Ae.y,-.6,.6))},ot.onpointerup=ot.onpointercancel=E=>{te.delete(E.pointerId),Ae&&!te.size&&(Ae=null,ze(),A=="latar"&&it())};let We={template:"Template",tokoh:"Tokoh",teks:"Teks",suara:"Suara",latar:"Gaya"},nt=()=>n("nav").innerHTML=Object.entries(We).map(([E,k])=>`<button role="tab" aria-selected="${E==A}" data-t="${E}">${k}</button>`).join("");n("nav").onclick=E=>{let k=E.target.closest("[data-t]");k&&(A=k.dataset.t,nt(),it(),n("pn").scrollTop=0)};let Ve=(E,k,B,V)=>`<button class="c" data-a="${E}" data-v="${S(k)}" aria-pressed="${!!V}">${S(B)}</button>`,gt=(E,k,B,V,Y,re,_e,ce=ye=>ye)=>`<label class="f">${k}<input type="range" id="${E}" data-r="${_e}" min="${V}" max="${Y}" step="${re}" value="${B}"><output>${ce(+B)}</output></label>`,pt={pct:E=>Math.round(E*100)+"%",dt:E=>E.toFixed(1)+"d",n:E=>E,x:E=>E.toFixed(2)+"x",dg:E=>Math.round(E)+"\xB0"},It={},Jt={template(){return`<div class="row" style="margin-bottom:8px"><button class="b k" data-a="acakt">Acak tokohnya</button></div><div class="row sc">${["Semua",...new Set(si.map(k=>k.k))].map(k=>Ve("kat",k,k,k==R)).join("")}<button class="c" data-a="acak">Acak</button></div>${G.f1?`<div class="row" style="margin-top:8px">${Ve("utama",1,"Wajahku jadi pemeran utama",D)}</div>`:""}<div class="gt" style="margin-top:10px">${si.filter(k=>R=="Semua"||k.k==R).map(k=>`<button class="t" data-a="tpl" data-v="${k.id}" aria-pressed="${k.id==w.tpl}"><canvas width="200" height="200" data-th="${k.id}"></canvas>${S(k.nm)}</button>`).join("")}</div>`},tokoh(){let E=Pe(w);if(E.media)return`<h2>Foto atau video</h2><p class="n">${Ce?S(Ce):"Yang diambil bagian awalnya, sesuai durasi di tab Gaya. Suara aslinya ikut dipakai. File tetap di perangkatmu."}</p><div class="row"><button class="b k" data-a="fmed">${y("up")}${Ce?"Ganti file":"Pilih file"}</button>${Ve("fit","penuh","Penuhi kotak",w.fit!="muat")}${Ve("fit","muat","Tampil utuh",w.fit=="muat")}${Ve("gerak",1,"Goyang pelan",w.gerak)}</div><p class="n">Geser gambar di pratinjau untuk mengatur posisi, cubit untuk memperbesar.</p>`;let k=(Y,re,_e)=>{let ce=G[Y];return`<h2>${re}</h2>${ce?`<div class="ed"><canvas width="264" height="264" data-ed="${Y}" aria-label="Geser untuk mengatur posisi foto"></canvas>${gt("z"+Y,"Zoom",ce.z,.5,4,.02,`@${Y}.z:n`,pt.n)}${gt("r"+Y,"Putar",ce.r,-45,45,1,`@${Y}.r:n`,pt.n)}<div style="grid-column:1/-1"><p class="n" style="margin:8px 0 6px">Kualitas ${_e?"wajah":"foto"} ini</p><div class="row pq">${[["","Ikut stiker"],...Object.entries(o).map(([ye,Se])=>[ye,Se.n])].map(([ye,Se])=>Ve("pq",Y+":"+ye,Se,(ce.q||"")==ye)).join("")}</div></div><div class="row" style="grid-column:1/-1;margin-top:8px"><button class="b" data-a="ffoto" data-v="${Y}">Ganti</button><button class="b" data-a="xfoto" data-v="${Y}">Hapus</button></div></div>${_e?'<p class="n">Paskan mata dan mulut ke garis. Dari situ wajahmu bisa kedip, melotot, dan mangap.</p>':""}`:`<div class="row"><button class="b k" data-a="ffoto" data-v="${Y}">${y("up")}${_e?"Pasang wajah":"Pasang foto"}</button></div>`}`},B=w.chars.slice(0,E.n??1).map(Y=>Y.m),V="";return E.foto&&(V+=k("foto","Foto di dalam stiker")),V+=k("f1","Wajahku",1),(B.includes("f2")||G.f2||E.n==2)&&(V+=k("f2","Wajah ke-2",1)),E.papan&&(V+=`<h2>Tulisan di papan</h2><input type="text" id="papan" maxlength="18" value="${S(w.papan)}">`),w.chars.slice(0,E.n??1).forEach((Y,re)=>{let _e=t[Y.sp];V+=`<h2>${E.n>1?"Tokoh "+(re+1):"Tokoh"}</h2><p class="n" style="margin:0 0 4px">Muka</p><div class="fg sc2">${Object.entries(a).map(([ce,ye])=>`<button class="fc" data-a="m${re}" data-v="${ce}" aria-pressed="${ce==Y.m}"><i style="background-image:url(${ye.u?G[ce]?Qn(ce):"":`f/${ce=="kucing"?"tabby":ce}.webp`})"></i>${ye.n}</button>`).join("")}</div><p class="n" style="margin:10px 0 4px">Warna</p><div class="row sc">${Ve("w"+re,"","Asli",!Y.w)}${Y.m=="kucing"?h.map(ce=>`<button class="sw" data-a="w${re}" data-v="@${ce}" style="background:url(f/bulu_${ce}.webp) center/90px" aria-label="Kucing ${ce}" aria-pressed="${Y.w=="@"+ce}"></button>`).join(""):""}${u.map(ce=>`<button class="sw" data-a="w${re}" data-v="${ce}" style="background:${ce}" aria-label="Warna ${ce}" aria-pressed="${ce==Y.w}"></button>`).join("")}<input type="color" id="cw${re}" data-w="${re}" value="${Y.w?.[0]=="#"?Y.w:"#f79ab4"}" aria-label="Warna bebas"></div><p class="n" style="margin:10px 0 4px">Ekspresi</p><div class="row sc">${Object.entries(c).map(([ce,ye])=>Ve("e"+re,ce,ye.n,ce==(Y.e||"biasa"))).join("")}</div>${gt("gm"+re,"Gemoy",Y.g??a[Y.m].g??.15,0,1.6,.05,`chars.${re}.g:pct`,pt.pct)}<p class="n" style="margin:8px 0 6px">Kostum</p><div class="row sc">${Object.entries(t).map(([ce,ye])=>Ve("sp"+re,ce,ye.n,ce==Y.sp)).join("")}</div>${_e.cols.length?`<div class="row sc" style="margin-top:8px">${_e.cols.map(ce=>`<button class="sw" data-a="col${re}" data-v="${ce}" style="background:${ce}" aria-label="Warna ${ce}" aria-pressed="${ce==Y.col}"></button>`).join("")}<input type="color" id="cc${re}" data-c="${re}" value="${Y.col||_e.cols[0]}" aria-label="Warna lain"></div>`:""}<p class="n" style="margin:8px 0 6px">Aksesori</p><div class="row sc">${Object.entries(i).map(([ce,ye])=>Ve("acc"+re,ce,ye.n,ce==Y.acc)).join("")}</div>`}),V+(E.n??1?`<h2>Saat ganti template</h2><div class="row">${Ve("lock",1,"Tetap pakai tokoh ini",J)}</div>`:"")},teks(){return`<button class="b k" data-a="addcap">${y("plus")}Tambah teks</button><p class="n">Geser teks langsung di pratinjau, atau geser bloknya di garis waktu.</p>`+w.caps.map((E,k)=>{let B=O?.k=="caps"&&O.i==k;return`<div class="li" data-li="caps${k}"><div class="row"><button style="flex:1;text-align:left;min-height:44px;display:flex;align-items:center;gap:8px" data-a="sel" data-k="caps" data-v="${k}"><strong>${S(E.x)||"(kosong)"}</strong><small>${E.a.toFixed(1)}-${E.b.toFixed(1)}d</small></button><button class="ic" data-a="del" data-k="caps" data-v="${k}" aria-label="Hapus teks">${y("x")}</button></div>${B?`<textarea id="cx${k}" data-p="caps.${k}.x">${S(E.x)}</textarea><div class="row sc" style="margin:8px -12px 0;padding-inline:12px">${Object.entries(r).map(([V,Y])=>`<button class="c" data-a="cf" data-v="${V}" aria-pressed="${V==E.f}" style='font-family:${Y[2]};font-weight:${Y[1]}'>${Y[0]}</button>`).join("")}</div><div class="row sc" style="margin:8px -12px 0;padding-inline:12px">${Object.entries({pop:"Muncul",goyang:"Goyang",lompat:"Lompat",denyut:"Denyut",getar:"Getar",ketik:"Ketik",pudar:"Pudar",diam:"Diam"}).map(([V,Y])=>Ve("can",V,Y,V==E.an)).join("")}</div><div class="row" style="margin-top:8px"><input type="color" id="c1${k}" data-p="caps.${k}.c" value="${E.c}" aria-label="Warna huruf"><span>Huruf</span><input type="color" id="c2${k}" data-p="caps.${k}.s" value="${E.s}" aria-label="Warna garis tepi"><span>Tepi</span>${Ve("cgb",1,"Gelembung",E.gb)}</div>${gt("cs"+k,"Ukuran",E.sz,6,34,1,`caps.${k}.sz:n`,pt.n)}${gt("cr"+k,"Miring",E.r||0,-30,30,1,`caps.${k}.r:dg`,pt.dg)}${gt("ca"+k,"Mulai",E.a,0,w.dur-.2,.1,`caps.${k}.a:dt`,pt.dt)}${gt("cb"+k,"Selesai",Math.min(E.b,w.dur),.2,w.dur,.1,`caps.${k}.b:dt`,pt.dt)}`:""}</div>`}).join("")},suara(){let E=["Semua",...new Set(Object.values(xn.S).map(B=>B[1]))],k=(B,V,Y,re)=>{let _e=O?.k==B&&O.i==Y;return`<div class="li" data-li="${B}${Y}"><div class="row"><button style="flex:1;text-align:left;min-height:44px;display:flex;align-items:center;gap:8px" data-a="sel" data-k="${B}" data-v="${Y}"><strong>${S(re)}</strong><small>${V.t.toFixed(2)}d</small></button><button class="ic" data-a="del" data-k="${B}" data-v="${Y}" aria-label="Hapus suara">${y("x")}</button></div>${_e?`${gt("sv"+Y,"Volume",V.v,0,1.5,.05,`${B}.${Y}.v:pct`,pt.pct)}${gt("stt"+Y,"Waktu",V.t,0,w.dur-.1,.05,`${B}.${Y}.t:dt`,pt.dt)}${gt("sp"+Y,"Tinggi suara",V.p||1,.5,2,.05,`${B}.${Y}.p:x`,pt.x)}${B=="clips"?gt("so"+Y,"Potong awal",V.o||0,0,Math.max(.1,Math.min(60,(z[V.id]?.duration||1)-.1)),.1,`${B}.${Y}.o:dt`,pt.dt):""}`:""}</div>`};return`<h2>Lagu</h2><div class="row sc">${["Romantis","Galau","Usil","Joget"].map(B=>Ve("kmus",B,B,B==j)).join("")}</div><div class="row" style="margin-top:8px">${Ve("mus","","Tanpa lagu",!w.mus)}${Object.entries(xn.MU).filter(([B,V])=>V[1]==j||B==w.mus).map(([B,V])=>Ve("mus",B,V[0],B==w.mus)).join("")}</div>${gt("mv","Volume lagu",w.musV,0,1,.05,"musV:pct",pt.pct)}
<h2>Lagu atau suaramu sendiri</h2><p class="n">Mau lagu yang lagi viral? Pilih file lagu, atau video yang ada lagunya. Suaranya langsung diambil.</p><div class="row"><button class="b k" data-a="faud">${y("up")}Ambil dari audio atau video</button>${pe?"":`<button class="b ${be?"h":""}" data-a="mic">${y("mic")}${be?"Berhenti":"Rekam"}</button>`}</div>
<h2>Tambah efek suara</h2><p class="n">Ketuk untuk memasang di posisi garis waktu sekarang.</p><div class="row sc">${E.map(B=>Ve("gfx",B,B,B==ee)).join("")}</div><div class="row" style="margin-top:8px">${Object.entries(xn.S).filter(([,B])=>ee=="Semua"||B[1]==ee).map(([B,V])=>Ve("addfx",B,V[0])).join("")}</div>
<h2>Terpasang</h2>${w.clips.map((B,V)=>k("clips",B,V,B.n)).join("")}${w.sfx.map((B,V)=>[B,V]).sort((B,V)=>B[0].t-V[0].t).map(([B,V])=>k("sfx",B,V,xn.S[B.s][0])).join("")||(w.clips.length?"":'<p class="n">Belum ada efek.</p>')}<p class="n" style="margin-top:18px">Efek: rekaman CC0 dari koleksi ESC-50 (Freesound). Lagu: karya domain publik dan aransemen baru, dimainkan dengan GeneralUser GS.</p>`},latar(){let E=Pe(w);return`<h2>Kualitas gambar</h2><div class="row">${Object.entries(o).map(([k,B])=>Ve("mutu",k,B.n,k==w.mutu)).join("")}</div><h2>Durasi</h2><div class="row">${Ve("d5",1,"Pas WhatsApp, 5 detik",_)}${Ve("d5",0,E.media?"Sampai 10 detik":"Asli, "+E.dur+" detik",!_)}</div>${gt("du","Durasi",w.dur,2,10,.1,"@dur:dt",pt.dt)}<p class="n">${je?"Lewat aplikasi ini, stiker bersuara bisa sampai 10 detik.":w.dur>5?"Lebih dari 5 detik akan dipotong oleh pembuat stiker bawaan WhatsApp. Supaya utuh sampai 10 detik, pakai aplikasi Android studio ini.":"Seluruh adegan muat di batas 5 detik WhatsApp."}</p>`+(E.media?"":`<h2>Latar</h2><div class="row">${Object.entries(s).map(([k,B])=>Ve("bg",k,B.n,k==w.bg)).join("")}</div>${w.bg=="bening"?'<p class="n">Transparan hanya berlaku untuk WebP dan PNG. Di MP4, latarnya menjadi putih.</p>':""}`)+`<h2>Kamera</h2>${gt("zm","Perbesar",w.zoom,.5,2.5,.05,"zoom:x",pt.x)}${E.media?"":gt("yw","Putar",w.yaw,-1.2,1.2,.05,"yaw:dr",k=>Math.round(k*57.3)+"\xB0")}<div class="row"><button class="b" data-a="rcam">Reset kamera</button><button class="b" data-a="rtpl">Reset template</button></div><p class="n">Kamera juga bisa digeser dan dicubit langsung di pratinjau.</p>`}};pt.dr=E=>Math.round(E*57.3)+"\xB0";let Bt=()=>document.querySelectorAll("[data-th]").forEach(E=>{let k=It[E.dataset.th];k&&!E.done&&(E.getContext("2d").drawImage(k,0,0),E.done=1)}),vn=(E,k)=>{let B=E.split("."),V=B.pop();B.reduce((Y,re)=>Y[re],w)[V]=k};n("pn").addEventListener("input",E=>{let k=E.target;if(k.dataset.r){let[B,V]=k.dataset.r.split(":"),Y=+k.value;if(B=="@dur"){K(w,Y),k.nextElementSibling.textContent=pt[V](Y),St();return}if(B[0]=="@"){let[_e,ce]=B.slice(1).split(".");G[_e][ce]=Y,zn(_e);return}vn(B,Y);let re=B.match(/caps\.(\d+)\.(a|b)/);if(re){let _e=w.caps[re[1]];_e.b<_e.a+.2&&(re[2]=="a"?_e.b=Math.min(w.dur,_e.a+.2):_e.a=Math.max(0,_e.b-.2))}k.nextElementSibling.textContent=pt[V](Y),St()}else k.dataset.p?(vn(k.dataset.p,k.value),St(),k.tagName=="TEXTAREA"&&(k.closest(".li").querySelector("strong").textContent=k.value)):k.dataset.w!=null?w.chars[k.dataset.w].w=k.value:k.dataset.c!=null?w.chars[k.dataset.c].col=k.value:k.id=="papan"&&(w.papan=k.value.toUpperCase())}),n("pn").addEventListener("change",E=>{E.target.id=="du"?(_=w.dur<=5,I=Math.min(I,w.dur-.05),oe(),N=null,ze(),Ut()):E.target.dataset.r?.[0]=="@"?d():E.target.matches("input,textarea")&&ze()});let Fn=E=>(D&&G.f1&&!E.chars.slice(0,2).some(k=>k.m=="f1")&&(E.chars[0].m="f1"),E);n("pn").addEventListener("click",async E=>{let k=E.target.closest("[data-a]");if(!k)return;let B=k.dataset.a,V=k.dataset.v,Y=k.dataset.k,re=O?.k=="caps"?w.caps[O.i]:null,_e;if(B=="kat")return R=V,it();if(B=="gfx")return ee=V,Ut();if(B=="d5")return _=V=="1",_?Le(w):Pe(w).media||K(w,Pe(w).dur),I=0,oe(),N=null,ze(),Ut();if(B=="pq"){let[ce,ye]=V.split(":");return G[ce].q=ye,zn(ce),Ut()}if(B=="kmus")return j=V,Ut();if(B=="mutu")return Q=w.mutu=V,ze(),Ut();if(B=="utama")return D=!D,D&&Fn(w),ze(),d(),Ut();if(B=="acakt"){let ce=Se=>{let xe=Object.keys(Se).filter(Ie=>!a[Ie]?.u||G[Ie]);return xe[Math.floor(Math.random()*xe.length)]},ye=Pe(w);w.chars.slice(0,ye.n??1).forEach(Se=>{Se.m=ce(a),Se.w=Math.random()<.35?u[Math.floor(Math.random()*u.length)]:Se.m=="kucing"?"@"+h[Math.floor(Math.random()*5)]:"",Se.e=ce(c),delete Se.g,Math.random()<.5?(Se.sp=ce(t),Se.col=t[Se.sp].cols[0]||""):Se.sp="polos",Se.acc=Math.random()<.5?ce(i):"polos"}),ze();return}if(B=="tpl"||B=="acak"){ci(B=="tpl"?V:si[Math.floor(Math.random()*(si.length-1))].id),document.querySelectorAll(".t").forEach(ce=>ce.setAttribute("aria-pressed",ce.dataset.v==w.tpl)),w.tpl=="media"&&(A="tokoh",nt(),it());return}if(_e=B.match(/^(sp|col|acc|m|w|e)(\d)$/)){let ce=w.chars[_e[2]];ce[_e[1]]=V,_e[1]=="sp"&&(ce.col=t[V].cols[0]||""),_e[1]=="m"&&(ce.w="",delete ce.g),_e[1]=="m"&&a[V].u&&!G[V]&&me("Pasang "+a[V].n.toLowerCase()+" dulu di atas")}else if(B=="lock")J=!J;else if(B=="bg")w.bg=V;else if(B=="fit")w.fit=V;else if(B=="gerak")w.gerak=w.gerak?0:1;else if(B=="mus")w.mus=V,V&&!w.musV&&(w.musV=.6),!T&&V&&(T=!0,F(),Je());else if(B=="addfx"){let ce={s:V,t:Math.round(Math.min(Ee(),w.dur-.1)*20)/20,v:.85};w.sfx.push(ce),O={k:"sfx",i:w.sfx.length-1},ct(V),me(xn.S[V][0]+" dipasang di "+ce.t.toFixed(1)+" detik")}else if(B=="addcap"){let ce=Math.min(Ee(),w.dur-1);w.caps.push({x:"teks baru",a:Math.round(ce*10)/10,b:w.dur,px:.5,py:.12,sz:9,f:"polos",c:"#111111",s:"#ffffff",an:"diam",r:0}),O={k:"caps",i:w.caps.length-1},Ne(ce+.35)}else if(B=="sel"){let ce=+V;if(O?.k==Y&&O.i==ce)O=null;else{O={k:Y,i:ce};let ye=w[Y][ce];Y=="caps"&&(Ee()<ye.a||Ee()>=ye.b)&&Ne(ye.a+.35),Y=="sfx"&&ct(ye.s)}return St(),Ut()}else if(B=="del")w[Y].splice(+V,1),O=null;else if(B=="cf")re.f=V;else if(B=="can")re.an=V;else if(B=="cgb")re.gb=!re.gb;else if(B=="rcam")Object.assign(w,{zoom:1,yaw:0,mx:0,my:0});else if(B=="rtpl")ci(w.tpl);else if(B=="ffoto")return Ln=V,n("fFoto").click();if(B=="fmed")return n("fMed").click();if(B=="faud")return F(),n("fAud").click();if(B=="xfoto")delete G[V],V=="f1"&&(D=!1),zn(V),d();else if(B=="mic")return fe();ze(),Ut()});let Ut=()=>{let E=n("pn").scrollTop,k=[...document.querySelectorAll(".sc,.sc2")].map(B=>B.scrollLeft);it(),n("pn").scrollTop=E,document.querySelectorAll(".sc,.sc2").forEach((B,V)=>B.scrollLeft=k[V]||0)},hi=E=>new Promise((k,B)=>{let V=new Image;V.onload=()=>k(V),V.onerror=()=>B(Error("gambar")),V.src=E}),Qn=E=>vt.faceTex[E].image.toDataURL("image/jpeg",.7),Ln="foto",Bn=document.createElement("canvas");Bn.width=Bn.height=512;let In=(E,k,B)=>{let V=B.im,Y=Math.max(k/V.width,k/V.height)*B.z;E.save(),E.fillStyle="#888",E.fillRect(0,0,k,k),E.translate(k/2+B.x*k,k/2+B.y*k),E.rotate(B.r*Math.PI/180),E.drawImage(V,-V.width*Y/2,-V.height*Y/2,V.width*Y,V.height*Y),E.restore()},H=null;n("pn").addEventListener("pointerdown",E=>{let k=E.target.dataset?.ed;k&&(E.target.setPointerCapture(E.pointerId),H={k,x:E.clientX,y:E.clientY,w:E.target.clientWidth,p:{...G[k]}})}),n("pn").addEventListener("pointermove",E=>{H&&(G[H.k].x=m(H.p.x+(E.clientX-H.x)/H.w,-1.5,1.5),G[H.k].y=m(H.p.y+(E.clientY-H.y)/H.w,-1.5,1.5),zn(H.k))});for(let E of["pointerup","pointercancel"])n("pn").addEventListener(E,()=>{H&&(H=null,d())});n("fFoto").onchange=async E=>{let k=E.target.files[0],B=Ln;if(E.target.value="",!!k)try{let V=URL.createObjectURL(k),Y=await hi(V),re=document.createElement("canvas"),_e=Math.min(1,720/Math.max(Y.naturalWidth,Y.naturalHeight));re.width=Math.round(Y.naturalWidth*_e),re.height=Math.round(Y.naturalHeight*_e),re.getContext("2d").drawImage(Y,0,0,re.width,re.height),URL.revokeObjectURL(V),G[B]={q:G[B]?.q||"",im:re,u:re.toDataURL("image/jpeg",.82),x:0,y:0,z:1,r:0},zn(B),B!="foto"&&Pe(w).n!==0&&!w.chars.slice(0,Pe(w).n??1).some(ce=>ce.m==B)&&(w.chars[B=="f2"&&Pe(w).n==2?1:0].m=B,ze()),A="tokoh",nt(),it(),n("pn").scrollTop=0,d(),me(B=="foto"?"Foto terpasang":"Wajah terpasang, tinggal dipaskan")}catch(V){console.error(V),me("Foto ini tidak bisa dibuka. Coba JPG atau PNG.")}},n("pf").onclick=()=>{Ln=n("pf").dataset.k,n("fFoto").click()};let he=()=>{let E=Pe(w),k=w.chars.slice(0,E.n??1).map(V=>V.m),B=E.foto&&!G.foto?"foto":k.includes("f1")&&!G.f1?"f1":k.includes("f2")&&!G.f2?"f2":"";n("pf").hidden=!B,n("pf").dataset.k=B,n("pf").textContent=B=="foto"?"Pasang fotomu":B=="f1"?"Pasang wajahmu":"Pasang wajah ke-2"};n("fMed").onchange=async E=>{let k=E.target.files[0];if(E.target.value="",!k)return;let B=URL.createObjectURL(k);try{if(k.type.startsWith("video")){let V=document.createElement("video");V.muted=!0,V.playsInline=!0,V.preload="auto",V.src=B,await new Promise((Y,re)=>{V.onloadeddata=Y,V.onerror=re,setTimeout(re,15e3)}),vt.setMedia(V),w.dur=Math.round(m(V.duration||5,1,_?Qe:10)*10)/10,_&&V.duration>Qe+.3&&setTimeout(()=>me("Diambil 5 detik pertama, sesuai batas WhatsApp"),2700),w.caps.forEach(Y=>Y.b=Math.min(Y.b,w.dur)),w.mus="",F();try{let Y=await l.decodeAudioData(await k.arrayBuffer());z.asli=Y,w.clips=w.clips.filter(re=>re.id!="asli"),w.clips.push({id:"asli",n:"Suara asli",t:0,v:1,p:1})}catch{me("Video terpasang, tapi suaranya tidak terbaca")}}else vt.setMedia(await hi(B));Ce=k.name,I=0,ze(),Ut()}catch{me("File ini tidak bisa dibuka. Coba MP4, JPG, atau PNG.")}};async function ue(E,k){let B=await F().decodeAudioData(E),V="k"+Date.now();z[V]=B,w.clips.push({id:V,n:k,t:0,v:1,p:1,o:0}),O={k:"clips",i:w.clips.length-1},T||(T=!0,Je()),ze(),Ut()}n("fAud").onchange=async E=>{let k=E.target.files[0];if(E.target.value="",!!k)try{await ue(await k.arrayBuffer(),k.name.replace(/\.\w+$/,"").slice(0,18)),me("Audio terpasang")}catch{me("Audio ini tidak terbaca. Coba MP3, M4A, atau WAV.")}};async function fe(){if(be){be.stop();return}try{let E=await navigator.mediaDevices.getUserMedia({audio:!0}),k=new MediaRecorder(E),B=[];oe(),k.ondataavailable=V=>B.push(V.data),k.onstop=async()=>{E.getTracks().forEach(V=>V.stop()),be=null,clearTimeout(k.tm);try{await ue(await new Blob(B,{type:k.mimeType}).arrayBuffer(),"Rekaman")}catch{me("Rekaman kosong, coba lagi")}Ut()},k.start(),be=k,k.tm=setTimeout(()=>be&&be.stop(),1e4),Ut(),me("Merekam, maksimal 10 detik")}catch{pe=!0,Ut(),me("Mikrofon tidak tersedia di sini. Rekam di perekam HP, lalu unggah audionya.")}}let le=n("dlg"),Xe={},Ue=null,rt=null,je=self.StikerApp||null,ut=async E=>{let k=new Uint8Array(await E.arrayBuffer()),B="";for(let V=0;V<k.length;V+=8190)B+=btoa(String.fromCharCode(...k.subarray(V,V+8190)));return B},ft=self.claude;ft?.use&&ft.use("downloads").then(E=>rt=E).catch(()=>{}),n("save").onclick=()=>{ie||(le.innerHTML=`<h2>Simpan stiker</h2><p class="n" style="margin:0 0 6px">Kualitas gambar</p><div class="row" style="margin-bottom:14px">${Object.entries(o).map(([E,k])=>`<button class="c" style="${E==w.mutu?"":"background:var(--pink2)"}" data-q="${E}" aria-pressed="${E==w.mutu}">${k.n}</button>`).join("")}</div><p class="n" style="margin:0 0 6px">Durasi</p><div class="row" style="margin-bottom:14px">${[[1,"5 detik"],[0,Pe(w).media?"Sampai 10 detik":"Asli, "+Pe(w).dur+" detik"]].map(([E,k])=>`<button class="c" style="${_==!!E?"":"background:var(--pink2)"}" data-d="${E}" aria-pressed="${_==!!E}">${k}</button>`).join("")}</div><p class="n" style="margin:-6px 0 14px">${je?"Lewat aplikasi ini, stiker bersuara bisa sampai 10 detik.":w.dur>5?`WhatsApp bawaan akan memotongnya jadi 5 detik. Supaya utuh, pakai <a href="${Be}">aplikasi Android studio ini</a>.`:"Muat penuh di pembuat stiker bawaan WhatsApp."}</p><div class="op">${je?'<button class="b h" data-s="wa">Tambah ke WhatsApp<small>bersuara</small></button><button class="b" data-s="paket">Paket stikerku<small>lihat, kirim, hapus</small></button>':""}<button class="b ${je?"":"h"}" data-s="mp4">MP4 bersuara<small>${je?"video ke galeri":"untuk stiker WhatsApp"}</small></button><button class="b" data-s="webp">WebP bergerak<small>tanpa suara, di bawah 500 KB</small></button><button class="b" data-s="png">PNG diam<small>gambar pada posisi sekarang</small></button><button class="b" data-s="x" style="justify-content:center;background:none">Tutup</button></div>`,le.open||le.showModal())},le.addEventListener("cancel",()=>{Xe.stop=!0}),le.onclick=async E=>{let k=E.target.closest("[data-d]")?.dataset.d;if(k)return _=k=="1",_?Le(w):Pe(w).media||K(w,Pe(w).dur),I=0,oe(),N=null,ze(),A=="latar"&&it(),n("save").onclick();let B=E.target.closest("[data-q]")?.dataset.q;if(B){Q=w.mutu=B,ze(),A=="latar"&&it(),le.querySelectorAll("[data-q]").forEach(Y=>{Y.setAttribute("aria-pressed",Y.dataset.q==B),Y.style.cssText=Y.dataset.q==B?"":"background:var(--pink2)"});return}let V=E.target.closest("[data-s]")?.dataset.s;if(V){if(V=="x"){Xe.stop=!0,le.close();return}if(V=="get")return Dt();if(V=="kirim")return ei();if(V=="paket")return bn();if(V=="kirimwa")return en(E.target.closest("[data-p]")?.dataset.p);if(V=="buang"){let Y=E.target.closest("[data-f]");return je.hapus(Y.dataset.p,Y.dataset.f),bn()}if(V=="wa")return zt();if(V=="back")return n("save").onclick();dt(V)}};async function dt(E){let k=Ee(),B=Pe(w),V=g(w);ie=!0,oe(),Xe={};let Y=Xe;le.innerHTML='<h2>Merender stiker</h2><div class="pg"><div id="pg"></div></div><p class="n" id="pt">Biarkan halaman ini tetap terbuka.</p><button class="b" data-s="x">Batal</button>';let re=_e=>{let ce=n("pg");ce&&(ce.style.width=_e*100+"%")};try{if(await $(),await document.fonts?.ready,E=="mp4"){let ye=await xn.mix(V,z);Ue=await cs.mp4(V,B,ye,re,Y)}else E=="webp"?Ue=await cs.webp(V,B,re,Y):Ue=await cs.png(V,B,k);if(Y.stop)throw Error("batal");Ue.name="stiker-"+(E=="mp4","")+B.nm.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+"."+Ue.ext,Ue.url&&URL.revokeObjectURL(Ue.url),Ue.url=URL.createObjectURL(Ue.blob);let _e=E=="mp4",ce=Ue.blob.size/1024;le.innerHTML=`<h2>Stiker siap</h2>${_e?`<video src="${Ue.url}" controls playsinline loop></video>`:`<img src="${Ue.url}" alt="Hasil stiker">`}<button class="b h" style="width:100%" data-s="get">Simpan (${ce>1024?(ce/1024).toFixed(1)+" MB":Math.round(ce)+" KB"})</button>${yt()?'<button class="b k" style="width:100%;margin-top:8px" data-s="kirim">Bagikan ke WhatsApp atau aplikasi lain</button>':""}<p class="n" id="gm">${Ue.ext=="webm"?"Browser ini hanya bisa membuat WebM. Buka studio di Chrome atau Safari terbaru untuk MP4.":Ue.kind=="opus"?"Suara di file ini memakai format Opus. Kalau di WhatsApp tidak berbunyi, buka studio lewat Chrome di Android atau Safari di iPhone.":""}</p>${_e&&V.dur>5?`<p class="n">Stiker ini ${V.dur} detik. Di pembuat stiker bawaan WhatsApp hanya 5 detik pertama yang terpakai. Supaya utuh, buat stikernya lewat <a href="${Be}">aplikasi Android studio ini</a>.</p>`:_e?"<ol><li>Pastikan videonya ada di galeri. Di iPhone, pilih Simpan Video.</li><li>Di WhatsApp, buka chat, buka panel stiker, lalu pilih Buat stiker.</li><li>Pilih video ini, ketuk ikon audio, lalu pakai suara asli video.</li><li>Kirim. Penerima mengetuk ikon speaker untuk mendengarnya.</li></ol>":E=="webp"?'<p class="n">WebP dipasang lewat aplikasi pembuat paket stiker. Untuk stiker bersuara, pakai MP4.</p>':""}<button class="b" data-s="back">Format lain</button>`}catch(_e){_e.message=="batal"||Y.stop||(console.error(_e),le.innerHTML=`<h2>Belum berhasil</h2><p class="n">${S(_e.message||_e)}</p><button class="b k" data-s="back">Coba format lain</button>`)}ie=!1,ve=0,I=k,we()}let Rt="";self.hasilWA=(E,k)=>{let B=n("gm"),V=E=="ok"?"Paket sudah ada di WhatsApp. Buka panel stiker untuk memakainya.":k?"WhatsApp menolak paketnya: "+k:"Belum jadi ditambahkan. Ketuk Buka WhatsApp untuk mencoba lagi.";B&&le.open?B.textContent=V:me(V)};async function zt(){let E=Pe(w),k=g(w);k.dur=Math.min(9.9,k.dur),ie=!0,oe(),Xe={};let B=Xe,V=Ee();le.innerHTML='<h2>Membuat stiker</h2><div class="pg"><div id="pg"></div></div><p class="n">Biarkan aplikasi tetap terbuka.</p><button class="b" data-s="x">Batal</button>';let Y=re=>{let _e=n("pg");_e&&(_e.style.width=re*100+"%")};try{await $();let re=await cs.webp(k,E,xe=>Y(xe*.9),B,48e4),_e=await xn.mix(k,z),ce=await cs.opus(_e),ye=await cs.ikon(k,E,(E.th||k.dur/2)/(k.w||1));if(B.stop)throw Error("batal");Y(1);let Se=JSON.parse(je.tambah(E.nm,await ut(re.blob),await ut(ce.blob),await ut(ye)));if(Se.galat)throw Error(Se.galat);Rt=Se.paket,Ue?.url&&URL.revokeObjectURL(Ue.url),Ue={blob:re.blob,ext:"webp",url:URL.createObjectURL(re.blob)},le.innerHTML=`<h2>Stiker masuk paket</h2><img src="${Ue.url}" alt="Hasil stiker"><button class="b h" style="width:100%" data-s="kirimwa">Buka WhatsApp</button><p class="n" id="gm">Setujui penambahan paket di WhatsApp. Suaranya diputar saat stikernya diketuk.</p><div class="row"><button class="b" style="background:var(--pink2)" data-s="paket">Paket stikerku</button><button class="b" data-s="x">Tutup</button></div>`,en(Se.paket)}catch(re){re.message=="batal"||B.stop||(console.error(re),le.innerHTML=`<h2>Belum berhasil</h2><p class="n">${S(re.message||re)}</p><button class="b k" data-s="back">Kembali</button>`)}ie=!1,ve=0,I=V,we()}let Ct=()=>new File([Ue.blob],Ue.name,{type:Ue.blob.type}),yt=()=>{if(je)return!0;try{return!self.claude&&!!navigator.canShare?.({files:[Ct()]})}catch{return!1}};async function ei(){if(je){let E=je.bagikan(Ue.name,Ue.blob.type,await ut(Ue.blob));E!="ok"&&(n("gm").textContent="Belum bisa dibagikan: "+E);return}try{await navigator.share({files:[Ct()]})}catch(E){E.name!="AbortError"&&(n("gm").textContent="Belum bisa dibagikan dari browser ini. Simpan dulu, lalu kirim dari galeri.")}}async function Dt(){let E=n("gm");if(je){try{let k=je.unduh(Ue.name,Ue.blob.type,await ut(Ue.blob));E.textContent=k=="ok"?"Tersimpan di galeri, folder Studio Stiker.":"Belum bisa menyimpan: "+k}catch(k){E.textContent="Belum bisa menyimpan: "+k.message}return}if(!rt){let k=document.createElement("a");k.href=Ue.url,k.download=Ue.name,k.click(),E.textContent="Tersimpan di folder unduhan. Di iPhone, tekan Bagikan lalu Simpan Video supaya masuk galeri.";return}try{await rt.save({filename:Ue.name,data:Ue.blob}),E.textContent="Tersimpan sebagai "+Ue.name}catch(k){E.textContent=k?.code=="declined"?"Penyimpanan dibatalkan. Ketuk lagi kalau mau menyimpan.":k?.code=="rate_limited"?"Tunggu sebentar, lalu ketuk lagi.":k?.code=="host_unavailable"?"Aplikasi ini belum bisa menyimpan file. Buka studio ini lewat browser di HP, lalu simpan dari sana.":"Belum bisa menyimpan di sini. Coba buka studio ini lewat browser."}}let mn=[],Ei=!1,b=new Image;b.src="t.webp";let f=(E,k)=>E.foto&&G.foto||k.chars.slice(0,E.n??1).some(B=>a[B.m].u&&G[B.m])||D&&G.f1&&(E.n??1);async function M(){Ei=!0,await b.decode?.().catch(()=>{});let E=document.createElement("canvas");E.width=E.height=240;let k=b.naturalWidth>100;for(let B of mn){let V=Fn(ke(B.id));if(B.q=!k||f(B,V),!B.q){let Y=si.indexOf(B),re=document.createElement("canvas");re.width=re.height=200,re.getContext("2d").drawImage(b,Y%8*200,Math.floor(Y/8)*200,200,200,0,0,200,200),U(B,re)}}for(mn=mn.filter(B=>B.q);mn.length;){if(ie||Re){await new Promise(re=>setTimeout(re,12));continue}let B=mn.shift(),V=document.createElement("canvas");V.width=V.height=200;let Y=V.getContext("2d");Re=!0;try{await vt.shot({...Fn(ke(B.id)),mutu:"sedang"},B,B.th,E),Y.drawImage(E,0,0,200,200)}catch(re){console.error(re)}Re=!1,Fe="",U(B,V),await new Promise(re=>setTimeout(re,20))}Ei=!1}let U=(E,k)=>{It[E.id]=k;let B=document.querySelector(`[data-th="${E.id}"]`);B&&(B.done=0,Bt())},X=0;async function $(E){let k=new Set(w.caps.map(Y=>Y.f)),B={meme:"Anton",komik:"Luckiest+Guy",tangan:"Gaegu:wght@700",gelembung:"Rubik+Bubbles",ketik:"Courier+Prime:wght@700"},V=Object.keys(B).filter(Y=>(E||k.has(Y))&&!$[Y]);if(V.length)for(let Y of V){$[Y]=1;let re=document.createElement("link");re.rel="stylesheet",re.href="https://fonts.googleapis.com/css2?family="+B[Y]+"&display=swap",document.head.append(re),await new Promise(ce=>{re.onload=re.onerror=ce,setTimeout(ce,4e3)});let _e=r[Y];await document.fonts?.load(`${_e[1]} 40px ${_e[2]}`).catch(()=>{}),Ze++}}async function ae(E){let k=E?.st,B={};try{B=JSON.parse(localStorage.getItem(C))||{}}catch{}J=!!B.lock,Q=o[B.mutu]?B.mutu:"sedang",D=!!B.utama,_=self.StikerApp?!1:B.pas5!==!1,k=k||B.st,w=k&&si.some(V=>V.id==k.tpl)?{...ke(k.tpl),...k}:ke("jepret"),Le(w),w.clips=(w.clips||[]).filter(V=>z[V.id]),w.sfx=w.sfx.filter(V=>xn.S[V.s]),w.chars.forEach(V=>{t[V.sp]||(V.sp="polos"),p(V)}),s[w.bg]||(w.bg="putih"),o[w.mutu]||(w.mutu=Q),j=xn.MU[w.mus]?.[1]||j,nt(),it(),Je(),ze();try{vt.init(),await vt.load(w)}catch(V){throw n("wr").innerHTML='<p style="padding:20px;background:#fff;border-radius:12px">Gambar belum bisa dimuat. Muat ulang halaman, atau buka lewat Chrome atau Safari terbaru.</p>',V}for(let V of["foto","f1","f2"]){let Y=B.ph?.[V];if(Y?.u)try{let re=await hi(Y.u);G[V]={...Y,im:re}}catch{}}for(let V in G)zn(V);it(),$(),qe=!0,requestAnimationFrame(lt),d()}self.claude?.hot?.snapshot?.(()=>({st:{...w,clips:[]}})),self.claude?.hot?.ready?self.claude.hot.ready(ae):ae(self.claude?.hot?.data),addEventListener("keydown",E=>{E.target.matches("input,textarea")||le.open||(E.code=="Space"&&E.target==document.body&&(E.preventDefault(),n("pl").click()),(E.ctrlKey||E.metaKey)&&E.key=="z"&&(E.preventDefault(),n(E.shiftKey?"redo":"undo").click()))}),self.__st={get st(){return w},clips:z,ph:G}}

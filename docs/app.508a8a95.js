var Tu=0,ac=1,Eu=2;var Nh=0,Oh=1,Au=2,yi=3,Oi=0,Rn=1,_i=2;var Ui=0,Ps=1,ra=2,oc=3,lc=4,Cu=5,Xi=100,Ru=101,Pu=102,cc=103,hc=104,Lu=200,ku=201,Iu=202,Uu=203,zo=204,Vo=205,Du=206,Nu=207,Ou=208,Fu=209,Bu=210,zu=211,Vu=212,Gu=213,Hu=214,Wu=0,Xu=1,qu=2,aa=3,$u=4,Yu=5,ju=6,Zu=7,Rl=0,Ju=1,Ku=2,Di=0,Qu=1,ef=2,tf=3,nf=4,sf=5,rf=6;var Fh=300,Is=301,Us=302,Go=303,Ho=304,Ba=306,Zn=1e3,Yn=1001,Wo=1002,dn=1003,uc=1004;var so=1005;var Fn=1006,af=1007;var lr=1008;var Ni=1009,of=1010,lf=1011,Pl=1012,Bh=1013,ki=1014,Ii=1015,cr=1016,zh=1017,Vh=1018,$i=1020,cf=1021,jn=1023,hf=1024,uf=1025,Yi=1026,Ds=1027,ff=1028,Gh=1029,df=1030,Hh=1031,Wh=1033,ro=33776,ao=33777,oo=33778,lo=33779,fc=35840,dc=35841,pc=35842,mc=35843,Xh=36196,gc=37492,yc=37496,_c=37808,xc=37809,vc=37810,bc=37811,Mc=37812,Sc=37813,wc=37814,Tc=37815,Ec=37816,Ac=37817,Cc=37818,Rc=37819,Pc=37820,Lc=37821,co=36492,kc=36494,Ic=36495,pf=36283,Uc=36284,Dc=36285,Nc=36286;var oa=2300,la=2301,ho=2302,Oc=2400,Fc=2401,Bc=2402;var qh=3e3,ji=3001,mf=3200,gf=3201,Ll=0,yf=1,Bn="",qt="srgb",vi="srgb-linear",kl="display-p3",za="display-p3-linear",ca="linear",Bt="srgb",ha="rec709",ua="p3";var cs=7680;var zc=519,_f=512,xf=513,vf=514,$h=515,bf=516,Mf=517,Sf=518,wf=519,Vc=35044;var Gc="300 es",Xo=1035,xi=2e3,fa=2001,Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,qo=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function ln(n,e,t){return Math.max(e,Math.min(t,n))}function Tf(n,e){return(n%e+e)%e}function fo(n,e,t){return(1-t)*n+t*e}function Hc(n){return(n&n-1)===0&&n!==0}function $o(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class n{constructor(e,t,i,s,r,a,o,c,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,u)}set(e,t,i,s,r,a,o,c,u){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],u=i[1],f=i[4],m=i[7],g=i[2],x=i[5],w=i[8],C=s[0],_=s[3],y=s[6],S=s[1],A=s[4],L=s[7],O=s[2],B=s[5],z=s[8];return r[0]=a*C+o*S+c*O,r[3]=a*_+o*A+c*B,r[6]=a*y+o*L+c*z,r[1]=u*C+f*S+m*O,r[4]=u*_+f*A+m*B,r[7]=u*y+f*L+m*z,r[2]=g*C+x*S+w*O,r[5]=g*_+x*A+w*B,r[8]=g*y+x*L+w*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8];return t*a*f-t*o*u-i*r*f+i*o*c+s*r*u-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8],m=f*a-o*u,g=o*c-f*r,x=u*r-a*c,w=t*m+i*g+s*x;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=m*C,e[1]=(s*u-f*i)*C,e[2]=(o*i-s*a)*C,e[3]=g*C,e[4]=(f*t-s*c)*C,e[5]=(s*r-o*t)*C,e[6]=x*C,e[7]=(i*c-u*t)*C,e[8]=(a*t-i*r)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*a+u*o)+a+e,-s*u,s*c,-s*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(po.makeScale(e,t)),this}rotate(e){return this.premultiply(po.makeRotation(-e)),this}translate(e,t){return this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},po=new vt;function Yh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ef(){let n=hr("canvas");return n.style.display="block",n}var Wc={};function ir(n){n in Wc||(Wc[n]=!0,console.warn(n))}var Xc=new vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qc=new vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),kr={[vi]:{transfer:ca,primaries:ha,toReference:n=>n,fromReference:n=>n},[qt]:{transfer:Bt,primaries:ha,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[za]:{transfer:ca,primaries:ua,toReference:n=>n.applyMatrix3(qc),fromReference:n=>n.applyMatrix3(Xc)},[kl]:{transfer:Bt,primaries:ua,toReference:n=>n.convertSRGBToLinear().applyMatrix3(qc),fromReference:n=>n.applyMatrix3(Xc).convertLinearToSRGB()}},Af=new Set([vi,za]),kt={enabled:!0,_workingColorSpace:vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Af.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=kr[e].toReference,s=kr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return kr[n].primaries},getTransfer:function(n){return n===Bn?ca:kr[n].transfer}};function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hs,da=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hs===void 0&&(hs=hr("canvas")),hs.width=e.width,hs.height=e.height;let i=hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cf=0,pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Gs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(go(s[a].image)):r.push(go(s[a]))}else r=go(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function go(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?da.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rf=0,kn=class n extends Fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yn,s=Yn,r=Fn,a=lr,o=jn,c=Ni,u=n.DEFAULT_ANISOTROPY,f=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Gs(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(ir("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===ji?qt:Bn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ir("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===qt?ji:qh}set encoding(e){ir("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ji?qt:Bn}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Fh;kn.DEFAULT_ANISOTROPY=1;var $t=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,u=c[0],f=c[4],m=c[8],g=c[1],x=c[5],w=c[9],C=c[2],_=c[6],y=c[10];if(Math.abs(f-g)<.01&&Math.abs(m-C)<.01&&Math.abs(w-_)<.01){if(Math.abs(f+g)<.1&&Math.abs(m+C)<.1&&Math.abs(w+_)<.1&&Math.abs(u+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(u+1)/2,L=(x+1)/2,O=(y+1)/2,B=(f+g)/4,z=(m+C)/4,K=(w+_)/4;return A>L&&A>O?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=B/i,r=z/i):L>O?L<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(L),i=B/s,r=K/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=z/r,s=K/r),this.set(i,s,r,t),this}let S=Math.sqrt((_-w)*(_-w)+(m-C)*(m-C)+(g-f)*(g-f));return Math.abs(S)<.001&&(S=1),this.x=(_-w)/S,this.y=(m-C)/S,this.z=(g-f)/S,this.w=Math.acos((u+x+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends Fi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(ir("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ji?qt:Bn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new kn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Yo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ma=class extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jo=class extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],u=i[s+1],f=i[s+2],m=i[s+3],g=r[a+0],x=r[a+1],w=r[a+2],C=r[a+3];if(o===0){e[t+0]=c,e[t+1]=u,e[t+2]=f,e[t+3]=m;return}if(o===1){e[t+0]=g,e[t+1]=x,e[t+2]=w,e[t+3]=C;return}if(m!==C||c!==g||u!==x||f!==w){let _=1-o,y=c*g+u*x+f*w+m*C,S=y>=0?1:-1,A=1-y*y;if(A>Number.EPSILON){let O=Math.sqrt(A),B=Math.atan2(O,y*S);_=Math.sin(_*B)/O,o=Math.sin(o*B)/O}let L=o*S;if(c=c*_+g*L,u=u*_+x*L,f=f*_+w*L,m=m*_+C*L,_===1-o){let O=1/Math.sqrt(c*c+u*u+f*f+m*m);c*=O,u*=O,f*=O,m*=O}}e[t]=c,e[t+1]=u,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],u=i[s+2],f=i[s+3],m=r[a],g=r[a+1],x=r[a+2],w=r[a+3];return e[t]=o*w+f*m+c*x-u*g,e[t+1]=c*w+f*g+u*m-o*x,e[t+2]=u*w+f*x+o*g-c*m,e[t+3]=f*w-o*m-c*g-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(i/2),f=o(s/2),m=o(r/2),g=c(i/2),x=c(s/2),w=c(r/2);switch(a){case"XYZ":this._x=g*f*m+u*x*w,this._y=u*x*m-g*f*w,this._z=u*f*w+g*x*m,this._w=u*f*m-g*x*w;break;case"YXZ":this._x=g*f*m+u*x*w,this._y=u*x*m-g*f*w,this._z=u*f*w-g*x*m,this._w=u*f*m+g*x*w;break;case"ZXY":this._x=g*f*m-u*x*w,this._y=u*x*m+g*f*w,this._z=u*f*w+g*x*m,this._w=u*f*m-g*x*w;break;case"ZYX":this._x=g*f*m-u*x*w,this._y=u*x*m+g*f*w,this._z=u*f*w-g*x*m,this._w=u*f*m+g*x*w;break;case"YZX":this._x=g*f*m+u*x*w,this._y=u*x*m+g*f*w,this._z=u*f*w-g*x*m,this._w=u*f*m-g*x*w;break;case"XZY":this._x=g*f*m-u*x*w,this._y=u*x*m-g*f*w,this._z=u*f*w+g*x*m,this._w=u*f*m+g*x*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],u=t[2],f=t[6],m=t[10],g=i+o+m;if(g>0){let x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(f-c)*x,this._y=(r-u)*x,this._z=(a-s)*x}else if(i>o&&i>m){let x=2*Math.sqrt(1+i-o-m);this._w=(f-c)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+u)/x}else if(o>m){let x=2*Math.sqrt(1+o-i-m);this._w=(r-u)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(c+f)/x}else{let x=2*Math.sqrt(1+m-i-o);this._w=(a-s)/x,this._x=(r+u)/x,this._y=(c+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,u=t._z,f=t._w;return this._x=i*f+a*o+s*u-r*c,this._y=s*f+a*c+r*o-i*u,this._z=r*f+a*u+i*c-s*o,this._w=a*f-i*o-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let x=1-t;return this._w=x*a+t*this._w,this._x=x*i+t*this._x,this._y=x*s+t*this._y,this._z=x*r+t*this._z,this.normalize(),this}let u=Math.sqrt(c),f=Math.atan2(u,o),m=Math.sin((1-t)*f)/u,g=Math.sin(t*f)/u;return this._w=a*m+this._w*g,this._x=i*m+this._x*g,this._y=s*m+this._y*g,this._z=r*m+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},te=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,u=2*(a*s-o*i),f=2*(o*t-r*s),m=2*(r*i-a*t);return this.x=t+c*u+a*m-o*f,this.y=i+c*f+o*u-r*m,this.z=s+c*m+r*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new te,$c=new Bi,Mi=class{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),Ur.subVectors(this.max,Js),us.subVectors(e.a,Js),fs.subVectors(e.b,Js),ds.subVectors(e.c,Js),Ai.subVectors(fs,us),Ci.subVectors(ds,fs),zi.subVectors(us,ds);let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-zi.z,zi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,zi.z,0,-zi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-zi.y,zi.x,0];return!_o(t,us,fs,ds,Ur)||(t=[1,0,0,0,1,0,0,0,1],!_o(t,us,fs,ds,Ur))?!1:(Dr.crossVectors(Ai,Ci),t=[Dr.x,Dr.y,Dr.z],_o(t,us,fs,ds,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fi=[new te,new te,new te,new te,new te,new te,new te,new te],Wn=new te,Ir=new Mi,us=new te,fs=new te,ds=new te,Ai=new te,Ci=new te,zi=new te,Js=new te,Ur=new te,Dr=new te,Vi=new te;function _o(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Vi.fromArray(n,r);let o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=e.dot(Vi),u=t.dot(Vi),f=i.dot(Vi);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>o)return!1}return!0}var Pf=new Mi,Ks=new te,xo=new te,Zi=class{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ks,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(xo)),this.expandByPoint(Ks.copy(e.center).sub(xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new te,vo=new te,Nr=new te,Ri=new te,bo=new te,Or=new te,Mo=new te,Zo=class{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vo.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Nr),o=Ri.dot(this.direction),c=-Ri.dot(Nr),u=Ri.lengthSq(),f=Math.abs(1-a*a),m,g,x,w;if(f>0)if(m=a*c-o,g=a*o-c,w=r*f,m>=0)if(g>=-w)if(g<=w){let C=1/f;m*=C,g*=C,x=m*(m+a*g+2*o)+g*(a*m+g+2*c)+u}else g=r,m=Math.max(0,-(a*g+o)),x=-m*m+g*(g+2*c)+u;else g=-r,m=Math.max(0,-(a*g+o)),x=-m*m+g*(g+2*c)+u;else g<=-w?(m=Math.max(0,-(-a*r+o)),g=m>0?-r:Math.min(Math.max(-r,-c),r),x=-m*m+g*(g+2*c)+u):g<=w?(m=0,g=Math.min(Math.max(-r,-c),r),x=g*(g+2*c)+u):(m=Math.max(0,-(a*r+o)),g=m>0?r:Math.min(Math.max(-r,-c),r),x=-m*m+g*(g+2*c)+u);else g=a>0?-r:r,m=Math.max(0,-(a*g+o)),x=-m*m+g*(g+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(vo).addScaledVector(Nr,g),x}intersectSphere(e,t){di.subVectors(e.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,u=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,g=this.origin;return u>=0?(i=(e.min.x-g.x)*u,s=(e.max.x-g.x)*u):(i=(e.max.x-g.x)*u,s=(e.min.x-g.x)*u),f>=0?(r=(e.min.y-g.y)*f,a=(e.max.y-g.y)*f):(r=(e.max.y-g.y)*f,a=(e.min.y-g.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-g.z)*m,c=(e.max.z-g.z)*m):(o=(e.max.z-g.z)*m,c=(e.min.z-g.z)*m),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,s,r){bo.subVectors(t,e),Or.subVectors(i,e),Mo.crossVectors(bo,Or);let a=this.direction.dot(Mo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);let c=o*this.direction.dot(Or.crossVectors(Ri,Or));if(c<0)return null;let u=o*this.direction.dot(bo.cross(Ri));if(u<0||c+u>a)return null;let f=-o*Ri.dot(Mo);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class n{constructor(e,t,i,s,r,a,o,c,u,f,m,g,x,w,C,_){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,u,f,m,g,x,w,C,_)}set(e,t,i,s,r,a,o,c,u,f,m,g,x,w,C,_){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=c,y[2]=u,y[6]=f,y[10]=m,y[14]=g,y[3]=x,y[7]=w,y[11]=C,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),u=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let g=a*f,x=a*m,w=o*f,C=o*m;t[0]=c*f,t[4]=-c*m,t[8]=u,t[1]=x+w*u,t[5]=g-C*u,t[9]=-o*c,t[2]=C-g*u,t[6]=w+x*u,t[10]=a*c}else if(e.order==="YXZ"){let g=c*f,x=c*m,w=u*f,C=u*m;t[0]=g+C*o,t[4]=w*o-x,t[8]=a*u,t[1]=a*m,t[5]=a*f,t[9]=-o,t[2]=x*o-w,t[6]=C+g*o,t[10]=a*c}else if(e.order==="ZXY"){let g=c*f,x=c*m,w=u*f,C=u*m;t[0]=g-C*o,t[4]=-a*m,t[8]=w+x*o,t[1]=x+w*o,t[5]=a*f,t[9]=C-g*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let g=a*f,x=a*m,w=o*f,C=o*m;t[0]=c*f,t[4]=w*u-x,t[8]=g*u+C,t[1]=c*m,t[5]=C*u+g,t[9]=x*u-w,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let g=a*c,x=a*u,w=o*c,C=o*u;t[0]=c*f,t[4]=C-g*m,t[8]=w*m+x,t[1]=m,t[5]=a*f,t[9]=-o*f,t[2]=-u*f,t[6]=x*m+w,t[10]=g-C*m}else if(e.order==="XZY"){let g=a*c,x=a*u,w=o*c,C=o*u;t[0]=c*f,t[4]=-m,t[8]=u*f,t[1]=g*m+C,t[5]=a*f,t[9]=x*m-w,t[2]=w*m-x,t[6]=o*f,t[10]=C*m+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lf,e,kf)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Pi.crossVectors(i,Pn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Pi.crossVectors(i,Pn)),Pi.normalize(),Fr.crossVectors(Pn,Pi),s[0]=Pi.x,s[4]=Fr.x,s[8]=Pn.x,s[1]=Pi.y,s[5]=Fr.y,s[9]=Pn.y,s[2]=Pi.z,s[6]=Fr.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],u=i[12],f=i[1],m=i[5],g=i[9],x=i[13],w=i[2],C=i[6],_=i[10],y=i[14],S=i[3],A=i[7],L=i[11],O=i[15],B=s[0],z=s[4],K=s[8],k=s[12],b=s[1],X=s[5],q=s[9],ce=s[13],l=s[2],P=s[6],I=s[10],W=s[14],R=s[3],M=s[7],T=s[11],U=s[15];return r[0]=a*B+o*b+c*l+u*R,r[4]=a*z+o*X+c*P+u*M,r[8]=a*K+o*q+c*I+u*T,r[12]=a*k+o*ce+c*W+u*U,r[1]=f*B+m*b+g*l+x*R,r[5]=f*z+m*X+g*P+x*M,r[9]=f*K+m*q+g*I+x*T,r[13]=f*k+m*ce+g*W+x*U,r[2]=w*B+C*b+_*l+y*R,r[6]=w*z+C*X+_*P+y*M,r[10]=w*K+C*q+_*I+y*T,r[14]=w*k+C*ce+_*W+y*U,r[3]=S*B+A*b+L*l+O*R,r[7]=S*z+A*X+L*P+O*M,r[11]=S*K+A*q+L*I+O*T,r[15]=S*k+A*ce+L*W+O*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],u=e[13],f=e[2],m=e[6],g=e[10],x=e[14],w=e[3],C=e[7],_=e[11],y=e[15];return w*(+r*c*m-s*u*m-r*o*g+i*u*g+s*o*x-i*c*x)+C*(+t*c*x-t*u*g+r*a*g-s*a*x+s*u*f-r*c*f)+_*(+t*u*m-t*o*x-r*a*m+i*a*x+r*o*f-i*u*f)+y*(-s*o*f-t*c*m+t*o*g+s*a*m-i*a*g+i*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8],m=e[9],g=e[10],x=e[11],w=e[12],C=e[13],_=e[14],y=e[15],S=m*_*u-C*g*u+C*c*x-o*_*x-m*c*y+o*g*y,A=w*g*u-f*_*u-w*c*x+a*_*x+f*c*y-a*g*y,L=f*C*u-w*m*u+w*o*x-a*C*x-f*o*y+a*m*y,O=w*m*c-f*C*c-w*o*g+a*C*g+f*o*_-a*m*_,B=t*S+i*A+s*L+r*O;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return e[0]=S*z,e[1]=(C*g*r-m*_*r-C*s*x+i*_*x+m*s*y-i*g*y)*z,e[2]=(o*_*r-C*c*r+C*s*u-i*_*u-o*s*y+i*c*y)*z,e[3]=(m*c*r-o*g*r-m*s*u+i*g*u+o*s*x-i*c*x)*z,e[4]=A*z,e[5]=(f*_*r-w*g*r+w*s*x-t*_*x-f*s*y+t*g*y)*z,e[6]=(w*c*r-a*_*r-w*s*u+t*_*u+a*s*y-t*c*y)*z,e[7]=(a*g*r-f*c*r+f*s*u-t*g*u-a*s*x+t*c*x)*z,e[8]=L*z,e[9]=(w*m*r-f*C*r-w*i*x+t*C*x+f*i*y-t*m*y)*z,e[10]=(a*C*r-w*o*r+w*i*u-t*C*u-a*i*y+t*o*y)*z,e[11]=(f*o*r-a*m*r-f*i*u+t*m*u+a*i*x-t*o*x)*z,e[12]=O*z,e[13]=(f*C*s-w*m*s+w*i*g-t*C*g-f*i*_+t*m*_)*z,e[14]=(w*o*s-a*C*s-w*i*c+t*C*c+a*i*_-t*o*_)*z,e[15]=(a*m*s-f*o*s+f*i*c-t*m*c-a*i*g+t*o*g)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,u=r*a,f=r*o;return this.set(u*a+i,u*o-s*c,u*c+s*o,0,u*o+s*c,f*o+i,f*c-s*a,0,u*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,u=r+r,f=a+a,m=o+o,g=r*u,x=r*f,w=r*m,C=a*f,_=a*m,y=o*m,S=c*u,A=c*f,L=c*m,O=i.x,B=i.y,z=i.z;return s[0]=(1-(C+y))*O,s[1]=(x+L)*O,s[2]=(w-A)*O,s[3]=0,s[4]=(x-L)*B,s[5]=(1-(g+y))*B,s[6]=(_+S)*B,s[7]=0,s[8]=(w+A)*z,s[9]=(_-S)*z,s[10]=(1-(g+C))*z,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),o=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);let u=1/r,f=1/a,m=1/o;return Xn.elements[0]*=u,Xn.elements[1]*=u,Xn.elements[2]*=u,Xn.elements[4]*=f,Xn.elements[5]*=f,Xn.elements[6]*=f,Xn.elements[8]*=m,Xn.elements[9]*=m,Xn.elements[10]*=m,t.setFromRotationMatrix(Xn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=xi){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),m=(t+e)/(t-e),g=(i+s)/(i-s),x,w;if(o===xi)x=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===fa)x=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=xi){let c=this.elements,u=1/(t-e),f=1/(i-s),m=1/(a-r),g=(t+e)*u,x=(i+s)*f,w,C;if(o===xi)w=(a+r)*m,C=-2*m;else if(o===fa)w=r*m,C=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-g,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-x,c[2]=0,c[6]=0,c[10]=C,c[14]=-w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ps=new te,Xn=new jt,Lf=new te(0,0,0),kf=new te(1,1,1),Pi=new te,Fr=new te,Pn=new te,Yc=new jt,jc=new Bi,ga=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],f=s[9],m=s[2],g=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ln(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ga.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},If=0,Zc=new te,ms=new Bi,pi=new jt,Br=new te,Qs=new te,Uf=new te,Df=new Bi,Jc=new te(1,0,0),Kc=new te(0,1,0),Qc=new te(0,0,1),Nf={type:"added"},Of={type:"removed"},pn=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new te,t=new ga,i=new Bi,s=new te(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new vt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Br.copy(e):Br.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Qs,Br,this.up):pi.lookAt(Br,Qs,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(pi),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Nf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Of)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let m=c[u];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),u=a(e.textures),f=a(e.images),m=a(e.shapes),g=a(e.skeletons),x=a(e.animations),w=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),m.length>0&&(i.shapes=m),g.length>0&&(i.skeletons=g),x.length>0&&(i.animations=x),w.length>0&&(i.nodes=w)}return i.object=s,i;function a(o){let c=[];for(let u in o){let f=o[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new te(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new te,mi=new te,So=new te,gi=new te,gs=new te,ys=new te,eh=new te,wo=new te,To=new te,Eo=new te,zr=!1,Es=class n{constructor(e=new te,t=new te,i=new te){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qn.subVectors(s,t),mi.subVectors(i,t),So.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(mi),c=qn.dot(So),u=mi.dot(mi),f=mi.dot(So),m=a*u-o*o;if(m===0)return r.set(0,0,0),null;let g=1/m,x=(u*c-o*f)*g,w=(a*f-o*c)*g;return r.set(1-x-w,w,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getUV(e,t,i,s,r,a,o,c){return zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zr=!0),this.getInterpolation(e,t,i,s,r,a,o,c)}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(a,gi.y),c.addScaledVector(o,gi.z),c)}static isFrontFacing(e,t,i,s){return qn.subVectors(i,t),mi.subVectors(e,t),qn.cross(mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),qn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zr=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,i),ys.subVectors(r,i),wo.subVectors(e,i);let c=gs.dot(wo),u=ys.dot(wo);if(c<=0&&u<=0)return t.copy(i);To.subVectors(e,s);let f=gs.dot(To),m=ys.dot(To);if(f>=0&&m<=f)return t.copy(s);let g=c*m-f*u;if(g<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(gs,a);Eo.subVectors(e,r);let x=gs.dot(Eo),w=ys.dot(Eo);if(w>=0&&x<=w)return t.copy(r);let C=x*u-c*w;if(C<=0&&u>=0&&w<=0)return o=u/(u-w),t.copy(i).addScaledVector(ys,o);let _=f*w-x*m;if(_<=0&&m-f>=0&&x-w>=0)return eh.subVectors(r,s),o=(m-f)/(m-f+(x-w)),t.copy(s).addScaledVector(eh,o);let y=1/(_+C+g);return a=C*y,o=g*y,t.copy(i).addScaledVector(gs,a).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Ao(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=kt.workingColorSpace){return this.r=e,this.g=t,this.b=i,kt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=kt.workingColorSpace){if(e=Tf(e,1),t=ln(t,0,1),i=ln(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ao(a,r,e+1/3),this.g=Ao(a,r,e),this.b=Ao(a,r,e-1/3)}return kt.toWorkingColorSpace(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=jh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return kt.fromWorkingColorSpace(vn.copy(this),e),Math.round(ln(vn.r*255,0,255))*65536+Math.round(ln(vn.g*255,0,255))*256+Math.round(ln(vn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.fromWorkingColorSpace(vn.copy(this),t);let i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,u,f=(o+a)/2;if(o===a)c=0,u=0;else{let m=a-o;switch(u=f<=.5?m/(a+o):m/(2-a-o),a){case i:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-i)/m+2;break;case r:c=(i-s)/m+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,t=kt.workingColorSpace){return kt.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=qt){kt.fromWorkingColorSpace(vn.copy(this),e);let t=vn.r,i=vn.g,s=vn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Vr);let i=fo(Li.h,Vr.h,t),s=fo(Li.s,Vr.s,t),r=fo(Li.l,Vr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Je;Je.NAMES=jh;var Ff=0,Si=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Ps,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vo,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zo&&(i.blendSrc=this.blendSrc),this.blendDst!==Vo&&(i.blendDst=this.blendDst),this.blendEquation!==Xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==aa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kt=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new te,Gr=new Le,bn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array),s=Cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array),s=Cn(s,this.array),r=Cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vc&&(e.usage=this.usage),e}};var _a=class extends bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xa=class extends bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends bn{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Bf=0,On=new jt,Co=new pn,_s=new te,Ln=new Mi,er=new Mi,on=new te,mn=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?xa:_a)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new vt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Et(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new te,1/0);return}if(e){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Ln.min,er.min),Ln.expandByPoint(on),on.addVectors(Ln.max,er.max),Ln.expandByPoint(on)):(Ln.expandByPoint(er.min),Ln.expandByPoint(er.max))}Ln.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)on.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(on));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)on.fromBufferAttribute(o,u),c&&(_s.fromBufferAttribute(e,u),on.add(_s)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,u=[],f=[];for(let b=0;b<o;b++)u[b]=new te,f[b]=new te;let m=new te,g=new te,x=new te,w=new Le,C=new Le,_=new Le,y=new te,S=new te;function A(b,X,q){m.fromArray(s,b*3),g.fromArray(s,X*3),x.fromArray(s,q*3),w.fromArray(a,b*2),C.fromArray(a,X*2),_.fromArray(a,q*2),g.sub(m),x.sub(m),C.sub(w),_.sub(w);let ce=1/(C.x*_.y-_.x*C.y);isFinite(ce)&&(y.copy(g).multiplyScalar(_.y).addScaledVector(x,-C.y).multiplyScalar(ce),S.copy(x).multiplyScalar(C.x).addScaledVector(g,-_.x).multiplyScalar(ce),u[b].add(y),u[X].add(y),u[q].add(y),f[b].add(S),f[X].add(S),f[q].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:i.length}]);for(let b=0,X=L.length;b<X;++b){let q=L[b],ce=q.start,l=q.count;for(let P=ce,I=ce+l;P<I;P+=3)A(i[P+0],i[P+1],i[P+2])}let O=new te,B=new te,z=new te,K=new te;function k(b){z.fromArray(r,b*3),K.copy(z);let X=u[b];O.copy(X),O.sub(z.multiplyScalar(z.dot(X))).normalize(),B.crossVectors(K,X);let ce=B.dot(f[b])<0?-1:1;c[b*4]=O.x,c[b*4+1]=O.y,c[b*4+2]=O.z,c[b*4+3]=ce}for(let b=0,X=L.length;b<X;++b){let q=L[b],ce=q.start,l=q.count;for(let P=ce,I=ce+l;P<I;P+=3)k(i[P+0]),k(i[P+1]),k(i[P+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,x=i.count;g<x;g++)i.setXYZ(g,0,0,0);let s=new te,r=new te,a=new te,o=new te,c=new te,u=new te,f=new te,m=new te;if(e)for(let g=0,x=e.count;g<x;g+=3){let w=e.getX(g+0),C=e.getX(g+1),_=e.getX(g+2);s.fromBufferAttribute(t,w),r.fromBufferAttribute(t,C),a.fromBufferAttribute(t,_),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),o.fromBufferAttribute(i,w),c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,_),o.add(f),c.add(f),u.add(f),i.setXYZ(w,o.x,o.y,o.z),i.setXYZ(C,c.x,c.y,c.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let g=0,x=t.count;g<x;g+=3)s.fromBufferAttribute(t,g+0),r.fromBufferAttribute(t,g+1),a.fromBufferAttribute(t,g+2),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),i.setXYZ(g+0,f.x,f.y,f.z),i.setXYZ(g+1,f.x,f.y,f.z),i.setXYZ(g+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,c){let u=o.array,f=o.itemSize,m=o.normalized,g=new u.constructor(c.length*f),x=0,w=0;for(let C=0,_=c.length;C<_;C++){o.isInterleavedBufferAttribute?x=c[C]*o.data.stride+o.offset:x=c[C]*f;for(let y=0;y<f;y++)g[w++]=u[x++]}return new bn(g,f,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],u=e(c,i);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let c=[],u=r[o];for(let f=0,m=u.length;f<m;f++){let g=u[f],x=e(g,i);c.push(x)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let u=i[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let m=0,g=u.length;m<g;m++){let x=u[m];f.push(x.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(t))}let r=e.morphAttributes;for(let u in r){let f=[],m=r[u];for(let g=0,x=m.length;g<x;g++)f.push(m[g].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,f=a.length;u<f;u++){let m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new jt,Gi=new Zo,Hr=new Zi,nh=new te,xs=new te,vs=new te,bs=new te,Ro=new te,Wr=new te,Xr=new Le,qr=new Le,$r=new Le,ih=new te,sh=new te,rh=new te,Yr=new te,jr=new te,Ht=class extends pn{constructor(e=new mn,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wr.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let f=o[c],m=r[c];f!==0&&(Ro.fromBufferAttribute(m,e),a?Wr.addScaledVector(Ro,f):Wr.addScaledVector(Ro.sub(t),f))}t.add(Wr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(Hr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Hr,nh)===null||Gi.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(th),!(i.boundingBox!==null&&Gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,g=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let w=0,C=g.length;w<C;w++){let _=g[w],y=a[_.materialIndex],S=Math.max(_.start,x.start),A=Math.min(o.count,Math.min(_.start+_.count,x.start+x.count));for(let L=S,O=A;L<O;L+=3){let B=o.getX(L),z=o.getX(L+1),K=o.getX(L+2);s=Zr(this,y,e,i,u,f,m,B,z,K),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let w=Math.max(0,x.start),C=Math.min(o.count,x.start+x.count);for(let _=w,y=C;_<y;_+=3){let S=o.getX(_),A=o.getX(_+1),L=o.getX(_+2);s=Zr(this,a,e,i,u,f,m,S,A,L),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let w=0,C=g.length;w<C;w++){let _=g[w],y=a[_.materialIndex],S=Math.max(_.start,x.start),A=Math.min(c.count,Math.min(_.start+_.count,x.start+x.count));for(let L=S,O=A;L<O;L+=3){let B=L,z=L+1,K=L+2;s=Zr(this,y,e,i,u,f,m,B,z,K),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let w=Math.max(0,x.start),C=Math.min(c.count,x.start+x.count);for(let _=w,y=C;_<y;_+=3){let S=_,A=_+1,L=_+2;s=Zr(this,a,e,i,u,f,m,S,A,L),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function zf(n,e,t,i,s,r,a,o){let c;if(e.side===Rn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Oi,o),c===null)return null;jr.copy(o),jr.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(jr);return u<t.near||u>t.far?null:{distance:u,point:jr.clone(),object:n}}function Zr(n,e,t,i,s,r,a,o,c,u){n.getVertexPosition(o,xs),n.getVertexPosition(c,vs),n.getVertexPosition(u,bs);let f=zf(n,e,t,i,xs,vs,bs,Yr);if(f){s&&(Xr.fromBufferAttribute(s,o),qr.fromBufferAttribute(s,c),$r.fromBufferAttribute(s,u),f.uv=Es.getInterpolation(Yr,xs,vs,bs,Xr,qr,$r,new Le)),r&&(Xr.fromBufferAttribute(r,o),qr.fromBufferAttribute(r,c),$r.fromBufferAttribute(r,u),f.uv1=Es.getInterpolation(Yr,xs,vs,bs,Xr,qr,$r,new Le),f.uv2=f.uv1),a&&(ih.fromBufferAttribute(a,o),sh.fromBufferAttribute(a,c),rh.fromBufferAttribute(a,u),f.normal=Es.getInterpolation(Yr,xs,vs,bs,ih,sh,rh,new te),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let m={a:o,b:c,c:u,normal:new te,materialIndex:0};Es.getNormal(xs,vs,bs,m.normal),f.face=m}return f}var si=class n extends mn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],f=[],m=[],g=0,x=0;w("z","y","x",-1,-1,i,t,e,a,r,0),w("z","y","x",1,-1,i,t,-e,a,r,1),w("x","z","y",1,1,e,i,t,s,a,2),w("x","z","y",1,-1,e,i,-t,s,a,3),w("x","y","z",1,-1,e,t,i,s,r,4),w("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(m,2));function w(C,_,y,S,A,L,O,B,z,K,k){let b=L/z,X=O/K,q=L/2,ce=O/2,l=B/2,P=z+1,I=K+1,W=0,R=0,M=new te;for(let T=0;T<I;T++){let U=T*X-ce;for(let ee=0;ee<P;ee++){let j=ee*b-q;M[C]=j*S,M[_]=U*A,M[y]=l,u.push(M.x,M.y,M.z),M[C]=0,M[_]=0,M[y]=B>0?1:-1,f.push(M.x,M.y,M.z),m.push(ee/z),m.push(1-T/K),W+=1}}for(let T=0;T<K;T++)for(let U=0;U<z;U++){let ee=g+U+P*T,j=g+U+P*(T+1),ne=g+(U+1)+P*(T+1),ae=g+(U+1)+P*T;c.push(ee,j,ae),c.push(j,ne,ae),R+=6}o.addGroup(x,R,k),x+=R,g+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=Ns(n[t]);for(let s in i)e[s]=i[s]}return e}function Vf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zh(n){return n.getRenderTarget()===null?n.outputColorSpace:kt.workingColorSpace}var Gf={clone:Ns,merge:Sn},Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=Vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},va=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wn=class extends va{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/u,s*=a.width/c,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,Ss=1,Jo=class extends pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Ms,Ss,e,t);s.layers=this.layers,this.add(s);let r=new wn(Ms,Ss,e,t);r.layers=this.layers,this.add(r);let a=new wn(Ms,Ss,e,t);a.layers=this.layers,this.add(a);let o=new wn(Ms,Ss,e,t);o.layers=this.layers,this.add(o);let c=new wn(Ms,Ss,e,t);c.layers=this.layers,this.add(c);let u=new wn(Ms,Ss,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let u of t)this.remove(u);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,u,f]=this.children,m=e.getRenderTarget(),g=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let C=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=C,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(m,g,x),e.xr.enabled=w,i.texture.needsPMREMUpdate=!0}},ba=class extends kn{constructor(e,t,i,s,r,a,o,c,u,f){e=e!==void 0?e:[],t=t!==void 0?t:Is,super(e,t,i,s,r,a,o,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(ir("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ji?qt:Bn),this.texture=new ba(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Ui});r.uniforms.tEquirect.value=t;let a=new Ht(s,r),o=t.minFilter;return t.minFilter===lr&&(t.minFilter=Fn),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Po=new te,Xf=new te,qf=new vt,$n=class{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Po.subVectors(i,t).cross(Xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Po),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qf.getNormalMatrix(e),s=this.coplanarPoint(Po).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new Zi,Jr=new te,ur=class{constructor(e=new $n,t=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],u=s[4],f=s[5],m=s[6],g=s[7],x=s[8],w=s[9],C=s[10],_=s[11],y=s[12],S=s[13],A=s[14],L=s[15];if(i[0].setComponents(c-r,g-u,_-x,L-y).normalize(),i[1].setComponents(c+r,g+u,_+x,L+y).normalize(),i[2].setComponents(c+a,g+f,_+w,L+S).normalize(),i[3].setComponents(c-a,g-f,_-w,L-S).normalize(),i[4].setComponents(c-o,g-m,_-C,L-A).normalize(),t===xi)i[5].setComponents(c+o,g+m,_+C,L+A).normalize();else if(t===fa)i[5].setComponents(o,m,C,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jr.x=s.normal.x>0?e.max.x:e.min.x,Jr.y=s.normal.y>0?e.max.y:e.min.y,Jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $f(n,e){let t=e.isWebGL2,i=new WeakMap;function s(u,f){let m=u.array,g=u.usage,x=m.byteLength,w=n.createBuffer();n.bindBuffer(f,w),n.bufferData(f,m,g),u.onUploadCallback();let C;if(m instanceof Float32Array)C=n.FLOAT;else if(m instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(t)C=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else C=n.UNSIGNED_SHORT;else if(m instanceof Int16Array)C=n.SHORT;else if(m instanceof Uint32Array)C=n.UNSIGNED_INT;else if(m instanceof Int32Array)C=n.INT;else if(m instanceof Int8Array)C=n.BYTE;else if(m instanceof Uint8Array)C=n.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)C=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:w,type:C,bytesPerElement:m.BYTES_PER_ELEMENT,version:u.version,size:x}}function r(u,f,m){let g=f.array,x=f._updateRange,w=f.updateRanges;if(n.bindBuffer(m,u),x.count===-1&&w.length===0&&n.bufferSubData(m,0,g),w.length!==0){for(let C=0,_=w.length;C<_;C++){let y=w[C];t?n.bufferSubData(m,y.start*g.BYTES_PER_ELEMENT,g,y.start,y.count):n.bufferSubData(m,y.start*g.BYTES_PER_ELEMENT,g.subarray(y.start,y.start+y.count))}f.clearUpdateRanges()}x.count!==-1&&(t?n.bufferSubData(m,x.offset*g.BYTES_PER_ELEMENT,g,x.offset,x.count):n.bufferSubData(m,x.offset*g.BYTES_PER_ELEMENT,g.subarray(x.offset,x.offset+x.count)),x.count=-1),f.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),i.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let f=i.get(u);f&&(n.deleteBuffer(f.buffer),i.delete(u))}function c(u,f){if(u.isGLBufferAttribute){let g=i.get(u);(!g||g.version<u.version)&&i.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);let m=i.get(u);if(m===void 0)i.set(u,s(u,f));else if(m.version<u.version){if(m.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,u,f),m.version=u.version}}return{get:a,remove:o,update:c}}var wi=class n extends mn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),u=o+1,f=c+1,m=e/o,g=t/c,x=[],w=[],C=[],_=[];for(let y=0;y<f;y++){let S=y*g-a;for(let A=0;A<u;A++){let L=A*m-r;w.push(L,-S,0),C.push(0,0,1),_.push(A/o),_.push(1-y/c)}}for(let y=0;y<c;y++)for(let S=0;S<o;S++){let A=S+u*y,L=S+u*(y+1),O=S+1+u*(y+1),B=S+1+u*y;x.push(A,L,B),x.push(L,O,B)}this.setIndex(x),this.setAttribute("position",new Et(w,3)),this.setAttribute("normal",new Et(C,3)),this.setAttribute("uv",new Et(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Yf=`#ifdef USE_ALPHAHASH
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
#endif`,Ld=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kd=`#ifdef USE_FOG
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,_t={alphahash_fragment:Yf,alphahash_pars_fragment:jf,alphamap_fragment:Zf,alphamap_pars_fragment:Jf,alphatest_fragment:Kf,alphatest_pars_fragment:Qf,aomap_fragment:ed,aomap_pars_fragment:td,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:sd,beginnormal_vertex:rd,bsdfs:ad,iridescence_fragment:od,bumpmap_pars_fragment:ld,clipping_planes_fragment:cd,clipping_planes_pars_fragment:hd,clipping_planes_pars_vertex:ud,clipping_planes_vertex:fd,color_fragment:dd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:yd,cube_uv_reflection_fragment:_d,defaultnormal_vertex:xd,displacementmap_pars_vertex:vd,displacementmap_vertex:bd,emissivemap_fragment:Md,emissivemap_pars_fragment:Sd,colorspace_fragment:wd,colorspace_pars_fragment:Td,envmap_fragment:Ed,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Cd,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:Vd,envmap_vertex:Pd,fog_vertex:Ld,fog_pars_vertex:kd,fog_fragment:Id,fog_pars_fragment:Ud,gradientmap_pars_fragment:Dd,lightmap_fragment:Nd,lightmap_pars_fragment:Od,lights_lambert_fragment:Fd,lights_lambert_pars_fragment:Bd,lights_pars_begin:zd,lights_toon_fragment:Gd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Wd,lights_phong_pars_fragment:Xd,lights_physical_fragment:qd,lights_physical_pars_fragment:$d,lights_fragment_begin:Yd,lights_fragment_maps:jd,lights_fragment_end:Zd,logdepthbuf_fragment:Jd,logdepthbuf_pars_fragment:Kd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:ep,map_fragment:tp,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphcolor_vertex:op,morphnormal_vertex:lp,morphtarget_pars_vertex:cp,morphtarget_vertex:hp,normal_fragment_begin:up,normal_fragment_maps:fp,normal_pars_fragment:dp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:yp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:xp,iridescence_pars_fragment:vp,opaque_fragment:bp,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:wp,dithering_fragment:Tp,dithering_pars_fragment:Ep,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Pp,shadowmap_vertex:Lp,shadowmask_pars_fragment:kp,skinbase_vertex:Ip,skinning_pars_vertex:Up,skinning_vertex:Dp,skinnormal_vertex:Np,specularmap_fragment:Op,specularmap_pars_fragment:Fp,tonemapping_fragment:Bp,tonemapping_pars_fragment:zp,transmission_fragment:Vp,transmission_pars_fragment:Gp,uv_pars_fragment:Hp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:qp,background_vert:$p,background_frag:Yp,backgroundCube_vert:jp,backgroundCube_frag:Zp,cube_vert:Jp,cube_frag:Kp,depth_vert:Qp,depth_frag:em,distanceRGBA_vert:tm,distanceRGBA_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:am,meshbasic_vert:om,meshbasic_frag:lm,meshlambert_vert:cm,meshlambert_frag:hm,meshmatcap_vert:um,meshmatcap_frag:fm,meshnormal_vert:dm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:ym,meshphysical_frag:_m,meshtoon_vert:xm,meshtoon_frag:vm,points_vert:bm,points_frag:Mm,shadow_vert:Sm,shadow_frag:wm,sprite_vert:Tm,sprite_frag:Em},Be={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},ii={basic:{uniforms:Sn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Sn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Je(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Sn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Sn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Sn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Je(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Sn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Sn([Be.points,Be.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Sn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Sn([Be.common,Be.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Sn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Sn([Be.sprite,Be.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Sn([Be.common,Be.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Sn([Be.lights,Be.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};ii.physical={uniforms:Sn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Kr={r:0,b:0,g:0};function Am(n,e,t,i,s,r,a){let o=new Je(0),c=r===!0?0:1,u,f,m=null,g=0,x=null;function w(_,y){let S=!1,A=y.isScene===!0?y.background:null;A&&A.isTexture&&(A=(y.backgroundBlurriness>0?t:e).get(A)),A===null?C(o,c):A&&A.isColor&&(C(A,1),S=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),A&&(A.isCubeTexture||A.mapping===Ba)?(f===void 0&&(f=new Ht(new si(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Ns(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(O,B,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.toneMapped=kt.getTransfer(A.colorSpace)!==Bt,(m!==A||g!==A.version||x!==n.toneMapping)&&(f.material.needsUpdate=!0,m=A,g=A.version,x=n.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(u===void 0&&(u=new Ht(new wi(2,2),new Jn({name:"BackgroundMaterial",uniforms:Ns(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=A,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=kt.getTransfer(A.colorSpace)!==Bt,A.matrixAutoUpdate===!0&&A.updateMatrix(),u.material.uniforms.uvTransform.value.copy(A.matrix),(m!==A||g!==A.version||x!==n.toneMapping)&&(u.material.needsUpdate=!0,m=A,g=A.version,x=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function C(_,y){_.getRGB(Kr,Zh(n)),i.buffers.color.setClear(Kr.r,Kr.g,Kr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),c=y,C(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,C(o,c)},render:w}}function Cm(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=_(null),u=c,f=!1;function m(l,P,I,W,R){let M=!1;if(a){let T=C(W,I,P);u!==T&&(u=T,x(u.object)),M=y(l,W,I,R),M&&S(l,W,I,R)}else{let T=P.wireframe===!0;(u.geometry!==W.id||u.program!==I.id||u.wireframe!==T)&&(u.geometry=W.id,u.program=I.id,u.wireframe=T,M=!0)}R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(M||f)&&(f=!1,K(l,P,I,W),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function g(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function x(l){return i.isWebGL2?n.bindVertexArray(l):r.bindVertexArrayOES(l)}function w(l){return i.isWebGL2?n.deleteVertexArray(l):r.deleteVertexArrayOES(l)}function C(l,P,I){let W=I.wireframe===!0,R=o[l.id];R===void 0&&(R={},o[l.id]=R);let M=R[P.id];M===void 0&&(M={},R[P.id]=M);let T=M[W];return T===void 0&&(T=_(g()),M[W]=T),T}function _(l){let P=[],I=[],W=[];for(let R=0;R<s;R++)P[R]=0,I[R]=0,W[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:W,object:l,attributes:{},index:null}}function y(l,P,I,W){let R=u.attributes,M=P.attributes,T=0,U=I.getAttributes();for(let ee in U)if(U[ee].location>=0){let ne=R[ee],ae=M[ee];if(ae===void 0&&(ee==="instanceMatrix"&&l.instanceMatrix&&(ae=l.instanceMatrix),ee==="instanceColor"&&l.instanceColor&&(ae=l.instanceColor)),ne===void 0||ne.attribute!==ae||ae&&ne.data!==ae.data)return!0;T++}return u.attributesNum!==T||u.index!==W}function S(l,P,I,W){let R={},M=P.attributes,T=0,U=I.getAttributes();for(let ee in U)if(U[ee].location>=0){let ne=M[ee];ne===void 0&&(ee==="instanceMatrix"&&l.instanceMatrix&&(ne=l.instanceMatrix),ee==="instanceColor"&&l.instanceColor&&(ne=l.instanceColor));let ae={};ae.attribute=ne,ne&&ne.data&&(ae.data=ne.data),R[ee]=ae,T++}u.attributes=R,u.attributesNum=T,u.index=W}function A(){let l=u.newAttributes;for(let P=0,I=l.length;P<I;P++)l[P]=0}function L(l){O(l,0)}function O(l,P){let I=u.newAttributes,W=u.enabledAttributes,R=u.attributeDivisors;I[l]=1,W[l]===0&&(n.enableVertexAttribArray(l),W[l]=1),R[l]!==P&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](l,P),R[l]=P)}function B(){let l=u.newAttributes,P=u.enabledAttributes;for(let I=0,W=P.length;I<W;I++)P[I]!==l[I]&&(n.disableVertexAttribArray(I),P[I]=0)}function z(l,P,I,W,R,M,T){T===!0?n.vertexAttribIPointer(l,P,I,R,M):n.vertexAttribPointer(l,P,I,W,R,M)}function K(l,P,I,W){if(i.isWebGL2===!1&&(l.isInstancedMesh||W.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;A();let R=W.attributes,M=I.getAttributes(),T=P.defaultAttributeValues;for(let U in M){let ee=M[U];if(ee.location>=0){let j=R[U];if(j===void 0&&(U==="instanceMatrix"&&l.instanceMatrix&&(j=l.instanceMatrix),U==="instanceColor"&&l.instanceColor&&(j=l.instanceColor)),j!==void 0){let ne=j.normalized,ae=j.itemSize,ve=t.get(j);if(ve===void 0)continue;let Te=ve.buffer,Ie=ve.type,Ge=ve.bytesPerElement,qe=i.isWebGL2===!0&&(Ie===n.INT||Ie===n.UNSIGNED_INT||j.gpuType===Bh);if(j.isInterleavedBufferAttribute){let Qe=j.data,Y=Qe.stride,Ce=j.offset;if(Qe.isInstancedInterleavedBuffer){for(let pe=0;pe<ee.locationSize;pe++)O(ee.location+pe,Qe.meshPerAttribute);l.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Qe.meshPerAttribute*Qe.count)}else for(let pe=0;pe<ee.locationSize;pe++)L(ee.location+pe);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let pe=0;pe<ee.locationSize;pe++)z(ee.location+pe,ae/ee.locationSize,Ie,ne,Y*Ge,(Ce+ae/ee.locationSize*pe)*Ge,qe)}else{if(j.isInstancedBufferAttribute){for(let Qe=0;Qe<ee.locationSize;Qe++)O(ee.location+Qe,j.meshPerAttribute);l.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Qe=0;Qe<ee.locationSize;Qe++)L(ee.location+Qe);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Qe=0;Qe<ee.locationSize;Qe++)z(ee.location+Qe,ae/ee.locationSize,Ie,ne,ae*Ge,ae/ee.locationSize*Qe*Ge,qe)}}else if(T!==void 0){let ne=T[U];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(ee.location,ne);break;case 3:n.vertexAttrib3fv(ee.location,ne);break;case 4:n.vertexAttrib4fv(ee.location,ne);break;default:n.vertexAttrib1fv(ee.location,ne)}}}}B()}function k(){q();for(let l in o){let P=o[l];for(let I in P){let W=P[I];for(let R in W)w(W[R].object),delete W[R];delete P[I]}delete o[l]}}function b(l){if(o[l.id]===void 0)return;let P=o[l.id];for(let I in P){let W=P[I];for(let R in W)w(W[R].object),delete W[R];delete P[I]}delete o[l.id]}function X(l){for(let P in o){let I=o[P];if(I[l.id]===void 0)continue;let W=I[l.id];for(let R in W)w(W[R].object),delete W[R];delete I[l.id]}}function q(){ce(),f=!0,u!==c&&(u=c,x(u.object))}function ce(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:m,reset:q,resetDefaultState:ce,dispose:k,releaseStatesOfGeometry:b,releaseStatesOfProgram:X,initAttributes:A,enableAttribute:L,disableUnusedAttributes:B}}function Rm(n,e,t,i){let s=i.isWebGL2,r;function a(f){r=f}function o(f,m){n.drawArrays(r,f,m),t.update(m,r,1)}function c(f,m,g){if(g===0)return;let x,w;if(s)x=n,w="drawArraysInstanced";else if(x=e.get("ANGLE_instanced_arrays"),w="drawArraysInstancedANGLE",x===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[w](r,f,m,g),t.update(m,r,g)}function u(f,m,g){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let w=0;w<g;w++)this.render(f[w],m[w]);else{x.multiDrawArraysWEBGL(r,f,0,m,0,g);let w=0;for(let C=0;C<g;C++)w+=m[C];t.update(w,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function Pm(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let z=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let u=a||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),w=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),C=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,L=a||e.has("OES_texture_float"),O=A&&L,B=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:u,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:w,maxAttributes:C,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:A,floatFragmentTextures:L,floatVertexTextures:O,maxSamples:B}}function Lm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new $n,o=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let x=m.length!==0||g||i!==0||s;return s=g,i=m.length,x},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,g){t=f(m,g,0)},this.setState=function(m,g,x){let w=m.clippingPlanes,C=m.clipIntersection,_=m.clipShadows,y=n.get(m);if(!s||w===null||w.length===0||r&&!_)r?f(null):u();else{let S=r?0:i,A=S*4,L=y.clippingState||null;c.value=L,L=f(w,g,A,x);for(let O=0;O!==A;++O)L[O]=t[O];y.clippingState=L,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=S}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(m,g,x,w){let C=m!==null?m.length:0,_=null;if(C!==0){if(_=c.value,w!==!0||_===null){let y=x+C*4,S=g.matrixWorldInverse;o.getNormalMatrix(S),(_===null||_.length<y)&&(_=new Float32Array(y));for(let A=0,L=x;A!==C;++A,L+=4)a.copy(m[A]).applyMatrix4(S,o),a.normal.toArray(_,L),_[L+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,_}}function km(n){let e=new WeakMap;function t(a,o){return o===Go?a.mapping=Is:o===Ho&&(a.mapping=Us),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Go||o===Ho)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let u=new Ko(c.height/2);return u.fromEquirectangularTexture(n,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ma=class extends va{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},As=4,ah=[.125,.215,.35,.446,.526,.582],qi=20,Lo=new Ma,oh=new Je,ko=null,Io=0,Uo=0,Wi=(1+Math.sqrt(5))/2,ws=1/Wi,lh=[new te(1,1,1),new te(-1,1,1),new te(1,1,-1),new te(-1,1,-1),new te(0,Wi,ws),new te(0,Wi,-ws),new te(ws,0,Wi),new te(-ws,0,Wi),new te(Wi,ws,0),new te(-Wi,ws,0)],Os=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ko=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ko,Io,Uo),e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ko=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:cr,format:jn,colorSpace:vi,depthBuffer:!1},s=ch(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Im(r)),this._blurMaterial=Um(r,e,t)}return s}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Lo)}_sceneToCubeUV(e,t,i,s){let o=new wn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,g=f.toneMapping;f.getClearColor(oh),f.toneMapping=Di,f.autoClear=!1;let x=new Kt({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),w=new Ht(new si,x),C=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,C=!0):(x.color.copy(oh),C=!0);for(let y=0;y<6;y++){let S=y%3;S===0?(o.up.set(0,c[y],0),o.lookAt(u[y],0,0)):S===1?(o.up.set(0,0,c[y]),o.lookAt(0,u[y],0)):(o.up.set(0,c[y],0),o.lookAt(0,0,u[y]));let A=this._cubeSize;Qr(s,S*A,y>2?A:0,A,A),f.setRenderTarget(s),C&&f.render(w,o),f.render(e,o)}w.geometry.dispose(),w.material.dispose(),f.toneMapping=g,f.autoClear=m,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Is||e.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Qr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Lo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lh[(s-1)%lh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,m=new Ht(this._lodPlanes[s],u),g=u.uniforms,x=this._sizeLods[i]-1,w=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*qi-1),C=r/w,_=isFinite(r)?1+Math.floor(f*C):qi;_>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${qi}`);let y=[],S=0;for(let z=0;z<qi;++z){let K=z/C,k=Math.exp(-K*K/2);y.push(k),z===0?S+=k:z<_&&(S+=2*k)}for(let z=0;z<y.length;z++)y[z]=y[z]/S;g.envMap.value=e.texture,g.samples.value=_,g.weights.value=y,g.latitudinal.value=a==="latitudinal",o&&(g.poleAxis.value=o);let{_lodMax:A}=this;g.dTheta.value=w,g.mipInt.value=A-i;let L=this._sizeLods[s],O=3*L*(s>A-As?s-A+As:0),B=4*(this._cubeSize-L);Qr(t,O,B,3*L,2*L),c.setRenderTarget(t),c.render(m,Lo)}};function Im(n){let e=[],t=[],i=[],s=n,r=n-As+1+ah.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-As?c=ah[a-n+As-1]:a===0&&(c=0),i.push(c);let u=1/(o-2),f=-u,m=1+u,g=[f,f,m,f,m,m,f,f,m,m,f,m],x=6,w=6,C=3,_=2,y=1,S=new Float32Array(C*w*x),A=new Float32Array(_*w*x),L=new Float32Array(y*w*x);for(let B=0;B<x;B++){let z=B%3*2/3-1,K=B>2?0:-1,k=[z,K,0,z+2/3,K,0,z+2/3,K+1,0,z,K,0,z+2/3,K+1,0,z,K+1,0];S.set(k,C*w*B),A.set(g,_*w*B);let b=[B,B,B,B,B,B];L.set(b,y*w*B)}let O=new mn;O.setAttribute("position",new bn(S,C)),O.setAttribute("uv",new bn(A,_)),O.setAttribute("faceIndex",new bn(L,y)),e.push(O),s>As&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ch(n,e,t){let i=new bi(n,e,t);return i.texture.mapping=Ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Um(n,e,t){let i=new Float32Array(qi),s=new te(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function hh(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function uh(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Il(){return`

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
	`}function Dm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,u=c===Go||c===Ho,f=c===Is||c===Us;if(u||f)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let m=e.get(o);return t===null&&(t=new Os(n)),m=u?t.fromEquirectangular(o,m):t.fromCubemap(o,m),e.set(o,m),m.texture}else{if(e.has(o))return e.get(o).texture;{let m=o.image;if(u&&m&&m.height>0||f&&m&&s(m)){t===null&&(t=new Os(n));let g=u?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,g),o.addEventListener("dispose",r),g.texture}else return null}}}return o}function s(o){let c=0,u=6;for(let f=0;f<u;f++)o[f]!==void 0&&c++;return c===u}function r(o){let c=o.target;c.removeEventListener("dispose",r);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Nm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Om(n,e,t,i){let s={},r=new WeakMap;function a(m){let g=m.target;g.index!==null&&e.remove(g.index);for(let w in g.attributes)e.remove(g.attributes[w]);for(let w in g.morphAttributes){let C=g.morphAttributes[w];for(let _=0,y=C.length;_<y;_++)e.remove(C[_])}g.removeEventListener("dispose",a),delete s[g.id];let x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(m,g){return s[g.id]===!0||(g.addEventListener("dispose",a),s[g.id]=!0,t.memory.geometries++),g}function c(m){let g=m.attributes;for(let w in g)e.update(g[w],n.ARRAY_BUFFER);let x=m.morphAttributes;for(let w in x){let C=x[w];for(let _=0,y=C.length;_<y;_++)e.update(C[_],n.ARRAY_BUFFER)}}function u(m){let g=[],x=m.index,w=m.attributes.position,C=0;if(x!==null){let S=x.array;C=x.version;for(let A=0,L=S.length;A<L;A+=3){let O=S[A+0],B=S[A+1],z=S[A+2];g.push(O,B,B,z,z,O)}}else if(w!==void 0){let S=w.array;C=w.version;for(let A=0,L=S.length/3-1;A<L;A+=3){let O=A+0,B=A+1,z=A+2;g.push(O,B,B,z,z,O)}}else return;let _=new(Yh(g)?xa:_a)(g,1);_.version=C;let y=r.get(m);y&&e.remove(y),r.set(m,_)}function f(m){let g=r.get(m);if(g){let x=m.index;x!==null&&g.version<x.version&&u(m)}else u(m);return r.get(m)}return{get:o,update:c,getWireframeAttribute:f}}function Fm(n,e,t,i){let s=i.isWebGL2,r;function a(x){r=x}let o,c;function u(x){o=x.type,c=x.bytesPerElement}function f(x,w){n.drawElements(r,w,o,x*c),t.update(w,r,1)}function m(x,w,C){if(C===0)return;let _,y;if(s)_=n,y="drawElementsInstanced";else if(_=e.get("ANGLE_instanced_arrays"),y="drawElementsInstancedANGLE",_===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[y](r,w,o,x*c,C),t.update(w,r,C)}function g(x,w,C){if(C===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let y=0;y<C;y++)this.render(x[y]/c,w[y]);else{_.multiDrawElementsWEBGL(r,w,0,o,x,0,C);let y=0;for(let S=0;S<C;S++)y+=w[S];t.update(y,r,1)}}this.setMode=a,this.setIndex=u,this.render=f,this.renderInstances=m,this.renderMultiDraw=g}function Bm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zm(n,e){return n[0]-e[0]}function Vm(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Gm(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new $t,o=[];for(let u=0;u<8;u++)o[u]=[u,0];function c(u,f,m){let g=u.morphTargetInfluences;if(e.isWebGL2===!0){let x=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,w=x!==void 0?x.length:0,C=r.get(f);if(C===void 0||C.count!==w){let l=function(){q.dispose(),r.delete(f),f.removeEventListener("dispose",l)};C!==void 0&&C.texture.dispose();let S=f.morphAttributes.position!==void 0,A=f.morphAttributes.normal!==void 0,L=f.morphAttributes.color!==void 0,O=f.morphAttributes.position||[],B=f.morphAttributes.normal||[],z=f.morphAttributes.color||[],K=0;S===!0&&(K=1),A===!0&&(K=2),L===!0&&(K=3);let k=f.attributes.position.count*K,b=1;k>e.maxTextureSize&&(b=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);let X=new Float32Array(k*b*4*w),q=new ma(X,k,b,w);q.type=Ii,q.needsUpdate=!0;let ce=K*4;for(let P=0;P<w;P++){let I=O[P],W=B[P],R=z[P],M=k*b*4*P;for(let T=0;T<I.count;T++){let U=T*ce;S===!0&&(a.fromBufferAttribute(I,T),X[M+U+0]=a.x,X[M+U+1]=a.y,X[M+U+2]=a.z,X[M+U+3]=0),A===!0&&(a.fromBufferAttribute(W,T),X[M+U+4]=a.x,X[M+U+5]=a.y,X[M+U+6]=a.z,X[M+U+7]=0),L===!0&&(a.fromBufferAttribute(R,T),X[M+U+8]=a.x,X[M+U+9]=a.y,X[M+U+10]=a.z,X[M+U+11]=R.itemSize===4?a.w:1)}}C={count:w,texture:q,size:new Le(k,b)},r.set(f,C),f.addEventListener("dispose",l)}let _=0;for(let S=0;S<g.length;S++)_+=g[S];let y=f.morphTargetsRelative?1:1-_;m.getUniforms().setValue(n,"morphTargetBaseInfluence",y),m.getUniforms().setValue(n,"morphTargetInfluences",g),m.getUniforms().setValue(n,"morphTargetsTexture",C.texture,t),m.getUniforms().setValue(n,"morphTargetsTextureSize",C.size)}else{let x=g===void 0?0:g.length,w=i[f.id];if(w===void 0||w.length!==x){w=[];for(let A=0;A<x;A++)w[A]=[A,0];i[f.id]=w}for(let A=0;A<x;A++){let L=w[A];L[0]=A,L[1]=g[A]}w.sort(Vm);for(let A=0;A<8;A++)A<x&&w[A][1]?(o[A][0]=w[A][0],o[A][1]=w[A][1]):(o[A][0]=Number.MAX_SAFE_INTEGER,o[A][1]=0);o.sort(zm);let C=f.morphAttributes.position,_=f.morphAttributes.normal,y=0;for(let A=0;A<8;A++){let L=o[A],O=L[0],B=L[1];O!==Number.MAX_SAFE_INTEGER&&B?(C&&f.getAttribute("morphTarget"+A)!==C[O]&&f.setAttribute("morphTarget"+A,C[O]),_&&f.getAttribute("morphNormal"+A)!==_[O]&&f.setAttribute("morphNormal"+A,_[O]),s[A]=B,y+=B):(C&&f.hasAttribute("morphTarget"+A)===!0&&f.deleteAttribute("morphTarget"+A),_&&f.hasAttribute("morphNormal"+A)===!0&&f.deleteAttribute("morphNormal"+A),s[A]=0)}let S=f.morphTargetsRelative?1:1-y;m.getUniforms().setValue(n,"morphTargetBaseInfluence",S),m.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function Hm(n,e,t,i){let s=new WeakMap;function r(c){let u=i.render.frame,f=c.geometry,m=e.get(c,f);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return m}function a(){s=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var Sa=class extends kn{constructor(e,t,i,s,r,a,o,c,u,f){if(f=f!==void 0?f:Yi,f!==Yi&&f!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Yi&&(i=ki),i===void 0&&f===Ds&&(i=$i),super(null,s,r,a,o,c,f,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kh=new kn,Qh=new Sa(1,1);Qh.compareFunction=$h;var eu=new ma,tu=new jo,nu=new ba,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Hs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Va(n,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function $m(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Ym(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;gh.set(i),n.uniformMatrix2fv(this.addr,!1,gh),nn(t,i)}}function jm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;mh.set(i),n.uniformMatrix3fv(this.addr,!1,mh),nn(t,i)}}function Zm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;ph.set(i),n.uniformMatrix4fv(this.addr,!1,ph),nn(t,i)}}function Jm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Km(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function Qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function t0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function i0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function s0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function r0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Qh:Kh;t.setTexture2D(e||r,s)}function a0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tu,s)}function o0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||nu,s)}function l0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||eu,s)}function c0(n){switch(n){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return $m;case 35674:return Ym;case 35675:return jm;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Km;case 35668:case 35672:return Qm;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(n,e){n.uniform1fv(this.addr,e)}function u0(n,e){let t=Hs(e,this.size,2);n.uniform2fv(this.addr,t)}function f0(n,e){let t=Hs(e,this.size,3);n.uniform3fv(this.addr,t)}function d0(n,e){let t=Hs(e,this.size,4);n.uniform4fv(this.addr,t)}function p0(n,e){let t=Hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m0(n,e){let t=Hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g0(n,e){let t=Hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y0(n,e){n.uniform1iv(this.addr,e)}function _0(n,e){n.uniform2iv(this.addr,e)}function x0(n,e){n.uniform3iv(this.addr,e)}function v0(n,e){n.uniform4iv(this.addr,e)}function b0(n,e){n.uniform1uiv(this.addr,e)}function M0(n,e){n.uniform2uiv(this.addr,e)}function S0(n,e){n.uniform3uiv(this.addr,e)}function w0(n,e){n.uniform4uiv(this.addr,e)}function T0(n,e,t){let i=this.cache,s=e.length,r=Va(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kh,r[a])}function E0(n,e,t){let i=this.cache,s=e.length,r=Va(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tu,r[a])}function A0(n,e,t){let i=this.cache,s=e.length,r=Va(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||nu,r[a])}function C0(n,e,t){let i=this.cache,s=e.length,r=Va(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||eu,r[a])}function R0(n){switch(n){case 5126:return h0;case 35664:return u0;case 35665:return f0;case 35666:return d0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return y0;case 35667:case 35671:return _0;case 35668:case 35672:return x0;case 35669:case 35673:return v0;case 5125:return b0;case 36294:return M0;case 36295:return S0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return C0}}var Qo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c0(t.type)}},el=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R0(t.type)}},tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Do=/(\w+)(\])?(\[|\.)?/g;function yh(n,e){n.seq.push(e),n.map[e.id]=e}function P0(n,e,t){let i=n.name,s=i.length;for(Do.lastIndex=0;;){let r=Do.exec(i),a=Do.lastIndex,o=r[1],c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){yh(t,u===void 0?new Qo(o,n,e):new el(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new tl(o),yh(t,m)),t=m}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);P0(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function _h(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var L0=37297,k0=0;function I0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function U0(n){let e=kt.getPrimaries(kt.workingColorSpace),t=kt.getPrimaries(n),i;switch(e===t?i="":e===ua&&t===ha?i="LinearDisplayP3ToLinearSRGB":e===ha&&t===ua&&(i="LinearSRGBToLinearDisplayP3"),n){case vi:case za:return[i,"LinearTransferOETF"];case qt:case kl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function xh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+I0(n.getShaderSource(e),a)}else return s}function D0(n,e){let t=U0(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function N0(n,e){let t;switch(e){case Qu:t="Linear";break;case ef:t="Reinhard";break;case tf:t="OptimizedCineon";break;case nf:t="ACESFilmic";break;case rf:t="AgX";break;case sf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function O0(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Cs).join(`
`)}function F0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Cs).join(`
`)}function B0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function z0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Cs(n){return n!==""}function vh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(n){return n.replace(V0,H0)}var G0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function H0(n,e){let t=_t[e];if(t===void 0){let i=G0.get(e);if(i!==void 0)t=_t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nl(t)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(n){return n.replace(W0,X0)}function X0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function q0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Au?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function $0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Us:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y0(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(e="ENVMAP_MODE_REFRACTION"),e}function j0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Rl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ju:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function Z0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function J0(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=q0(t),u=$0(t),f=Y0(t),m=j0(t),g=Z0(t),x=t.isWebGL2?"":O0(t),w=F0(t),C=B0(r),_=s.createProgram(),y,S,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C].filter(Cs).join(`
`),y.length>0&&(y+=`
`),S=[x,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C].filter(Cs).join(`
`),S.length>0&&(S+=`
`)):(y=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),S=[x,Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?_t.tonemapping_pars_fragment:"",t.toneMapping!==Di?N0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,D0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),a=nl(a),a=vh(a,t),a=bh(a,t),o=nl(o),o=vh(o,t),o=bh(o,t),a=Mh(a),o=Mh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,y=[w,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let L=A+y+a,O=A+S+o,B=_h(s,s.VERTEX_SHADER,L),z=_h(s,s.FRAGMENT_SHADER,O);s.attachShader(_,B),s.attachShader(_,z),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function K(q){if(n.debug.checkShaderErrors){let ce=s.getProgramInfoLog(_).trim(),l=s.getShaderInfoLog(B).trim(),P=s.getShaderInfoLog(z).trim(),I=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,B,z);else{let R=xh(s,B,"vertex"),M=xh(s,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Program Info Log: `+ce+`
`+R+`
`+M)}else ce!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ce):(l===""||P==="")&&(W=!1);W&&(q.diagnostics={runnable:I,programLog:ce,vertexShader:{log:l,prefix:y},fragmentShader:{log:P,prefix:S}})}s.deleteShader(B),s.deleteShader(z),k=new ks(s,_),b=z0(s,_)}let k;this.getUniforms=function(){return k===void 0&&K(this),k};let b;this.getAttributes=function(){return b===void 0&&K(this),b};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(_,L0)),X},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=B,this.fragmentShader=z,this}var K0=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sl(e),t.set(e,i)),i}},sl=class{constructor(e){this.id=K0++,this.code=e,this.usedTimes=0}};function Q0(n,e,t,i,s,r,a){let o=new ya,c=new il,u=[],f=s.isWebGL2,m=s.logarithmicDepthBuffer,g=s.vertexTextures,x=s.precision,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(k){return k===0?"uv":`uv${k}`}function _(k,b,X,q,ce){let l=q.fog,P=ce.geometry,I=k.isMeshStandardMaterial?q.environment:null,W=(k.isMeshStandardMaterial?t:e).get(k.envMap||I),R=W&&W.mapping===Ba?W.image.height:null,M=w[k.type];k.precision!==null&&(x=s.getMaxPrecision(k.precision),x!==k.precision&&console.warn("THREE.WebGLProgram.getParameters:",k.precision,"not supported, using",x,"instead."));let T=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,U=T!==void 0?T.length:0,ee=0;P.morphAttributes.position!==void 0&&(ee=1),P.morphAttributes.normal!==void 0&&(ee=2),P.morphAttributes.color!==void 0&&(ee=3);let j,ne,ae,ve;if(M){let Zt=ii[M];j=Zt.vertexShader,ne=Zt.fragmentShader}else j=k.vertexShader,ne=k.fragmentShader,c.update(k),ae=c.getVertexShaderID(k),ve=c.getFragmentShaderID(k);let Te=n.getRenderTarget(),Ie=ce.isInstancedMesh===!0,Ge=ce.isBatchedMesh===!0,qe=!!k.map,Qe=!!k.matcap,Y=!!W,Ce=!!k.aoMap,pe=!!k.lightMap,xe=!!k.bumpMap,de=!!k.normalMap,$e=!!k.displacementMap,Ne=!!k.emissiveMap,F=!!k.metalnessMap,D=!!k.roughnessMap,re=k.anisotropy>0,me=k.clearcoat>0,ge=k.iridescence>0,_e=k.sheen>0,Ve=k.transmission>0,Ue=re&&!!k.anisotropyMap,We=me&&!!k.clearcoatMap,it=me&&!!k.clearcoatNormalMap,ct=me&&!!k.clearcoatRoughnessMap,be=ge&&!!k.iridescenceMap,yt=ge&&!!k.iridescenceThicknessMap,Oe=_e&&!!k.sheenColorMap,tt=_e&&!!k.sheenRoughnessMap,et=!!k.specularMap,Me=!!k.specularColorMap,at=!!k.specularIntensityMap,bt=Ve&&!!k.transmissionMap,Nt=Ve&&!!k.thicknessMap,ft=!!k.gradientMap,Se=!!k.alphaMap,J=k.alphaTest>0,Re=!!k.alphaHash,ze=!!k.extensions,ht=!!P.attributes.uv1,Xe=!!P.attributes.uv2,Tt=!!P.attributes.uv3,At=Di;return k.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(At=n.toneMapping),{isWebGL2:f,shaderID:M,shaderType:k.type,shaderName:k.name,vertexShader:j,fragmentShader:ne,defines:k.defines,customVertexShaderID:ae,customFragmentShaderID:ve,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:x,batching:Ge,instancing:Ie,instancingColor:Ie&&ce.instanceColor!==null,supportsVertexTextures:g,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:vi,map:qe,matcap:Qe,envMap:Y,envMapMode:Y&&W.mapping,envMapCubeUVHeight:R,aoMap:Ce,lightMap:pe,bumpMap:xe,normalMap:de,displacementMap:g&&$e,emissiveMap:Ne,normalMapObjectSpace:de&&k.normalMapType===yf,normalMapTangentSpace:de&&k.normalMapType===Ll,metalnessMap:F,roughnessMap:D,anisotropy:re,anisotropyMap:Ue,clearcoat:me,clearcoatMap:We,clearcoatNormalMap:it,clearcoatRoughnessMap:ct,iridescence:ge,iridescenceMap:be,iridescenceThicknessMap:yt,sheen:_e,sheenColorMap:Oe,sheenRoughnessMap:tt,specularMap:et,specularColorMap:Me,specularIntensityMap:at,transmission:Ve,transmissionMap:bt,thicknessMap:Nt,gradientMap:ft,opaque:k.transparent===!1&&k.blending===Ps,alphaMap:Se,alphaTest:J,alphaHash:Re,combine:k.combine,mapUv:qe&&C(k.map.channel),aoMapUv:Ce&&C(k.aoMap.channel),lightMapUv:pe&&C(k.lightMap.channel),bumpMapUv:xe&&C(k.bumpMap.channel),normalMapUv:de&&C(k.normalMap.channel),displacementMapUv:$e&&C(k.displacementMap.channel),emissiveMapUv:Ne&&C(k.emissiveMap.channel),metalnessMapUv:F&&C(k.metalnessMap.channel),roughnessMapUv:D&&C(k.roughnessMap.channel),anisotropyMapUv:Ue&&C(k.anisotropyMap.channel),clearcoatMapUv:We&&C(k.clearcoatMap.channel),clearcoatNormalMapUv:it&&C(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&C(k.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&C(k.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&C(k.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&C(k.sheenColorMap.channel),sheenRoughnessMapUv:tt&&C(k.sheenRoughnessMap.channel),specularMapUv:et&&C(k.specularMap.channel),specularColorMapUv:Me&&C(k.specularColorMap.channel),specularIntensityMapUv:at&&C(k.specularIntensityMap.channel),transmissionMapUv:bt&&C(k.transmissionMap.channel),thicknessMapUv:Nt&&C(k.thicknessMap.channel),alphaMapUv:Se&&C(k.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(de||re),vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:ht,vertexUv2s:Xe,vertexUv3s:Tt,pointsUvs:ce.isPoints===!0&&!!P.attributes.uv&&(qe||Se),fog:!!l,useFog:k.fog===!0,fogExp2:l&&l.isFogExp2,flatShading:k.flatShading===!0,sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:m,skinning:ce.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:ee,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:k.dithering,shadowMapEnabled:n.shadowMap.enabled&&X.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,useLegacyLights:n._useLegacyLights,decodeVideoTexture:qe&&k.map.isVideoTexture===!0&&kt.getTransfer(k.map.colorSpace)===Bt,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===_i,flipSided:k.side===Rn,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionDerivatives:ze&&k.extensions.derivatives===!0,extensionFragDepth:ze&&k.extensions.fragDepth===!0,extensionDrawBuffers:ze&&k.extensions.drawBuffers===!0,extensionShaderTextureLOD:ze&&k.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ze&&k.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()}}function y(k){let b=[];if(k.shaderID?b.push(k.shaderID):(b.push(k.customVertexShaderID),b.push(k.customFragmentShaderID)),k.defines!==void 0)for(let X in k.defines)b.push(X),b.push(k.defines[X]);return k.isRawShaderMaterial===!1&&(S(b,k),A(b,k),b.push(n.outputColorSpace)),b.push(k.customProgramCacheKey),b.join()}function S(k,b){k.push(b.precision),k.push(b.outputColorSpace),k.push(b.envMapMode),k.push(b.envMapCubeUVHeight),k.push(b.mapUv),k.push(b.alphaMapUv),k.push(b.lightMapUv),k.push(b.aoMapUv),k.push(b.bumpMapUv),k.push(b.normalMapUv),k.push(b.displacementMapUv),k.push(b.emissiveMapUv),k.push(b.metalnessMapUv),k.push(b.roughnessMapUv),k.push(b.anisotropyMapUv),k.push(b.clearcoatMapUv),k.push(b.clearcoatNormalMapUv),k.push(b.clearcoatRoughnessMapUv),k.push(b.iridescenceMapUv),k.push(b.iridescenceThicknessMapUv),k.push(b.sheenColorMapUv),k.push(b.sheenRoughnessMapUv),k.push(b.specularMapUv),k.push(b.specularColorMapUv),k.push(b.specularIntensityMapUv),k.push(b.transmissionMapUv),k.push(b.thicknessMapUv),k.push(b.combine),k.push(b.fogExp2),k.push(b.sizeAttenuation),k.push(b.morphTargetsCount),k.push(b.morphAttributeCount),k.push(b.numDirLights),k.push(b.numPointLights),k.push(b.numSpotLights),k.push(b.numSpotLightMaps),k.push(b.numHemiLights),k.push(b.numRectAreaLights),k.push(b.numDirLightShadows),k.push(b.numPointLightShadows),k.push(b.numSpotLightShadows),k.push(b.numSpotLightShadowsWithMaps),k.push(b.numLightProbes),k.push(b.shadowMapType),k.push(b.toneMapping),k.push(b.numClippingPlanes),k.push(b.numClipIntersection),k.push(b.depthPacking)}function A(k,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),k.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),k.push(o.mask)}function L(k){let b=w[k.type],X;if(b){let q=ii[b];X=Gf.clone(q.uniforms)}else X=k.uniforms;return X}function O(k,b){let X;for(let q=0,ce=u.length;q<ce;q++){let l=u[q];if(l.cacheKey===b){X=l,++X.usedTimes;break}}return X===void 0&&(X=new J0(n,b,k,r),u.push(X)),X}function B(k){if(--k.usedTimes===0){let b=u.indexOf(k);u[b]=u[u.length-1],u.pop(),k.destroy()}}function z(k){c.remove(k)}function K(){c.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:L,acquireProgram:O,releaseProgram:B,releaseShaderCache:z,programs:u,dispose:K}}function eg(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function tg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Th(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(m,g,x,w,C,_){let y=n[e];return y===void 0?(y={id:m.id,object:m,geometry:g,material:x,groupOrder:w,renderOrder:m.renderOrder,z:C,group:_},n[e]=y):(y.id=m.id,y.object=m,y.geometry=g,y.material=x,y.groupOrder=w,y.renderOrder=m.renderOrder,y.z=C,y.group=_),e++,y}function o(m,g,x,w,C,_){let y=a(m,g,x,w,C,_);x.transmission>0?i.push(y):x.transparent===!0?s.push(y):t.push(y)}function c(m,g,x,w,C,_){let y=a(m,g,x,w,C,_);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function u(m,g){t.length>1&&t.sort(m||tg),i.length>1&&i.sort(g||wh),s.length>1&&s.sort(g||wh)}function f(){for(let m=e,g=n.length;m<g;m++){let x=n[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:f,sort:u}}function ng(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Th,n.set(i,[a])):s>=r.length?(a=new Th,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ig(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new te,color:new Je};break;case"SpotLight":t={position:new te,direction:new te,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new te,halfWidth:new te,halfHeight:new te};break}return n[e.id]=t,t}}}function sg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rg=0;function ag(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function og(n,e){let t=new ig,i=sg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new te);let r=new te,a=new jt,o=new jt;function c(f,m){let g=0,x=0,w=0;for(let q=0;q<9;q++)s.probe[q].set(0,0,0);let C=0,_=0,y=0,S=0,A=0,L=0,O=0,B=0,z=0,K=0,k=0;f.sort(ag);let b=m===!0?Math.PI:1;for(let q=0,ce=f.length;q<ce;q++){let l=f[q],P=l.color,I=l.intensity,W=l.distance,R=l.shadow&&l.shadow.map?l.shadow.map.texture:null;if(l.isAmbientLight)g+=P.r*I*b,x+=P.g*I*b,w+=P.b*I*b;else if(l.isLightProbe){for(let M=0;M<9;M++)s.probe[M].addScaledVector(l.sh.coefficients[M],I);k++}else if(l.isDirectionalLight){let M=t.get(l);if(M.color.copy(l.color).multiplyScalar(l.intensity*b),l.castShadow){let T=l.shadow,U=i.get(l);U.shadowBias=T.bias,U.shadowNormalBias=T.normalBias,U.shadowRadius=T.radius,U.shadowMapSize=T.mapSize,s.directionalShadow[C]=U,s.directionalShadowMap[C]=R,s.directionalShadowMatrix[C]=l.shadow.matrix,L++}s.directional[C]=M,C++}else if(l.isSpotLight){let M=t.get(l);M.position.setFromMatrixPosition(l.matrixWorld),M.color.copy(P).multiplyScalar(I*b),M.distance=W,M.coneCos=Math.cos(l.angle),M.penumbraCos=Math.cos(l.angle*(1-l.penumbra)),M.decay=l.decay,s.spot[y]=M;let T=l.shadow;if(l.map&&(s.spotLightMap[z]=l.map,z++,T.updateMatrices(l),l.castShadow&&K++),s.spotLightMatrix[y]=T.matrix,l.castShadow){let U=i.get(l);U.shadowBias=T.bias,U.shadowNormalBias=T.normalBias,U.shadowRadius=T.radius,U.shadowMapSize=T.mapSize,s.spotShadow[y]=U,s.spotShadowMap[y]=R,B++}y++}else if(l.isRectAreaLight){let M=t.get(l);M.color.copy(P).multiplyScalar(I),M.halfWidth.set(l.width*.5,0,0),M.halfHeight.set(0,l.height*.5,0),s.rectArea[S]=M,S++}else if(l.isPointLight){let M=t.get(l);if(M.color.copy(l.color).multiplyScalar(l.intensity*b),M.distance=l.distance,M.decay=l.decay,l.castShadow){let T=l.shadow,U=i.get(l);U.shadowBias=T.bias,U.shadowNormalBias=T.normalBias,U.shadowRadius=T.radius,U.shadowMapSize=T.mapSize,U.shadowCameraNear=T.camera.near,U.shadowCameraFar=T.camera.far,s.pointShadow[_]=U,s.pointShadowMap[_]=R,s.pointShadowMatrix[_]=l.shadow.matrix,O++}s.point[_]=M,_++}else if(l.isHemisphereLight){let M=t.get(l);M.skyColor.copy(l.color).multiplyScalar(I*b),M.groundColor.copy(l.groundColor).multiplyScalar(I*b),s.hemi[A]=M,A++}}S>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Be.LTC_FLOAT_1,s.rectAreaLTC2=Be.LTC_FLOAT_2):(s.rectAreaLTC1=Be.LTC_HALF_1,s.rectAreaLTC2=Be.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Be.LTC_FLOAT_1,s.rectAreaLTC2=Be.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Be.LTC_HALF_1,s.rectAreaLTC2=Be.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=g,s.ambient[1]=x,s.ambient[2]=w;let X=s.hash;(X.directionalLength!==C||X.pointLength!==_||X.spotLength!==y||X.rectAreaLength!==S||X.hemiLength!==A||X.numDirectionalShadows!==L||X.numPointShadows!==O||X.numSpotShadows!==B||X.numSpotMaps!==z||X.numLightProbes!==k)&&(s.directional.length=C,s.spot.length=y,s.rectArea.length=S,s.point.length=_,s.hemi.length=A,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=B,s.spotShadowMap.length=B,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=B+z-K,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=K,s.numLightProbes=k,X.directionalLength=C,X.pointLength=_,X.spotLength=y,X.rectAreaLength=S,X.hemiLength=A,X.numDirectionalShadows=L,X.numPointShadows=O,X.numSpotShadows=B,X.numSpotMaps=z,X.numLightProbes=k,s.version=rg++)}function u(f,m){let g=0,x=0,w=0,C=0,_=0,y=m.matrixWorldInverse;for(let S=0,A=f.length;S<A;S++){let L=f[S];if(L.isDirectionalLight){let O=s.directional[g];O.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(y),g++}else if(L.isSpotLight){let O=s.spot[w];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(y),O.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(y),w++}else if(L.isRectAreaLight){let O=s.rectArea[C];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(y),o.identity(),a.copy(L.matrixWorld),a.premultiply(y),o.extractRotation(a),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),O.halfWidth.applyMatrix4(o),O.halfHeight.applyMatrix4(o),C++}else if(L.isPointLight){let O=s.point[x];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(y),x++}else if(L.isHemisphereLight){let O=s.hemi[_];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(y),_++}}}return{setup:c,setupView:u,state:s}}function Eh(n,e){let t=new og(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(m){i.push(m)}function o(m){s.push(m)}function c(m){t.setup(i,m)}function u(m){t.setupView(i,m)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function lg(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),c;return o===void 0?(c=new Eh(n,e),t.set(r,[c])):a>=o.length?(c=new Eh(n,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var rl=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},cg=`void main() {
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
}`;function ug(n,e,t){let i=new ur,s=new Le,r=new Le,a=new $t,o=new rl({depthPacking:gf}),c=new al,u={},f=t.maxTextureSize,m={[Oi]:Rn,[Rn]:Oi,[_i]:_i},g=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:cg,fragmentShader:hg}),x=g.clone();x.defines.HORIZONTAL_PASS=1;let w=new mn;w.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new Ht(w,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let y=this.type;this.render=function(B,z,K){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||B.length===0)return;let k=n.getRenderTarget(),b=n.getActiveCubeFace(),X=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Ui),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let ce=y!==yi&&this.type===yi,l=y===yi&&this.type!==yi;for(let P=0,I=B.length;P<I;P++){let W=B[P],R=W.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let M=R.getFrameExtents();if(s.multiply(M),r.copy(R.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/M.x),s.x=r.x*M.x,R.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/M.y),s.y=r.y*M.y,R.mapSize.y=r.y)),R.map===null||ce===!0||l===!0){let U=this.type!==yi?{minFilter:dn,magFilter:dn}:{};R.map!==null&&R.map.dispose(),R.map=new bi(s.x,s.y,U),R.map.texture.name=W.name+".shadowMap",R.camera.updateProjectionMatrix()}n.setRenderTarget(R.map),n.clear();let T=R.getViewportCount();for(let U=0;U<T;U++){let ee=R.getViewport(U);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),q.viewport(a),R.updateMatrices(W,U),i=R.getFrustum(),L(z,K,R.camera,W,this.type)}R.isPointLightShadow!==!0&&this.type===yi&&S(R,K),R.needsUpdate=!1}y=this.type,_.needsUpdate=!1,n.setRenderTarget(k,b,X)};function S(B,z){let K=e.update(C);g.defines.VSM_SAMPLES!==B.blurSamples&&(g.defines.VSM_SAMPLES=B.blurSamples,x.defines.VSM_SAMPLES=B.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new bi(s.x,s.y)),g.uniforms.shadow_pass.value=B.map.texture,g.uniforms.resolution.value=B.mapSize,g.uniforms.radius.value=B.radius,n.setRenderTarget(B.mapPass),n.clear(),n.renderBufferDirect(z,null,K,g,C,null),x.uniforms.shadow_pass.value=B.mapPass.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,n.setRenderTarget(B.map),n.clear(),n.renderBufferDirect(z,null,K,x,C,null)}function A(B,z,K,k){let b=null,X=K.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(X!==void 0)b=X;else if(b=K.isPointLight===!0?c:o,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){let q=b.uuid,ce=z.uuid,l=u[q];l===void 0&&(l={},u[q]=l);let P=l[ce];P===void 0&&(P=b.clone(),l[ce]=P,z.addEventListener("dispose",O)),b=P}if(b.visible=z.visible,b.wireframe=z.wireframe,k===yi?b.side=z.shadowSide!==null?z.shadowSide:z.side:b.side=z.shadowSide!==null?z.shadowSide:m[z.side],b.alphaMap=z.alphaMap,b.alphaTest=z.alphaTest,b.map=z.map,b.clipShadows=z.clipShadows,b.clippingPlanes=z.clippingPlanes,b.clipIntersection=z.clipIntersection,b.displacementMap=z.displacementMap,b.displacementScale=z.displacementScale,b.displacementBias=z.displacementBias,b.wireframeLinewidth=z.wireframeLinewidth,b.linewidth=z.linewidth,K.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let q=n.properties.get(b);q.light=K}return b}function L(B,z,K,k,b){if(B.visible===!1)return;if(B.layers.test(z.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&b===yi)&&(!B.frustumCulled||i.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,B.matrixWorld);let ce=e.update(B),l=B.material;if(Array.isArray(l)){let P=ce.groups;for(let I=0,W=P.length;I<W;I++){let R=P[I],M=l[R.materialIndex];if(M&&M.visible){let T=A(B,M,k,b);B.onBeforeShadow(n,B,z,K,ce,T,R),n.renderBufferDirect(K,null,ce,T,B,R),B.onAfterShadow(n,B,z,K,ce,T,R)}}}else if(l.visible){let P=A(B,l,k,b);B.onBeforeShadow(n,B,z,K,ce,P,null),n.renderBufferDirect(K,null,ce,P,B,null),B.onAfterShadow(n,B,z,K,ce,P,null)}}let q=B.children;for(let ce=0,l=q.length;ce<l;ce++)L(q[ce],z,K,k,b)}function O(B){B.target.removeEventListener("dispose",O);for(let K in u){let k=u[K],b=B.target.uuid;b in k&&(k[b].dispose(),delete k[b])}}}function fg(n,e,t){let i=t.isWebGL2;function s(){let J=!1,Re=new $t,ze=null,ht=new $t(0,0,0,0);return{setMask:function(Xe){ze!==Xe&&!J&&(n.colorMask(Xe,Xe,Xe,Xe),ze=Xe)},setLocked:function(Xe){J=Xe},setClear:function(Xe,Tt,At,Lt,Zt){Zt===!0&&(Xe*=Lt,Tt*=Lt,At*=Lt),Re.set(Xe,Tt,At,Lt),ht.equals(Re)===!1&&(n.clearColor(Xe,Tt,At,Lt),ht.copy(Re))},reset:function(){J=!1,ze=null,ht.set(-1,0,0,0)}}}function r(){let J=!1,Re=null,ze=null,ht=null;return{setTest:function(Xe){Xe?Ge(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(Xe){Re!==Xe&&!J&&(n.depthMask(Xe),Re=Xe)},setFunc:function(Xe){if(ze!==Xe){switch(Xe){case Wu:n.depthFunc(n.NEVER);break;case Xu:n.depthFunc(n.ALWAYS);break;case qu:n.depthFunc(n.LESS);break;case aa:n.depthFunc(n.LEQUAL);break;case $u:n.depthFunc(n.EQUAL);break;case Yu:n.depthFunc(n.GEQUAL);break;case ju:n.depthFunc(n.GREATER);break;case Zu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ze=Xe}},setLocked:function(Xe){J=Xe},setClear:function(Xe){ht!==Xe&&(n.clearDepth(Xe),ht=Xe)},reset:function(){J=!1,Re=null,ze=null,ht=null}}}function a(){let J=!1,Re=null,ze=null,ht=null,Xe=null,Tt=null,At=null,Lt=null,Zt=null;return{setTest:function(nt){J||(nt?Ge(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(nt){Re!==nt&&!J&&(n.stencilMask(nt),Re=nt)},setFunc:function(nt,Ot,En){(ze!==nt||ht!==Ot||Xe!==En)&&(n.stencilFunc(nt,Ot,En),ze=nt,ht=Ot,Xe=En)},setOp:function(nt,Ot,En){(Tt!==nt||At!==Ot||Lt!==En)&&(n.stencilOp(nt,Ot,En),Tt=nt,At=Ot,Lt=En)},setLocked:function(nt){J=nt},setClear:function(nt){Zt!==nt&&(n.clearStencil(nt),Zt=nt)},reset:function(){J=!1,Re=null,ze=null,ht=null,Xe=null,Tt=null,At=null,Lt=null,Zt=null}}}let o=new s,c=new r,u=new a,f=new WeakMap,m=new WeakMap,g={},x={},w=new WeakMap,C=[],_=null,y=!1,S=null,A=null,L=null,O=null,B=null,z=null,K=null,k=new Je(0,0,0),b=0,X=!1,q=null,ce=null,l=null,P=null,I=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,M=0,T=n.getParameter(n.VERSION);T.indexOf("WebGL")!==-1?(M=parseFloat(/^WebGL (\d)/.exec(T)[1]),R=M>=1):T.indexOf("OpenGL ES")!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),R=M>=2);let U=null,ee={},j=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),ae=new $t().fromArray(j),ve=new $t().fromArray(ne);function Te(J,Re,ze,ht){let Xe=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(J,Tt),n.texParameteri(J,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(J,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<ze;At++)i&&(J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY)?n.texImage3D(Re,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,Xe):n.texImage2D(Re+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xe);return Tt}let Ie={};Ie[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ie[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),u.setClear(0),Ge(n.DEPTH_TEST),c.setFunc(aa),Ne(!1),F(ac),Ge(n.CULL_FACE),de(Ui);function Ge(J){g[J]!==!0&&(n.enable(J),g[J]=!0)}function qe(J){g[J]!==!1&&(n.disable(J),g[J]=!1)}function Qe(J,Re){return x[J]!==Re?(n.bindFramebuffer(J,Re),x[J]=Re,i&&(J===n.DRAW_FRAMEBUFFER&&(x[n.FRAMEBUFFER]=Re),J===n.FRAMEBUFFER&&(x[n.DRAW_FRAMEBUFFER]=Re)),!0):!1}function Y(J,Re){let ze=C,ht=!1;if(J)if(ze=w.get(Re),ze===void 0&&(ze=[],w.set(Re,ze)),J.isWebGLMultipleRenderTargets){let Xe=J.texture;if(ze.length!==Xe.length||ze[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,At=Xe.length;Tt<At;Tt++)ze[Tt]=n.COLOR_ATTACHMENT0+Tt;ze.length=Xe.length,ht=!0}}else ze[0]!==n.COLOR_ATTACHMENT0&&(ze[0]=n.COLOR_ATTACHMENT0,ht=!0);else ze[0]!==n.BACK&&(ze[0]=n.BACK,ht=!0);ht&&(t.isWebGL2?n.drawBuffers(ze):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ze))}function Ce(J){return _!==J?(n.useProgram(J),_=J,!0):!1}let pe={[Xi]:n.FUNC_ADD,[Ru]:n.FUNC_SUBTRACT,[Pu]:n.FUNC_REVERSE_SUBTRACT};if(i)pe[cc]=n.MIN,pe[hc]=n.MAX;else{let J=e.get("EXT_blend_minmax");J!==null&&(pe[cc]=J.MIN_EXT,pe[hc]=J.MAX_EXT)}let xe={[Lu]:n.ZERO,[ku]:n.ONE,[Iu]:n.SRC_COLOR,[zo]:n.SRC_ALPHA,[Bu]:n.SRC_ALPHA_SATURATE,[Ou]:n.DST_COLOR,[Du]:n.DST_ALPHA,[Uu]:n.ONE_MINUS_SRC_COLOR,[Vo]:n.ONE_MINUS_SRC_ALPHA,[Fu]:n.ONE_MINUS_DST_COLOR,[Nu]:n.ONE_MINUS_DST_ALPHA,[zu]:n.CONSTANT_COLOR,[Vu]:n.ONE_MINUS_CONSTANT_COLOR,[Gu]:n.CONSTANT_ALPHA,[Hu]:n.ONE_MINUS_CONSTANT_ALPHA};function de(J,Re,ze,ht,Xe,Tt,At,Lt,Zt,nt){if(J===Ui){y===!0&&(qe(n.BLEND),y=!1);return}if(y===!1&&(Ge(n.BLEND),y=!0),J!==Cu){if(J!==S||nt!==X){if((A!==Xi||B!==Xi)&&(n.blendEquation(n.FUNC_ADD),A=Xi,B=Xi),nt)switch(J){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}L=null,O=null,z=null,K=null,k.set(0,0,0),b=0,S=J,X=nt}return}Xe=Xe||Re,Tt=Tt||ze,At=At||ht,(Re!==A||Xe!==B)&&(n.blendEquationSeparate(pe[Re],pe[Xe]),A=Re,B=Xe),(ze!==L||ht!==O||Tt!==z||At!==K)&&(n.blendFuncSeparate(xe[ze],xe[ht],xe[Tt],xe[At]),L=ze,O=ht,z=Tt,K=At),(Lt.equals(k)===!1||Zt!==b)&&(n.blendColor(Lt.r,Lt.g,Lt.b,Zt),k.copy(Lt),b=Zt),S=J,X=!1}function $e(J,Re){J.side===_i?qe(n.CULL_FACE):Ge(n.CULL_FACE);let ze=J.side===Rn;Re&&(ze=!ze),Ne(ze),J.blending===Ps&&J.transparent===!1?de(Ui):de(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),c.setFunc(J.depthFunc),c.setTest(J.depthTest),c.setMask(J.depthWrite),o.setMask(J.colorWrite);let ht=J.stencilWrite;u.setTest(ht),ht&&(u.setMask(J.stencilWriteMask),u.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),u.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),re(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?Ge(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(J){q!==J&&(J?n.frontFace(n.CW):n.frontFace(n.CCW),q=J)}function F(J){J!==Tu?(Ge(n.CULL_FACE),J!==ce&&(J===ac?n.cullFace(n.BACK):J===Eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),ce=J}function D(J){J!==l&&(R&&n.lineWidth(J),l=J)}function re(J,Re,ze){J?(Ge(n.POLYGON_OFFSET_FILL),(P!==Re||I!==ze)&&(n.polygonOffset(Re,ze),P=Re,I=ze)):qe(n.POLYGON_OFFSET_FILL)}function me(J){J?Ge(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function ge(J){J===void 0&&(J=n.TEXTURE0+W-1),U!==J&&(n.activeTexture(J),U=J)}function _e(J,Re,ze){ze===void 0&&(U===null?ze=n.TEXTURE0+W-1:ze=U);let ht=ee[ze];ht===void 0&&(ht={type:void 0,texture:void 0},ee[ze]=ht),(ht.type!==J||ht.texture!==Re)&&(U!==ze&&(n.activeTexture(ze),U=ze),n.bindTexture(J,Re||Ie[J]),ht.type=J,ht.texture=Re)}function Ve(){let J=ee[U];J!==void 0&&J.type!==void 0&&(n.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function We(){try{n.compressedTexImage3D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ct(){try{n.texSubImage3D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function be(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function yt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Oe(){try{n.texStorage2D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function tt(){try{n.texStorage3D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function et(){try{n.texImage2D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Me(){try{n.texImage3D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function at(J){ae.equals(J)===!1&&(n.scissor(J.x,J.y,J.z,J.w),ae.copy(J))}function bt(J){ve.equals(J)===!1&&(n.viewport(J.x,J.y,J.z,J.w),ve.copy(J))}function Nt(J,Re){let ze=m.get(Re);ze===void 0&&(ze=new WeakMap,m.set(Re,ze));let ht=ze.get(J);ht===void 0&&(ht=n.getUniformBlockIndex(Re,J.name),ze.set(J,ht))}function ft(J,Re){let ht=m.get(Re).get(J);f.get(Re)!==ht&&(n.uniformBlockBinding(Re,ht,J.__bindingPointIndex),f.set(Re,ht))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),g={},U=null,ee={},x={},w=new WeakMap,C=[],_=null,y=!1,S=null,A=null,L=null,O=null,B=null,z=null,K=null,k=new Je(0,0,0),b=0,X=!1,q=null,ce=null,l=null,P=null,I=null,ae.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),u.reset()}return{buffers:{color:o,depth:c,stencil:u},enable:Ge,disable:qe,bindFramebuffer:Qe,drawBuffers:Y,useProgram:Ce,setBlending:de,setMaterial:$e,setFlipSided:Ne,setCullFace:F,setLineWidth:D,setPolygonOffset:re,setScissorTest:me,activeTexture:ge,bindTexture:_e,unbindTexture:Ve,compressedTexImage2D:Ue,compressedTexImage3D:We,texImage2D:et,texImage3D:Me,updateUBOMapping:Nt,uniformBlockBinding:ft,texStorage2D:Oe,texStorage3D:tt,texSubImage2D:it,texSubImage3D:ct,compressedTexSubImage2D:be,compressedTexSubImage3D:yt,scissor:at,viewport:bt,reset:Se}}function dg(n,e,t,i,s,r,a){let o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,m,g=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(F,D){return x?new OffscreenCanvas(F,D):hr("canvas")}function C(F,D,re,me){let ge=1;if((F.width>me||F.height>me)&&(ge=me/Math.max(F.width,F.height)),ge<1||D===!0)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap){let _e=D?$o:Math.floor,Ve=_e(ge*F.width),Ue=_e(ge*F.height);m===void 0&&(m=w(Ve,Ue));let We=re?w(Ve,Ue):m;return We.width=Ve,We.height=Ue,We.getContext("2d").drawImage(F,0,0,Ve,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+Ve+"x"+Ue+")."),We}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),F;return F}function _(F){return Hc(F.width)&&Hc(F.height)}function y(F){return o?!1:F.wrapS!==Yn||F.wrapT!==Yn||F.minFilter!==dn&&F.minFilter!==Fn}function S(F,D){return F.generateMipmaps&&D&&F.minFilter!==dn&&F.minFilter!==Fn}function A(F){n.generateMipmap(F)}function L(F,D,re,me,ge=!1){if(o===!1)return D;if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let _e=D;if(D===n.RED&&(re===n.FLOAT&&(_e=n.R32F),re===n.HALF_FLOAT&&(_e=n.R16F),re===n.UNSIGNED_BYTE&&(_e=n.R8)),D===n.RED_INTEGER&&(re===n.UNSIGNED_BYTE&&(_e=n.R8UI),re===n.UNSIGNED_SHORT&&(_e=n.R16UI),re===n.UNSIGNED_INT&&(_e=n.R32UI),re===n.BYTE&&(_e=n.R8I),re===n.SHORT&&(_e=n.R16I),re===n.INT&&(_e=n.R32I)),D===n.RG&&(re===n.FLOAT&&(_e=n.RG32F),re===n.HALF_FLOAT&&(_e=n.RG16F),re===n.UNSIGNED_BYTE&&(_e=n.RG8)),D===n.RGBA){let Ve=ge?ca:kt.getTransfer(me);re===n.FLOAT&&(_e=n.RGBA32F),re===n.HALF_FLOAT&&(_e=n.RGBA16F),re===n.UNSIGNED_BYTE&&(_e=Ve===Bt?n.SRGB8_ALPHA8:n.RGBA8),re===n.UNSIGNED_SHORT_4_4_4_4&&(_e=n.RGBA4),re===n.UNSIGNED_SHORT_5_5_5_1&&(_e=n.RGB5_A1)}return(_e===n.R16F||_e===n.R32F||_e===n.RG16F||_e===n.RG32F||_e===n.RGBA16F||_e===n.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function O(F,D,re){return S(F,re)===!0||F.isFramebufferTexture&&F.minFilter!==dn&&F.minFilter!==Fn?Math.log2(Math.max(D.width,D.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?D.mipmaps.length:1}function B(F){return F===dn||F===uc||F===so?n.NEAREST:n.LINEAR}function z(F){let D=F.target;D.removeEventListener("dispose",z),k(D),D.isVideoTexture&&f.delete(D)}function K(F){let D=F.target;D.removeEventListener("dispose",K),X(D)}function k(F){let D=i.get(F);if(D.__webglInit===void 0)return;let re=F.source,me=g.get(re);if(me){let ge=me[D.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&b(F),Object.keys(me).length===0&&g.delete(re)}i.remove(F)}function b(F){let D=i.get(F);n.deleteTexture(D.__webglTexture);let re=F.source,me=g.get(re);delete me[D.__cacheKey],a.memory.textures--}function X(F){let D=F.texture,re=i.get(F),me=i.get(D);if(me.__webglTexture!==void 0&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(re.__webglFramebuffer[ge]))for(let _e=0;_e<re.__webglFramebuffer[ge].length;_e++)n.deleteFramebuffer(re.__webglFramebuffer[ge][_e]);else n.deleteFramebuffer(re.__webglFramebuffer[ge]);re.__webglDepthbuffer&&n.deleteRenderbuffer(re.__webglDepthbuffer[ge])}else{if(Array.isArray(re.__webglFramebuffer))for(let ge=0;ge<re.__webglFramebuffer.length;ge++)n.deleteFramebuffer(re.__webglFramebuffer[ge]);else n.deleteFramebuffer(re.__webglFramebuffer);if(re.__webglDepthbuffer&&n.deleteRenderbuffer(re.__webglDepthbuffer),re.__webglMultisampledFramebuffer&&n.deleteFramebuffer(re.__webglMultisampledFramebuffer),re.__webglColorRenderbuffer)for(let ge=0;ge<re.__webglColorRenderbuffer.length;ge++)re.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(re.__webglColorRenderbuffer[ge]);re.__webglDepthRenderbuffer&&n.deleteRenderbuffer(re.__webglDepthRenderbuffer)}if(F.isWebGLMultipleRenderTargets)for(let ge=0,_e=D.length;ge<_e;ge++){let Ve=i.get(D[ge]);Ve.__webglTexture&&(n.deleteTexture(Ve.__webglTexture),a.memory.textures--),i.remove(D[ge])}i.remove(D),i.remove(F)}let q=0;function ce(){q=0}function l(){let F=q;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),q+=1,F}function P(F){let D=[];return D.push(F.wrapS),D.push(F.wrapT),D.push(F.wrapR||0),D.push(F.magFilter),D.push(F.minFilter),D.push(F.anisotropy),D.push(F.internalFormat),D.push(F.format),D.push(F.type),D.push(F.generateMipmaps),D.push(F.premultiplyAlpha),D.push(F.flipY),D.push(F.unpackAlignment),D.push(F.colorSpace),D.join()}function I(F,D){let re=i.get(F);if(F.isVideoTexture&&$e(F),F.isRenderTargetTexture===!1&&F.version>0&&re.__version!==F.version){let me=F.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(re,F,D);return}}t.bindTexture(n.TEXTURE_2D,re.__webglTexture,n.TEXTURE0+D)}function W(F,D){let re=i.get(F);if(F.version>0&&re.__version!==F.version){ae(re,F,D);return}t.bindTexture(n.TEXTURE_2D_ARRAY,re.__webglTexture,n.TEXTURE0+D)}function R(F,D){let re=i.get(F);if(F.version>0&&re.__version!==F.version){ae(re,F,D);return}t.bindTexture(n.TEXTURE_3D,re.__webglTexture,n.TEXTURE0+D)}function M(F,D){let re=i.get(F);if(F.version>0&&re.__version!==F.version){ve(re,F,D);return}t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture,n.TEXTURE0+D)}let T={[Zn]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},U={[dn]:n.NEAREST,[uc]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[af]:n.LINEAR_MIPMAP_NEAREST,[lr]:n.LINEAR_MIPMAP_LINEAR},ee={[_f]:n.NEVER,[wf]:n.ALWAYS,[xf]:n.LESS,[$h]:n.LEQUAL,[vf]:n.EQUAL,[Sf]:n.GEQUAL,[bf]:n.GREATER,[Mf]:n.NOTEQUAL};function j(F,D,re){if(re?(n.texParameteri(F,n.TEXTURE_WRAP_S,T[D.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,T[D.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,T[D.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,U[D.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,U[D.minFilter])):(n.texParameteri(F,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(F,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(D.wrapS!==Yn||D.wrapT!==Yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(F,n.TEXTURE_MAG_FILTER,B(D.magFilter)),n.texParameteri(F,n.TEXTURE_MIN_FILTER,B(D.minFilter)),D.minFilter!==dn&&D.minFilter!==Fn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),D.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,ee[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let me=e.get("EXT_texture_filter_anisotropic");if(D.magFilter===dn||D.minFilter!==so&&D.minFilter!==lr||D.type===Ii&&e.has("OES_texture_float_linear")===!1||o===!1&&D.type===cr&&e.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||i.get(D).__currentAnisotropy)&&(n.texParameterf(F,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy)}}function ne(F,D){let re=!1;F.__webglInit===void 0&&(F.__webglInit=!0,D.addEventListener("dispose",z));let me=D.source,ge=g.get(me);ge===void 0&&(ge={},g.set(me,ge));let _e=P(D);if(_e!==F.__cacheKey){ge[_e]===void 0&&(ge[_e]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,re=!0),ge[_e].usedTimes++;let Ve=ge[F.__cacheKey];Ve!==void 0&&(ge[F.__cacheKey].usedTimes--,Ve.usedTimes===0&&b(D)),F.__cacheKey=_e,F.__webglTexture=ge[_e].texture}return re}function ae(F,D,re){let me=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(me=n.TEXTURE_3D);let ge=ne(F,D),_e=D.source;t.bindTexture(me,F.__webglTexture,n.TEXTURE0+re);let Ve=i.get(_e);if(_e.version!==Ve.__version||ge===!0){t.activeTexture(n.TEXTURE0+re);let Ue=kt.getPrimaries(kt.workingColorSpace),We=D.colorSpace===Bn?null:kt.getPrimaries(D.colorSpace),it=D.colorSpace===Bn||Ue===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ct=y(D)&&_(D.image)===!1,be=C(D.image,ct,!1,s.maxTextureSize);be=Ne(D,be);let yt=_(be)||o,Oe=r.convert(D.format,D.colorSpace),tt=r.convert(D.type),et=L(D.internalFormat,Oe,tt,D.colorSpace,D.isVideoTexture);j(me,D,yt);let Me,at=D.mipmaps,bt=o&&D.isVideoTexture!==!0&&et!==Xh,Nt=Ve.__version===void 0||ge===!0,ft=O(D,be,yt);if(D.isDepthTexture)et=n.DEPTH_COMPONENT,o?D.type===Ii?et=n.DEPTH_COMPONENT32F:D.type===ki?et=n.DEPTH_COMPONENT24:D.type===$i?et=n.DEPTH24_STENCIL8:et=n.DEPTH_COMPONENT16:D.type===Ii&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===Yi&&et===n.DEPTH_COMPONENT&&D.type!==Pl&&D.type!==ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=ki,tt=r.convert(D.type)),D.format===Ds&&et===n.DEPTH_COMPONENT&&(et=n.DEPTH_STENCIL,D.type!==$i&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=$i,tt=r.convert(D.type))),Nt&&(bt?t.texStorage2D(n.TEXTURE_2D,1,et,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,et,be.width,be.height,0,Oe,tt,null));else if(D.isDataTexture)if(at.length>0&&yt){bt&&Nt&&t.texStorage2D(n.TEXTURE_2D,ft,et,at[0].width,at[0].height);for(let Se=0,J=at.length;Se<J;Se++)Me=at[Se],bt?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Me.width,Me.height,Oe,tt,Me.data):t.texImage2D(n.TEXTURE_2D,Se,et,Me.width,Me.height,0,Oe,tt,Me.data);D.generateMipmaps=!1}else bt?(Nt&&t.texStorage2D(n.TEXTURE_2D,ft,et,be.width,be.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,Oe,tt,be.data)):t.texImage2D(n.TEXTURE_2D,0,et,be.width,be.height,0,Oe,tt,be.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){bt&&Nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ft,et,at[0].width,at[0].height,be.depth);for(let Se=0,J=at.length;Se<J;Se++)Me=at[Se],D.format!==jn?Oe!==null?bt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Me.width,Me.height,be.depth,Oe,Me.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,et,Me.width,Me.height,be.depth,0,Me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Me.width,Me.height,be.depth,Oe,tt,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,et,Me.width,Me.height,be.depth,0,Oe,tt,Me.data)}else{bt&&Nt&&t.texStorage2D(n.TEXTURE_2D,ft,et,at[0].width,at[0].height);for(let Se=0,J=at.length;Se<J;Se++)Me=at[Se],D.format!==jn?Oe!==null?bt?t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,Me.width,Me.height,Oe,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,et,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Me.width,Me.height,Oe,tt,Me.data):t.texImage2D(n.TEXTURE_2D,Se,et,Me.width,Me.height,0,Oe,tt,Me.data)}else if(D.isDataArrayTexture)bt?(Nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ft,et,be.width,be.height,be.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Oe,tt,be.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,et,be.width,be.height,be.depth,0,Oe,tt,be.data);else if(D.isData3DTexture)bt?(Nt&&t.texStorage3D(n.TEXTURE_3D,ft,et,be.width,be.height,be.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Oe,tt,be.data)):t.texImage3D(n.TEXTURE_3D,0,et,be.width,be.height,be.depth,0,Oe,tt,be.data);else if(D.isFramebufferTexture){if(Nt)if(bt)t.texStorage2D(n.TEXTURE_2D,ft,et,be.width,be.height);else{let Se=be.width,J=be.height;for(let Re=0;Re<ft;Re++)t.texImage2D(n.TEXTURE_2D,Re,et,Se,J,0,Oe,tt,null),Se>>=1,J>>=1}}else if(at.length>0&&yt){bt&&Nt&&t.texStorage2D(n.TEXTURE_2D,ft,et,at[0].width,at[0].height);for(let Se=0,J=at.length;Se<J;Se++)Me=at[Se],bt?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Oe,tt,Me):t.texImage2D(n.TEXTURE_2D,Se,et,Oe,tt,Me);D.generateMipmaps=!1}else bt?(Nt&&t.texStorage2D(n.TEXTURE_2D,ft,et,be.width,be.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Oe,tt,be)):t.texImage2D(n.TEXTURE_2D,0,et,Oe,tt,be);S(D,yt)&&A(me),Ve.__version=_e.version,D.onUpdate&&D.onUpdate(D)}F.__version=D.version}function ve(F,D,re){if(D.image.length!==6)return;let me=ne(F,D),ge=D.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+re);let _e=i.get(ge);if(ge.version!==_e.__version||me===!0){t.activeTexture(n.TEXTURE0+re);let Ve=kt.getPrimaries(kt.workingColorSpace),Ue=D.colorSpace===Bn?null:kt.getPrimaries(D.colorSpace),We=D.colorSpace===Bn||Ve===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let it=D.isCompressedTexture||D.image[0].isCompressedTexture,ct=D.image[0]&&D.image[0].isDataTexture,be=[];for(let Se=0;Se<6;Se++)!it&&!ct?be[Se]=C(D.image[Se],!1,!0,s.maxCubemapSize):be[Se]=ct?D.image[Se].image:D.image[Se],be[Se]=Ne(D,be[Se]);let yt=be[0],Oe=_(yt)||o,tt=r.convert(D.format,D.colorSpace),et=r.convert(D.type),Me=L(D.internalFormat,tt,et,D.colorSpace),at=o&&D.isVideoTexture!==!0,bt=_e.__version===void 0||me===!0,Nt=O(D,yt,Oe);j(n.TEXTURE_CUBE_MAP,D,Oe);let ft;if(it){at&&bt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Me,yt.width,yt.height);for(let Se=0;Se<6;Se++){ft=be[Se].mipmaps;for(let J=0;J<ft.length;J++){let Re=ft[J];D.format!==jn?tt!==null?at?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,J,0,0,Re.width,Re.height,tt,Re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,J,Me,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,J,0,0,Re.width,Re.height,tt,et,Re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,J,Me,Re.width,Re.height,0,tt,et,Re.data)}}}else{ft=D.mipmaps,at&&bt&&(ft.length>0&&Nt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Me,be[0].width,be[0].height));for(let Se=0;Se<6;Se++)if(ct){at?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,be[Se].width,be[Se].height,tt,et,be[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Me,be[Se].width,be[Se].height,0,tt,et,be[Se].data);for(let J=0;J<ft.length;J++){let ze=ft[J].image[Se].image;at?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,J+1,0,0,ze.width,ze.height,tt,et,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,J+1,Me,ze.width,ze.height,0,tt,et,ze.data)}}else{at?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,tt,et,be[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Me,tt,et,be[Se]);for(let J=0;J<ft.length;J++){let Re=ft[J];at?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,J+1,0,0,tt,et,Re.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,J+1,Me,tt,et,Re.image[Se])}}}S(D,Oe)&&A(n.TEXTURE_CUBE_MAP),_e.__version=ge.version,D.onUpdate&&D.onUpdate(D)}F.__version=D.version}function Te(F,D,re,me,ge,_e){let Ve=r.convert(re.format,re.colorSpace),Ue=r.convert(re.type),We=L(re.internalFormat,Ve,Ue,re.colorSpace);if(!i.get(D).__hasExternalTextures){let ct=Math.max(1,D.width>>_e),be=Math.max(1,D.height>>_e);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,_e,We,ct,be,D.depth,0,Ve,Ue,null):t.texImage2D(ge,_e,We,ct,be,0,Ve,Ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),de(D)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ge,i.get(re).__webglTexture,0,xe(D)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ge,i.get(re).__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(F,D,re){if(n.bindRenderbuffer(n.RENDERBUFFER,F),D.depthBuffer&&!D.stencilBuffer){let me=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(re||de(D)){let ge=D.depthTexture;ge&&ge.isDepthTexture&&(ge.type===Ii?me=n.DEPTH_COMPONENT32F:ge.type===ki&&(me=n.DEPTH_COMPONENT24));let _e=xe(D);de(D)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,me,D.width,D.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,me,D.width,D.height)}else n.renderbufferStorage(n.RENDERBUFFER,me,D.width,D.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,F)}else if(D.depthBuffer&&D.stencilBuffer){let me=xe(D);re&&de(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,n.DEPTH24_STENCIL8,D.width,D.height):de(D)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,n.DEPTH24_STENCIL8,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,F)}else{let me=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let ge=0;ge<me.length;ge++){let _e=me[ge],Ve=r.convert(_e.format,_e.colorSpace),Ue=r.convert(_e.type),We=L(_e.internalFormat,Ve,Ue,_e.colorSpace),it=xe(D);re&&de(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,We,D.width,D.height):de(D)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,We,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,We,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(F,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),I(D.depthTexture,0);let me=i.get(D.depthTexture).__webglTexture,ge=xe(D);if(D.depthTexture.format===Yi)de(D)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(D.depthTexture.format===Ds)de(D)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function qe(F){let D=i.get(F),re=F.isWebGLCubeRenderTarget===!0;if(F.depthTexture&&!D.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");Ge(D.__webglFramebuffer,F)}else if(re){D.__webglDepthbuffer=[];for(let me=0;me<6;me++)t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[me]),D.__webglDepthbuffer[me]=n.createRenderbuffer(),Ie(D.__webglDepthbuffer[me],F,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer=n.createRenderbuffer(),Ie(D.__webglDepthbuffer,F,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(F,D,re){let me=i.get(F);D!==void 0&&Te(me.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),re!==void 0&&qe(F)}function Y(F){let D=F.texture,re=i.get(F),me=i.get(D);F.addEventListener("dispose",K),F.isWebGLMultipleRenderTargets!==!0&&(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=D.version,a.memory.textures++);let ge=F.isWebGLCubeRenderTarget===!0,_e=F.isWebGLMultipleRenderTargets===!0,Ve=_(F)||o;if(ge){re.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(o&&D.mipmaps&&D.mipmaps.length>0){re.__webglFramebuffer[Ue]=[];for(let We=0;We<D.mipmaps.length;We++)re.__webglFramebuffer[Ue][We]=n.createFramebuffer()}else re.__webglFramebuffer[Ue]=n.createFramebuffer()}else{if(o&&D.mipmaps&&D.mipmaps.length>0){re.__webglFramebuffer=[];for(let Ue=0;Ue<D.mipmaps.length;Ue++)re.__webglFramebuffer[Ue]=n.createFramebuffer()}else re.__webglFramebuffer=n.createFramebuffer();if(_e)if(s.drawBuffers){let Ue=F.texture;for(let We=0,it=Ue.length;We<it;We++){let ct=i.get(Ue[We]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&F.samples>0&&de(F)===!1){let Ue=_e?D:[D];re.__webglMultisampledFramebuffer=n.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let We=0;We<Ue.length;We++){let it=Ue[We];re.__webglColorRenderbuffer[We]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,re.__webglColorRenderbuffer[We]);let ct=r.convert(it.format,it.colorSpace),be=r.convert(it.type),yt=L(it.internalFormat,ct,be,it.colorSpace,F.isXRRenderTarget===!0),Oe=xe(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,yt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,re.__webglColorRenderbuffer[We])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(re.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(re.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),j(n.TEXTURE_CUBE_MAP,D,Ve);for(let Ue=0;Ue<6;Ue++)if(o&&D.mipmaps&&D.mipmaps.length>0)for(let We=0;We<D.mipmaps.length;We++)Te(re.__webglFramebuffer[Ue][We],F,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,We);else Te(re.__webglFramebuffer[Ue],F,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);S(D,Ve)&&A(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){let Ue=F.texture;for(let We=0,it=Ue.length;We<it;We++){let ct=Ue[We],be=i.get(ct);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),j(n.TEXTURE_2D,ct,Ve),Te(re.__webglFramebuffer,F,ct,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,0),S(ct,Ve)&&A(n.TEXTURE_2D)}t.unbindTexture()}else{let Ue=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(o?Ue=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ue,me.__webglTexture),j(Ue,D,Ve),o&&D.mipmaps&&D.mipmaps.length>0)for(let We=0;We<D.mipmaps.length;We++)Te(re.__webglFramebuffer[We],F,D,n.COLOR_ATTACHMENT0,Ue,We);else Te(re.__webglFramebuffer,F,D,n.COLOR_ATTACHMENT0,Ue,0);S(D,Ve)&&A(Ue),t.unbindTexture()}F.depthBuffer&&qe(F)}function Ce(F){let D=_(F)||o,re=F.isWebGLMultipleRenderTargets===!0?F.texture:[F.texture];for(let me=0,ge=re.length;me<ge;me++){let _e=re[me];if(S(_e,D)){let Ve=F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ue=i.get(_e).__webglTexture;t.bindTexture(Ve,Ue),A(Ve),t.unbindTexture()}}}function pe(F){if(o&&F.samples>0&&de(F)===!1){let D=F.isWebGLMultipleRenderTargets?F.texture:[F.texture],re=F.width,me=F.height,ge=n.COLOR_BUFFER_BIT,_e=[],Ve=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(F),We=F.isWebGLMultipleRenderTargets===!0;if(We)for(let it=0;it<D.length;it++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let it=0;it<D.length;it++){_e.push(n.COLOR_ATTACHMENT0+it),F.depthBuffer&&_e.push(Ve);let ct=Ue.__ignoreDepthValues!==void 0?Ue.__ignoreDepthValues:!1;if(ct===!1&&(F.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),We&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[it]),ct===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ve]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ve])),We){let be=i.get(D[it]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,be,0)}n.blitFramebuffer(0,0,re,me,0,0,re,me,ge,n.NEAREST),u&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),We)for(let it=0;it<D.length;it++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[it]);let ct=i.get(D[it]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,ct,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}}function xe(F){return Math.min(s.maxSamples,F.samples)}function de(F){let D=i.get(F);return o&&F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function $e(F){let D=a.render.frame;f.get(F)!==D&&(f.set(F,D),F.update())}function Ne(F,D){let re=F.colorSpace,me=F.format,ge=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||F.format===Xo||re!==vi&&re!==Bn&&(kt.getTransfer(re)===Bt?o===!1?e.has("EXT_sRGB")===!0&&me===jn?(F.format=Xo,F.minFilter=Fn,F.generateMipmaps=!1):D=da.sRGBToLinear(D):(me!==jn||ge!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),D}this.allocateTextureUnit=l,this.resetTextureUnits=ce,this.setTexture2D=I,this.setTexture2DArray=W,this.setTexture3D=R,this.setTextureCube=M,this.rebindTextures=Qe,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=de}function pg(n,e,t){let i=t.isWebGL2;function s(r,a=Bn){let o,c=kt.getTransfer(a);if(r===Ni)return n.UNSIGNED_BYTE;if(r===zh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Vh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===of)return n.BYTE;if(r===lf)return n.SHORT;if(r===Pl)return n.UNSIGNED_SHORT;if(r===Bh)return n.INT;if(r===ki)return n.UNSIGNED_INT;if(r===Ii)return n.FLOAT;if(r===cr)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===cf)return n.ALPHA;if(r===jn)return n.RGBA;if(r===hf)return n.LUMINANCE;if(r===uf)return n.LUMINANCE_ALPHA;if(r===Yi)return n.DEPTH_COMPONENT;if(r===Ds)return n.DEPTH_STENCIL;if(r===Xo)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ff)return n.RED;if(r===Gh)return n.RED_INTEGER;if(r===df)return n.RG;if(r===Hh)return n.RG_INTEGER;if(r===Wh)return n.RGBA_INTEGER;if(r===ro||r===ao||r===oo||r===lo)if(c===Bt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ro)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ro)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ao)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===oo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===lo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fc||r===dc||r===pc||r===mc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===fc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===mc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===gc||r===yc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===gc)return c===Bt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===yc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_c||r===xc||r===vc||r===bc||r===Mc||r===Sc||r===wc||r===Tc||r===Ec||r===Ac||r===Cc||r===Rc||r===Pc||r===Lc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===_c)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===bc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Sc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Tc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ec)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ac)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Cc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Pc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Lc)return c===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===co||r===kc||r===Ic)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===co)return c===Bt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===kc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ic)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===pf||r===Uc||r===Dc||r===Nc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===co)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Uc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Dc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$i?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ol=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Yt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let C of e.hand.values()){let _=t.getJointPose(C,i),y=this._getHandJoint(u,C);_!==null&&(y.matrix.fromArray(_.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=_.radius),y.visible=_!==null}let f=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],g=f.position.distanceTo(m.position),x=.02,w=.005;u.inputState.pinching&&g>x+w?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&g<=x-w&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ll=class extends Fi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,u=null,f=null,m=null,g=null,x=null,w=null,C=t.getContextAttributes(),_=null,y=null,S=[],A=[],L=new Le,O=null,B=new wn;B.layers.enable(1),B.viewport=new $t;let z=new wn;z.layers.enable(2),z.viewport=new $t;let K=[B,z],k=new ol;k.layers.enable(1),k.layers.enable(2);let b=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=S[j];return ne===void 0&&(ne=new sr,S[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=S[j];return ne===void 0&&(ne=new sr,S[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=S[j];return ne===void 0&&(ne=new sr,S[j]=ne),ne.getHandSpace()};function q(j){let ne=A.indexOf(j.inputSource);if(ne===-1)return;let ae=S[ne];ae!==void 0&&(ae.update(j.inputSource,j.frame,u||a),ae.dispatchEvent({type:j.type,data:j.inputSource}))}function ce(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",ce),s.removeEventListener("inputsourceschange",l);for(let j=0;j<S.length;j++){let ne=A[j];ne!==null&&(A[j]=null,S[j].disconnect(ne))}b=null,X=null,e.setRenderTarget(_),x=null,g=null,m=null,s=null,y=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(O),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return m},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",ce),s.addEventListener("inputsourceschange",l),C.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ne={antialias:s.renderState.layers===void 0?C.antialias:!0,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),y=new bi(x.framebufferWidth,x.framebufferHeight,{format:jn,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil})}else{let ne=null,ae=null,ve=null;C.depth&&(ve=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=C.stencil?Ds:Yi,ae=C.stencil?$i:ki);let Te={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};m=new XRWebGLBinding(s,t),g=m.createProjectionLayer(Te),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),y=new bi(g.textureWidth,g.textureHeight,{format:jn,type:Ni,depthTexture:new Sa(g.textureWidth,g.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0});let Ie=e.properties.get(y);Ie.__ignoreDepthValues=g.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function l(j){for(let ne=0;ne<j.removed.length;ne++){let ae=j.removed[ne],ve=A.indexOf(ae);ve>=0&&(A[ve]=null,S[ve].disconnect(ae))}for(let ne=0;ne<j.added.length;ne++){let ae=j.added[ne],ve=A.indexOf(ae);if(ve===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=A.length){A.push(ae),ve=Ie;break}else if(A[Ie]===null){A[Ie]=ae,ve=Ie;break}if(ve===-1)break}let Te=S[ve];Te&&Te.connect(ae)}}let P=new te,I=new te;function W(j,ne,ae){P.setFromMatrixPosition(ne.matrixWorld),I.setFromMatrixPosition(ae.matrixWorld);let ve=P.distanceTo(I),Te=ne.projectionMatrix.elements,Ie=ae.projectionMatrix.elements,Ge=Te[14]/(Te[10]-1),qe=Te[14]/(Te[10]+1),Qe=(Te[9]+1)/Te[5],Y=(Te[9]-1)/Te[5],Ce=(Te[8]-1)/Te[0],pe=(Ie[8]+1)/Ie[0],xe=Ge*Ce,de=Ge*pe,$e=ve/(-Ce+pe),Ne=$e*-Ce;ne.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ne),j.translateZ($e),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let F=Ge+$e,D=qe+$e,re=xe-Ne,me=de+(ve-Ne),ge=Qe*qe/D*F,_e=Y*qe/D*F;j.projectionMatrix.makePerspective(re,me,ge,_e,F,D),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function R(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;k.near=z.near=B.near=j.near,k.far=z.far=B.far=j.far,(b!==k.near||X!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),b=k.near,X=k.far);let ne=j.parent,ae=k.cameras;R(k,ne);for(let ve=0;ve<ae.length;ve++)R(ae[ve],ne);ae.length===2?W(k,B,z):k.projectionMatrix.copy(B.projectionMatrix),M(j,k,ne)};function M(j,ne,ae){ae===null?j.matrix.copy(ne.matrixWorld):(j.matrix.copy(ae.matrixWorld),j.matrix.invert(),j.matrix.multiply(ne.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=qo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(g===null&&x===null))return c},this.setFoveation=function(j){c=j,g!==null&&(g.fixedFoveation=j),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=j)};let T=null;function U(j,ne){if(f=ne.getViewerPose(u||a),w=ne,f!==null){let ae=f.views;x!==null&&(e.setRenderTargetFramebuffer(y,x.framebuffer),e.setRenderTarget(y));let ve=!1;ae.length!==k.cameras.length&&(k.cameras.length=0,ve=!0);for(let Te=0;Te<ae.length;Te++){let Ie=ae[Te],Ge=null;if(x!==null)Ge=x.getViewport(Ie);else{let Qe=m.getViewSubImage(g,Ie);Ge=Qe.viewport,Te===0&&(e.setRenderTargetTextures(y,Qe.colorTexture,g.ignoreDepthValues?void 0:Qe.depthStencilTexture),e.setRenderTarget(y))}let qe=K[Te];qe===void 0&&(qe=new wn,qe.layers.enable(Te),qe.viewport=new $t,K[Te]=qe),qe.matrix.fromArray(Ie.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Ie.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Te===0&&(k.matrix.copy(qe.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ve===!0&&k.cameras.push(qe)}}for(let ae=0;ae<S.length;ae++){let ve=A[ae],Te=S[ae];ve!==null&&Te!==void 0&&Te.update(ve,ne,u||a)}T&&T(j,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),w=null}let ee=new Jh;ee.setAnimationLoop(U),this.setAnimationLoop=function(j){T=j},this.dispose=function(){}}};function gg(n,e){function t(_,y){_.matrixAutoUpdate===!0&&_.updateMatrix(),y.value.copy(_.matrix)}function i(_,y){y.color.getRGB(_.fogColor.value,Zh(n)),y.isFog?(_.fogNear.value=y.near,_.fogFar.value=y.far):y.isFogExp2&&(_.fogDensity.value=y.density)}function s(_,y,S,A,L){y.isMeshBasicMaterial||y.isMeshLambertMaterial?r(_,y):y.isMeshToonMaterial?(r(_,y),m(_,y)):y.isMeshPhongMaterial?(r(_,y),f(_,y)):y.isMeshStandardMaterial?(r(_,y),g(_,y),y.isMeshPhysicalMaterial&&x(_,y,L)):y.isMeshMatcapMaterial?(r(_,y),w(_,y)):y.isMeshDepthMaterial?r(_,y):y.isMeshDistanceMaterial?(r(_,y),C(_,y)):y.isMeshNormalMaterial?r(_,y):y.isLineBasicMaterial?(a(_,y),y.isLineDashedMaterial&&o(_,y)):y.isPointsMaterial?c(_,y,S,A):y.isSpriteMaterial?u(_,y):y.isShadowMaterial?(_.color.value.copy(y.color),_.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(_,y){_.opacity.value=y.opacity,y.color&&_.diffuse.value.copy(y.color),y.emissive&&_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.bumpMap&&(_.bumpMap.value=y.bumpMap,t(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===Rn&&(_.bumpScale.value*=-1)),y.normalMap&&(_.normalMap.value=y.normalMap,t(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===Rn&&_.normalScale.value.negate()),y.displacementMap&&(_.displacementMap.value=y.displacementMap,t(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias),y.emissiveMap&&(_.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,_.emissiveMapTransform)),y.specularMap&&(_.specularMap.value=y.specularMap,t(y.specularMap,_.specularMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest);let S=e.get(y).envMap;if(S&&(_.envMap.value=S,_.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio),y.lightMap){_.lightMap.value=y.lightMap;let A=n._useLegacyLights===!0?Math.PI:1;_.lightMapIntensity.value=y.lightMapIntensity*A,t(y.lightMap,_.lightMapTransform)}y.aoMap&&(_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,_.aoMapTransform))}function a(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform))}function o(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function c(_,y,S,A){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*S,_.scale.value=A*.5,y.map&&(_.map.value=y.map,t(y.map,_.uvTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function u(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function f(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,1e-4)}function m(_,y){y.gradientMap&&(_.gradientMap.value=y.gradientMap)}function g(_,y){_.metalness.value=y.metalness,y.metalnessMap&&(_.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,_.metalnessMapTransform)),_.roughness.value=y.roughness,y.roughnessMap&&(_.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,_.roughnessMapTransform)),e.get(y).envMap&&(_.envMapIntensity.value=y.envMapIntensity)}function x(_,y,S){_.ior.value=y.ior,y.sheen>0&&(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(_.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,_.sheenColorMapTransform)),y.sheenRoughnessMap&&(_.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,_.sheenRoughnessMapTransform))),y.clearcoat>0&&(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(_.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,_.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(_.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Rn&&_.clearcoatNormalScale.value.negate())),y.iridescence>0&&(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(_.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,_.iridescenceMapTransform)),y.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),y.transmission>0&&(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(_.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,_.transmissionMapTransform)),_.thickness.value=y.thickness,y.thicknessMap&&(_.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(_.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap&&(_.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,_.specularColorMapTransform)),y.specularIntensityMap&&(_.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,_.specularIntensityMapTransform))}function w(_,y){y.matcap&&(_.matcap.value=y.matcap)}function C(_,y){let S=e.get(y).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yg(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(S,A){let L=A.program;i.uniformBlockBinding(S,L)}function u(S,A){let L=s[S.id];L===void 0&&(w(S),L=f(S),s[S.id]=L,S.addEventListener("dispose",_));let O=A.program;i.updateUBOMapping(S,O);let B=e.render.frame;r[S.id]!==B&&(g(S),r[S.id]=B)}function f(S){let A=m();S.__bindingPointIndex=A;let L=n.createBuffer(),O=S.__size,B=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,L),n.bufferData(n.UNIFORM_BUFFER,O,B),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,L),L}function m(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(S){let A=s[S.id],L=S.uniforms,O=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let B=0,z=L.length;B<z;B++){let K=Array.isArray(L[B])?L[B]:[L[B]];for(let k=0,b=K.length;k<b;k++){let X=K[k];if(x(X,B,k,O)===!0){let q=X.__offset,ce=Array.isArray(X.value)?X.value:[X.value],l=0;for(let P=0;P<ce.length;P++){let I=ce[P],W=C(I);typeof I=="number"||typeof I=="boolean"?(X.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,q+l,X.__data)):I.isMatrix3?(X.__data[0]=I.elements[0],X.__data[1]=I.elements[1],X.__data[2]=I.elements[2],X.__data[3]=0,X.__data[4]=I.elements[3],X.__data[5]=I.elements[4],X.__data[6]=I.elements[5],X.__data[7]=0,X.__data[8]=I.elements[6],X.__data[9]=I.elements[7],X.__data[10]=I.elements[8],X.__data[11]=0):(I.toArray(X.__data,l),l+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,X.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(S,A,L,O){let B=S.value,z=A+"_"+L;if(O[z]===void 0)return typeof B=="number"||typeof B=="boolean"?O[z]=B:O[z]=B.clone(),!0;{let K=O[z];if(typeof B=="number"||typeof B=="boolean"){if(K!==B)return O[z]=B,!0}else if(K.equals(B)===!1)return K.copy(B),!0}return!1}function w(S){let A=S.uniforms,L=0,O=16;for(let z=0,K=A.length;z<K;z++){let k=Array.isArray(A[z])?A[z]:[A[z]];for(let b=0,X=k.length;b<X;b++){let q=k[b],ce=Array.isArray(q.value)?q.value:[q.value];for(let l=0,P=ce.length;l<P;l++){let I=ce[l],W=C(I),R=L%O;R!==0&&O-R<W.boundary&&(L+=O-R),q.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=L,L+=W.storage}}}let B=L%O;return B>0&&(L+=O-B),S.__size=L,S.__cache={},this}function C(S){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=48,A.storage=48):S.isMatrix4?(A.boundary=64,A.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),A}function _(S){let A=S.target;A.removeEventListener("dispose",_);let L=a.indexOf(A.__bindingPointIndex);a.splice(L,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function y(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:u,dispose:y}}var fr=class{constructor(e={}){let{canvas:t=Ef(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1}=e;this.isWebGLRenderer=!0;let g;i!==null?g=i.getContextAttributes().alpha:g=a;let x=new Uint32Array(4),w=new Int32Array(4),C=null,_=null,y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this._useLegacyLights=!1,this.toneMapping=Di,this.toneMappingExposure=1;let A=this,L=!1,O=0,B=0,z=null,K=-1,k=null,b=new $t,X=new $t,q=null,ce=new Je(0),l=0,P=t.width,I=t.height,W=1,R=null,M=null,T=new $t(0,0,P,I),U=new $t(0,0,P,I),ee=!1,j=new ur,ne=!1,ae=!1,ve=null,Te=new jt,Ie=new Le,Ge=new te,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Qe(){return z===null?W:1}let Y=i;function Ce(V,ie){for(let le=0;le<V.length;le++){let he=V[le],oe=t.getContext(he,ie);if(oe!==null)return oe}return null}try{let V={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",J,!1),t.addEventListener("webglcontextcreationerror",Re,!1),Y===null){let ie=["webgl2","webgl","experimental-webgl"];if(A.isWebGL1Renderer===!0&&ie.shift(),Y=Ce(ie,V),Y===null)throw Ce(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Y.getShaderPrecisionFormat===void 0&&(Y.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let pe,xe,de,$e,Ne,F,D,re,me,ge,_e,Ve,Ue,We,it,ct,be,yt,Oe,tt,et,Me,at,bt;function Nt(){pe=new Nm(Y),xe=new Pm(Y,pe,e),pe.init(xe),Me=new pg(Y,pe,xe),de=new fg(Y,pe,xe),$e=new Bm(Y),Ne=new eg,F=new dg(Y,pe,de,Ne,xe,Me,$e),D=new km(A),re=new Dm(A),me=new $f(Y,xe),at=new Cm(Y,pe,me,xe),ge=new Om(Y,me,$e,at),_e=new Hm(Y,ge,me,$e),Oe=new Gm(Y,xe,F),ct=new Lm(Ne),Ve=new Q0(A,D,re,pe,xe,at,ct),Ue=new gg(A,Ne),We=new ng,it=new lg(pe,xe),yt=new Am(A,D,re,de,_e,g,c),be=new ug(A,_e,xe),bt=new yg(Y,$e,xe,de),tt=new Rm(Y,pe,$e,xe),et=new Fm(Y,pe,$e,xe),$e.programs=Ve.programs,A.capabilities=xe,A.extensions=pe,A.properties=Ne,A.renderLists=We,A.shadowMap=be,A.state=de,A.info=$e}Nt();let ft=new ll(A,Y);this.xr=ft,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let V=pe.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=pe.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(V){V!==void 0&&(W=V,this.setSize(P,I,!1))},this.getSize=function(V){return V.set(P,I)},this.setSize=function(V,ie,le=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=V,I=ie,t.width=Math.floor(V*W),t.height=Math.floor(ie*W),le===!0&&(t.style.width=V+"px",t.style.height=ie+"px"),this.setViewport(0,0,V,ie)},this.getDrawingBufferSize=function(V){return V.set(P*W,I*W).floor()},this.setDrawingBufferSize=function(V,ie,le){P=V,I=ie,W=le,t.width=Math.floor(V*le),t.height=Math.floor(ie*le),this.setViewport(0,0,V,ie)},this.getCurrentViewport=function(V){return V.copy(b)},this.getViewport=function(V){return V.copy(T)},this.setViewport=function(V,ie,le,he){V.isVector4?T.set(V.x,V.y,V.z,V.w):T.set(V,ie,le,he),de.viewport(b.copy(T).multiplyScalar(W).floor())},this.getScissor=function(V){return V.copy(U)},this.setScissor=function(V,ie,le,he){V.isVector4?U.set(V.x,V.y,V.z,V.w):U.set(V,ie,le,he),de.scissor(X.copy(U).multiplyScalar(W).floor())},this.getScissorTest=function(){return ee},this.setScissorTest=function(V){de.setScissorTest(ee=V)},this.setOpaqueSort=function(V){R=V},this.setTransparentSort=function(V){M=V},this.getClearColor=function(V){return V.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(V=!0,ie=!0,le=!0){let he=0;if(V){let oe=!1;if(z!==null){let He=z.texture.format;oe=He===Wh||He===Hh||He===Gh}if(oe){let He=z.texture.type,Ke=He===Ni||He===ki||He===Pl||He===$i||He===zh||He===Vh,ot=yt.getClearColor(),ut=yt.getClearAlpha(),pt=ot.r,mt=ot.g,lt=ot.b;Ke?(x[0]=pt,x[1]=mt,x[2]=lt,x[3]=ut,Y.clearBufferuiv(Y.COLOR,0,x)):(w[0]=pt,w[1]=mt,w[2]=lt,w[3]=ut,Y.clearBufferiv(Y.COLOR,0,w))}else he|=Y.COLOR_BUFFER_BIT}ie&&(he|=Y.DEPTH_BUFFER_BIT),le&&(he|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),We.dispose(),it.dispose(),Ne.dispose(),D.dispose(),re.dispose(),_e.dispose(),at.dispose(),bt.dispose(),Ve.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Zt),ft.removeEventListener("sessionend",nt),ve&&(ve.dispose(),ve=null),Ot.stop()};function Se(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function J(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let V=$e.autoReset,ie=be.enabled,le=be.autoUpdate,he=be.needsUpdate,oe=be.type;Nt(),$e.autoReset=V,be.enabled=ie,be.autoUpdate=le,be.needsUpdate=he,be.type=oe}function Re(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function ze(V){let ie=V.target;ie.removeEventListener("dispose",ze),ht(ie)}function ht(V){Xe(V),Ne.remove(V)}function Xe(V){let ie=Ne.get(V).programs;ie!==void 0&&(ie.forEach(function(le){Ve.releaseProgram(le)}),V.isShaderMaterial&&Ve.releaseShaderCache(V))}this.renderBufferDirect=function(V,ie,le,he,oe,He){ie===null&&(ie=qe);let Ke=oe.isMesh&&oe.matrixWorld.determinant()<0,ot=Nn(V,ie,le,he,oe);de.setMaterial(he,Ke);let ut=le.index,pt=1;if(he.wireframe===!0){if(ut=ge.getWireframeAttribute(le),ut===void 0)return;pt=2}let mt=le.drawRange,lt=le.attributes.position,Rt=mt.start*pt,an=(mt.start+mt.count)*pt;He!==null&&(Rt=Math.max(Rt,He.start*pt),an=Math.min(an,(He.start+He.count)*pt)),ut!==null?(Rt=Math.max(Rt,0),an=Math.min(an,ut.count)):lt!=null&&(Rt=Math.max(Rt,0),an=Math.min(an,lt.count));let Vt=an-Rt;if(Vt<0||Vt===1/0)return;at.setup(oe,he,ot,le,ut);let Mn,Dt=tt;if(ut!==null&&(Mn=me.get(ut),Dt=et,Dt.setIndex(Mn)),oe.isMesh)he.wireframe===!0?(de.setLineWidth(he.wireframeLinewidth*Qe()),Dt.setMode(Y.LINES)):Dt.setMode(Y.TRIANGLES);else if(oe.isLine){let dt=he.linewidth;dt===void 0&&(dt=1),de.setLineWidth(dt*Qe()),oe.isLineSegments?Dt.setMode(Y.LINES):oe.isLineLoop?Dt.setMode(Y.LINE_LOOP):Dt.setMode(Y.LINE_STRIP)}else oe.isPoints?Dt.setMode(Y.POINTS):oe.isSprite&&Dt.setMode(Y.TRIANGLES);if(oe.isBatchedMesh)Dt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else if(oe.isInstancedMesh)Dt.renderInstances(Rt,Vt,oe.count);else if(le.isInstancedBufferGeometry){let dt=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Hn=Math.min(le.instanceCount,dt);Dt.renderInstances(Rt,Vt,Hn)}else Dt.render(Rt,Vt)};function Tt(V,ie,le){V.transparent===!0&&V.side===_i&&V.forceSinglePass===!1?(V.side=Rn,V.needsUpdate=!0,Gn(V,ie,le),V.side=Oi,V.needsUpdate=!0,Gn(V,ie,le),V.side=_i):Gn(V,ie,le)}this.compile=function(V,ie,le=null){le===null&&(le=V),_=it.get(le),_.init(),S.push(_),le.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ie.layers)&&(_.pushLight(oe),oe.castShadow&&_.pushShadow(oe))}),V!==le&&V.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ie.layers)&&(_.pushLight(oe),oe.castShadow&&_.pushShadow(oe))}),_.setupLights(A._useLegacyLights);let he=new Set;return V.traverse(function(oe){let He=oe.material;if(He)if(Array.isArray(He))for(let Ke=0;Ke<He.length;Ke++){let ot=He[Ke];Tt(ot,le,oe),he.add(ot)}else Tt(He,le,oe),he.add(He)}),S.pop(),_=null,he},this.compileAsync=function(V,ie,le=null){let he=this.compile(V,ie,le);return new Promise(oe=>{function He(){if(he.forEach(function(Ke){Ne.get(Ke).currentProgram.isReady()&&he.delete(Ke)}),he.size===0){oe(V);return}setTimeout(He,10)}pe.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let At=null;function Lt(V){At&&At(V)}function Zt(){Ot.stop()}function nt(){Ot.start()}let Ot=new Jh;Ot.setAnimationLoop(Lt),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(V){At=V,ft.setAnimationLoop(V),V===null?Ot.stop():Ot.start()},ft.addEventListener("sessionstart",Zt),ft.addEventListener("sessionend",nt),this.render=function(V,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(ie),ie=ft.getCamera()),V.isScene===!0&&V.onBeforeRender(A,V,ie,z),_=it.get(V,S.length),_.init(),S.push(_),Te.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),j.setFromProjectionMatrix(Te),ae=this.localClippingEnabled,ne=ct.init(this.clippingPlanes,ae),C=We.get(V,y.length),C.init(),y.push(C),En(V,ie,0,A.sortObjects),C.finish(),A.sortObjects===!0&&C.sort(R,M),this.info.render.frame++,ne===!0&&ct.beginShadows();let le=_.state.shadowsArray;if(be.render(le,V,ie),ne===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset(),yt.render(C,V),_.setupLights(A._useLegacyLights),ie.isArrayCamera){let he=ie.cameras;for(let oe=0,He=he.length;oe<He;oe++){let Ke=he[oe];ni(C,V,Ke,Ke.viewport)}}else ni(C,V,ie);z!==null&&(F.updateMultisampleRenderTarget(z),F.updateRenderTargetMipmap(z)),V.isScene===!0&&V.onAfterRender(A,V,ie),at.resetDefaultState(),K=-1,k=null,S.pop(),S.length>0?_=S[S.length-1]:_=null,y.pop(),y.length>0?C=y[y.length-1]:C=null};function En(V,ie,le,he){if(V.visible===!1)return;if(V.layers.test(ie.layers)){if(V.isGroup)le=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(ie);else if(V.isLight)_.pushLight(V),V.castShadow&&_.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||j.intersectsSprite(V)){he&&Ge.setFromMatrixPosition(V.matrixWorld).applyMatrix4(Te);let Ke=_e.update(V),ot=V.material;ot.visible&&C.push(V,Ke,ot,le,Ge.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||j.intersectsObject(V))){let Ke=_e.update(V),ot=V.material;if(he&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),Ge.copy(V.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),Ge.copy(Ke.boundingSphere.center)),Ge.applyMatrix4(V.matrixWorld).applyMatrix4(Te)),Array.isArray(ot)){let ut=Ke.groups;for(let pt=0,mt=ut.length;pt<mt;pt++){let lt=ut[pt],Rt=ot[lt.materialIndex];Rt&&Rt.visible&&C.push(V,Ke,Rt,le,Ge.z,lt)}}else ot.visible&&C.push(V,Ke,ot,le,Ge.z,null)}}let He=V.children;for(let Ke=0,ot=He.length;Ke<ot;Ke++)En(He[Ke],ie,le,he)}function ni(V,ie,le,he){let oe=V.opaque,He=V.transmissive,Ke=V.transparent;_.setupLightsView(le),ne===!0&&ct.setGlobalState(A.clippingPlanes,le),He.length>0&&Vn(oe,He,ie,le),he&&de.viewport(b.copy(he)),oe.length>0&&An(oe,ie,le),He.length>0&&An(He,ie,le),Ke.length>0&&An(Ke,ie,le),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Vn(V,ie,le,he){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;let He=xe.isWebGL2;ve===null&&(ve=new bi(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")?cr:Ni,minFilter:lr,samples:He?4:0})),A.getDrawingBufferSize(Ie),He?ve.setSize(Ie.x,Ie.y):ve.setSize($o(Ie.x),$o(Ie.y));let Ke=A.getRenderTarget();A.setRenderTarget(ve),A.getClearColor(ce),l=A.getClearAlpha(),l<1&&A.setClearColor(16777215,.5),A.clear();let ot=A.toneMapping;A.toneMapping=Di,An(V,le,he),F.updateMultisampleRenderTarget(ve),F.updateRenderTargetMipmap(ve);let ut=!1;for(let pt=0,mt=ie.length;pt<mt;pt++){let lt=ie[pt],Rt=lt.object,an=lt.geometry,Vt=lt.material,Mn=lt.group;if(Vt.side===_i&&Rt.layers.test(he.layers)){let Dt=Vt.side;Vt.side=Rn,Vt.needsUpdate=!0,Dn(Rt,le,he,an,Vt,Mn),Vt.side=Dt,Vt.needsUpdate=!0,ut=!0}}ut===!0&&(F.updateMultisampleRenderTarget(ve),F.updateRenderTargetMipmap(ve)),A.setRenderTarget(Ke),A.setClearColor(ce,l),A.toneMapping=ot}function An(V,ie,le){let he=ie.isScene===!0?ie.overrideMaterial:null;for(let oe=0,He=V.length;oe<He;oe++){let Ke=V[oe],ot=Ke.object,ut=Ke.geometry,pt=he===null?Ke.material:he,mt=Ke.group;ot.layers.test(le.layers)&&Dn(ot,ie,le,ut,pt,mt)}}function Dn(V,ie,le,he,oe,He){V.onBeforeRender(A,ie,le,he,oe,He),V.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),oe.onBeforeRender(A,ie,le,he,V,He),oe.transparent===!0&&oe.side===_i&&oe.forceSinglePass===!1?(oe.side=Rn,oe.needsUpdate=!0,A.renderBufferDirect(le,ie,he,oe,V,He),oe.side=Oi,oe.needsUpdate=!0,A.renderBufferDirect(le,ie,he,oe,V,He),oe.side=_i):A.renderBufferDirect(le,ie,he,oe,V,He),V.onAfterRender(A,ie,le,he,oe,He)}function Gn(V,ie,le){ie.isScene!==!0&&(ie=qe);let he=Ne.get(V),oe=_.state.lights,He=_.state.shadowsArray,Ke=oe.state.version,ot=Ve.getParameters(V,oe.state,He,ie,le),ut=Ve.getProgramCacheKey(ot),pt=he.programs;he.environment=V.isMeshStandardMaterial?ie.environment:null,he.fog=ie.fog,he.envMap=(V.isMeshStandardMaterial?re:D).get(V.envMap||he.environment),pt===void 0&&(V.addEventListener("dispose",ze),pt=new Map,he.programs=pt);let mt=pt.get(ut);if(mt!==void 0){if(he.currentProgram===mt&&he.lightsStateVersion===Ke)return ui(V,ot),mt}else ot.uniforms=Ve.getUniforms(V),V.onBuild(le,ot,A),V.onBeforeCompile(ot,A),mt=Ve.acquireProgram(ot,ut),pt.set(ut,mt),he.uniforms=ot.uniforms;let lt=he.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(lt.clippingPlanes=ct.uniform),ui(V,ot),he.needsLights=rn(V),he.lightsStateVersion=Ke,he.needsLights&&(lt.ambientLightColor.value=oe.state.ambient,lt.lightProbe.value=oe.state.probe,lt.directionalLights.value=oe.state.directional,lt.directionalLightShadows.value=oe.state.directionalShadow,lt.spotLights.value=oe.state.spot,lt.spotLightShadows.value=oe.state.spotShadow,lt.rectAreaLights.value=oe.state.rectArea,lt.ltc_1.value=oe.state.rectAreaLTC1,lt.ltc_2.value=oe.state.rectAreaLTC2,lt.pointLights.value=oe.state.point,lt.pointLightShadows.value=oe.state.pointShadow,lt.hemisphereLights.value=oe.state.hemi,lt.directionalShadowMap.value=oe.state.directionalShadowMap,lt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,lt.spotShadowMap.value=oe.state.spotShadowMap,lt.spotLightMatrix.value=oe.state.spotLightMatrix,lt.spotLightMap.value=oe.state.spotLightMap,lt.pointShadowMap.value=oe.state.pointShadowMap,lt.pointShadowMatrix.value=oe.state.pointShadowMatrix),he.currentProgram=mt,he.uniformsList=null,mt}function Xt(V){if(V.uniformsList===null){let ie=V.currentProgram.getUniforms();V.uniformsList=ks.seqWithValue(ie.seq,V.uniforms)}return V.uniformsList}function ui(V,ie){let le=Ne.get(V);le.outputColorSpace=ie.outputColorSpace,le.batching=ie.batching,le.instancing=ie.instancing,le.instancingColor=ie.instancingColor,le.skinning=ie.skinning,le.morphTargets=ie.morphTargets,le.morphNormals=ie.morphNormals,le.morphColors=ie.morphColors,le.morphTargetsCount=ie.morphTargetsCount,le.numClippingPlanes=ie.numClippingPlanes,le.numIntersection=ie.numClipIntersection,le.vertexAlphas=ie.vertexAlphas,le.vertexTangents=ie.vertexTangents,le.toneMapping=ie.toneMapping}function Nn(V,ie,le,he,oe){ie.isScene!==!0&&(ie=qe),F.resetTextureUnits();let He=ie.fog,Ke=he.isMeshStandardMaterial?ie.environment:null,ot=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:vi,ut=(he.isMeshStandardMaterial?re:D).get(he.envMap||Ke),pt=he.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,mt=!!le.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),lt=!!le.morphAttributes.position,Rt=!!le.morphAttributes.normal,an=!!le.morphAttributes.color,Vt=Di;he.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Vt=A.toneMapping);let Mn=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Dt=Mn!==void 0?Mn.length:0,dt=Ne.get(he),Hn=_.state.lights;if(ne===!0&&(ae===!0||V!==k)){let N=V===k&&he.id===K;ct.setState(he,V,N)}let H=!1;he.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==Hn.state.version||dt.outputColorSpace!==ot||oe.isBatchedMesh&&dt.batching===!1||!oe.isBatchedMesh&&dt.batching===!0||oe.isInstancedMesh&&dt.instancing===!1||!oe.isInstancedMesh&&dt.instancing===!0||oe.isSkinnedMesh&&dt.skinning===!1||!oe.isSkinnedMesh&&dt.skinning===!0||oe.isInstancedMesh&&dt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&dt.instancingColor===!1&&oe.instanceColor!==null||dt.envMap!==ut||he.fog===!0&&dt.fog!==He||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==ct.numPlanes||dt.numIntersection!==ct.numIntersection)||dt.vertexAlphas!==pt||dt.vertexTangents!==mt||dt.morphTargets!==lt||dt.morphNormals!==Rt||dt.morphColors!==an||dt.toneMapping!==Vt||xe.isWebGL2===!0&&dt.morphTargetsCount!==Dt)&&(H=!0):(H=!0,dt.__version=he.version);let $=dt.currentProgram;H===!0&&($=Gn(he,ie,oe));let Z=!1,h=!1,p=!1,d=$.getUniforms(),v=dt.uniforms;if(de.useProgram($.program)&&(Z=!0,h=!0,p=!0),he.id!==K&&(K=he.id,h=!0),Z||k!==V){d.setValue(Y,"projectionMatrix",V.projectionMatrix),d.setValue(Y,"viewMatrix",V.matrixWorldInverse);let N=d.map.cameraPosition;N!==void 0&&N.setValue(Y,Ge.setFromMatrixPosition(V.matrixWorld)),xe.logarithmicDepthBuffer&&d.setValue(Y,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&d.setValue(Y,"isOrthographic",V.isOrthographicCamera===!0),k!==V&&(k=V,h=!0,p=!0)}if(oe.isSkinnedMesh){d.setOptional(Y,oe,"bindMatrix"),d.setOptional(Y,oe,"bindMatrixInverse");let N=oe.skeleton;N&&(xe.floatVertexTextures?(N.boneTexture===null&&N.computeBoneTexture(),d.setValue(Y,"boneTexture",N.boneTexture,F)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}oe.isBatchedMesh&&(d.setOptional(Y,oe,"batchingTexture"),d.setValue(Y,"batchingTexture",oe._matricesTexture,F));let E=le.morphAttributes;if((E.position!==void 0||E.normal!==void 0||E.color!==void 0&&xe.isWebGL2===!0)&&Oe.update(oe,le,$),(h||dt.receiveShadow!==oe.receiveShadow)&&(dt.receiveShadow=oe.receiveShadow,d.setValue(Y,"receiveShadow",oe.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(v.envMap.value=ut,v.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1),h&&(d.setValue(Y,"toneMappingExposure",A.toneMappingExposure),dt.needsLights&&ls(v,p),He&&he.fog===!0&&Ue.refreshFogUniforms(v,He),Ue.refreshMaterialUniforms(v,he,W,I,ve),ks.upload(Y,Xt(dt),v,F)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(ks.upload(Y,Xt(dt),v,F),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&d.setValue(Y,"center",oe.center),d.setValue(Y,"modelViewMatrix",oe.modelViewMatrix),d.setValue(Y,"normalMatrix",oe.normalMatrix),d.setValue(Y,"modelMatrix",oe.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let N=he.uniformsGroups;for(let G=0,se=N.length;G<se;G++)if(xe.isWebGL2){let ue=N[G];bt.update(ue,$),bt.bind(ue,$)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return $}function ls(V,ie){V.ambientLightColor.needsUpdate=ie,V.lightProbe.needsUpdate=ie,V.directionalLights.needsUpdate=ie,V.directionalLightShadows.needsUpdate=ie,V.pointLights.needsUpdate=ie,V.pointLightShadows.needsUpdate=ie,V.spotLights.needsUpdate=ie,V.spotLightShadows.needsUpdate=ie,V.rectAreaLights.needsUpdate=ie,V.hemisphereLights.needsUpdate=ie}function rn(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(V,ie,le){Ne.get(V.texture).__webglTexture=ie,Ne.get(V.depthTexture).__webglTexture=le;let he=Ne.get(V);he.__hasExternalTextures=!0,he.__hasExternalTextures&&(he.__autoAllocateDepthBuffer=le===void 0,he.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(V,ie){let le=Ne.get(V);le.__webglFramebuffer=ie,le.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(V,ie=0,le=0){z=V,O=ie,B=le;let he=!0,oe=null,He=!1,Ke=!1;if(V){let ut=Ne.get(V);ut.__useDefaultFramebuffer!==void 0?(de.bindFramebuffer(Y.FRAMEBUFFER,null),he=!1):ut.__webglFramebuffer===void 0?F.setupRenderTarget(V):ut.__hasExternalTextures&&F.rebindTextures(V,Ne.get(V.texture).__webglTexture,Ne.get(V.depthTexture).__webglTexture);let pt=V.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(Ke=!0);let mt=Ne.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(mt[ie])?oe=mt[ie][le]:oe=mt[ie],He=!0):xe.isWebGL2&&V.samples>0&&F.useMultisampledRTT(V)===!1?oe=Ne.get(V).__webglMultisampledFramebuffer:Array.isArray(mt)?oe=mt[le]:oe=mt,b.copy(V.viewport),X.copy(V.scissor),q=V.scissorTest}else b.copy(T).multiplyScalar(W).floor(),X.copy(U).multiplyScalar(W).floor(),q=ee;if(de.bindFramebuffer(Y.FRAMEBUFFER,oe)&&xe.drawBuffers&&he&&de.drawBuffers(V,oe),de.viewport(b),de.scissor(X),de.setScissorTest(q),He){let ut=Ne.get(V.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ut.__webglTexture,le)}else if(Ke){let ut=Ne.get(V.texture),pt=ie||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ut.__webglTexture,le||0,pt)}K=-1},this.readRenderTargetPixels=function(V,ie,le,he,oe,He,Ke){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=Ne.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Ke!==void 0&&(ot=ot[Ke]),ot){de.bindFramebuffer(Y.FRAMEBUFFER,ot);try{let ut=V.texture,pt=ut.format,mt=ut.type;if(pt!==jn&&Me.convert(pt)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let lt=mt===cr&&(pe.has("EXT_color_buffer_half_float")||xe.isWebGL2&&pe.has("EXT_color_buffer_float"));if(mt!==Ni&&Me.convert(mt)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_TYPE)&&!(mt===Ii&&(xe.isWebGL2||pe.has("OES_texture_float")||pe.has("WEBGL_color_buffer_float")))&&!lt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=V.width-he&&le>=0&&le<=V.height-oe&&Y.readPixels(ie,le,he,oe,Me.convert(pt),Me.convert(mt),He)}finally{let ut=z!==null?Ne.get(z).__webglFramebuffer:null;de.bindFramebuffer(Y.FRAMEBUFFER,ut)}}},this.copyFramebufferToTexture=function(V,ie,le=0){let he=Math.pow(2,-le),oe=Math.floor(ie.image.width*he),He=Math.floor(ie.image.height*he);F.setTexture2D(ie,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,le,0,0,V.x,V.y,oe,He),de.unbindTexture()},this.copyTextureToTexture=function(V,ie,le,he=0){let oe=ie.image.width,He=ie.image.height,Ke=Me.convert(le.format),ot=Me.convert(le.type);F.setTexture2D(le,0),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,le.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,le.unpackAlignment),ie.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,he,V.x,V.y,oe,He,Ke,ot,ie.image.data):ie.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,he,V.x,V.y,ie.mipmaps[0].width,ie.mipmaps[0].height,Ke,ie.mipmaps[0].data):Y.texSubImage2D(Y.TEXTURE_2D,he,V.x,V.y,Ke,ot,ie.image),he===0&&le.generateMipmaps&&Y.generateMipmap(Y.TEXTURE_2D),de.unbindTexture()},this.copyTextureToTexture3D=function(V,ie,le,he,oe=0){if(A.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let He=V.max.x-V.min.x+1,Ke=V.max.y-V.min.y+1,ot=V.max.z-V.min.z+1,ut=Me.convert(he.format),pt=Me.convert(he.type),mt;if(he.isData3DTexture)F.setTexture3D(he,0),mt=Y.TEXTURE_3D;else if(he.isDataArrayTexture||he.isCompressedArrayTexture)F.setTexture2DArray(he,0),mt=Y.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,he.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,he.unpackAlignment);let lt=Y.getParameter(Y.UNPACK_ROW_LENGTH),Rt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),an=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Vt=Y.getParameter(Y.UNPACK_SKIP_ROWS),Mn=Y.getParameter(Y.UNPACK_SKIP_IMAGES),Dt=le.isCompressedTexture?le.mipmaps[oe]:le.image;Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Dt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Dt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,V.min.x),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,V.min.y),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,V.min.z),le.isDataTexture||le.isData3DTexture?Y.texSubImage3D(mt,oe,ie.x,ie.y,ie.z,He,Ke,ot,ut,pt,Dt.data):le.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Y.compressedTexSubImage3D(mt,oe,ie.x,ie.y,ie.z,He,Ke,ot,ut,Dt.data)):Y.texSubImage3D(mt,oe,ie.x,ie.y,ie.z,He,Ke,ot,ut,pt,Dt),Y.pixelStorei(Y.UNPACK_ROW_LENGTH,lt),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Rt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,an),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Vt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Mn),oe===0&&he.generateMipmaps&&Y.generateMipmap(mt),de.unbindTexture()},this.initTexture=function(V){V.isCubeTexture?F.setTextureCube(V,0):V.isData3DTexture?F.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?F.setTexture2DArray(V,0):F.setTexture2D(V,0),de.unbindTexture()},this.resetState=function(){O=0,B=0,z=null,de.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===kl?"display-p3":"srgb",t.unpackColorSpace=kt.workingColorSpace===za?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===qt?ji:qh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ji?qt:vi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},cl=class extends fr{};cl.prototype.isWebGL1Renderer=!0;var dr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var wa=class extends bn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new jt,Ah=new jt,ea=[],Ch=new Mi,_g=new jt,tr=new Ht,nr=new Zi,Ta=class extends Ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wa(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),Ch.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),nr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(i),e.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Ah.multiplyMatrices(i,Ts),tr.matrixWorld=Ah,tr.raycast(e,ea);for(let a=0,o=ea.length;a<o;a++){let c=ea[a];c.instanceId=r,c.object=this,t.push(c)}ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wa(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var pr=class extends kn{constructor(e,t,i,s,r,a,o,c,u){super(e,t,i,s,r,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,u;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),u=i[s]-a,u<0)o=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let f=i[s],g=i[s+1]-f,x=(a-f)/g;return(s+x)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Le:new te);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new te,s=[],r=[],a=[],o=new te,c=new jt;for(let x=0;x<=e;x++){let w=x/e;s[x]=this.getTangentAt(w,new te)}r[0]=new te,a[0]=new te;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),g=Math.abs(s[0].z);f<=u&&(u=f,i.set(1,0,0)),m<=u&&(u=m,i.set(0,1,0)),g<=u&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let x=1;x<=e;x++){if(r[x]=r[x-1].clone(),a[x]=a[x-1].clone(),o.crossVectors(s[x-1],s[x]),o.length()>Number.EPSILON){o.normalize();let w=Math.acos(ln(s[x-1].dot(s[x]),-1,1));r[x].applyMatrix4(c.makeRotationAxis(o,w))}a[x].crossVectors(s[x],r[x])}if(t===!0){let x=Math.acos(ln(r[0].dot(r[e]),-1,1));x/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(x=-x);for(let w=1;w<=e;w++)r[w].applyMatrix4(c.makeRotationAxis(s[w],x*w)),a[w].crossVectors(s[w],r[w])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mr=class extends zn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new Le,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),g=c-this.aX,x=u-this.aY;c=g*f-x*m+this.aX,u=g*m+x*f+this.aY}return i.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends mr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ul(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,u){s(a,o,u*(o-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,u,f,m){let g=(a-r)/u-(o-r)/(u+f)+(o-a)/f,x=(o-a)/f-(c-a)/(f+m)+(c-o)/m;g*=f,x*=f,s(a,o,g,x)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ta=new te,No=new Ul,Oo=new Ul,Fo=new Ul,Ji=class extends zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new te){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let u,f;this.closed||o>0?u=s[(o-1)%r]:(ta.subVectors(s[0],s[1]).add(s[0]),u=ta);let m=s[o%r],g=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,w=Math.pow(u.distanceToSquared(m),x),C=Math.pow(m.distanceToSquared(g),x),_=Math.pow(g.distanceToSquared(f),x);C<1e-4&&(C=1),w<1e-4&&(w=C),_<1e-4&&(_=C),No.initNonuniformCatmullRom(u.x,m.x,g.x,f.x,w,C,_),Oo.initNonuniformCatmullRom(u.y,m.y,g.y,f.y,w,C,_),Fo.initNonuniformCatmullRom(u.z,m.z,g.z,f.z,w,C,_)}else this.curveType==="catmullrom"&&(No.initCatmullRom(u.x,m.x,g.x,f.x,this.tension),Oo.initCatmullRom(u.y,m.y,g.y,f.y,this.tension),Fo.initCatmullRom(u.z,m.z,g.z,f.z,this.tension));return i.set(No.calc(c),Oo.calc(c),Fo.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new te().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function xg(n,e){let t=1-n;return t*t*e}function vg(n,e){return 2*(1-n)*n*e}function bg(n,e){return n*n*e}function rr(n,e,t,i){return xg(n,e)+vg(n,t)+bg(n,i)}function Mg(n,e){let t=1-n;return t*t*t*e}function Sg(n,e){let t=1-n;return 3*t*t*n*e}function wg(n,e){return 3*(1-n)*n*n*e}function Tg(n,e){return n*n*n*e}function ar(n,e,t,i,s){return Mg(n,e)+Sg(n,t)+wg(n,i)+Tg(n,s)}var Ea=class extends zn{constructor(e=new Le,t=new Le,i=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends zn{constructor(e=new te,t=new te,i=new te,s=new te){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new te){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y),ar(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends zn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends zn{constructor(e=new te,t=new te){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends zn{constructor(e=new Le,t=new Le,i=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends zn{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y),rr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return i.set(Rh(o,c.x,u.x,f.x,m.x),Rh(o,c.y,u.y,f.y,m.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},La=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Ji,CubicBezierCurve:Ea,CubicBezierCurve3:ul,EllipseCurve:mr,LineCurve:Aa,LineCurve3:fl,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Ra,SplineCurve:Pa}),dl=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let u=0;u<c.length;u++){let f=c[u];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new La[s.type]().fromJSON(s))}return this}},gr=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Aa(this.currentPoint.clone(),new Le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ca(this.currentPoint.clone(),new Le(e,t),new Le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ea(this.currentPoint.clone(),new Le(e,t),new Le(i,s),new Le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Pa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,t+f,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let u=new mr(e,t,i,s,r,a,o,c);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yr=class n extends mn{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ln(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],u=[],f=1/t,m=new te,g=new Le,x=new te,w=new te,C=new te,_=0,y=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:_=e[S+1].x-e[S].x,y=e[S+1].y-e[S].y,x.x=y*1,x.y=-_,x.z=y*0,C.copy(x),x.normalize(),c.push(x.x,x.y,x.z);break;case e.length-1:c.push(C.x,C.y,C.z);break;default:_=e[S+1].x-e[S].x,y=e[S+1].y-e[S].y,x.x=y*1,x.y=-_,x.z=y*0,w.copy(x),x.x+=C.x,x.y+=C.y,x.z+=C.z,x.normalize(),c.push(x.x,x.y,x.z),C.copy(w)}for(let S=0;S<=t;S++){let A=i+S*f*s,L=Math.sin(A),O=Math.cos(A);for(let B=0;B<=e.length-1;B++){m.x=e[B].x*L,m.y=e[B].y,m.z=e[B].x*O,a.push(m.x,m.y,m.z),g.x=S/t,g.y=B/(e.length-1),o.push(g.x,g.y);let z=c[3*B+0]*L,K=c[3*B+1],k=c[3*B+0]*O;u.push(z,K,k)}}for(let S=0;S<t;S++)for(let A=0;A<e.length-1;A++){let L=A+S*e.length,O=L,B=L+e.length,z=L+e.length+1,K=L+1;r.push(O,B,K),r.push(z,K,B)}this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("uv",new Et(o,2)),this.setAttribute("normal",new Et(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ri=class n extends yr{constructor(e=1,t=1,i=4,s=8){let r=new gr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Fs=class n extends mn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],u=new te,f=new Le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let m=0,g=3;m<=t;m++,g+=3){let x=i+m/t*s;u.x=e*Math.cos(x),u.y=e*Math.sin(x),a.push(u.x,u.y,u.z),o.push(0,0,1),f.x=(a[g]/e+1)/2,f.y=(a[g+1]/e+1)/2,c.push(f.x,f.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class n extends mn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],g=[],x=[],w=0,C=[],_=i/2,y=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(g,3)),this.setAttribute("uv",new Et(x,2));function S(){let L=new te,O=new te,B=0,z=(t-e)/i;for(let K=0;K<=r;K++){let k=[],b=K/r,X=b*(t-e)+e;for(let q=0;q<=s;q++){let ce=q/s,l=ce*c+o,P=Math.sin(l),I=Math.cos(l);O.x=X*P,O.y=-b*i+_,O.z=X*I,m.push(O.x,O.y,O.z),L.set(P,z,I).normalize(),g.push(L.x,L.y,L.z),x.push(ce,1-b),k.push(w++)}C.push(k)}for(let K=0;K<s;K++)for(let k=0;k<r;k++){let b=C[k][K],X=C[k+1][K],q=C[k+1][K+1],ce=C[k][K+1];f.push(b,X,ce),f.push(X,q,ce),B+=6}u.addGroup(y,B,0),y+=B}function A(L){let O=w,B=new Le,z=new te,K=0,k=L===!0?e:t,b=L===!0?1:-1;for(let q=1;q<=s;q++)m.push(0,_*b,0),g.push(0,b,0),x.push(.5,.5),w++;let X=w;for(let q=0;q<=s;q++){let l=q/s*c+o,P=Math.cos(l),I=Math.sin(l);z.x=k*I,z.y=_*b,z.z=k*P,m.push(z.x,z.y,z.z),g.push(0,b,0),B.x=P*.5+.5,B.y=I*.5*b+.5,x.push(B.x,B.y),w++}for(let q=0;q<s;q++){let ce=O+q,l=X+q;L===!0?f.push(l,l+1,ce):f.push(l+1,l,ce),K+=3}u.addGroup(y,K,L===!0?1:2),y+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},en=class n extends cn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pl=class n extends mn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),u(i),f(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let A=new te,L=new te,O=new te;for(let B=0;B<t.length;B+=3)x(t[B+0],A),x(t[B+1],L),x(t[B+2],O),c(A,L,O,S)}function c(S,A,L,O){let B=O+1,z=[];for(let K=0;K<=B;K++){z[K]=[];let k=S.clone().lerp(L,K/B),b=A.clone().lerp(L,K/B),X=B-K;for(let q=0;q<=X;q++)q===0&&K===B?z[K][q]=k:z[K][q]=k.clone().lerp(b,q/X)}for(let K=0;K<B;K++)for(let k=0;k<2*(B-K)-1;k++){let b=Math.floor(k/2);k%2===0?(g(z[K][b+1]),g(z[K+1][b]),g(z[K][b])):(g(z[K][b+1]),g(z[K+1][b+1]),g(z[K+1][b]))}}function u(S){let A=new te;for(let L=0;L<r.length;L+=3)A.x=r[L+0],A.y=r[L+1],A.z=r[L+2],A.normalize().multiplyScalar(S),r[L+0]=A.x,r[L+1]=A.y,r[L+2]=A.z}function f(){let S=new te;for(let A=0;A<r.length;A+=3){S.x=r[A+0],S.y=r[A+1],S.z=r[A+2];let L=_(S)/2/Math.PI+.5,O=y(S)/Math.PI+.5;a.push(L,1-O)}w(),m()}function m(){for(let S=0;S<a.length;S+=6){let A=a[S+0],L=a[S+2],O=a[S+4],B=Math.max(A,L,O),z=Math.min(A,L,O);B>.9&&z<.1&&(A<.2&&(a[S+0]+=1),L<.2&&(a[S+2]+=1),O<.2&&(a[S+4]+=1))}}function g(S){r.push(S.x,S.y,S.z)}function x(S,A){let L=S*3;A.x=e[L+0],A.y=e[L+1],A.z=e[L+2]}function w(){let S=new te,A=new te,L=new te,O=new te,B=new Le,z=new Le,K=new Le;for(let k=0,b=0;k<r.length;k+=9,b+=6){S.set(r[k+0],r[k+1],r[k+2]),A.set(r[k+3],r[k+4],r[k+5]),L.set(r[k+6],r[k+7],r[k+8]),B.set(a[b+0],a[b+1]),z.set(a[b+2],a[b+3]),K.set(a[b+4],a[b+5]),O.copy(S).add(A).add(L).divideScalar(3);let X=_(O);C(B,b+0,S,X),C(z,b+2,A,X),C(K,b+4,L,X)}}function C(S,A,L,O){O<0&&S.x===1&&(a[A]=S.x-1),L.x===0&&L.z===0&&(a[A]=O/2/Math.PI+.5)}function _(S){return Math.atan2(S.z,-S.x)}function y(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Kn=class extends gr{constructor(e){super(e),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new gr().fromJSON(s))}return this}},Eg={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=iu(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,u,f,m,g,x;if(i&&(r=Lg(n,e,r,t)),n.length>80*t){o=u=n[0],c=f=n[1];for(let w=t;w<s;w+=t)m=n[w],g=n[w+1],m<o&&(o=m),g<c&&(c=g),m>u&&(u=m),g>f&&(f=g);x=Math.max(u-o,f-c),x=x!==0?32767/x:0}return _r(r,a,t,o,c,x,0),a}};function iu(n,e,t,i,s){let r,a;if(s===Gg(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Ph(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Ph(r,n[r],n[r+1],a);return a&&Ga(a,a.next)&&(vr(a),a=a.next),a}function Ki(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ga(t,t.next)||Wt(t.prev,t,t.next)===0)){if(vr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function _r(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Ng(n,i,s,r);let o=n,c,u;for(;n.prev!==n.next;){if(c=n.prev,u=n.next,r?Cg(n,i,s,r):Ag(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(u.i/t|0),vr(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=Rg(Ki(n),e,t),_r(n,e,t,i,s,r,2)):a===2&&Pg(n,e,t,i,s,r):_r(Ki(n),e,t,i,s,r,1);break}}}function Ag(n){let e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,u=i.y,f=s<r?s<a?s:a:r<a?r:a,m=o<c?o<u?o:u:c<u?c:u,g=s>r?s>a?s:a:r>a?r:a,x=o>c?o>u?o:u:c>u?c:u,w=i.next;for(;w!==e;){if(w.x>=f&&w.x<=g&&w.y>=m&&w.y<=x&&Rs(s,o,r,c,a,u,w.x,w.y)&&Wt(w.prev,w,w.next)>=0)return!1;w=w.next}return!0}function Cg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Wt(s,r,a)>=0)return!1;let o=s.x,c=r.x,u=a.x,f=s.y,m=r.y,g=a.y,x=o<c?o<u?o:u:c<u?c:u,w=f<m?f<g?f:g:m<g?m:g,C=o>c?o>u?o:u:c>u?c:u,_=f>m?f>g?f:g:m>g?m:g,y=ml(x,w,e,t,i),S=ml(C,_,e,t,i),A=n.prevZ,L=n.nextZ;for(;A&&A.z>=y&&L&&L.z<=S;){if(A.x>=x&&A.x<=C&&A.y>=w&&A.y<=_&&A!==s&&A!==a&&Rs(o,f,c,m,u,g,A.x,A.y)&&Wt(A.prev,A,A.next)>=0||(A=A.prevZ,L.x>=x&&L.x<=C&&L.y>=w&&L.y<=_&&L!==s&&L!==a&&Rs(o,f,c,m,u,g,L.x,L.y)&&Wt(L.prev,L,L.next)>=0))return!1;L=L.nextZ}for(;A&&A.z>=y;){if(A.x>=x&&A.x<=C&&A.y>=w&&A.y<=_&&A!==s&&A!==a&&Rs(o,f,c,m,u,g,A.x,A.y)&&Wt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;L&&L.z<=S;){if(L.x>=x&&L.x<=C&&L.y>=w&&L.y<=_&&L!==s&&L!==a&&Rs(o,f,c,m,u,g,L.x,L.y)&&Wt(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function Rg(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ga(s,r)&&su(s,i,i.next,r)&&xr(s,r)&&xr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),vr(i),vr(i.next),i=n=r),i=i.next}while(i!==n);return Ki(i)}function Pg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bg(a,o)){let c=ru(a,o);a=Ki(a,a.next),c=Ki(c,c.next),_r(a,e,t,i,s,r,0),_r(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Lg(n,e,t,i){let s=[],r,a,o,c,u;for(r=0,a=e.length;r<a;r++)o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,u=iu(n,o,c,i,!1),u===u.next&&(u.steiner=!0),s.push(Fg(u));for(s.sort(kg),r=0;r<s.length;r++)t=Ig(s[r],t);return t}function kg(n,e){return n.x-e.x}function Ig(n,e){let t=Ug(n,e);if(!t)return e;let i=ru(t,n);return Ki(i,i.next),Ki(t,t.next)}function Ug(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let g=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=r&&g>i&&(i=g,s=t.x<t.next.x?t:t.next,g===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,u=s.y,f=1/0,m;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Rs(a<u?r:i,a,c,u,a<u?i:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),xr(t,n)&&(m<f||m===f&&(t.x>s.x||t.x===s.x&&Dg(s,t)))&&(s=t,f=m)),t=t.next;while(t!==o);return s}function Dg(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function Ng(n,e,t,i){let s=n;do s.z===0&&(s.z=ml(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Og(s)}function Og(n){let e,t,i,s,r,a,o,c,u=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<u&&(o++,i=i.nextZ,!!i);e++);for(c=u;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,u*=2}while(a>1);return n}function ml(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Rs(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Bg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zg(n,e)&&(xr(n,e)&&xr(e,n)&&Vg(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||Ga(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ga(n,e){return n.x===e.x&&n.y===e.y}function su(n,e,t,i){let s=ia(Wt(n,e,t)),r=ia(Wt(n,e,i)),a=ia(Wt(t,i,n)),o=ia(Wt(t,i,e));return!!(s!==r&&a!==o||s===0&&na(n,t,e)||r===0&&na(n,i,e)||a===0&&na(t,n,i)||o===0&&na(t,e,i))}function na(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ia(n){return n>0?1:n<0?-1:0}function zg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&su(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function xr(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function Vg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ru(n,e){let t=new gl(n.i,n.x,n.y),i=new gl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ph(n,e,t,i){let s=new gl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var or=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Lh(e),kh(i,e);let a=e.length;t.forEach(Lh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,kh(i,t[c]);let o=Eg.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Lh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ka=class n extends mn{constructor(e=new Kn([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let u=e[o];a(u)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function a(o){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,g=t.bevelEnabled!==void 0?t.bevelEnabled:!0,x=t.bevelThickness!==void 0?t.bevelThickness:.2,w=t.bevelSize!==void 0?t.bevelSize:x-.1,C=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Hg,A,L=!1,O,B,z,K;y&&(A=y.getSpacedPoints(f),L=!0,g=!1,O=y.computeFrenetFrames(f,!1),B=new te,z=new te,K=new te),g||(_=0,x=0,w=0,C=0);let k=o.extractPoints(u),b=k.shape,X=k.holes;if(!or.isClockWise(b)){b=b.reverse();for(let Y=0,Ce=X.length;Y<Ce;Y++){let pe=X[Y];or.isClockWise(pe)&&(X[Y]=pe.reverse())}}let ce=or.triangulateShape(b,X),l=b;for(let Y=0,Ce=X.length;Y<Ce;Y++){let pe=X[Y];b=b.concat(pe)}function P(Y,Ce,pe){return Ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(Ce,pe)}let I=b.length,W=ce.length;function R(Y,Ce,pe){let xe,de,$e,Ne=Y.x-Ce.x,F=Y.y-Ce.y,D=pe.x-Y.x,re=pe.y-Y.y,me=Ne*Ne+F*F,ge=Ne*re-F*D;if(Math.abs(ge)>Number.EPSILON){let _e=Math.sqrt(me),Ve=Math.sqrt(D*D+re*re),Ue=Ce.x-F/_e,We=Ce.y+Ne/_e,it=pe.x-re/Ve,ct=pe.y+D/Ve,be=((it-Ue)*re-(ct-We)*D)/(Ne*re-F*D);xe=Ue+Ne*be-Y.x,de=We+F*be-Y.y;let yt=xe*xe+de*de;if(yt<=2)return new Le(xe,de);$e=Math.sqrt(yt/2)}else{let _e=!1;Ne>Number.EPSILON?D>Number.EPSILON&&(_e=!0):Ne<-Number.EPSILON?D<-Number.EPSILON&&(_e=!0):Math.sign(F)===Math.sign(re)&&(_e=!0),_e?(xe=-F,de=Ne,$e=Math.sqrt(me)):(xe=Ne,de=F,$e=Math.sqrt(me/2))}return new Le(xe/$e,de/$e)}let M=[];for(let Y=0,Ce=l.length,pe=Ce-1,xe=Y+1;Y<Ce;Y++,pe++,xe++)pe===Ce&&(pe=0),xe===Ce&&(xe=0),M[Y]=R(l[Y],l[pe],l[xe]);let T=[],U,ee=M.concat();for(let Y=0,Ce=X.length;Y<Ce;Y++){let pe=X[Y];U=[];for(let xe=0,de=pe.length,$e=de-1,Ne=xe+1;xe<de;xe++,$e++,Ne++)$e===de&&($e=0),Ne===de&&(Ne=0),U[xe]=R(pe[xe],pe[$e],pe[Ne]);T.push(U),ee=ee.concat(U)}for(let Y=0;Y<_;Y++){let Ce=Y/_,pe=x*Math.cos(Ce*Math.PI/2),xe=w*Math.sin(Ce*Math.PI/2)+C;for(let de=0,$e=l.length;de<$e;de++){let Ne=P(l[de],M[de],xe);Te(Ne.x,Ne.y,-pe)}for(let de=0,$e=X.length;de<$e;de++){let Ne=X[de];U=T[de];for(let F=0,D=Ne.length;F<D;F++){let re=P(Ne[F],U[F],xe);Te(re.x,re.y,-pe)}}}let j=w+C;for(let Y=0;Y<I;Y++){let Ce=g?P(b[Y],ee[Y],j):b[Y];L?(z.copy(O.normals[0]).multiplyScalar(Ce.x),B.copy(O.binormals[0]).multiplyScalar(Ce.y),K.copy(A[0]).add(z).add(B),Te(K.x,K.y,K.z)):Te(Ce.x,Ce.y,0)}for(let Y=1;Y<=f;Y++)for(let Ce=0;Ce<I;Ce++){let pe=g?P(b[Ce],ee[Ce],j):b[Ce];L?(z.copy(O.normals[Y]).multiplyScalar(pe.x),B.copy(O.binormals[Y]).multiplyScalar(pe.y),K.copy(A[Y]).add(z).add(B),Te(K.x,K.y,K.z)):Te(pe.x,pe.y,m/f*Y)}for(let Y=_-1;Y>=0;Y--){let Ce=Y/_,pe=x*Math.cos(Ce*Math.PI/2),xe=w*Math.sin(Ce*Math.PI/2)+C;for(let de=0,$e=l.length;de<$e;de++){let Ne=P(l[de],M[de],xe);Te(Ne.x,Ne.y,m+pe)}for(let de=0,$e=X.length;de<$e;de++){let Ne=X[de];U=T[de];for(let F=0,D=Ne.length;F<D;F++){let re=P(Ne[F],U[F],xe);L?Te(re.x,re.y+A[f-1].y,A[f-1].x+pe):Te(re.x,re.y,m+pe)}}}ne(),ae();function ne(){let Y=s.length/3;if(g){let Ce=0,pe=I*Ce;for(let xe=0;xe<W;xe++){let de=ce[xe];Ie(de[2]+pe,de[1]+pe,de[0]+pe)}Ce=f+_*2,pe=I*Ce;for(let xe=0;xe<W;xe++){let de=ce[xe];Ie(de[0]+pe,de[1]+pe,de[2]+pe)}}else{for(let Ce=0;Ce<W;Ce++){let pe=ce[Ce];Ie(pe[2],pe[1],pe[0])}for(let Ce=0;Ce<W;Ce++){let pe=ce[Ce];Ie(pe[0]+I*f,pe[1]+I*f,pe[2]+I*f)}}i.addGroup(Y,s.length/3-Y,0)}function ae(){let Y=s.length/3,Ce=0;ve(l,Ce),Ce+=l.length;for(let pe=0,xe=X.length;pe<xe;pe++){let de=X[pe];ve(de,Ce),Ce+=de.length}i.addGroup(Y,s.length/3-Y,1)}function ve(Y,Ce){let pe=Y.length;for(;--pe>=0;){let xe=pe,de=pe-1;de<0&&(de=Y.length-1);for(let $e=0,Ne=f+_*2;$e<Ne;$e++){let F=I*$e,D=I*($e+1),re=Ce+xe+F,me=Ce+de+F,ge=Ce+de+D,_e=Ce+xe+D;Ge(re,me,ge,_e)}}}function Te(Y,Ce,pe){c.push(Y),c.push(Ce),c.push(pe)}function Ie(Y,Ce,pe){qe(Y),qe(Ce),qe(pe);let xe=s.length/3,de=S.generateTopUV(i,s,xe-3,xe-2,xe-1);Qe(de[0]),Qe(de[1]),Qe(de[2])}function Ge(Y,Ce,pe,xe){qe(Y),qe(Ce),qe(xe),qe(Ce),qe(pe),qe(xe);let de=s.length/3,$e=S.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);Qe($e[0]),Qe($e[1]),Qe($e[3]),Qe($e[1]),Qe($e[2]),Qe($e[3])}function qe(Y){s.push(c[Y*3+0]),s.push(c[Y*3+1]),s.push(c[Y*3+2])}function Qe(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Wg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new La[s.type]().fromJSON(s)),new n(i,e.options)}},Hg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],u=e[s*3],f=e[s*3+1];return[new Le(r,a),new Le(o,c),new Le(u,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],u=e[i*3],f=e[i*3+1],m=e[i*3+2],g=e[s*3],x=e[s*3+1],w=e[s*3+2],C=e[r*3],_=e[r*3+1],y=e[r*3+2];return Math.abs(o-f)<Math.abs(a-u)?[new Le(a,1-c),new Le(u,1-m),new Le(g,1-w),new Le(C,1-y)]:[new Le(o,1-c),new Le(f,1-m),new Le(x,1-w),new Le(_,1-y)]}};function Wg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bs=class n extends pl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Pt=class n extends mn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),u=0,f=[],m=new te,g=new te,x=[],w=[],C=[],_=[];for(let y=0;y<=i;y++){let S=[],A=y/i,L=0;y===0&&a===0?L=.5/t:y===i&&c===Math.PI&&(L=-.5/t);for(let O=0;O<=t;O++){let B=O/t;m.x=-e*Math.cos(s+B*r)*Math.sin(a+A*o),m.y=e*Math.cos(a+A*o),m.z=e*Math.sin(s+B*r)*Math.sin(a+A*o),w.push(m.x,m.y,m.z),g.copy(m).normalize(),C.push(g.x,g.y,g.z),_.push(B+L,1-A),S.push(u++)}f.push(S)}for(let y=0;y<i;y++)for(let S=0;S<t;S++){let A=f[y][S+1],L=f[y][S],O=f[y+1][S],B=f[y+1][S+1];(y!==0||a>0)&&x.push(A,L,B),(y!==i-1||c<Math.PI)&&x.push(L,O,B)}this.setIndex(x),this.setAttribute("position",new Et(w,3)),this.setAttribute("normal",new Et(C,3)),this.setAttribute("uv",new Et(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ia=class n extends mn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],u=[],f=new te,m=new te,g=new te;for(let x=0;x<=i;x++)for(let w=0;w<=s;w++){let C=w/s*r,_=x/i*Math.PI*2;m.x=(e+t*Math.cos(_))*Math.cos(C),m.y=(e+t*Math.cos(_))*Math.sin(C),m.z=t*Math.sin(_),o.push(m.x,m.y,m.z),f.x=e*Math.cos(C),f.y=e*Math.sin(C),g.subVectors(m,f).normalize(),c.push(g.x,g.y,g.z),u.push(w/s),u.push(x/i)}for(let x=1;x<=i;x++)for(let w=1;w<=s;w++){let C=(s+1)*x+w-1,_=(s+1)*(x-1)+w-1,y=(s+1)*(x-1)+w,S=(s+1)*x+w;a.push(C,_,S),a.push(_,y,S)}this.setIndex(a),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zs=class n extends mn{constructor(e=new Ra(new te(-1,-1,0),new te(-1,1,0),new te(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new te,c=new te,u=new Le,f=new te,m=[],g=[],x=[],w=[];C(),this.setIndex(w),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(g,3)),this.setAttribute("uv",new Et(x,2));function C(){for(let A=0;A<t;A++)_(A);_(r===!1?t:0),S(),y()}function _(A){f=e.getPointAt(A/t,f);let L=a.normals[A],O=a.binormals[A];for(let B=0;B<=s;B++){let z=B/s*Math.PI*2,K=Math.sin(z),k=-Math.cos(z);c.x=k*L.x+K*O.x,c.y=k*L.y+K*O.y,c.z=k*L.z+K*O.z,c.normalize(),g.push(c.x,c.y,c.z),o.x=f.x+i*c.x,o.y=f.y+i*c.y,o.z=f.z+i*c.z,m.push(o.x,o.y,o.z)}}function y(){for(let A=1;A<=t;A++)for(let L=1;L<=s;L++){let O=(s+1)*(A-1)+(L-1),B=(s+1)*A+(L-1),z=(s+1)*A+L,K=(s+1)*(A-1)+L;w.push(O,B,K),w.push(B,z,K)}}function S(){for(let A=0;A<=t;A++)for(let L=0;L<=s;L++)u.x=A/t,u.y=L/s,x.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new La[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ua=class extends Si{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Je(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var It=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qi=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Da=class extends Si{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Je(16777215),this.specular=new Je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function sa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Vs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,o=2*t-i;break;case Bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fc:a=e,c=2*i-t;break;case Bc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let u=(i-t)*.5,f=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,f=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,x=this._weightNext,w=(i-t)/(s-t),C=w*w,_=C*w,y=-g*_+2*g*C-g*w,S=(1+g)*_+(-1.5-2*g)*C+(-.5+g)*w+1,A=(-1-x)*_+(1.5+x)*C+.5*w,L=x*_-x*C;for(let O=0;O!==o;++O)r[O]=y*a[f+O]+S*a[u+O]+A*a[c+O]+L*a[m+O];return r}},_l=class extends Vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,f=(i-t)/(s-t),m=1-f;for(let g=0;g!==o;++g)r[g]=a[u+g]*m+a[c+g]*f;return r}},xl=class extends Vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case la:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Xg(s))for(let o=0,c=s.length;o!==c;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ho,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(s)c=!0;else{let m=o*i,g=m-i,x=m+i;for(let w=0;w!==i;++w){let C=t[m+w];if(C!==t[g+w]||C!==t[x+w]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let m=o*i,g=a*i;for(let x=0;x!==i;++x)t[g+x]=t[m+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,u=0;u!==i;++u)t[c+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=la;var es=class extends Qn{};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=oa;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Qn{};vl.prototype.ValueTypeName="color";var bl=class extends Qn{};bl.prototype.ValueTypeName="number";var Ml=class extends Vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),u=e*o;for(let f=u+o;u!==f;u+=4)Bi.slerpFlat(r,0,a,u-o,a,u,c);return r}},br=class extends Qn{InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.DefaultInterpolation=la;br.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Qn{};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=oa;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Qn{};Sl.prototype.ValueTypeName="vector";var Ih={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},wl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,m){return u.push(f,m),this},this.removeHandler=function(f){let m=u.indexOf(f);return m!==-1&&u.splice(m,2),this},this.getHandler=function(f){for(let m=0,g=u.length;m<g;m+=2){let x=u[m],w=u[m+1];if(x.global&&(x.lastIndex=0),x.test(f))return w}return null}}},qg=new wl,Mr=class{constructor(e){this.manager=e!==void 0?e:qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tl=class extends Mr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ih.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=hr("img");function c(){f(),Ih.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(m){f(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Na=class extends Mr{constructor(e){super(e)}load(e,t,i,s){let r=new kn,a=new Tl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Oa=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Fa=class extends Oa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bo=new jt,Uh=new te,Dh=new te,El=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uh),Dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dh),t.updateMatrixWorld(),Bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Al=class extends El{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends Oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Dl="\\[\\]\\.:\\/",$g=new RegExp("["+Dl+"]","g"),Nl="[^"+Dl+"]",Yg="[^"+Dl.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Nl),Zg=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),Qg=new RegExp("^"+jg+Zg+Jg+Kg+"$"),e1=["material","materials","bones","map"],Cl=class{constructor(e,t,i){let s=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Cl;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Mt=(()=>{let e=(h,p,d)=>new te(h,p,d),t=(h,p=0,d=1)=>Math.max(p,Math.min(d,h)),i=(h,p,d)=>h+(p-h)*d,s=(h,p,d)=>{let v=t((h-p)/(d-p));return v*v*(3-2*v)},r=(h,p,d)=>{let v=t((h-p)/(d-p))-1;return v<=-1?0:1+2.7*v*v*v+1.7*v*v},a=h=>{let p=Math.sin(h*127.1+11.7)*43758.5453;return p-Math.floor(p)},o=(h,p,d)=>h>=p&&h<d,{sin:c,cos:u,PI:f,abs:m,max:g,min:x,floor:w}=Math,C,_,y,S,A,L,O,B={burik:{n:"Burik",px:150,q:.16,fps:9,sh:.9,k:1.22},sedang:{n:"Sedang",px:230,q:.34,fps:14,sh:.5,k:1.08},hd:{n:"HD",px:720,q:0,fps:24,sh:0,k:1}},z=document.createElement("canvas");z.width=z.height=720;let K=z.getContext("2d"),k={},b=(h,p=.5,d=0,v={})=>{let E=[h,p,d,JSON.stringify(v)].join();return k[E]||(k[E]=new It({color:h,roughness:g(.45,p),metalness:d*.3,...v}))},X=(h,p,d=0,v=0,E=0)=>{let N=new Ht(h,p);return N.position.set(d,v,E),N.castShadow=!0,N.receiveShadow=!0,N},q=(...h)=>{let p=new Yt;return h.forEach(d=>d&&p.add(d)),p},ce=(h,p=0,d=0,v=0)=>(h.rotation.set(p,d,v),h),l=(h,p,d=p,v=p)=>(h.scale.set(p,d,v),h),P=(h,p,d,v,E,N=28)=>X(new Pt(h,N,Math.round(N*.7)),p,d,v,E),I=(h,p,d,v,E,N,G,se=28)=>X(new cn(h,p,d,se),v,E,N,G),W=(h,p,d,v,E,N,G=f*2)=>X(new Ia(h,p,10,32,G),d,v,E,N);function R(h,p,d){let v=new Kn,E=-h/2,N=-p/2;return v.moveTo(E+d,N),v.lineTo(E+h-d,N),v.quadraticCurveTo(E+h,N,E+h,N+d),v.lineTo(E+h,N+p-d),v.quadraticCurveTo(E+h,N+p,E+h-d,N+p),v.lineTo(E+d,N+p),v.quadraticCurveTo(E,N+p,E,N+p-d),v.lineTo(E,N+d),v.quadraticCurveTo(E,N,E+d,N),v}let M=(h,p,d=.02)=>{let v=new ka(h,{depth:g(.001,p-2*d),bevelThickness:d,bevelSize:d,bevelSegments:3,curveSegments:14});return v.translate(0,0,-(p-2*d)/2),v},T=(h,p,d,v,E,N,G,se=.04)=>{let ue=x(se*.6,d*.3,.03);return X(M(R(h-2*ue,p-2*ue,g(.002,se-ue)),d,ue),v,E,N,G)},U=()=>{let h=new Kn;return h.moveTo(0,-.5),h.bezierCurveTo(-.75,.05,-.5,.55,-.22,.5),h.bezierCurveTo(-.08,.48,0,.36,0,.28),h.bezierCurveTo(0,.36,.08,.48,.22,.5),h.bezierCurveTo(.5,.55,.75,.05,0,-.5),h},ee=(h=5,p=.5,d=.24)=>{let v=new Kn;for(let E=0;E<h*2;E++){let N=f/2+E*f/h,G=E%2?d:p;v[E?"lineTo":"moveTo"](u(N)*G,c(N)*G)}return v.closePath(),v},j=(h,p,d,v=!1,E=60)=>X(new zs(new Ji(h.map(N=>e(N[0],N[1],N[2]||0)),v,"catmullrom",.5),E,p,14,v),d);function ne(h,p,d){let v=document.createElement("canvas");v.width=h,v.height=p,d(v.getContext("2d"),h,p);let E=new pr(v);return E.colorSpace=qt,E.anisotropy=4,E}let ae=(h,p,d,v={})=>new Ht(new wi(h,p),new Kt({map:d,...v})),ve={ex:.3,ey:.6,er:.075,my:.25,mw:.17},Ie={kucing:{n:"Kucing",c:"#d9d5cf",...{ex:.3,ey:.615,er:.09,my:.165,mw:.15,g:.15,ear:"kucing"},kaki:"#f4efe8"},babi:{n:"Babi gemoy",c:"#f7a9ba",ex:.27,ey:.575,er:.066,my:.235,mw:.12,g:1,ear:"babi",sn:"babi",perut:"#ffcad5",kaki:"#d77f95"},anjing:{n:"Shiba",c:"#dd9850",ex:.3,ey:.6,er:.052,my:.235,mw:.16,g:.4,ear:"anjing",sn:"anjing",perut:"#fbf1e2",kaki:"#fbf1e2"},hamster:{n:"Hamster",c:"#e0a15e",ex:.265,ey:.555,er:.078,my:.35,mw:.09,g:.95,ear:"bulat",e:[.13,.42,.5,"#f3a9a4"],perut:"#fbf1e2",kaki:"#f3a9a4"},kelinci:{n:"Kelinci",c:"#f6f1ea",ex:.24,ey:.59,er:.064,my:.345,mw:.09,g:.5,ear:"panjang",kaki:"#ffffff"},rakun:{n:"Rakun",c:"#8d8890",ex:.335,ey:.61,er:.055,my:.185,mw:.12,g:.3,ear:"bulat",e:[.16,.44,.46,"#d9d4d6"],kaki:"#3a363a"},kapibara:{n:"Kapibara",c:"#a97a4e",ex:.22,ey:.64,er:.047,my:.2,mw:.13,g:.6,ear:"bulat",e:[.09,.4,.52],sn:"kapibara",kaki:"#5b3c26"},panda:{n:"Panda",c:"#f7f4ee",ex:.295,ey:.59,er:.05,my:.24,mw:.1,g:.75,ear:"bulat",e:[.17,.45,.46,"","#1c191c"],sn:"panda",lengan:"#211e21",kaki:"#211e21"},koala:{n:"Koala",c:"#9aa0a8",ex:.27,ey:.57,er:.042,my:.19,mw:.09,g:.6,ear:"bulat",e:[.24,.55,.34,"#e8e4e4"],sn:"koala",perut:"#dcdcdc",kaki:"#6d727a"},monyet:{n:"Monyet",c:"#7a4a2b",ex:.36,ey:.58,er:.062,my:.26,mw:.17,g:.25,ear:"bulat",e:[.17,.64,.05,"#efc09a"],perut:"#efc09a",kaki:"#efc09a"},sapi:{n:"Sapi",c:"#f7f3ec",ex:.24,ey:.6,er:.056,my:.2,mw:.14,g:.55,ear:"sapi",sn:"sapi",kaki:"#3a2f2c"},harimau:{n:"Harimau",c:"#ee8f2c",ex:.3,ey:.585,er:.062,my:.215,mw:.13,g:.4,ear:"bulat",e:[.15,.43,.48,"#fdf3e4"],sn:"harimau",perut:"#fdf3e4",kaki:"#fdf3e4"},bebek:{n:"Bebek",c:"#ffd338",ex:.27,ey:.6,er:.06,my:.36,mw:.12,g:.7,ear:"jambul",sn:"bebek",kaki:"#ff8c1a",nm:1},ayam:{n:"Ayam",c:"#fbf8f2",ex:.28,ey:.58,er:.055,my:.36,mw:.1,g:.6,ear:"jengger",sn:"ayam",kaki:"#ff9d2e",nm:1},katak:{n:"Katak",c:"#6cb93c",ex:.24,ey:.68,er:.1,my:.31,mw:.3,g:.5,ear:"katak",perut:"#e6efb4",kaki:"#4f9430"},emot:{n:"Emot datar",c:"#ffce2e",ex:.31,ey:.6,er:.075,my:.3,mw:.17,g:.1,kaki:"#ffffff"},pocong:{n:"Pocong",c:"#ece9e0",ex:.35,ey:.58,er:.05,my:.28,mw:.08,g:.3,ear:"pocong",nk:1},kentang:{n:"Kentang",c:"#c99a5b",ex:.33,ey:.58,er:.058,my:.29,mw:.08,g:.9,ear:"tunas",nk:1},alien:{n:"Alien",c:"#a9cf9b",ex:.3,ey:.54,er:.11,my:.22,mw:.07,g:0,ear:"antena"},f1:{n:"Wajahku",u:1},f2:{n:"Wajah ke-2",u:1}},Ge=["hitam","oren","tabby","putih","abu"],qe={hitam:"#1b1a1d",tabby:"#b08a63",oren:"#dd8436",putih:"#d9d5cf",abu:"#868c98"},Qe=["#f79ab4","#ffffff","#ffd338","#ee8f2c","#e5423c","#8fd06a","#3fb6a8","#5b9bf0","#9a78e0","#8a5a38","#8b9099","#2a282d"],Y={biasa:{n:"Biasa"},melas:{n:"Melas",bul:1.45,til:-.75,cur:-1},julid:{n:"Julid",lid:.42,til:.6,cur:-.3},juling:{n:"Juling",crs:1,bul:1.12},melotot:{n:"Melotot",bul:1.75},ngantuk:{n:"Ngantuk",lid:.52,cur:-.2},nyengir:{n:"Nyengir",cur:1.5,squ:.55},manyun:{n:"Manyun",puc:.9,til:.3},panik:{n:"Panik",bul:1.4,opn:.45,cur:-1.2,til:-.4}},Ce=h=>(Ge.includes(h.m)&&(h.w="@"+h.m,h.m="kucing"),Ie[h.m]||(h.m="kucing"),h),pe=h=>h.m!="kucing"?h.m:h.w?.[0]=="@"?h.w.slice(1):h.w?"putih":"hitam",xe={},de={},$e=0,Ne={foto:"",f1:"",f2:""},F={};async function D(h,p,d){let v=Ne[h],E={burik:60,sedang:130}[v],N=F[h]=(F[h]||0)+1;if(!E)return;let G=document.createElement("canvas");G.width=G.height=E;let se=G.getContext("2d",{willReadFrequently:!0});se.imageSmoothingQuality="high",se.drawImage(p,0,0,E,E),Dt(G,B[v]);let ue=G,ye=await new Promise(we=>G.toBlob(we,"image/jpeg",v=="burik"?.18:.4));if(ye)try{ue=await createImageBitmap(ye)}catch{}if(F[h]!=N)return;let ke=p.getContext("2d");ke.imageSmoothingQuality="low",ke.drawImage(ue,0,0,p.width,p.height),ue.close?.(),d(),$e++}function re(h,p){let d=xe[h],v=d.image,E=v.getContext("2d"),N=Ie[h=="f1"?"babi":"anjing"],G={ex:N.ex,ey:N.ey,er:N.er,my:N.my,mw:N.mw};if(p)E.drawImage(p,0,0,384,384),Object.assign(Ie[h],ve,{foto:1,sn:"",ear:"kucing",g:.2,perut:"",kaki:""});else{let Ae=xe[h=="f1"?"babi":"anjing"]?.image;Ae&&E.drawImage(Ae,0,0,384,384),Object.assign(Ie[h],G,{foto:0,sn:N.sn,ear:N.ear,g:N.g,perut:N.perut,kaki:N.kaki})}d.needsUpdate=!0;let se=E.getImageData(150,250,84,30).data,ue=0,ye=0,ke=0,we=se.length/4;for(let Ae=0;Ae<se.length;Ae+=4)ue+=se[Ae],ye+=se[Ae+1],ke+=se[Ae+2];Ie[h].c="#"+[ue,ye,ke].map(Ae=>Math.round(Ae/we).toString(16).padStart(2,"0")).join(""),Ie[h].v=(Ie[h].v||0)+1,p&&D(h,v,()=>d.needsUpdate=!0)}let me=(h,p)=>new Promise((d,v)=>new Na().load(h,E=>{E.colorSpace=qt,p&&(E.wrapS=E.wrapT=Zn,E.repeat.set(3,2)),d(E)},0,v)),ge={},_e=h=>ge[h]=ge[h]||Promise.all([me("f/"+h+".webp"),me("f/bulu_"+h+".webp",1)]).then(([p,d])=>{xe[h]=p,de[h]=d}).catch(p=>{throw delete ge[h],p}),Ve=h=>(h.chars||[]).map(p=>pe(Ce(p))).filter(p=>!Ie[p]?.u&&!xe[p]);async function Ue(h){for(let p of["f1","f2"])xe[p]=ne(384,384,()=>{});await Promise.all(["hitam","rakun","babi","anjing"].map(_e)),h&&await Promise.all(Ve(h).map(_e)).catch(()=>{});for(let p of["f1","f2"])re(p);Mn(null)}let We="varying vec2 vU;varying float vW;uniform vec4 bx;void main(){vU=(position.xy-bx.xy)/bx.zw*.5+.5;vec4 w=modelMatrix*vec4(position,1.);vW=w.y;gl_Position=projectionMatrix*viewMatrix*w;}",it=`varying vec2 vU;varying float vW;uniform sampler2D map;uniform vec4 ey;uniform vec4 mo;uniform float bul,squ,opn,cur,til,puc,tee,wav,bl,crs,tn;uniform vec3 bs,tg;uniform vec2 lid,lk;uniform vec3 rim;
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
}`,ct={polos:{n:"Badan kucing",cols:[]},kelinci:{n:"Kelinci",cols:["#f7a8c4","#ffffff","#b9a4e6","#ffe08a"]},beruang:{n:"Beruang",cols:["#9a5f36","#e8c08d","#f4b6c6","#6b4a3a"]},bebek:{n:"Bebek",cols:["#ffd21f","#ffffff","#ff9ec0","#8fd3f0"]},katak:{n:"Katak",cols:["#58b53c","#9bd54a","#3fae9c","#ef8fa8"]},dino:{n:"Dino",cols:["#3da66b","#7c86dc","#ef7b62","#a673d6"]},babi:{n:"Babi",cols:["#f49ab0","#f7bccb","#c98a7a"]},pisang:{n:"Pisang",cols:["#ffd92e","#b6d63a","#ff9f6b"]},jas:{n:"Pakai jas",cols:["#1e2028","#2b3f73","#5a5f6b","#7a1f2e"]},gaun:{n:"Pakai gaun",cols:["#ffffff","#f7b4c8","#c9304c","#bcd4f5"]},kaos:{n:"Pakai kaos",cols:["#ffffff","#e43c3c","#2f7be0","#222222","#ffd21f"]}},be=["jas","gaun","kaos"],yt=[.63,.62,.52],Oe=(h={})=>new Da({shininess:28,specular:"#333333",...h});class tt{constructor(p){let d=this;d.sp=p,d.org=be.includes(p),d.plain=p=="polos",d.mb=Oe(),d.ml=Oe(),d.mk=Oe(),d.mp=Oe(),d.md=Oe(),d.ms=Oe({color:"#e8b48c"}),d.mw=Oe({color:"#fff8ee"}),d.root=new Yt,d.g=new Yt,d.root.add(d.g);let v=(Pe,Ee,fe,De,Fe,st=20)=>{let Ct=new Pt(Pe,st,14);return Ct.scale(Ee,fe,De),Ct.computeVertexNormals(),X(Ct,Fe)},E=d.body=new Yt;if(E.position.y=.58,d.g.add(E),p=="gaun"){let Pe=X(new cn(.17,.6,.78,18),d.mb,0,-.14,0);E.add(Pe,v(.25,1,.9,.8,d.mb)),E.children[1].position.y=.24}else if(d.org){if(E.add(v(.33,1,1.12,.72,d.mb)),p=="jas"){let Pe=X(new en(.13,.36,3),d.mw,0,.12,.2);Pe.rotation.set(f-.18,0,0),Pe.scale.z=.35;let Ee=T(.055,.3,.03,Oe({color:"#c21f35"}),0,.08,.255,.01);Ee.rotation.x=-.1,E.add(Pe,Ee)}}else{E.add(v(.36,.95,1.12,.85,d.mb));let Pe=d.bel=v(.27,.95,1.08,.8,d.plain?d.mp:d.mw);Pe.position.set(0,-.03,.13),E.add(Pe)}let N=d.head=new Yt;N.position.y=1.3,d.g.add(N);let G=v(1,...yt,d.org?d.md:d.mb,26);N.add(G);let se=(Pe,Ee,fe,De,Fe,st)=>{let Ct=new Yt;Ct.position.set(Pe,Ee,0);let Ft=new ri(De,fe,5,10);return Ft.translate(0,-fe/2-De*.3,0),Ct.add(X(Ft,Fe)),st&&Ct.add(X(new Pt(De*1.12,10,8),st,0,-fe-De*.55,0)),Ct},ue=d.org?d.ms:d.plain?d.mk:null,ye=p=="gaun"?d.ms:p=="kaos"?Oe({color:"#34507e"}):d.plain?d.ml:d.mb;d.aL=se(-.31,.84,.33,.085,p=="gaun"?d.ms:d.plain?d.ml:d.mb,ue),d.aR=se(.31,.84,.33,.085,p=="gaun"?d.ms:d.plain?d.ml:d.mb,ue),d.lL=se(-.15,.28,.12,.105,ye,d.org?Oe({color:"#17171a"}):d.plain?d.mk:null),d.lR=se(.15,.28,.12,.105,ye,d.org?Oe({color:"#17171a"}):d.plain?d.mk:null),d.g.add(d.aL,d.aR,d.lL,d.lR),d.ears=[];let ke=(Pe,Ee,fe,De,Fe)=>{let st=q(Pe);st.position.set(Ee,fe,De),st.rotation.z=Fe,st.userData.rz=Fe,N.add(st),d.ears.push(st)},we=Oe({color:"#f0899f"});for(let Pe of[-1,1]){if(p=="kelinci"){let Ee=new ri(.11,.5,5,12);Ee.scale(1,1,.5),Ee.translate(0,.36,0);let fe=new ri(.06,.42,5,10);fe.scale(1,1,.4),fe.translate(0,.36,.04),ke(q(X(Ee,d.mb),X(fe,we)),Pe*.22,.5,0,-Pe*.14)}if(p=="beruang"&&ke(q(v(.18,1,1,.6,d.mb,14),l(X(new Pt(.11,12,10),d.mw,0,0,.07),1,1,.6)),Pe*.46,.46,0,-Pe*.3),p=="babi"){let Ee=X(new en(.16,.3,10),d.mb,0,.1,0);Ee.scale.z=.5,ke(Ee,Pe*.42,.46,.05,-Pe*.6)}if(p=="katak"){let Ee=X(new Pt(.13,14,10),d.mw,0,.03,.09);ke(q(X(new Pt(.17,14,10),d.mb),Ee,X(new Pt(.065,10,8),Oe({color:"#111"}),0,.03,.18)),Pe*.33,.56,.08,0)}}if(p=="bebek"){let Pe=Oe({color:"#ff8c1a"});N.add(l(X(new Pt(.2,16,10),Pe,0,.5,.42),1.35,.32,1.1));for(let Ee of[-1,1])N.add(X(new Pt(.05,10,8),Oe({color:"#111"}),Ee*.2,.62,.27))}if(p=="dino"){let Pe=Oe({color:"#ffd21f"});for(let Ee=0;Ee<6;Ee++){let fe=Ee*.42-.1,De=X(new en(.1,.2,4),Pe);De.position.set(0,.63*u(fe),-.54*c(fe)),De.rotation.x=-fe,N.add(De)}for(let Ee=-3;Ee<4;Ee++){let fe=X(new en(.045,.1,4),d.mw,Ee*.1,.5-.02*Ee*Ee,.36+0*Ee);fe.rotation.x=f,N.add(fe)}for(let Ee of[-1,1])N.add(X(new Pt(.06,10,8),Oe({color:"#111"}),Ee*.3,.56,.2))}if(p=="pisang"){let Pe=X(new cn(.05,.17,.36,10),d.mb,.03,.72,0);Pe.rotation.z=-.2,N.add(Pe,X(new cn(.055,.055,.08,10),Oe({color:"#5b3a1a"}),.075,.92,0))}if(p=="gaun"){let Pe=X(new Pt(.72,18,12,f,f,0,f*.62),Oe({color:"#fff",transparent:!0,opacity:.75,side:2}),0,.02,-.02);Pe.scale.set(1,1.15,.95),N.add(Pe)}d.cy=d.org?0:-.05,d.rx=d.org||d.plain?.6:.47,d.ry=d.org?.6:d.plain?.57:.5;let Ae=new Pt(1.012,40,30,.25,f-.5,.2,f-.4);Ae.scale(...yt),Ae.scale(1,1,1.02);let je=d.fu={map:{value:null},ey:{value:new $t},mo:{value:new $t},bx:{value:new $t(0,d.cy,d.rx,d.ry)},rim:{value:new te},bl:{value:d.plain?1:0},lid:{value:new Le},lk:{value:new Le}};for(let Pe of["bul","squ","opn","cur","til","puc","tee","wav","crs","tn"])je[Pe]={value:0};je.bs={value:new Je},je.tg={value:new Je};let Ze=new Ht(Ae,new Jn({uniforms:je,vertexShader:We,fragmentShader:it,transparent:!0}));if(Ze.renderOrder=2,N.add(Ze),d.eyes=[-1,1].map(Pe=>{let Ee=new Yt,fe=X(M(U(),.12,.03),new Kt({color:"#f0183f"}));l(fe,.34,.34,.4);let De=X(M(ee(),.12,.03),new Kt({color:"#ffc400"}));l(De,.36,.36,.4);let Fe=new Kt({color:"#0a0a0a"}),st=q(ce(T(.27,.05,.03,Fe,0,0,0,.005),0,0,.75),ce(T(.27,.05,.03,Fe,0,0,0,.005),0,0,-.75));return Ee.add(fe,De,st),N.add(Ee),{e:Ee,h:fe,st:De,x:st,s:Pe}}),d.earF=new Yt,d.snF=new Yt,N.add(d.earF,d.snF),d.tail=new Yt,d.tail.position.set(0,.4,-.28),d.g.add(d.tail),!d.plain)if(p=="dino"){let Pe=new en(.2,.7,12);Pe.rotateX(-f/2-.25),Pe.translate(0,-.05,-.3),d.tail.add(X(Pe,d.mb))}else!d.org&&p!="katak"&&p!="pisang"&&d.tail.add(X(new Pt(.12,12,10),d.mw));d.acc={},d.accG=new Yt,N.add(d.accG),d.p={}}look(p){let d=this;Ce(p);let v=Ie[p.m],E={...ve,...v},N=pe(p);d.F=E,d.E=Y[p.e]||Y.biasa,d.gm=p.g??v.g??.15;let G=p.w&&p.w[0]=="#"?p.w:"",se=p.m=="kucing"?qe[G?"putih":N]:v.c,ue=d.fu,ye=!!v.foto;ue.map.value=xe[N]||xe.hitam,ue.ey.value.set(E.ex,E.ey,E.er,0),ue.mo.value.set(.5,E.my,E.mw,0),ue.tn.value=G&&!ye?1:0,ue.bs.value.set(se),G&&ue.tg.value.set(G);let ke=G||se,we=(je,Ze)=>"#"+new Je(je).multiplyScalar(Ze).getHexString(),Ae=(je,Ze)=>"#"+new Je(je).lerp(new Je("#fff"),Ze).getHexString();if(d.nm=v.nm,d.plain){let je=de[p.m=="f1"?ye?"hitam":"babi":p.m=="f2"?ye?"hitam":"anjing":N];d.rx=ye?.47:.6,d.ry=ye?.5:.57,ue.bx.value.set(0,d.cy,d.rx,d.ry),ue.bl.value=ye?0:1;let Ze=new Je("#fff");if(G){let Pe=new Je(G),Ee=new Je(ye?"#ffffff":se);Ze.setRGB(x(1.5,Pe.r/g(.05,Ee.r)),x(1.5,Pe.g/g(.05,Ee.g)),x(1.5,Pe.b/g(.05,Ee.b)))}d.mb.map=G&&ye?null:je,d.mb.color.copy(Ze),v.lengan?(d.ml.map=null,d.ml.color.set(G?we(G,.35):v.lengan)):(d.ml.map=d.mb.map,d.ml.color.copy(Ze)),v.kaki&&!(p.m=="kucing"&&["hitam","putih"].includes(N)&&!G)?(d.mk.map=null,d.mk.color.set(G&&!["anjing","kucing","kelinci","harimau","monyet","bebek","ayam","emot"].includes(p.m)?we(G,.6):v.kaki)):(d.mk.map=d.mb.map,d.mk.color.copy(Ze)),d.bel.visible=!!v.perut,v.perut&&d.mp.color.set(G&&["babi","katak","koala"].includes(p.m)?Ae(G,.5):v.perut),d.mb.emissive.set(ke).multiplyScalar(.15),d.ml.emissive.copy(v.lengan?d.ml.color:d.mb.emissive).multiplyScalar(v.lengan?.1:1),d.mk.emissive.copy(d.mk.map?d.mb.emissive:d.mk.color).multiplyScalar(d.mk.map?1:.14),d.mp.emissive.copy(d.mp.color).multiplyScalar(.14),[d.mb,d.ml,d.mk].forEach(Pe=>Pe.needsUpdate=!0)}else d.mb.color.set(p.col||ct[d.sp].cols[0]),d.ms.color.set(ye?v.c:ke);d.fitur(E,p,ke,we,Ae),d.md.color.set(ye?"#2b201c":ke),d.mb.needsUpdate=!0,d.eyes.forEach(je=>{let Ze=.5+je.s*(.5-E.ex),Pe=(Ze-.5)*2*d.rx,Ee=d.cy+(E.ey-.5)*2*d.ry;je.e.position.set(Pe,Ee,yt[2]*Math.sqrt(g(0,1-(Pe/yt[0])**2-(Ee/yt[1])**2))+.05),je.e.rotation.y=je.s*.35}),d.eyY=d.eyes[0].e.position.y,d.accG.clear(),et[p.acc]?.f&&d.accG.add(et[p.acc].f(d))}fitur(p,d,v,E,N){let G=this,se=G.earF,ue=G.snF,ye=(...Ee)=>{Ee.forEach(fe=>se.add(fe))};se.clear(),ue.clear(),G.jaw=null;let ke=G.plain?G.mb:Oe({color:v}),we=(Ee,fe=28)=>Oe({color:Ee,shininess:fe,emissive:new Je(Ee).multiplyScalar(.14)}),Ae=(Ee,fe,De,Fe,st,Ct=1,Ft=1,yn=1,_n=18)=>l(X(new Pt(Ee,_n,Math.round(_n*.7)),fe,De,Fe,st),Ct,Ft,yn);if(G.plain||G.org){G.ears=G.plain?[]:G.ears;let Ee=(fe,De,Fe,st,Ct)=>{let Ft=q(fe);return Ft.position.set(De,Fe,st),Ft.rotation.z=Ct,Ft.userData.rz=Ct,se.add(Ft),G.ears.push(Ft),Ft};G.org&&(G.ears=[]);for(let fe of[-1,1]){let De=p.ear;if(De=="kucing"||De=="anjing"||De=="babi"){let Fe=new Kn,st=De=="kucing"?.4:De=="anjing"?.34:.36;Fe.moveTo(-.2,0),Fe.quadraticCurveTo(-.12,st*.75,.01,st),Fe.quadraticCurveTo(.05,st*1.02,.08,st*.85),Fe.quadraticCurveTo(.17,st*.5,.21,0),Fe.lineTo(-.2,0);let Ct=q(X(M(Fe,.1,.03),ke)),Ft=X(M(Fe,.03,.005),we(De=="anjing"?"#fbeedd":De=="babi"?E(v,.82):pe(d)=="hitam"&&d.m=="kucing"?"#4a3033":"#e59aa2"),0,.02,.05);l(Ft,.6,.68,1),Ct.add(Ft),l(Ct,fe,1,1);let yn=Ee(Ct,fe*(De=="babi"?.4:.36),De=="babi"?.44:.42,De=="babi"?.12:.02,-fe*(De=="babi"?.5:.26));De=="babi"&&(Ct.rotation.x=.85,Ct.position.z=.02)}if(De=="bulat"){let[Fe,st,Ct,Ft,yn]=p.e,_n=q(Ae(Fe,yn?we(yn):ke,0,0,0,1,1,.55));Ft&&_n.add(Ae(Fe*.64,we(Ft),0,-Fe*.05,Fe*.34,1,1,.5)),Ee(_n,fe*st,Ct,0,-fe*.25)}if(De=="panjang"){let Fe=new ri(.11,.5,6,14);Fe.scale(1,1,.5),Fe.translate(0,.34,0);let st=new ri(.06,.42,5,10);st.scale(1,1,.4),st.translate(0,.34,.04),Ee(q(X(Fe,ke),X(st,we("#f6a3b2"))),fe*.2,.48,0,-fe*(fe>0?.12:.2))}if(De=="sapi"){Ee(q(Ae(.17,ke,0,0,0,1.25,.62,.45),Ae(.1,we("#f0a3a8"),0,-.01,.06,1.25,.6,.4)),fe*.7,.26,0,-fe*.25);let Fe=X(new en(.07,.24,12),we("#e9dcc0"),fe*.24,.62,0);Fe.rotation.z=-fe*.3,ye(Fe)}if(De=="katak"&&Ee(q(Ae(.19,ke,0,0,0)),fe*.31,.42,.12,0),De=="antena"){let Fe=I(.012,.012,.34,we("#6f9a62"),fe*.2,.7,0,8);Fe.rotation.z=-fe*.3,ye(Fe,Ae(.055,we("#e8f06a",80),fe*.255,.87,0))}}if(p.ear=="jambul")for(let fe=-1;fe<2;fe++){let De=X(new en(.04,.22,8),ke,fe*.05,.68,0);De.rotation.z=-fe*.45,ye(De)}if(p.ear=="jengger"&&[[-.13,.6,.09],[0,.67,.115],[.13,.61,.09]].forEach(([fe,De,Fe])=>ye(Ae(Fe,we("#e02b2b"),0,De,-fe,.55,1,1))),p.ear=="tunas"){ye(I(.015,.02,.16,we("#5f8f3a"),.05,.68,0,8));for(let fe of[-1,1]){let De=Ae(.09,we("#7cc04a"),.05+fe*.08,.78,0,1.1,.3,.6);De.rotation.z=fe*.5,ye(De)}}if(p.ear=="pocong"){let fe=X(new en(.17,.34,14),ke,0,.86,0);fe.rotation.x=f,ye(fe,ce(W(.075,.03,we("#cfc9b8"),0,.7,0),f/2),Ae(.12,ke,0,.62,0,1.2,.7,1))}}let je=(Ee,fe,De=0)=>{let Fe=(Ee-.5)*2*G.rx,st=G.cy+(fe-.5)*2*G.ry;return[Fe,st,yt[2]*Math.sqrt(g(.02,1-(Fe/yt[0])**2-(st/yt[1])**2))+De]},Ze=G.rx/.6,Pe=(Ee,fe,De,Fe,st,Ct,Ft,yn)=>{let _n=je(De,Fe,st*Ze),js=Ae(Ee*Ze,fe,..._n,Ct,Ft,yn);return ue.add(js),js};if(p.sn=="babi"){let Ee=we(E(v,.93),50),fe=je(.5,.4,.05*Ze),De=new Kn;De.absellipse(0,0,.135*Ze,.1*Ze,0,f*2);let Fe=X(M(De,.17*Ze,.035*Ze),Ee,...fe);Fe.rotation.x=.04,ue.add(Fe);for(let st of[-1,1]){let Ct=Ae(.03*Ze,we(E(v,.38),5),fe[0]+st*.052*Ze,fe[1]+.004,fe[2]+.083*Ze,.8,1.25,.35);ue.add(Ct)}}if(p.sn=="anjing"&&(Pe(.17,we("#fbf1e2"),.5,.35,0,1.05,.72,.8),Pe(.058,we("#17120f",90),.5,.425,.115,1.25,.85,.8)),p.sn=="kapibara"){let Ee=Pe(.25,we(E(v,.92)),.5,.33,-.02,1.02,.8,.95);for(let fe of[-1,1])Pe(.026,we("#2a1810"),.5+fe*.065,.4,.195,1,.75,.5)}if(p.sn=="panda"&&(Pe(.14,we("#ffffff"),.5,.335,0,1.1,.75,.7),Pe(.052,we("#17120f",90),.5,.385,.085,1.3,.8,.7)),p.sn=="koala"&&Pe(.13,we("#2b272b",70),.5,.42,.02,.72,1.05,.7),p.sn=="sapi"){let Ee=we(d.w?E(v,.85):"#f2aeb0",40);Pe(.21,Ee,.5,.33,-0,1.25,.78,.7);for(let fe of[-1,1])Pe(.032,we("#6d3a40",5),.5+fe*.09,.365,.135,1,1.2,.5)}if(p.sn=="harimau"&&Pe(.05,we("#e0788a",60),.5,.385,.02,1.35,.85,.7),p.sn=="bebek"){let Ee=we("#ff8c1a",60);Pe(.17,Ee,.5,.42,.05,1.2,.36,1);let fe=Pe(.15,we("#e87410",40),.5,.385,.035,1.05,.3,.85);G.jaw=[fe,fe.position.y]}if(p.sn=="ayam"){let Ee=we("#ffa62e",60),fe=(Fe,st,Ct,Ft)=>{let yn=je(.5,st,.07*Ze),_n=X(new en(.085*Ze,Ct*Ze,12),Ft,...yn);return _n.rotation.x=f/2+Fe,_n.scale.x=1.15,ue.add(_n),_n};fe(.12,.43,.26,Ee);let De=fe(-.06,.395,.2,we("#e88a1a",40));G.jaw=[De,De.position.y];for(let Fe of[-1,1])Pe(.055,we("#e02b2b"),.5+Fe*.045,.29,.05,.8,1.35,.6)}if(G.tail.visible=!(G.plain&&p.nk),G.plain){G.tail.clear();let Ee=p.ear,fe=(De,Fe)=>X(new zs(new Ji(De.map(st=>e(...st))),26,Fe,8),ke);if(Ee=="kucing")G.tail.add(fe([[0,0,0],[.1,0,-.2],[.34,.14,-.28],[.46,.42,-.22],[.38,.66,-.2]],.05));else if(Ee=="babi"){let De=[];for(let Fe=0;Fe<=16;Fe++)De.push([u(Fe*.8)*.055,.06+c(Fe*.8)*.055,-.08-Fe*.013]);G.tail.add(fe(De,.022))}else if(Ee=="anjing"){let De=[];for(let Fe=0;Fe<=12;Fe++)De.push([.02,.12+c(Fe*.42-1.2)*.15,-.12-u(Fe*.42-1.2)*.13]);G.tail.add(fe(De,.065))}else["harimau","monyet","rakun","sapi"].includes(d.m)?G.tail.add(fe([[0,0,0],[-.08,-.02,-.22],[-.34,.1,-.3],[-.5,.36,-.24],[-.42,.6,-.2]],d.m=="rakun"?.085:.042)):["katak","emot","alien","pocong","kentang"].includes(d.m)||G.tail.add(Ae(d.m=="kelinci"?.13:.09,ke,0,.02,-.04))}}reset(){this.p={hw:1,x:0,y:0,z:0,ry:0,rx:0,rz:0,sq:1,s:1,hx:0,hy:0,hz:0,aL:[.05,.22],aR:[.05,.22],lL:0,lR:0,eye:"buka",lx:0,ly:0,lid:0,mouth:"w",brow:0,blush:1,walk:null,tail:0,ear:0,blink:1}}apply(p){let d=this,v=d.p,E=d.fu,N=v.y,G=v.rz,se=v.aL,ue=v.aR,ye=v.lL,ke=v.lR;if(v.walk!=null){let Jt=v.walk;ye+=c(Jt)*.8,ke-=c(Jt)*.8,N+=m(u(Jt))*.05,G+=c(Jt)*.09,v.keep||(se=[se[0]-c(Jt)*.5,se[1]],ue=[ue[0]+c(Jt)*.5,ue[1]])}d.root.position.set(v.x,N,v.z),d.root.rotation.set(v.rx,v.ry,G),d.root.scale.setScalar(v.s);let we=v.sq,Ae=d.gm,je=v.walk!=null?c(v.walk*2)*.035*Ae:c(p*7)*.012*Ae;d.g.scale.set(1/Math.sqrt(we),we,1/Math.sqrt(we));let Ze=d.org?.45:1;d.body.scale.set(1+.55*Ae*Ze+je,1+.04*Ae-je,1+.46*Ae*Ze+je),d.head.scale.set((1+.13*Ae)*v.hw,1-.02*Ae-(v.hw-1)*.35,1+.05*Ae),d.head.rotation.set(v.hx,v.hy,v.hz),d.aL.rotation.set(-se[0],0,-se[1]),d.aR.rotation.set(-ue[0],0,ue[1]),[[d.aL,se,-1],[d.aR,ue,1]].forEach(([Jt,Ei,wu])=>{let Lr=g(s(Ei[1],1,2),s(Ei[0],1.7,2.2));Jt.position.set(wu*(.29+.22*Lr+.1*Ae),.84+.07*Lr-.03*Ae,.08*Lr);let rc=1+.38*Ae;Jt.scale.set(rc,1+.6*Lr,rc)}),d.lL.position.x=-.15-.06*Ae,d.lR.position.x=.15+.06*Ae;for(let Jt of[d.lL,d.lR])Jt.scale.set(1+.35*Ae,1,1+.35*Ae);d.lL.rotation.x=-ye,d.lR.rotation.x=-ke,d.tail.rotation.set(0,c(p*2.6)*.25+v.tail,0),d.ears.forEach((Jt,Ei)=>{Jt.rotation.z=Jt.userData.rz+(Ei?-1:1)*v.ear});let Pe=v.eye,Ee=v.mouth,fe=(p+.7)%3.1,De=v.blink&&fe<.16&&Pe=="buka"?1:0,Fe=(Jt,Ei)=>E[Jt].value=Ei,st=d.E,Ct={senyum:1.3,buka:.6,lebar:1,sedih:-1.6,mewek:-1.6,gigi:.4}[Ee]||(Pe=="senang"?.9:0),Ft={buka:.55,lebar:1,o:.85,o2:.4,mewek:.6,gigi:.42}[Ee]||0,yn={cium:1,gembung:.6,o:.35,o2:.6}[Ee]||0;Fe("bul",(Pe=="kaget"?1.75:Pe=="kecil"?.7:1)*(Pe=="kaget"?x(1.15,st.bul||1):st.bul||1)),Fe("squ",Pe=="senang"?.42:st.squ||1),Fe("til",(v.brow||0)*.8+(st.til||0));let _n=g(De,v.lid*.45,st.lid||0,Pe=="merem"?1:0);Pe=="kaget"&&(_n=0),E.lid.value.set(_n,Pe=="kedip"?1:_n),E.lk.value.set(v.lx,v.ly),Fe("crs",st.crs||0);let js=g(Ft,st.opn||0);Fe("opn",d.nm?0:js),d.jaw&&(d.jaw[0].position.y=d.jaw[1]-.075*js,d.jaw[0].rotation.z=0),Fe("cur",Ct||st.cur||0),Fe("puc",yn||st.puc||0),Fe("tee",Ee=="gigi"||Ee=="lebar"?1:0),Fe("wav",Ee=="ombak"?1:0),d.eyes.forEach(Jt=>{Jt.h.visible=Pe=="cinta",Jt.st.visible=Pe=="bintang",Jt.x.visible=Pe=="silang";let Ei=1+.13*c(p*11);Jt.e.scale.setScalar(Ei)})}}let et={polos:{n:"Polos"},pita:{n:"Pita",f:()=>{let h=b("#ff4f7f",.55),p=q(P(.06,h));for(let d of[-1,1]){let v=X(new en(.12,.2,20),h,d*.12,0,0);v.rotation.z=d*f/2,v.scale.z=.55,p.add(v)}return p.position.set(.3,.56,.2),p.rotation.set(-.3,.2,-.35),p}},pesta:{n:"Topi pesta",f:()=>{let h=ne(256,128,(v,E,N)=>{v.fillStyle="#ff4f7f",v.fillRect(0,0,E,N);let G=["#ffd23f","#ffffff","#3fc1ff"];for(let se=0;se<8;se++)v.fillStyle=G[se%3],v.beginPath(),v.moveTo(se*32,0),v.lineTo(se*32+14,0),v.lineTo(se*32+46,N),v.lineTo(se*32+32,N),v.fill()}),p=X(new en(.22,.46,32),new It({map:h,roughness:.5}),0,.22,0),d=q(p,P(.07,b("#ffd23f",.8),0,.46,0));return d.position.set(.06,.5,.05),d.rotation.z=-.12,d}},mahkota:{n:"Mahkota",f:()=>{let h=b("#ffc53a",.22,.85),p=q(X(new cn(.24,.22,.12,32,1,!0),new It({color:"#ffc53a",roughness:.22,metalness:.85,side:2})));for(let d=0;d<7;d++){let v=d/7*f*2,E=X(new en(.055,.16,12),h,c(v)*.235,.12,u(v)*.235);p.add(E,P(.028,b(d%2?"#ff3d6e":"#3fb6ff",.1),c(v)*.235,.21,u(v)*.235,12))}return p.position.set(0,.58,.02),p}},hitam:{n:"Kacamata hitam",f:h=>{let p=b("#050505",.4),d=b("#ffffff",.4),v=q(T(1.06,.055,.06,p,0,.1,0,.002));for(let G of[-1,1])v.add(T(.38,.055,.06,p,G*.24,.05,0,.002),T(.32,.055,.06,p,G*.24,0,0,.002),T(.2,.055,.06,p,G*.24,-.05,0,.002),T(.055,.055,.065,d,G*.24-.1,.05,0,.002),T(.055,.055,.065,d,G*.24-.045,0,0,.002));return v.position.set(0,h.eyY,.62),v;let E=b("#0b0b10",.06,.3),N=q();for(let G of[-1,1]){let se=T(.3,.2,.05,E,G*.2,0,0,.08);se.rotation.y=G*.28,N.add(se)}return N.add(T(.12,.035,.04,E,0,.05,.03,.01)),N.position.set(0,h.sp=="katak"?.42:.04,h.sp=="katak"?.6:.68),N}},bulat:{n:"Kacamata bulat",f:h=>{let p=b("#d19a3a",.2,.9),d=q();for(let v of[-1,1]){let E=W(.15,.014,p,v*.22,0,0);E.rotation.y=v*.3,d.add(E)}return d.add(I(.01,.01,.12,p,0,.03,.03).rotateZ(f/2)),d.position.set(0,h.eyY,.6),d}},headphone:{n:"Headphone",f:()=>{let h=b("#ff5d8a",.35),p=q(W(.66,.04,h,0,0,0,f));for(let d of[-1,1]){let v=I(.17,.17,.13,h,d*.68,-.02,0);v.rotation.z=f/2;let E=I(.12,.12,.15,b("#fff",.4),d*.68,-.02,0);E.rotation.z=f/2,p.add(v,E)}return p}},syal:{n:"Syal",f:()=>{let h=b("#e23b4e",.95),p=b("#fff3e4",.95),d=W(.33,.1,h,0,-.56,.02);d.rotation.x=f/2,d.scale.z=.9;let v=T(.17,.36,.08,h,.2,-.74,.33,.03),E=T(.17,.05,.085,p,.2,-.84,.33,.01);return q(d,v,E)}},peci:{n:"Peci",f:()=>{let h=q(X(new cn(.4,.43,.3,24),b("#141316",.8)));return h.scale.z=.85,h.position.set(0,.6,-.02),h.rotation.x=-.08,h}},helmproyek:{n:"Helm proyek",f:()=>{let h=b("#ffd21f",.35),p=X(new Pt(.56,22,10,0,f*2,0,f/2),h);p.scale.set(1,.72,.9);let d=X(new cn(.66,.66,.04,24),h,0,0,.05);d.scale.z=.95;let v=q(p,d,T(.1,.05,.95,h,0,.4,0,.01));return v.position.set(0,.38,0),v.rotation.x=-.14,v}},santa:{n:"Topi Santa",f:()=>{let h=b("#dd2136",.9),p=b("#ffffff",.95),d=X(new zs(new Ji([e(0,0,0),e(.02,.25,0),e(.2,.4,0),e(.42,.28,.03)]),20,.1,14),h),v=X(new en(.34,.5,28),h,0,.2,0),E=W(.34,.075,p,0,0,0);E.rotation.x=f/2;let N=q(v,d,E,P(.09,p,.45,.24,.03));return N.position.set(.02,.5,.02),N.rotation.z=-.1,N}},bunga:{n:"Bunga telinga",f:()=>{let h=q(P(.05,b("#ffd23f",.6)));for(let p=0;p<6;p++){let d=p/6*f*2,v=P(.065,b("#fff",.7),u(d)*.085,c(d)*.085,0,14);v.scale.z=.45,h.add(v)}return h.position.set(.42,.36,.38),h.rotation.set(-.3,.7,0),h}},helm:{n:"Topi kuncup",f:()=>{let h=b("#57a845",.5),p=v=>{let E=P(.13,h,v*.12,.17,0,18);return E.scale.set(1.1,.25,.6),E.rotation.z=v*.5,E},d=q(I(.018,.022,.2,h,0,.07,0),p(1),p(-1));return d.position.set(0,.56,.02),d}}},Me,at,bt,Nt,ft=()=>{let h=bt.image,p=h.getContext("2d");p.fillStyle="#d9b77e",p.fillRect(0,0,384,512),p.fillStyle="rgba(120,70,20,.18)";for(let d=0;d<40;d++)p.fillRect(a(d)*384,a(d+9)*512,30*a(d+3),3);p.fillStyle="#2a1708",p.textAlign="center",p.font="900 82px Georgia,serif",p.fillText("DICARI",192,86),p.drawImage(Me.image,62,108,260,260),p.globalCompositeOperation="color",p.fillStyle="#a8783c",p.fillRect(62,108,260,260),p.globalCompositeOperation="source-over",p.strokeStyle="#2a1708",p.lineWidth=6,p.strokeRect(62,108,260,260),p.font="700 34px Georgia,serif",p.fillText("PENCURI HATI",192,416),p.font="700 30px Georgia,serif",p.fillText("Hadiah: seblak 1",192,466),bt.needsUpdate=!0},Se={kamera(){let h=b("#f6ead0",.42),p=b("#1c1a20",.35),d=b("#e5345a",.3),v=b("#cfd3da",.2,.9),E=q(T(.62,.4,.26,h,0,0,0,.07),T(.66,.13,.36,h,0,-.17,.04,.05),T(.625,.05,.265,d,0,.02,0,.01)),N=q(I(.15,.16,.1,p),I(.125,.13,.12,v),I(.1,.1,.14,p),I(.075,.075,.145,b("#25305c",.05,.4)),P(.022,b("#fff",.1,0,{emissive:"#fff"}),-.025,.075,-.025,10));return N.rotation.x=f/2,N.position.set(0,.03,.17),E.add(N,T(.14,.09,.04,b("#fff",.15,0,{emissive:"#fff6d0",emissiveIntensity:.35}),.2,.12,.13,.02),T(.1,.07,.04,p,-.2,.12,.13,.02),I(.035,.035,.05,d,-.22,.22,.02),T(.46,.02,.03,p,0,-.19,.215,.005),T(.18,.09,.16,h,.12,.23,-.02,.03)),E},foto(){let h=q(T(.62,.74,.03,b("#fffdf7",.6),0,0,0,.02)),p=ae(.52,.52,Me);p.position.set(0,.05,.0165);let d=ae(.52,.52,ne(8,8,v=>{v.fillStyle="#5b7480",v.fillRect(0,0,8,8)}),{transparent:!0});return d.position.set(0,.05,.0175),h.add(p,d),h.userData.dev=d.material,d.material.userData.foto=1,h},bingkai(){let h=q(T(.86,.86,.07,b("#7a4a22",.6),0,0,0,.02),T(.74,.74,.08,b("#d8a83c",.5),0,0,0,.01)),p=ae(.66,.66,Me);return p.position.z=.045,h.add(p),h},hp(){let h=q(T(.36,.68,.05,b("#24202c",.25),0,0,0,.06));return h.userData.scr=ae(.31,.62,ne(256,512,ze)),h.userData.scr.position.z=.0265,h.add(h.userData.scr,I(.03,.03,.02,b("#111",.1),-.1,.26,-.03).rotateX(f/2)),h},hpfoto(){let h=q(T(.5,.875,.05,b("#24202c",.25),0,0,0,.07)),p=ae(.45,.45*1.8,Me),d=p.geometry.attributes.uv;for(let v=0;v<4;v++)d.setX(v,.5+(d.getX(v)-.5)/1.8);return p.position.z=.0265,h.add(p),h},buket(){let h=q(),p=X(new en(.24,.6,28,1,!0),new It({color:"#fff2dc",roughness:.8,side:2}),0,-.2,0);p.rotation.x=f,h.add(p),["#ff4f7f","#ff8fb0","#ffd23f","#ffffff","#ff6b4a","#c78cff","#ff4f7f"].forEach((E,N)=>{let G=N*2.4,se=N?.13:0,ue=q(P(.035,b(N==2?"#a86a1c":"#ffd23f",.6),0,.03,0,12));for(let ye=0;ye<7;ye++){let ke=ye/7*f*2,we=P(.05,b(E,.7),u(ke)*.065,0,c(ke)*.065,12);we.scale.y=.5,ue.add(we)}ue.position.set(u(G)*se,.15+(N?0:.06),c(G)*se),ue.rotation.set(c(G)*.5,0,-u(G)*.5),h.add(ue)});for(let E=0;E<8;E++){let N=E*.8,G=P(.07,b("#4fa35a",.7),u(N)*.2,.09,c(N)*.2,10);G.scale.set(1,.35,.6),h.add(G)}let v=W(.1,.02,b("#ff4f7f",.5),0,-.22,0);return v.rotation.x=f/2,h.add(v),h},hati(){return q(l(X(M(U(),.36,.14),b("#ff2f5e",.18)),1))},mangkuk(){let h=q(),p=[];for(let G=0;G<=12;G++){let se=G/12*f/2;p.push(new Le(.12+.26*c(se),-.2+.22*(1-u(se))))}let d=X(new yr(p,40),new It({color:"#e33e4b",roughness:.25,side:2}));h.add(d,I(.13,.15,.05,b("#e33e4b",.25),0,-.21,0),ce(W(.38,.018,b("#fff",.3),0,.02,0),f/2));let v=h.userData.isi=q(I(.355,.34,.03,b("#e0a04a",.2),0,-.02,0));for(let G=0;G<9;G++){let se=W(.09+.03*(G%4),.017,b("#ffe08a",.5),(a(G)-.5)*.25,.01,(a(G+9)-.5)*.25);se.rotation.x=f/2+(a(G+3)-.5)*.5,v.add(se)}for(let G=0;G<3;G++)v.add(P(.075,b("#8a5a3c",.7),.14-.12*G,.03,-.15+.03*G,16));let E=P(.085,b("#fff",.4),.17,.03,.1,16);E.scale.y=.5;let N=P(.05,b("#ffb11f",.3),.17,.055,.1,14);N.scale.y=.5,v.add(E,N);for(let G=0;G<8;G++)v.add(T(.03,.012,.03,b("#4caf50",.6),(a(G+20)-.5)*.5,.025,(a(G+30)-.5)*.5,.004));return h.add(v),h},sumpit(){let h=q();for(let p of[-1,1]){let d=I(.014,.009,.75,b("#8b5a2b",.6),p*.03,.2,0);d.rotation.z=p*.05,h.add(d)}for(let p=0;p<5;p++)h.add(j([[(p-2)*.018,-.12],[(p-2)*.022+.01,-.3],[(p-2)*.018-.01,-.5]],.011,b("#ffe08a",.5),!1,10));return h},boba(){let h=q(X(new cn(.18,.135,.46,32),new Qi({color:"#e7b98a",roughness:.12,transmission:0,clearcoat:1})),I(.192,.192,.03,b("#fff",.2),0,.24,0)),p=l(P(.185,new Qi({color:"#fff",roughness:.05,transparent:!0,opacity:.45}),0,.25,0),1,.55,1);p.castShadow=!1,h.add(p,ce(I(.026,.026,.55,b("#ff4f7f",.3),.04,.42,0),0,0,-.12));for(let v=0;v<18;v++){let E=v*2.4,N=-.19+.045*w(v/7);h.add(P(.03,b("#2a1712",.15),u(E)*(.137+.004*w(v/7)),N,c(E)*(.137+.004*w(v/7)),12))}let d=X(M(U(),.05,.01),b("#fff",.4),0,.05,.165);return l(d,.14),h.add(d),h},kopi(){let h=q(X(new cn(.17,.14,.28,32),b("#fff6e8",.25)),I(.15,.15,.01,b("#4b2a1a",.2),0,.137,0),ce(W(.09,.025,b("#fff6e8",.25),.2,0,0),0,0,0)),p=X(M(U(),.04,.01),b("#ff4f7f",.4),0,0,.158);return l(p,.12),h.add(p),h},kue(){let h=q(I(.62,.62,.03,b("#fff",.2),0,.015,0),I(.46,.46,.26,b("#ffc3d2",.6),0,.16,0),I(.32,.32,.22,b("#fff3e0",.6),0,.4,0));for(let p=0;p<16;p++){let d=p/16*f*2;if(h.add(P(.055,b("#fff",.5),u(d)*.44,.29,c(d)*.44,12)),p<11){let v=p/11*f*2;h.add(P(.045,b("#ff6d92",.5),u(v)*.3,.51,c(v)*.3,12))}}for(let p=0;p<6;p++){let d=p/6*f*2,v=X(new en(.045,.09,14),b("#e8243c",.3),u(d)*.39,.335,c(d)*.39);v.rotation.x=f,h.add(v)}h.userData.api=[];for(let p=0;p<3;p++){let d=(p-1)*.15;h.add(I(.018,.018,.18,b(["#3fb6ff","#ffd23f","#7ed36b"][p],.4),d,.6,.02));let v=l(P(.035,new Kt({color:"#ffb52e"}),d,.73,.02,12),.8,1.6,.8);v.castShadow=!1,h.add(v),h.userData.api.push(v)}return h},kado(){let h=q(T(.62,.5,.62,b("#7d5bd6",.45),0,.25,0,.03));h.add(T(.12,.505,.63,b("#ffd23f",.35),0,.25,0,.01),T(.63,.505,.12,b("#ffd23f",.35),0,.25,0,.01));let p=h.userData.tutup=q(T(.68,.12,.68,b("#8f6fe6",.45),0,0,0,.03),T(.12,.125,.69,b("#ffd23f",.35),0,0,0,.01),T(.69,.125,.12,b("#ffd23f",.35),0,0,0,.01));for(let d of[-1,1]){let v=W(.1,.032,b("#ffd23f",.35),d*.1,.13,0);v.rotation.z=d*.4,p.add(v)}return p.position.y=.55,h.add(p),h},tinju(){let h=q(),p=b("#e8263d",.25);h.add(l(P(.22,p,0,.62,0),1,1.05,.95),l(P(.09,p,.19,.56,.06),1,1.4,1),I(.13,.13,.12,b("#fff",.5),0,.4,0));let d=[];for(let v=0;v<60;v++)d.push([u(v*.7)*.08,v/60*.4,c(v*.7)*.08]);return h.add(j(d,.016,b("#c7ccd4",.2,.9),!1,160)),h},mik(){return q(I(.045,.03,.34,b("#2a2630",.3)),P(.085,b("#c9ced6",.35,.8),0,.21,0),ce(W(.075,.014,b("#ff4f7f",.3),0,.17,0),f/2))},gitar(){let h=b("#d9893d",.3),p=new Kn;p.moveTo(0,-.32),p.bezierCurveTo(-.34,-.32,-.32,-.02,-.17,.02),p.bezierCurveTo(-.1,.06,-.24,.12,-.2,.24),p.bezierCurveTo(-.14,.36,.14,.36,.2,.24),p.bezierCurveTo(.24,.12,.1,.06,.17,.02),p.bezierCurveTo(.32,-.02,.34,-.32,0,-.32);let d=q(X(M(p,.12,.02),h),ce(I(.075,.075,.005,b("#2b1609",.5),0,.05,.062),f/2),T(.06,.6,.04,b("#4a2b18",.5),0,.62,.05,.01),T(.1,.14,.04,h,0,.96,.05,.02),T(.16,.03,.03,b("#4a2b18",.5),0,-.16,.07,.005));for(let v=0;v<4;v++){let E=I(.003,.003,1.08,b("#eee",.2,.8),-.018+v*.012,.38,.082);d.add(E)}return d},toa(){let h=q(X(new cn(.09,.27,.42,32,1,!0),new It({color:"#fff",roughness:.3,side:2})),I(.1,.1,.16,b("#e8344f",.3),0,.27,0),ce(W(.27,.025,b("#e8344f",.3),0,-.21,0),f/2),T(.06,.2,.07,b("#2a2630",.4),0,.22,-.15,.02));return h.rotation.x=-f/2,q(h)},papan(){let h=q(T(1.15,.6,.05,b("#f1cf9b",.7),0,0,0,.05),I(.028,.028,.7,b("#b97b45",.7),0,-.5,-.02)),p=document.createElement("canvas");p.width=512,p.height=256;let d=new pr(p);d.colorSpace=qt;let v=ae(1.05,.525,d,{transparent:!0});return v.position.z=.028,h.add(v),h.userData.tulis=E=>{if(h.userData.x==E)return;h.userData.x=E;let N=p.getContext("2d");N.clearRect(0,0,512,256),N.fillStyle="#b01f45",N.textAlign="center",N.textBaseline="middle";let G=150;do N.font=`800 ${G}px "Baloo 2",sans-serif`,G-=6;while(N.measureText(E).width>470&&G>30);N.fillText(E,256,136),d.needsUpdate=!0},h},laptop(){let h=b("#c9cfd9",.3,.6),p=q(T(.8,.52,.03,h,0,.26,0,.03)),d=ae(.73,.45,ne(256,160,(E,N,G)=>{E.fillStyle="#1d2440",E.fillRect(0,0,N,G);for(let se=0;se<9;se++)E.fillStyle=["#ff8fb0","#7be0c3","#ffd479","#9db4ff"][se%4],E.fillRect(14+se%3*14,14+se*15,40+a(se)*120,7)}));d.position.set(0,.26,.017);let v=l(X(M(U(),.03,.01),b("#fff",.3)),.12);return v.position.set(0,.26,-.018),p.add(d,v),p.position.set(0,.02,-.26),p.rotation.x=-.2,q(T(.8,.03,.52,h,0,0,0,.02),T(.7,.012,.26,b("#2c3040",.6),0,.018,-.06,.005),p)},meja(){let h=b("#dba56c",.55),p=q(T(1.9,.08,.8,h,0,.62,0,.03));for(let d of[-.85,.85])for(let v of[-.3,.3])p.add(I(.04,.03,.6,h,d,.3,v));return p},bantal(){let h=l(P(.42,b("#ffd3de",.95)),1.25,.42,.8);return q(h)},selimut(){let h=ne(256,256,d=>{d.fillStyle="#8fb7f2",d.fillRect(0,0,256,256),d.fillStyle="#fff";for(let v=0;v<5;v++)for(let E=0;E<5;E++)d.beginPath(),d.arc(v*52+E%2*26,E*52+14,8,0,7),d.fill()}),p=new Pt(.7,40,26,0,f*2,0,f/2);return p.scale(1.15,.72,1.02),q(X(p,new It({map:h,roughness:.95})),ce(l(W(.72,.07,b("#fff",.95),0,.03,0),1.12,1,1),f/2))},payung(){let h=q(),p=8;for(let d=0;d<p;d++){let v=new Pt(.95,8,10,d/p*f*2,f*2/p,0,1.15);v.scale(1,.62,1),h.add(X(v,new It({color:d%2?"#fff":"#ff5d86",roughness:.5,side:2}),0,-.35,0))}return h.add(I(.018,.018,1.35,b("#6b4630",.5),0,-.42,0),W(.07,.018,b("#6b4630",.5),.07,-1.1,0,-f),P(.03,b("#6b4630"),0,.26,0)),h},terompet(){let h=q(X(new cn(.16,.03,.55,28,1,!0),new It({map:ne(128,128,p=>{p.fillStyle="#ffd23f",p.fillRect(0,0,128,128),p.fillStyle="#e8344f";for(let d=0;d<8;d+=2)p.fillRect(0,d*16,128,16)}),side:2,roughness:.35})));for(let p=0;p<12;p++){let d=p/12*f*2,v=T(.03,.12,.01,b(["#3fb6ff","#ff4f7f","#7ed36b"][p%3],.5),u(d)*.18,.3,c(d)*.18,.004);v.rotation.z=-u(d)*.6,v.rotation.x=c(d)*.6,h.add(v)}return h.rotation.x=f/2,q(h)},balon(){let h=q();return[["#ff4f7f",-.22,0],["#3fb6ff",.22,.05],["#ffd23f",0,.35]].forEach(([p,d,v])=>{let E=l(P(.23,new Qi({color:p,roughness:.15,clearcoat:1}),d,v,0),1,1.18,1);h.add(E,j([[d,v-.27],[d*.5,-.6],[0,-1]],.005,b("#fff",.5),!1,10))}),h},dompet(){let h=b("#6b3f22",.8),p=q(T(.62,.46,.05,h,0,0,0,.03)),d=ae(.4,.36,Me),v=d.geometry.attributes.uv;d.position.set(0,0,.03);let E=new Yt,N=T(.62,.46,.05,h,0,.23,0,.03),G=ae(.5,.34,ne(64,48,se=>{se.fillStyle="#8a5633",se.fillRect(0,0,64,48),se.fillStyle="#e34b5c",se.fillRect(6,8,40,26),se.fillStyle="#4d86d6",se.fillRect(12,14,44,28)}));return G.position.set(0,.23,-.03),G.rotation.y=f,E.add(N,G),E.position.set(0,-.23,.05),p.add(d,E),p.userData.tutup=E,p},kaosfoto(){let h=new Pt(.365,24,16,f/2-.8,1.6,f/2-.78,1.56);return h.scale(.99,1.14,.9),q(new Ht(h,new Kt({map:Me})))},spanduk(){let h=q(T(2.7,1.5,.03,b("#e3202f",.8),0,0,0,.01)),p=ae(1.2,1.2,Me);p.position.set(-.6,0,.02);let d=ne(384,384,E=>{E.fillStyle="#fff",E.textAlign="center",E.font='900 92px "Arial Black",Arial,sans-serif',["MILIK","SAYA"].forEach((N,G)=>E.fillText(N,192,140+G*96))}),v=ae(1.3,1.3,d,{transparent:!0});v.position.set(.66,0,.02),h.add(p,v);for(let E of[-1,1])h.add(I(.008,.008,2.4,b("#777"),E*1.3,1.9,0,6));return h},kanvas(){let h=b("#b57a45",.8),p=q(T(1.02,1.02,.06,b("#fff",.8),0,1,0,.01)),d=ae(.94,.94,Me);d.position.set(0,1,.035),p.add(d);for(let E of[-1,1]){let N=I(.03,.03,1.75,h,E*.38,.8,-.08,8);N.rotation.z=-E*.12,p.add(N)}let v=I(.03,.03,1.7,h,0,.75,-.4,8);return v.rotation.x=.35,p.add(v,T(1.1,.05,.14,h,0,.46,.02,.01)),p},kuas(){return q(I(.018,.018,.42,b("#d9a05b",.7),0,0,0,8),I(.028,.012,.1,b("#e3203f",.8),0,.25,0,8))},poster(){let h=q(T(.96,1.28,.02,b("#b9925a",.9),0,0,0,.005)),p=ae(.94,1.26,bt);p.position.z=.013,h.add(p);for(let d of[-1,1])h.add(X(new Pt(.03,8,6),b("#777"),d*.4,.57,.02));return h},palu(){let h=q(I(.028,.028,.5,b("#c98f4e",.8),0,0,0,8)),p=I(.07,.07,.26,b("#777b84",.5,.8),0,.26,0,10);return p.rotation.x=f/2,h.add(p),h},tv(){let h=q(T(1.3,1.05,.7,b("#5a4636",.7),0,.62,-.1,.06),T(.98,.8,.04,b("#1b1b1e",.4),-.1,.64,.26,.08)),p=ae(.84,.68,Me);p.position.set(-.1,.64,.285);let d=ne(48,40,E=>{for(let N=0;N<1920;N++){let G=a(N)*255|0;E.fillStyle=`rgb(${G},${G},${G})`,E.fillRect(N%48,N/48|0,1,1)}});d.magFilter=dn,d.wrapS=d.wrapT=Zn;let v=ae(.84,.68,d,{transparent:!0});v.position.set(-.1,.64,.29),h.add(p,v);for(let E of[.84,.66])h.add(I(.05,.05,.05,b("#c9b37a"),.51,E,.27,12).rotateX(f/2));for(let E of[-1,1]){let N=I(.01,.01,.7,b("#999"),E*.2,1.42,-.1,6);N.rotation.z=-E*.5,h.add(N)}for(let E of[-1,1])h.add(I(.03,.02,.2,b("#3a2c20"),E*.5,.05,-.1,8));return h.userData.semut=v,v.material.userData.foto=1,h},guling(){let h=new ri(.3,1,6,16);h.scale(1,1,.7);let p=X(h,b("#f3f0f7",.95)),d=ae(.5,.72,Me),v=d.geometry.attributes.uv;for(let E=0;E<4;E++)v.setX(E,.5+(v.getX(E)-.5)*.7);return d.position.set(0,.08,.215),q(p,d)},fotokaki(){let h=q(T(1.1,1.26,.05,b("#fffef8",.8),0,.98,0,.02)),p=ae(.94,.94,Me);p.position.set(0,1.06,.03),h.add(p);let d=b("#e8b48c",.8),v=b("#1a1a1c",.7),E=(N,G,se)=>{let ue=new Yt;return ue.position.set(N,G,0),ue.add(I(.04,.035,se,d,0,-se/2,0,8)),ue};return h.userData.kk=[-1,1].map(N=>{let G=E(N*.24,.38,.32);return G.add(l(X(new Pt(.08,10,8),v,0,-.33,.05),1,.6,1.6)),h.add(G),G}),h.userData.tt=[-1,1].map(N=>{let G=E(N*.55,.95,.42);return G.add(X(new Pt(.06,10,8),d,0,-.44,0)),h.add(G),G}),h},balonfoto(){let h=q();[["#e3203f",-.2,1.5],["#2f7be0",.22,1.55],["#ffd21f",0,1.86]].forEach(([v,E,N])=>h.add(l(P(.24,Oe({color:v,shininess:60}),E,N,0,16),1,1.16,1),j([[E,N-.28],[E*.4,.9],[0,.45]],.007,b("#555"),!1,8)));let p=q(T(.72,.84,.03,b("#fffef8",.8),0,0,0,.01)),d=ae(.6,.6,Me);return d.position.set(0,.05,.018),p.add(d),h.add(p),h},kuefoto(){let h=q(Se.kue());h.userData=h.children[0].userData;let p=q(T(.52,.52,.03,b("#fff"),0,0,0,.02)),d=ae(.46,.46,Me);return d.position.z=.018,p.add(d,I(.012,.012,.3,b("#ddd"),0,-.38,0,6)),p.position.set(0,.98,-.14),h.add(p),h},gerbang(){let h=q(),p=b("#ffffff",.6),d=W(1.25,.06,p,0,1.35,0,f);h.add(d);for(let v of[-1,1])h.add(I(.06,.06,1.35,p,v*1.25,.67,0,10));for(let v=0;v<30;v++){let E=v/29*f,N=["#e3203f","#ffffff","#f7a8c4"][v%3];h.add(X(new Bs(.1+.05*a(v),0),b(N,.9),-u(E)*1.25+(a(v+2)-.5)*.1,1.35+c(E)*1.25,.05))}return h},donat(){let h=q(ce(W(.17,.085,b("#d99a55",.8),0,0,0),0)),p=W(.17,.088,b("#ff8fb3",.4),0,0,.018);p.scale.z=.82,h.add(p);for(let d=0;d<16;d++){let v=d*2.4,E=T(.03,.011,.011,b(Ot[d%6],.6),u(v)*(.13+.08*a(d)),c(v)*(.13+.08*a(d)),.092,.003);E.rotation.z=v*2,h.add(E)}return h},jariL(){return J(1)},jariR(){return J(-1)},bantalan(){return q(T(2.2,.22,1.3,b("#5b9bf0",.8),0,.11,0,.08))},kardus(){let h=b("#c99a62",.85),p=b("#b5854e",.85),d=q(T(1.3,.75,.05,h,0,.375,.45,.01),T(1.3,.75,.05,h,0,.375,-.45,.01));for(let E of[-1,1]){d.add(T(.05,.75,.9,p,E*.63,.375,0,.01));let N=T(.45,.03,.9,h,E*.84,.7,0,.01);N.rotation.z=-E*.6,d.add(N)}let v=ae(.36,.36,ne(128,128,E=>{E.strokeStyle="#7a5227",E.lineWidth=8,E.lineCap="round",E.beginPath(),E.moveTo(40,100),E.lineTo(40,30),E.moveTo(20,50),E.lineTo(40,28),E.lineTo(60,50),E.moveTo(92,100),E.lineTo(92,30),E.moveTo(72,50),E.lineTo(92,28),E.lineTo(112,50),E.stroke()}),{transparent:!0});return v.position.set(.35,.4,.478),d.add(v),d},pompomL(){return Re("#ff4f7f")},pompomR(){return Re("#ffd23f")},angka(){let h=new It({color:"#ffc23a",roughness:.14,metalness:.9}),p={2:[[-.26,.28],[-.1,.5],[.16,.48],[.25,.26],[.05,-.06],[-.26,-.45],[-.02,-.46],[.28,-.44]],0:null,7:[[-.27,.44],[0,.46],[.27,.45],[.12,.08],[-.03,-.25],[-.1,-.5]]},d=q();return[2,0,2,7].forEach((v,E)=>{let N=v?j(p[v],.115,h):j([[0,.48],[-.25,.25],[-.26,-.2],[0,-.48],[.26,-.2],[.25,.25]],.115,h,!0);if(v){let G=p[v];N.add(P(.115,h,...G[0],0,16),P(.115,h,...G.at(-1),0,16))}N.position.x=(E-1.5)*.82,d.add(N)}),d},seru(){let h=b("#ff1f3d",.2,0,{emissive:"#c0001c",emissiveIntensity:.35});return q(I(.085,.045,.36,h,0,.26,0),P(.085,h,0,.26+.18,0),P(.065,h,0,-.03,0))},tanya(){let h=b("#3b6bff",.2,0,{emissive:"#1636c0",emissiveIntensity:.35});return q(j([[-.13,.3],[-.08,.43],[.08,.44],[.13,.3],[.02,.18],[0,.08]],.045,h),P(.055,h,0,-.05,0),P(.045,h,-.13,.3,0),P(.045,h,0,.08,0))},titik(){let h=b("#3a49c9",.25,0,{emissive:"#1c2a90",emissiveIntensity:.3});return q(P(.06,h,-.18,0,0),P(.06,h,0,0,0),P(.06,h,.18,0,0))},marah(){let h=b("#ff2b3f",.3,0,{emissive:"#c0001c",emissiveIntensity:.3}),p=q();for(let d=0;d<4;d++){let v=W(.1,.028,h,0,0,0,f/2),E=d*f/2;v.position.set(u(E+f/4)*.19,c(E+f/4)*.19,0),v.rotation.z=E+f,p.add(v)}return p},bola(){let h=new It({color:"#fff",metalness:1,roughness:.12,flatShading:!0});return q(X(new Bs(.32,3),h),I(.012,.012,1.4,b("#888",.3,.8),0,1,0))}};function J(h){let p=b("#efc09a",.7),d=q(),v=(N,G,se,ue,ye)=>{let ke=X(new ri(.075,se,5,10),p,N,G,0);ke.rotation.z=ue,d.add(ke)};v(-.02,.09,.24,h*1.35),v(-.02,-.09,.2,h*1.8),d.add(l(X(new Pt(.17,14,10),p,h*.26,0,0),1,1.05,.7));let E=I(.1,.12,.8,b("#e5423c",.8),h*.72,-.02,0,12);return E.rotation.z=f/2,d.add(E),d}function Re(h){let p=q();for(let d=0;d<46;d++){let v=1-2*(d+.5)/46,E=d*2.4,N=Math.sqrt(1-v*v),G=X(new en(.028,.24,5),b(d%3?h:"#fff",.4));G.position.set(u(E)*N*.13,v*.13,c(E)*N*.13),G.lookAt(G.position.clone().multiplyScalar(3)),G.rotateX(f/2),p.add(G)}return p}function ze(h,p,d){h.fillStyle="#f8d5e2",h.fillRect(0,0,p,d),h.fillStyle="#fff",h.fillRect(0,0,p,58),h.fillStyle="#ff8fb0",h.beginPath(),h.arc(38,30,17,0,7),h.fill(),h.fillStyle="#333",h.fillRect(66,24,90,12);let v=(E,N,G,se,ue)=>{h.fillStyle=ue?"#ff9dbb":"#fff",h.beginPath(),h.roundRect(E,N,G,40,16),h.fill(),h.fillStyle=ue?"#fff":"#c9b3bd",h.fillRect(E+14,N+16,G-46,8),ue&&(h.strokeStyle="#fff",h.lineWidth=3,h.beginPath(),h.moveTo(E+G-24,N+22),h.lineTo(E+G-18,N+28),h.lineTo(E+G-9,N+15),h.stroke())};v(14,80,120,40),v(80,140,160,40,1),v(110,196,130,40,1),v(60,252,180,40,1),v(130,308,110,40,1),v(90,364,150,40,1),v(120,420,120,40,1)}function ht(h,p,d){let v=xe.rakun?.image;h.fillStyle="#8a8f98",h.fillRect(0,0,p,d),v&&h.drawImage(v,0,0,p,d),h.fillStyle="rgba(0,0,0,.62)",h.fillRect(0,d*.8,p,d*.2),h.fillStyle="#fff",h.textAlign="center",h.font=`700 ${d*.1}px Arial,sans-serif`,h.fillText("FOTOMU DI SINI",p/2,d*.935)}let Xe={},Tt={hati:[()=>M(U(),.35,.12),()=>new It({roughness:.2,emissive:"#a00018",emissiveIntensity:.5})],bintang:[()=>M(ee(4,.5,.13),.12,.03),()=>new Kt],kertas:[()=>new si(.09,.14,.006),()=>new It({roughness:.4})],titik:[()=>new Pt(.5,18,8),()=>new Kt],air:[()=>{let h=new Pt(.5,14,12),p=h.attributes.position;for(let d=0;d<p.count;d++){let v=p.getY(d);if(v>0){let E=1-v*1.7;p.setX(d,p.getX(d)*g(.06,E)),p.setZ(d,p.getZ(d)*g(.06,E)),p.setY(d,v*1.6)}}return h.computeVertexNormals(),h},()=>new Qi({roughness:.05,clearcoat:1,emissive:"#1f6fd0",emissiveIntensity:.3})],z:[()=>{let h=new Kn;return[[-.4,.5],[.42,.5],[.42,.3],[-.1,-.28],[.42,-.28],[.42,-.5],[-.42,-.5],[-.42,-.3],[.1,.28],[-.4,.28]].forEach((p,d)=>h[d?"lineTo":"moveTo"](...p)),M(h,.25,.05)},()=>new It({roughness:.3})],not:[()=>{let h=M(R(.1,.8,.03),.14,.03);h.translate(.22,.25,0);let p=new Pt(.25,16,12);p.scale(1.1,.8,.6),p.translate(0,-.2,0);let d=M(R(.3,.14,.03),.14,.03);return d.rotateZ(-.5),d.translate(.36,.56,0),At([h,p,d])},()=>new It({roughness:.25})],uang:[()=>new si(.42,.2,.008),()=>new It({roughness:.7,map:ne(256,128,h=>{h.fillStyle="#fff",h.fillRect(0,0,256,128),h.strokeStyle="#b8b8c8",h.lineWidth=6,h.strokeRect(10,10,236,108),h.fillStyle="#d8d8e6",h.beginPath(),h.arc(128,64,34,0,7),h.fill(),h.fillStyle="#8c8ca8",h.font="800 34px sans-serif",h.textAlign="center",h.fillText("Rp",128,76),h.fillRect(24,24,36,10),h.fillRect(196,94,36,10)})})],asap:[()=>new Pt(.5,14,10),()=>new It({roughness:1,transparent:!0,opacity:.75})],uap:[()=>new Pt(.5,14,10),()=>new Kt({transparent:!0,opacity:.28,depthWrite:!1})],hujan:[()=>new cn(.006,.006,.3,5),()=>new Kt({transparent:!0,opacity:.65})]};function At(h){let p=0;h=h.map(G=>G.index?G.toNonIndexed():G),h.forEach(G=>p+=G.attributes.position.count);let d=new Float32Array(p*3),v=new Float32Array(p*3),E=0;h.forEach(G=>{d.set(G.attributes.position.array,E),v.set(G.attributes.normal.array,E),E+=G.attributes.position.array.length});let N=new mn;return N.setAttribute("position",new bn(d,3)),N.setAttribute("normal",new bn(v,3)),N}let Lt=new pn,Zt=new Je;function nt(h,p,d,v,E=.1,N="#fff",G=0,se=0,ue=0,ye){if(E<=.001)return;let ke=Xe[h];if(!ke){let we=new Ta(Tt[h][0](),Tt[h][1](),420);we.frustumCulled=!1,we.castShadow=!["titik","asap","hujan","bintang"].includes(h),we.setColorAt(0,Zt),_.add(we),ke=Xe[h]={m:we,n:0}}ke.n>=420||(Lt.position.set(p,d,v),Lt.rotation.set(G,se,ue),Lt.scale.set(E,ye||E,E),Lt.updateMatrix(),ke.m.setMatrixAt(ke.n,Lt.matrix),ke.m.setColorAt(ke.n,Zt.set(N)),ke.n++)}let Ot=["#ff4f7f","#ffd23f","#3fb6ff","#7ed36b","#c78cff","#ff8a3d"],En={kerlip(){},hati(h,p,d,v,E,N,G={}){for(let se=0;se<d;se++){let ue=h-p-se*(G.gap??.13),ye=G.L||1.7;if(ue<0||ue>ye)continue;let ke=ue/ye;nt("hati",v+(a(se)-.5)*(G.w||1.2)+c(ue*4+se)*.08,E+ke*(G.h||1.3),N+(a(se+5)-.5)*.4,(.1+.12*a(se+2))*x(1,ue*7)*(1-s(ke,.7,1)),"#f0183f",0,c(ue*3+se)*.7,c(ue*2+se)*.25)}},kilau(h,p,d,v,E,N=1.6,G=1.8,se="#ffc93a"){for(let ue=0;ue<p;ue++){let ye=(h*.9+a(ue))%1,ke=w(h*.9+a(ue));nt("bintang",d+(a(ue+ke*7)-.5)*N,v+(a(ue+ke*3+40)-.5)*G,E+a(ue+3)*.3,c(ye*f)*(.08+.13*a(ue+9)),se,0,0,ye*.8)}},kertas(h,p,d,v={}){for(let E=0;E<d;E++){let N=h-p-a(E)*(v.sp??.25);if(N<0)continue;let G,se;if(v.jatuh){let ue=(N*.45+a(E+7))%1;G=(a(E)-.5)*4+c(N*2+E)*.2,se=3.4-ue*3.6}else{let ue=2.2+a(E+1)*2.6;G=(a(E+3)-.5)*3.6*(1-Math.exp(-N*1.6))+(v.x||0),se=g(.01,(v.y??.6)+ue*N*Math.exp(-N*.55)-.95*N*N*.8)}nt("kertas",G,se,(a(E+6)-.5)*1.6+(v.z||0),1,Ot[E%6],N*5*(se>.02)+E,N*4*(se>.02)+E,E)}},api(h,p,d,v,E,N,G=1){let se=h-p;if(!(se<-.55||se>1.5)){if(se<0){let ue=(se+.55)/.55;for(let ye=0;ye<5;ye++)nt("titik",d+c(ue*20+ye)*.02,i(0,v,ue)-ye*.09,E,.05-.008*ye,"#ffe6a0");return}for(let ue=0;ue<54;ue++){let ye=1-2*(ue+.5)/54,ke=ue*2.4,we=Math.sqrt(1-ye*ye),Ae=(1-Math.exp(-se*3.2))*G,je=1-s(se,.7,1.5);for(let Ze=0;Ze<3;Ze++){let Pe=Ae*(1-Ze*.09);nt("titik",d+u(ke)*we*Pe,v+ye*Pe-se*se*.22,E+c(ke)*we*Pe*.6,(.055-.014*Ze)*je*(se>.5&&a(ue+w(h*18))>.6?.3:1),Ze?N:"#fff3cf")}}}},air(h,p,d=14){let v=p.p;for(let E of[-1,1])for(let N=0;N<d/2;N++){let G=(h*1.25+N/(d/2)+(E>0?.09:0))%1,se=E*(.3+G*.62),ue=1.42+G*.75-G*G*1.95;nt("air",v.x+se*u(v.ry)+.55*c(v.ry),g(.03,ue)+v.y,v.z+.55*u(v.ry)-se*c(v.ry),.09*(1-G*.3),"#7cc8ff",0,0,-E*(.7-G*1.6))}},z(h,p,d,v){for(let E=0;E<3;E++){let N=(h*.42+E/3)%1;nt("z",p+N*.55+c(N*6)*.06,d+N*.9,v,.06+.17*N*(1-s(N,.8,1)),["#5b74ff","#8a6bff","#3fb6ff"][E],0,-.2,c(N*5)*.25)}},not(h,p,d,v,E=1.6,N=5){for(let G=0;G<N;G++){let se=(h*.55+G/N)%1;nt("not",p+(G%2?1:-1)*(E*.35+se*.4),d+se*1.1,v,.24*c(x(1,se*4)*f/2)*(1-s(se,.75,1)),Ot[G%6],0,0,c(h*6+G)*.3)}},uang(h,p,d){for(let v=0;v<d;v++){let E=h-p-a(v)*.6;if(E<0)continue;let N=(E*.42+a(v+7))%1;nt("uang",(a(v+w(E*.42+a(v+7))*3)-.5)*3.6+c(E*2.4+v)*.25,3.3-N*3.4,(a(v+2)-.5)*1.7,1,["#ff8a9c","#8fb4ff","#ff8a9c","#9fe0a8"][v%4],1.2+c(E*4+v),E*2+v,c(E*3+v)*.6)}},asap(h,p,d,v,E,N=8,G=1,se="#fff"){for(let ue=0;ue<N;ue++){let ye=(h-p)*1.5-a(ue)*.2;if(ye<0||ye>1)continue;let ke=ue/N*f*2;nt("asap",d+u(ke)*.5*ye*G,v+m(c(ke))*.25*ye*G,E+c(ke)*.3*ye,.34*c(x(1,ye*3)*f/2)*(1-ye)*G,se)}},hujan(h,p=130){for(let d=0;d<p;d++){let v=(h*1.9+a(d))%1;nt("hujan",(a(d+3)-.5)*4.6,3.6-v*3.8,(a(d+8)-.5)*3-.2,1,"#d5ecff"),v>.93&&nt("titik",(a(d+3)-.5)*4.6,.03,(a(d+8)-.5)*3-.2,.05,"#d5ecff")}},gerak(h,p,d,v,E=14,N="#1b1420"){for(let G=0;G<E;G++){let se=G/E*f*2+a(G+w(h*14))*.3,ue=1.35+a(G+w(h*14)*3)*.3;nt("titik",p+u(se)*ue,d+c(se)*ue,v,.035,N,0,0,se,.035),nt("titik",p+u(se)*(ue+.1),d+c(se)*(ue+.1),v,.025,N)}}},ni=(h,p,d)=>ne(16,512,(v,E,N)=>{let G=v.createLinearGradient(0,0,0,N);G.addColorStop(0,h),G.addColorStop(.6,p),G.addColorStop(1,d||p),v.fillStyle=G,v.fillRect(0,0,E,N)}),Vn=()=>{let h=new Ht(new wi(30,30),new Ua({opacity:.3}));return h.rotation.x=-f/2,h.receiveShadow=!0,h},An=(h,p=0)=>{let d=new Ht(new wi(40,40),h);return d.rotation.x=-f/2,d.position.y=p,d.receiveShadow=!0,d},Dn={putih:{n:"Putih",f:()=>({g:q(Vn()),bg:new Je("#fff")})},bening:{n:"Transparan",f:()=>({g:q(),bg:null})},pink:{n:"Pink",f:()=>({g:q(Vn()),bg:new Je("#ffd0de")})},langit:{n:"Biru",f:()=>({g:q(Vn()),bg:new Je("#bfe3ff")})},kuning:{n:"Kuning",f:()=>({g:q(Vn()),bg:new Je("#ffe08a")})},kamar:{n:"Kamar",f:()=>{let h=q(),p=b("#ffdfd6",.95),d=b("#c98f5e",.7),v=ne(512,512,Ae=>{for(let je=0;je<8;je++)for(let Ze=0;Ze<3;Ze++)Ae.fillStyle=["#d9a878","#d09c6b","#e0b286"][(je*2+Ze)%3],Ae.fillRect(je*64,Ze*171-je%2*80,63,170),Ae.fillRect(je*64,Ze*171-je%2*80+513,63,170)});v.wrapS=v.wrapT=Zn,v.repeat.set(8,8),h.add(An(new It({map:v,roughness:.55})));let E=ne(256,256,Ae=>{Ae.fillStyle="#ffe3da",Ae.fillRect(0,0,256,256),Ae.fillStyle="#ffd0c6";for(let je=0;je<4;je++)for(let Ze=0;Ze<4;Ze++)Ae.beginPath(),Ae.arc(32+je*64+Ze%2*32,32+Ze*64,7,0,7),Ae.fill()});E.wrapS=E.wrapT=Zn,E.repeat.set(7,4);let N=X(new wi(14,8),new It({map:E,roughness:.95}),0,4,-2.3);h.add(N,T(14,.22,.08,b("#fff",.6),0,.11,-2.25,.02));let G=X(new cn(1.7,1.7,.03,48),b("#fff4ec",1),0,.012,0);G.castShadow=!1;let se=ce(W(1.55,.035,b("#ff9db6",1),0,.03,0),f/2);se.scale.z=.4,h.add(G,se);let ue=q(T(1.5,1.5,.1,b("#fff",.5),0,0,0,.05)),ye=ae(1.32,1.32,ne(256,256,Ae=>{let je=Ae.createLinearGradient(0,0,0,256);je.addColorStop(0,"#8fd0ff"),je.addColorStop(1,"#e4f6ff"),Ae.fillStyle=je,Ae.fillRect(0,0,256,256),Ae.fillStyle="#fff",[[70,80,26],[100,74,32],[130,84,24],[190,130,18],[210,126,22]].forEach(Ze=>{Ae.beginPath(),Ae.arc(...Ze,0,7),Ae.fill()}),Ae.fillStyle="#7cc36a",Ae.beginPath(),Ae.ellipse(80,270,150,70,0,0,7),Ae.ellipse(220,275,120,60,0,0,7),Ae.fill()}));ye.position.z=.055,ue.add(ye,T(.06,1.4,.06,b("#fff",.5),0,0,.06,.01),T(1.4,.06,.06,b("#fff",.5),0,0,.06,.01)),ue.position.set(-1.35,2.35,-2.22),h.add(ue);for(let Ae of[-1,1])for(let je=0;je<4;je++)h.add(I(.08,.1,1.8,b(je%2?"#ff8fab":"#ff9fb8",.9),-1.35+Ae*(.72+je*.1),2.35,-2.1));let ke=q(T(1.5,.07,.35,d,0,0,0,.02));["#ff6b8b","#6bb7ff","#ffd166","#7fd1ae","#b48cff"].forEach((Ae,je)=>{let Ze=T(.1,.36+.05*(je%3),.24,b(Ae,.7),-.6+je*.12,.22,0,.01);je==4&&(Ze.rotation.z=-.2),ke.add(Ze)}),ke.add(I(.12,.09,.2,b("#fff",.4),.42,.14,0));for(let Ae=0;Ae<9;Ae++){let je=P(.09,b("#5fae5a",.7),.42+u(Ae*2.4)*.13,.34+a(Ae)*.2,c(Ae*2.4)*.1,10);je.scale.y=1.5,ke.add(je)}ke.position.set(1.4,2.2,-2.1),h.add(ke);let we=q(I(.18,.2,.05,d,0,.025,0),I(.025,.025,1.7,d,0,.85,0),X(new cn(.2,.34,.4,28,1,!0),new It({color:"#fff0c9",emissive:"#ffcf7a",emissiveIntensity:.7,side:2}),0,1.8,0));return we.position.set(2.05,0,-1.6),h.add(we),{g:h,bg:new Je("#ffe3da"),li:[1.05,.5,"#fff1e2"]}}},taman:{n:"Taman",f:()=>{let h=q(),p=ne(256,256,v=>{v.fillStyle="#8fd16c",v.fillRect(0,0,256,256);for(let E=0;E<900;E++)v.fillStyle=["#7cc25a","#a0dc7c","#86ca62"][E%3],v.fillRect(a(E)*256,a(E+.5)*256,3,7)});p.wrapS=p.wrapT=Zn,p.repeat.set(12,12),h.add(An(new It({map:p,roughness:1}))),[[-4,-7,3.4,"#9bd87c"],[3,-8,4.2,"#8dcf6d"],[0,-11,5.5,"#b1e39a"]].forEach(([v,E,N,G])=>h.add(l(P(N,b(G,1),v,-.4,E),1.4,.5,.6)));let d=(v,E,N)=>{let G=q(I(.12,.18,1.1,b("#a0714a",.9),0,.55,0));[[0,1.6,0,.6],[-.4,1.35,.1,.42],[.42,1.4,0,.45],[.1,2,.05,.42]].forEach((se,ue)=>G.add(X(new Bs(se[3],2),b(ue%2?"#5fb85c":"#6cc566",.9),se[0],se[1],se[2])));for(let se=0;se<7;se++)G.add(P(.06,b("#ff5d6c",.4),u(se*2.4)*.6,1.3+a(se)*.8,.35+a(se+2)*.15,10));return G.position.set(v,0,E),G.scale.setScalar(N),G};h.add(d(-2,-1.9,1.1),d(2.3,-2.5,1.35),d(.6,-4.5,1.2));for(let v=0;v<13;v++){let E=-3+v*.5;h.add(T(.2,.62,.05,b("#fff",.7),E,.31,-2.9,.04))}h.add(T(7,.08,.04,b("#fff",.7),0,.42,-2.94,.01),T(7,.08,.04,b("#fff",.7),0,.2,-2.94,.01));for(let v=0;v<26;v++){let E=(a(v)-.5)*5.4,N=-.7-a(v+4)*1.9,G=Ot[v%5];h.add(I(.01,.01,.16,b("#4f9a45"),E,.08,N,6),l(P(.055,b(G,.6),E,.18,N,10),1,.6,1),P(.025,b("#fff3a6",.6),E,.205,N+.01,8))}for(let[v,E,N,G]of[[-2,3.3,-6,1],[1.8,3.7,-7,1.3],[.2,2.9,-9,1.1]]){let se=q();[[0,0,.4],[-.4,-.06,.28],[.42,-.05,.3],[.15,.18,.3]].forEach(ue=>se.add(P(ue[2],b("#fff",1,0,{emissive:"#fff",emissiveIntensity:.35}),ue[0],ue[1],0,16))),se.position.set(v,E,N),se.scale.setScalar(G),se.userData.awan=1,se.traverse(ue=>ue.castShadow=!1),h.add(se)}return{g:h,bg:ni("#7cc9ff","#d8f1ff","#fff"),li:[1.35,.8,"#fff6e2"]}}},malam:{n:"Kota malam",f:()=>{let h=q(An(b("#38406e",.6)));for(let p=0;p<13;p++){let d=1.2+a(p)*2.3,v=.6+a(p+4)*.35,E=-3.8+p*.63,N=-4.2-a(p+2)*1.6,G=ne(64,128,se=>{se.fillStyle=["#232a55","#2b2f63","#1d2348"][p%3],se.fillRect(0,0,64,128);for(let ue=0;ue<4;ue++)for(let ye=0;ye<9;ye++)se.fillStyle=a(p*50+ue*9+ye)>.45?["#ffdc82","#ffc466","#ffeeb5"][(ue+ye)%3]:"#141938",se.fillRect(6+ue*14,6+ye*14,9,8)});h.add(X(new si(v,d,.6),new It({map:G,emissiveMap:G,emissive:"#fff",emissiveIntensity:.55,roughness:.8}),E,d/2,N))}h.add(new Ht(new Fs(.38,40),new Kt({color:"#fff1c4"}))),h.children.at(-1).position.set(1.7,3.55,-7);for(let p=0;p<70;p++){let d=new Ht(new Fs(.012+.016*a(p),6),new Kt({color:"#fff"}));d.position.set((a(p+1)-.5)*8,1.6+a(p+2)*4,-7.5),h.add(d)}for(let p=0;p<12;p++)h.add(I(.02,.02,.5,b("#8b93c9",.4,.6),-3.3+p*.6,.25,-1.7));return h.add(ce(I(.03,.03,7,b("#8b93c9",.4,.6),0,.5,-1.7),0,0,f/2)),{g:h,bg:ni("#0e1236","#2b2f6e","#6a4a8c"),li:[.95,.95,"#cfd6ff"]}}},panggung:{n:"Panggung",f:()=>{let h=q(An(b("#7a2f58",.3)));for(let d=0;d<22;d++)h.add(I(.2,.2,6,b(d%2?"#b91f4e":"#cf2a5b",.8),-3.4+d*.33,3,-2.4,14));h.add(I(1.5,1.6,.12,b("#3b1b3c",.3),0,-.055,0,48));let p=["#ff5d86","#ffd23f","#4fc3ff"];[-1.5,0,1.5].forEach((d,v)=>{let E=new Ht(new en(.75,4.4,32,1,!0),new Kt({color:p[v],transparent:!0,opacity:.17,side:2,depthWrite:!1,blending:ra}));E.geometry.translate(0,-2.2,0),E.position.set(d*1.1,4.2,-.9),E.userData.sorot=v,h.add(E)});for(let d=0;d<18;d++){let v=P(.05,new Kt({color:"#fff2b0"}),-1.7+d*.2,.03,0,10),E=d/17*f;v.position.set(-u(E)*1.56,.02,c(E)*1.56),v.userData.lampu=d,h.add(v)}return{g:h,bg:new Je("#3a1030"),li:[1.35,.75,"#ffe3ee"]}}},dapur:{n:"Dapur",f:()=>{let h=q(),p=ne(256,256,N=>{for(let G=0;G<4;G++)for(let se=0;se<4;se++)N.fillStyle=(G+se)%2?"#fff":"#bfe8de",N.fillRect(G*64,se*64,64,64)});p.wrapS=p.wrapT=Zn,p.repeat.set(10,10),h.add(An(new It({map:p,roughness:.35})));let d=ne(128,128,N=>{N.fillStyle="#fff",N.fillRect(0,0,128,128),N.fillStyle="#fff1cf",N.fillRect(3,3,122,122)});d.wrapS=d.wrapT=Zn,d.repeat.set(28,14),h.add(X(new wi(14,7),new It({map:d,roughness:.35}),0,3.5,-2.4));let v=b("#ff9b85",.5);for(let N=0;N<5;N++)h.add(T(.94,.95,.6,v,-2+N,.48,-2,.03),I(.03,.03,.04,b("#fff",.2,.6),-1.7+N,.7,-1.68).rotateX(f/2),T(.94,.7,.4,v,-2+N,3,-2.15,.03));h.add(T(5.2,.08,.72,b("#fffaf0",.3),0,1,-2,.02));let E=q(I(.24,.22,.28,b("#cfd6df",.2,.8),0,.18,0),ce(W(.24,.02,b("#cfd6df",.2,.8),0,.32,0),f/2),I(.24,.24,.03,b("#cfd6df",.2,.8),0,.34,0),P(.04,b("#222"),0,.38,0,12));E.position.set(-1.2,1.04,-2),h.add(E);for(let N=0;N<3;N++)h.add(I(.08,.08,.26+.05*N,b(["#ff6b6b","#ffd166","#6bcb9b"][N],.35),1+N*.22,1.18,-2.05));return{g:h,bg:new Je("#fff1cf"),li:[1,.48,"#fff4e0"]}}},bukit:{n:"Senja",f:()=>{let h=q(An(b("#e98a7a",1)));[[-3,-6,3,"#d96f78"],[3.4,-7,3.8,"#c45f7c"],[0,-10,5.5,"#a5558a"]].forEach(([d,v,E,N])=>h.add(l(P(E,b(N,1),d,-.5,v),1.5,.55,.5)));let p=new Ht(new Fs(1.1,48),new Kt({color:"#fff0b8"}));p.position.set(.9,2.2,-13),h.add(p);for(let d of[-2.1,2.2]){let v=q(j([[0,0],[.1,.9],[.35,1.9]],.07,b("#7a3f52",.9)));for(let E=0;E<7;E++){let N=E/7*f*2,G=P(.5,b("#7c3f63",.9),.35+u(N)*.42,1.9,c(N)*.42,12);G.scale.set(1,.12,.28),G.rotation.set(0,-N,0),G.rotation.z=-.35,v.add(G)}v.position.set(d,0,-2.4),v.scale.x=d>0?-1:1,h.add(v)}return{g:h,bg:ni("#7a5fc0","#ff9e8c","#ffd9a0"),li:[1.6,1,"#ffd2b0"]}}}},Gn=[{},{}],Xt={},ui={},Nn=720,ls=h=>{h>Nn&&(Nn=h,C.setSize(h,h,!1))},rn,V,ie={},le=0,he=null,oe=null;function He(){C=new fr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),C.setPixelRatio(1),Nn=230,C.setSize(Nn,Nn,!1),C.shadowMap.enabled=!0,C.clippingPlanes=[new $n(e(0,1,0),.02)],C.shadowMap.type=Nh,C.outputColorSpace=qt,_=new dr,y=new wn(30,1,.1,60),V=new Yt,_.add(V),A=new Fa("#fff","#ffe3ea",1.5),S=new Sr("#fff",2.1),S.position.set(-2.6,5,3.6),S.castShadow=!0,S.shadow.mapSize.set(256,256),Object.assign(S.shadow.camera,{left:-3.4,right:3.4,top:3.8,bottom:-2.4,near:.5,far:14}),S.shadow.bias=-.004,S.shadow.normalBias=.05,S.shadow.radius=5,L=new Sr("#fff",1),L.position.set(3,3,-3.5),_.add(A,S,L);let h=new dr;h.background=new Je("#8a8088"),[[0,4,0,6,.1,6,3],[-4,1,2,.1,3,3,4],[4,2,1,.1,3,2,2.4],[0,1,5,3,1.6,.1,1.6]].forEach(d=>{let v=new Ht(new si(d[3],d[4],d[5]),new Kt({color:new Je(d[6],d[6],d[6])}));v.position.set(d[0],d[1],d[2]),h.add(v)}),O=new Os(C).fromScene(h,.04).texture,_.environment=O,bt=ne(384,512,()=>{}),Me=ne(512,512,ht),ft(),at=Me.image}let Ke=(h,p)=>{let d=Gn[h][p];return d||(d=Gn[h][p]=new tt(p),V.add(d.root)),d},ot=h=>{let p=Xt[h];if(!p){p=Xt[h]=Se[h]();let d=new Yt;return d.add(p),d.userData=p.userData,Xt[h]=d,d}return p};function ut(h,p,d=[0,0,0],v=1,E){let N=ot(h);return(E||V).add(N),N.visible=!0,N.position.set(...p),N.rotation.set(...d),Array.isArray(v)?N.scale.set(...v):N.scale.setScalar(g(1e-4,v)),N.userData}let pt=(h,p,d,v,E)=>ut(p,d,v,E,h.g),mt=h=>Object.assign(ie,h);function lt(h,p,d,v=K){let E=B[h.mutu]||B.sedang,N=h.dur,G=v.canvas.width/720;if(d=x(N-.001,w(d*E.fps+.001)/E.fps),p.media||ls(E.px),le=0,he=null,v.setTransform(1,0,0,1,0,0),v.clearRect(0,0,v.canvas.width,v.canvas.height),v.setTransform(G,0,0,G,0,0),p.media){if(oe){let fe=oe.videoWidth||oe.naturalWidth||oe.width,De=oe.videoHeight||oe.naturalHeight||oe.height,Fe=h.zoom||1;if(fe&&De){let Ct=(h.fit=="muat"?x(720/fe,720/De):g(720/fe,720/De))*Fe,Ft=h.gerak?.04*c(d/N*f*2):0;v.fillStyle="#fff",v.fillRect(0,0,720,720);let yn=Ct*(1+Ft);v.drawImage(oe,720/2-fe*yn/2+(h.mx||0)*720,720/2-De*yn/2+(h.my||0)*720,fe*yn,De*yn)}}else v.fillStyle="#ffe3ec",v.fillRect(0,0,720,720),v.fillStyle="#8f2b4c",v.textAlign="center",v.font='700 38px "Baloo 2",sans-serif',v.fillText("Unggah foto atau video di tab Tokoh",720/2,720/2);Vt(v,h,d);return}for(let fe in Xt)Xt[fe].visible=!1;for(let fe of Gn)for(let De in fe)fe[De].root.visible=!1;for(let fe in Xe)Xe[fe].n=0;let se=h.chars.slice(0,p.n??1).map((fe,De)=>{let Fe=Ke(De,fe.sp),st=[fe.sp,fe.col,fe.acc,fe.m,fe.w,fe.e,fe.g,Ie[fe.m]?.v].join();return Fe.lk!=st&&(Fe.lk=st,Fe.look(fe)),Fe.root.visible=!0,Fe.reset(),Fe});ui[h.bg]||(ui[h.bg]=Dn[h.bg].f());let ue=ui[h.bg];if(rn!=ue){rn&&_.remove(rn.g),_.add(ue.g),rn=ue,_.background=ue.bg;let fe=ue.li||[1.6,1.15,"#fff"];S.intensity=fe[0]*1.25,A.intensity=fe[1]*.95,S.color.set(fe[2]),_.environment=O}ue.g.traverse(fe=>{fe.userData.awan&&(fe.userData.x0??=fe.position.x,fe.position.x=fe.userData.x0+c(d/N*f*2)*.25),fe.userData.sorot!=null&&fe.rotation.set(.15,0,c(d*2+fe.userData.sorot*2)*.3),fe.userData.lampu!=null&&fe.material.color.set((fe.userData.lampu+w(d*6))%3?"#a8703a":"#fff6c8")}),ie={d:6.4,y:.35,x:0,ty:1.12,tz:0,yaw:.13*c(d/N*f*2),roll:0,fov:30,shake:0},p.a(d,{A:se[0],B:se[1],D:N,place:ut,hold:pt,cam:mt,put:nt,fx:En,st:h,flash:fe=>le=g(le,fe),tint:fe=>he=fe}),se.forEach((fe,De)=>fe.apply(d+De*.9));for(let fe in Xe){let De=Xe[fe];De.m.count=De.n,De.m.visible=De.n>0,De.m.instanceMatrix.needsUpdate=!0,De.m.instanceColor.needsUpdate=!0}let ye=ie,ke=h.zoom||1,we=ye.yaw+(h.yaw||0),Ae=ye.d/ke,je=ye.shake*(a(w(d*24))-.5),Ze=ye.shake*(a(w(d*24)+9)-.5),Pe=ye.x-(h.mx||0)*2,Ee=ye.ty+(h.my||0)*2;y.fov=ye.fov,y.position.set(Pe+c(we)*Ae+je,g(.12,Ee+ye.y+Ze),ye.tz+u(we)*Ae),y.up.set(c(ye.roll),u(ye.roll),0),y.lookAt(Pe+je,Ee+Ze,ye.tz),y.updateProjectionMatrix(),C.setViewport(0,0,E.px,E.px),C.render(_,y),v.drawImage(C.domElement,0,Nn-E.px,E.px,E.px,0,0,720,720),he&&(v.fillStyle=he,v.fillRect(0,0,720,720)),le>0&&(v.fillStyle=`rgba(255,255,255,${t(le)})`,v.fillRect(0,0,720,720)),Vt(v,h,d)}let Rt={polos:["Polos","400","Arial"],meme:["Meme","400","Anton"],bulat:["Bulat","800",'"Baloo 2"'],komik:["Komik","400",'"Luckiest Guy"'],tangan:["Tulisan tangan","700",'"Gaegu"'],gelembung:["Gelembung","400",'"Rubik Bubbles"'],ketik:["Mesin tik","700",'"Courier Prime"']};function an(h,p){let d=Rt[p.f]||Rt.polos,v=p.sz*7.2;h.font=`${d[1]} ${v}px ${d[2]},sans-serif`;let E=p.x.split(`
`),N=g(...E.map(se=>h.measureText(se).width),20),G=v;return N>720*.9&&(G=v*720*.9/N,N=720*.9,h.font=`${d[1]} ${G}px ${d[2]},sans-serif`),{L:E,sz:G,w:N,h:G*1.08*E.length}}function Vt(h,p,d){for(let v of p.caps){if(d<v.a||d>=v.b||!v.x)continue;let E=an(h,v),N=d-v.a,G=v.b-d,se=1,ue=(v.r||0)*f/180,ye=0,ke=E.L,we=1;if(v.an=="pop"&&(se=r(N,0,.28)*(G<.12?G/.12:1)),v.an=="goyang"&&(ue+=c(d*14)*.05,se=r(N,0,.2)),v.an=="lompat"&&(ye=-m(c(d*7))*26),v.an=="denyut"&&(se=1+.09*c(d*11)),v.an=="pudar"&&(we=x(1,N*4,G*4)),v.an=="ketik"){let Ze=w(N*16);ke=E.L.map(Pe=>{let Ee=Pe.slice(0,g(0,Ze));return Ze-=Pe.length,Ee})}v.an=="getar"&&(ye=(a(w(d*30))-.5)*12,ue+=(a(w(d*30)+3)-.5)*.06),h.save(),h.globalAlpha=we,h.translate(v.px*720,v.py*720+ye),h.rotate(ue),h.scale(se,se),h.textAlign="center",h.textBaseline="middle",h.lineJoin="round";let Ae=E.sz*1.08,je=-(E.L.length-1)*Ae/2;v.gb&&(h.fillStyle=v.s,h.beginPath(),h.roundRect(-E.w/2-26,-E.h/2-10,E.w+52,E.h+20,x(38,E.h/2)),h.fill()),ke.forEach((Ze,Pe)=>{let Ee=je+Pe*Ae+E.sz*.05;!v.gb&&v.s&&(h.strokeStyle=v.s,h.lineWidth=E.sz*(v.f=="polos"?.16:v.f=="meme"?.14:.22),h.strokeText(Ze,0,Ee)),h.fillStyle=v.c,h.fillText(Ze,0,Ee)}),h.restore()}}function Mn(h){let p=Me.image,d=p.getContext("2d");if(d.clearRect(0,0,512,512),h){let v=h.naturalWidth||h.width,E=h.naturalHeight||h.height,N=g(512/v,512/E);d.drawImage(h,256-v*N/2,(512-E*N)/2,v*N,E*N)}else ht(d,512,512);Me.needsUpdate=!0,ft(),h&&D("foto",p,()=>{Me.needsUpdate=!0,ft()})}function Dt(h,p){if(!p.sh)return;let d=h.width,v=h.getContext("2d",{willReadFrequently:!0}),E=v.getImageData(0,0,d,d),N=E.data,G=new Uint8ClampedArray(N),se=p.sh,ue=p.k;for(let ye=0;ye<d;ye++)for(let ke=0;ke<d;ke++){let we=(ye*d+ke)*4;if(!G[we+3])continue;let Ae=ye?we-d*4:we,je=ye<d-1?we+d*4:we,Ze=ke?we-4:we,Pe=ke<d-1?we+4:we;for(let Ee=0;Ee<3;Ee++){let fe=G[we+Ee]*(1+4*se*.5)-(G[Ae+Ee]+G[je+Ee]+G[Ze+Ee]+G[Pe+Ee])*se*.5;N[we+Ee]=(fe-128)*ue+128+4}se>.6&&(N[we+3]=G[we+3]>120?255:0)}v.putImageData(E,0,0)}let dt=h=>{let p=B[h.mutu]||B.sedang,d=dt[p.px]||(dt[p.px]=document.createElement("canvas"));return d.width!=p.px&&(d.width=d.height=p.px),d},Hn=document.createElement("canvas");Hn.width=Hn.height=720;let H=h=>h.userData.foto||h.map===Me||h.map===bt?"foto":h.uniforms?.map?.value===xe.f1&&Ie.f1.foto?"f1":h.uniforms?.map?.value===xe.f2&&Ie.f2.foto?"f2":"";function $(h,p,d,v){let E={};for(let N in Ne){let G=Ne[N];G&&B[G].px>d.px&&(E[G]=E[G]||[]).push(N)}for(let N in E){let G=B[N].px,se=new Map,ue=!1;if(_.traverseVisible(ke=>{let we=ke.material;if(!we)return;let Ae=H(we),je=!!Ae&&E[N].includes(Ae);je&&(ue=!0,ke.renderOrder=g(ke.renderOrder,5)),se.has(we)||(se.set(we,[we.colorWrite,we.depthWrite]),we.colorWrite=je,!je&&we.transparent&&(we.depthWrite=!1))}),ue){ls(G);let ke=_.background,we=C.shadowMap.autoUpdate;_.background=null,C.shadowMap.autoUpdate=!1,C.setViewport(0,0,G,G),C.render(_,y),_.background=ke,C.shadowMap.autoUpdate=we}if(se.forEach((ke,we)=>{we.colorWrite=ke[0],we.depthWrite=ke[1]}),!ue)continue;let ye=Hn.getContext("2d");ye.setTransform(1,0,0,1,0,0),ye.globalCompositeOperation="source-over",ye.clearRect(0,0,720,720),ye.imageSmoothingQuality="high",ye.drawImage(C.domElement,0,Nn-G,G,G,0,0,720,720),ye.globalCompositeOperation="source-atop",he&&(ye.fillStyle=he,ye.fillRect(0,0,720,720)),le>0&&(ye.fillStyle=`rgba(255,255,255,${t(le)})`,ye.fillRect(0,0,720,720)),ye.globalCompositeOperation="destination-out",Vt(ye,h,x(h.dur-.001,w(p*d.fps+.001)/d.fps)),ye.globalCompositeOperation="source-over",v.drawImage(Hn,0,0,v.canvas.width,v.canvas.height)}}async function Z(h,p,d,v){let E=p.media?[]:Ve(h);E.length&&await Promise.all(E.map(_e)).catch(()=>{});let N=B[h.mutu]||B.sedang,G=v.getContext("2d"),se=h.bg=="bening"&&!p.media;if(N.px==720&&v.width==720){lt(h,p,d,G);return}let ue=dt(h);lt(h,p,d,ue.getContext("2d",{willReadFrequently:!0}));let ye=null;!p.media&&Object.values(Ne).some(we=>we&&B[we].px>N.px)&&(ye=document.createElement("canvas"),ye.width=ye.height=720,$(h,d,N,ye.getContext("2d"))),Dt(ue,N);let ke=ue;if(N.q&&!se){let we=await new Promise(Ae=>ue.toBlob(Ae,"image/jpeg",N.q));if(we)try{ke=await createImageBitmap(we)}catch{}}G.setTransform(1,0,0,1,0,0),G.clearRect(0,0,v.width,v.height),G.imageSmoothingEnabled=!0,G.imageSmoothingQuality="low",G.drawImage(ke,0,0,v.width,v.height),ke.close?.(),ye&&G.drawImage(ye,0,0,v.width,v.height)}return{get ver(){return $e},init:He,load:Ue,draw:lt,shot:Z,fotoQ:Ne,QS:B,FACES:Ie,EKS:Y,POLA:Ge,WARNA:Qe,norm:Ce,PEOPLE:be,setFace:re,faceTex:xe,out:z,S:720,SPEC:ct,ACC:et,BG:Dn,FONTS:Rt,capBox:an,setPhoto:Mn,setMedia:h=>oe=h,get media(){return oe},U:{clamp:t,lerp:i,E:s,B:r,H:a,on:o,WR:Ot}}})();var Tn=(()=>{let e=Object.fromEntries(`meong|Meong|Kucing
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
`).map(u=>{let[f,...m]=u.split("|");return[f,m]})),t=Object.fromEntries(`sax|Sax 80-an|Romantis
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
`).map(u=>{let[f,...m]=u.split("|");return[f,m]})),i={},s=new OfflineAudioContext(1,1,48e3),r=u=>i[u]=i[u]||fetch(u+".mp3").then(f=>{if(!f.ok)throw Error(u);return f.arrayBuffer()}).then(f=>new Promise((m,g)=>s.decodeAudioData(f,m,g))).catch(f=>{throw delete i[u],f}),a=u=>r("s/"+u),o=u=>r("m/"+u);async function c(u,f,m=u.dur){let g=u.sfx.filter(O=>e[O.s]&&O.t<m),x=await Promise.all(g.map(O=>a(O.s).catch(()=>null))),w=u.mus&&t[u.mus]&&u.musV>0?await o(u.mus).catch(()=>null):null,C=new OfflineAudioContext(2,Math.ceil(48e3*m),48e3),_=C.createDynamicsCompressor(),y=C.createGain();_.threshold.value=-10,_.ratio.value=10,_.attack.value=.003,_.release.value=.15,y.connect(_).connect(C.destination);let S=(O,B,z,K=1,k=0,b)=>{let X=C.createBufferSource(),q=C.createGain();X.buffer=O,X.playbackRate.value=K,q.gain.setValueAtTime(z,0),b&&(q.gain.setValueAtTime(z,Math.max(0,m-.45)),q.gain.linearRampToValueAtTime(0,m)),X.connect(q).connect(y),X.start(Math.max(0,B),k)};w&&S(w,0,u.musV*.62,1,0,1),g.forEach((O,B)=>x[B]&&S(x[B],O.t,(O.v??.85)*1,O.p||1));for(let O of u.clips||[]){let B=f[O.id];B&&O.t<m&&S(B,O.t,O.v??1,O.p||1,O.o||0)}let A=await C.startRendering(),L=0;for(let O=0;O<2;O++)for(let B of A.getChannelData(O)){let z=B<0?-B:B;z>L&&(L=z)}if(L>.001){let O=Math.min(2.4,.94/L);for(let B=0;B<2;B++){let z=A.getChannelData(B);for(let K=0;K<z.length;K++)z[K]*=O}}return A}return{SR:48e3,S:e,MU:t,sfx:a,mus:o,mix:c}})();var ai=(()=>{let{clamp:n,lerp:e,E:t,B:i,H:s,on:r}=Mt.U,{sin:a,cos:o,PI:c,abs:u,max:f,min:m,floor:g}=Math,x=(l,P,I="polos",W="hitam")=>({sp:l,col:P,acc:I,m:W}),w=(l,P,I,W,R,M=13,T={})=>({x:l,a:P,b:I,px:W,py:R,sz:M,f:"bulat",c:"#ffffff",s:"#c81e56",an:"pop",r:0,...T}),C={c:"#1d1420",s:"#ffffff"},_=(l,P,I)=>r(l,P,I)&&a(l*22)>-.2?"buka":"w",y=(l,P=8,I=.08)=>u(a(l*P))*I,S=[{id:"jepret",nm:"Nemu kamera",k:"Sayang",dur:9,bg:"putih",chars:[x("kucing","#17161a")],mus:"usil",musV:.45,foto:1,th:8.2,sfx:[["langkah",.9],["jreng",1.15],["langkah",1.9],["langkah",2.15],["langkah",2.4],["pop",2.75],["hmm",3.5],["jepret",5,1],["motor",5.5,.8],["swoosh",6.6],["kerlip",7.35],["meong",7.9]],caps:[],a(l,{A:P,place:I,hold:W,cam:R,fx:M,flash:T}){let U=P.p,ee=t(l,1.7,2.7),j=l>=2.7;if(U.x=e(.75,-.05,ee),U.lid=.55*(l<1?1:0),U.brow=.5,U.mouth=l>7.4?"w":"datar",U.blush=l>7.4?1:.35,l<1&&(U.lx=0),r(l,1,2.7)&&(U.lx=-1,U.ly=-.35,U.y=u(a(t(l,1.05,1.4)*c))*.22,U.hy=-.45,U.ear=-.1),r(l,1.7,2.7)&&(U.walk=l*16,U.ry=-.9*a(ee*c)),r(l,1.05,2)&&I("seru",[U.x,2.33+.03*a(l*20),0],[0,0,0],i(l,1.05,1.3)*1.05),!j)I("kamera",[-.95,.24,.35],[0,.5,0],.95);else{let ve=l>6.5?t(l,6.5,6.9):0;W(P,"kamera",[e(0,-.2,ve),e(.72,.62,ve)+.06*(1-i(l,2.7,3)),.82],[r(l,3.1,4.2)?.5*a((l-3.1)*2.85):0,r(l,3.1,4.2)?.7*a((l-3.1)*5.7):.05,-.06-.12*ve],.98),U.aL=[1.28,-.12+.12*ve],U.aR=[e(1.28,1.15,ve),e(-.12,.75,ve)],r(l,3,4.3)&&(U.hx=.28,U.ly=-1,U.lid=.35,U.hy=.25*a(l*3),I("titik",[U.x,2.5,.1],[0,0,0],i(l,3.05,3.3)*(1+.05*a(l*12))))}r(l,4.3,5.05)&&(U.ly=.1,U.mouth="gembung");let ne=l-5.02;ne>0&&T(1-ne/.42),r(l,5,5.3)&&(U.sq=.93);let ae=t(l,4.4,5);if(R({d:e(6.6,4.9,ae)-.25*t(l,6.8,8.5),ty:e(1.18,1.08,ae),x:e(0,.12,t(l,6.6,7)),yaw:e(0,-.12,ae)+.18*t(l,6.5,8)}),l>5.45){let ve=t(l,5.5,6.4),Te=t(l,6.55,7),Ie=e(.62,1.12,Te),Ge=W(P,"foto",[e(0,.88,Te),e(e(.56,.27,ve),1.02,Te),e(.98,.78,Te)],[0,-.12*Te,-.13*Te+(l>7?a((l-7)*22)*.09*f(0,1-(l-7)*1.6):0)],Ie);Ge.dev.opacity=1-t(l,7.1,7.7),r(l,5.5,6.4)&&(U.ly=-.8),l>6.6&&(U.lx=.7,U.hy=.15),l>7.6&&(U.lx=.1,U.hy=0,U.mouth="buka",U.hz=.07*a((l-7.6)*7),U.brow=0,M.kerlip(l,7,.85,1.05,1.1,1.1,1.1))}}},{id:"bunga",nm:"Buat kamu",k:"Sayang",dur:5,bg:"pink",chars:[x("beruang","#e2b07a","pita")],mus:"manis",musV:.5,th:3.2,sfx:[["langkah",.2],["langkah",.45],["langkah",.7],["swoosh",1.4],["ting",1.75],["celoteh",2,.8,"buat kamu"],["kerlip",3]],caps:[w("buat kamuuu",1.9,4.9,.5,.13,15)],a(l,{A:P,hold:I,cam:W,fx:R}){let M=P.p,T=t(l,0,1);M.z=e(-1.6,0,T),l<1&&(M.walk=l*17);let U=i(l,1.4,1.9),ee=l<1.4;M.keep=1,M.aL=ee?[-.9,.1]:[1.35*U,-.12],M.aR=ee?[-.9,.1]:[1.35*U,-.12],M.eye=l>2.2?"senang":"buka",M.mouth=l<1.4?"w":_(l,2,2.9)=="buka"?"buka":"senyum",M.blush=1.2,M.hz=.1*a(l*3.4),M.rz=.05*a(l*3.4),ee&&(M.lx=.7,M.ly=.4),ee||I(P,"buket",[0,.78+.02*a(l*5),.5+.42*U],[.28,a(l*2)*.3,.06],.35+.72*U),W({d:e(6.6,5.4,t(l,1.2,2.4)),ty:1.2,yaw:.2*a(l*1.1)}),R.hati(l,2,12,0,1.1,.1,{w:2.2,gap:.2})}},{id:"cium",nm:"Mwah!",k:"Sayang",dur:4,bg:"pink",chars:[x("kelinci","#fbf4f1","pita")],mus:"manis",musV:.45,th:2.05,sfx:[["swoosh",1],["kecup",1.75,1],["kerlip",2.1],["ting",2.6]],caps:[w("MWAH!",1.75,3.8,.5,.86,21,{f:"komik",an:"goyang",r:-6})],a(l,{A:P,cam:I,fx:W,put:R}){let M=P.p,T=t(l,.9,1.75)*(1-t(l,2.3,2.8));M.z=T*1.5,M.rx=.18*T,M.eye=r(l,1.2,2.5)?"merem":"senang",M.mouth=r(l,1,2.4)?"cium":"buka",M.aL=[.5+T*.6,.5],M.aR=[.5+T*.6,.5],M.blush=1.3,M.hz=.12*a(l*4)*(1-T),M.y=u(a(l*6))*.06*(1-T),I({d:6,ty:1.25-.22*T,yaw:.1*a(l*2)}),W.hati(l,1.8,20,0,1.1,1.2,{w:2.4,gap:.06,h:1.2})}},{id:"peluk",nm:"Pelukaaan",k:"Sayang",dur:5,bg:"taman",n:2,chars:[x("beruang","#a8693f","syal"),x("kelinci","#f7bfd0","bunga")],mus:"manis",musV:.5,th:3,sfx:[["langkah",.2],["langkah",.4],["langkah",.6],["langkah",.8],["langkah",1],["boing",1.45,1],["kerlip",1.8],["detak",2.4,.7]],caps:[w("kangen bgttt",1.8,4.9,.5,.12,14)],a(l,{A:P,B:I,cam:W,fx:R}){let M=t(l,0,1.4),T=t(l,1.25,1.5);[[P,-1],[I,1]].forEach(([U,ee])=>{let j=U.p;j.x=ee*e(2.3,.52,M),j.ry=-ee*e(1.2,1.05,T),l<1.4?(j.walk=l*20,j.mouth="buka",j.aL=[1.5,.3],j.aR=[1.5,.3],j.keep=1):(j.aL=[1.5,-.1],j.aR=[1.5,-.1],j.eye="senang",j.mouth="senyum",j.sq=1+.09*a((l-1.4)*14)*f(0,1-(l-1.4)*1.5),j.rz=.07*a(l*3),j.hz=-ee*.02),j.blush=1.2}),W({d:e(7.4,5.6,t(l,.8,2)),ty:1.15,yaw:e(-.25,.25,l/5)}),R.hati(l,1.5,18,0,1.5,.2,{w:1.4,gap:.14})}},{id:"kangen",nm:"Kangen kamu",k:"Sayang",dur:6,bg:"kamar",chars:[x("kucing","#f7f1e8","pita")],mus:"sedih",musV:.45,foto:1,th:3.4,sfx:[["hmm",.7],["hela",1.8],["meong",3.6],["detak",4.4,.7]],caps:[w("kangen...",.8,5.8,.5,.9,14,{an:"pudar"})],a(l,{A:P,hold:I,cam:W,fx:R}){let M=P.p,T=t(l,3.1,3.7);I(P,"bingkai",[0,e(.72,.66,T),e(.95,.72,T)],[-.12+.1*T,.1*a(l*1.5),.08*a(l*2.2)],e(.86,.86,T)),M.aL=[1.25,-.05+.1*T],M.aR=[1.25,-.05+.1*T],M.hx=.12,M.hz=.13*a(l*1.6),M.rz=.05*a(l*1.6),M.ly=-.8,M.eye=T>.5?"merem":"buka",M.mouth=T>.5?"w":"sedih",M.brow=-.8*(1-T),M.blush=1,W({d:e(6.2,5,t(l,.3,3.5)),ty:1.12,yaw:e(.25,-.1,l/6)}),R.hati(l,3.5,10,0,1.6,.4,{w:1.5,gap:.22})}},{id:"ciluk",nm:"Ciluk baa!",k:"Usil",dur:5,bg:"langit",chars:[x("beruang","#f3a9bd","polos")],mus:"usil",musV:.45,th:2.75,sfx:[["ketuk",.5],["ketuk",.75],["hmm",1.3],["boing",2.4,1],["ta-da",2.5,.8],["kerlip",3]],caps:[w("ciluk...",.5,2.2,.5,.13,13,C),w("BAAA!",2.45,4.8,.5,.12,22,{f:"komik",an:"goyang"})],a(l,{A:P,place:I,cam:W,fx:R}){let M=P.p,T=i(l,2.35,2.75),U=r(l,1,2.2)?t(l,1,1.3)*(1-t(l,1.9,2.2)):0;M.y=-1.5+U*.95+T*1.6,M.lx=r(l,1.35,1.65)?-1:r(l,1.65,1.9)?1:0,M.aL=T>.1?[.6,2.5]:[1.2,.1],M.aR=T>.1?[.6,2.5]:[1.2,.1],M.mouth=T>.1?"lebar":"datar",M.eye=T>.6?"senang":"buka",M.hz=T>.5?.1*a(l*7):0;let ee=r(l,.5,1)?.04*a(l*50):0;I("kardus",[ee,0,0],[0,ee,0],[1.25,1.2*(1+.12*a((l-2.35)*20)*f(0,1-(l-2.35)*2)*(l>2.35)),1.5]),W({d:6.6,ty:1.2,yaw:.22*a(l*1.2)}),l>2.4&&R.kertas(l,2.4,50,{y:1})}},{id:"ngakak",nm:"Ngakak guling",k:"Usil",dur:4,bg:"kuning",chars:[x("kapibara","#a9744a")],mus:"usil",musV:.4,th:2,sfx:[["tawa",.15,1],["gubrak",.95,.7],["tawa",1.3,1],["tawa",2.6,1]],caps:[w("WKWKWK",.2,3.9,.5,.13,19,{f:"komik",an:"getar"})],a(l,{A:P,cam:I,fx:W}){let R=P.p,M=i(l,.7,1.1);R.rz=1.45*M+(l>1?.13*a(l*13):0),R.y=.42*m(1,M)+(l>1?u(a(l*13))*.05:0),R.x=.75*M,R.hz=.1*a(l*26),R.eye="senang",R.mouth="lebar",R.aL=[1.2+.35*a(l*26),-.1],R.aR=[1.2+.35*o(l*26),-.1],l>1?(R.lL=.9*a(l*22),R.lR=-.9*a(l*22)):R.hx=-.3,W.air(l,{p:{...R,ry:0,x:-.15,y:-.5}},12),I({d:6,ty:e(1.1,.85,M),yaw:.15*a(l*2),roll:.03*a(l*6)})}},{id:"kaget",nm:"HAH?!",k:"Usil",dur:3.5,bg:"putih",chars:[x("kucing","#f0a24e")],mus:"",musV:.5,th:1.9,sfx:[["tik",.2],["tik",.55],["jeng",1.05,1],["meongkaget",1.15]],caps:[w("HAHH?!",1.1,3.4,.5,.88,21,{f:"komik",an:"getar"})],a(l,{A:P,cam:I,fx:W,flash:R}){let M=P.p;if(l<1.05)M.lx=a(l*5),M.mouth="w";else{let U=l-1.05;M.y=.55*f(0,a(m(1,U/.45)*c)),M.eye="kaget",M.mouth="o",M.aL=[.5,2.3+.1*a(l*40)],M.aR=[.5,2.3+.1*a(l*40)],M.ear=-.15,M.tail=.3,M.sq=U>.45?1+.16*a((U-.45)*22)*f(0,1-(U-.45)*2):1.1,W.gerak(l,0,1.3,-.8,22,"#e5345a"),U<.12&&R(.7-U*6)}let T=t(l,1.05,1.25)+.35*t(l,1.9,2);I({d:6.4-1.7*T,ty:1.2,shake:l>1.05?.1*f(0,1-(l-1.05)*.8):0,roll:l>1.9?-.12:0,yaw:0})}},{id:"zonk",nm:"Kado zonk",k:"Usil",dur:5,bg:"pink",chars:[x("bebek","#ffd84a","pesta")],mus:"usil",musV:.45,th:2.75,sfx:[["hmm",.5],["drum",1,.8],["boing",2.3,1],["gubrak",2.4,.9],["sedihtrompet",3.1,.9]],caps:[w("ZONK!",2.5,4.8,.5,.12,22,{f:"komik",an:"goyang"})],a(l,{A:P,place:I,cam:W,fx:R}){let M=P.p,T=t(l,2.2,2.32);M.x=.62,M.ry=-.35;let U=I("kado",[-.95,0,.35],[0,.3,0],r(l,1,2.2)?1+.03*a(l*40):1);if(U.tutup.position.set(-.1*T-(l>2.3?m(.9,(l-2.3)*1.6):0),.55+T*.5+(l>2.3?f(-1,(l-2.3)*3-(l-2.3)**2*7):0),0),U.tutup.rotation.z=T*1.2,l>2.25){let ee=i(l,2.25,2.5);I("tinju",[-.95+.35*ee,.4,.35],[0,0,-.75-.1*a(l*16)*f(0,1-(l-2.5))],1.35*ee)}if(l<2.35)M.aL=[1.1,.3],M.aR=[1.1,-.1],M.lx=-.8,M.ly=-.6,M.eye="bintang",M.mouth="buka",M.y=u(a(l*9))*.08;else{let ee=l-2.35;if(M.rz=-1.35*i(l,2.35,2.75),M.x=e(.62,.1,t(l,2.35,2.7)),M.y=.35,M.z=-.3,M.eye="silang",M.mouth="o",M.aL=[0,1.8],M.aR=[0,1.8],M.lL=.5*a(l*10)*f(0,1-ee),ee>.3)for(let j=0;j<4;j++){let ne=l*3+j*c/2;R.kerlip(l+j,1,M.x+1.05+o(ne)*.45,1+a(ne)*.15,.4,.05,.05)}}W({d:7,ty:1.1,yaw:.12*a(l),shake:r(l,2.3,2.7)?.09:0,x:.12})}},{id:"nangis",nm:"Nangis kejer",k:"Drama",dur:5,bg:"langit",chars:[x("kelinci","#c9a789")],mus:"sedih",musV:.5,th:2.6,sfx:[["nangis",.3,1],["nangis",1.9,1],["nangis",3.5,1]],caps:[w("huwaaaa",.4,4.8,.5,.13,17,{an:"getar",s:"#2c5fd0"})],a(l,{A:P,put:I,cam:W,fx:R}){let M=P.p;M.eye="merem",M.mouth="mewek",M.brow=-1,M.hx=-.22+.05*a(l*16),M.hz=.06*a(l*8),M.aL=[.2,.5+.3*a(l*16)],M.aR=[.2,.5-.3*a(l*16)],M.sq=1+.025*a(l*16),M.ear=.25,M.lL=1.3,M.lR=1.3,M.y=-.2,R.air(l,P,24);let T=.5+1.1*t(l,0,4.6);I("titik",0,0,.35,T*2,"#8fd2ff",0,0,0,.03),I("titik",.1,.006,.4,T*1.5,"#b4e3ff",0,0,0,.03),W({d:e(6.4,5.4,l/5),ty:.98,yaw:.12*a(l*1.3)})}},{id:"ngambek",nm:"Ngambek",k:"Drama",dur:6,bg:"putih",chars:[x("kucing","#8c8f98","pita")],mus:"usil",musV:.35,th:1.2,sfx:[["hmph",.4,1],["ketuk",.9],["ketuk",1.2],["swoosh",2],["hmm",3.6],["hmph",4.8,1]],caps:[w("au ah gelap",.5,2.1,.5,.13,14),w("...bujuk dong",3.6,5.9,.5,.13,13,{...C,an:"ketik"})],a(l,{A:P,place:I,cam:W,fx:R,hold:M}){let T=P.p,U=t(l,2,2.5),ee=r(l,3.4,4.7)?t(l,3.4,3.8)*(1-t(l,4.45,4.7)):0;T.ry=U*c*.94-ee*1.05,T.hy=ee*-1.2,T.lx=ee>.3?-1:0,T.aL=[1.15,-.55],T.aR=[1.15,-.55],T.brow=1,T.lid=.5,T.mouth=l<2?"gembung":"datar",T.blush=1.2,r(l,.8,1.5)&&(T.lR=f(0,a(l*20))*.5,T.sq=1-.04*f(0,-a(l*20))),T.tail=.6*a(l*7),(l<2||l>4.7)&&I("marah",[.72,2.15,.3],[0,0,.2],(1+.13*a(l*12))*(l<2?i(l,.3,.6):i(l,4.7,5))),r(l,.4,1.6)&&R.asap(l%.8,0,-.7,2,0,6,.7),W({d:6,ty:1.2,yaw:.1*a(l)+ee*-.35})}},{id:"maaf",nm:"Maafin aku",k:"Drama",dur:5,bg:"pink",chars:[x("panda","#fbfaf6")],mus:"sedih",musV:.45,papan:"MAAF YA",th:2.6,sfx:[["hela",.4],["celoteh",1.1,.8,"maaf ya sayang"],["hiks",2.8],["ting",3.8]],caps:[w("janji ga lagi",2.8,4.9,.5,.92,12,{an:"pudar"})],a(l,{A:P,hold:I,st:W,cam:R,fx:M}){let T=P.p,U=t(l,.2,.7);T.y=-.24*U,T.lL=-1.2*U,T.lR=-1.2*U,I(P,"papan",[0,.72+.03*a(l*3),.86],[-.08,.08*a(l*1.6),.05*a(l*2.3)],1.02).tulis(W.papan||"MAAF"),T.aL=[1.3,.12],T.aR=[1.3,.12],T.brow=-1,T.ly=.5,T.mouth="sedih",T.hz=.12*a(l*1.8),T.hx=.05,R({d:5.8,ty:1,yaw:.15*a(l*1.2)}),l>3.6&&M.hati(l,3.6,7,0,1.5,.2,{w:1.6})}},{id:"php",nm:"Nunggu balasan",k:"Drama",dur:6,bg:"kamar",chars:[x("kapibara","#c39466","headphone")],mus:"sedih",musV:.4,th:2.6,sfx:[["ketik",.3],["kirim",1.3],["tik",2],["tik",2.6],["tik",3.2],["tik",3.8],["hela",4.3]],caps:[w("dibaca doang...",1.6,5.9,.5,.9,13,{an:"ketik"})],a(l,{A:P,hold:I,cam:W,fx:R,place:M}){let T=P.p;I(P,"hp",[0,.72,.85],[-.35,c+.25*a(l*.8)-.55,0],.92),T.aL=[1.25,-.12],T.aR=[1.25,-.12+(l<1.3?.1*a(l*40):0)],T.hx=.2,T.ly=-1;let U=g(l*2)%4;T.lx=l>2?[-.3,0,.3,0][U]:0,T.mouth=l<1.5?"senyum":l<3.6?"datar":"sedih",T.brow=l>2?-.8:0,T.lid=l>2.4?.4:0,T.hz=l>4?.18*t(l,4,4.8):0,T.sq=1-.07*t(l,4.2,5),r(l,1.7,4.2)&&M("titik",[0,2.35,.1],[0,0,0],1+.08*a(l*10)),W({d:e(6,4.9,l/6),ty:1.15,yaw:e(-.35,.15,l/6)})}},{id:"cintaprtm",nm:"Klepek-klepek",k:"Sayang",dur:5,bg:"taman",chars:[x("katak","#79c255","mahkota")],mus:"manis",musV:.5,th:2.7,sfx:[["ribbit",.4],["jreng",1.05],["detak",1.4,1],["detak",2.1,1],["detak",2.8,1],["gubrak",3.9,.8]],caps:[w("meleleh akuuu",1.3,4.9,.5,.12,13)],a(l,{A:P,hold:I,cam:W,fx:R}){let M=P.p,T=f(0,a(l*8.97));l<1.05?(M.lx=-.5,M.hy=-.2):l<3.8?(M.eye="cinta",M.mouth="lebar",M.aL=[1.2,-.2],M.aR=[1.2,-.2],I(P,"hati",[0,.8,.55+.35*T],[0,.2*a(l*3),0],.42+.3*T),M.y=.05*T,M.sq=1+.04*T,M.hz=.08*a(l*4.5)):(M.eye="cinta",M.mouth="ombak",M.rx=-1.4*i(l,3.8,4.2),M.y=.3,M.lL=.6+.2*a(l*14),M.lR=.6-.2*a(l*14),M.aL=[0,1.3],M.aR=[0,1.3]),M.blush=1.4,W({d:e(6.2,5.4,t(l,1,2)),ty:1.1,yaw:.25*a(l*1.1)}),l>1.05&&R.hati(l,1.1,20,0,1.5,.2,{w:2.2,gap:.16})}},{id:"koplo",nm:"Joget koplo",k:"Joget",dur:6.4,bg:"panggung",chars:[x("kucing","#f0a24e","hitam")],mus:"koplo",musV:.9,th:2.3,sfx:[["tepuk",5.2,.7]],caps:[w("AWEEE TARIK SIS",3.2,6.3,.5,.9,12,{f:"komik",an:"denyut"})],a(l,{A:P,cam:I,fx:W,put:R}){let M=P.p,T=l*2.5*c,U=a(T),ee=g(l/1.6)%4;M.y=u(a(T))*.09,M.sq=1-.05*o(T*2),M.rz=.12*U,M.hz=-.18*U,M.x=.18*U,M.mouth="lebar",ee==0&&(M.aL=[1.6,1.1+.5*U],M.aR=[1.6,1.1-.5*U]),ee==1&&(M.aL=[.4,2.3+.4*U],M.aR=[1,.5],M.lR=.5*f(0,U)),ee==2&&(M.ry=l%1.6/1.6*c*2,M.aL=[.2,1.7],M.aR=[.2,1.7]),ee==3&&(M.aL=[1.3+.5*U,.2],M.aR=[1.3-.5*U,.2],M.lL=.5*f(0,-U),M.lR=.5*f(0,U)),W.not(l,0,1,.2,2.2,5),I({d:6-.25*u(U),ty:1.15,yaw:.35*a(l/6.4*c*2),roll:.04*U}),l>4.8&&W.kertas(l,4.8,60,{y:.4})}},{id:"jedag",nm:"Jedag-jedug foto",k:"Joget",dur:6,bg:"malam",chars:[x("panda","#fbfaf6","headphone")],mus:"jedag",musV:.95,foto:1,th:3.1,sfx:[["swoosh",2.8,.7]],caps:[w("CAKEP BGT",3,5.9,.5,.1,16,{f:"tebal",an:"denyut",c:"#ffe14a",s:"#1c1240"})],a(l,{A:P,hold:I,cam:W,fx:R,flash:M,tint:T}){let U=P.p,ee=l*2,j=ee%1,ne=g(ee),ae=Math.exp(-j*5);U.sq=1-.12*ae,U.hx=.18*ae,U.y=.12*a(m(1,j*1.4)*c);let ve=t(l,2.8,3.1);U.aL=[e(1.2,1.6,ve),e(.5,.5,ve)],U.aR=[e(1.2,1.6,ve),e(.5,.5,ve)],U.mouth=ne%2?"buka":"lebar",U.eye=ne%4==3?"senang":"buka",U.rz=(ne%2?1:-1)*.1*ae,l>2.8&&I(P,"bingkai",[0,.78,1],[0,(1-ve)*3+.12*a(l*4),(ne%2?1:-1)*.08*ae],e(.2,1.05,ve)*(1+.12*ae)),W({d:e(6.2,5,ve)-ae*.7,ty:1.2,roll:(ne%2?1:-1)*.1*ae,yaw:(ne%2?1:-1)*.2,shake:.06*ae}),M(ae*.3-.05);let Te=["255,60,130","60,140,255","255,210,60","130,90,255"][ne%4];T(`rgba(${Te},${.22*ae})`),l>2.9&&R.kerlip(l,9,0,1.2,1.2,2.8,2.2)}},{id:"nyanyi",nm:"Konser gitar",k:"Joget",dur:7,bg:"panggung",chars:[x("beruang","#a8693f","hitam")],mus:"akustik",musV:.85,th:3,sfx:[["celoteh",1,.7,"aku sayang kamu"],["celoteh",3.4,.7,"selamanya selamanya"],["tepuk",5.4,.8]],caps:[w("spesial buat kamu",.8,5.3,.5,.12,13)],a(l,{A:P,hold:I,place:W,cam:R,fx:M,put:T}){let U=P.p,ee=a(l*5);I(P,"gitar",[-.05,.62,.55],[-.1,0,-1.05+.03*ee],1),U.aL=[1+.3*a(l*20)*(a(l*5)>-.3),.05],U.aR=[1.15,.45+.07*a(l*2)],U.rz=.07*ee,U.hz=.12*a(l*2.5),U.y=u(ee)*.04,U.mouth=(r(l,1,2.8)||r(l,3.4,5.2))&&a(l*19)>-.3?"buka":"senyum",W("mik",[-.62,1.18,1],[.4,.6,-.7],1.1),W("bola",[1.05,2.35,-.6],[0,l*1.2,0],.8),M.not(l,0,1.1,.3,2.4,6),R({d:e(6.4,5.3,t(l,0,4)),ty:1.2,yaw:.38*a(l/7*c*2)}),l>5.3&&M.kertas(l,5.3,60,{y:.5})}},{id:"semangat",nm:"Semangat!",k:"Ucapan",dur:5,bg:"taman",chars:[x("kelinci","#ffe3a8","pita")],mus:"ceria",musV:.7,th:1.35,sfx:[["tepuk",.2,.6],["boing",1.2],["boing",2.2],["boing",3.2],["ta-da",4]],caps:[w("SEMANGAT!",.2,4.9,.5,.89,17,{f:"komik",an:"lompat"})],a(l,{A:P,hold:I,cam:W,fx:R}){let M=P.p,T=u(a(l*c)),U=a(l*c*4);M.y=T*.42,M.sq=1+.1*(T-.4);let ee=g(l)%2;M.aL=ee?[.3,2.5+.25*U]:[1.4,.5+.3*U],M.aR=ee?[.3,2.5-.25*U]:[1.4,.5-.3*U],M.eye="senang",M.mouth="lebar",M.lL=-.3*T,M.lR=.4*T;let j=(ne,ae)=>{let ve=t(ne[1],1,2),Te=.55+.33*ve,Ie=ne[0],Ge=ne[1];return[ae*(.31+.2*ve+a(Ge)*Te),.84-o(Ge)*o(Ie)*Te+.05,o(Ge)*a(Ie)*Te+.12]};I(P,"pompomL",j(M.aL,-1),[l*4,l*3,0],1.15),I(P,"pompomR",j(M.aR,1),[l*4,-l*3,0],1.15),W({d:6.6,ty:1.3,yaw:.22*a(l*1.3)}),R.kertas(l,.2,40,{jatuh:1})}},{id:"siap",nm:"Siap bos!",k:"Ucapan",dur:3.5,bg:"kuning",chars:[x("bebek","#ffd84a","helm")],mus:"ceria",musV:.5,th:1.6,sfx:[["langkah",.15],["langkah",.35],["langkah",.55],["kwek",.95,1],["ting",1.05,1]],caps:[w("SIAP BOS!",.95,3.4,.5,.12,18,{f:"komik"})],a(l,{A:P,cam:I,fx:W,put:R}){let M=P.p,T=t(l,0,.75);if(M.x=e(-2.4,0,T),l<.75)M.walk=l*24,M.ry=1.1;else{let U=i(l,.85,1.1);M.aR=[2.25*U,.5*U],M.aL=[0,.08],M.sq=1+.1*a((l-.85)*20)*f(0,1-(l-.85)*2)*(l>.85),M.mouth=r(l,.95,1.4)?"buka":"w",M.eye=r(l,1.5,2.3)?"kedip":"buka",M.hz=-.06*U}l>1&&R("bintang",.75,1.85,.5,.65*a(n((l-1)/.6)*c),"#fff",0,0,l*2),I({d:e(6.6,5.3,t(l,.8,1.2)),ty:1.2,yaw:.1*a(l*2)})}},{id:"makasih",nm:"Makasih ya",k:"Ucapan",dur:4.4,bg:"langit",chars:[x("panda","#fbfaf6","bunga")],mus:"manis",musV:.55,th:.8,sfx:[["ting",.3],["celoteh",.6,.8,"makasih yaa"],["swoosh",1.6,.5],["kerlip",2.8]],caps:[w("makasiii",.3,4.3,.5,.12,17)],a(l,{A:P,cam:I,fx:W}){let R=P.p,M=a(n((l-1.5)/1.2)*c);R.rx=.75*M,R.z=-.25*M,R.aL=[1.45,-.42],R.aR=[1.45,-.42],R.eye=r(l,1.4,2.8)?"merem":"senang",R.mouth=r(l,.6,1.5)&&a(l*22)>-.2?"buka":"senyum",R.hz=.1*a(l*5)*(1-M),R.blush=1.2,I({d:5.8,ty:1.15,yaw:.18*a(l*1.4)}),W.hati(l,2.6,12,0,1.4,.2,{w:2,gap:.1})}},{id:"ultah",nm:"Selamat ulang tahun",k:"Ucapan",dur:7,bg:"kamar",chars:[x("beruang","#f6ead9","pesta")],mus:"kotak",musV:.7,th:5.1,sfx:[["tepuk",1,.5],["hirup",3.2],["tiup",3.8,1],["ta-da",4.4],["terompet",4.7,.7],["tepuk",5,.8]],caps:[w("Selamat ultah!",4.4,6.9,.5,.11,14)],a(l,{A:P,place:I,cam:W,fx:R,put:M}){let T=P.p;if(T.z=-.55,I("kue",[0,0,.55],[0,.35*a(l*.7),0],.98).api.forEach((ee,j)=>{let ne=l<3.9+j*.06;ee.visible=ne,ee.scale.set(.8,1.6+.35*a(l*22+j*2)-(r(l,3.75,3.95)?.8:0),.8)}),I("balon",[-1.25,2.05+.06*a(l*1.6),-.6],[0,0,.05*a(l*1.3)],1),l<3){T.mouth="buka",T.hz=.13*a(l*5),T.rz=.05*a(l*5);let ee=u(a(l*10));T.aL=[1.4,-.5+.35*ee],T.aR=[1.4,-.5+.35*ee],T.eye=l>1.6?"senang":"buka"}else l<3.75?(T.hx=-.22*t(l,3,3.5),T.mouth="gembung",T.sq=1+.06*t(l,3,3.6)):l<4.3?(T.hx=.3,T.mouth="o2",T.eye="merem"):(T.y=u(a(l*8))*.14,T.aL=[.4,2.3],T.aR=[.4,2.3],T.eye="senang",T.mouth="lebar");r(l,3.95,4.7)&&R.asap(l,3.95,0,.78,.55,5,.4),l>4.35&&R.kertas(l,4.35,90,{y:.5}),W({d:e(6.5,5.6,t(l,2.8,3.8)),ty:1.12,yaw:e(-.28,.2,l/7)})}},{id:"taunbaru",nm:"Tahun Baru 2027",k:"Ucapan",dur:8,bg:"malam",chars:[x("kucing","#17161a","pesta")],mus:"pesta",musV:.7,baru:1,th:4.35,sfx:[["tik",.2],["tik",.9],["tik",1.6],["luncur",1.9],["ledak",2.45,1],["terompet",2.7,.9],["luncur",3.1],["ledak",3.65,.9],["ledak",4.3,.8],["terompet",4.7,.8],["ledak",5.1,.9],["tepuk",5.4,.6],["ledak",6.2,.9]],caps:[w("3",.1,.8,.5,.2,30,{f:"komik"}),w("2",.8,1.5,.5,.2,30,{f:"komik"}),w("1",1.5,2.3,.5,.2,30,{f:"komik"}),w("Selamat Tahun Baru!",2.7,7.9,.5,.92,11,{c:"#ffe58a",s:"#2b1458"})],a(l,{A:P,hold:I,place:W,cam:R,fx:M}){let T=P.p,U=l>2.4;T.y=U?u(a(l*6))*.12:0,T.aL=U?[.3,2.2+.25*a(l*12)]:[.1,.3],T.aR=[1.55,-.15],T.eye=U&&a(l*1.6)>0?"senang":"buka",T.lx=U?0:.5*a(l*4),T.ly=U?.4:0;let ee=r(l,2.7,3.5)||r(l,4.7,5.5);T.mouth=ee?"o2":U?"lebar":"w",T.hx=U?-.08:0,I(P,"terompet",[.05,ee?.98:.75,ee?.98:.8],[ee?-.15:.15,.15,0],ee?.95+.04*a(l*60):.85),U&&W("angka",[0,2.72,-1],[0,.1*a(l*2),0],.72*i(l,2.4,2.9)*(1+.03*a(l*8))),[[2.45,-1.3,3,"#ff4f7f"],[3.65,1.35,2.8,"#4fc3ff"],[4.3,-.7,3.6,"#ffd23f"],[5.1,1.2,3.5,"#7dffa8"],[6.2,-1.35,2.7,"#c78cff"],[6.7,.9,3.1,"#ff8a3d"]].forEach(([j,ne,ae,ve])=>M.api(l,j,ne,ae,-2.6,ve,1.05)),U&&M.kertas(l,2.5,70,{jatuh:1}),R({d:e(6,7.6,t(l,2,2.7)),ty:e(1.2,1.62,t(l,2,2.7)),y:.1,yaw:.2*a(l/8*c*2),shake:r(l,2.45,2.8)?.06:0})}},{id:"tidur",nm:"Met bobo",k:"Harian",dur:6,bg:"kamar",chars:[x("kapibara","#a9744a")],mus:"nina",musV:.6,th:3,sfx:[["ngorok",.8,.7],["ngorok",2.9,.7],["ngorok",5,.6]],caps:[w("met boboo",.4,5.9,.5,.12,15,{an:"pudar",s:"#4753c9"})],a(l,{A:P,place:I,cam:W,fx:R,tint:M,put:T}){let U=P.p,ee=a(l*c*2/2.1);U.rx=-1.25,U.y=.22,U.z=.6,U.hx=.5,U.eye="merem",U.mouth=ee>0?"o2":"w",U.brow=0,I("bantal",[0,.18,-.72],[.3,0,0],[1.6,1.2,1.2]),I("selimut",[0,.02,.42],[0,0,0],[1.08,1.32+.08*ee,1.05]);let j=.12+.12*f(0,ee);T("air",.17,.86,.08,j,"#cfeaff",0,0,-.6),R.z(l,.45,1.25,-.4),M("rgba(38,30,110,.27)"),W({d:5,ty:.72,y:2.3,yaw:.3*a(l/6*c*2),tz:-.1})}},{id:"mie",nm:"Makan mie",k:"Harian",dur:5,bg:"dapur",chars:[x("panda","#fde3ea")],mus:"usil",musV:.4,th:1.7,sfx:[["slurp",1.1,1],["kunyah",2.2],["slurp",3.1,1],["ting",4.2]],caps:[w("nyam nyam",2.1,4.9,.5,.11,14)],a(l,{A:P,place:I,hold:W,cam:R,fx:M,put:T}){let U=P.p,ee=l%2,j=t(ee,.5,1)*(1-t(ee,1.6,1.95));U.z=-.3,I("meja",[0,-.12,.5],[0,0,0],[1.05,1,.9]),I("mangkuk",[0,.76,.55],[0,.2,0],.98),I("sumpit",[.22,e(.98,1.2,j),e(.6,.52,j)],[-.5,.2,-.55],[.95,e(1,.95,j),.95]),U.aR=[1.25+.35*j,-.1],U.aL=[1.1,.1],U.hx=.12+.1*j,U.ly=-.7,U.mouth=j>.4?"o2":l>2?a(l*18)>0?"gembung":"w":"buka",U.eye=j>.8||l>4?"senang":"buka",U.blush=1.2;for(let ne=0;ne<6;ne++){let ae=(l*.6+ne/6)%1;T("uap",(s(ne)-.5)*.5+a(ae*5+ne)*.06,.95+ae*.8,.8,.15*a(ae*c),"#fff")}R({d:5.2,ty:1.15,y:.55,yaw:.22*a(l*1.25)})}},{id:"boba",nm:"Jajan boba",k:"Harian",dur:5,bg:"pink",chars:[x("bebek","#ffb0c4","bunga")],mus:"ceria",musV:.5,th:3.1,sfx:[["kocok",.3],["tusuk",1.1],["slurp",1.8,1],["ahh",3],["kerlip",3.2]],caps:[w("jajan duluuu",3,4.9,.5,.12,14)],a(l,{A:P,hold:I,cam:W,fx:R}){let M=P.p,T=t(l,1.4,1.8)*(1-t(l,2.8,3.05)),U=r(l,.2,1)?a(l*40)*.09:0;I(P,"boba",[0,.62+.12*T+U,.86],[-.06,.3*a(l*2),U*.6],1.05),M.aL=[1.25+U,-.1],M.aR=[1.25+U,-.1],M.hx=.13*T,M.eye=l>3?"bintang":T>.5?"merem":"buka",M.ly=-.5,M.mouth=l>3?"buka":"w",M.sq=1-.04*T*a(l*16),M.y=l>3?u(a(l*7))*.13:0,M.blush=1.2,W({d:e(6,5.1,t(l,1,2)),ty:1.12,yaw:.22*a(l*1.2)}),l>3&&R.kerlip(l,12,0,1.4,.5,2.4,2)}},{id:"pagi",nm:"Selamat pagi",k:"Harian",dur:5,bg:"dapur",chars:[x("kucing","#d9b48a","bulat")],mus:"santai",musV:.6,th:3.4,sfx:[["nguap",.3,1],["tuang",1.8,.6],["ahh",3],["meong",3.7]],caps:[w("pagiii",2.8,4.9,.5,.12,17)],a(l,{A:P,hold:I,cam:W,fx:R,put:M}){let T=P.p;if(l<1.7){let U=a(n(l/1.6)*c);T.aL=[.2,.3+2.3*U],T.aR=[.2,.3+2.3*U],T.eye="merem",T.mouth="o",T.hx=-.2*U,T.sq=1+.09*U}else{let U=t(l,2.4,2.8)*(1-t(l,3.1,3.3));I(P,"kopi",[0,.66+.17*U,.88],[-.35*U,-.3,0],1.1*i(l,1.7,2)),T.aL=[1.3,-.12],T.aR=[1.3,-.12],T.eye=l>3.2?"senang":"buka",T.lid=l<2.4?.6:0,T.mouth=l>3.2?"buka":"w",T.hz=l>3.2?.1*a(l*6):0;for(let ee=0;ee<5;ee++){let j=(l*.7+ee/5)%1;M("uap",a(j*6+ee)*.05,.85+j*.6,1.05,.12*a(j*c),"#fff")}}W({d:e(6.4,5.3,t(l,1.5,3)),ty:1.2,yaw:e(-.25,.2,l/5)})}},{id:"lembur",nm:"Lembur tugas",k:"Harian",dur:5,bg:"kamar",chars:[x("dino","#5fbf9a","headphone")],mus:"tegang",musV:.55,th:2.6,sfx:[["ketik",.2,1],["ketik",1.2,1],["ketik",2.2,1],["alarm",3.2,.7],["gubrak",4.2,1]],caps:[w("DEADLINE!!",.3,4,.5,.12,15,{f:"komik",an:"getar"}),w("udah lah...",4.1,5,.5,.12,14,C)],a(l,{A:P,place:I,cam:W,fx:R,tint:M}){let T=P.p,U=t(l,4.05,4.25);T.z=-.35,I("meja",[0,-.1,.45],[0,0,0],1),I("laptop",[0,.62,.5],[0,c,0],.82),I("kopi",[.72,.72,.35],[0,.4,0],.75);let ee=a(l*46);T.aL=[1.3+.17*ee*(1-U),.05],T.aR=[1.3-.17*ee*(1-U),.05],T.hx=.1+.55*U,T.y=-.02-.12*U,T.eye=U>.5?"silang":l>2.4?"kaget":"buka",T.ly=-.7,T.lx=.4*a(l*9),T.mouth=U>.5?"ombak":"gigi",T.hz=.04*a(l*30)*(1-U),r(l,1.5,4.1)&&R.asap(l%.7,0,.5*a(g(l/.7)*2),1.95,0,6,.8,"#ddd"),r(l,3.1,4.1)&&M(`rgba(255,20,40,${.16+.14*a(l*18)})`),W({d:5.4,ty:1.1,y:.5,yaw:.3*a(l*1.1),shake:r(l,4.15,4.5)?.08:r(l,3,4.1)?.03:0})}},{id:"gajian",nm:"Hujan duit",k:"Harian",dur:5,bg:"kuning",chars:[x("kapibara","#7d5236","hitam")],mus:"santai",musV:.75,th:2.6,sfx:[["koin",.3,1],["koin",.9],["koin",1.5],["koin",2.4],["koin",3.3],["ta-da",.6]],caps:[w("GAJIAN COY",.4,4.9,.5,.9,17,{f:"komik",an:"denyut"})],a(l,{A:P,cam:I,fx:W}){let R=P.p,M=a(l*6.3);R.rz=.1*M,R.hz=-.12*M,R.y=u(M)*.07,R.aL=[.4,2.1+.3*M],R.aR=[.4,2.1-.3*M],R.mouth="lebar",R.ry=.25*M,W.uang(l,0,70),I({d:5.9,ty:1.2,y:e(-.4,.5,l/5),yaw:.3*a(l*1.25)})}},{id:"hujan",nm:"Sepayung berdua",k:"Sayang",dur:6,bg:"langit",n:2,chars:[x("katak","#79c255"),x("bebek","#fffaf0","syal")],mus:"santai",musV:.55,th:3.2,sfx:[["hujan",0,.7],["petir",.5,.6],["ribbit",2.3],["kwek",3.2,.7],["detak",4.4,.7]],caps:[w("berdua aja",2.4,5.9,.5,.92,13)],a(l,{A:P,B:I,place:W,cam:R,fx:M,tint:T}){let U=t(l,.7,2),ee=P.p,j=I.p;j.x=.52,j.ry=-.2,ee.x=e(-2.6,-.5,U),l<2?(ee.walk=l*15,ee.ry=.9*(1-t(l,1.8,2.1)),ee.keep=1,j.sq=1-.02*a(l*40),j.brow=-1,j.eye=l<1.6?"merem":"buka",j.mouth="sedih"):(ee.eye="senang",j.eye=l>2.6?"cinta":"buka",ee.mouth="senyum",j.hz=.12*t(l,2.4,3),ee.hz=-.12*t(l,2.4,3)),ee.aR=[1.35,.25],ee.aL=[.3,.3],W("payung",[ee.x+.45,2.72+.03*a(l*4),.12],[.05,l*.12,-.04],1.38),M.hujan(l,150),T(r(l,.5,.58)||r(l,.66,.72)?"rgba(255,255,255,.6)":"rgba(50,70,130,.18)"),R({d:7.4,ty:1.45,yaw:.2*a(l*1.05)}),l>2.6&&M.hati(l,2.6,10,0,1.4,.5,{w:.8,gap:.3})}},{id:"dadah",nm:"Dadaah",k:"Ucapan",dur:5,bg:"bukit",chars:[x("dino","#f59a86","syal")],mus:"santai",musV:.6,th:1.2,sfx:[["celoteh",.3,.8,"dadah"],["langkah",2.4],["langkah",2.7],["langkah",3],["langkah",3.3],["langkah",3.6],["langkah",3.9]],caps:[w("dadaaah",.3,4.9,.5,.12,17)],a(l,{A:P,cam:I,fx:W}){let R=P.p,M=t(l,2,2.4),T=t(l,2.2,5);R.aR=[.3,2.4+.45*a(l*13)],R.eye=l<2?"senang":"buka",R.mouth=r(l,.3,1.6)?"buka":"w",R.ry=M*c*.93,R.z=-T*3.1,R.x=.5*T,l>2.3&&(R.walk=l*12,R.keep=1,R.hy=r(l,3.2,4.2)?-.9*a((l-3.2)*c):0),I({d:6,ty:1.15,yaw:.15*a(l*1.2)})}},{id:"goyang",nm:"Goyang gemoy",dur:6.4,n:1,th:1.15,a(l,{A:P,cam:I,fx:W}){let R=P.p,M=l*1.87*c,T=a(M),U=g(l/1.6)%4;R.x=.12*T,R.rz=.15*T,R.hz=-.2*T,R.sq=1-.07*u(o(M)),R.y=u(T)*.05,(U==1||U==3)&&(R.ry=c*t(l%1.6,0,.3)*(1-t(l%1.6,1.3,1.6))),R.aL=U==2?[.3,2.1+.4*T]:[.9,.5+.3*T],R.aR=U==2?[.3,2.1-.4*T]:[.9,.5-.3*T],R.mouth=U==2?"lebar":"senyum",R.eye=U==2?"senang":"buka",R.lL=.4*f(0,T),R.lR=.4*f(0,-T),I({d:5.7,ty:1.05,yaw:0})}},{id:"mental",nm:"Mental-mental",dur:4.8,n:1,th:.95,a(l,{A:P,place:I,cam:W}){let R=P.p,M=.8,T=l%M/M,U=4*T*(1-T),ee=g(l/M);I("bantalan",[0,-.02-.05*f(0,1-U*6),-0],[0,0,0],[1,1-.5*f(0,1-U*5),1]),R.y=.2+U*1.15,R.sq=U<.18?.68+U*1.8:1+.12*(1-u(T-.5)*2),R.rz=ee%3==2?-T*c*2:.08*a(l*5),ee%3==2&&(R.x=a(R.rz),R.y+=1-o(R.rz)),R.aL=[.2,1.2+U],R.aR=[.2,1.2+U],R.mouth=U>.5?"lebar":"w",R.eye=U>.5?"senang":"buka",R.lL=.4*U,R.lR=.4*U,W({d:7.2,ty:1.6,yaw:0})}},{id:"cubit",nm:"Cubit pipi",dur:5,n:1,th:1.9,a(l,{A:P,place:I,cam:W}){let R=P.p,M=t(l,.5,.9)*(1-t(l,3.7,3.85)),T=M*(.75+.25*a(l*9)),U=P.gm*.1+.66+.3*T;R.hw=1+.42*T+(l>3.75?.14*a((l-3.75)*26)*f(0,1-(l-3.75)*1.2):0);let ee=l<.5?1-t(l,0,.5):t(l,3.8,4.3);I("jariL",[U-.06+ee*1.6,1.18,.46],[0,-.2,0],1.35),I("jariR",[-U+.06-ee*1.6,1.18,.46],[0,.2,0],1.35),R.mouth=M>.5?"datar":l>3.9?"sedih":"w",R.brow=M>.5?-.8:l>3.9?.6:0,R.eye=r(l,2.4,3.2)?"senang":"buka",R.aL=[.3+.4*M*u(a(l*12)),.5],R.aR=[.3+.4*M*u(o(l*12)),.5],R.hz=.06*a(l*7)*M,W({d:4.9,ty:1.22,yaw:0})}},{id:"gelinding",nm:"Gelinding",dur:5,n:1,th:2.55,a(l,{A:P,cam:I,fx:W}){let R=P.p,M=l/5,T=e(-3,3,M),U=-(T+3)*1.55;R.rz=U,R.x=T-a(U)*-.95,R.y=1.2-o(U)*.95+.04*u(a(l*9)),R.aL=[.4,1.5],R.aR=[.4,1.5],R.lL=.3,R.lR=.3,R.mouth="datar",R.blink=0,I({d:6.6,ty:1.05,yaw:0})}},{id:"lari",nm:"Lari nyamperin",dur:4.5,n:1,th:2.5,a(l,{A:P,cam:I,fx:W}){let R=P.p,M=l<2.9?t(l,-.8,3.4):1,T=l>2.9;if(R.z=e(-11,3.35,m(1,l/2.9)**1.25),R.x=(1-m(1,l/2.9))*.7*a(l*4),!T)R.walk=l*21,R.keep=1,R.aL=[.4,1.5+.5*a(l*21)],R.aR=[.4,1.5-.5*a(l*21)],R.mouth="lebar";else{let U=l-2.9;R.sq=1+.16*a(U*20)*f(0,1-U*1.6),R.hw=1+.22*f(0,1-U*4),R.mouth="cium",R.eye=U<.7?"merem":"senang",R.aL=[1.3,.7],R.aR=[1.3,.7]}I({d:7.1,ty:e(1,1.18,t(l,1.5,2.9)),yaw:0,shake:T?.07*f(0,1-(l-2.9)*3):0}),T&&W.hati(l,3,10,0,1.2,3.5,{w:1.4,gap:.09,h:.7})}},{id:"ngemil",nm:"Ngemil terus",dur:5,n:1,th:1.5,a(l,{A:P,hold:I,cam:W,put:R}){let M=P.p,T=l%1.25,U=t(T,.15,.45)*(1-t(T,.75,.95)),ee=T>.45&&T<1.15;if(I(P,"donat",[.02,e(.62,.98,U),e(.95,.86,U)],[0,0,g(l/1.25)*.7],1.25*(1-.12*(g(l/1.25)%4))),M.aL=[1.25+.3*U,-.1],M.aR=[1.25+.3*U,-.1],M.hx=.08*U,M.mouth=U>.5?"lebar":ee&&a(l*24)>0?"gembung":"w",M.eye=ee?"senang":"buka",M.hw=1+(ee?.05*u(a(l*24)):0),M.ly=-.6*(1-U),T>.5)for(let j=0;j<7;j++){let ne=T-.5;R("kertas",(s(j)-.5)*.5*(1+ne),.95-ne*ne*2.2+ne*(.5+s(j+3)*.5),1,.4,"#d99a55",ne*7+j,ne*5,j)}W({d:5.2,ty:1.1,yaw:0})}},{id:"dompet",nm:"Isi dompet",foto:1,dur:6,n:1,th:4.2,a(l,{A:P,hold:I,cam:W}){let R=P.p,M=t(l,1.5,2.1),T=t(l,2.4,3),U=I(P,"dompet",[0,e(.68,.86,T),e(.62,.95,T)],[-.1,0,.03*a(l*3)],e(1.15,1.75,T));U.tutup.rotation.x=M*2.7,R.aL=[1.25+.25*T,-.05],R.aR=[1.25+.25*T,-.05+.25*a(n((l-1.4)/.7)*c)],R.ly=l<2.4?-.9:0,R.hx=l<2.4?.2:-.05,R.hz=l>3?.12*a((l-3)*5):0,R.lx=l>4.4?.8*a(l*3):0,R.eye=l>3&&l<4.4?"senang":"buka",R.mouth=l>3?"senyum":"datar",W({d:e(6.2,5,T),ty:1.2,yaw:0})}},{id:"tunjukhp",nm:"Nih calon aku",foto:1,dur:6,n:1,th:3.8,a(l,{A:P,hold:I,cam:W}){let R=P.p,M=t(l,2,2.35),T=r(l,.6,1.8)?.12*a(l*30):0;I(P,"hpfoto",[e(0,.42,M),e(.72,1,M),.95],[e(-.3,0,M),c*(1-M),e(0,-.08,M)],e(1,1.75,M)),R.aL=[1.2+T*(1-M),e(0,.1,M)],R.aR=[e(1.2,1.5,M),e(-.05,.3,M)],R.ly=l<2?-1:0,R.hx=l<2?.2:0,R.lx=l>2.6?.7:0,R.x=-.35*M,R.eye=r(l,3.4,4.6)?"senang":"buka",R.mouth=l<2?"datar":l>3.3?"lebar":"w",R.hz=l>3.3?.1*a(l*9):0,R.brow=l<2?.5:0,W({d:e(6,5.7,M),ty:1.2,yaw:0})}},{id:"kaosfoto",nm:"Kaos muka dia",foto:1,dur:6.4,n:1,th:2.2,a(l,{A:P,hold:I,cam:W,put:R}){let M=P.p,T=l*2.2*c,U=a(T),ee=g(l/1.6)%4;I(P,"kaosfoto",[0,.59,P.org?-.06:.02],[0,0,0],[1.02+.44*P.gm*(P.org?.45:1),1.02+.04*P.gm,1.02+.4*P.gm*(P.org?.45:1)]),M.rz=.13*U,M.x=.14*U,M.y=u(U)*.06,M.hz=-.16*U,M.aL=ee%2?[.3,2.2+.3*U]:[.2,.95+.3*U],M.aR=ee%2?[.3,2.2-.3*U]:[.2,.95-.3*U],M.lL=.5*f(0,U),M.lR=.5*f(0,-U),M.mouth="datar",M.ry=ee==2?a(l%1.6/1.6*c*2)*.5:0,W({d:e(6.2,4.6,t(l,3.2,3.4)*(1-t(l,4.8,5))),ty:e(1.1,.85,t(l,3.2,3.4)*(1-t(l,4.8,5))),yaw:0})}},{id:"spanduk",nm:"Milik saya",foto:1,dur:5.5,n:1,th:3.6,a(l,{A:P,place:I,cam:W}){let R=P.p,M=i(l,.9,1.35);I("spanduk",[0,e(5,2.02,M),-.75],[0,0,.02*a((l-1.3)*9)*f(0,1-(l-1.3)*.5)*(l>1.3)],1.12),R.y=0,R.s=.78,R.x=.78,R.z=.4,l<.9?(R.ly=1,R.hx=-.15):l<1.7?(R.eye="kaget",R.mouth="o",R.aL=[.2,1.4],R.aR=[.2,1.4]):(R.aL=[.3,2.35+.1*a(l*16)],R.aR=[1.15,-.5],R.mouth="senyum",R.brow=.7,R.hz=.05*a(l*5)),W({d:6.5,ty:1.35,yaw:0,shake:r(l,1.15,1.5)?.1:0})}},{id:"lukis",nm:"Lukisan mahakarya",foto:1,dur:7,n:1,th:5.4,a(l,{A:P,place:I,hold:W,cam:R}){let M=P.p,T=t(l,3.6,4.1);if(I("kanvas",[e(.72,.62,T),0,e(.2,.35,T)],[0,e(-2.35,-.12,T),0],e(1,1.12,T)),M.x=e(-.62,-.72,T),M.ry=e(.75,.1,T),l<3.6){let U=a(l*11);M.aR=[1.55+.22*U,.35+.2*o(l*7)],W(P,"kuas",[.55+.1*o(l*7),1.12+.16*U,.62],[-1.1,0,-.5],1),M.lx=.6,M.brow=.5,M.mouth="gembung",M.hz=.07*a(l*2.5),M.aL=[.6,.6]}else W(P,"kuas",[-.5,.62,.4],[-.6,0,.4],1),M.aL=[.7,.4],M.aR=[.25,1.5],M.mouth="lebar",M.eye=l>4.8?"senang":"buka",M.y=u(a(l*7))*.07*(l>4.6);R({d:6.3,ty:1.12,yaw:0,x:0})}},{id:"buronan",nm:"Dicari! Pencuri hati",foto:1,dur:6.5,n:1,th:4.8,a(l,{A:P,place:I,hold:W,cam:R}){let M=P.p,T=t(l,3.6,4.3),U=r(l,.6,3)?f(0,a(l*9.4)):0;I("poster",[.6,1.42,-.35],[0,0,-.03+.02*U],1.32),M.x=-.62,M.z=.2,l<3.2?(M.ry=.9,M.aR=[1.5+.9*U,.35],W(P,"palu",[.5,.98+.42*U,.62-.1*U],[-.3-1.1*(1-U)+.4,0,-.3],1),M.lx=.4,M.brow=.8,M.mouth="gigi"):(M.ry=e(.9,0,t(l,3.2,3.5)),M.aR=[1.15,-.45],M.aL=[1.15,-.45],M.mouth="datar",M.lid=.6,M.brow=.8,M.lx=.5*a(l*1.5)),R({d:e(6.5,5.2,T),x:e(0,.12,T),ty:1.25,yaw:0,shake:U>.95?.04:0})}},{id:"tv",nm:"Nonton kamu doang",foto:1,dur:6.5,n:1,th:4.6,a(l,{A:P,place:I,cam:W,fx:R}){let M=P.p,T=l>1.4,U=I("tv",[.48,0,-.1],[0,-.22,0],1.22);U.semut.visible=!T||r(l,1.75,1.85),U.semut.material.map.offset.set(s(g(l*20)),s(g(l*20)+7)),M.x=-.82,M.z=.35,M.ry=e(1.05,.5,t(l,2.6,3)),M.lL=1.35,M.lR=1.35,M.y=-.22,M.lx=.8,T?l<2.6?(M.eye="kaget",M.mouth="o"):(M.eye="cinta",M.mouth="lebar",M.aL=[1.3,-.2],M.aR=[1.3,-.1],M.hz=.1*a(l*5)):(M.lid=.6,M.mouth="datar",M.aR=[.9+.5*f(0,a(l*18)),.5]),W({d:e(6.4,5.8,t(l,2,4)),ty:1,yaw:0,x:-.02}),l>2.8&&R.hati(l,2.8,8,-.7,1.6,.3,{w:.8,gap:.4})}},{id:"guling",nm:"Bobo sama guling",foto:1,dur:6,n:1,th:3,a(l,{A:P,place:I,cam:W,fx:R}){let M=P.p,T=a(l*3);M.rz=1.5,M.x=.55,M.y=.46,M.z=0,M.ry=0,M.aL=[1.25,-.3],M.aR=[1.35,-.2],M.lL=.7,M.lR=.5,M.eye=l<1?"buka":"merem",M.lid=l<1?.8:0,M.mouth=T>.3&&l>1?"o2":"senyum",M.sq=1+.025*T,M.hx=.12,I("guling",[.72,.42,.6],[0,0,1.52+.03*T],.86),I("bantal",[-1.05,.16,-.1],[0,0,0],[1.35,1.2,1.1]),R.z(l,-.9,1.25,.2),W({d:6,ty:.85,yaw:0,y:.5})}},{id:"jalan",nm:"Foto jalan kaki",foto:1,dur:5.5,n:0,th:3,a(l,{place:P,cam:I,fx:W}){let R=t(l,0,2.2),M=l*13,T=l<2.2,U=r(l,2.3,3.1)?u(a((l-2.3)*c/.4))*.35:0,ee=e(-3,0,R),j=P("fotokaki",[ee,(T?u(a(M))*.06:0)+U,0],[0,T?.35:l>3.2?.1*a(l*4):0,(T?.07*a(M):0)+(l>3.2?.09*a(l*8):0)],1.12);j.kk.forEach((ne,ae)=>ne.rotation.x=T?(ae?1:-1)*a(M)*.8:0),j.tt.forEach((ne,ae)=>{let ve=ae?1:-1;ne.rotation.z=ve*(l>3.2?2.2+.35*a(l*16):.35),ne.rotation.x=T?-ve*a(M)*.7:0}),I({d:6.2,ty:1.05,yaw:0}),l>3.2&&W.hati(l,3.2,8,0,1.5,.3,{w:2.2,gap:.22})}},{id:"balonfoto",nm:"Jangan pergi",foto:1,dur:6.5,n:1,th:2.6,a(l,{A:P,place:I,cam:W}){let R=P.p,M=t(l,1.6,6.4);if(I("balonfoto",[e(.45,.75,M)+.06*a(l*2),e(1.05,3.6,M),.25],[0,.12*a(l*1.7),.06*a(l*1.9)],1.1),R.x=-.5,R.ly=e(.2,1,t(l,1.6,2.4)),R.lx=.7,R.hx=-.22*t(l,1.6,2.4),R.hz=-.12,l<1.5)R.aR=[.6,1.5],R.mouth="senyum";else if(l<4.4){let T=u(a((l-1.5)*5.4));R.y=T*.42,R.aL=[.3,2.5],R.aR=[.3,2.4],R.mouth="mewek",R.brow=-1}else{let T=t(l,4.4,4.8);R.lL=1.35*T,R.lR=1.35*T,R.y=-.22*T,R.hx=.3*T,R.hz=0,R.ly=-1,R.mouth="sedih",R.brow=-1,R.sq=.95}W({d:7,ty:1.45,yaw:0})}},{id:"figura",nm:"Mandangin foto kamu",foto:1,dur:6.5,n:1,th:3.4,a(l,{A:P,place:I,cam:W}){let R=P.p,M=t(l,1,4);I("bingkai",[.55,1.62,-.6],[0,0,.025*a(l*1.4)],1.45),R.x=-.62,R.z=.35,R.ry=e(.55,.75,M),R.hx=-.12,R.hz=.13*a(l*1.1),R.lx=.6,R.ly=.5,R.aL=[1.4,-.35],R.aR=[1.5,-.3],R.mouth=l>2.4?"sedih":"datar",R.brow=-.9,R.lid=.4,R.sq=1-.05*t(l,3,3.5),W({d:e(6.6,5.8,M),ty:1.25,yaw:0})}},{id:"dansa",nm:"Dansa berdua",muka:2,dur:7,n:2,th:2.1,a(l,{A:P,B:I,cam:W,fx:R}){let M=l*1.35,T=a(l*5.6);[[P,0],[I,c]].forEach(([U,ee])=>{let j=U.p,ne=M+ee;j.x=o(ne)*.6,j.z=a(ne)*.6,j.ry=-ne-c/2+0,j.ry=Math.atan2(-o(ne),-a(ne)),j.aL=[1.45,.1],j.aR=[1.45,.45],j.y=u(T)*.06,j.rz=.05*T,j.hz=.08*T,j.mouth="senyum",j.eye=l>3.5?"merem":"buka"}),W({d:e(6.6,5.6,t(l,2,5)),ty:1.15,yaw:0}),R.hati(l,2,12,0,1.8,0,{w:2.6,gap:.4})}},{id:"nikah",nm:"Saaah!",muka:2,dur:7,n:2,th:4.6,a(l,{A:P,B:I,place:W,cam:R,fx:M}){let T=t(l,0,2.2),U=l>3.4;W("gerbang",[0,0,-.8],[0,0,0],1.15),[[P,-1],[I,1]].forEach(([ee,j])=>{let ne=ee.p;ne.x=j*e(1.9,.56,T),l<2.2?(ne.walk=l*9,ne.ry=-j*.9):ne.ry=-j*e(.9,U?.12:.75,t(l,2.2,U?3.5:2.5)),ne.mouth=U?"lebar":"datar",ne.eye=U&&l>4.4?"senang":"buka",ne.lx=U?0:-j*.8,ne.aL=j<0?[.2,U?2.3+.2*a(l*14):.2]:[.9,.1],ne.aR=j>0?[.2,U?2.3+.2*a(l*14):.2]:[.9,.1],U&&(ne.y=u(a(l*7+j))*.08)}),R({d:e(7,6.2,t(l,2.4,3.6)),ty:1.3,yaw:0}),U&&M.kertas(l,3.4,90,{y:1.2})}},{id:"muter",nm:"Muter terus",muka:1,dur:5,n:1,th:.6,a(l,{A:P,cam:I}){let W=P.p,R=l<1?l*l*4:4+(l-1)*(l<3.2,9);W.ry=l<4.2?R*c*.5:Math.round((4+3.2*9)*.5/2)*2*c,W.aL=[0,1.65],W.aR=[0,1.65],W.mouth=l>4.2?"ombak":"datar",W.eye=l>4.2?"silang":"buka",W.rz=l>4.2?.2*a(l*7):0,W.blink=0,I({d:e(6.4,4.3,t(l,1,3.6)),ty:e(1.1,1.25,t(l,1,3.6)),yaw:0,shake:.05*t(l,2,3.5)})}},{id:"zoommuka",nm:"Zoom muka pelan",muka:1,dur:5,n:1,th:3.6,a(l,{A:P,cam:I}){let W=P.p,R=t(l,.4,4.4);W.blink=0,W.mouth="datar",W.eye=l>4.5?"kaget":"buka",W.hz=.02*a(l*20)*R,I({d:e(6.6,1.95,R*R),ty:e(1.1,1.3,R),y:0,yaw:0,tz:.2})}},{id:"media",nm:"Foto/video sendiri",k:"Punyaku",media:1,dur:5,bg:"putih",chars:[x("kucing","#17161a")],mus:"usil",musV:.5,th:0,sfx:[["ting",.3]],caps:[w("tulis di sini",.3,4.9,.5,.88,14)],a(){}}],A=x("polos","","polos"),L=(l,P="tabby",I="polos",W)=>x(l,W||Mt.SPEC[l].cols[0]||"",I,P),O=(l,P="polos",I={})=>({...L("polos",l,P),...I}),B=(l,P)=>({...l,e:P}),z=(l,P,I,W,R,M=9)=>w(l,P,I,W,R,M,{f:"polos",c:"#111111",s:"",an:"diam"}),K=(l,P,I,W=.9,R=13,M="diam")=>w(l,P,I,.5,W,R,{f:"meme",c:"#ffffff",s:"#000000",an:M}),k={goyang:[[O("babi")],"tuba",1,"babi.3 babilucu3.3 babi24.9",[]],mental:[[O("babi","polos",{g:1.3})],"gemoy",1,"kuika0 kuika.8 kuika1.6 kuika2.4 kuika3.2 kuika4 babilucu2",[]],cubit:[[O("babi","polos",{e:"melas"})],"gemoy",.85,"babilucu.9 babi31.9 tonjok3.8 babi4.2",[]],gelinding:[[O("babi","polos",{g:1.4})],"tuba",.9,"babilucu.6 babi22 babilucu3.6",[]],lari:[[O("anjing")],"cancan",.9,"langkah.2 langkah.6 langkah1 langkah1.4 langkah1.8 langkah2.2 langkah2.6 boom2.85 kecup3.1 guk3.6",[]],ngemil:[[O("hamster")],"tuba",.85,"seruput2.4 seruput21.65 seruput22.9 seruput24.15",[]],jepret:[[O("hitam")],"sax",.85,"jeng1.05 pop?meong4@2.6 klik4.4 jepret5 motor5.45 wus6.6 meong7.7",[]],bunga:[[O("babi","pita")],"drakor",.85,"wus1.4 cling1.8",[z(`buat kamu
yg paling
cantik`,2,5,.81,.17,6.4)]],cium:[[O("babi")],"baper",.8,"wus1 kecup1.72 kecup1.95 babilucu2.5",[]],peluk:[[L("beruang","f1"),L("kelinci","f2")],"canon",.85,"wus.8 tonjok1.4 kecup2",[z(`kangen
bgt woi`,1.7,5,.5,.09,8)]],kangen:[[B(O("hamster"),"melas")],"gymno",.9,"napas1.8 kecup3.5",[]],ciluk:[[O("pocong")],"entertainer",.7,"ketok.4 derit1 boom2.35 jeng2.4",[]],ngakak:[[O("monyet")],"",.6,"tawa3.1 tawa4.9 gubrak.95 tawatupai3",[]],kaget:[[O("ayam")],"",.6,"tiktok0 boom1.05 ayam1.3",[]],zonk:[[O("bebek","pesta")],"entertainer",.6,"drumroll.7 tonjok2.35 gubrak2.6 trombon2.75",[K("ZONK",2.6,5,.14,18)]],nangis:[[B(O("babi"),"melas")],"biola",0,"nangis.2 babi42.6 nangis22.9 biolasedih1.4",[]],ngambek:[[B(O("abu"),"julid")],"",.5,"napas.4 ketok.8 jangkrik2.2 meong43.7",[z("dah lah",2.3,3.6,.5,.12,9),z("bujuk kek",4,6,.5,.12,9)]],maaf:[[B(O("anjing"),"melas")],"swanlake",.85,"guk22.6 napas3.6",[]],php:[[O("emot","headphone")],"moonlight",.9,"ngetik.2 klik1.4 tiktok2 napas4.4",[z(`2 jam
bls "oh"`,1.7,6,.82,.14,8)]],koplo:[[O("ayam","hitam")],"koplo",1,"",[]],jedag:[[O("katak","hitam")],"dj",1,"wus2.8",[]],nyanyi:[[L("jas","f1","hitam")],"jiwang",1,"penonton5.2",[]],siap:[[O("kapibara","helmproyek")],"",.5,"langkah.2 langkah.5 tok.95",[K("SIAP NDAN",1,3.5)]],ultah:[[L("kaos","f1","pesta","#e43c3c")],"ultah",1,"tepuk4.5 penonton4.8 wus3.8",[]],taunbaru:[[O("hitam","pesta")],"auld",.9,"kembangapi2.4 kembangapi4.6 penonton2.7 meong6.6",[K("3",.1,.8,.2,26),K("2",.8,1.5,.2,26),K("1",1.5,2.3,.2,26)]],tidur:[[O("kapibara")],"gymno",.7,"ngorok.6 ngorok2.7 ngorok4.6",[]],mie:[[O("babi")],"keroncong",.8,"seruput1 seruput23 babilucu4.2",[]],gajian:[[O("sapi","hitam")],"koplo",1,"penonton.3",[K("GAJIAN",.3,5)]],dadah:[[O("alien")],"cancan",.8,"pesawat1.8 siul.3",[z(`dah ya
w cabut`,.3,2.2,.8,.16,8)]],pagi:[[B(O("koala","bulat"),"ngantuk")],"bossa",.9,"tuang1.5 seruput2.5 napas.4",[]],lembur:[[B(O("panda","headphone"),"panik")],"raja",1,"ngetik.1 ngetik1.5 ngetik2.7 alarm3 tonjok4.15",[]],dompet:[[O("hitam")],"sax",.9,"derit1.5 malaikat2.3",[K("INI PACAR GW",2.6,6,.93,11)]],tunjukhp:[[O("monyet")],"drakor",.85,"ngetik.4 wus2 malaikat2.4 tawa3.6",[z(`mah, ini
calonku`,2.5,6,.2,.14,8)]],kaosfoto:[[L("kaos","babi","hitam")],"koplo",1,"",[]],spanduk:[[O("harimau","hitam")],"nikahan",0,"wus.8 boom1.2 klakson2 klakson2.7 penonton2.4",[]],lukis:[[O("kapibara","peci")],"habanera",.9,"jeng4 tepuk4.5",[]],buronan:[[O("rakun")],"raja",.8,"ketok.6 ketok1.8 jengjeng3.7",[]],tv:[[O("hamster")],"drakor",.85,"klik.3 klik.6 klik1.4 boom1.75 detak2.7",[]],guling:[[O("anjing")],"angsa",.85,"guk2.3 ngorok2 ngorok4",[z(`met bobo
sayang`,.6,6,.76,.14,8)]],jalan:[[],"entertainer",.85,"langkah.2 langkah.7 langkah1.2 langkah1.7 meong2.3 cling3.2",[z(`paket
buat kamu`,3,5.5,.5,.09,8)]],balonfoto:[[B(O("babi"),"melas")],"swanlake",.95,"wus1.5 babilucu1.8 babi22.7 babi33.6 nangis24.7",[]],figura:[[B(O("pocong"),"melas")],"moonlight",.95,"jangkrik.5 napas3.4",[z(`lg apa ya
dia skrg`,2.2,6.5,.24,.12,7.5)]],dansa:[[L("jas","f1"),L("gaun","f2")],"danube",1,"",[]],nikah:[[L("jas","f1","peci"),L("gaun","f2")],"nikahan",.95,"lonceng.1 penonton3.4 tepuk4",[K("SAH!",3.4,7,.13,18)]],muter:[[O("kentang")],"dj",1,"gubrak4.2",[]],zoommuka:[[O("hitam")],"moonlight",.8,"boom4.45",[]]},b=Object.keys(Tn.S).sort((l,P)=>P.length-l.length),X={Gemoy:["goyang","mental","cubit","gelinding","lari","ngemil"],"Pakai foto":["jepret","dompet","tunjukhp","tv","spanduk","kaosfoto","jalan","buronan","lukis","guling","balonfoto","figura","kangen","jedag"],"Pakai wajah":["bunga","peluk","nikah","dansa","nyanyi","ultah","zoommuka","muter"],Reaksi:["kaget","ngakak","nangis","ngambek","cium","ciluk","zonk","maaf","siap"],Harian:["koplo","php","tidur","mie","pagi","lembur","gajian","dadah","taunbaru"]},q=[];for(let l in X)for(let P of X[l]){let I=S.find(R=>R.id==P),W=k[P];I.k=l,I.chars=W[0].length?W[0]:[O("hitam")],I.mus=W[1]=="biola"?"":W[1],I.musV=W[2],I.sfx=W[3].split(" ").filter(Boolean).map(R=>{R=R.split("?").pop();let M=b.find(T=>R.startsWith(T)&&/^@?\d*\.?\d+$/.test(R.slice(T.length)));return[M,+R.slice(M.length).replace("@",""),.85]}),I.caps=W[4],I.bg=["taunbaru"].includes(P)?"malam":["nyanyi"].includes(P)?"panggung":"putih",I.muka==null&&l=="Pakai wajah"&&(I.muka=I.n||1),q.push(I)}let ce=S.find(l=>l.id=="media");return ce.mus="",ce.sfx=[],ce.caps=[K("tulis di sini",0,5)],q.push(ce),q})();var $l=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},Q=(n,e,t)=>($l(n,e,"read from private field"),t?t.call(n):e.get(n)),xt=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},fn=(n,e,t,i)=>($l(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),n1=(n,e,t,i)=>({set _(s){fn(n,e,s,t)},get _(){return Q(n,e,i)}}),St=(n,e,t)=>($l(n,e,"access private method"),t),wt=new Uint8Array(8),hi=new DataView(wt.buffer),un=n=>[(n%256+256)%256],Ut=n=>(hi.setUint16(0,n,!1),[wt[0],wt[1]]),i1=n=>(hi.setInt16(0,n,!1),[wt[0],wt[1]]),ou=n=>(hi.setUint32(0,n,!1),[wt[1],wt[2],wt[3]]),Ye=n=>(hi.setUint32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),s1=n=>(hi.setInt32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),os=n=>(hi.setUint32(0,Math.floor(n/2**32),!1),hi.setUint32(4,n,!1),[wt[0],wt[1],wt[2],wt[3],wt[4],wt[5],wt[6],wt[7]]),Yl=n=>(hi.setInt16(0,2**8*n,!1),[wt[0],wt[1]]),li=n=>(hi.setInt32(0,2**16*n,!1),[wt[0],wt[1],wt[2],wt[3]]),Ol=n=>(hi.setInt32(0,2**30*n,!1),[wt[0],wt[1],wt[2],wt[3]]),ei=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},ja=n=>n&&n[n.length-1],jl=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},ci=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},lu=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},cu=lu(0),hu=n=>[li(n[0]),li(n[1]),Ol(n[2]),li(n[3]),li(n[4]),Ol(n[5]),li(n[6]),li(n[7]),Ol(n[8])],Tr=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Tr):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Tr(t)])),$s=n=>n>=0&&n<2**32,sn=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),zt=(n,e,t,i,s)=>sn(n,[un(e),ou(t),i??[]],s),r1=n=>{let e=512;return n.fragmented?sn("ftyp",[ei("iso5"),Ye(e),ei("iso5"),ei("iso6"),ei("mp41")]):sn("ftyp",[ei("isom"),Ye(e),ei("isom"),n.holdsAvc?ei("avc1"):[],ei("mp41")])},Fl=n=>({type:"mdat",largeSize:n}),a1=n=>({type:"free",size:n}),Ha=(n,e,t=!1)=>sn("moov",null,[o1(e,n),...n.map(i=>l1(i,e)),t?D1(n):null]),o1=(n,e)=>{let t=ci(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=jl(a.samples);return o.presentationTimestamp+o.duration})),Vl),i=Math.max(...e.map(a=>a.id))+1,s=!$s(n)||!$s(t),r=s?os:Ye;return zt("mvhd",+s,0,[r(n),r(n),Ye(Vl),r(t),li(1),Yl(1),Array(10).fill(0),hu(cu),Array(24).fill(0),Ye(i)])},l1=(n,e)=>sn("trak",null,[c1(n,e),h1(n,e)]),c1=(n,e)=>{let t=jl(n.samples),i=ci(t?t.presentationTimestamp+t.duration:0,Vl),s=!$s(e)||!$s(i),r=s?os:Ye,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?lu(n.info.rotation):n.info.rotation:a=cu,zt("tkhd",+s,3,[r(e),r(e),Ye(n.id),Ye(0),r(i),Array(8).fill(0),Ut(0),Ut(0),Yl(n.info.type==="audio"?1:0),Ut(0),hu(a),li(n.info.type==="video"?n.info.width:0),li(n.info.type==="video"?n.info.height:0)])},h1=(n,e)=>sn("mdia",null,[u1(n,e),f1(n.info.type==="video"?"vide":"soun"),d1(n)]),u1=(n,e)=>{let t=jl(n.samples),i=ci(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!$s(e)||!$s(i),r=s?os:Ye;return zt("mdhd",+s,0,[r(e),r(e),Ye(n.timescale),r(i),Ut(21956),Ut(0)])},f1=n=>zt("hdlr",0,0,[ei("mhlr"),ei(n),Ye(0),Ye(0),Ye(0),ei("mp4-muxer-hdlr",!0)]),d1=n=>sn("minf",null,[n.info.type==="video"?p1():m1(),g1(),x1(n)]),p1=()=>zt("vmhd",0,1,[Ut(0),Ut(0),Ut(0),Ut(0)]),m1=()=>zt("smhd",0,0,[Ut(0),Ut(0)]),g1=()=>sn("dinf",null,[y1()]),y1=()=>zt("dref",0,0,[Ye(1)],[_1()]),_1=()=>zt("url ",0,1),x1=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return sn("stbl",null,[v1(n),R1(n),P1(n),L1(n),k1(n),I1(n),e?U1(n):null])},v1=n=>zt("stsd",0,0,[Ye(1)],[n.info.type==="video"?b1(X1[n.info.codec],n):E1($1[n.info.codec],n)]),b1=(n,e)=>sn(n,[Array(6).fill(0),Ut(1),Ut(0),Ut(0),Array(12).fill(0),Ut(e.info.width),Ut(e.info.height),Ye(4718592),Ye(4718592),Ye(0),Ut(1),Array(32).fill(0),Ut(24),i1(65535)],[q1[e.info.codec](e)]),M1=n=>n.info.decoderConfig&&sn("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),S1=n=>n.info.decoderConfig&&sn("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),w1=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return zt("vpcC",1,0,[un(i),un(s),un(o),un(2),un(2),un(2),Ut(0)])},T1=()=>{let t=(1<<7)+1;return sn("av1C",[t,0,0,0])},E1=(n,e)=>sn(n,[Array(6).fill(0),Ut(1),Ut(0),Ut(0),Ye(0),Ut(e.info.numberOfChannels),Ut(16),Ut(0),Ut(0),li(e.info.sampleRate)],[Y1[e.info.codec](e)]),A1=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return zt("esds",0,0,[Ye(58753152),un(32+e.byteLength),Ut(1),un(0),Ye(75530368),un(18+e.byteLength),un(64),un(21),ou(0),Ye(130071),Ye(130071),Ye(92307584),un(e.byteLength),...e,Ye(109084800),un(1),un(2)])},C1=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),t=s.getInt16(14,!0)}return sn("dOps",[un(0),un(n.info.numberOfChannels),Ut(e),Ye(n.info.sampleRate),Yl(t),un(0)])},R1=n=>zt("stts",0,0,[Ye(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[Ye(e.sampleCount),Ye(e.sampleDelta)])]),P1=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return zt("stss",0,0,[Ye(e.length),e.map(([t])=>Ye(t+1))])},L1=n=>zt("stsc",0,0,[Ye(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[Ye(e.firstChunk),Ye(e.samplesPerChunk),Ye(1)])]),k1=n=>zt("stsz",0,0,[Ye(0),Ye(n.samples.length),n.samples.map(e=>Ye(e.size))]),I1=n=>n.finalizedChunks.length>0&&ja(n.finalizedChunks).offset>=2**32?zt("co64",0,0,[Ye(n.finalizedChunks.length),n.finalizedChunks.map(e=>os(e.offset))]):zt("stco",0,0,[Ye(n.finalizedChunks.length),n.finalizedChunks.map(e=>Ye(e.offset))]),U1=n=>zt("ctts",0,0,[Ye(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[Ye(e.sampleCount),Ye(e.sampleCompositionTimeOffset)])]),D1=n=>sn("mvex",null,n.map(N1)),N1=n=>zt("trex",0,0,[Ye(n.id),Ye(1),Ye(0),Ye(0),Ye(0)]),au=(n,e)=>sn("moof",null,[O1(n),...e.map(F1)]),O1=n=>zt("mfhd",0,0,[Ye(n)]),uu=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},F1=n=>sn("traf",null,[B1(n),z1(n),V1(n)]),B1=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:uu(t)};return zt("tfhd",0,e,[Ye(n.id),Ye(i.duration),Ye(i.size),Ye(i.flags)])},z1=n=>zt("tfdt",1,0,[os(ci(n.currentChunk.startTimestamp,n.timescale))]),V1=n=>{let e=n.currentChunk.samples.map(C=>C.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(C=>C.size),i=n.currentChunk.samples.map(uu),s=n.currentChunk.samples.map(C=>ci(C.presentationTimestamp-C.decodeTimestamp,n.timescale)),r=new Set(e),a=new Set(t),o=new Set(i),c=new Set(s),u=o.size===2&&i[0]!==i[1],f=r.size>1,m=a.size>1,g=!u&&o.size>1,x=c.size>1||[...c].some(C=>C!==0),w=0;return w|=1,w|=4*+u,w|=256*+f,w|=512*+m,w|=1024*+g,w|=2048*+x,zt("trun",1,w,[Ye(n.currentChunk.samples.length),Ye(n.currentChunk.offset-n.currentChunk.moofOffset||0),u?Ye(i[0]):[],n.currentChunk.samples.map((C,_)=>[f?Ye(e[_]):[],m?Ye(t[_]):[],g?Ye(i[_]):[],x?s1(s[_]):[]])])},G1=n=>sn("mfra",null,[...n.map(H1),W1()]),H1=(n,e)=>zt("tfra",1,0,[Ye(n.id),Ye(63),Ye(n.finalizedChunks.length),n.finalizedChunks.map(i=>[os(ci(i.startTimestamp,n.timescale)),os(i.moofOffset),Ye(e+1),Ye(1),Ye(1)])]),W1=()=>zt("mfro",0,0,[Ye(0)]),X1={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},q1={avc:M1,hevc:S1,vp9:w1,av1:T1},$1={aac:"mp4a",opus:"Opus"},Y1={aac:A1,opus:C1};var no=class{},Zl=class extends no{constructor(){super(...arguments),this.buffer=null}},fu=class extends no{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer.")}},j1=class extends no{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},ns,Ws,Jl=class{constructor(){this.pos=0,xt(this,ns,new Uint8Array(8)),xt(this,Ws,new DataView(Q(this,ns).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){Q(this,Ws).setUint32(0,n,!1),this.write(Q(this,ns).subarray(0,4))}writeU64(n){Q(this,Ws).setUint32(0,Math.floor(n/2**32),!1),Q(this,Ws).setUint32(4,n,!1),this.write(Q(this,ns).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)Q(this,Ws).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(Q(this,ns));n.length%8!==0&&this.write(Q(this,ns).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};ns=new WeakMap;Ws=new WeakMap;var Wa,as,Rr,wr,Xa,Bl,Z1=class extends Jl{constructor(n){super(),xt(this,Xa),xt(this,Wa,void 0),xt(this,as,new ArrayBuffer(2**16)),xt(this,Rr,new Uint8Array(Q(this,as))),xt(this,wr,0),fn(this,Wa,n)}write(n){St(this,Xa,Bl).call(this,this.pos+n.byteLength),Q(this,Rr).set(n,this.pos),this.pos+=n.byteLength,fn(this,wr,Math.max(Q(this,wr),this.pos))}finalize(){St(this,Xa,Bl).call(this,this.pos),Q(this,Wa).buffer=Q(this,as).slice(0,Math.max(Q(this,wr),this.pos))}};Wa=new WeakMap;as=new WeakMap;Rr=new WeakMap;wr=new WeakMap;Xa=new WeakSet;Bl=function(n){let e=Q(this,as).byteLength;for(;e<n;)e*=2;if(e===Q(this,as).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(Q(this,Rr),0),fn(this,as,t),fn(this,Rr,i)};var qa,is,du=class extends Jl{constructor(n){super(),xt(this,qa,void 0),xt(this,is,[]),fn(this,qa,n)}write(n){Q(this,is).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(Q(this,is).length===0)return;let n=[],e=[...Q(this,is)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],s=e[t];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of Q(this,is))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);Q(this,qa).options.onData?.(t.data,t.start)}Q(this,is).length=0}finalize(){}};qa=new WeakMap;is=new WeakMap;var J1=2**24,K1=2,Za,ti,Un,Ja,zl,Kl,pu,Ql,mu,Er,Ka,gu=class extends Jl{constructor(n){if(super(),xt(this,Ja),xt(this,Kl),xt(this,Ql),xt(this,Er),xt(this,Za,void 0),xt(this,ti,void 0),xt(this,Un,[]),fn(this,Za,n),fn(this,ti,n.options?.chunkSize??J1),!Number.isInteger(Q(this,ti))||Q(this,ti)<2**10)throw new Error("Invalid StreamTarget options: chunkSize must be an integer not smaller than 1024.")}write(n){St(this,Ja,zl).call(this,n,this.pos),St(this,Er,Ka).call(this),this.pos+=n.byteLength}finalize(){St(this,Er,Ka).call(this,!0)}};Za=new WeakMap;ti=new WeakMap;Un=new WeakMap;Ja=new WeakSet;zl=function(n,e){let t=Q(this,Un).findIndex(o=>o.start<=e&&e<o.start+Q(this,ti));t===-1&&(t=St(this,Ql,mu).call(this,e));let i=Q(this,Un)[t],s=e-i.start,r=n.subarray(0,Math.min(Q(this,ti)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(St(this,Kl,pu).call(this,i,a),i.written[0].start===0&&i.written[0].end===Q(this,ti)&&(i.shouldFlush=!0),Q(this,Un).length>K1){for(let o=0;o<Q(this,Un).length-1;o++)Q(this,Un)[o].shouldFlush=!0;St(this,Er,Ka).call(this)}r.byteLength<n.byteLength&&St(this,Ja,zl).call(this,n.subarray(r.byteLength),e+r.byteLength)};Kl=new WeakSet;pu=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Ql=new WeakSet;mu=function(n){let t={start:Math.floor(n/Q(this,ti))*Q(this,ti),data:new Uint8Array(Q(this,ti)),written:[],shouldFlush:!1};return Q(this,Un).push(t),Q(this,Un).sort((i,s)=>i.start-s.start),Q(this,Un).indexOf(t)};Er=new WeakSet;Ka=function(n=!1){for(let e=0;e<Q(this,Un).length;e++){let t=Q(this,Un)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)Q(this,Za).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);Q(this,Un).splice(e--,1)}}};var Q1=class extends gu{constructor(n){super(new fu({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunkSize:n.options?.chunkSize}))}},Vl=1e3,ey=["avc","hevc","vp9","av1"],ty=["aac","opus"],ny=2082844800,iy=["strict","offset","cross-track-offset"],rt,gt,Qa,In,gn,hn,Xs,qs,ec,ss,rs,Ar,Gl,yu,Hl,_u,tc,xu,Wl,vu,nc,bu,$a,Xl,oi,Ti,ic,Mu,Cr,eo,to,sc,Ys,Pr,Ya,ql,Su=class{constructor(n){if(xt(this,Gl),xt(this,Hl),xt(this,tc),xt(this,Wl),xt(this,nc),xt(this,$a),xt(this,oi),xt(this,ic),xt(this,Cr),xt(this,to),xt(this,Ys),xt(this,Ya),xt(this,rt,void 0),xt(this,gt,void 0),xt(this,Qa,void 0),xt(this,In,void 0),xt(this,gn,null),xt(this,hn,null),xt(this,Xs,Math.floor(Date.now()/1e3)+ny),xt(this,qs,[]),xt(this,ec,1),xt(this,ss,[]),xt(this,rs,[]),xt(this,Ar,!1),St(this,Gl,yu).call(this,n),n.video=Tr(n.video),n.audio=Tr(n.audio),n.fastStart=Tr(n.fastStart),this.target=n.target,fn(this,rt,{firstTimestampBehavior:"strict",...n}),n.target instanceof Zl)fn(this,gt,new Z1(n.target));else if(n.target instanceof fu)fn(this,gt,n.target.options?.chunked?new gu(n.target):new du(n.target));else if(n.target instanceof j1)fn(this,gt,new Q1(n.target));else throw new Error(`Invalid target: ${n.target}`);St(this,Wl,vu).call(this),St(this,Hl,_u).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(St(this,Ya,ql).call(this),!Q(this,rt).video)throw new Error("No video track declared.");if(typeof Q(this,rt).fastStart=="object"&&Q(this,gn).samples.length===Q(this,rt).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${Q(this,rt).fastStart.expectedVideoChunks}).`);let a=St(this,$a,Xl).call(this,Q(this,gn),n,e,t,i,s,r);if(Q(this,rt).fastStart==="fragmented"&&Q(this,hn)){for(;Q(this,rs).length>0&&Q(this,rs)[0].decodeTimestamp<=a.decodeTimestamp;){let o=Q(this,rs).shift();St(this,oi,Ti).call(this,Q(this,hn),o)}a.decodeTimestamp<=Q(this,hn).lastDecodeTimestamp?St(this,oi,Ti).call(this,Q(this,gn),a):Q(this,ss).push(a)}else St(this,oi,Ti).call(this,Q(this,gn),a)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(St(this,Ya,ql).call(this),!Q(this,rt).audio)throw new Error("No audio track declared.");if(typeof Q(this,rt).fastStart=="object"&&Q(this,hn).samples.length===Q(this,rt).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${Q(this,rt).fastStart.expectedAudioChunks}).`);let r=St(this,$a,Xl).call(this,Q(this,hn),n,e,t,i,s);if(Q(this,rt).fastStart==="fragmented"&&Q(this,gn)){for(;Q(this,ss).length>0&&Q(this,ss)[0].decodeTimestamp<=r.decodeTimestamp;){let a=Q(this,ss).shift();St(this,oi,Ti).call(this,Q(this,gn),a)}r.decodeTimestamp<=Q(this,gn).lastDecodeTimestamp?St(this,oi,Ti).call(this,Q(this,hn),r):Q(this,rs).push(r)}else St(this,oi,Ti).call(this,Q(this,hn),r)}finalize(){if(Q(this,Ar))throw new Error("Cannot finalize a muxer more than once.");if(Q(this,rt).fastStart==="fragmented"){for(let e of Q(this,ss))St(this,oi,Ti).call(this,Q(this,gn),e);for(let e of Q(this,rs))St(this,oi,Ti).call(this,Q(this,hn),e);St(this,to,sc).call(this,!1)}else Q(this,gn)&&St(this,Cr,eo).call(this,Q(this,gn)),Q(this,hn)&&St(this,Cr,eo).call(this,Q(this,hn));let n=[Q(this,gn),Q(this,hn)].filter(Boolean);if(Q(this,rt).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=Ha(n,Q(this,Xs)),r=Q(this,gt).measureBox(s);e=Q(this,gt).measureBox(Q(this,In));let a=Q(this,gt).pos+r+e;for(let o of Q(this,qs)){o.offset=a;for(let{data:c}of o.samples)a+=c.byteLength,e+=c.byteLength}if(a<2**32)break;e>=2**32&&(Q(this,In).largeSize=!0)}let t=Ha(n,Q(this,Xs));Q(this,gt).writeBox(t),Q(this,In).size=e,Q(this,gt).writeBox(Q(this,In));for(let i of Q(this,qs))for(let s of i.samples)Q(this,gt).write(s.data),s.data=null}else if(Q(this,rt).fastStart==="fragmented"){let e=Q(this,gt).pos,t=G1(n);Q(this,gt).writeBox(t);let i=Q(this,gt).pos-e;Q(this,gt).seek(Q(this,gt).pos-4),Q(this,gt).writeU32(i)}else{let e=Q(this,gt).offsets.get(Q(this,In)),t=Q(this,gt).pos-e;Q(this,In).size=t,Q(this,In).largeSize=t>=2**32,Q(this,gt).patchBox(Q(this,In));let i=Ha(n,Q(this,Xs));if(typeof Q(this,rt).fastStart=="object"){Q(this,gt).seek(Q(this,Qa)),Q(this,gt).writeBox(i);let s=e-Q(this,gt).pos;Q(this,gt).writeBox(a1(s))}else Q(this,gt).writeBox(i)}St(this,Ys,Pr).call(this),Q(this,gt).finalize(),fn(this,Ar,!0)}};rt=new WeakMap;gt=new WeakMap;Qa=new WeakMap;In=new WeakMap;gn=new WeakMap;hn=new WeakMap;Xs=new WeakMap;qs=new WeakMap;ec=new WeakMap;ss=new WeakMap;rs=new WeakMap;Ar=new WeakMap;Gl=new WeakSet;yu=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof no))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!ey.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!ty.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!iy.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.")};Hl=new WeakSet;_u=function(){if(Q(this,gt).writeBox(r1({holdsAvc:Q(this,rt).video?.codec==="avc",fragmented:Q(this,rt).fastStart==="fragmented"})),fn(this,Qa,Q(this,gt).pos),Q(this,rt).fastStart==="in-memory")fn(this,In,Fl(!1));else if(Q(this,rt).fastStart!=="fragmented"){if(typeof Q(this,rt).fastStart=="object"){let n=St(this,tc,xu).call(this);Q(this,gt).seek(Q(this,gt).pos+n)}fn(this,In,Fl(!0)),Q(this,gt).writeBox(Q(this,In))}St(this,Ys,Pr).call(this)};tc=new WeakSet;xu=function(){if(typeof Q(this,rt).fastStart!="object")return;let n=0,e=[Q(this,rt).fastStart.expectedVideoChunks,Q(this,rt).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};Wl=new WeakSet;vu=function(){if(Q(this,rt).video&&fn(this,gn,{id:1,info:{type:"video",codec:Q(this,rt).video.codec,width:Q(this,rt).video.width,height:Q(this,rt).video.height,rotation:Q(this,rt).video.rotation??0,decoderConfig:null},timescale:Q(this,rt).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),Q(this,rt).audio&&(fn(this,hn,{id:Q(this,rt).video?2:1,info:{type:"audio",codec:Q(this,rt).audio.codec,numberOfChannels:Q(this,rt).audio.numberOfChannels,sampleRate:Q(this,rt).audio.sampleRate,decoderConfig:null},timescale:Q(this,rt).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),Q(this,rt).audio.codec==="aac")){let n=St(this,nc,bu).call(this,2,Q(this,rt).audio.sampleRate,Q(this,rt).audio.numberOfChannels);Q(this,hn).info.decoderConfig={codec:Q(this,rt).audio.codec,description:n,numberOfChannels:Q(this,rt).audio.numberOfChannels,sampleRate:Q(this,rt).audio.sampleRate}}};nc=new WeakSet;bu=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=e.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let c=new Uint8Array(a.length/8);for(let u=0;u<a.length;u+=8)c[u/8]=parseInt(a.slice(u,u+8),2);return c};$a=new WeakSet;Xl=function(n,e,t,i,s,r,a){let o=i/1e6,c=(i-(a??0))/1e6,u=s/1e6,f=St(this,ic,Mu).call(this,o,c,n);return o=f.presentationTimestamp,c=f.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:c,duration:u,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:ci(u,n.timescale)}};oi=new WeakSet;Ti=function(n,e){Q(this,rt).fastStart!=="fragmented"&&n.samples.push(e);let t=ci(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=ci(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,Q(this,rt).fastStart!=="fragmented"){let a=ja(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=ja(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,Q(this,rt).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:ci(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(Q(this,rt).fastStart==="fragmented"){let r=Q(this,gn)??Q(this,hn);n===r&&e.type==="key"&&s>=1&&(i=!0,St(this,to,sc).call(this))}else i=s>=.5}i&&(n.currentChunk&&St(this,Cr,eo).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};ic=new WeakSet;Mu=function(n,e,t){let i=Q(this,rt).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(Q(this,rt).firstTimestampBehavior==="offset"||Q(this,rt).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let a;Q(this,rt).firstTimestampBehavior==="offset"?a=t.firstDecodeTimestamp:a=Math.min(Q(this,gn)?.firstDecodeTimestamp??1/0,Q(this,hn)?.firstDecodeTimestamp??1/0),e-=a,n-=a}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Cr=new WeakSet;eo=function(n){if(Q(this,rt).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),Q(this,qs).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||ja(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),Q(this,rt).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=Q(this,gt).pos;for(let e of n.currentChunk.samples)Q(this,gt).write(e.data),e.data=null;St(this,Ys,Pr).call(this)}};to=new WeakSet;sc=function(n=!0){if(Q(this,rt).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[Q(this,gn),Q(this,hn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=n1(this,ec)._++;if(t===1){let o=Ha(e,Q(this,Xs),!0);Q(this,gt).writeBox(o)}let i=Q(this,gt).pos,s=au(t,e);Q(this,gt).writeBox(s);{let o=Fl(!1),c=0;for(let f of e)for(let m of f.currentChunk.samples)c+=m.size;let u=Q(this,gt).measureBox(o)+c;u>=2**32&&(o.largeSize=!0,u=Q(this,gt).measureBox(o)+c),o.size=u,Q(this,gt).writeBox(o)}for(let o of e){o.currentChunk.offset=Q(this,gt).pos,o.currentChunk.moofOffset=i;for(let c of o.currentChunk.samples)Q(this,gt).write(c.data),c.data=null}let r=Q(this,gt).pos;Q(this,gt).seek(Q(this,gt).offsets.get(s));let a=au(t,e);Q(this,gt).writeBox(a),Q(this,gt).seek(r);for(let o of e)o.finalizedChunks.push(o.currentChunk),Q(this,qs).push(o.currentChunk),o.currentChunk=null;n&&St(this,Ys,Pr).call(this)};Ys=new WeakSet;Pr=function(){Q(this,gt)instanceof du&&Q(this,gt).flush()};Ya=new WeakSet;ql=function(){if(Q(this,Ar))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var io=(()=>{let e=Mt.S,t=()=>new Promise(_=>setTimeout(_)),i=()=>{let _=document.createElement("canvas");return _.width=_.height=e,_};async function s(_,y){if(!_||_.tagName!="VIDEO")return;_.pause();let S=Math.min(y%(_.duration||1),(_.duration||1)-.03);Math.abs(_.currentTime-S)<.004||await new Promise(A=>{let L=()=>{_.removeEventListener("seeked",L),A()};_.addEventListener("seeked",L),_.currentTime=S,setTimeout(L,1200)})}let r=(_,y)=>{let S=_.getContext("2d");S.fillStyle="#fff",S.fillRect(0,0,_.width,_.height),S.drawImage(y,0,0,_.width,_.height)};async function a(_,y){try{return typeof self[_]<"u"&&(await self[_].isConfigSupported(y)).supported}catch{return!1}}async function o(_,y,S,A,L){let O={codec:"avc1.42e01f",width:e,height:e,bitrate:35e5,framerate:24,avc:{format:"avc"}},B={codec:"mp4a.40.2",sampleRate:48e3,numberOfChannels:2,bitrate:112e3},z={...B,codec:"opus"},K=await a("VideoEncoder",O),k=await a("AudioEncoder",B),b=typeof MediaRecorder<"u"&&["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4;codecs=avc1.42E01E,mp4a.40.2"].find(ce=>MediaRecorder.isTypeSupported(ce));if(K&&k)return u(_,y,S,A,L,O,B,"aac");if(b)return f(_,y,S,A,L,b,"mp4");if(K&&await a("AudioEncoder",z))return u(_,y,S,A,L,O,z,"opus");if(typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported("video/mp4"))return f(_,y,S,A,L,"video/mp4","mp4");let q=typeof MediaRecorder<"u"&&["video/webm;codecs=vp9,opus","video/webm"].find(ce=>MediaRecorder.isTypeSupported(ce));if(q)return f(_,y,S,A,L,q,"webm");throw Error("Browser ini belum bisa membuat video. Coba Chrome atau Safari versi terbaru.")}async function c(_,y,S){let A=document.createElement("canvas");A.width=A.height=180;let L=i(),O=A.getContext("2d",{willReadFrequently:!0}),B=async K=>(await s(Mt.media,K),await Mt.shot(_,y,K,L),O.fillStyle="#fff",O.fillRect(0,0,180,180),O.drawImage(L,0,0,180,180),O.getImageData(0,0,180,180).data),z=0;for(let K=0;K<8;K++){let k=(K+.5)/8*_.dur,b=await B(k),X=await B(Math.min(_.dur-.001,k+1/S)),q=0;for(let ce=0;ce<b.length;ce+=4)q+=Math.abs(b[ce]-X[ce])+Math.abs(b[ce+1]-X[ce+1])+Math.abs(b[ce+2]-X[ce+2]);z+=q/(b.length/4*3)}return z/8}async function u(_,y,S,A,L,O,B,z){let K=Mt.QS[_.mutu],k=y.media&&Mt.media?.tagName=="VIDEO"?Math.max(K.fps,14):K.fps,b=await c(_,y,k),X=b*k,q=Math.round(Math.min(35e5,Math.max(45e4,3e5+6500*X+Math.max(0,X-150)*6e3))),ce=new Zl,l=new Su({target:ce,fastStart:"in-memory",video:{codec:"avc",width:e,height:e},audio:{codec:z,numberOfChannels:2,sampleRate:48e3}}),P,I={...O,framerate:k,bitrate:q,bitrateMode:"variable",latencyMode:"quality"};for(let ae of["avc1.64001f","avc1.4d001f",O.codec])if(await a("VideoEncoder",{...I,codec:ae})){I.codec=ae;break}let W=new VideoEncoder({output:(ae,ve)=>l.addVideoChunk(ae,ve),error:ae=>P=ae});W.configure(I);let R=i(),M=i(),T=Math.ceil(_.dur*k-.001);for(let ae=0;ae<T;ae++){if(L.stop)throw Error("batal");if(P)throw P;await s(Mt.media,ae/k),await Mt.shot(_,y,ae/k,M),r(R,M);let ve=Math.round(ae*1e6/k),Te=Math.round(Math.min(_.dur,(ae+1)/k)*1e6),Ie=new VideoFrame(R,{timestamp:ve,duration:Te-ve});for(W.encode(Ie,{keyFrame:ae==0}),Ie.close(),A((ae+1)/T*.92),ae%2==0&&await t();W.encodeQueueSize>6;)await new Promise(Ge=>setTimeout(Ge,8))}await W.flush();let U=new AudioEncoder({output:(ae,ve)=>l.addAudioChunk(ae,ve),error:ae=>P=ae});U.configure(B);let ee=S.getChannelData(0),j=S.getChannelData(1),ne=4800;for(let ae=0;ae<ee.length;ae+=ne){let ve=Math.min(ne,ee.length-ae),Te=new Float32Array(ve*2);Te.set(ee.subarray(ae,ae+ve),0),Te.set(j.subarray(ae,ae+ve),ve);let Ie=new AudioData({format:"f32-planar",sampleRate:48e3,numberOfFrames:ve,numberOfChannels:2,timestamp:Math.round(ae/48e3*1e6),data:Te});U.encode(Ie),Ie.close()}if(await U.flush(),P)throw P;return l.finalize(),W.close(),U.close(),A(1),{blob:new Blob([ce.buffer],{type:"video/mp4"}),ext:"mp4",kind:z}}async function f(_,y,S,A,L,O,B){let z=i(),K=i(),k=K.getContext("2d"),b=new(self.AudioContext||webkitAudioContext)({sampleRate:48e3});await b.resume();let X=b.createMediaStreamDestination(),q=b.createBufferSource();q.buffer=S,q.connect(X),await Mt.shot(_,y,0,K),r(z,K);let ce=z.captureStream(24);X.stream.getAudioTracks().forEach(T=>ce.addTrack(T));let l=new MediaRecorder(ce,{mimeType:O,videoBitsPerSecond:{burik:11e5,sedang:16e5,hd:3e6}[_.mutu]||16e5,audioBitsPerSecond:112e3}),P=[];l.ondataavailable=T=>T.data.size&&P.push(T.data);let I=new Promise(T=>l.onstop=T),W=Mt.media,R=W&&W.tagName=="VIDEO";R&&(await s(W,0),W.muted=!0,await W.play().catch(()=>{})),l.start();let M=b.currentTime+.03;if(q.start(M),await new Promise(T=>{let U=async()=>{let ee=b.currentTime-M;if(L.stop||ee>=_.dur)return T();await Mt.shot(_,y,Math.max(0,ee),K),r(z,K),A(Math.max(0,ee/_.dur)),requestAnimationFrame(U)};U()}),l.stop(),await I,R&&W.pause(),b.close(),L.stop)throw Error("batal");return{blob:new Blob(P,{type:O.split(";")[0]}),ext:B,kind:"rekam"}}let m=(_,y,S)=>{_[y]=S&255,_[y+1]=S>>8&255,_[y+2]=S>>16&255},g=(_,y)=>{let S=y.length+(y.length&1),A=new Uint8Array(8+S);for(let L=0;L<4;L++)A[L]=_.charCodeAt(L);return new DataView(A.buffer).setUint32(4,y.length,!0),A.set(y,8),A},x=_=>{let y=_.reduce((L,O)=>L+O.length,0),S=new Uint8Array(y),A=0;for(let L of _)S.set(L,A),A+=L.length;return S};async function w(_,y,S,A,L=49e4){let B=document.createElement("canvas"),z=i(),K=z.getContext("2d");B.width=B.height=512;let k=B.getContext("2d"),b=_.dur>7?8:_.dur>5?10:12,X=.62;b=Math.min(b,Mt.QS[_.mutu].fps);for(let ce=0;ce<5;ce++){let l=Math.round(_.dur*b),P=[],I=0,W=!1,R=!1,M=null,T=[],U=Math.round(1e3/b);for(let ae=0;ae<l;ae++){if(A.stop)throw Error("batal");await s(Mt.media,ae/b),await Mt.shot(_,y,ae/b,z),k.clearRect(0,0,512,512),k.drawImage(z,0,0,512,512);let ve=k.getImageData(0,0,512,512).data,Te=new Uint32Array(ve.buffer),Ie=512,Ge=512,qe=-1,Qe=-1;if(M){for(let me=0,ge=0;me<512;me++)for(let _e=0;_e<512;_e++,ge++)if(Te[ge]!==M[ge]){let Ve=ge*4;Math.abs(ve[Ve]-q[Ve])+Math.abs(ve[Ve+1]-q[Ve+1])+Math.abs(ve[Ve+2]-q[Ve+2])+Math.abs(ve[Ve+3]-q[Ve+3])>6&&(_e<Ie&&(Ie=_e),_e>qe&&(qe=_e),me<Ge&&(Ge=me),me>Qe&&(Qe=me))}}else Ie=Ge=0,qe=Qe=511;M=Te;var q=ve;if(qe<0){let me=P[P.length-1],ge=(me[20]|me[21]<<8|me[22]<<16)+U;m(me,20,ge);continue}Ie&=-2,Ge&=-2;let Y=qe-Ie+1,Ce=Qe-Ge+1,pe=B;(Y<512||Ce<512)&&(pe=document.createElement("canvas"),pe.width=Y,pe.height=Ce,pe.getContext("2d").drawImage(B,Ie,Ge,Y,Ce,0,0,Y,Ce));let xe=await new Promise(me=>pe.toBlob(me,"image/webp",X));if(!xe||xe.type!="image/webp")throw Error("Browser ini belum bisa membuat WebP. Pakai MP4 saja, hasilnya sama di WhatsApp.");let de=new Uint8Array(await xe.arrayBuffer()),$e=new DataView(de.buffer),Ne=[],F=12;for(;F+8<=de.length;){let me=String.fromCharCode(...de.subarray(F,F+4)),ge=$e.getUint32(F+4,!0);(me=="ALPH"||me=="VP8 "||me=="VP8L")&&(Ne.push(de.slice(F,F+8+ge+(ge&1))),me!="VP8 "&&(W=!0)),F+=8+ge+(ge&1)}let D=new Uint8Array(16);m(D,0,Ie/2),m(D,3,Ge/2),m(D,6,Y-1),m(D,9,Ce-1),m(D,12,U),D[15]=2;let re=g("ANMF",x([D,...Ne]));if(P.push(re),I+=re.length,S((ae+1)/l),ae%3==0&&await t(),I>L&&ae<l*.9&&ce<4){I=I/(ae+1)*l,R=!0;break}}if((R||I>L)&&ce<4){let ae=L/I;ae<.6&&b>6&&(b=Math.max(6,Math.round(b*.75))),X=Math.max(.12,X*Math.min(.85,ae));continue}let ee=new Uint8Array(10);ee[0]=2|(W?16:0),m(ee,4,511),m(ee,7,511);let j=x([g("VP8X",ee),g("ANIM",new Uint8Array([0,0,0,0,0,0])),...P]),ne=new Uint8Array(12);return ne.set([82,73,70,70]),new DataView(ne.buffer).setUint32(4,j.length+4,!0),ne.set([87,69,66,80],8),{blob:new Blob([ne,j],{type:"image/webp"}),ext:"webp",fps:b,q:X}}}async function C(_,y,S){let A=i();await s(Mt.media,S),await Mt.shot(_,y,S,A);let L=document.createElement("canvas");return L.width=L.height=512,L.getContext("2d").drawImage(A,0,0,512,512),{blob:await new Promise(O=>L.toBlob(O,"image/png")),ext:"png"}}return{mp4:o,webp:w,png:C,seek:s}})();{let it=function(H){if(requestAnimationFrame(it),!D||U||document.hidden){F=H;return}if(H-F<30)return;let $=Math.min(.1,(H-F)/1e3);F=H,R&&(l?T=(ce.currentTime-W)%S.dur:T=(T+$)%S.dur,T<0&&(T=0)),I&&!Oe&&M&&_e();let Z=Mt.media,h=Te(S);if(h.media&&Z&&Z.tagName=="VIDEO"){let v=T%(Z.duration||1);R?(Z.paused&&Z.play().catch(()=>{}),Math.abs(Z.currentTime-v)>.25&&(Z.currentTime=v)):(Z.paused||Z.pause(),Math.abs(Z.currentTime-v)>.05&&!Z.seeking&&(Z.currentTime=v))}let p=h.media&&Z?.tagName=="VIDEO"?H:Math.floor(T*o[S.mutu].fps+.001)+JSON.stringify([S,Mt.ver,ge]);!re&&p!==me&&(me=p,re=!0,Mt.shot(S,h,T,Ue).catch(console.error).finally(()=>re=!1));let d=n("ph");d&&(d.style.left=T/S.dur*100+"%"),bt()},ct=function(){n("snd").innerHTML=y(M?"v1":"v0"),n("snd").setAttribute("aria-label",M?"Matikan suara":"Nyalakan suara"),n("pl").innerHTML=y(R?"ps":"pl")},tt=function(){let H=S.dur,$="";for(let h=0;h<H;h++)$+=`<i style="left:${h/H*100}%"><b>${h?h+"d":""}</b></i>`;S.caps.forEach((h,p)=>$+=`<div class="cp${O?.k=="caps"&&O.i==p?" s":""}" data-k="caps" data-i="${p}" style="left:${h.a/H*100}%;width:${(Math.min(h.b,H)-h.a)/H*100}%">${w(h.x)}</div>`);let Z={};S.sfx.map((h,p)=>[h.t,p]).sort((h,p)=>h[0]-p[0]).forEach(([,h],p)=>Z[h]=p%2),S.sfx.forEach((h,p)=>h.t<H&&($+=`<div class="fxm${Z[p]?" l1":""}${O?.k=="sfx"&&O.i==p?" s":""}" data-k="sfx" data-i="${p}" style="left:${h.t/H*100}%">${w(Tn.S[h.s][0])}</div>`)),S.clips.forEach((h,p)=>$+=`<div class="fxm kl l1${O?.k=="clips"&&O.i==p?" s":""}" data-k="clips" data-i="${p}" style="left:${h.t/H*100}%">${w(h.n)}</div>`),n("tl").innerHTML=$+'<div id="ph"></div>'},bt=function(){let H=n("sel"),$=O?.k=="caps"&&S.caps[O.i];if(!$||T<$.a||T>=$.b){H.style.display="none";return}let Z=Mt.capBox(We,$);Object.assign(H.style,{display:"block",left:($.px-Z.w/2/e-.02)*100+"%",top:($.py-Z.h/2/e-.01)*100+"%",width:(Z.w/e+.04)*100+"%",height:(Z.h/e+.02)*100+"%",transform:`rotate(${$.r||0}deg)`})},Xe=function(){n("pn").innerHTML=ht[A](),A=="template"&&Tt(),A=="tokoh"&&Gn(),A=="teks"&&dt(1),ui()},Zt=function(H){let $=S,Z=Lt(Ie(H));ee&&!Te(Z).media&&(Z.chars=Z.chars.map((h,p)=>p==0?x($.chars[0]):h)),b=Tn.MU[Z.mus]?.[1]||b,S=Z,O=null,T=0,de(),P=null,R||(R=!0,ct()),Y()},Dn=function(H){let $=z[H];ge++,Mt.fotoQ[H]=$?.q||"",$?.im&&An(Vn.getContext("2d"),512,$);let Z=$?.im?Vn:null;H=="foto"?Mt.setPhoto(Z):Mt.setFace(H,Z),qe(),Gn()},Gn=function(){document.querySelectorAll("[data-ed]").forEach(H=>{let $=H.dataset.ed,Z=z[$];if(!Z?.im)return;let h=H.getContext("2d"),p=H.width;if(An(h,p,Z),$=="foto")return;h.fillStyle="rgba(251,230,237,.8)",h.beginPath(),h.rect(0,0,p,p),h.moveTo(p*.99,p/2),h.ellipse(p/2,p/2,p*.49,p*.49,0,0,7,!0),h.fill(),h.strokeStyle="#fff",h.lineWidth=5;let d=()=>{h.beginPath();for(let v of[.3,.7])h.moveTo(p*(v+.085),p*.4),h.ellipse(p*v,p*.4,p*.085,p*.055,0,0,7);h.moveTo(p*.35,p*.75),h.lineTo(p*.65,p*.75),h.stroke()};d(),h.strokeStyle="#c81e56",h.lineWidth=2.5,d()})},lt=function(){pt=[...ai],mt||Vt()},n=H=>document.getElementById(H),e=Mt.S,{SPEC:t,ACC:i,BG:s,FONTS:r,FACES:a,QS:o,EKS:c,POLA:u,WARNA:f,norm:m}=Mt,{clamp:g}=Mt.U,x=H=>JSON.parse(JSON.stringify(H)),w=H=>String(H).replace(/[&<>"']/g,$=>"&#"+$.charCodeAt(0)+";"),C="studio-stiker-v2",_={v1:'<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',v0:'<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>',pl:'<path d="M8 5v14l11-7z" fill="currentColor"/>',ps:'<path d="M8 5v14M16 5v14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',pv:'<path d="M8 5v14l11-7z"/>',mic:'<path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3zM6 12a6 6 0 0 0 12 0M12 18v3"/>',up:'<path d="M12 16V5M7 10l5-5 5 5M5 19h14"/>',plus:'<path d="M12 5v14M5 12h14"/>'},y=H=>`<svg class="i" viewBox="0 0 24 24">${_[H]}</svg>`,S,A="template",L="Semua",O=null,B={},z={},K="sedang",k=!1,b="Romantis",X=[],q=[],ce=null,l=null,P=null,I=!0,W=0,R=!0,M=!1,T=0,U=!1,ee=!1,j="Semua",ne=!1,ae=null,ve="",Te=H=>ai.find($=>$.id==H.tpl),Ie=H=>{let $=ai.find(Z=>Z.id==H);return{mutu:K,tpl:H,dur:$.dur,chars:x($.chars).map(m),bg:$.bg,mus:$.mus,musV:$.musV,sfx:$.sfx.map(([Z,h,p,d])=>({s:Z,t:h,v:p??.8,...d?{x:d}:{}})),caps:x($.caps),clips:[],zoom:1,yaw:0,mx:0,my:0,papan:$.papan||"",fit:"penuh",gerak:0}},Ge=H=>{let $=n("ts");$.textContent=H,$.classList.add("on"),clearTimeout(Ge.t),Ge.t=setTimeout(()=>$.classList.remove("on"),2600)},qe=()=>{try{localStorage.setItem(C,JSON.stringify({st:{...S,clips:[]},lock:ee,mutu:K,utama:k,ph:Object.fromEntries(Object.entries(z).map(([H,$])=>[H,{u:$.u,x:$.x,y:$.y,z:$.z,r:$.r,q:$.q||""}]))}))}catch{}},Qe="",Y=()=>{let H=JSON.stringify(S);H!=Qe&&(Qe&&(X.push(Qe),X.length>60&&X.shift(),q=[]),Qe=H,I=!0,qe(),Ce(),tt(),ui(),D&&dt())},Ce=()=>{n("undo").disabled=!X.length,n("redo").disabled=!q.length},pe=(H,$)=>{H.length&&($.push(Qe),Qe=H.pop(),S=JSON.parse(Qe),O=null,I=!0,qe(),Ce(),tt(),Xe())};n("undo").onclick=()=>pe(X,q),n("redo").onclick=()=>pe(q,X);let xe=()=>(ce=ce||new(self.AudioContext||webkitAudioContext)({latencyHint:"interactive"}),ce.state!="running"&&ce.resume(),ce),de=()=>{if(l){try{l.stop()}catch{}l=null}},$e=()=>{de(),!(!M||!R||!P||U)&&(l=ce.createBufferSource(),l.buffer=P,l.loop=!0,l.connect(ce.destination),W=ce.currentTime-T,l.start(0,T%P.duration))},Ne=!1,F=0,D=!1,re=!1,me="",ge=0;async function _e(){if(!Ne){Ne=!0,I=!1;try{P=await Tn.mix(x(S),B),M&&$e()}catch(H){console.error(H)}Ne=!1}}let Ve=()=>l?(ce.currentTime-W)%S.dur:T,Ue=n("cv"),We=Ue.getContext("2d");n("snd").onclick=()=>{M=!M,M?(xe(),R||(R=!0),T=0,$e()):de(),ct()},n("pl").onclick=()=>{R=!R,R?$e():(T=Ve(),de()),ct()};let be=H=>{T=g(H,0,S.dur-.01),l&&$e()};async function yt(H){xe();try{let $=await Tn.sfx(H);if(yt.s)try{yt.s.stop()}catch{}let Z=ce.createBufferSource();Z.buffer=$,Z.connect(ce.destination),yt.s=Z,l&&(de(),Z.onended=()=>$e()),Z.start()}catch{Ge("Suara belum termuat, coba lagi")}}let Oe=null;n("tl").onpointerdown=H=>{let $=n("tl").getBoundingClientRect(),Z=H.target.closest("[data-k]");if(n("tl").setPointerCapture(H.pointerId),Z){let h=Z.dataset.k,p=+Z.dataset.i,d=S[h][p];Oe={k:h,i:p,x:H.clientX,o:x(d),w:$.width,mv:0},O={k:h,i:p},tt()}else Oe={sc:1,w:$.width,l:$.left},de(),be((H.clientX-$.left)/$.width*S.dur)},n("tl").onpointermove=H=>{if(!Oe)return;if(Oe.sc){be((H.clientX-Oe.l)/Oe.w*S.dur);return}let $=(H.clientX-Oe.x)/Oe.w*S.dur;if(Math.abs(H.clientX-Oe.x)>4&&(Oe.mv=1),!Oe.mv)return;let Z=S[Oe.k][Oe.i],h=p=>Math.round(p*20)/20;if(Oe.k=="caps"){let p=Oe.o.b-Oe.o.a,d=h(g(Oe.o.a+$,0,Math.max(0,S.dur-p)));Z.a=d,Z.b=h(d+p)}else Z.t=h(g(Oe.o.t+$,0,S.dur-.1));tt()},n("tl").onpointerup=n("tl").onpointercancel=()=>{let H=Oe;if(Oe=null,!H)return;if(H.sc){$e();return}Y(),A=H.k=="caps"?"teks":"suara",ft(),Xe(),document.querySelector(`[data-li="${H.k}${H.i}"]`)?.scrollIntoView({block:"nearest"})};let et=H=>{let $=Ue.getBoundingClientRect();return[(H.clientX-$.left)/$.width,(H.clientY-$.top)/$.height]},Me=null,at=new Map;Ue.onpointerdown=H=>{Ue.setPointerCapture(H.pointerId),at.set(H.pointerId,[H.clientX,H.clientY]);let[$,Z]=et(H);if(at.size==2){let[h,p]=[...at.values()];Me={z:S.zoom,d:Math.hypot(h[0]-p[0],h[1]-p[1])};return}for(let h=S.caps.length-1;h>=0;h--){let p=S.caps[h];if(T<p.a||T>=p.b)continue;let d=Mt.capBox(We,p);if(Math.abs($-p.px)<d.w/2/e+.03&&Math.abs(Z-p.py)<d.h/2/e+.03){O={k:"caps",i:h},Me={c:p,x:$,y:Z,px:p.px,py:p.py},tt(),A="teks",ft(),Xe();return}}O?.k=="caps"&&(O=null,tt()),Me={g:1,x:$,y:Z,mx:S.mx,my:S.my}},Ue.onpointermove=H=>{if(!Me)return;if(at.has(H.pointerId)&&at.set(H.pointerId,[H.clientX,H.clientY]),Me.d){if(at.size<2)return;let[h,p]=[...at.values()];S.zoom=g(Me.z*Math.hypot(h[0]-p[0],h[1]-p[1])/Me.d,.5,2.5);return}let[$,Z]=et(H);Me.c?(Me.c.px=g(Me.px+$-Me.x,.05,.95),Me.c.py=g(Me.py+Z-Me.y,.05,.95)):Math.abs($-Me.x)+Math.abs(Z-Me.y)>.02&&(S.mx=g(Me.mx+$-Me.x,-.6,.6),S.my=g(Me.my+Z-Me.y,-.6,.6))},Ue.onpointerup=Ue.onpointercancel=H=>{at.delete(H.pointerId),Me&&!at.size&&(Me=null,Y(),A=="latar"&&Xe())};let Nt={template:"Template",tokoh:"Tokoh",teks:"Teks",suara:"Suara",latar:"Gaya"},ft=()=>n("nav").innerHTML=Object.entries(Nt).map(([H,$])=>`<button role="tab" aria-selected="${H==A}" data-t="${H}">${$}</button>`).join("");n("nav").onclick=H=>{let $=H.target.closest("[data-t]");$&&(A=$.dataset.t,ft(),Xe(),n("pn").scrollTop=0)};let Se=(H,$,Z,h)=>`<button class="c" data-a="${H}" data-v="${w($)}" aria-pressed="${!!h}">${w(Z)}</button>`,J=(H,$,Z,h,p,d,v,E=N=>N)=>`<label class="f">${$}<input type="range" id="${H}" data-r="${v}" min="${h}" max="${p}" step="${d}" value="${Z}"><output>${E(+Z)}</output></label>`,Re={pct:H=>Math.round(H*100)+"%",dt:H=>H.toFixed(1)+"d",n:H=>H,x:H=>H.toFixed(2)+"x",dg:H=>Math.round(H)+"\xB0"},ze={},ht={template(){return`<div class="row" style="margin-bottom:8px"><button class="b k" data-a="acakt">Acak tokohnya</button></div><div class="row sc">${["Semua",...new Set(ai.map($=>$.k))].map($=>Se("kat",$,$,$==L)).join("")}<button class="c" data-a="acak">Acak</button></div>${z.f1?`<div class="row" style="margin-top:8px">${Se("utama",1,"Wajahku jadi pemeran utama",k)}</div>`:""}<div class="gt" style="margin-top:10px">${ai.filter($=>L=="Semua"||$.k==L).map($=>`<button class="t" data-a="tpl" data-v="${$.id}" aria-pressed="${$.id==S.tpl}"><canvas width="200" height="200" data-th="${$.id}"></canvas>${w($.nm)}</button>`).join("")}</div>`},tokoh(){let H=Te(S);if(H.media)return`<h2>Foto atau video</h2><p class="n">${ve?w(ve):"Video dipotong maksimal 10 detik. Suara aslinya ikut dipakai. File tetap di perangkatmu."}</p><div class="row"><button class="b k" data-a="fmed">${y("up")}${ve?"Ganti file":"Pilih file"}</button>${Se("fit","penuh","Penuhi kotak",S.fit!="muat")}${Se("fit","muat","Tampil utuh",S.fit=="muat")}${Se("gerak",1,"Goyang pelan",S.gerak)}</div><p class="n">Geser gambar di pratinjau untuk mengatur posisi, cubit untuk memperbesar.</p>`;let $=(p,d,v)=>{let E=z[p];return`<h2>${d}</h2>${E?`<div class="ed"><canvas width="264" height="264" data-ed="${p}" aria-label="Geser untuk mengatur posisi foto"></canvas>${J("z"+p,"Zoom",E.z,.5,4,.02,`@${p}.z:n`,Re.n)}${J("r"+p,"Putar",E.r,-45,45,1,`@${p}.r:n`,Re.n)}<div style="grid-column:1/-1"><p class="n" style="margin:8px 0 6px">Kualitas ${v?"wajah":"foto"} ini</p><div class="row pq">${[["","Ikut stiker"],...Object.entries(o).map(([N,G])=>[N,G.n])].map(([N,G])=>Se("pq",p+":"+N,G,(E.q||"")==N)).join("")}</div></div><div class="row" style="grid-column:1/-1;margin-top:8px"><button class="b" data-a="ffoto" data-v="${p}">Ganti</button><button class="b" data-a="xfoto" data-v="${p}">Hapus</button></div></div>${v?'<p class="n">Paskan mata dan mulut ke garis. Dari situ wajahmu bisa kedip, melotot, dan mangap.</p>':""}`:`<div class="row"><button class="b k" data-a="ffoto" data-v="${p}">${y("up")}${v?"Pasang wajah":"Pasang foto"}</button></div>`}`},Z=S.chars.slice(0,H.n??1).map(p=>p.m),h="";return H.foto&&(h+=$("foto","Foto di dalam stiker")),h+=$("f1","Wajahku",1),(Z.includes("f2")||z.f2||H.n==2)&&(h+=$("f2","Wajah ke-2",1)),H.papan&&(h+=`<h2>Tulisan di papan</h2><input type="text" id="papan" maxlength="18" value="${w(S.papan)}">`),S.chars.slice(0,H.n??1).forEach((p,d)=>{let v=t[p.sp];h+=`<h2>${H.n>1?"Tokoh "+(d+1):"Tokoh"}</h2><p class="n" style="margin:0 0 4px">Muka</p><div class="fg sc2">${Object.entries(a).map(([E,N])=>`<button class="fc" data-a="m${d}" data-v="${E}" aria-pressed="${E==p.m}"><i style="background-image:url(${N.u?z[E]?En(E):"":`f/${E=="kucing"?"tabby":E}.webp`})"></i>${N.n}</button>`).join("")}</div><p class="n" style="margin:10px 0 4px">Warna</p><div class="row sc">${Se("w"+d,"","Asli",!p.w)}${p.m=="kucing"?u.map(E=>`<button class="sw" data-a="w${d}" data-v="@${E}" style="background:url(f/bulu_${E}.webp) center/90px" aria-label="Kucing ${E}" aria-pressed="${p.w=="@"+E}"></button>`).join(""):""}${f.map(E=>`<button class="sw" data-a="w${d}" data-v="${E}" style="background:${E}" aria-label="Warna ${E}" aria-pressed="${E==p.w}"></button>`).join("")}<input type="color" id="cw${d}" data-w="${d}" value="${p.w?.[0]=="#"?p.w:"#f79ab4"}" aria-label="Warna bebas"></div><p class="n" style="margin:10px 0 4px">Ekspresi</p><div class="row sc">${Object.entries(c).map(([E,N])=>Se("e"+d,E,N.n,E==(p.e||"biasa"))).join("")}</div>${J("gm"+d,"Gemoy",p.g??a[p.m].g??.15,0,1.6,.05,`chars.${d}.g:pct`,Re.pct)}<p class="n" style="margin:8px 0 6px">Kostum</p><div class="row sc">${Object.entries(t).map(([E,N])=>Se("sp"+d,E,N.n,E==p.sp)).join("")}</div>${v.cols.length?`<div class="row sc" style="margin-top:8px">${v.cols.map(E=>`<button class="sw" data-a="col${d}" data-v="${E}" style="background:${E}" aria-label="Warna ${E}" aria-pressed="${E==p.col}"></button>`).join("")}<input type="color" id="cc${d}" data-c="${d}" value="${p.col||v.cols[0]}" aria-label="Warna lain"></div>`:""}<p class="n" style="margin:8px 0 6px">Aksesori</p><div class="row sc">${Object.entries(i).map(([E,N])=>Se("acc"+d,E,N.n,E==p.acc)).join("")}</div>`}),h+(H.n??1?`<h2>Saat ganti template</h2><div class="row">${Se("lock",1,"Tetap pakai tokoh ini",ee)}</div>`:"")},teks(){return`<button class="b k" data-a="addcap">${y("plus")}Tambah teks</button><p class="n">Geser teks langsung di pratinjau, atau geser bloknya di garis waktu.</p>`+S.caps.map((H,$)=>{let Z=O?.k=="caps"&&O.i==$;return`<div class="li" data-li="caps${$}"><div class="row"><button style="flex:1;text-align:left;min-height:44px;display:flex;align-items:center;gap:8px" data-a="sel" data-k="caps" data-v="${$}"><strong>${w(H.x)||"(kosong)"}</strong><small>${H.a.toFixed(1)}-${H.b.toFixed(1)}d</small></button><button class="ic" data-a="del" data-k="caps" data-v="${$}" aria-label="Hapus teks">${y("x")}</button></div>${Z?`<textarea id="cx${$}" data-p="caps.${$}.x">${w(H.x)}</textarea><div class="row sc" style="margin:8px -12px 0;padding-inline:12px">${Object.entries(r).map(([h,p])=>`<button class="c" data-a="cf" data-v="${h}" aria-pressed="${h==H.f}" style='font-family:${p[2]};font-weight:${p[1]}'>${p[0]}</button>`).join("")}</div><div class="row sc" style="margin:8px -12px 0;padding-inline:12px">${Object.entries({pop:"Muncul",goyang:"Goyang",lompat:"Lompat",denyut:"Denyut",getar:"Getar",ketik:"Ketik",pudar:"Pudar",diam:"Diam"}).map(([h,p])=>Se("can",h,p,h==H.an)).join("")}</div><div class="row" style="margin-top:8px"><input type="color" id="c1${$}" data-p="caps.${$}.c" value="${H.c}" aria-label="Warna huruf"><span>Huruf</span><input type="color" id="c2${$}" data-p="caps.${$}.s" value="${H.s}" aria-label="Warna garis tepi"><span>Tepi</span>${Se("cgb",1,"Gelembung",H.gb)}</div>${J("cs"+$,"Ukuran",H.sz,6,34,1,`caps.${$}.sz:n`,Re.n)}${J("cr"+$,"Miring",H.r||0,-30,30,1,`caps.${$}.r:dg`,Re.dg)}${J("ca"+$,"Mulai",H.a,0,S.dur-.2,.1,`caps.${$}.a:dt`,Re.dt)}${J("cb"+$,"Selesai",Math.min(H.b,S.dur),.2,S.dur,.1,`caps.${$}.b:dt`,Re.dt)}`:""}</div>`}).join("")},suara(){let H=["Semua",...new Set(Object.values(Tn.S).map(Z=>Z[1]))],$=(Z,h,p,d)=>{let v=O?.k==Z&&O.i==p;return`<div class="li" data-li="${Z}${p}"><div class="row"><button style="flex:1;text-align:left;min-height:44px;display:flex;align-items:center;gap:8px" data-a="sel" data-k="${Z}" data-v="${p}"><strong>${w(d)}</strong><small>${h.t.toFixed(2)}d</small></button><button class="ic" data-a="del" data-k="${Z}" data-v="${p}" aria-label="Hapus suara">${y("x")}</button></div>${v?`${J("sv"+p,"Volume",h.v,0,1.5,.05,`${Z}.${p}.v:pct`,Re.pct)}${J("stt"+p,"Waktu",h.t,0,S.dur-.1,.05,`${Z}.${p}.t:dt`,Re.dt)}${J("sp"+p,"Tinggi suara",h.p||1,.5,2,.05,`${Z}.${p}.p:x`,Re.x)}${Z=="clips"?J("so"+p,"Potong awal",h.o||0,0,Math.max(.1,Math.min(60,(B[h.id]?.duration||1)-.1)),.1,`${Z}.${p}.o:dt`,Re.dt):""}`:""}</div>`};return`<h2>Lagu</h2><div class="row sc">${["Romantis","Galau","Usil","Joget"].map(Z=>Se("kmus",Z,Z,Z==b)).join("")}</div><div class="row" style="margin-top:8px">${Se("mus","","Tanpa lagu",!S.mus)}${Object.entries(Tn.MU).filter(([Z,h])=>h[1]==b||Z==S.mus).map(([Z,h])=>Se("mus",Z,h[0],Z==S.mus)).join("")}</div>${J("mv","Volume lagu",S.musV,0,1,.05,"musV:pct",Re.pct)}
<h2>Lagu atau suaramu sendiri</h2><p class="n">Mau lagu yang lagi viral? Pilih file lagu, atau video yang ada lagunya. Suaranya langsung diambil.</p><div class="row"><button class="b k" data-a="faud">${y("up")}Ambil dari audio atau video</button>${ne?"":`<button class="b ${ae?"h":""}" data-a="mic">${y("mic")}${ae?"Berhenti":"Rekam"}</button>`}</div>
<h2>Tambah efek suara</h2><p class="n">Ketuk untuk memasang di posisi garis waktu sekarang.</p><div class="row sc">${H.map(Z=>Se("gfx",Z,Z,Z==j)).join("")}</div><div class="row" style="margin-top:8px">${Object.entries(Tn.S).filter(([,Z])=>j=="Semua"||Z[1]==j).map(([Z,h])=>Se("addfx",Z,h[0])).join("")}</div>
<h2>Terpasang</h2>${S.clips.map((Z,h)=>$("clips",Z,h,Z.n)).join("")}${S.sfx.map((Z,h)=>[Z,h]).sort((Z,h)=>Z[0].t-h[0].t).map(([Z,h])=>$("sfx",Z,h,Tn.S[Z.s][0])).join("")||(S.clips.length?"":'<p class="n">Belum ada efek.</p>')}<p class="n" style="margin-top:18px">Efek: rekaman CC0 dari koleksi ESC-50 (Freesound). Lagu: karya domain publik dan aransemen baru, dimainkan dengan GeneralUser GS.</p>`},latar(){let H=Te(S);return`<h2>Kualitas gambar</h2><div class="row">${Object.entries(o).map(([$,Z])=>Se("mutu",$,Z.n,$==S.mutu)).join("")}</div>`+(H.media?"":`<h2>Latar</h2><div class="row">${Object.entries(s).map(([$,Z])=>Se("bg",$,Z.n,$==S.bg)).join("")}</div>${S.bg=="bening"?'<p class="n">Transparan hanya berlaku untuk WebP dan PNG. Di MP4, latarnya menjadi putih.</p>':""}`)+`<h2>Kamera</h2>${J("zm","Perbesar",S.zoom,.5,2.5,.05,"zoom:x",Re.x)}${H.media?"":J("yw","Putar",S.yaw,-1.2,1.2,.05,"yaw:dr",$=>Math.round($*57.3)+"\xB0")}${H.media?J("du","Durasi",S.dur,1,10,.5,"dur:dt",Re.dt):""}<div class="row"><button class="b" data-a="rcam">Reset kamera</button><button class="b" data-a="rtpl">Reset template</button></div><p class="n">Kamera juga bisa digeser dan dicubit langsung di pratinjau.</p>`}};Re.dr=H=>Math.round(H*57.3)+"\xB0";let Tt=()=>document.querySelectorAll("[data-th]").forEach(H=>{let $=ze[H.dataset.th];$&&!H.done&&(H.getContext("2d").drawImage($,0,0),H.done=1)}),At=(H,$)=>{let Z=H.split("."),h=Z.pop();Z.reduce((p,d)=>p[d],S)[h]=$};n("pn").addEventListener("input",H=>{let $=H.target;if($.dataset.r){let[Z,h]=$.dataset.r.split(":"),p=+$.value;if(Z[0]=="@"){let[v,E]=Z.slice(1).split(".");z[v][E]=p,Dn(v);return}At(Z,p);let d=Z.match(/caps\.(\d+)\.(a|b)/);if(d){let v=S.caps[d[1]];v.b<v.a+.2&&(d[2]=="a"?v.b=Math.min(S.dur,v.a+.2):v.a=Math.max(0,v.b-.2))}$.nextElementSibling.textContent=Re[h](p),tt()}else $.dataset.p?(At($.dataset.p,$.value),tt(),$.tagName=="TEXTAREA"&&($.closest(".li").querySelector("strong").textContent=$.value)):$.dataset.w!=null?S.chars[$.dataset.w].w=$.value:$.dataset.c!=null?S.chars[$.dataset.c].col=$.value:$.id=="papan"&&(S.papan=$.value.toUpperCase())}),n("pn").addEventListener("change",H=>{H.target.dataset.r?.[0]=="@"?lt():H.target.matches("input,textarea")&&Y()});let Lt=H=>(k&&z.f1&&!H.chars.slice(0,2).some($=>$.m=="f1")&&(H.chars[0].m="f1"),H);n("pn").addEventListener("click",async H=>{let $=H.target.closest("[data-a]");if(!$)return;let Z=$.dataset.a,h=$.dataset.v,p=$.dataset.k,d=O?.k=="caps"?S.caps[O.i]:null,v;if(Z=="kat")return L=h,Xe();if(Z=="gfx")return j=h,nt();if(Z=="pq"){let[E,N]=h.split(":");return z[E].q=N,Dn(E),nt()}if(Z=="kmus")return b=h,nt();if(Z=="mutu")return K=S.mutu=h,Y(),nt();if(Z=="utama")return k=!k,k&&Lt(S),Y(),lt(),nt();if(Z=="acakt"){let E=G=>{let se=Object.keys(G).filter(ue=>!a[ue]?.u||z[ue]);return se[Math.floor(Math.random()*se.length)]},N=Te(S);S.chars.slice(0,N.n??1).forEach(G=>{G.m=E(a),G.w=Math.random()<.35?f[Math.floor(Math.random()*f.length)]:G.m=="kucing"?"@"+u[Math.floor(Math.random()*5)]:"",G.e=E(c),delete G.g,Math.random()<.5?(G.sp=E(t),G.col=t[G.sp].cols[0]||""):G.sp="polos",G.acc=Math.random()<.5?E(i):"polos"}),Y();return}if(Z=="tpl"||Z=="acak"){Zt(Z=="tpl"?h:ai[Math.floor(Math.random()*(ai.length-1))].id),document.querySelectorAll(".t").forEach(E=>E.setAttribute("aria-pressed",E.dataset.v==S.tpl)),S.tpl=="media"&&(A="tokoh",ft(),Xe());return}if(v=Z.match(/^(sp|col|acc|m|w|e)(\d)$/)){let E=S.chars[v[2]];E[v[1]]=h,v[1]=="sp"&&(E.col=t[h].cols[0]||""),v[1]=="m"&&(E.w="",delete E.g),v[1]=="m"&&a[h].u&&!z[h]&&Ge("Pasang "+a[h].n.toLowerCase()+" dulu di atas")}else if(Z=="lock")ee=!ee;else if(Z=="bg")S.bg=h;else if(Z=="fit")S.fit=h;else if(Z=="gerak")S.gerak=S.gerak?0:1;else if(Z=="mus")S.mus=h,h&&!S.musV&&(S.musV=.6),!M&&h&&(M=!0,xe(),ct());else if(Z=="addfx"){let E={s:h,t:Math.round(Math.min(Ve(),S.dur-.1)*20)/20,v:.85};S.sfx.push(E),O={k:"sfx",i:S.sfx.length-1},yt(h),Ge(Tn.S[h][0]+" dipasang di "+E.t.toFixed(1)+" detik")}else if(Z=="addcap"){let E=Math.min(Ve(),S.dur-1);S.caps.push({x:"teks baru",a:Math.round(E*10)/10,b:S.dur,px:.5,py:.12,sz:9,f:"polos",c:"#111111",s:"#ffffff",an:"diam",r:0}),O={k:"caps",i:S.caps.length-1},be(E+.35)}else if(Z=="sel"){let E=+h;if(O?.k==p&&O.i==E)O=null;else{O={k:p,i:E};let N=S[p][E];p=="caps"&&(Ve()<N.a||Ve()>=N.b)&&be(N.a+.35),p=="sfx"&&yt(N.s)}return tt(),nt()}else if(Z=="del")S[p].splice(+h,1),O=null;else if(Z=="cf")d.f=h;else if(Z=="can")d.an=h;else if(Z=="cgb")d.gb=!d.gb;else if(Z=="rcam")Object.assign(S,{zoom:1,yaw:0,mx:0,my:0});else if(Z=="rtpl")Zt(S.tpl);else if(Z=="ffoto")return ni=h,n("fFoto").click();if(Z=="fmed")return n("fMed").click();if(Z=="faud")return xe(),n("fAud").click();if(Z=="xfoto")delete z[h],h=="f1"&&(k=!1),Dn(h),lt();else if(Z=="mic")return ls();Y(),nt()});let nt=()=>{let H=n("pn").scrollTop,$=[...document.querySelectorAll(".sc,.sc2")].map(Z=>Z.scrollLeft);Xe(),n("pn").scrollTop=H,document.querySelectorAll(".sc,.sc2").forEach((Z,h)=>Z.scrollLeft=$[h]||0)},Ot=H=>new Promise(($,Z)=>{let h=new Image;h.onload=()=>$(h),h.onerror=()=>Z(Error("gambar")),h.src=H}),En=H=>Mt.faceTex[H].image.toDataURL("image/jpeg",.7),ni="foto",Vn=document.createElement("canvas");Vn.width=Vn.height=512;let An=(H,$,Z)=>{let h=Z.im,p=Math.max($/h.width,$/h.height)*Z.z;H.save(),H.fillStyle="#888",H.fillRect(0,0,$,$),H.translate($/2+Z.x*$,$/2+Z.y*$),H.rotate(Z.r*Math.PI/180),H.drawImage(h,-h.width*p/2,-h.height*p/2,h.width*p,h.height*p),H.restore()},Xt=null;n("pn").addEventListener("pointerdown",H=>{let $=H.target.dataset?.ed;$&&(H.target.setPointerCapture(H.pointerId),Xt={k:$,x:H.clientX,y:H.clientY,w:H.target.clientWidth,p:{...z[$]}})}),n("pn").addEventListener("pointermove",H=>{Xt&&(z[Xt.k].x=g(Xt.p.x+(H.clientX-Xt.x)/Xt.w,-1.5,1.5),z[Xt.k].y=g(Xt.p.y+(H.clientY-Xt.y)/Xt.w,-1.5,1.5),Dn(Xt.k))});for(let H of["pointerup","pointercancel"])n("pn").addEventListener(H,()=>{Xt&&(Xt=null,lt())});n("fFoto").onchange=async H=>{let $=H.target.files[0],Z=ni;if(H.target.value="",!!$)try{let h=URL.createObjectURL($),p=await Ot(h),d=document.createElement("canvas"),v=Math.min(1,720/Math.max(p.naturalWidth,p.naturalHeight));d.width=Math.round(p.naturalWidth*v),d.height=Math.round(p.naturalHeight*v),d.getContext("2d").drawImage(p,0,0,d.width,d.height),URL.revokeObjectURL(h),z[Z]={q:z[Z]?.q||"",im:d,u:d.toDataURL("image/jpeg",.82),x:0,y:0,z:1,r:0},Dn(Z),Z!="foto"&&Te(S).n!==0&&!S.chars.slice(0,Te(S).n??1).some(E=>E.m==Z)&&(S.chars[Z=="f2"&&Te(S).n==2?1:0].m=Z,Y()),A="tokoh",ft(),Xe(),n("pn").scrollTop=0,lt(),Ge(Z=="foto"?"Foto terpasang":"Wajah terpasang, tinggal dipaskan")}catch(h){console.error(h),Ge("Foto ini tidak bisa dibuka. Coba JPG atau PNG.")}},n("pf").onclick=()=>{ni=n("pf").dataset.k,n("fFoto").click()};let ui=()=>{let H=Te(S),$=S.chars.slice(0,H.n??1).map(h=>h.m),Z=H.foto&&!z.foto?"foto":$.includes("f1")&&!z.f1?"f1":$.includes("f2")&&!z.f2?"f2":"";n("pf").hidden=!Z,n("pf").dataset.k=Z,n("pf").textContent=Z=="foto"?"Pasang fotomu":Z=="f1"?"Pasang wajahmu":"Pasang wajah ke-2"};n("fMed").onchange=async H=>{let $=H.target.files[0];if(H.target.value="",!$)return;let Z=URL.createObjectURL($);try{if($.type.startsWith("video")){let h=document.createElement("video");h.muted=!0,h.playsInline=!0,h.preload="auto",h.src=Z,await new Promise((p,d)=>{h.onloadeddata=p,h.onerror=d,setTimeout(d,15e3)}),Mt.setMedia(h),S.dur=Math.round(g(h.duration||5,1,10)*2)/2,S.caps.forEach(p=>p.b=Math.min(p.b,S.dur)),S.mus="",xe();try{let p=await ce.decodeAudioData(await $.arrayBuffer());B.asli=p,S.clips=S.clips.filter(d=>d.id!="asli"),S.clips.push({id:"asli",n:"Suara asli",t:0,v:1,p:1})}catch{Ge("Video terpasang, tapi suaranya tidak terbaca")}}else Mt.setMedia(await Ot(Z));ve=$.name,T=0,Y(),nt()}catch{Ge("File ini tidak bisa dibuka. Coba MP4, JPG, atau PNG.")}};async function Nn(H,$){let Z=await xe().decodeAudioData(H),h="k"+Date.now();B[h]=Z,S.clips.push({id:h,n:$,t:0,v:1,p:1,o:0}),O={k:"clips",i:S.clips.length-1},M||(M=!0,ct()),Y(),nt()}n("fAud").onchange=async H=>{let $=H.target.files[0];if(H.target.value="",!!$)try{await Nn(await $.arrayBuffer(),$.name.replace(/\.\w+$/,"").slice(0,18)),Ge("Audio terpasang")}catch{Ge("Audio ini tidak terbaca. Coba MP3, M4A, atau WAV.")}};async function ls(){if(ae){ae.stop();return}try{let H=await navigator.mediaDevices.getUserMedia({audio:!0}),$=new MediaRecorder(H),Z=[];de(),$.ondataavailable=h=>Z.push(h.data),$.onstop=async()=>{H.getTracks().forEach(h=>h.stop()),ae=null,clearTimeout($.tm);try{await Nn(await new Blob(Z,{type:$.mimeType}).arrayBuffer(),"Rekaman")}catch{Ge("Rekaman kosong, coba lagi")}nt()},$.start(),ae=$,$.tm=setTimeout(()=>ae&&ae.stop(),1e4),nt(),Ge("Merekam, maksimal 10 detik")}catch{ne=!0,nt(),Ge("Mikrofon tidak tersedia di sini. Rekam di perekam HP, lalu unggah audionya.")}}let rn=n("dlg"),V={},ie=null,le=null,he=self.claude;he?.use&&he.use("downloads").then(H=>le=H).catch(()=>{}),n("save").onclick=()=>{U||(rn.innerHTML=`<h2>Simpan stiker</h2><p class="n" style="margin:0 0 6px">Kualitas gambar</p><div class="row" style="margin-bottom:14px">${Object.entries(o).map(([H,$])=>`<button class="c" style="${H==S.mutu?"":"background:var(--pink2)"}" data-q="${H}" aria-pressed="${H==S.mutu}">${$.n}</button>`).join("")}</div><div class="op"><button class="b h" data-s="mp4">MP4 bersuara<small>untuk stiker WhatsApp</small></button><button class="b" data-s="webp">WebP bergerak<small>tanpa suara, di bawah 500 KB</small></button><button class="b" data-s="png">PNG diam<small>gambar pada posisi sekarang</small></button><button class="b" data-s="x" style="justify-content:center;background:none">Tutup</button></div>`,rn.open||rn.showModal())},rn.addEventListener("cancel",()=>{V.stop=!0}),rn.onclick=async H=>{let $=H.target.closest("[data-q]")?.dataset.q;if($){K=S.mutu=$,Y(),A=="latar"&&Xe(),rn.querySelectorAll("[data-q]").forEach(h=>{h.setAttribute("aria-pressed",h.dataset.q==$),h.style.cssText=h.dataset.q==$?"":"background:var(--pink2)"});return}let Z=H.target.closest("[data-s]")?.dataset.s;if(Z){if(Z=="x"){V.stop=!0,rn.close();return}if(Z=="get")return ut();if(Z=="kirim")return ot();if(Z=="back")return n("save").onclick();oe(Z)}};async function oe(H){let $=Ve(),Z=Te(S),h=x(S);U=!0,de(),V={};let p=V;rn.innerHTML='<h2>Merender stiker</h2><div class="pg"><div id="pg"></div></div><p class="n" id="pt">Biarkan halaman ini tetap terbuka.</p><button class="b" data-s="x">Batal</button>';let d=v=>{let E=n("pg");E&&(E.style.width=v*100+"%")};try{if(await dt(),await document.fonts?.ready,H=="mp4"){let N=await Tn.mix(h,B);ie=await io.mp4(h,Z,N,d,p)}else H=="webp"?ie=await io.webp(h,Z,d,p):ie=await io.png(h,Z,$);if(p.stop)throw Error("batal");ie.name="stiker-"+(H=="mp4","")+Z.nm.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+"."+ie.ext,ie.url&&URL.revokeObjectURL(ie.url),ie.url=URL.createObjectURL(ie.blob);let v=H=="mp4",E=ie.blob.size/1024;rn.innerHTML=`<h2>Stiker siap</h2>${v?`<video src="${ie.url}" controls playsinline loop></video>`:`<img src="${ie.url}" alt="Hasil stiker">`}<button class="b h" style="width:100%" data-s="get">Simpan (${E>1024?(E/1024).toFixed(1)+" MB":Math.round(E)+" KB"})</button>${Ke()?'<button class="b k" style="width:100%;margin-top:8px" data-s="kirim">Bagikan ke WhatsApp atau aplikasi lain</button>':""}<p class="n" id="gm">${ie.ext=="webm"?"Browser ini hanya bisa membuat WebM. Buka studio di Chrome atau Safari terbaru untuk MP4.":ie.kind=="opus"?"Suara di file ini memakai format Opus. Kalau di WhatsApp tidak berbunyi, buka studio lewat Chrome di Android atau Safari di iPhone.":""}</p>${v?"<ol><li>Pastikan videonya ada di galeri. Di iPhone, pilih Simpan Video.</li><li>Di WhatsApp, buka chat, buka panel stiker, lalu pilih Buat stiker.</li><li>Pilih video ini, ketuk ikon audio, lalu pakai suara asli video.</li><li>Kirim. Penerima mengetuk ikon speaker untuk mendengarnya.</li></ol>":H=="webp"?'<p class="n">WebP dipasang lewat aplikasi pembuat paket stiker. Untuk stiker bersuara, pakai MP4.</p>':""}<button class="b" data-s="back">Format lain</button>`}catch(v){v.message=="batal"||p.stop||(console.error(v),rn.innerHTML=`<h2>Belum berhasil</h2><p class="n">${w(v.message||v)}</p><button class="b k" data-s="back">Coba format lain</button>`)}U=!1,F=0,T=$,$e()}let He=()=>new File([ie.blob],ie.name,{type:ie.blob.type}),Ke=()=>{try{return!self.claude&&!!navigator.canShare?.({files:[He()]})}catch{return!1}};async function ot(){try{await navigator.share({files:[He()]})}catch(H){H.name!="AbortError"&&(n("gm").textContent="Belum bisa dibagikan dari browser ini. Simpan dulu, lalu kirim dari galeri.")}}async function ut(){let H=n("gm");if(!le){let $=document.createElement("a");$.href=ie.url,$.download=ie.name,$.click(),H.textContent="Tersimpan di folder unduhan. Di iPhone, tekan Bagikan lalu Simpan Video supaya masuk galeri.";return}try{await le.save({filename:ie.name,data:ie.blob}),H.textContent="Tersimpan sebagai "+ie.name}catch($){H.textContent=$?.code=="declined"?"Penyimpanan dibatalkan. Ketuk lagi kalau mau menyimpan.":$?.code=="rate_limited"?"Tunggu sebentar, lalu ketuk lagi.":$?.code=="host_unavailable"?"Aplikasi ini belum bisa menyimpan file. Buka studio ini lewat browser di HP, lalu simpan dari sana.":"Belum bisa menyimpan di sini. Coba buka studio ini lewat browser."}}let pt=[],mt=!1,Rt=new Image;Rt.src="t.webp";let an=(H,$)=>H.foto&&z.foto||$.chars.slice(0,H.n??1).some(Z=>a[Z.m].u&&z[Z.m])||k&&z.f1&&(H.n??1);async function Vt(){mt=!0,await Rt.decode?.().catch(()=>{});let H=document.createElement("canvas");H.width=H.height=240;let $=Rt.naturalWidth>100;for(let Z of pt){let h=Lt(Ie(Z.id));if(Z.q=!$||an(Z,h),!Z.q){let p=ai.indexOf(Z),d=document.createElement("canvas");d.width=d.height=200,d.getContext("2d").drawImage(Rt,p%8*200,Math.floor(p/8)*200,200,200,0,0,200,200),Mn(Z,d)}}for(pt=pt.filter(Z=>Z.q);pt.length;){if(U||re){await new Promise(d=>setTimeout(d,12));continue}let Z=pt.shift(),h=document.createElement("canvas");h.width=h.height=200;let p=h.getContext("2d");re=!0;try{await Mt.shot({...Lt(Ie(Z.id)),mutu:"sedang"},Z,Z.th,H),p.drawImage(H,0,0,200,200)}catch(d){console.error(d)}re=!1,me="",Mn(Z,h),await new Promise(d=>setTimeout(d,20))}mt=!1}let Mn=(H,$)=>{ze[H.id]=$;let Z=document.querySelector(`[data-th="${H.id}"]`);Z&&(Z.done=0,Tt())},Dt=0;async function dt(H){let $=new Set(S.caps.map(p=>p.f)),Z={meme:"Anton",komik:"Luckiest+Guy",tangan:"Gaegu:wght@700",gelembung:"Rubik+Bubbles",ketik:"Courier+Prime:wght@700"},h=Object.keys(Z).filter(p=>(H||$.has(p))&&!dt[p]);if(h.length)for(let p of h){dt[p]=1;let d=document.createElement("link");d.rel="stylesheet",d.href="https://fonts.googleapis.com/css2?family="+Z[p]+"&display=swap",document.head.append(d),await new Promise(E=>{d.onload=d.onerror=E,setTimeout(E,4e3)});let v=r[p];await document.fonts?.load(`${v[1]} 40px ${v[2]}`).catch(()=>{}),ge++}}async function Hn(H){let $=H?.st,Z={};try{Z=JSON.parse(localStorage.getItem(C))||{}}catch{}ee=!!Z.lock,K=o[Z.mutu]?Z.mutu:"sedang",k=!!Z.utama,$=$||Z.st,S=$&&ai.some(h=>h.id==$.tpl)?{...Ie($.tpl),...$}:Ie("jepret"),S.clips=(S.clips||[]).filter(h=>B[h.id]),S.sfx=S.sfx.filter(h=>Tn.S[h.s]),S.chars.forEach(h=>{t[h.sp]||(h.sp="polos"),m(h)}),s[S.bg]||(S.bg="putih"),o[S.mutu]||(S.mutu=K),b=Tn.MU[S.mus]?.[1]||b,ft(),Xe(),ct(),Y();try{Mt.init(),await Mt.load(S)}catch(h){throw n("wr").innerHTML='<p style="padding:20px;background:#fff;border-radius:12px">Gambar belum bisa dimuat. Muat ulang halaman, atau buka lewat Chrome atau Safari terbaru.</p>',h}for(let h of["foto","f1","f2"]){let p=Z.ph?.[h];if(p?.u)try{let d=await Ot(p.u);z[h]={...p,im:d}}catch{}}for(let h in z)Dn(h);Xe(),dt(),D=!0,requestAnimationFrame(it),lt()}self.claude?.hot?.snapshot?.(()=>({st:{...S,clips:[]}})),self.claude?.hot?.ready?self.claude.hot.ready(Hn):Hn(self.claude?.hot?.data),addEventListener("keydown",H=>{H.target.matches("input,textarea")||rn.open||(H.code=="Space"&&H.target==document.body&&(H.preventDefault(),n("pl").click()),(H.ctrlKey||H.metaKey)&&H.key=="z"&&(H.preventDefault(),n(H.shiftKey?"redo":"undo").click()))}),self.__st={get st(){return S},clips:B,ph:z}}

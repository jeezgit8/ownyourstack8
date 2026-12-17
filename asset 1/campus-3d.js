(()=>{var Yo="170";var Yl=0,ac=1,ql=2;var pl=1,qo=2,xn=3,On=0,Ce=1,yn=2,Nn=0,Ti=1,oc=2,cc=3,lc=4,Zl=5,Zn=100,Jl=101,$l=102,Kl=103,Ql=104,jl=200,th=201,eh=202,nh=203,xa=204,va=205,ih=206,sh=207,rh=208,ah=209,oh=210,ch=211,lh=212,hh=213,uh=214,ya=0,Ma=1,Sa=2,Ci=3,ba=4,Ea=5,Ta=6,wa=7,ml=0,dh=1,fh=2,Fn=0,ph=1,mh=2,gh=3,Zo=4,_h=5,xh=6,vh=7;var gl=300,Ii=301,Pi=302,Aa=303,Ra=304,Lr=306,as=1e3,$n=1001,Ca=1002,sn=1003,yh=1004;var bs=1005;var ln=1006,Or=1007;var Kn=1008;var Tn=1009,_l=1010,xl=1011,os=1012,Jo=1013,Qn=1014,Mn=1015,Ms=1016,$o=1017,Ko=1018,Li=1020,vl=35902,yl=1021,Ml=1022,nn=1023,Sl=1024,bl=1025,wi=1026,Di=1027,El=1028,Qo=1029,Tl=1030,jo=1031;var tc=1033,Ks=33776,Qs=33777,js=33778,tr=33779,Ia=35840,Pa=35841,La=35842,Da=35843,Ua=36196,Na=37492,Fa=37496,Oa=37808,Ba=37809,za=37810,ka=37811,Va=37812,Ha=37813,Ga=37814,Wa=37815,Xa=37816,Ya=37817,qa=37818,Za=37819,Ja=37820,$a=37821,er=36492,Ka=36494,Qa=36495,wl=36283,ja=36284,to=36285,eo=36286;var nr=2300,no=2301,Br=2302,hc=2400,uc=2401,dc=2402;var Mh=3200,Sh=3201;var Al=0,bh=1,Dn="",be="srgb",ki="srgb-linear",Dr="linear",oe="srgb";var ri=7680;var fc=519,Eh=512,Th=513,wh=514,Rl=515,Ah=516,Rh=517,Ch=518,Ih=519,io=35044;var pc="300 es",Sn=2e3,ir=2001,Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zr=Math.PI/180,so=180/Math.PI;function bn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[i&255]+we[i>>8&255]+we[i>>16&255]+we[i>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function Ph(i,t){return(i%t+t)%t}function kr(i,t,e){return(1-e)*i+e*t}function cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],S=s[0],m=s[3],u=s[6],T=s[1],M=s[4],_=s[7],P=s[2],A=s[5],C=s[8];return r[0]=a*S+o*T+c*P,r[3]=a*m+o*M+c*A,r[6]=a*u+o*_+c*C,r[1]=l*S+h*T+d*P,r[4]=l*m+h*M+d*A,r[7]=l*u+h*_+d*C,r[2]=f*S+p*T+g*P,r[5]=f*m+p*M+g*A,r[8]=f*u+p*_+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=e*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=d*S,t[1]=(s*l-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=f*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-o*e)*S,t[6]=p*S,t[7]=(n*c-l*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vr.makeScale(t,e)),this}rotate(t){return this.premultiply(Vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vr=new Xt;function Cl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){let i=cs("canvas");return i.style.display="block",i}var mc={};function ts(i){i in mc||(mc[i]=!0,console.warn(i))}function Dh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Uh(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var te={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(i.r=En(i.r),i.g=En(i.g),i.b=En(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(i.r=Ai(i.r),i.g=Ai(i.g),i.b=Ai(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Dn?Dr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function En(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ai(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gc=[.64,.33,.3,.6,.15,.06],_c=[.2126,.7152,.0722],xc=[.3127,.329],vc=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[ki]:{primaries:gc,whitePoint:xc,transfer:Dr,toXYZ:vc,fromXYZ:yc,luminanceCoefficients:_c,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:gc,whitePoint:xc,transfer:oe,toXYZ:vc,fromXYZ:yc,luminanceCoefficients:_c,outputColorSpaceConfig:{drawingBufferColorSpace:be}}});var ai,ro=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ai===void 0&&(ai=cs("canvas")),ai.width=t.width,ai.height=t.height;let n=ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=cs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=En(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(En(e[n]/255)*255):e[n]=En(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fh=0,sr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hr(s[a].image)):r.push(Hr(s[a]))}else r=Hr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hr(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Oh=0,Fe=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,s=$n,r=ln,a=Kn,o=nn,c=Tn,l=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=bn(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=gl;Fe.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],g=c[9],S=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+S)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(p+1)/2,P=(u+1)/2,A=(h+f)/4,C=(d+S)/4,I=(g+m)/4;return M>_&&M>P?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=C/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=I/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=I/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(d-S)*(d-S)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-S)/T,this.z=(f-h)/T,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends Bn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Fe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new sr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rr=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],S=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=S;return}if(d!==S||c!==f||l!==p||h!==g){let m=1-o,u=c*f+l*p+h*g+d*S,T=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let P=Math.sqrt(M),A=Math.atan2(P,u*T);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}let _=o*T;if(c=c*m+f*_,l=l*m+p*_,h=h*m+g*_,d=d*m+S*_,m===1-o){let P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*p-l*f,t[e+1]=c*g+h*f+l*d-o*p,t[e+2]=l*g+h*p+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"YZX":this._x=f*h*d+l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d-f*p*g;break;case"XZY":this._x=f*h*d-l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gr.copy(this).projectOnVector(t),this.sub(Gr)}reflect(t){return this.sub(Gr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gr=new D,Mc=new zn,jn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,je):je.fromBufferAttribute(r,a),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Es.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)),Es.applyMatrix4(t.matrixWorld),this.union(Es)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qi),Ts.subVectors(this.max,qi),oi.subVectors(t.a,qi),ci.subVectors(t.b,qi),li.subVectors(t.c,qi),An.subVectors(ci,oi),Rn.subVectors(li,ci),Vn.subVectors(oi,li);let e=[0,-An.z,An.y,0,-Rn.z,Rn.y,0,-Vn.z,Vn.y,An.z,0,-An.x,Rn.z,0,-Rn.x,Vn.z,0,-Vn.x,-An.y,An.x,0,-Rn.y,Rn.x,0,-Vn.y,Vn.x,0];return!Wr(e,oi,ci,li,Ts)||(e=[1,0,0,0,1,0,0,0,1],!Wr(e,oi,ci,li,Ts))?!1:(ws.crossVectors(An,Rn),e=[ws.x,ws.y,ws.z],Wr(e,oi,ci,li,Ts))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fn=[new D,new D,new D,new D,new D,new D,new D,new D],je=new D,Es=new jn,oi=new D,ci=new D,li=new D,An=new D,Rn=new D,Vn=new D,qi=new D,Ts=new D,ws=new D,Hn=new D;function Wr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hn.fromArray(i,r);let o=s.x*Math.abs(Hn.x)+s.y*Math.abs(Hn.y)+s.z*Math.abs(Hn.z),c=t.dot(Hn),l=e.dot(Hn),h=n.dot(Hn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Bh=new jn,Zi=new D,Xr=new D,ls=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zi.subVectors(t,this.center);let e=Zi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zi.copy(t.center).add(Xr)),this.expandByPoint(Zi.copy(t.center).sub(Xr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pn=new D,Yr=new D,As=new D,Cn=new D,qr=new D,Rs=new D,Zr=new D,co=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yr.copy(t).add(e).multiplyScalar(.5),As.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(Yr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(As),o=Cn.dot(this.direction),c=-Cn.dot(As),l=Cn.lengthSq(),h=Math.abs(1-a*a),d,f,p,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let S=1/h;d*=S,f*=S,p=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yr).addScaledVector(As,f),p}intersectSphere(t,e){pn.subVectors(t.center,this.origin);let n=pn.dot(this.direction),s=pn.dot(pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,n,s,r){qr.subVectors(e,t),Rs.subVectors(n,t),Zr.crossVectors(qr,Rs);let a=this.direction.dot(Zr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cn.subVectors(this.origin,t);let c=o*this.direction.dot(Rs.crossVectors(Cn,Rs));if(c<0)return null;let l=o*this.direction.dot(qr.cross(Cn));if(l<0||c+l>a)return null;let h=-o*Cn.dot(Zr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,f,p,g,S,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,p,g,S,m)}set(t,e,n,s,r,a,o,c,l,h,d,f,p,g,S,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=S,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/hi.setFromMatrixColumn(t,0).length(),r=1/hi.setFromMatrixColumn(t,1).length(),a=1/hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*d,g=o*h,S=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=f-S*l,e[9]=-o*c,e[2]=S-f*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,p=c*d,g=l*h,S=l*d;e[0]=f+S*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=S+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,p=c*d,g=l*h,S=l*d;e[0]=f-S*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=S-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,p=a*d,g=o*h,S=o*d;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+S,e[1]=c*d,e[5]=S*l+f,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,g=o*c,S=o*l;e[0]=c*h,e[4]=S-f*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*d+g,e[10]=f-S*d}else if(t.order==="XZY"){let f=a*c,p=a*l,g=o*c,S=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+S,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=S*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zh,t,kh)}lookAt(t,e,n){let s=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),In.crossVectors(n,He),In.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),In.crossVectors(n,He)),In.normalize(),Cs.crossVectors(He,In),s[0]=In.x,s[4]=Cs.x,s[8]=He.x,s[1]=In.y,s[5]=Cs.y,s[9]=He.y,s[2]=In.z,s[6]=Cs.z,s[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],S=n[6],m=n[10],u=n[14],T=n[3],M=n[7],_=n[11],P=n[15],A=s[0],C=s[4],I=s[8],b=s[12],v=s[1],R=s[5],H=s[9],k=s[13],G=s[2],K=s[6],V=s[10],rt=s[14],X=s[3],pt=s[7],Mt=s[11],St=s[15];return r[0]=a*A+o*v+c*G+l*X,r[4]=a*C+o*R+c*K+l*pt,r[8]=a*I+o*H+c*V+l*Mt,r[12]=a*b+o*k+c*rt+l*St,r[1]=h*A+d*v+f*G+p*X,r[5]=h*C+d*R+f*K+p*pt,r[9]=h*I+d*H+f*V+p*Mt,r[13]=h*b+d*k+f*rt+p*St,r[2]=g*A+S*v+m*G+u*X,r[6]=g*C+S*R+m*K+u*pt,r[10]=g*I+S*H+m*V+u*Mt,r[14]=g*b+S*k+m*rt+u*St,r[3]=T*A+M*v+_*G+P*X,r[7]=T*C+M*R+_*K+P*pt,r[11]=T*I+M*H+_*V+P*Mt,r[15]=T*b+M*k+_*rt+P*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],S=t[7],m=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*p-n*c*p)+S*(+e*c*p-e*l*f+r*a*f-s*a*p+s*l*h-r*c*h)+m*(+e*l*d-e*o*p-r*a*d+n*a*p+r*o*h-n*l*h)+u*(-s*o*h-e*c*d+e*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],S=t[13],m=t[14],u=t[15],T=d*m*l-S*f*l+S*c*p-o*m*p-d*c*u+o*f*u,M=g*f*l-h*m*l-g*c*p+a*m*p+h*c*u-a*f*u,_=h*S*l-g*d*l+g*o*p-a*S*p-h*o*u+a*d*u,P=g*d*c-h*S*c-g*o*f+a*S*f+h*o*m-a*d*m,A=e*T+n*M+s*_+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=T*C,t[1]=(S*f*r-d*m*r-S*s*p+n*m*p+d*s*u-n*f*u)*C,t[2]=(o*m*r-S*c*r+S*s*l-n*m*l-o*s*u+n*c*u)*C,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*p-n*c*p)*C,t[4]=M*C,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*u+e*f*u)*C,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*u-e*c*u)*C,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*p+e*c*p)*C,t[8]=_*C,t[9]=(g*d*r-h*S*r-g*n*p+e*S*p+h*n*u-e*d*u)*C,t[10]=(a*S*r-g*o*r+g*n*l-e*S*l-a*n*u+e*o*u)*C,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*p-e*o*p)*C,t[12]=P*C,t[13]=(h*S*s-g*d*s+g*n*f-e*S*f-h*n*m+e*d*m)*C,t[14]=(g*o*s-a*S*s-g*n*c+e*S*c+a*n*m-e*o*m)*C,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*f+e*o*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,p=r*h,g=r*d,S=a*h,m=a*d,u=o*d,T=c*l,M=c*h,_=c*d,P=n.x,A=n.y,C=n.z;return s[0]=(1-(S+u))*P,s[1]=(p+_)*P,s[2]=(g-M)*P,s[3]=0,s[4]=(p-_)*A,s[5]=(1-(f+u))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+M)*C,s[9]=(m-T)*C,s[10]=(1-(f+S))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=hi.set(s[0],s[1],s[2]).length(),a=hi.set(s[4],s[5],s[6]).length(),o=hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],tn.copy(this);let l=1/r,h=1/a,d=1/o;return tn.elements[0]*=l,tn.elements[1]*=l,tn.elements[2]*=l,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=d,tn.elements[9]*=d,tn.elements[10]*=d,e.setFromRotationMatrix(tn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Sn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(o===Sn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ir)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Sn){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*l,p=(n+s)*h,g,S;if(o===Sn)g=(a+r)*d,S=-2*d;else if(o===ir)g=r*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=S,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hi=new D,tn=new fe,zh=new D(0,0,0),kh=new D(1,1,1),In=new D,Cs=new D,He=new D,Sc=new fe,bc=new zn,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bc.setFromEuler(this),this.setFromQuaternion(bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vh=0,Ec=new D,ui=new zn,mn=new fe,Is=new D,Ji=new D,Hh=new D,Gh=new zn,Tc=new D(1,0,0),wc=new D(0,1,0),Ac=new D(0,0,1),Rc={type:"added"},Wh={type:"removed"},di={type:"childadded",child:null},Jr={type:"childremoved",child:null},Ie=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new hn,n=new zn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Xt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(Tc,t)}rotateY(t){return this.rotateOnAxis(wc,t)}rotateZ(t){return this.rotateOnAxis(Ac,t)}translateOnAxis(t,e){return Ec.copy(t).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tc,t)}translateY(t){return this.translateOnAxis(wc,t)}translateZ(t){return this.translateOnAxis(Ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Is.copy(t):Is.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Ji,Is,this.up):mn.lookAt(Is,Ji,this.up),this.quaternion.setFromRotationMatrix(mn),s&&(mn.extractRotation(s.matrixWorld),ui.setFromRotationMatrix(mn),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),di.child=t,this.dispatchEvent(di),di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wh),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),di.child=t,this.dispatchEvent(di),di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,t,Hh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,Gh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ie.DEFAULT_UP=new D(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=new D,gn=new D,$r=new D,_n=new D,fi=new D,pi=new D,Cc=new D,Kr=new D,Qr=new D,jr=new D,ta=new pe,ea=new pe,na=new pe,Un=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),en.subVectors(t,e),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){en.subVectors(s,e),gn.subVectors(n,e),$r.subVectors(t,e);let a=en.dot(en),o=en.dot(gn),c=en.dot($r),l=gn.dot(gn),h=gn.dot($r),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,_n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_n.x),c.addScaledVector(a,_n.y),c.addScaledVector(o,_n.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ta.setScalar(0),ea.setScalar(0),na.setScalar(0),ta.fromBufferAttribute(t,e),ea.fromBufferAttribute(t,n),na.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ta,r.x),a.addScaledVector(ea,r.y),a.addScaledVector(na,r.z),a}static isFrontFacing(t,e,n,s){return en.subVectors(n,e),gn.subVectors(t,e),en.cross(gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),en.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fi.subVectors(s,n),pi.subVectors(r,n),Kr.subVectors(t,n);let c=fi.dot(Kr),l=pi.dot(Kr);if(c<=0&&l<=0)return e.copy(n);Qr.subVectors(t,s);let h=fi.dot(Qr),d=pi.dot(Qr);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(fi,a);jr.subVectors(t,r);let p=fi.dot(jr),g=pi.dot(jr);if(g>=0&&p<=g)return e.copy(r);let S=p*l-c*g;if(S<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(pi,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Cc.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Cc,o);let u=1/(m+S+f);return a=S*u,o=f*u,e.copy(n).addScaledVector(fi,a).addScaledVector(pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Il={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function ia(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Ph(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ia(a,r,t+1/3),this.g=ia(a,r,t),this.b=ia(a,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let n=Il[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=En(t.r),this.g=En(t.g),this.b=En(t.b),this}copyLinearToSRGB(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return te.fromWorkingColorSpace(Ae.copy(this),t),Math.round(Re(Ae.r*255,0,255))*65536+Math.round(Re(Ae.g*255,0,255))*256+Math.round(Re(Ae.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ae.copy(this),e);let n=Ae.r,s=Ae.g,r=Ae.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=be){te.fromWorkingColorSpace(Ae.copy(this),t);let e=Ae.r,n=Ae.g,s=Ae.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(Ps);let n=kr(Pn.h,Ps.h,e),s=kr(Pn.s,Ps.s,e),r=kr(Pn.l,Ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new qt;qt.NAMES=Il;var Xh=0,kn=class extends Bn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=bn(),this.name="",this.blending=Ti,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=va,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==va&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ui=class extends kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new D,Ls=new dt,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=io,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ls.fromBufferAttribute(this,e),Ls.applyMatrix3(t),this.setXY(e,Ls.x,Ls.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==io&&(t.usage=this.usage),t}};var or=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cr=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yh=0,Ze=new fe,sa=new Ie,mi=new D,Ge=new jn,$i=new jn,Me=new D,Je=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cl(t)?cr:or)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return sa.lookAt(t),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$i.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(Ge.min,$i.min),Ge.expandByPoint(Me),Me.addVectors(Ge.max,$i.max),Ge.expandByPoint(Me)):(Ge.expandByPoint($i.min),Ge.expandByPoint($i.max))}Ge.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Me.fromBufferAttribute(o,l),c&&(mi.fromBufferAttribute(t,l),Me.add(mi)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new D,c[I]=new D;let l=new D,h=new D,d=new D,f=new dt,p=new dt,g=new dt,S=new D,m=new D;function u(I,b,v){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,v),h.sub(l),d.sub(l),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(S.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[I].add(S),o[b].add(S),o[v].add(S),c[I].add(m),c[b].add(m),c[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,b=T.length;I<b;++I){let v=T[I],R=v.start,H=v.count;for(let k=R,G=R+H;k<G;k+=3)u(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new D,_=new D,P=new D,A=new D;function C(I){P.fromBufferAttribute(s,I),A.copy(P);let b=o[I];M.copy(b),M.sub(P.multiplyScalar(P.dot(b))).normalize(),_.crossVectors(A,b);let R=_.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,R)}for(let I=0,b=T.length;I<b;++I){let v=T[I],R=v.start,H=v.count;for(let k=R,G=R+H;k<G;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),S=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*h;for(let u=0;u<h;u++)f[g++]=l[p++]}return new Xe(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ic=new fe,Gn=new co,Ds=new ls,Pc=new D,Us=new D,Ns=new D,Fs=new D,ra=new D,Os=new D,Lc=new D,Bs=new D,Ne=class extends Ie{constructor(t=new Je,e=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Os.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(ra.fromBufferAttribute(d,t),a?Os.addScaledVector(ra,h):Os.addScaledVector(ra.sub(e),h))}e.add(Os)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(r),Gn.copy(t.ray).recast(t.near),!(Ds.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(Ds,Pc)===null||Gn.origin.distanceToSquared(Pc)>(t.far-t.near)**2))&&(Ic.copy(r).invert(),Gn.copy(t.ray).applyMatrix4(Ic),!(n.boundingBox!==null&&Gn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=f.length;g<S;g++){let m=f[g],u=a[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,P=M;_<P;_+=3){let A=o.getX(_),C=o.getX(_+1),I=o.getX(_+2);s=zs(this,u,t,n,l,h,d,A,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=g,u=S;m<u;m+=3){let T=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=zs(this,a,t,n,l,h,d,T,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,S=f.length;g<S;g++){let m=f[g],u=a[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,P=M;_<P;_+=3){let A=_,C=_+1,I=_+2;s=zs(this,u,t,n,l,h,d,A,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let m=g,u=S;m<u;m+=3){let T=m,M=m+1,_=m+2;s=zs(this,a,t,n,l,h,d,T,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function qh(i,t,e,n,s,r,a,o){let c;if(t.side===Ce?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===On,o),c===null)return null;Bs.copy(o),Bs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bs);return l<e.near||l>e.far?null:{distance:l,point:Bs.clone(),object:i}}function zs(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Us),i.getVertexPosition(c,Ns),i.getVertexPosition(l,Fs);let h=qh(i,t,e,n,Us,Ns,Fs,Lc);if(h){let d=new D;Un.getBarycoord(Lc,Us,Ns,Fs,d),s&&(h.uv=Un.getInterpolatedAttribute(s,o,c,l,d,new dt)),r&&(h.uv1=Un.getInterpolatedAttribute(r,o,c,l,d,new dt)),a&&(h.normal=Un.getInterpolatedAttribute(a,o,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new D,materialIndex:0};Un.getNormal(Us,Ns,Fs,f.normal),h.face=f,h.barycoord=d}return h}var ti=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(d,2));function g(S,m,u,T,M,_,P,A,C,I,b){let v=_/C,R=P/I,H=_/2,k=P/2,G=A/2,K=C+1,V=I+1,rt=0,X=0,pt=new D;for(let Mt=0;Mt<V;Mt++){let St=Mt*R-k;for(let Ft=0;Ft<K;Ft++){let ee=Ft*v-H;pt[S]=ee*T,pt[m]=St*M,pt[u]=G,l.push(pt.x,pt.y,pt.z),pt[S]=0,pt[m]=0,pt[u]=A>0?1:-1,h.push(pt.x,pt.y,pt.z),d.push(Ft/C),d.push(1-Mt/I),rt+=1}}for(let Mt=0;Mt<I;Mt++)for(let St=0;St<C;St++){let Ft=f+St+K*Mt,ee=f+St+K*(Mt+1),J=f+(St+1)+K*(Mt+1),ct=f+(St+1)+K*Mt;c.push(Ft,ee,ct),c.push(ee,J,ct),X+=6}o.addGroup(p,X,b),p+=X,f+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function De(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function Zh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Jh={clone:Ni,merge:De},$h=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$h,this.fragmentShader=Kh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=Zh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},lr=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Sn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ln=new D,Dc=new dt,Uc=new dt,Ue=class extends lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,Dc,Uc),e.subVectors(Uc,Dc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gi=-90,_i=1,lo=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(gi,_i,t,e);s.layers=this.layers,this.add(s);let r=new Ue(gi,_i,t,e);r.layers=this.layers,this.add(r);let a=new Ue(gi,_i,t,e);a.layers=this.layers,this.add(a);let o=new Ue(gi,_i,t,e);o.layers=this.layers,this.add(o);let c=new Ue(gi,_i,t,e);c.layers=this.layers,this.add(c);let l=new Ue(gi,_i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hr=class extends Fe{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ii,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ho=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:Nn});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=ln),new lo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},aa=new D,Qh=new D,jh=new Xt,vn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=aa.subVectors(n,e).cross(Qh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jh.getNormalMatrix(t),s=this.coplanarPoint(aa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wn=new ls,ks=new D,hs=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],S=s[10],m=s[11],u=s[12],T=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-p,_-u).normalize(),n[1].setComponents(c+r,f+l,m+p,_+u).normalize(),n[2].setComponents(c+a,f+h,m+g,_+T).normalize(),n[3].setComponents(c-a,f-h,m-g,_-T).normalize(),n[4].setComponents(c-o,f-d,m-S,_-M).normalize(),e===Sn)n[5].setComponents(c+o,f+d,m+S,_+M).normalize();else if(e===ir)n[5].setComponents(o,d,S,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(t){return Wn.center.set(0,0,0),Wn.radius=.7071067811865476,Wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ks.x=s.normal.x>0?t.max.x:t.min.x,ks.y=s.normal.y>0?t.max.y:t.min.y,ks.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ks)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ll(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tu(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],S=d[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++f,d[f]=S)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let S=d[p];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Fi=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,p=[],g=[],S=[],m=[];for(let u=0;u<h;u++){let T=u*f-a;for(let M=0;M<l;M++){let _=M*d-r;g.push(_,-T,0),S.push(0,0,1),m.push(M/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let T=0;T<o;T++){let M=T+l*u,_=T+l*(u+1),P=T+1+l*(u+1),A=T+1+l*u;p.push(M,_,A),p.push(_,P,A)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(S,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nu=`#ifdef USE_ALPHAHASH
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
#endif`,iu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,su=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,au=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ou=`#ifdef USE_AOMAP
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
#endif`,cu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,du=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pu=`#ifdef USE_IRIDESCENCE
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
#endif`,mu=`#ifdef USE_BUMPMAP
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
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Eu=`#define PI 3.141592653589793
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
} // validated`,Tu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wu=`vec3 transformedNormal = objectNormal;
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
#endif`,Au=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Du=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Uu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ku=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hu=`#ifdef USE_GRADIENTMAP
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
}`,Gu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yu=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,qu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$u=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qu=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,ju=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,td=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,id=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ad=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,od=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ld=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hd=`#if defined( USE_POINTS_UV )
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
#endif`,ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bd=`#ifdef USE_NORMALMAP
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
#endif`,Ed=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Td=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ad=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,Id=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ld=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ud=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Od=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vd=`#ifdef USE_SKINNING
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
#endif`,Hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,Wd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qd=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zd=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jd=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ef=`uniform sampler2D t2D;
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
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,af=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,of=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,cf=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lf=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,hf=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,df=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pf=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mf=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,gf=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,_f=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,xf=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,vf=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,yf=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Mf=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,Sf=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bf=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,Ef=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Tf=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,wf=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Af=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,Rf=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Cf=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,If=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Pf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,Lf=`uniform vec3 color;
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
}`,Df=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,Uf=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Yt={alphahash_fragment:eu,alphahash_pars_fragment:nu,alphamap_fragment:iu,alphamap_pars_fragment:su,alphatest_fragment:ru,alphatest_pars_fragment:au,aomap_fragment:ou,aomap_pars_fragment:cu,batching_pars_vertex:lu,batching_vertex:hu,begin_vertex:uu,beginnormal_vertex:du,bsdfs:fu,iridescence_fragment:pu,bumpmap_pars_fragment:mu,clipping_planes_fragment:gu,clipping_planes_pars_fragment:_u,clipping_planes_pars_vertex:xu,clipping_planes_vertex:vu,color_fragment:yu,color_pars_fragment:Mu,color_pars_vertex:Su,color_vertex:bu,common:Eu,cube_uv_reflection_fragment:Tu,defaultnormal_vertex:wu,displacementmap_pars_vertex:Au,displacementmap_vertex:Ru,emissivemap_fragment:Cu,emissivemap_pars_fragment:Iu,colorspace_fragment:Pu,colorspace_pars_fragment:Lu,envmap_fragment:Du,envmap_common_pars_fragment:Uu,envmap_pars_fragment:Nu,envmap_pars_vertex:Fu,envmap_physical_pars_fragment:qu,envmap_vertex:Ou,fog_vertex:Bu,fog_pars_vertex:zu,fog_fragment:ku,fog_pars_fragment:Vu,gradientmap_pars_fragment:Hu,lightmap_pars_fragment:Gu,lights_lambert_fragment:Wu,lights_lambert_pars_fragment:Xu,lights_pars_begin:Yu,lights_toon_fragment:Zu,lights_toon_pars_fragment:Ju,lights_phong_fragment:$u,lights_phong_pars_fragment:Ku,lights_physical_fragment:Qu,lights_physical_pars_fragment:ju,lights_fragment_begin:td,lights_fragment_maps:ed,lights_fragment_end:nd,logdepthbuf_fragment:id,logdepthbuf_pars_fragment:sd,logdepthbuf_pars_vertex:rd,logdepthbuf_vertex:ad,map_fragment:od,map_pars_fragment:cd,map_particle_fragment:ld,map_particle_pars_fragment:hd,metalnessmap_fragment:ud,metalnessmap_pars_fragment:dd,morphinstance_vertex:fd,morphcolor_vertex:pd,morphnormal_vertex:md,morphtarget_pars_vertex:gd,morphtarget_vertex:_d,normal_fragment_begin:xd,normal_fragment_maps:vd,normal_pars_fragment:yd,normal_pars_vertex:Md,normal_vertex:Sd,normalmap_pars_fragment:bd,clearcoat_normal_fragment_begin:Ed,clearcoat_normal_fragment_maps:Td,clearcoat_pars_fragment:wd,iridescence_pars_fragment:Ad,opaque_fragment:Rd,packing:Cd,premultiplied_alpha_fragment:Id,project_vertex:Pd,dithering_fragment:Ld,dithering_pars_fragment:Dd,roughnessmap_fragment:Ud,roughnessmap_pars_fragment:Nd,shadowmap_pars_fragment:Fd,shadowmap_pars_vertex:Od,shadowmap_vertex:Bd,shadowmask_pars_fragment:zd,skinbase_vertex:kd,skinning_pars_vertex:Vd,skinning_vertex:Hd,skinnormal_vertex:Gd,specularmap_fragment:Wd,specularmap_pars_fragment:Xd,tonemapping_fragment:Yd,tonemapping_pars_fragment:qd,transmission_fragment:Zd,transmission_pars_fragment:Jd,uv_pars_fragment:$d,uv_pars_vertex:Kd,uv_vertex:Qd,worldpos_vertex:jd,background_vert:tf,background_frag:ef,backgroundCube_vert:nf,backgroundCube_frag:sf,cube_vert:rf,cube_frag:af,depth_vert:of,depth_frag:cf,distanceRGBA_vert:lf,distanceRGBA_frag:hf,equirect_vert:uf,equirect_frag:df,linedashed_vert:ff,linedashed_frag:pf,meshbasic_vert:mf,meshbasic_frag:gf,meshlambert_vert:_f,meshlambert_frag:xf,meshmatcap_vert:vf,meshmatcap_frag:yf,meshnormal_vert:Mf,meshnormal_frag:Sf,meshphong_vert:bf,meshphong_frag:Ef,meshphysical_vert:Tf,meshphysical_frag:wf,meshtoon_vert:Af,meshtoon_frag:Rf,points_vert:Cf,points_frag:If,shadow_vert:Pf,shadow_frag:Lf,sprite_vert:Df,sprite_frag:Uf},xt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},on={basic:{uniforms:De([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:De([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:De([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:De([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:De([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:De([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:De([xt.points,xt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:De([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:De([xt.common,xt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:De([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:De([xt.sprite,xt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:De([xt.common,xt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:De([xt.lights,xt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};on.physical={uniforms:De([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Vs={r:0,b:0,g:0},Xn=new hn,Nf=new fe;function Ff(i,t,e,n,s,r,a){let o=new qt(0),c=r===!0?0:1,l,h,d=null,f=0,p=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function S(T){let M=!1,_=g(T);_===null?u(o,c):_&&_.isColor&&(u(_,1),M=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===Lr)?(h===void 0&&(h=new Ne(new ti(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Ni(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xn.copy(M.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Nf.makeRotationFromEuler(Xn)),h.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,(d!==_||f!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,f=_.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ne(new Fi(2,2),new $e({name:"BackgroundMaterial",uniforms:Ni(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function u(T,M){T.getRGB(Vs,Pl(i)),n.buffers.color.setClear(Vs.r,Vs.g,Vs.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),c=M,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,u(o,c)},render:S,addToRenderList:m}}function Of(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(v,R,H,k,G){let K=!1,V=d(k,H,R);r!==V&&(r=V,l(r.object)),K=p(v,k,H,G),K&&g(v,k,H,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,_(v,R,H,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,R,H){let k=H.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let K=G[R.id];K===void 0&&(K={},G[R.id]=K);let V=K[k];return V===void 0&&(V=f(c()),K[k]=V),V}function f(v){let R=[],H=[],k=[];for(let G=0;G<e;G++)R[G]=0,H[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:k,object:v,attributes:{},index:null}}function p(v,R,H,k){let G=r.attributes,K=R.attributes,V=0,rt=H.getAttributes();for(let X in rt)if(rt[X].location>=0){let Mt=G[X],St=K[X];if(St===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(St=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(St=v.instanceColor)),Mt===void 0||Mt.attribute!==St||St&&Mt.data!==St.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function g(v,R,H,k){let G={},K=R.attributes,V=0,rt=H.getAttributes();for(let X in rt)if(rt[X].location>=0){let Mt=K[X];Mt===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(Mt=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(Mt=v.instanceColor));let St={};St.attribute=Mt,Mt&&Mt.data&&(St.data=Mt.data),G[X]=St,V++}r.attributes=G,r.attributesNum=V,r.index=k}function S(){let v=r.newAttributes;for(let R=0,H=v.length;R<H;R++)v[R]=0}function m(v){u(v,0)}function u(v,R){let H=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;H[v]=1,k[v]===0&&(i.enableVertexAttribArray(v),k[v]=1),G[v]!==R&&(i.vertexAttribDivisor(v,R),G[v]=R)}function T(){let v=r.newAttributes,R=r.enabledAttributes;for(let H=0,k=R.length;H<k;H++)R[H]!==v[H]&&(i.disableVertexAttribArray(H),R[H]=0)}function M(v,R,H,k,G,K,V){V===!0?i.vertexAttribIPointer(v,R,H,G,K):i.vertexAttribPointer(v,R,H,k,G,K)}function _(v,R,H,k){S();let G=k.attributes,K=H.getAttributes(),V=R.defaultAttributeValues;for(let rt in K){let X=K[rt];if(X.location>=0){let pt=G[rt];if(pt===void 0&&(rt==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),rt==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor)),pt!==void 0){let Mt=pt.normalized,St=pt.itemSize,Ft=t.get(pt);if(Ft===void 0)continue;let ee=Ft.buffer,J=Ft.type,ct=Ft.bytesPerElement,At=J===i.INT||J===i.UNSIGNED_INT||pt.gpuType===Jo;if(pt.isInterleavedBufferAttribute){let ht=pt.data,Ut=ht.stride,kt=pt.offset;if(ht.isInstancedInterleavedBuffer){for(let Bt=0;Bt<X.locationSize;Bt++)u(X.location+Bt,ht.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Bt=0;Bt<X.locationSize;Bt++)m(X.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Bt=0;Bt<X.locationSize;Bt++)M(X.location+Bt,St/X.locationSize,J,Mt,Ut*ct,(kt+St/X.locationSize*Bt)*ct,At)}else{if(pt.isInstancedBufferAttribute){for(let ht=0;ht<X.locationSize;ht++)u(X.location+ht,pt.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let ht=0;ht<X.locationSize;ht++)m(X.location+ht);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ht=0;ht<X.locationSize;ht++)M(X.location+ht,St/X.locationSize,J,Mt,St*ct,St/X.locationSize*ht*ct,At)}}else if(V!==void 0){let Mt=V[rt];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(X.location,Mt);break;case 3:i.vertexAttrib3fv(X.location,Mt);break;case 4:i.vertexAttrib4fv(X.location,Mt);break;default:i.vertexAttrib1fv(X.location,Mt)}}}}T()}function P(){I();for(let v in n){let R=n[v];for(let H in R){let k=R[H];for(let G in k)h(k[G].object),delete k[G];delete R[H]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let H in R){let k=R[H];for(let G in k)h(k[G].object),delete k[G];delete R[H]}delete n[v.id]}function C(v){for(let R in n){let H=n[R];if(H[v.id]===void 0)continue;let k=H[v.id];for(let G in k)h(k[G].object),delete k[G];delete H[v.id]}}function I(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:S,enableAttribute:m,disableUnusedAttributes:T}}function Bf(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function c(l,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let S=0;S<d;S++)g+=h[S]*f[S];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function zf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==nn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let I=C===Ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Tn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Mn&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:P,maxSamples:A}}function kf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let T=r?0:n,M=T*4,_=u.clippingState||null;c.value=_,_=h(g,f,M,p);for(let P=0;P!==M;++P)_[P]=e[P];u.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,g){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=c.value,g!==!0||m===null){let u=p+S*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,_=p;M!==S;++M,_+=4)a.copy(d[M]).applyMatrix4(T,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}function Vf(i){let t=new WeakMap;function e(a,o){return o===Aa?a.mapping=Ii:o===Ra&&(a.mapping=Pi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Aa||o===Ra)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ho(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ur=class extends lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bi=4,Nc=[.125,.215,.35,.446,.526,.582],Jn=20,oa=new ur,Fc=new qt,ca=null,la=0,ha=0,ua=!1,qn=(1+Math.sqrt(5))/2,xi=1/qn,Oc=[new D(-qn,xi,0),new D(qn,xi,0),new D(-xi,0,qn),new D(xi,0,qn),new D(0,qn,-xi),new D(0,qn,xi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],dr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ca=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ha=this._renderer.getActiveMipmapLevel(),ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ca,la,ha),this._renderer.xr.enabled=ua,t.scissorTest=!1,Hs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ii||t.mapping===Pi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ca=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ha=this._renderer.getActiveMipmapLevel(),ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Ms,format:nn,colorSpace:ki,depthBuffer:!1},s=Bc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hf(r)),this._blurMaterial=Gf(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,oa)}_sceneToCubeUV(t,e,n,s){let o=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Fc),h.toneMapping=Fn,h.autoClear=!1;let p=new Ui({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),g=new Ne(new ti,p),S=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,S=!0):(p.color.copy(Fc),S=!0);for(let u=0;u<6;u++){let T=u%3;T===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):T===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));let M=this._cubeSize;Hs(s,T*M,u>2?M:0,M,M),h.setRenderTarget(s),S&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ii||t.mapping===Pi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Hs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,oa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Oc[(s-r-1)%Oc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ne(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Jn-1),S=r/g,m=isFinite(r)?1+Math.floor(h*S):Jn;m>Jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Jn}`);let u=[],T=0;for(let C=0;C<Jn;++C){let I=C/S,b=Math.exp(-I*I/2);u.push(b),C===0?T+=b:C<m&&(T+=2*b)}for(let C=0;C<u.length;C++)u[C]=u[C]/T;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let _=this._sizeLods[s],P=3*_*(s>M-bi?s-M+bi:0),A=4*(this._cubeSize-_);Hs(e,P,A,3*_,2*_),c.setRenderTarget(e),c.render(d,oa)}};function Hf(i){let t=[],e=[],n=[],s=i,r=i-bi+1+Nc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-bi?c=Nc[a-i+bi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,S=3,m=2,u=1,T=new Float32Array(S*g*p),M=new Float32Array(m*g*p),_=new Float32Array(u*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,I=A>2?0:-1,b=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];T.set(b,S*g*A),M.set(f,m*g*A);let v=[A,A,A,A,A,A];_.set(v,u*g*A)}let P=new Je;P.setAttribute("position",new Xe(T,S)),P.setAttribute("uv",new Xe(M,m)),P.setAttribute("faceIndex",new Xe(_,u)),t.push(P),s>bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bc(i,t,e){let n=new wn(i,t,e);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gf(i,t,e){let n=new Float32Array(Jn),s=new D(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ec(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function zc(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function kc(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function ec(){return`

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
	`}function Wf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Aa||c===Ra,h=c===Ii||c===Pi;if(l||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new dr(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new dr(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Xf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yf(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let S=f.morphAttributes[g];for(let m=0,u=S.length;m<u;m++)t.remove(S[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let S=p[g];for(let m=0,u=S.length;m<u;m++)t.update(S[m],i.ARRAY_BUFFER)}}function l(d){let f=[],p=d.index,g=d.attributes.position,S=0;if(p!==null){let T=p.array;S=p.version;for(let M=0,_=T.length;M<_;M+=3){let P=T[M+0],A=T[M+1],C=T[M+2];f.push(P,A,A,C,C,P)}}else if(g!==void 0){let T=g.array;S=g.version;for(let M=0,_=T.length/3-1;M<_;M+=3){let P=M+0,A=M+1,C=M+2;f.push(P,A,A,C,C,P)}}else return;let m=new(Cl(f)?cr:or)(f,1);m.version=S;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function qf(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function d(f,p,g,S){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)l(f[u]/a,p[u],S[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,S,0,g);let u=0;for(let T=0;T<g;T++)u+=p[T]*S[T];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Zf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jf(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let b=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),S===!0&&(M=3);let _=o.attributes.position.count*M,P=1;_>t.maxTextureSize&&(P=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*P*4*d),C=new rr(A,_,P,d);C.type=Mn,C.needsUpdate=!0;let I=M*4;for(let v=0;v<d;v++){let R=m[v],H=u[v],k=T[v],G=_*P*4*v;for(let K=0;K<R.count;K++){let V=K*I;p===!0&&(s.fromBufferAttribute(R,K),A[G+V+0]=s.x,A[G+V+1]=s.y,A[G+V+2]=s.z,A[G+V+3]=0),g===!0&&(s.fromBufferAttribute(H,K),A[G+V+4]=s.x,A[G+V+5]=s.y,A[G+V+6]=s.z,A[G+V+7]=0),S===!0&&(s.fromBufferAttribute(k,K),A[G+V+8]=s.x,A[G+V+9]=s.y,A[G+V+10]=s.z,A[G+V+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:C,size:new dt(_,P)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $f(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var fr=class extends Fe{constructor(t,e,n,s,r,a,o,c,l,h=wi){if(h!==wi&&h!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wi&&(n=Qn),n===void 0&&h===Di&&(n=Li),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dl=new Fe,Vc=new fr(1,1),Ul=new rr,Nl=new oo,Fl=new hr,Hc=[],Gc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),Yc=new Float32Array(4);function Vi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hc[s];if(r===void 0&&(r=new Float32Array(s),Hc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ur(i,t){let e=Gc[t];e===void 0&&(e=new Int32Array(t),Gc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function jf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function ep(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Yc.set(n),i.uniformMatrix2fv(this.addr,!1,Yc),ye(e,n)}}function np(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Xc.set(n),i.uniformMatrix3fv(this.addr,!1,Xc),ye(e,n)}}function ip(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),ye(e,n)}}function sp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function cp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function dp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vc.compareFunction=Rl,r=Vc):r=Dl,e.setTexture2D(t||r,s)}function fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nl,s)}function pp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fl,s)}function mp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ul,s)}function gp(i){switch(i){case 5126:return Kf;case 35664:return Qf;case 35665:return jf;case 35666:return tp;case 35674:return ep;case 35675:return np;case 35676:return ip;case 5124:case 35670:return sp;case 35667:case 35671:return rp;case 35668:case 35672:return ap;case 35669:case 35673:return op;case 5125:return cp;case 36294:return lp;case 36295:return hp;case 36296:return up;case 35678:case 36198:case 36298:case 36306:case 35682:return dp;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return pp;case 36289:case 36303:case 36311:case 36292:return mp}}function _p(i,t){i.uniform1fv(this.addr,t)}function xp(i,t){let e=Vi(t,this.size,2);i.uniform2fv(this.addr,e)}function vp(i,t){let e=Vi(t,this.size,3);i.uniform3fv(this.addr,e)}function yp(i,t){let e=Vi(t,this.size,4);i.uniform4fv(this.addr,e)}function Mp(i,t){let e=Vi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sp(i,t){let e=Vi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bp(i,t){let e=Vi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ep(i,t){i.uniform1iv(this.addr,t)}function Tp(i,t){i.uniform2iv(this.addr,t)}function wp(i,t){i.uniform3iv(this.addr,t)}function Ap(i,t){i.uniform4iv(this.addr,t)}function Rp(i,t){i.uniform1uiv(this.addr,t)}function Cp(i,t){i.uniform2uiv(this.addr,t)}function Ip(i,t){i.uniform3uiv(this.addr,t)}function Pp(i,t){i.uniform4uiv(this.addr,t)}function Lp(i,t,e){let n=this.cache,s=t.length,r=Ur(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Dl,r[a])}function Dp(i,t,e){let n=this.cache,s=t.length,r=Ur(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nl,r[a])}function Up(i,t,e){let n=this.cache,s=t.length,r=Ur(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Fl,r[a])}function Np(i,t,e){let n=this.cache,s=t.length,r=Ur(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ul,r[a])}function Fp(i){switch(i){case 5126:return _p;case 35664:return xp;case 35665:return vp;case 35666:return yp;case 35674:return Mp;case 35675:return Sp;case 35676:return bp;case 5124:case 35670:return Ep;case 35667:case 35671:return Tp;case 35668:case 35672:return wp;case 35669:case 35673:return Ap;case 5125:return Rp;case 36294:return Cp;case 36295:return Ip;case 36296:return Pp;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Up;case 36289:case 36303:case 36311:case 36292:return Np}}var uo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gp(e.type)}},fo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fp(e.type)}},po=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},da=/(\w+)(\])?(\[|\.)?/g;function qc(i,t){i.seq.push(t),i.map[t.id]=t}function Op(i,t,e){let n=i.name,s=n.length;for(da.lastIndex=0;;){let r=da.exec(n),a=da.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){qc(e,l===void 0?new uo(o,i,t):new fo(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new po(o),qc(e,d)),e=d}}}var Ri=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Op(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Zc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bp=37297,zp=0;function kp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jc=new Xt;function Vp(i){te._getMatrix(Jc,te.workingColorSpace,i);let t=`mat3( ${Jc.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $c(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+kp(i.getShaderSource(t),a)}else return s}function Hp(i,t){let e=Vp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gp(i,t){let e;switch(t){case ph:e="Linear";break;case mh:e="Reinhard";break;case gh:e="Cineon";break;case Zo:e="ACESFilmic";break;case xh:e="AgX";break;case vh:e="Neutral";break;case _h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gs=new D;function Wp(){te.getLuminanceCoefficients(Gs);let i=Gs.x.toFixed(4),t=Gs.y.toFixed(4),e=Gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function Yp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function es(i){return i!==""}function Kc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zp=/^[ \t]*#include +<([\w\d./]+)>/gm;function mo(i){return i.replace(Zp,$p)}var Jp=new Map;function $p(i,t){let e=Yt[t];if(e===void 0){let n=Jp.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mo(e)}var Kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(i){return i.replace(Kp,Qp)}function Qp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function jp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function tm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ii:case Pi:t="ENVMAP_TYPE_CUBE";break;case Lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function em(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Pi:t="ENVMAP_MODE_REFRACTION";break}return t}function nm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ml:t="ENVMAP_BLENDING_MULTIPLY";break;case dh:t="ENVMAP_BLENDING_MIX";break;case fh:t="ENVMAP_BLENDING_ADD";break}return t}function im(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function sm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=jp(e),l=tm(e),h=em(e),d=nm(e),f=im(e),p=Xp(e),g=Yp(r),S=s.createProgram(),m,u,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(es).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(es).join(`
`),u.length>0&&(u+=`
`)):(m=[tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),u=[tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Gp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Hp("linearToOutputTexel",e.outputColorSpace),Wp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(es).join(`
`)),a=mo(a),a=Kc(a,e),a=Qc(a,e),o=mo(o),o=Kc(o,e),o=Qc(o,e),a=jc(a),o=jc(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=T+m+a,_=T+u+o,P=Zc(s,s.VERTEX_SHADER,M),A=Zc(s,s.FRAGMENT_SHADER,_);s.attachShader(S,P),s.attachShader(S,A),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function C(R){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(S).trim(),k=s.getShaderInfoLog(P).trim(),G=s.getShaderInfoLog(A).trim(),K=!0,V=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,P,A);else{let rt=$c(s,P,"vertex"),X=$c(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+rt+`
`+X)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||G==="")&&(V=!1);V&&(R.diagnostics={runnable:K,programLog:H,vertexShader:{log:k,prefix:m},fragmentShader:{log:G,prefix:u}})}s.deleteShader(P),s.deleteShader(A),I=new Ri(s,S),b=qp(s,S)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(S,Bp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zp++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=P,this.fragmentShader=A,this}var rm=0,go=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _o(t),e.set(t,n)),n}},_o=class{constructor(t){this.id=rm++,this.code=t,this.usedTimes=0}};function am(i,t,e,n,s,r,a){let o=new ar,c=new go,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,v,R,H,k){let G=H.fog,K=k.geometry,V=b.isMeshStandardMaterial?H.environment:null,rt=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),X=rt&&rt.mapping===Lr?rt.image.height:null,pt=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,St=Mt!==void 0?Mt.length:0,Ft=0;K.morphAttributes.position!==void 0&&(Ft=1),K.morphAttributes.normal!==void 0&&(Ft=2),K.morphAttributes.color!==void 0&&(Ft=3);let ee,J,ct,At;if(pt){let ne=on[pt];ee=ne.vertexShader,J=ne.fragmentShader}else ee=b.vertexShader,J=b.fragmentShader,c.update(b),ct=c.getVertexShaderID(b),At=c.getFragmentShaderID(b);let ht=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),kt=k.isInstancedMesh===!0,Bt=k.isBatchedMesh===!0,$t=!!b.map,$=!!b.matcap,at=!!rt,w=!!b.aoMap,Ct=!!b.lightMap,it=!!b.bumpMap,Tt=!!b.normalMap,ut=!!b.displacementMap,Ot=!!b.emissiveMap,yt=!!b.metalnessMap,E=!!b.roughnessMap,x=b.anisotropy>0,B=b.clearcoat>0,Z=b.dispersion>0,tt=b.iridescence>0,q=b.sheen>0,It=b.transmission>0,gt=x&&!!b.anisotropyMap,bt=B&&!!b.clearcoatMap,Zt=B&&!!b.clearcoatNormalMap,st=B&&!!b.clearcoatRoughnessMap,Et=tt&&!!b.iridescenceMap,Nt=tt&&!!b.iridescenceThicknessMap,zt=q&&!!b.sheenColorMap,wt=q&&!!b.sheenRoughnessMap,Jt=!!b.specularMap,Wt=!!b.specularColorMap,se=!!b.specularIntensityMap,L=It&&!!b.transmissionMap,ft=It&&!!b.thicknessMap,Y=!!b.gradientMap,Q=!!b.alphaMap,_t=b.alphaTest>0,vt=!!b.alphaHash,Ht=!!b.extensions,le=Fn;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(le=i.toneMapping);let _e={shaderID:pt,shaderType:b.type,shaderName:b.name,vertexShader:ee,fragmentShader:J,defines:b.defines,customVertexShaderID:ct,customFragmentShaderID:At,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Bt,batchingColor:Bt&&k._colorsTexture!==null,instancing:kt,instancingColor:kt&&k.instanceColor!==null,instancingMorph:kt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ki,alphaToCoverage:!!b.alphaToCoverage,map:$t,matcap:$,envMap:at,envMapMode:at&&rt.mapping,envMapCubeUVHeight:X,aoMap:w,lightMap:Ct,bumpMap:it,normalMap:Tt,displacementMap:f&&ut,emissiveMap:Ot,normalMapObjectSpace:Tt&&b.normalMapType===bh,normalMapTangentSpace:Tt&&b.normalMapType===Al,metalnessMap:yt,roughnessMap:E,anisotropy:x,anisotropyMap:gt,clearcoat:B,clearcoatMap:bt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:st,dispersion:Z,iridescence:tt,iridescenceMap:Et,iridescenceThicknessMap:Nt,sheen:q,sheenColorMap:zt,sheenRoughnessMap:wt,specularMap:Jt,specularColorMap:Wt,specularIntensityMap:se,transmission:It,transmissionMap:L,thicknessMap:ft,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Ti&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:_t,alphaHash:vt,combine:b.combine,mapUv:$t&&S(b.map.channel),aoMapUv:w&&S(b.aoMap.channel),lightMapUv:Ct&&S(b.lightMap.channel),bumpMapUv:it&&S(b.bumpMap.channel),normalMapUv:Tt&&S(b.normalMap.channel),displacementMapUv:ut&&S(b.displacementMap.channel),emissiveMapUv:Ot&&S(b.emissiveMap.channel),metalnessMapUv:yt&&S(b.metalnessMap.channel),roughnessMapUv:E&&S(b.roughnessMap.channel),anisotropyMapUv:gt&&S(b.anisotropyMap.channel),clearcoatMapUv:bt&&S(b.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&S(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&S(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&S(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&S(b.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&S(b.sheenColorMap.channel),sheenRoughnessMapUv:wt&&S(b.sheenRoughnessMap.channel),specularMapUv:Jt&&S(b.specularMap.channel),specularColorMapUv:Wt&&S(b.specularColorMap.channel),specularIntensityMapUv:se&&S(b.specularIntensityMap.channel),transmissionMapUv:L&&S(b.transmissionMap.channel),thicknessMapUv:ft&&S(b.thicknessMap.channel),alphaMapUv:Q&&S(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Tt||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!K.attributes.uv&&($t||Q),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ut,skinning:k.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Ft,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:$t&&b.map.isVideoTexture===!0&&te.getTransfer(b.map.colorSpace)===oe,decodeVideoTextureEmissive:Ot&&b.emissiveMap.isVideoTexture===!0&&te.getTransfer(b.emissiveMap.colorSpace)===oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yn,flipSided:b.side===Ce,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ht&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&b.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function u(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)v.push(R),v.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(T(v,b),M(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function T(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function M(b,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let v=g[b.type],R;if(v){let H=on[v];R=Jh.clone(H.uniforms)}else R=b.uniforms;return R}function P(b,v){let R;for(let H=0,k=h.length;H<k;H++){let G=h[H];if(G.cacheKey===v){R=G,++R.usedTimes;break}}return R===void 0&&(R=new sm(i,v,b,r),h.push(R)),R}function A(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function C(b){c.remove(b)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:_,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:I}}function om(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function el(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,p,g,S,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:S,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=S,u.group=m),t++,u}function o(d,f,p,g,S,m){let u=a(d,f,p,g,S,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function c(d,f,p,g,S,m){let u=a(d,f,p,g,S,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||cm),n.length>1&&n.sort(f||el),s.length>1&&s.sort(f||el)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function lm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new nl,i.set(n,[a])):s>=r.length?(a=new nl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function hm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new qt};break;case"SpotLight":e={position:new D,direction:new D,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function um(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dm=0;function fm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pm(i){let t=new hm,e=um(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new fe,a=new fe;function o(l){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,S=0,m=0,u=0,T=0,M=0,_=0,P=0,A=0,C=0;l.sort(fm);for(let b=0,v=l.length;b<v;b++){let R=l[b],H=R.color,k=R.intensity,G=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=H.r*k,d+=H.g*k,f+=H.b*k;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],k);C++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let rt=R.shadow,X=e.get(R);X.shadowIntensity=rt.intensity,X.shadowBias=rt.bias,X.shadowNormalBias=rt.normalBias,X.shadowRadius=rt.radius,X.shadowMapSize=rt.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=R.shadow.matrix,T++}n.directional[p]=V,p++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(H).multiplyScalar(k),V.distance=G,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[S]=V;let rt=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,rt.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[S]=rt.matrix,R.castShadow){let X=e.get(R);X.shadowIntensity=rt.intensity,X.shadowBias=rt.bias,X.shadowNormalBias=rt.normalBias,X.shadowRadius=rt.radius,X.shadowMapSize=rt.mapSize,n.spotShadow[S]=X,n.spotShadowMap[S]=K,_++}S++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(H).multiplyScalar(k),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let rt=R.shadow,X=e.get(R);X.shadowIntensity=rt.intensity,X.shadowBias=rt.bias,X.shadowNormalBias=rt.normalBias,X.shadowRadius=rt.radius,X.shadowMapSize=rt.mapSize,X.shadowCameraNear=rt.camera.near,X.shadowCameraFar=rt.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(k),V.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[u]=V,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==S||I.rectAreaLength!==m||I.hemiLength!==u||I.numDirectionalShadows!==T||I.numPointShadows!==M||I.numSpotShadows!==_||I.numSpotMaps!==P||I.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,I.directionalLength=p,I.pointLength=g,I.spotLength=S,I.rectAreaLength=m,I.hemiLength=u,I.numDirectionalShadows=T,I.numPointShadows=M,I.numSpotShadows=_,I.numSpotMaps=P,I.numLightProbes=C,n.version=dm++)}function c(l,h){let d=0,f=0,p=0,g=0,S=0,m=h.matrixWorldInverse;for(let u=0,T=l.length;u<T;u++){let M=l[u];if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let _=n.hemi[S];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),S++}}}return{setup:o,setupView:c,state:n}}function il(i){let t=new pm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function mm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new il(i),t.set(s,[o])):r>=a.length?(o=new il(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xo=class extends kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vo=class extends kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_m=`uniform sampler2D shadow_pass;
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
}`;function xm(i,t,e){let n=new hs,s=new dt,r=new dt,a=new pe,o=new xo({depthPacking:Sh}),c=new vo,l={},h=e.maxTextureSize,d={[On]:Ce,[Ce]:On,[yn]:yn},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:gm,fragmentShader:_m}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ne(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let u=this.type;this.render=function(A,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Nn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let k=u!==xn&&this.type===xn,G=u===xn&&this.type!==xn;for(let K=0,V=A.length;K<V;K++){let rt=A[K],X=rt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let pt=X.getFrameExtents();if(s.multiply(pt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,X.mapSize.y=r.y)),X.map===null||k===!0||G===!0){let St=this.type!==xn?{minFilter:sn,magFilter:sn}:{};X.map!==null&&X.map.dispose(),X.map=new wn(s.x,s.y,St),X.map.texture.name=rt.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let Mt=X.getViewportCount();for(let St=0;St<Mt;St++){let Ft=X.getViewport(St);a.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),H.viewport(a),X.updateMatrices(rt,St),n=X.getFrustum(),_(C,I,X.camera,rt,this.type)}X.isPointLightShadow!==!0&&this.type===xn&&T(X,I),X.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(b,v,R)};function T(A,C){let I=t.update(S);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,I,f,S,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,I,p,S,null)}function M(A,C,I,b){let v=null,R=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)v=R;else if(v=I.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let H=v.uuid,k=C.uuid,G=l[H];G===void 0&&(G={},l[H]=G);let K=G[k];K===void 0&&(K=v.clone(),G[k]=K,C.addEventListener("dispose",P)),v=K}if(v.visible=C.visible,v.wireframe=C.wireframe,b===xn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:d[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let H=i.properties.get(v);H.light=I}return v}function _(A,C,I,b,v){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===xn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let k=t.update(A),G=A.material;if(Array.isArray(G)){let K=k.groups;for(let V=0,rt=K.length;V<rt;V++){let X=K[V],pt=G[X.materialIndex];if(pt&&pt.visible){let Mt=M(A,pt,b,v);A.onBeforeShadow(i,A,C,I,k,Mt,X),i.renderBufferDirect(I,null,k,Mt,A,X),A.onAfterShadow(i,A,C,I,k,Mt,X)}}}else if(G.visible){let K=M(A,G,b,v);A.onBeforeShadow(i,A,C,I,k,K,null),i.renderBufferDirect(I,null,k,K,A,null),A.onAfterShadow(i,A,C,I,k,K,null)}}let H=A.children;for(let k=0,G=H.length;k<G;k++)_(H[k],C,I,b,v)}function P(A){A.target.removeEventListener("dispose",P);for(let I in l){let b=l[I],v=A.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var vm={[ya]:Ma,[Sa]:Ta,[ba]:wa,[Ci]:Ea,[Ma]:ya,[Ta]:Sa,[wa]:ba,[Ea]:Ci};function ym(i,t){function e(){let L=!1,ft=new pe,Y=null,Q=new pe(0,0,0,0);return{setMask:function(_t){Y!==_t&&!L&&(i.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){L=_t},setClear:function(_t,vt,Ht,le,_e){_e===!0&&(_t*=le,vt*=le,Ht*=le),ft.set(_t,vt,Ht,le),Q.equals(ft)===!1&&(i.clearColor(_t,vt,Ht,le),Q.copy(ft))},reset:function(){L=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let L=!1,ft=!1,Y=null,Q=null,_t=null;return{setReversed:function(vt){if(ft!==vt){let Ht=t.get("EXT_clip_control");ft?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let le=_t;_t=null,this.setClear(le)}ft=vt},getReversed:function(){return ft},setTest:function(vt){vt?ht(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(vt){Y!==vt&&!L&&(i.depthMask(vt),Y=vt)},setFunc:function(vt){if(ft&&(vt=vm[vt]),Q!==vt){switch(vt){case ya:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case Sa:i.depthFunc(i.LESS);break;case Ci:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=vt}},setLocked:function(vt){L=vt},setClear:function(vt){_t!==vt&&(ft&&(vt=1-vt),i.clearDepth(vt),_t=vt)},reset:function(){L=!1,Y=null,Q=null,_t=null,ft=!1}}}function s(){let L=!1,ft=null,Y=null,Q=null,_t=null,vt=null,Ht=null,le=null,_e=null;return{setTest:function(ne){L||(ne?ht(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(ne){ft!==ne&&!L&&(i.stencilMask(ne),ft=ne)},setFunc:function(ne,Ee,Oe){(Y!==ne||Q!==Ee||_t!==Oe)&&(i.stencilFunc(ne,Ee,Oe),Y=ne,Q=Ee,_t=Oe)},setOp:function(ne,Ee,Oe){(vt!==ne||Ht!==Ee||le!==Oe)&&(i.stencilOp(ne,Ee,Oe),vt=ne,Ht=Ee,le=Oe)},setLocked:function(ne){L=ne},setClear:function(ne){_e!==ne&&(i.clearStencil(ne),_e=ne)},reset:function(){L=!1,ft=null,Y=null,Q=null,_t=null,vt=null,Ht=null,le=null,_e=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,S=!1,m=null,u=null,T=null,M=null,_=null,P=null,A=null,C=new qt(0,0,0),I=0,b=!1,v=null,R=null,H=null,k=null,G=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,rt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=rt>=1):X.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=rt>=2);let pt=null,Mt={},St=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),ee=new pe().fromArray(St),J=new pe().fromArray(Ft);function ct(L,ft,Y,Q){let _t=new Uint8Array(4),vt=i.createTexture();i.bindTexture(L,vt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Y;Ht++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ft+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return vt}let At={};At[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(Ci),it(!1),Tt(ac),ht(i.CULL_FACE),w(Nn);function ht(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ut(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function kt(L,ft){return d[L]!==ft?(i.bindFramebuffer(L,ft),d[L]=ft,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ft),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Bt(L,ft){let Y=p,Q=!1;if(L){Y=f.get(ft),Y===void 0&&(Y=[],f.set(ft,Y));let _t=L.textures;if(Y.length!==_t.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Ht=_t.length;vt<Ht;vt++)Y[vt]=i.COLOR_ATTACHMENT0+vt;Y.length=_t.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function $t(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let $={[Zn]:i.FUNC_ADD,[Jl]:i.FUNC_SUBTRACT,[$l]:i.FUNC_REVERSE_SUBTRACT};$[Kl]=i.MIN,$[Ql]=i.MAX;let at={[jl]:i.ZERO,[th]:i.ONE,[eh]:i.SRC_COLOR,[xa]:i.SRC_ALPHA,[oh]:i.SRC_ALPHA_SATURATE,[rh]:i.DST_COLOR,[ih]:i.DST_ALPHA,[nh]:i.ONE_MINUS_SRC_COLOR,[va]:i.ONE_MINUS_SRC_ALPHA,[ah]:i.ONE_MINUS_DST_COLOR,[sh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[hh]:i.CONSTANT_ALPHA,[uh]:i.ONE_MINUS_CONSTANT_ALPHA};function w(L,ft,Y,Q,_t,vt,Ht,le,_e,ne){if(L===Nn){S===!0&&(Ut(i.BLEND),S=!1);return}if(S===!1&&(ht(i.BLEND),S=!0),L!==Zl){if(L!==m||ne!==b){if((u!==Zn||_!==Zn)&&(i.blendEquation(i.FUNC_ADD),u=Zn,_=Zn),ne)switch(L){case Ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,M=null,P=null,A=null,C.set(0,0,0),I=0,m=L,b=ne}return}_t=_t||ft,vt=vt||Y,Ht=Ht||Q,(ft!==u||_t!==_)&&(i.blendEquationSeparate($[ft],$[_t]),u=ft,_=_t),(Y!==T||Q!==M||vt!==P||Ht!==A)&&(i.blendFuncSeparate(at[Y],at[Q],at[vt],at[Ht]),T=Y,M=Q,P=vt,A=Ht),(le.equals(C)===!1||_e!==I)&&(i.blendColor(le.r,le.g,le.b,_e),C.copy(le),I=_e),m=L,b=!1}function Ct(L,ft){L.side===yn?Ut(i.CULL_FACE):ht(i.CULL_FACE);let Y=L.side===Ce;ft&&(Y=!Y),it(Y),L.blending===Ti&&L.transparent===!1?w(Nn):w(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Q=L.stencilWrite;o.setTest(Q),Q&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(L){v!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),v=L)}function Tt(L){L!==Yl?(ht(i.CULL_FACE),L!==R&&(L===ac?i.cullFace(i.BACK):L===ql?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),R=L}function ut(L){L!==H&&(V&&i.lineWidth(L),H=L)}function Ot(L,ft,Y){L?(ht(i.POLYGON_OFFSET_FILL),(k!==ft||G!==Y)&&(i.polygonOffset(ft,Y),k=ft,G=Y)):Ut(i.POLYGON_OFFSET_FILL)}function yt(L){L?ht(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function E(L){L===void 0&&(L=i.TEXTURE0+K-1),pt!==L&&(i.activeTexture(L),pt=L)}function x(L,ft,Y){Y===void 0&&(pt===null?Y=i.TEXTURE0+K-1:Y=pt);let Q=Mt[Y];Q===void 0&&(Q={type:void 0,texture:void 0},Mt[Y]=Q),(Q.type!==L||Q.texture!==ft)&&(pt!==Y&&(i.activeTexture(Y),pt=Y),i.bindTexture(L,ft||At[L]),Q.type=L,Q.texture=ft)}function B(){let L=Mt[pt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function zt(L){ee.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function wt(L){J.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),J.copy(L))}function Jt(L,ft){let Y=l.get(ft);Y===void 0&&(Y=new WeakMap,l.set(ft,Y));let Q=Y.get(L);Q===void 0&&(Q=i.getUniformBlockIndex(ft,L.name),Y.set(L,Q))}function Wt(L,ft){let Q=l.get(ft).get(L);c.get(ft)!==Q&&(i.uniformBlockBinding(ft,Q,L.__bindingPointIndex),c.set(ft,Q))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pt=null,Mt={},d={},f=new WeakMap,p=[],g=null,S=!1,m=null,u=null,T=null,M=null,_=null,P=null,A=null,C=new qt(0,0,0),I=0,b=!1,v=null,R=null,H=null,k=null,G=null,ee.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Ut,bindFramebuffer:kt,drawBuffers:Bt,useProgram:$t,setBlending:w,setMaterial:Ct,setFlipSided:it,setCullFace:Tt,setLineWidth:ut,setPolygonOffset:Ot,setScissorTest:yt,activeTexture:E,bindTexture:x,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:tt,texImage2D:Et,texImage3D:Nt,updateUBOMapping:Jt,uniformBlockBinding:Wt,texStorage2D:Zt,texStorage3D:st,texSubImage2D:q,texSubImage3D:It,compressedTexSubImage2D:gt,compressedTexSubImage3D:bt,scissor:zt,viewport:wt,reset:se}}function sl(i,t,e,n){let s=Mm(n);switch(e){case yl:return i*t;case Sl:return i*t;case bl:return i*t*2;case El:return i*t/s.components*s.byteLength;case Qo:return i*t/s.components*s.byteLength;case Tl:return i*t*2/s.components*s.byteLength;case jo:return i*t*2/s.components*s.byteLength;case Ml:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case Ks:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case js:case tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:case Da:return Math.max(i,16)*Math.max(t,8)/4;case Ia:case La:return Math.max(i,8)*Math.max(t,8)/2;case Ua:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case er:case Ka:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wl:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*8;case to:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(i){switch(i){case Tn:case _l:return{byteLength:1,components:1};case os:case xl:case Ms:return{byteLength:2,components:1};case $o:case Ko:return{byteLength:2,components:4};case Qn:case Jo:case Mn:return{byteLength:4,components:1};case vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Sm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):cs("canvas")}function S(E,x,B){let Z=1,tt=yt(E);if((tt.width>B||tt.height>B)&&(Z=B/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let q=Math.floor(Z*tt.width),It=Math.floor(Z*tt.height);d===void 0&&(d=g(q,It));let gt=x?g(q,It):d;return gt.width=q,gt.height=It,gt.getContext("2d").drawImage(E,0,0,q,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+It+")."),gt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),E;return E}function m(E){return E.generateMipmaps}function u(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,x,B,Z,tt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=x;if(x===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),x===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),x===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),x===i.RGBA){let It=tt?Dr:te.getTransfer(Z);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=It===oe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(E,x){let B;return E?x===null||x===Qn||x===Li?B=i.DEPTH24_STENCIL8:x===Mn?B=i.DEPTH32F_STENCIL8:x===os&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Qn||x===Li?B=i.DEPTH_COMPONENT24:x===Mn?B=i.DEPTH_COMPONENT32F:x===os&&(B=i.DEPTH_COMPONENT16),B}function P(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==sn&&E.minFilter!==ln?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){let x=E.target;x.removeEventListener("dispose",A),I(x),x.isVideoTexture&&h.delete(x)}function C(E){let x=E.target;x.removeEventListener("dispose",C),v(x)}function I(E){let x=n.get(E);if(x.__webglInit===void 0)return;let B=E.source,Z=f.get(B);if(Z){let tt=Z[x.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(E),Object.keys(Z).length===0&&f.delete(B)}n.remove(E)}function b(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let B=E.source,Z=f.get(B);delete Z[x.__cacheKey],a.memory.textures--}function v(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let tt=0;tt<x.__webglFramebuffer[Z].length;tt++)i.deleteFramebuffer(x.__webglFramebuffer[Z][tt]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=E.textures;for(let Z=0,tt=B.length;Z<tt;Z++){let q=n.get(B[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(B[Z])}n.remove(E)}let R=0;function H(){R=0}function k(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function G(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function K(E,x){let B=n.get(E);if(E.isVideoTexture&&ut(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,E,x);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function V(E,x){let B=n.get(E);if(E.version>0&&B.__version!==E.version){J(B,E,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function rt(E,x){let B=n.get(E);if(E.version>0&&B.__version!==E.version){J(B,E,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function X(E,x){let B=n.get(E);if(E.version>0&&B.__version!==E.version){ct(B,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let pt={[as]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},Mt={[sn]:i.NEAREST,[yh]:i.NEAREST_MIPMAP_NEAREST,[bs]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Or]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},St={[Eh]:i.NEVER,[Ih]:i.ALWAYS,[Th]:i.LESS,[Rl]:i.LEQUAL,[wh]:i.EQUAL,[Ch]:i.GEQUAL,[Ah]:i.GREATER,[Rh]:i.NOTEQUAL};function Ft(E,x){if(x.type===Mn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ln||x.magFilter===Or||x.magFilter===bs||x.magFilter===Kn||x.minFilter===ln||x.minFilter===Or||x.minFilter===bs||x.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,pt[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,pt[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,pt[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Mt[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Mt[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,St[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===sn||x.minFilter!==bs&&x.minFilter!==Kn||x.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(E,x){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));let Z=x.source,tt=f.get(Z);tt===void 0&&(tt={},f.set(Z,tt));let q=G(x);if(q!==E.__cacheKey){tt[q]===void 0&&(tt[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),tt[q].usedTimes++;let It=tt[E.__cacheKey];It!==void 0&&(tt[E.__cacheKey].usedTimes--,It.usedTimes===0&&b(x)),E.__cacheKey=q,E.__webglTexture=tt[q].texture}return B}function J(E,x,B){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let tt=ee(E,x),q=x.source;e.bindTexture(Z,E.__webglTexture,i.TEXTURE0+B);let It=n.get(q);if(q.version!==It.__version||tt===!0){e.activeTexture(i.TEXTURE0+B);let gt=te.getPrimaries(te.workingColorSpace),bt=x.colorSpace===Dn?null:te.getPrimaries(x.colorSpace),Zt=x.colorSpace===Dn||gt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let st=S(x.image,!1,s.maxTextureSize);st=Ot(x,st);let Et=r.convert(x.format,x.colorSpace),Nt=r.convert(x.type),zt=M(x.internalFormat,Et,Nt,x.colorSpace,x.isVideoTexture);Ft(Z,x);let wt,Jt=x.mipmaps,Wt=x.isVideoTexture!==!0,se=It.__version===void 0||tt===!0,L=q.dataReady,ft=P(x,st);if(x.isDepthTexture)zt=_(x.format===Di,x.type),se&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,zt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,zt,st.width,st.height,0,Et,Nt,null));else if(x.isDataTexture)if(Jt.length>0){Wt&&se&&e.texStorage2D(i.TEXTURE_2D,ft,zt,Jt[0].width,Jt[0].height);for(let Y=0,Q=Jt.length;Y<Q;Y++)wt=Jt[Y],Wt?L&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,Et,Nt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,zt,wt.width,wt.height,0,Et,Nt,wt.data);x.generateMipmaps=!1}else Wt?(se&&e.texStorage2D(i.TEXTURE_2D,ft,zt,st.width,st.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,Et,Nt,st.data)):e.texImage2D(i.TEXTURE_2D,0,zt,st.width,st.height,0,Et,Nt,st.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Wt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,zt,Jt[0].width,Jt[0].height,st.depth);for(let Y=0,Q=Jt.length;Y<Q;Y++)if(wt=Jt[Y],x.format!==nn)if(Et!==null)if(Wt){if(L)if(x.layerUpdates.size>0){let _t=sl(wt.width,wt.height,x.format,x.type);for(let vt of x.layerUpdates){let Ht=wt.data.subarray(vt*_t/wt.data.BYTES_PER_ELEMENT,(vt+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,vt,wt.width,wt.height,1,Et,Ht)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,st.depth,Et,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,zt,wt.width,wt.height,st.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,st.depth,Et,Nt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,zt,wt.width,wt.height,st.depth,0,Et,Nt,wt.data)}else{Wt&&se&&e.texStorage2D(i.TEXTURE_2D,ft,zt,Jt[0].width,Jt[0].height);for(let Y=0,Q=Jt.length;Y<Q;Y++)wt=Jt[Y],x.format!==nn?Et!==null?Wt?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,Et,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,zt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?L&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,Et,Nt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,zt,wt.width,wt.height,0,Et,Nt,wt.data)}else if(x.isDataArrayTexture)if(Wt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,zt,st.width,st.height,st.depth),L)if(x.layerUpdates.size>0){let Y=sl(st.width,st.height,x.format,x.type);for(let Q of x.layerUpdates){let _t=st.data.subarray(Q*Y/st.data.BYTES_PER_ELEMENT,(Q+1)*Y/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,Et,Nt,_t)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Et,Nt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,st.width,st.height,st.depth,0,Et,Nt,st.data);else if(x.isData3DTexture)Wt?(se&&e.texStorage3D(i.TEXTURE_3D,ft,zt,st.width,st.height,st.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Et,Nt,st.data)):e.texImage3D(i.TEXTURE_3D,0,zt,st.width,st.height,st.depth,0,Et,Nt,st.data);else if(x.isFramebufferTexture){if(se)if(Wt)e.texStorage2D(i.TEXTURE_2D,ft,zt,st.width,st.height);else{let Y=st.width,Q=st.height;for(let _t=0;_t<ft;_t++)e.texImage2D(i.TEXTURE_2D,_t,zt,Y,Q,0,Et,Nt,null),Y>>=1,Q>>=1}}else if(Jt.length>0){if(Wt&&se){let Y=yt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,ft,zt,Y.width,Y.height)}for(let Y=0,Q=Jt.length;Y<Q;Y++)wt=Jt[Y],Wt?L&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Et,Nt,wt):e.texImage2D(i.TEXTURE_2D,Y,zt,Et,Nt,wt);x.generateMipmaps=!1}else if(Wt){if(se){let Y=yt(st);e.texStorage2D(i.TEXTURE_2D,ft,zt,Y.width,Y.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Nt,st)}else e.texImage2D(i.TEXTURE_2D,0,zt,Et,Nt,st);m(x)&&u(Z),It.__version=q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ct(E,x,B){if(x.image.length!==6)return;let Z=ee(E,x),tt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let q=n.get(tt);if(tt.version!==q.__version||Z===!0){e.activeTexture(i.TEXTURE0+B);let It=te.getPrimaries(te.workingColorSpace),gt=x.colorSpace===Dn?null:te.getPrimaries(x.colorSpace),bt=x.colorSpace===Dn||It===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Zt=x.isCompressedTexture||x.image[0].isCompressedTexture,st=x.image[0]&&x.image[0].isDataTexture,Et=[];for(let Q=0;Q<6;Q++)!Zt&&!st?Et[Q]=S(x.image[Q],!0,s.maxCubemapSize):Et[Q]=st?x.image[Q].image:x.image[Q],Et[Q]=Ot(x,Et[Q]);let Nt=Et[0],zt=r.convert(x.format,x.colorSpace),wt=r.convert(x.type),Jt=M(x.internalFormat,zt,wt,x.colorSpace),Wt=x.isVideoTexture!==!0,se=q.__version===void 0||Z===!0,L=tt.dataReady,ft=P(x,Nt);Ft(i.TEXTURE_CUBE_MAP,x);let Y;if(Zt){Wt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Jt,Nt.width,Nt.height);for(let Q=0;Q<6;Q++){Y=Et[Q].mipmaps;for(let _t=0;_t<Y.length;_t++){let vt=Y[_t];x.format!==nn?zt!==null?Wt?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,vt.width,vt.height,zt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,Jt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,vt.width,vt.height,zt,wt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,Jt,vt.width,vt.height,0,zt,wt,vt.data)}}}else{if(Y=x.mipmaps,Wt&&se){Y.length>0&&ft++;let Q=yt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){Wt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Et[Q].width,Et[Q].height,zt,wt,Et[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,Et[Q].width,Et[Q].height,0,zt,wt,Et[Q].data);for(let _t=0;_t<Y.length;_t++){let Ht=Y[_t].image[Q].image;Wt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Ht.width,Ht.height,zt,wt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,Jt,Ht.width,Ht.height,0,zt,wt,Ht.data)}}else{Wt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,zt,wt,Et[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,zt,wt,Et[Q]);for(let _t=0;_t<Y.length;_t++){let vt=Y[_t];Wt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,zt,wt,vt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,Jt,zt,wt,vt.image[Q])}}}m(x)&&u(i.TEXTURE_CUBE_MAP),q.__version=tt.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function At(E,x,B,Z,tt,q){let It=r.convert(B.format,B.colorSpace),gt=r.convert(B.type),bt=M(B.internalFormat,It,gt,B.colorSpace),Zt=n.get(x),st=n.get(B);if(st.__renderTarget=x,!Zt.__hasExternalTextures){let Et=Math.max(1,x.width>>q),Nt=Math.max(1,x.height>>q);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,bt,Et,Nt,x.depth,0,It,gt,null):e.texImage2D(tt,q,bt,Et,Nt,0,It,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Tt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,tt,st.__webglTexture,0,it(x)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,tt,st.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(E,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let Z=x.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,q=_(x.stencilBuffer,tt),It=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=it(x);Tt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,q,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,E)}else{let Z=x.textures;for(let tt=0;tt<Z.length;tt++){let q=Z[tt],It=r.convert(q.format,q.colorSpace),gt=r.convert(q.type),bt=M(q.internalFormat,It,gt,q.colorSpace),Zt=it(x);B&&Tt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,bt,x.width,x.height):Tt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,bt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,bt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);let tt=Z.__webglTexture,q=it(x);if(x.depthTexture.format===wi)Tt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(x.depthTexture.format===Di)Tt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function kt(E){let x=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let tt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),x.__depthDisposeCallback=tt}x.__boundDepthTexture=Z}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ut(x.__webglFramebuffer,E)}else if(B){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),ht(x.__webglDepthbuffer[Z],E,!1);else{let tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ht(x.__webglDepthbuffer,E,!1);else{let Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(E,x,B){let Z=n.get(E);x!==void 0&&At(Z.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&kt(E)}function $t(E){let x=E.texture,B=n.get(E),Z=n.get(x);E.addEventListener("dispose",C);let tt=E.textures,q=E.isWebGLCubeRenderTarget===!0,It=tt.length>1;if(It||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,a.memory.textures++),q){B.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[gt]=[];for(let bt=0;bt<x.mipmaps.length;bt++)B.__webglFramebuffer[gt][bt]=i.createFramebuffer()}else B.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let gt=0;gt<x.mipmaps.length;gt++)B.__webglFramebuffer[gt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(It)for(let gt=0,bt=tt.length;gt<bt;gt++){let Zt=n.get(tt[gt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Tt(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let gt=0;gt<tt.length;gt++){let bt=tt[gt];B.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[gt]);let Zt=r.convert(bt.format,bt.colorSpace),st=r.convert(bt.type),Et=M(bt.internalFormat,Zt,st,bt.colorSpace,E.isXRRenderTarget===!0),Nt=it(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Et,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,B.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,x);for(let gt=0;gt<6;gt++)if(x.mipmaps&&x.mipmaps.length>0)for(let bt=0;bt<x.mipmaps.length;bt++)At(B.__webglFramebuffer[gt][bt],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,bt);else At(B.__webglFramebuffer[gt],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(x)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let gt=0,bt=tt.length;gt<bt;gt++){let Zt=tt[gt],st=n.get(Zt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Ft(i.TEXTURE_2D,Zt),At(B.__webglFramebuffer,E,Zt,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),m(Zt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(gt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Z.__webglTexture),Ft(gt,x),x.mipmaps&&x.mipmaps.length>0)for(let bt=0;bt<x.mipmaps.length;bt++)At(B.__webglFramebuffer[bt],E,x,i.COLOR_ATTACHMENT0,gt,bt);else At(B.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,gt,0);m(x)&&u(gt),e.unbindTexture()}E.depthBuffer&&kt(E)}function $(E){let x=E.textures;for(let B=0,Z=x.length;B<Z;B++){let tt=x[B];if(m(tt)){let q=T(E),It=n.get(tt).__webglTexture;e.bindTexture(q,It),u(q),e.unbindTexture()}}}let at=[],w=[];function Ct(E){if(E.samples>0){if(Tt(E)===!1){let x=E.textures,B=E.width,Z=E.height,tt=i.COLOR_BUFFER_BIT,q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(E),gt=x.length>1;if(gt)for(let bt=0;bt<x.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let bt=0;bt<x.length;bt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);let Zt=n.get(x[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,B,Z,0,0,B,Z,tt,i.NEAREST),c===!0&&(at.length=0,w.length=0,at.push(i.COLOR_ATTACHMENT0+bt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(at.push(q),w.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,w)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let bt=0;bt<x.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);let Zt=n.get(x[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function it(E){return Math.min(s.maxSamples,E.samples)}function Tt(E){let x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ut(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Ot(E,x){let B=E.colorSpace,Z=E.format,tt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==ki&&B!==Dn&&(te.getTransfer(B)===oe?(Z!==nn||tt!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function yt(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=V,this.setTexture3D=rt,this.setTextureCube=X,this.rebindTextures=Bt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Tt}function bm(i,t){function e(n,s=Dn){let r,a=te.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_l)return i.BYTE;if(n===xl)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===Jo)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Ms)return i.HALF_FLOAT;if(n===yl)return i.ALPHA;if(n===Ml)return i.RGB;if(n===nn)return i.RGBA;if(n===Sl)return i.LUMINANCE;if(n===bl)return i.LUMINANCE_ALPHA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===Tl)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===Ks||n===Qs||n===js||n===tr)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===Pa||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ua||n===Na)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===Ya||n===qa||n===Za||n===Ja||n===$a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ha)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===er||n===Ka||n===Qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===er)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===ja||n===to||n===eo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===er)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yo=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},We=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),u=this._getHandJoint(l,S);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Mo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Fe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Tm,fragmentShader:wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},So=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,g=null,S=new Mo,m=e.getContextAttributes(),u=null,T=null,M=[],_=[],P=new dt,A=null,C=new Ue;C.viewport=new pe;let I=new Ue;I.viewport=new pe;let b=[C,I],v=new yo,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ct=M[J];return ct===void 0&&(ct=new ns,M[J]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(J){let ct=M[J];return ct===void 0&&(ct=new ns,M[J]=ct),ct.getGripSpace()},this.getHand=function(J){let ct=M[J];return ct===void 0&&(ct=new ns,M[J]=ct),ct.getHandSpace()};function k(J){let ct=_.indexOf(J.inputSource);if(ct===-1)return;let At=M[ct];At!==void 0&&(At.update(J.inputSource,J.frame,l||a),At.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let J=0;J<M.length;J++){let ct=_[J];ct!==null&&(_[J]=null,M[J].disconnect(ct))}R=null,H=null,S.reset(),t.setRenderTarget(u),p=null,f=null,d=null,s=null,T=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new wn(p.framebufferWidth,p.framebufferHeight,{format:nn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,At=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?Di:wi,At=m.stencil?Li:Qn);let Ut={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new wn(f.textureWidth,f.textureHeight,{format:nn,type:Tn,depthTexture:new fr(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function K(J){for(let ct=0;ct<J.removed.length;ct++){let At=J.removed[ct],ht=_.indexOf(At);ht>=0&&(_[ht]=null,M[ht].disconnect(At))}for(let ct=0;ct<J.added.length;ct++){let At=J.added[ct],ht=_.indexOf(At);if(ht===-1){for(let kt=0;kt<M.length;kt++)if(kt>=_.length){_.push(At),ht=kt;break}else if(_[kt]===null){_[kt]=At,ht=kt;break}if(ht===-1)break}let Ut=M[ht];Ut&&Ut.connect(At)}}let V=new D,rt=new D;function X(J,ct,At){V.setFromMatrixPosition(ct.matrixWorld),rt.setFromMatrixPosition(At.matrixWorld);let ht=V.distanceTo(rt),Ut=ct.projectionMatrix.elements,kt=At.projectionMatrix.elements,Bt=Ut[14]/(Ut[10]-1),$t=Ut[14]/(Ut[10]+1),$=(Ut[9]+1)/Ut[5],at=(Ut[9]-1)/Ut[5],w=(Ut[8]-1)/Ut[0],Ct=(kt[8]+1)/kt[0],it=Bt*w,Tt=Bt*Ct,ut=ht/(-w+Ct),Ot=ut*-w;if(ct.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ot),J.translateZ(ut),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ut[10]===-1)J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let yt=Bt+ut,E=$t+ut,x=it-Ot,B=Tt+(ht-Ot),Z=$*$t/E*yt,tt=at*$t/E*yt;J.projectionMatrix.makePerspective(x,B,Z,tt,yt,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function pt(J,ct){ct===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ct.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ct=J.near,At=J.far;S.texture!==null&&(S.depthNear>0&&(ct=S.depthNear),S.depthFar>0&&(At=S.depthFar)),v.near=I.near=C.near=ct,v.far=I.far=C.far=At,(R!==v.near||H!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,H=v.far),C.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,v.layers.mask=C.layers.mask|I.layers.mask;let ht=J.parent,Ut=v.cameras;pt(v,ht);for(let kt=0;kt<Ut.length;kt++)pt(Ut[kt],ht);Ut.length===2?X(v,C,I):v.projectionMatrix.copy(C.projectionMatrix),Mt(J,v,ht)};function Mt(J,ct,At){At===null?J.matrix.copy(ct.matrixWorld):(J.matrix.copy(At.matrixWorld),J.matrix.invert(),J.matrix.multiply(ct.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=so*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(v)};let St=null;function Ft(J,ct){if(h=ct.getViewerPose(l||a),g=ct,h!==null){let At=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let ht=!1;At.length!==v.cameras.length&&(v.cameras.length=0,ht=!0);for(let kt=0;kt<At.length;kt++){let Bt=At[kt],$t=null;if(p!==null)$t=p.getViewport(Bt);else{let at=d.getViewSubImage(f,Bt);$t=at.viewport,kt===0&&(t.setRenderTargetTextures(T,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(T))}let $=b[kt];$===void 0&&($=new Ue,$.layers.enable(kt),$.viewport=new pe,b[kt]=$),$.matrix.fromArray(Bt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Bt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set($t.x,$t.y,$t.width,$t.height),kt===0&&(v.matrix.copy($.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ht===!0&&v.cameras.push($)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let kt=d.getDepthInformation(At[0]);kt&&kt.isValid&&kt.texture&&S.init(t,kt,s.renderState)}}for(let At=0;At<M.length;At++){let ht=_[At],Ut=M[At];ht!==null&&Ut!==void 0&&Ut.update(ht,ct,l||a)}St&&St(J,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}let ee=new Ll;ee.setAnimationLoop(Ft),this.setAnimationLoop=function(J){St=J},this.dispose=function(){}}},Yn=new hn,Am=new fe;function Rm(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Pl(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,T,M,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,_)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),S(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,T,M):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ce&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ce&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let T=t.get(u),M=T.envMap,_=T.envMapRotation;M&&(m.envMap.value=M,Yn.copy(_),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(Am.makeRotationFromEuler(Yn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,T,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=M*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ce&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function S(m,u){let T=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cm(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,M){let _=M.program;n.uniformBlockBinding(T,_)}function l(T,M){let _=s[T.id];_===void 0&&(g(T),_=h(T),s[T.id]=_,T.addEventListener("dispose",m));let P=M.program;n.updateUBOMapping(T,P);let A=t.render.frame;r[T.id]!==A&&(f(T),r[T.id]=A)}function h(T){let M=d();T.__bindingPointIndex=M;let _=i.createBuffer(),P=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let M=s[T.id],_=T.uniforms,P=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,C=_.length;A<C;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,v=I.length;b<v;b++){let R=I[b];if(p(R,A,b,P)===!0){let H=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],G=0;for(let K=0;K<k.length;K++){let V=k[K],rt=S(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,H+G,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,G),G+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,M,_,P){let A=T.value,C=M+"_"+_;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{let I=P[C];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return P[C]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(T){let M=T.uniforms,_=0,P=16;for(let C=0,I=M.length;C<I;C++){let b=Array.isArray(M[C])?M[C]:[M[C]];for(let v=0,R=b.length;v<R;v++){let H=b[v],k=Array.isArray(H.value)?H.value:[H.value];for(let G=0,K=k.length;G<K;G++){let V=k[G],rt=S(V),X=_%P,pt=X%rt.boundary,Mt=X+pt;_+=pt,Mt!==0&&P-Mt<rt.storage&&(_+=P-Mt),H.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=rt.storage}}}let A=_%P;return A>0&&(_+=P-A),T.__size=_,T.__cache={},this}function S(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){let M=T.target;M.removeEventListener("dispose",m);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var pr=class{constructor(t={}){let{canvas:e=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),S=new Int32Array(4),m=null,u=null,T=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=Fn,this.toneMappingExposure=1;let _=this,P=!1,A=0,C=0,I=null,b=-1,v=null,R=new pe,H=new pe,k=null,G=new qt(0),K=0,V=e.width,rt=e.height,X=1,pt=null,Mt=null,St=new pe(0,0,V,rt),Ft=new pe(0,0,V,rt),ee=!1,J=new hs,ct=!1,At=!1,ht=new fe,Ut=new fe,kt=new D,Bt=new pe,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function at(){return I===null?X:1}let w=n;function Ct(y,U){return e.getContext(y,U)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yo}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",vt,!1),w===null){let U="webgl2";if(w=Ct(U,y),w===null)throw Ct(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let it,Tt,ut,Ot,yt,E,x,B,Z,tt,q,It,gt,bt,Zt,st,Et,Nt,zt,wt,Jt,Wt,se,L;function ft(){it=new Xf(w),it.init(),Wt=new bm(w,it),Tt=new zf(w,it,t,Wt),ut=new ym(w,it),Tt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Ot=new Zf(w),yt=new om,E=new Sm(w,it,ut,yt,Tt,Wt,Ot),x=new Vf(_),B=new Wf(_),Z=new tu(w),se=new Of(w,Z),tt=new Yf(w,Z,Ot,se),q=new $f(w,tt,Z,Ot),zt=new Jf(w,Tt,E),st=new kf(yt),It=new am(_,x,B,it,Tt,se,st),gt=new Rm(_,yt),bt=new lm,Zt=new mm(it),Nt=new Ff(_,x,B,ut,q,p,c),Et=new xm(_,q,Tt),L=new Cm(w,Ot,Tt,ut),wt=new Bf(w,it,Ot),Jt=new qf(w,it,Ot),Ot.programs=It.programs,_.capabilities=Tt,_.extensions=it,_.properties=yt,_.renderLists=bt,_.shadowMap=Et,_.state=ut,_.info=Ot}ft();let Y=new So(_,w);this.xr=Y,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let y=it.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=it.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(y){y!==void 0&&(X=y,this.setSize(V,rt,!1))},this.getSize=function(y){return y.set(V,rt)},this.setSize=function(y,U,O=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=y,rt=U,e.width=Math.floor(y*X),e.height=Math.floor(U*X),O===!0&&(e.style.width=y+"px",e.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(V*X,rt*X).floor()},this.setDrawingBufferSize=function(y,U,O){V=y,rt=U,X=O,e.width=Math.floor(y*O),e.height=Math.floor(U*O),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(R)},this.getViewport=function(y){return y.copy(St)},this.setViewport=function(y,U,O,z){y.isVector4?St.set(y.x,y.y,y.z,y.w):St.set(y,U,O,z),ut.viewport(R.copy(St).multiplyScalar(X).round())},this.getScissor=function(y){return y.copy(Ft)},this.setScissor=function(y,U,O,z){y.isVector4?Ft.set(y.x,y.y,y.z,y.w):Ft.set(y,U,O,z),ut.scissor(H.copy(Ft).multiplyScalar(X).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(y){ut.setScissorTest(ee=y)},this.setOpaqueSort=function(y){pt=y},this.setTransparentSort=function(y){Mt=y},this.getClearColor=function(y){return y.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(y=!0,U=!0,O=!0){let z=0;if(y){let N=!1;if(I!==null){let nt=I.texture.format;N=nt===tc||nt===jo||nt===Qo}if(N){let nt=I.texture.type,ot=nt===Tn||nt===Qn||nt===os||nt===Li||nt===$o||nt===Ko,Rt=Nt.getClearColor(),Pt=Nt.getClearAlpha(),Vt=Rt.r,Gt=Rt.g,Lt=Rt.b;ot?(g[0]=Vt,g[1]=Gt,g[2]=Lt,g[3]=Pt,w.clearBufferuiv(w.COLOR,0,g)):(S[0]=Vt,S[1]=Gt,S[2]=Lt,S[3]=Pt,w.clearBufferiv(w.COLOR,0,S))}else z|=w.COLOR_BUFFER_BIT}U&&(z|=w.DEPTH_BUFFER_BIT),O&&(z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),bt.dispose(),Zt.dispose(),yt.dispose(),x.dispose(),B.dispose(),q.dispose(),se.dispose(),L.dispose(),It.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",si),Y.removeEventListener("sessionend",Gi),an.stop()};function Q(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let y=Ot.autoReset,U=Et.enabled,O=Et.autoUpdate,z=Et.needsUpdate,N=Et.type;ft(),Ot.autoReset=y,Et.enabled=U,Et.autoUpdate=O,Et.needsUpdate=z,Et.type=N}function vt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ht(y){let U=y.target;U.removeEventListener("dispose",Ht),le(U)}function le(y){_e(y),yt.remove(y)}function _e(y){let U=yt.get(y).programs;U!==void 0&&(U.forEach(function(O){It.releaseProgram(O)}),y.isShaderMaterial&&It.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,O,z,N,nt){U===null&&(U=$t);let ot=N.isMesh&&N.matrixWorld.determinant()<0,Rt=mt(y,U,O,z,N);ut.setMaterial(z,ot);let Pt=O.index,Vt=1;if(z.wireframe===!0){if(Pt=tt.getWireframeAttribute(O),Pt===void 0)return;Vt=2}let Gt=O.drawRange,Lt=O.attributes.position,Qt=Gt.start*Vt,re=(Gt.start+Gt.count)*Vt;nt!==null&&(Qt=Math.max(Qt,nt.start*Vt),re=Math.min(re,(nt.start+nt.count)*Vt)),Pt!==null?(Qt=Math.max(Qt,0),re=Math.min(re,Pt.count)):Lt!=null&&(Qt=Math.max(Qt,0),re=Math.min(re,Lt.count));let ae=re-Qt;if(ae<0||ae===1/0)return;se.setup(N,z,Rt,O,Pt);let Te,Kt=wt;if(Pt!==null&&(Te=Z.get(Pt),Kt=Jt,Kt.setIndex(Te)),N.isMesh)z.wireframe===!0?(ut.setLineWidth(z.wireframeLinewidth*at()),Kt.setMode(w.LINES)):Kt.setMode(w.TRIANGLES);else if(N.isLine){let Dt=z.linewidth;Dt===void 0&&(Dt=1),ut.setLineWidth(Dt*at()),N.isLineSegments?Kt.setMode(w.LINES):N.isLineLoop?Kt.setMode(w.LINE_LOOP):Kt.setMode(w.LINE_STRIP)}else N.isPoints?Kt.setMode(w.POINTS):N.isSprite&&Kt.setMode(w.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Kt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Kt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Dt=N._multiDrawStarts,ze=N._multiDrawCounts,jt=N._multiDrawCount,Pe=Pt?Z.get(Pt).bytesPerElement:1,un=yt.get(z).currentProgram.getUniforms();for(let Se=0;Se<jt;Se++)un.setValue(w,"_gl_DrawID",Se),Kt.render(Dt[Se]/Pe,ze[Se])}else if(N.isInstancedMesh)Kt.renderInstances(Qt,ae,N.count);else if(O.isInstancedBufferGeometry){let Dt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ze=Math.min(O.instanceCount,Dt);Kt.renderInstances(Qt,ae,ze)}else Kt.render(Qt,ae)};function ne(y,U,O){y.transparent===!0&&y.side===yn&&y.forceSinglePass===!1?(y.side=Ce,y.needsUpdate=!0,j(y,U,O),y.side=On,y.needsUpdate=!0,j(y,U,O),y.side=yn):j(y,U,O)}this.compile=function(y,U,O=null){O===null&&(O=y),u=Zt.get(O),u.init(U),M.push(u),O.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),y!==O&&y.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights();let z=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let nt=N.material;if(nt)if(Array.isArray(nt))for(let ot=0;ot<nt.length;ot++){let Rt=nt[ot];ne(Rt,O,N),z.add(Rt)}else ne(nt,O,N),z.add(nt)}),M.pop(),u=null,z},this.compileAsync=function(y,U,O=null){let z=this.compile(y,U,O);return new Promise(N=>{function nt(){if(z.forEach(function(ot){yt.get(ot).currentProgram.isReady()&&z.delete(ot)}),z.size===0){N(y);return}setTimeout(nt,10)}it.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Ee=null;function Oe(y){Ee&&Ee(y)}function si(){an.stop()}function Gi(){an.start()}let an=new Ll;an.setAnimationLoop(Oe),typeof self!="undefined"&&an.setContext(self),this.setAnimationLoop=function(y){Ee=y,Y.setAnimationLoop(y),y===null?an.stop():an.start()},Y.addEventListener("sessionstart",si),Y.addEventListener("sessionend",Gi),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),y.isScene===!0&&y.onBeforeRender(_,y,U,I),u=Zt.get(y,M.length),u.init(U),M.push(u),Ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),J.setFromProjectionMatrix(Ut),At=this.localClippingEnabled,ct=st.init(this.clippingPlanes,At),m=bt.get(y,T.length),m.init(),T.push(m),Y.enabled===!0&&Y.isPresenting===!0){let nt=_.xr.getDepthSensingMesh();nt!==null&&Wi(nt,U,-1/0,_.sortObjects)}Wi(y,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(pt,Mt),$=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,$&&Nt.addToRenderList(m,y),this.info.render.frame++,ct===!0&&st.beginShadows();let O=u.state.shadowsArray;Et.render(O,y,U),ct===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,N=m.transmissive;if(u.setupLights(),U.isArrayCamera){let nt=U.cameras;if(N.length>0)for(let ot=0,Rt=nt.length;ot<Rt;ot++){let Pt=nt[ot];Yi(z,N,y,Pt)}$&&Nt.render(y);for(let ot=0,Rt=nt.length;ot<Rt;ot++){let Pt=nt[ot];Xi(m,y,Pt,Pt.viewport)}}else N.length>0&&Yi(z,N,y,U),$&&Nt.render(y),Xi(m,y,U);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),y.isScene===!0&&y.onAfterRender(_,y,U),se.resetDefaultState(),b=-1,v=null,M.pop(),M.length>0?(u=M[M.length-1],ct===!0&&st.setGlobalState(_.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Wi(y,U,O,z){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)O=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)u.pushLight(y),y.castShadow&&u.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||J.intersectsSprite(y)){z&&Bt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ut);let ot=q.update(y),Rt=y.material;Rt.visible&&m.push(y,ot,Rt,O,Bt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||J.intersectsObject(y))){let ot=q.update(y),Rt=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Bt.copy(y.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Bt.copy(ot.boundingSphere.center)),Bt.applyMatrix4(y.matrixWorld).applyMatrix4(Ut)),Array.isArray(Rt)){let Pt=ot.groups;for(let Vt=0,Gt=Pt.length;Vt<Gt;Vt++){let Lt=Pt[Vt],Qt=Rt[Lt.materialIndex];Qt&&Qt.visible&&m.push(y,ot,Qt,O,Bt.z,Lt)}}else Rt.visible&&m.push(y,ot,Rt,O,Bt.z,null)}}let nt=y.children;for(let ot=0,Rt=nt.length;ot<Rt;ot++)Wi(nt[ot],U,O,z)}function Xi(y,U,O,z){let N=y.opaque,nt=y.transmissive,ot=y.transparent;u.setupLightsView(O),ct===!0&&st.setGlobalState(_.clippingPlanes,O),z&&ut.viewport(R.copy(z)),N.length>0&&W(N,U,O),nt.length>0&&W(nt,U,O),ot.length>0&&W(ot,U,O),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Yi(y,U,O,z){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[z.id]===void 0&&(u.state.transmissionRenderTarget[z.id]=new wn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Ms:Tn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let nt=u.state.transmissionRenderTarget[z.id],ot=z.viewport||R;nt.setSize(ot.z,ot.w);let Rt=_.getRenderTarget();_.setRenderTarget(nt),_.getClearColor(G),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),$&&Nt.render(O);let Pt=_.toneMapping;_.toneMapping=Fn;let Vt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),u.setupLightsView(z),ct===!0&&st.setGlobalState(_.clippingPlanes,z),W(y,O,z),E.updateMultisampleRenderTarget(nt),E.updateRenderTargetMipmap(nt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Lt=0,Qt=U.length;Lt<Qt;Lt++){let re=U[Lt],ae=re.object,Te=re.geometry,Kt=re.material,Dt=re.group;if(Kt.side===yn&&ae.layers.test(z.layers)){let ze=Kt.side;Kt.side=Ce,Kt.needsUpdate=!0,et(ae,O,z,Te,Kt,Dt),Kt.side=ze,Kt.needsUpdate=!0,Gt=!0}}Gt===!0&&(E.updateMultisampleRenderTarget(nt),E.updateRenderTargetMipmap(nt))}_.setRenderTarget(Rt),_.setClearColor(G,K),Vt!==void 0&&(z.viewport=Vt),_.toneMapping=Pt}function W(y,U,O){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,nt=y.length;N<nt;N++){let ot=y[N],Rt=ot.object,Pt=ot.geometry,Vt=z===null?ot.material:z,Gt=ot.group;Rt.layers.test(O.layers)&&et(Rt,U,O,Pt,Vt,Gt)}}function et(y,U,O,z,N,nt){y.onBeforeRender(_,U,O,z,N,nt),y.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(_,U,O,z,y,nt),N.transparent===!0&&N.side===yn&&N.forceSinglePass===!1?(N.side=Ce,N.needsUpdate=!0,_.renderBufferDirect(O,U,z,N,y,nt),N.side=On,N.needsUpdate=!0,_.renderBufferDirect(O,U,z,N,y,nt),N.side=yn):_.renderBufferDirect(O,U,z,N,y,nt),y.onAfterRender(_,U,O,z,N,nt)}function j(y,U,O){U.isScene!==!0&&(U=$t);let z=yt.get(y),N=u.state.lights,nt=u.state.shadowsArray,ot=N.state.version,Rt=It.getParameters(y,N.state,nt,U,O),Pt=It.getProgramCacheKey(Rt),Vt=z.programs;z.environment=y.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(y.isMeshStandardMaterial?B:x).get(y.envMap||z.environment),z.envMapRotation=z.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Vt===void 0&&(y.addEventListener("dispose",Ht),Vt=new Map,z.programs=Vt);let Gt=Vt.get(Pt);if(Gt!==void 0){if(z.currentProgram===Gt&&z.lightsStateVersion===ot)return lt(y,Rt),Gt}else Rt.uniforms=It.getUniforms(y),y.onBeforeCompile(Rt,_),Gt=It.acquireProgram(Rt,Pt),Vt.set(Pt,Gt),z.uniforms=Rt.uniforms;let Lt=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Lt.clippingPlanes=st.uniform),lt(y,Rt),z.needsLights=Be(y),z.lightsStateVersion=ot,z.needsLights&&(Lt.ambientLightColor.value=N.state.ambient,Lt.lightProbe.value=N.state.probe,Lt.directionalLights.value=N.state.directional,Lt.directionalLightShadows.value=N.state.directionalShadow,Lt.spotLights.value=N.state.spot,Lt.spotLightShadows.value=N.state.spotShadow,Lt.rectAreaLights.value=N.state.rectArea,Lt.ltc_1.value=N.state.rectAreaLTC1,Lt.ltc_2.value=N.state.rectAreaLTC2,Lt.pointLights.value=N.state.point,Lt.pointLightShadows.value=N.state.pointShadow,Lt.hemisphereLights.value=N.state.hemi,Lt.directionalShadowMap.value=N.state.directionalShadowMap,Lt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Lt.spotShadowMap.value=N.state.spotShadowMap,Lt.spotLightMatrix.value=N.state.spotLightMatrix,Lt.spotLightMap.value=N.state.spotLightMap,Lt.pointShadowMap.value=N.state.pointShadowMap,Lt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Gt,z.uniformsList=null,Gt}function F(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=Ri.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function lt(y,U){let O=yt.get(y);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function mt(y,U,O,z,N){U.isScene!==!0&&(U=$t),E.resetTextureUnits();let nt=U.fog,ot=z.isMeshStandardMaterial?U.environment:null,Rt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ki,Pt=(z.isMeshStandardMaterial?B:x).get(z.envMap||ot),Vt=z.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Gt=!!O.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Lt=!!O.morphAttributes.position,Qt=!!O.morphAttributes.normal,re=!!O.morphAttributes.color,ae=Fn;z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ae=_.toneMapping);let Te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Kt=Te!==void 0?Te.length:0,Dt=yt.get(z),ze=u.state.lights;if(ct===!0&&(At===!0||y!==v)){let xe=y===v&&z.id===b;st.setState(z,y,xe)}let jt=!1;z.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==ze.state.version||Dt.outputColorSpace!==Rt||N.isBatchedMesh&&Dt.batching===!1||!N.isBatchedMesh&&Dt.batching===!0||N.isBatchedMesh&&Dt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Dt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Dt.instancing===!1||!N.isInstancedMesh&&Dt.instancing===!0||N.isSkinnedMesh&&Dt.skinning===!1||!N.isSkinnedMesh&&Dt.skinning===!0||N.isInstancedMesh&&Dt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Dt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Dt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Dt.instancingMorph===!1&&N.morphTexture!==null||Dt.envMap!==Pt||z.fog===!0&&Dt.fog!==nt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==st.numPlanes||Dt.numIntersection!==st.numIntersection)||Dt.vertexAlphas!==Vt||Dt.vertexTangents!==Gt||Dt.morphTargets!==Lt||Dt.morphNormals!==Qt||Dt.morphColors!==re||Dt.toneMapping!==ae||Dt.morphTargetsCount!==Kt)&&(jt=!0):(jt=!0,Dt.__version=z.version);let Pe=Dt.currentProgram;jt===!0&&(Pe=j(z,U,N));let un=!1,Se=!1,dn=!1,he=Pe.getUniforms(),ke=Dt.uniforms;if(ut.useProgram(Pe.program)&&(un=!0,Se=!0,dn=!0),z.id!==b&&(b=z.id,Se=!0),un||v!==y){ut.buffers.depth.getReversed()?(ht.copy(y.projectionMatrix),Uh(ht),Nh(ht),he.setValue(w,"projectionMatrix",ht)):he.setValue(w,"projectionMatrix",y.projectionMatrix),he.setValue(w,"viewMatrix",y.matrixWorldInverse);let qe=he.map.cameraPosition;qe!==void 0&&qe.setValue(w,kt.setFromMatrixPosition(y.matrixWorld)),Tt.logarithmicDepthBuffer&&he.setValue(w,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&he.setValue(w,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,Se=!0,dn=!0)}if(N.isSkinnedMesh){he.setOptional(w,N,"bindMatrix"),he.setOptional(w,N,"bindMatrixInverse");let xe=N.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),he.setValue(w,"boneTexture",xe.boneTexture,E))}N.isBatchedMesh&&(he.setOptional(w,N,"batchingTexture"),he.setValue(w,"batchingTexture",N._matricesTexture,E),he.setOptional(w,N,"batchingIdTexture"),he.setValue(w,"batchingIdTexture",N._indirectTexture,E),he.setOptional(w,N,"batchingColorTexture"),N._colorsTexture!==null&&he.setValue(w,"batchingColorTexture",N._colorsTexture,E));let Ve=O.morphAttributes;if((Ve.position!==void 0||Ve.normal!==void 0||Ve.color!==void 0)&&zt.update(N,O,Pe),(Se||Dt.receiveShadow!==N.receiveShadow)&&(Dt.receiveShadow=N.receiveShadow,he.setValue(w,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(ke.envMap.value=Pt,ke.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(ke.envMapIntensity.value=U.environmentIntensity),Se&&(he.setValue(w,"toneMappingExposure",_.toneMappingExposure),Dt.needsLights&&ie(ke,dn),nt&&z.fog===!0&&gt.refreshFogUniforms(ke,nt),gt.refreshMaterialUniforms(ke,z,X,rt,u.state.transmissionRenderTarget[y.id]),Ri.upload(w,F(Dt),ke,E)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ri.upload(w,F(Dt),ke,E),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&he.setValue(w,"center",N.center),he.setValue(w,"modelViewMatrix",N.modelViewMatrix),he.setValue(w,"normalMatrix",N.normalMatrix),he.setValue(w,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let xe=z.uniformsGroups;for(let qe=0,Qe=xe.length;qe<Qe;qe++){let rc=xe[qe];L.update(rc,Pe),L.bind(rc,Pe)}}return Pe}function ie(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function Be(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(y,U,O){yt.get(y.texture).__webglTexture=U,yt.get(y.depthTexture).__webglTexture=O;let z=yt.get(y);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=O===void 0,z.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,U){let O=yt.get(y);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,O=0){I=y,A=U,C=O;let z=!0,N=null,nt=!1,ot=!1;if(y){let Pt=yt.get(y);if(Pt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(w.FRAMEBUFFER,null),z=!1;else if(Pt.__webglFramebuffer===void 0)E.setupRenderTarget(y);else if(Pt.__hasExternalTextures)E.rebindTextures(y,yt.get(y.texture).__webglTexture,yt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Lt=y.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&yt.has(Lt)&&(y.width!==Lt.image.width||y.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(y)}}let Vt=y.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(ot=!0);let Gt=yt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Gt[U])?N=Gt[U][O]:N=Gt[U],nt=!0):y.samples>0&&E.useMultisampledRTT(y)===!1?N=yt.get(y).__webglMultisampledFramebuffer:Array.isArray(Gt)?N=Gt[O]:N=Gt,R.copy(y.viewport),H.copy(y.scissor),k=y.scissorTest}else R.copy(St).multiplyScalar(X).floor(),H.copy(Ft).multiplyScalar(X).floor(),k=ee;if(ut.bindFramebuffer(w.FRAMEBUFFER,N)&&z&&ut.drawBuffers(y,N),ut.viewport(R),ut.scissor(H),ut.setScissorTest(k),nt){let Pt=yt.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pt.__webglTexture,O)}else if(ot){let Pt=yt.get(y.texture),Vt=U||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Pt.__webglTexture,O||0,Vt)}b=-1},this.readRenderTargetPixels=function(y,U,O,z,N,nt,ot){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ot!==void 0&&(Rt=Rt[ot]),Rt){ut.bindFramebuffer(w.FRAMEBUFFER,Rt);try{let Pt=y.texture,Vt=Pt.format,Gt=Pt.type;if(!Tt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-z&&O>=0&&O<=y.height-N&&w.readPixels(U,O,z,N,Wt.convert(Vt),Wt.convert(Gt),nt)}finally{let Pt=I!==null?yt.get(I).__webglFramebuffer:null;ut.bindFramebuffer(w.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(y,U,O,z,N,nt,ot){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ot!==void 0&&(Rt=Rt[ot]),Rt){let Pt=y.texture,Vt=Pt.format,Gt=Pt.type;if(!Tt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=y.width-z&&O>=0&&O<=y.height-N){ut.bindFramebuffer(w.FRAMEBUFFER,Rt);let Lt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Lt),w.bufferData(w.PIXEL_PACK_BUFFER,nt.byteLength,w.STREAM_READ),w.readPixels(U,O,z,N,Wt.convert(Vt),Wt.convert(Gt),0);let Qt=I!==null?yt.get(I).__webglFramebuffer:null;ut.bindFramebuffer(w.FRAMEBUFFER,Qt);let re=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Dh(w,re,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Lt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,nt),w.deleteBuffer(Lt),w.deleteSync(re),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,U=null,O=0){y.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,y=arguments[1]);let z=Math.pow(2,-O),N=Math.floor(y.image.width*z),nt=Math.floor(y.image.height*z),ot=U!==null?U.x:0,Rt=U!==null?U.y:0;E.setTexture2D(y,0),w.copyTexSubImage2D(w.TEXTURE_2D,O,0,0,ot,Rt,N,nt),ut.unbindTexture()},this.copyTextureToTexture=function(y,U,O=null,z=null,N=0){y.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,y=arguments[1],U=arguments[2],N=arguments[3]||0,O=null);let nt,ot,Rt,Pt,Vt,Gt,Lt,Qt,re,ae=y.isCompressedTexture?y.mipmaps[N]:y.image;O!==null?(nt=O.max.x-O.min.x,ot=O.max.y-O.min.y,Rt=O.isBox3?O.max.z-O.min.z:1,Pt=O.min.x,Vt=O.min.y,Gt=O.isBox3?O.min.z:0):(nt=ae.width,ot=ae.height,Rt=ae.depth||1,Pt=0,Vt=0,Gt=0),z!==null?(Lt=z.x,Qt=z.y,re=z.z):(Lt=0,Qt=0,re=0);let Te=Wt.convert(U.format),Kt=Wt.convert(U.type),Dt;U.isData3DTexture?(E.setTexture3D(U,0),Dt=w.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),Dt=w.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),Dt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,U.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,U.unpackAlignment);let ze=w.getParameter(w.UNPACK_ROW_LENGTH),jt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Pe=w.getParameter(w.UNPACK_SKIP_PIXELS),un=w.getParameter(w.UNPACK_SKIP_ROWS),Se=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,ae.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ae.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Pt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Vt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Gt);let dn=y.isDataArrayTexture||y.isData3DTexture,he=U.isDataArrayTexture||U.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let ke=yt.get(y),Ve=yt.get(U),xe=yt.get(ke.__renderTarget),qe=yt.get(Ve.__renderTarget);ut.bindFramebuffer(w.READ_FRAMEBUFFER,xe.__webglFramebuffer),ut.bindFramebuffer(w.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Qe=0;Qe<Rt;Qe++)dn&&w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,yt.get(y).__webglTexture,N,Gt+Qe),y.isDepthTexture?(he&&w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,yt.get(U).__webglTexture,N,re+Qe),w.blitFramebuffer(Pt,Vt,nt,ot,Lt,Qt,nt,ot,w.DEPTH_BUFFER_BIT,w.NEAREST)):he?w.copyTexSubImage3D(Dt,N,Lt,Qt,re+Qe,Pt,Vt,nt,ot):w.copyTexSubImage2D(Dt,N,Lt,Qt,re+Qe,Pt,Vt,nt,ot);ut.bindFramebuffer(w.READ_FRAMEBUFFER,null),ut.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else he?y.isDataTexture||y.isData3DTexture?w.texSubImage3D(Dt,N,Lt,Qt,re,nt,ot,Rt,Te,Kt,ae.data):U.isCompressedArrayTexture?w.compressedTexSubImage3D(Dt,N,Lt,Qt,re,nt,ot,Rt,Te,ae.data):w.texSubImage3D(Dt,N,Lt,Qt,re,nt,ot,Rt,Te,Kt,ae):y.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,N,Lt,Qt,nt,ot,Te,Kt,ae.data):y.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,N,Lt,Qt,ae.width,ae.height,Te,ae.data):w.texSubImage2D(w.TEXTURE_2D,N,Lt,Qt,nt,ot,Te,Kt,ae);w.pixelStorei(w.UNPACK_ROW_LENGTH,ze),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,jt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Pe),w.pixelStorei(w.UNPACK_SKIP_ROWS,un),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Se),N===0&&U.generateMipmaps&&w.generateMipmap(Dt),ut.unbindTexture()},this.copyTextureToTexture3D=function(y,U,O=null,z=null,N=0){return y.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,z=arguments[1]||null,y=arguments[2],U=arguments[3],N=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,U,O,z,N)},this.initRenderTarget=function(y){yt.get(y).__webglFramebuffer===void 0&&E.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?E.setTextureCube(y,0):y.isData3DTexture?E.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?E.setTexture2DArray(y,0):E.setTexture2D(y,0),ut.unbindTexture()},this.resetState=function(){A=0,C=0,I=null,ut.reset(),se.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var mr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gr=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=io,this.updateRanges=[],this.version=0,this.uuid=bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Le=new D,_r=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},us=class extends kn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vi,Ki=new D,yi=new D,Mi=new D,Si=new dt,Qi=new dt,Ol=new fe,Ws=new D,ji=new D,Xs=new D,rl=new dt,fa=new dt,al=new dt,xr=class extends Ie{constructor(t=new us){if(super(),this.isSprite=!0,this.type="Sprite",vi===void 0){vi=new Je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bo(e,5);vi.setIndex([0,1,2,0,2,3]),vi.setAttribute("position",new _r(n,3,0,!1)),vi.setAttribute("uv",new _r(n,2,3,!1))}this.geometry=vi,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yi.setFromMatrixScale(this.matrixWorld),Ol.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yi.multiplyScalar(-Mi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ys(Ws.set(-.5,-.5,0),Mi,a,yi,s,r),Ys(ji.set(.5,-.5,0),Mi,a,yi,s,r),Ys(Xs.set(.5,.5,0),Mi,a,yi,s,r),rl.set(0,0),fa.set(1,0),al.set(1,1);let o=t.ray.intersectTriangle(Ws,ji,Xs,!1,Ki);if(o===null&&(Ys(ji.set(-.5,.5,0),Mi,a,yi,s,r),fa.set(0,1),o=t.ray.intersectTriangle(Ws,Xs,ji,!1,Ki),o===null))return;let c=t.ray.origin.distanceTo(Ki);c<t.near||c>t.far||e.push({distance:c,point:Ki.clone(),uv:Un.getInterpolation(Ki,Ws,ji,Xs,rl,fa,al,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ys(i,t,e,n,s,r){Si.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Qi.x=r*Si.x-s*Si.y,Qi.y=s*Si.x+r*Si.y):Qi.copy(Si),i.copy(t),i.x+=Qi.x,i.y+=Qi.y,i.applyMatrix4(Ol)}var ds=class extends Fe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ke=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new dt:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],a=[],o=new D,c=new fe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Re(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Re(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fs=class extends Ke{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*d+this.aX,l=f*d+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eo=class extends fs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var qs=new D,pa=new nc,ma=new nc,ga=new nc,To=class extends Ke{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(qs.subVectors(s[0],s[1]).add(s[0]),l=qs);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),S=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),pa.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,S,m),ma.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,S,m),ga.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(pa.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),ma.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),ga.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(pa.calc(c),ma.calc(c),ga.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ol(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Im(i,t){let e=1-i;return e*e*t}function Pm(i,t){return 2*(1-i)*i*t}function Lm(i,t){return i*i*t}function is(i,t,e,n){return Im(i,t)+Pm(i,e)+Lm(i,n)}function Dm(i,t){let e=1-i;return e*e*e*t}function Um(i,t){let e=1-i;return 3*e*e*i*t}function Nm(i,t){return 3*(1-i)*i*i*t}function Fm(i,t){return i*i*i*t}function ss(i,t,e,n,s){return Dm(i,t)+Um(i,e)+Nm(i,n)+Fm(i,s)}var vr=class extends Ke{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ss(t,s.x,r.x,a.x,o.x),ss(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends Ke{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ss(t,s.x,r.x,a.x,o.x),ss(t,s.y,r.y,a.y,o.y),ss(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yr=class extends Ke{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Ke{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends Ke{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(is(t,s.x,r.x,a.x),is(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends Ke{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(is(t,s.x,r.x,a.x),is(t,s.y,r.y,a.y),is(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends Ke{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ol(o,c.x,l.x,h.x,d.x),ol(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Co=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:To,CubicBezierCurve:vr,CubicBezierCurve3:wo,EllipseCurve:fs,LineCurve:yr,LineCurve3:Ao,QuadraticBezierCurve:Mr,QuadraticBezierCurve3:Ro,SplineCurve:Sr}),Io=class extends Ke{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Co[s.type]().fromJSON(s))}return this}},br=class extends Io{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yr(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Mr(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new vr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Sr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new fs(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Oi=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,S=[],m=n/2,u=0;T(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(p,2));function T(){let _=new D,P=new D,A=0,C=(e-t)/n;for(let I=0;I<=r;I++){let b=[],v=I/r,R=v*(e-t)+t;for(let H=0;H<=s;H++){let k=H/s,G=k*c+o,K=Math.sin(G),V=Math.cos(G);P.x=R*K,P.y=-v*n+m,P.z=R*V,d.push(P.x,P.y,P.z),_.set(K,C,V).normalize(),f.push(_.x,_.y,_.z),p.push(k,1-v),b.push(g++)}S.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let v=S[b][I],R=S[b+1][I],H=S[b+1][I+1],k=S[b][I+1];(t>0||b!==0)&&(h.push(v,R,k),A+=3),(e>0||b!==r-1)&&(h.push(R,H,k),A+=3)}l.addGroup(u,A,0),u+=A}function M(_){let P=g,A=new dt,C=new D,I=0,b=_===!0?t:e,v=_===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),g++;let R=g;for(let H=0;H<=s;H++){let G=H/s*c+o,K=Math.cos(G),V=Math.sin(G);C.x=b*V,C.y=m*v,C.z=b*K,d.push(C.x,C.y,C.z),f.push(0,v,0),A.x=K*.5+.5,A.y=V*.5*v+.5,p.push(A.x,A.y),g++}for(let H=0;H<s;H++){let k=P+H,G=R+H;_===!0?h.push(G,G+1,k):h.push(G+1,G,k),I+=3}l.addGroup(u,I,_===!0?1:2),u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Er=class i extends Oi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Po=class i extends Je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let M=new D,_=new D,P=new D;for(let A=0;A<e.length;A+=3)p(e[A+0],M),p(e[A+1],_),p(e[A+2],P),c(M,_,P,T)}function c(T,M,_,P){let A=P+1,C=[];for(let I=0;I<=A;I++){C[I]=[];let b=T.clone().lerp(_,I/A),v=M.clone().lerp(_,I/A),R=A-I;for(let H=0;H<=R;H++)H===0&&I===A?C[I][H]=b:C[I][H]=b.clone().lerp(v,H/R)}for(let I=0;I<A;I++)for(let b=0;b<2*(A-I)-1;b++){let v=Math.floor(b/2);b%2===0?(f(C[I][v+1]),f(C[I+1][v]),f(C[I][v])):(f(C[I][v+1]),f(C[I+1][v+1]),f(C[I+1][v]))}}function l(T){let M=new D;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(T),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let T=new D;for(let M=0;M<r.length;M+=3){T.x=r[M+0],T.y=r[M+1],T.z=r[M+2];let _=m(T)/2/Math.PI+.5,P=u(T)/Math.PI+.5;a.push(_,1-P)}g(),d()}function d(){for(let T=0;T<a.length;T+=6){let M=a[T+0],_=a[T+2],P=a[T+4],A=Math.max(M,_,P),C=Math.min(M,_,P);A>.9&&C<.1&&(M<.2&&(a[T+0]+=1),_<.2&&(a[T+2]+=1),P<.2&&(a[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function p(T,M){let _=T*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let T=new D,M=new D,_=new D,P=new D,A=new dt,C=new dt,I=new dt;for(let b=0,v=0;b<r.length;b+=9,v+=6){T.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),A.set(a[v+0],a[v+1]),C.set(a[v+2],a[v+3]),I.set(a[v+4],a[v+5]),P.copy(T).add(M).add(_).divideScalar(3);let R=m(P);S(A,v+0,T,R),S(C,v+2,M,R),S(I,v+4,_,R)}}function S(T,M,_,P){P<0&&T.x===1&&(a[M]=T.x-1),_.x===0&&_.z===0&&(a[M]=P/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function u(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Bi=class extends br{constructor(t){super(t),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new br().fromJSON(s))}return this}},Om={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Bl(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,f,p;if(n&&(r=Hm(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)d=i[g],f=i[g+1],d<o&&(o=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return ps(r,a,e,o,c,p,0),a}};function Bl(i,t,e,n,s){let r,a;if(s===jm(i,t,e,n)>0)for(r=t;r<e;r+=n)a=cl(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=cl(r,i[r],i[r+1],a);return a&&Nr(a,a.next)&&(gs(a),a=a.next),a}function ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Nr(e,e.next)||de(e.prev,e,e.next)===0)){if(gs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ps(i,t,e,n,s,r,a){if(!i)return;!a&&r&&qm(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?zm(i,n,s,r):Bm(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),gs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=km(ei(i),t,e),ps(i,t,e,n,s,r,2)):a===2&&Vm(i,t,e,n,s,r):ps(ei(i),t,e,n,s,r,1);break}}}function Bm(i){let t=i.prev,e=i,n=i.next;if(de(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=p&&Ei(s,o,r,c,a,l,g.x,g.y)&&de(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(de(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,f=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<d?h<f?h:f:d<f?d:f,S=o>c?o>l?o:l:c>l?c:l,m=h>d?h>f?h:f:d>f?d:f,u=Lo(p,g,t,e,n),T=Lo(S,m,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=u&&_&&_.z<=T;){if(M.x>=p&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ei(o,h,c,d,l,f,M.x,M.y)&&de(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=S&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ei(o,h,c,d,l,f,_.x,_.y)&&de(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=u;){if(M.x>=p&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ei(o,h,c,d,l,f,M.x,M.y)&&de(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=T;){if(_.x>=p&&_.x<=S&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ei(o,h,c,d,l,f,_.x,_.y)&&de(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function km(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Nr(s,r)&&zl(s,n,n.next,r)&&ms(s,r)&&ms(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),gs(n),gs(n.next),n=i=r),n=n.next}while(n!==i);return ei(n)}function Vm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$m(a,o)){let c=kl(a,o);a=ei(a,a.next),c=ei(c,c.next),ps(a,t,e,n,s,r,0),ps(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hm(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Bl(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Jm(l));for(s.sort(Gm),r=0;r<s.length;r++)e=Wm(s[r],e);return e}function Gm(i,t){return i.x-t.x}function Wm(i,t){let e=Xm(i,t);if(!e)return t;let n=kl(e,i);return ei(n,n.next),ei(e,e.next)}function Xm(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ei(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),ms(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Ym(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function Ym(i,t){return de(i.prev,i,t.prev)<0&&de(t.next,i,i.next)<0}function qm(i,t,e,n){let s=i;do s.z===0&&(s.z=Lo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zm(s)}function Zm(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Lo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ei(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function $m(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Km(i,t)&&(ms(i,t)&&ms(t,i)&&Qm(i,t)&&(de(i.prev,i,t.prev)||de(i,t.prev,t))||Nr(i,t)&&de(i.prev,i,i.next)>0&&de(t.prev,t,t.next)>0)}function de(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Nr(i,t){return i.x===t.x&&i.y===t.y}function zl(i,t,e,n){let s=Js(de(i,t,e)),r=Js(de(i,t,n)),a=Js(de(e,n,i)),o=Js(de(e,n,t));return!!(s!==r&&a!==o||s===0&&Zs(i,e,t)||r===0&&Zs(i,n,t)||a===0&&Zs(e,i,n)||o===0&&Zs(e,t,n))}function Zs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Js(i){return i>0?1:i<0?-1:0}function Km(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ms(i,t){return de(i.prev,i,i.next)<0?de(i,t,i.next)>=0&&de(i,i.prev,t)>=0:de(i,t,i.prev)<0||de(i,i.next,t)<0}function Qm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kl(i,t){let e=new Do(i.i,i.x,i.y),n=new Do(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cl(i,t,e,n){let s=new Do(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Do(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var rs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ll(t),hl(n,t);let a=t.length;e.forEach(ll);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,hl(n,e[c]);let o=Om.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ll(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var _s=class i extends Je{constructor(t=new Bi([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:tg,M,_=!1,P,A,C,I;u&&(M=u.getSpacedPoints(h),_=!0,f=!1,P=u.computeFrenetFrames(h,!1),A=new D,C=new D,I=new D),f||(m=0,p=0,g=0,S=0);let b=o.extractPoints(l),v=b.shape,R=b.holes;if(!rs.isClockWise(v)){v=v.reverse();for(let $=0,at=R.length;$<at;$++){let w=R[$];rs.isClockWise(w)&&(R[$]=w.reverse())}}let k=rs.triangulateShape(v,R),G=v;for(let $=0,at=R.length;$<at;$++){let w=R[$];v=v.concat(w)}function K($,at,w){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(at,w)}let V=v.length,rt=k.length;function X($,at,w){let Ct,it,Tt,ut=$.x-at.x,Ot=$.y-at.y,yt=w.x-$.x,E=w.y-$.y,x=ut*ut+Ot*Ot,B=ut*E-Ot*yt;if(Math.abs(B)>Number.EPSILON){let Z=Math.sqrt(x),tt=Math.sqrt(yt*yt+E*E),q=at.x-Ot/Z,It=at.y+ut/Z,gt=w.x-E/tt,bt=w.y+yt/tt,Zt=((gt-q)*E-(bt-It)*yt)/(ut*E-Ot*yt);Ct=q+ut*Zt-$.x,it=It+Ot*Zt-$.y;let st=Ct*Ct+it*it;if(st<=2)return new dt(Ct,it);Tt=Math.sqrt(st/2)}else{let Z=!1;ut>Number.EPSILON?yt>Number.EPSILON&&(Z=!0):ut<-Number.EPSILON?yt<-Number.EPSILON&&(Z=!0):Math.sign(Ot)===Math.sign(E)&&(Z=!0),Z?(Ct=-Ot,it=ut,Tt=Math.sqrt(x)):(Ct=ut,it=Ot,Tt=Math.sqrt(x/2))}return new dt(Ct/Tt,it/Tt)}let pt=[];for(let $=0,at=G.length,w=at-1,Ct=$+1;$<at;$++,w++,Ct++)w===at&&(w=0),Ct===at&&(Ct=0),pt[$]=X(G[$],G[w],G[Ct]);let Mt=[],St,Ft=pt.concat();for(let $=0,at=R.length;$<at;$++){let w=R[$];St=[];for(let Ct=0,it=w.length,Tt=it-1,ut=Ct+1;Ct<it;Ct++,Tt++,ut++)Tt===it&&(Tt=0),ut===it&&(ut=0),St[Ct]=X(w[Ct],w[Tt],w[ut]);Mt.push(St),Ft=Ft.concat(St)}for(let $=0;$<m;$++){let at=$/m,w=p*Math.cos(at*Math.PI/2),Ct=g*Math.sin(at*Math.PI/2)+S;for(let it=0,Tt=G.length;it<Tt;it++){let ut=K(G[it],pt[it],Ct);ht(ut.x,ut.y,-w)}for(let it=0,Tt=R.length;it<Tt;it++){let ut=R[it];St=Mt[it];for(let Ot=0,yt=ut.length;Ot<yt;Ot++){let E=K(ut[Ot],St[Ot],Ct);ht(E.x,E.y,-w)}}}let ee=g+S;for(let $=0;$<V;$++){let at=f?K(v[$],Ft[$],ee):v[$];_?(C.copy(P.normals[0]).multiplyScalar(at.x),A.copy(P.binormals[0]).multiplyScalar(at.y),I.copy(M[0]).add(C).add(A),ht(I.x,I.y,I.z)):ht(at.x,at.y,0)}for(let $=1;$<=h;$++)for(let at=0;at<V;at++){let w=f?K(v[at],Ft[at],ee):v[at];_?(C.copy(P.normals[$]).multiplyScalar(w.x),A.copy(P.binormals[$]).multiplyScalar(w.y),I.copy(M[$]).add(C).add(A),ht(I.x,I.y,I.z)):ht(w.x,w.y,d/h*$)}for(let $=m-1;$>=0;$--){let at=$/m,w=p*Math.cos(at*Math.PI/2),Ct=g*Math.sin(at*Math.PI/2)+S;for(let it=0,Tt=G.length;it<Tt;it++){let ut=K(G[it],pt[it],Ct);ht(ut.x,ut.y,d+w)}for(let it=0,Tt=R.length;it<Tt;it++){let ut=R[it];St=Mt[it];for(let Ot=0,yt=ut.length;Ot<yt;Ot++){let E=K(ut[Ot],St[Ot],Ct);_?ht(E.x,E.y+M[h-1].y,M[h-1].x+w):ht(E.x,E.y,d+w)}}}J(),ct();function J(){let $=s.length/3;if(f){let at=0,w=V*at;for(let Ct=0;Ct<rt;Ct++){let it=k[Ct];Ut(it[2]+w,it[1]+w,it[0]+w)}at=h+m*2,w=V*at;for(let Ct=0;Ct<rt;Ct++){let it=k[Ct];Ut(it[0]+w,it[1]+w,it[2]+w)}}else{for(let at=0;at<rt;at++){let w=k[at];Ut(w[2],w[1],w[0])}for(let at=0;at<rt;at++){let w=k[at];Ut(w[0]+V*h,w[1]+V*h,w[2]+V*h)}}n.addGroup($,s.length/3-$,0)}function ct(){let $=s.length/3,at=0;At(G,at),at+=G.length;for(let w=0,Ct=R.length;w<Ct;w++){let it=R[w];At(it,at),at+=it.length}n.addGroup($,s.length/3-$,1)}function At($,at){let w=$.length;for(;--w>=0;){let Ct=w,it=w-1;it<0&&(it=$.length-1);for(let Tt=0,ut=h+m*2;Tt<ut;Tt++){let Ot=V*Tt,yt=V*(Tt+1),E=at+Ct+Ot,x=at+it+Ot,B=at+it+yt,Z=at+Ct+yt;kt(E,x,B,Z)}}}function ht($,at,w){c.push($),c.push(at),c.push(w)}function Ut($,at,w){Bt($),Bt(at),Bt(w);let Ct=s.length/3,it=T.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);$t(it[0]),$t(it[1]),$t(it[2])}function kt($,at,w,Ct){Bt($),Bt(at),Bt(Ct),Bt(at),Bt(w),Bt(Ct);let it=s.length/3,Tt=T.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);$t(Tt[0]),$t(Tt[1]),$t(Tt[3]),$t(Tt[1]),$t(Tt[2]),$t(Tt[3])}function Bt($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function $t($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return eg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Co[s.type]().fromJSON(s)),new i(n,t.options)}},tg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],S=t[r*3],m=t[r*3+1],u=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new dt(a,1-c),new dt(l,1-d),new dt(f,1-g),new dt(S,1-u)]:[new dt(o,1-c),new dt(h,1-d),new dt(p,1-g),new dt(m,1-u)]}};function eg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Tr=class i extends Po{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var xs=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new D,f=new D,p=[],g=[],S=[],m=[];for(let u=0;u<=n;u++){let T=[],M=u/n,_=0;u===0&&a===0?_=.5/e:u===n&&c===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){let A=P/e;d.x=-t*Math.cos(s+A*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+A*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),S.push(f.x,f.y,f.z),m.push(A+_,1-M),T.push(l++)}h.push(T)}for(let u=0;u<n;u++)for(let T=0;T<e;T++){let M=h[u][T+1],_=h[u][T],P=h[u+1][T],A=h[u+1][T+1];(u!==0||a>0)&&p.push(M,_,A),(u!==n-1||c<Math.PI)&&p.push(_,P,A)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(S,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wr=class extends kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function $s(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ng(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uo=class extends zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uc:r=t,o=2*e-n;break;case dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uc:a=t,c=2*n-e;break;case dc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),S=g*g,m=S*g,u=-f*m+2*f*S-f*g,T=(1+f)*m+(-1.5-2*f)*S+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*S+.5*g,_=p*m-p*S;for(let P=0;P!==o;++P)r[P]=u*a[h+P]+T*a[l+P]+M*a[c+P]+_*a[d+P];return r}},No=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},Fo=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case nr:e=this.InterpolantFactoryMethodDiscrete;break;case no:e=this.InterpolantFactoryMethodLinear;break;case Br:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Br}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ng(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Br,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let S=e[d+g];if(S!==e[f+g]||S!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=no;var ni=class extends rn{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=nr;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends rn{};Oo.prototype.ValueTypeName="color";var Bo=class extends rn{};Bo.prototype.ValueTypeName="number";var zo=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)zn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ar=class extends rn{InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends rn{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=nr;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends rn{};ko.prototype.ValueTypeName="vector";var ul={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Vo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},ig=new Vo,vs=class{constructor(t){this.manager=t!==void 0?t:ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends vs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ul.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=cs("img");function c(){h(),ul.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var Rr=class extends vs{constructor(t){super(t)}load(t,e,n,s){let r=new Fe,a=new Ho(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ys=class extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Cr=class extends ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},_a=new fe,dl=new D,fl=new D,Go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),fl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fl),e.updateMatrixWorld(),_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Wo=class extends Go{constructor(){super(new ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Wo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Pr=class extends ys{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ic="\\[\\]\\.:\\/",sg=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",rg="[^"+ic.replace("\\.","")+"]",ag=/((?:WC+[\/:])*)/.source.replace("WC",sc),og=/(WCOD+)?/.source.replace("WCOD",rg),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),hg=new RegExp("^"+ag+og+cg+lg+"$"),ug=["material","materials","bones","map"],Xo=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sg,"")}static parseTrackName(t){let e=hg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ug.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Xo;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xg=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);var Vl="data:image/webp;base64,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";var Hl="data:image/webp;base64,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";var Ss=document.documentElement;window.__campusApp=!0;Ss.classList.remove("mode-world","world-live","sign-live");var Hi=document.querySelector("#reconstructed-world"),Fr=document.querySelector(".world-poster"),mg=matchMedia("(prefers-reduced-motion: reduce)").matches,Wl=new URLSearchParams(location.search),Gl=navigator.connection||{},gg=Wl.get("world")==="0"||Gl.saveData===!0||/(^|-)2g$/.test(Gl.effectiveType||"");function Xl(){Ss.classList.add("mode-stills"),Fr&&Fr.remove();let i=document.createElement("script");i.src="asset%201/campus-stills.js",document.body.append(i)}var Ye=null;if(!mg&&!gg&&Hi)try{Ye=new pr({canvas:Hi,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{Ye=null}Ye?_g():Xl();function _g(){Ss.classList.add("mode-stills","world-3d");let i=10.5,t=(W,et=0,j=1)=>Math.max(et,Math.min(j,W)),e=(W,et,j)=>W+(et-W)*j,n=W=>(W=t(W),W*W*(3-2*W)),s=(W,et,j)=>n((W-et)/(j-et)),r=W=>new qt(W);Ye.outputColorSpace=be,Ye.toneMapping=Zo,Ye.toneMappingExposure=1.05,Ye.shadowMap.enabled=!0,Ye.shadowMap.type=qo;let a=new gr,o=new Ue(30,1,.1,400);function c(W,et,j,F=!0){let lt=document.createElement("canvas");lt.width=W,lt.height=et,j(lt.getContext("2d"),W,et);let mt=new ds(lt);return mt.colorSpace=be,mt.anisotropy=4,F&&(mt.wrapS=mt.wrapT=as),mt}let l=c(128,128,(W,et,j)=>{W.fillStyle="#9aa1a8",W.fillRect(0,0,et,j);for(let F=0;F<et;F+=16){let lt=W.createLinearGradient(F,0,F+16,0);lt.addColorStop(0,"#7d848c"),lt.addColorStop(.45,"#b4bac0"),lt.addColorStop(1,"#6f767e"),W.fillStyle=lt,W.fillRect(F,0,16,j)}});function h(W,et,j){return c(512,512,(F,lt,mt)=>{F.fillStyle=W,F.fillRect(0,0,lt,mt);let ie=F.createRadialGradient(lt*.3,mt*.2,10,lt*.5,mt*.5,lt*.8);ie.addColorStop(0,j),ie.addColorStop(1,"rgba(0,0,0,0)"),F.fillStyle=ie,F.globalAlpha=.5,F.fillRect(0,0,lt,mt),F.globalAlpha=1;let Be=7,y=()=>(Be=Be*16807%2147483647)/2147483647;for(let U=0;U<9;U++){F.beginPath();let O=y()*lt,z=y()*mt;F.moveTo(O,z);for(let N=0;N<6;N++){let nt=O+(y()-.3)*180,ot=z+(y()-.5)*140;F.quadraticCurveTo((O+nt)/2+(y()-.5)*60,(z+ot)/2+(y()-.5)*60,nt,ot),O=nt,z=ot}F.strokeStyle=et,F.globalAlpha=.18+y()*.3,F.lineWidth=1+y()*2.4,F.stroke()}F.globalAlpha=1})}let d=h("#e8be55","#8a6418","#fff1c4"),f=h("#8fd2d8","#2f7f8c","#e6fbfb"),p=c(256,256,(W,et,j)=>{W.fillStyle="#80878d",W.fillRect(0,0,et,j),W.strokeStyle="#5c6369",W.lineWidth=4;for(let F=0;F<=j;F+=32){W.beginPath(),W.moveTo(0,F),W.lineTo(et,F),W.stroke();let lt=F/32%2?32:0;for(let mt=lt;mt<=et;mt+=64)W.beginPath(),W.moveTo(mt,F),W.lineTo(mt,F+32),W.stroke()}}),g={top:{value:r("#0b1220")},mid:{value:r("#1d2a3b")},low:{value:r("#121821")}},S=new Ne(new xs(180,32,16),new $e({side:Ce,depthWrite:!1,uniforms:g,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top, mid, low; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.02 ? mix(mid, top, smoothstep(0.02, 0.45, h)) : mix(mid, low, smoothstep(0.02, -0.12, h)); gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}`}));a.add(S),a.fog=new mr(r("#121821"),40,120);let m=new Cr(r("#9fb4d4"),r("#1b2026"),1.1);a.add(m);let u=new Ir(r("#c8d6ff"),1.6);u.castShadow=!0,u.shadow.mapSize.set(1536,1536),Object.assign(u.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:60}),u.shadow.bias=-6e-4,u.shadow.normalBias=.03,a.add(u,u.target);let T=new Pr(r("#ffffff"),.4);a.add(T);let M=W=>new wr(Object.assign({roughness:.75,metalness:0},W));function _(W,et,j=0,F=0,lt=0,mt=a){let ie=new Ne(W,et);return ie.position.set(j,F,lt),ie.castShadow=!0,ie.receiveShadow=!0,mt.add(ie),ie}let P=(W,et,j)=>new ti(W,et,j);function A(W,et,j,F=.14){let lt=new Bi;lt.moveTo(-et/2-F,0),lt.lineTo(et/2+F,0),lt.lineTo(0,j),lt.closePath();let mt=new _s(lt,{depth:W+2*F,bevelEnabled:!1});return mt.rotateY(Math.PI/2),mt.translate(-(W+2*F)/2,0,0),mt}function C(W,et,j=.12){let F=new Er((W/2+j)*Math.SQRT2,et,4,1);return F.rotateY(Math.PI/4),F.translate(0,et/2,0),F}let I=_(P(19,.6,19),M({color:r("#262b31"),roughness:.9}),0,-.3,0);I.castShadow=!1;let b=M({color:r("#e7c25d"),emissive:r("#e7c25d"),emissiveIntensity:0}),v=_(P(19.08,.06,19.08),b,0,-.42,0);v.castShadow=!1;let R=_(P(16.4,.12,15.6),M({color:r("#40654c"),roughness:1}),0,.06,-.6);R.castShadow=!1;let H=_(P(19,.02,1.6),M({color:r("#1d2126"),roughness:.95}),0,.01,8.6);H.castShadow=!1;let k=M({map:p,roughness:.9});function G(W,et,j,F){let lt=p.clone();lt.needsUpdate=!0,lt.repeat.set(W/1.2,et/1.2);let mt=_(P(W,.04,et),M({map:lt,roughness:.9}),j,.14,F);return mt.castShadow=!1,mt}G(1.8,11.2,0,2.2),G(13,1.3,0,.6),G(1.2,2.6,4.3,1.8);let K=[];function V(W){let{x:et,z:j,w:F,d:lt,h:mt,roof:ie="gable",rh:Be=1.1,name:y,own:U,tone:O="gold",at:z,labelY:N=0,screen:nt}=W,ot=new We;ot.position.set(et,.12,j),a.add(ot);let Rt=l.clone();Rt.needsUpdate=!0,Rt.repeat.set(Math.max(1,F*1.4),Math.max(1,mt*.6));let Pt=M({map:Rt,color:r("#c3c8cd"),roughness:.6,metalness:.15}),Vt=M({map:Rt,color:r("#9ca3aa"),roughness:.55,metalness:.2}),Gt=O==="gold"?d:f,Lt=O==="gold"?f:d,Qt=M({map:Gt,roughness:.35,metalness:.05}),re=M({map:Lt,roughness:.3,metalness:.05});_(P(F,mt,lt),Pt,0,mt/2,0,ot);let ae=ie==="gable"?A(F,lt,Be):ie==="pyramid"?C(F,Be):P(F+.2,.18,lt+.2),Te=_(ae,Vt,0,ie==="flat"?mt+.09:mt,0,ot);ie==="flat"&&_(P(.5,.35,.5),Vt,F*.25,mt+.35,-lt*.15,ot);let Kt=new We;ot.add(Kt);let Dt=_(P(F+.05,mt,lt+.05),Qt,0,mt/2,0,Kt),ze=_(ae,re,0,ie==="flat"?mt+.1:mt+.01,0,ot);ze.scale.setScalar(1.03),Kt.scale.y=1e-4,Dt.visible=!1,ze.visible=!1;let jt=M({color:r("#202833"),emissive:r("#ffcf7a"),emissiveIntensity:0,roughness:.3}),Pe=Math.max(1,Math.round(mt/1.1)),un=Math.max(1,Math.round(F/.9));for(let Ve=0;Ve<Pe;Ve++)for(let xe=0;xe<un;xe++){let qe=-F/2+(xe+.5)*(F/un),Qe=(Ve+.55)*(mt/Pe);nt&&Ve===Pe-1||(_(P(.34,.42,.04),jt,qe,Qe,lt/2+.05,ot).castShadow=!1,lt>1.2&&(_(P(.04,.42,.34),jt,F/2+.05,Qe,(xe%2?-.3:.3)*Math.min(1,lt/2),ot).castShadow=!1))}let Se=null;if(nt){let Ve=new Rr().load(nt.src,qe=>{qe.colorSpace=be,Q=!0});Ve.anisotropy=8,Se=new Ui({map:Ve,color:r("#2a3038"),toneMapped:!1}),_(P(nt.w+.14,nt.h+.14,.08),M({color:r("#0d0f12"),roughness:.4}),0,nt.y,lt/2+.12,ot);let xe=_(new Fi(nt.w,nt.h),Se,0,nt.y,lt/2+.165,ot);xe.castShadow=!1}let dn=pt(y,!1),he=(ie==="flat"?mt+.5:mt+Be*.6)+.45+N;dn.sprite.position.set(0,he,lt/2+.2),ot.add(dn.sprite);let ke={grp:ot,shell:Kt,ownWall:Dt,ownRoof:ze,rentRoof:Te,winMat:jt,screenMat:Se,sign:dn,name:y,own:U,at:z,t:-1};return K.push(ke),ke}function rt(W,et){let j=document.createElement("canvas");j.width=512,j.height=224;let F=j.getContext("2d"),lt=26;F.fillStyle="rgba(0,0,0,0.28)",X(F,14,22,484,190,lt),F.fill(),F.fillStyle=et?"#f6dc8f":"#f3f4f5",X(F,8,10,484,190,lt),F.fill(),F.fillStyle="#12161b",F.textAlign="center",F.textBaseline="middle",F.font='600 68px "Space Grotesk", Inter, system-ui, sans-serif',F.fillText(W,250,78,440),F.fillStyle=et?"#2b2210":"#101317",X(F,46,128,408,52,12),F.fill(),F.fillStyle=et?"#f6dc8f":"#ffffff",F.font="700 36px Inter, system-ui, sans-serif",F.fillText(et?"Owned":"Rent due",250,155);let mt=new ds(j);return mt.colorSpace=be,mt.anisotropy=4,mt}function X(W,et,j,F,lt,mt){W.beginPath(),W.moveTo(et+mt,j),W.arcTo(et+F,j,et+F,j+lt,mt),W.arcTo(et+F,j+lt,et,j+lt,mt),W.arcTo(et,j+lt,et,j,mt),W.arcTo(et,j,et+F,j,mt),W.closePath()}function pt(W,et){let j=new us({map:rt(W,et),transparent:!0,depthWrite:!1,fog:!1}),F=new xr(j);return F.scale.set(1.55,.68,1),F.renderOrder=5,{sprite:F,mat:j,owned:et}}V({x:0,z:-4.6,w:5.2,d:2.8,h:3,rh:1.6,name:"Kajabi",own:"KM Learn",tone:"gold",at:3.2,screen:{src:Vl,w:3.4,h:1.96,y:1.55},labelY:.1}),V({x:2.95,z:-5.6,w:1,d:1,h:4.4,roof:"pyramid",rh:1.1,name:"LifterLMS",own:"KM Learn",tone:"teal",at:3.6,labelY:-.2}),V({x:-4.4,z:-3.2,w:2.8,d:2.2,h:2.3,roof:"flat",name:"Memberium",own:"KM Members",tone:"teal",at:1.4}),V({x:-2.6,z:-6.2,w:2,d:1.4,h:1.9,roof:"flat",name:"Drip",own:"KM Flows",tone:"gold",at:5.6}),V({x:4.4,z:-1.5,w:2.6,d:2.4,h:2.7,rh:1.3,name:"Keap",own:"KM Hub",tone:"teal",at:6.3,screen:{src:Hl,w:2.2,h:1.05,y:1.45}}),V({x:5.6,z:-5.6,w:1.8,d:1.6,h:2.2,rh:1,name:"GoHighLevel",own:"KM Hub",tone:"gold",at:7.2}),V({x:5.4,z:2.8,w:1.3,d:1.3,h:3.2,roof:"pyramid",rh:1,name:"Mailchimp",own:"KM Mail",tone:"gold",at:7.9}),V({x:-4.6,z:1.6,w:2.6,d:1.8,h:1.8,roof:"flat",name:"LearnDash",own:"KM Learn",tone:"gold",at:2.6}),V({x:-5.2,z:4.6,w:1.8,d:1.4,h:1.2,roof:"flat",name:"Booking tool",own:"KM Book",tone:"teal",at:8.6}),V({x:-2,z:3.4,w:1.3,d:1,h:.95,roof:"flat",name:"Form builder",own:"KM Forms",tone:"gold",at:9}),V({x:2.2,z:3.6,w:1.3,d:1,h:.95,roof:"flat",name:"WP Fusion",own:"KM Sync",tone:"teal",at:9.3});let Mt=V({x:3.5,z:5.6,w:1.4,d:1.2,h:1,roof:"pyramid",rh:.8,name:"Yours",own:"Yours",tone:"gold",at:-1}),St=M({map:l,color:r("#b8bec4"),roughness:.6,metalness:.15}),Ft=new We;Ft.position.set(0,.12,6.7),a.add(Ft);let ee=_(P(.7,2.6,.7),St,-1.75,1.3,0,Ft),J=_(P(.7,2.6,.7),St,1.75,1.3,0,Ft),ct=_(P(4.4,.5,.9),St,0,2.85,0,Ft),At=M({map:d,roughness:.35}),ht=M({map:f,roughness:.35});_(P(.06,1.2,.06),M({color:r("#20252b")}),-3.2,.6,.6,Ft);let Ut=_(P(.7,.45,.02),M({color:r("#c9ced3"),emissive:r("#f2cf74"),emissiveIntensity:0}),-2.82,1,.6,Ft);function kt(W){let et=new Bi,j=.052;W.forEach(([lt,mt],ie)=>ie?et.lineTo(lt*j,(33-mt)*j):et.moveTo(lt*j,(33-mt)*j));let F=new _s(et,{depth:.42,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});return F.translate(0,0,-.21),F}let Bt=kt([[0,33],[9,33],[9,24],[11.1,24],[11.1,33],[30,33],[15.6,16.5],[30,0],[11.1,0],[11.1,9],[9,9],[9,0],[0,0]]),$t=kt([[34,33],[47.9,33],[47.9,23.4],[50.1,23.4],[50.1,33],[64,33],[64,0],[49,15],[34,0]]),$=new We;$.position.set(-1.66,3.1,0),Ft.add($),_(Bt,At,0,0,0,$),_($t,ht,0,0,0,$),$.scale.set(1,1e-4,1),$.visible=!1;let at=M({color:r("#86b496"),roughness:.85}),w=M({color:r("#5c4636"),roughness:.9}),Ct=new Tr(1,2);function it(W,et,j=1){let F=new We;F.position.set(W,.12,et),F.scale.setScalar(j),a.add(F),_(new Oi(.07,.1,.9,6),w,0,.45,0,F),_(Ct,at,0,1.25,0,F).scale.setScalar(.62),_(Ct,at,.3,1.5,.15,F).scale.setScalar(.48),_(Ct,at,-.25,1.45,-.2,F).scale.setScalar(.42)}[[-7.3,-7],[-7.4,-4.6,1.15],[-7.2,-1.6],[-7.4,1.2,.9],[-7,3.6,1.2],[-6.9,6.2],[7.3,-7,1.1],[7.3,-3.6],[7.4,-.6,1.2],[7.2,1.8,.9],[7,4.6,1.1],[6.8,6.8,.9],[-1.8,-1.6,.8],[1.9,-1.7,.75],[-2.6,5.6,.85],[-.3,-7.2,.8],[3.6,-7.3,.9],[-5.8,-6.8,.9]].forEach(([W,et,j])=>it(W,et,j||1));let Tt=[],ut=M({color:r("#e9d8a6"),emissive:r("#ffd27a"),emissiveIntensity:0}),Ot=M({color:r("#1b1f24"),roughness:.5});[[-1.3,5.2],[1.3,5.2],[-1.3,3],[1.3,3],[-1.3,-1],[1.3,-1]].forEach(([W,et])=>{_(new Oi(.04,.05,1.3,6),Ot,W,.77,et),Tt.push(_(new xs(.13,12,8),ut,W,1.47,et))});let yt=M({color:r("#8a6a4a"),roughness:.8});[[-1.4,1.4,0],[1.4,1.4,0],[-.9,-2.7,1],[.9,-2.7,1]].forEach(([W,et,j])=>{let F=new We;F.position.set(W,.12,et),F.rotation.y=j?0:Math.PI/2,a.add(F),_(P(1,.08,.32),yt,0,.36,0,F),_(P(1,.3,.06),yt,0,.56,-.14,F),_(P(.06,.34,.28),yt,-.42,.17,0,F),_(P(.06,.34,.28),yt,.42,.17,0,F)});let E=M({color:r("#6f9f80"),roughness:.9});[[-3.4,7.2],[3.4,7.2]].forEach(([W,et])=>{_(P(2.4,.35,.5),M({color:r("#2b3036")}),W,.3,et),_(Ct,E,W,.72,et).scale.set(.45,.35,.35)});let x=[{w:0,p:[21,18,24],t:[0,.2,0],fov:30,ox:.2,oy:.05,pox:0,poy:.2},{w:.7,p:[24,15,18],t:[0,.2,-.5],fov:30,ox:.18,oy:0,pox:0,poy:.16},{w:2.3,p:[.6,2.1,13.6],t:[0,1.9,6.7],fov:40,ox:-.17,oy:0,pox:0,poy:.12},{w:2.95,p:[.2,2,8.6],t:[0,1.9,0],fov:42,ox:-.17,oy:0,pox:0,poy:.12},{w:3.98,p:[.25,2.25,2.6],t:[0,1.75,-3.2],fov:40,ox:.15,oy:0,pox:0,poy:.14},{w:5.35,p:[-.4,2.1,1.1],t:[0,1.75,-3.2],fov:40,ox:.15,oy:0,pox:0,poy:.14},{w:6.95,p:[2.6,2,3.6],t:[4.4,1.6,-.3],fov:40,ox:-.15,oy:0,pox:0,poy:.16},{w:8.3,p:[3.5,1.9,2.4],t:[4.4,1.6,-.3],fov:40,ox:-.15,oy:0,pox:0,poy:.16},{w:9.1,p:[-12,10,15],t:[0,.8,0],fov:32,ox:.12,oy:0,pox:0,poy:.18},{w:10.2,p:[0,4.6,24.5],t:[0,2.4,1.5],fov:34,ox:0,oy:.06,pox:0,poy:.1},{w:10.5,p:[0,4.3,22.5],t:[0,2.4,1.5],fov:34,ox:0,oy:.06,pox:0,poy:.1}];function B(W,et){let j=0;for(;j<x.length-2&&W>x[j+1].w;)j++;let F=x[j],lt=x[j+1],mt=n((W-F.w)/(lt.w-F.w)),ie=L/Math.max(1,ft),Be=ie<1.5?Math.pow(1.5/ie,.55):1,y=F.t.map((O,z)=>e(O,lt.t[z],mt));return{p:F.p.map((O,z)=>e(O,lt.p[z],mt)).map((O,z)=>y[z]+(O-y[z])*Be),t:y,fov:e(F.fov,lt.fov,mt)+(et?4:0),ox:et?e(F.pox,lt.pox,mt):e(F.ox,lt.ox,mt),oy:et?e(F.poy,lt.poy,mt):e(F.oy,lt.oy,mt)}}let Z=[...document.querySelectorAll("[data-mark]")];function tt(){let W=innerHeight,et=scrollY,j=Z.map((F,lt)=>[lt===0?0:F.getBoundingClientRect().top+et-W*Number(F.dataset.markAt||0),Number(F.dataset.w)]);for(let F=1;F<j.length;F++)j[F][0]=Math.max(j[F][0],j[F-1][0]+1);for(let F=1;F<j.length;F++)if(et<j[F][0])return e(j[F-1][1],j[F][1],t((et-j[F-1][0])/(j[F][0]-j[F-1][0])));return i}let q=document.querySelector("#tally"),It=document.querySelector("#n-rent"),gt=document.querySelector("#n-own"),bt=-1;function Zt(W){let et=Math.min(22,Math.floor(W*22+.001));et===bt||!q||(bt=et,It.textContent=22-et,gt.textContent=et,q.classList.toggle("is-done",et===22),q.setAttribute("aria-label",`${22-et} rented, ${et} owned`))}let st={top:r("#0a111d"),mid:r("#1f2c3e"),low:r("#11161d"),fog:r("#141b24"),sun:r("#c4d2ff"),sunI:1.7,hemiS:r("#a3b8da"),hemiI:1.35,exp:1.12},Et={top:r("#0c2c3a"),mid:r("#1f5763"),low:r("#141c22"),fog:r("#1b3138"),sun:r("#ffe2b0"),sunI:1.9,hemiS:r("#b6d6dc"),hemiI:1.05,exp:1.06},Nt={top:r("#0f4554"),mid:r("#f0ae3e"),low:r("#2b2015"),fog:r("#4a3a24"),sun:r("#ffc878"),sunI:3,hemiS:r("#ffe3b0"),hemiI:1.75,exp:1.12},zt=new qt,wt=new D;function Jt(W){let et=s(W,2.6,4.2),j=s(W,8.9,10.3),F=mt=>zt.copy(st[mt]).lerp(Et[mt],et).lerp(Nt[mt],j).clone();g.top.value.copy(F("top")),g.mid.value.copy(F("mid")),g.low.value.copy(F("low")),a.fog.color.copy(F("fog")),u.color.copy(F("sun")),m.color.copy(F("hemiS")),u.intensity=e(e(st.sunI,Et.sunI,et),Nt.sunI,j),m.intensity=e(e(st.hemiI,Et.hemiI,et),Nt.hemiI,j),Ye.toneMappingExposure=e(e(st.exp,Et.exp,et),Nt.exp,j),u.position.set(e(-9,9,j),e(15,7.5,j),e(9,16,j));let lt=s(W,9.6,10.4);b.emissiveIntensity=lt*1.4,ut.emissiveIntensity=e(.15,2.4,Math.max(s(W,3,3.8)*.6,lt))}function Wt(W,et){let j=W.at<0?1:t((et-W.at)/.55);if(j===W.t)return;W.t=j;let F=n(t(j/.7)),lt=n(t((j-.55)/.45));W.ownWall.visible=F>.001,W.shell.scale.y=Math.max(1e-4,F),W.ownRoof.visible=lt>.001,W.ownRoof.position.y=W.rentRoof.position.y+(1-lt)*1.2,W.ownRoof.scale.setScalar(1.03*Math.max(1e-4,lt)),W.rentRoof.visible=lt<.999,W.winMat.emissiveIntensity=F*1.6,W.screenMat&&W.screenMat.color.set(2764856).lerp(zt.set(16777215),n(t((j-.2)/.6)));let mt=j>=.5;mt!==W.sign.owned&&(W.sign.mat.map.dispose(),W.sign.mat.map=rt(mt?W.own:W.name,mt),W.sign.owned=mt),W.sign.sprite.scale.x=1.55*Math.max(.05,Math.abs(Math.cos(Math.PI*t((j-.3)/.4)))),W.grp.position.y=.12+Math.sin(Math.PI*t(j/.7))*.08}function se(W){let et=s(W,9.5,9.95),j=s(W,9.85,10.4),F=et>.5;ee.material=F?At:St,ct.material=F?At:St,J.material=F?ht:St,Ft.scale.setScalar(1+Math.sin(Math.PI*et)*.04),$.visible=j>.001,$.scale.y=Math.max(1e-4,j),$.position.y=3.1+(1-j)*.5,Ut.material.emissiveIntensity=F?.6:0}let L=0,ft=0,Y=!1,Q=!0,_t=!0,vt=performance.now();function Ht(){L=innerWidth,ft=Hi.clientHeight||innerHeight,Y=L/ft<.9||L<768,Ye.setPixelRatio(Math.min(devicePixelRatio||1,Y?1.5:1.75)),Ye.setSize(L,ft,!1),o.aspect=L/ft,Q=!0}let le=document.createElement("div");le.className="world-dim",Hi.after(le);let _e=document.querySelector("#b07"),ne=!0,Ee=[],Oe=0,si=!1;function Gi(){if(!si){si=!0,Ss.classList.remove("world-3d","world-ready"),Hi.style.display="none",le.remove();try{Ye.dispose()}catch{}Xl()}}function an(W){if(!si){if(requestAnimationFrame(an),Oe&&_t&&Ee.length<90&&Wl.get("world")!=="1"&&(Ee.push(W-Oe),Ee.length===90&&Ee.slice().sort((j,F)=>j-F)[45]>62)){Gi();return}Oe=W;try{Wi(W)}catch{Gi()}}}function Wi(W){var Be;let et=_e?_e.getBoundingClientRect():null,j=!et||et.bottom>-innerHeight*.5;if(j!==_t&&(_t=j,Hi.style.visibility=_t?"":"hidden"),!_t)return;let F=tt();Zt(t(F/i)),Jt(F),K.forEach(y=>Wt(y,F)),se(F);let lt=B(F,Y),mt=(W-vt)/1e3;o.position.set(lt.p[0]+Math.sin(mt*.31)*.18,lt.p[1]+Math.sin(mt*.23)*.09,lt.p[2]+Math.cos(mt*.27)*.12),o.lookAt(lt.t[0],lt.t[1],lt.t[2]),o.fov=lt.fov,o.setViewOffset(L,ft,-lt.ox*L,-lt.oy*ft,L,ft),o.updateProjectionMatrix(),u.target.position.set(0,0,0);let ie=(Be=window.campusHandoffState)==null?void 0:Be.call(window);le.style.opacity=ie!=null&&ie.active?ie.center:0,K.forEach(y=>{let U=y.sign.sprite.getWorldPosition(wt).distanceTo(o.position);y.sign.mat.opacity=t((U-2.5)/2.5)}),Ye.render(a,o),ne&&(ne=!1,Ss.classList.add("world-ready"),Fr&&setTimeout(()=>Fr.remove(),900))}addEventListener("resize",Ht),Ht(),requestAnimationFrame(an);let Xi=document.querySelector("#ctabar"),Yi=document.querySelector("#hero-cta");Xi&&Yi&&"IntersectionObserver"in window&&new IntersectionObserver(([W])=>Xi.classList.toggle("is-on",!W.isIntersecting)).observe(Yi)}})();

(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sl="170",Sh=0,hc=1,Th=2,Of=1,Ff=2,ni=3,Fn=0,fn=1,lt=2,Si=0,qi=1,Ti=2,dc=3,pc=4,Eh=5,Vi=100,Ah=101,Ch=102,Rh=103,Ph=104,Lh=200,Ih=201,Dh=202,Nh=203,Tr=204,Er=205,Uh=206,kh=207,Oh=208,Fh=209,Bh=210,zh=211,Gh=212,Vh=213,Hh=214,Ar=0,Cr=1,Rr=2,Cs=3,Pr=4,Lr=5,Ir=6,Dr=7,Bf=0,Wh=1,Xh=2,Ei=0,Yh=1,qh=2,Zh=3,zf=4,$h=5,Kh=6,Jh=7,Gf=300,Rs=301,Ps=302,Nr=303,Ur=304,Ea=306,Ls=1e3,Xi=1001,kr=1002,yn=1003,jh=1004,Co=1005,Hn=1006,Da=1007,Yi=1008,ci=1009,Vf=1010,Hf=1011,mo=1012,Tl=1013,$i=1014,Wn=1015,yo=1016,El=1017,Al=1018,Is=1020,Wf=35902,Xf=1021,Yf=1022,kn=1023,qf=1024,Zf=1025,Ts=1026,Ds=1027,Cl=1028,Rl=1029,$f=1030,Pl=1031,Ll=1033,aa=33776,ra=33777,la=33778,ca=33779,Or=35840,Fr=35841,Br=35842,zr=35843,Gr=36196,Vr=37492,Hr=37496,Wr=37808,Xr=37809,Yr=37810,qr=37811,Zr=37812,$r=37813,Kr=37814,Jr=37815,jr=37816,Qr=37817,el=37818,tl=37819,nl=37820,il=37821,fa=36492,sl=36494,ol=36495,Kf=36283,al=36284,rl=36285,ll=36286,Qh=3200,ed=3201,Jf=0,td=1,yi="",mn="srgb",Fs="srgb-linear",Aa="linear",yt="srgb",ts=7680,mc=519,nd=512,id=513,sd=514,jf=515,od=516,ad=517,rd=518,ld=519,cl=35044,gc="300 es",oi=2e3,xa=2001;class Bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Na=Math.PI/180,fl=180/Math.PI;function Ai(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function Yt(n,e,t){return Math.max(e,Math.min(t,n))}function cd(n,e){return(n%e+e)%e}function Ua(n,e,t){return(1-t)*n+t*e}function Vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const fd={clamp:Yt};class xe{constructor(e=0,t=0){xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*i-a*s+e.x,this.y=o*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,t,i,s,o,a,r,l,c){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,a,r,l,c)}set(e,t,i,s,o,a,r,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=r,u[3]=t,u[4]=o,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,a=i[0],r=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],v=i[8],_=s[0],g=s[3],p=s[6],w=s[1],x=s[4],y=s[7],C=s[2],A=s[5],T=s[8];return o[0]=a*_+r*w+l*C,o[3]=a*g+r*x+l*A,o[6]=a*p+r*y+l*T,o[1]=c*_+u*w+f*C,o[4]=c*g+u*x+f*A,o[7]=c*p+u*y+f*T,o[2]=h*_+d*w+v*C,o[5]=h*g+d*x+v*A,o[8]=h*p+d*y+v*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*r*c-i*o*u+i*r*l+s*o*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],u=e[8],f=u*a-r*c,h=r*l-u*o,d=c*o-a*l,v=t*f+i*h+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=f*_,e[1]=(s*c-u*i)*_,e[2]=(r*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*o-r*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*o)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*a+c*r)+a+e,-s*c,s*l,-s*(-c*a+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(ka.makeScale(e,t)),this}rotate(e){return this.premultiply(ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ka=new tt;function Qf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ud(){const n=wa("canvas");return n.style.display="block",n}const vc={};function ao(n){n in vc||(vc[n]=!0,console.warn(n))}function hd(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function dd(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function pd(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ht={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(n.r=ai(n.r),n.g=ai(n.g),n.b=ai(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(n.r=Es(n.r),n.g=Es(n.g),n.b=Es(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===yi?Aa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const _c=[.64,.33,.3,.6,.15,.06],xc=[.2126,.7152,.0722],wc=[.3127,.329],yc=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht.define({[Fs]:{primaries:_c,whitePoint:wc,transfer:Aa,toXYZ:yc,fromXYZ:bc,luminanceCoefficients:xc,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:_c,whitePoint:wc,transfer:yt,toXYZ:yc,fromXYZ:bc,luminanceCoefficients:xc,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}});let ns;class md{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ns===void 0&&(ns=wa("canvas")),ns.width=e.width,ns.height=e.height;const i=ns.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=ai(o[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ai(t[i]/255)*255):t[i]=ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gd=0;class eu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Oa(s[a].image)):o.push(Oa(s[a]))}else o=Oa(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function Oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?md.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vd=0;class nn extends Bs{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,i=Xi,s=Xi,o=Hn,a=Yi,r=kn,l=ci,c=nn.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ai(),this.name="",this.source=new eu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Gf;nn.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,i=0,s=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],v=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(v+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(d+1)/2,C=(p+1)/2,A=(u+h)/4,T=(f+_)/4,I=(v+g)/4;return x>y&&x>C?x<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(x),s=A/i,o=T/i):y>C?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=A/s,o=I/s):C<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),i=T/o,s=I/o),this.set(i,s,o,t),this}let w=Math.sqrt((g-v)*(g-v)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(g-v)/w,this.y=(f-_)/w,this.z=(h-u)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _d extends Bs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new eu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ki extends _d{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class tu extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,a,r){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3];const h=o[a+0],d=o[a+1],v=o[a+2],_=o[a+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(r===1){e[t+0]=h,e[t+1]=d,e[t+2]=v,e[t+3]=_;return}if(f!==_||l!==h||c!==d||u!==v){let g=1-r;const p=l*h+c*d+u*v+f*_,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),A=Math.atan2(C,p*w);g=Math.sin(g*A)/C,r=Math.sin(r*A)/C}const y=r*w;if(l=l*g+h*y,c=c*g+d*y,u=u*g+v*y,f=f*g+_*y,g===1-r){const C=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=C,c*=C,u*=C,f*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,o,a){const r=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=o[a],h=o[a+1],d=o[a+2],v=o[a+3];return e[t]=r*v+u*f+l*d-c*h,e[t+1]=l*v+u*h+c*f-r*d,e[t+2]=c*v+u*d+r*h-l*f,e[t+3]=u*v-r*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,a=e._order,r=Math.cos,l=Math.sin,c=r(i/2),u=r(s/2),f=r(o/2),h=l(i/2),d=l(s/2),v=l(o/2);switch(a){case"XYZ":this._x=h*u*f+c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f-h*d*v;break;case"YXZ":this._x=h*u*f+c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f+h*d*v;break;case"ZXY":this._x=h*u*f-c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f-h*d*v;break;case"ZYX":this._x=h*u*f-c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f+h*d*v;break;case"YZX":this._x=h*u*f+c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f-h*d*v;break;case"XZY":this._x=h*u*f-c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f+h*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],a=t[1],r=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+r+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(o-c)*d,this._z=(a-s)*d}else if(i>r&&i>f){const d=2*Math.sqrt(1+i-r-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(o+c)/d}else if(r>f){const d=2*Math.sqrt(1+r-i-f);this._w=(o-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-r);this._w=(a-s)/d,this._x=(o+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,a=e._w,r=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*r+s*c-o*l,this._y=s*u+a*l+o*r-i*c,this._z=o*u+a*c+i*l-s*r,this._w=a*u-i*r-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,o=this._z,a=this._w;let r=a*e._w+i*e._x+s*e._y+o*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,r),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=o*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,i=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,a=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,a=e.y,r=e.z,l=e.w,c=2*(a*s-r*i),u=2*(r*t-o*s),f=2*(o*i-a*t);return this.x=t+l*c+a*f-r*u,this.y=i+l*u+r*c-o*f,this.z=s+l*f+o*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,a=t.x,r=t.y,l=t.z;return this.x=s*l-o*r,this.y=o*a-i*l,this.z=i*r-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new B,Mc=new zs;class ji{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(o,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}const s=e.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Po.subVectors(this.max,Xs),is.subVectors(e.a,Xs),ss.subVectors(e.b,Xs),os.subVectors(e.c,Xs),di.subVectors(ss,is),pi.subVectors(os,ss),Di.subVectors(is,os);let t=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Di.z,Di.y,di.z,0,-di.x,pi.z,0,-pi.x,Di.z,0,-Di.x,-di.y,di.x,0,-pi.y,pi.x,0,-Di.y,Di.x,0];return!Ba(t,is,ss,os,Po)||(t=[1,0,0,0,1,0,0,0,1],!Ba(t,is,ss,os,Po))?!1:(Lo.crossVectors(di,pi),t=[Lo.x,Lo.y,Lo.z],Ba(t,is,ss,os,Po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Jn=[new B,new B,new B,new B,new B,new B,new B,new B],Ln=new B,Ro=new ji,is=new B,ss=new B,os=new B,di=new B,pi=new B,Di=new B,Xs=new B,Po=new B,Lo=new B,Ni=new B;function Ba(n,e,t,i,s){for(let o=0,a=n.length-3;o<=a;o+=3){Ni.fromArray(n,o);const r=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),u=i.dot(Ni);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>r)return!1}return!0}const wd=new ji,Ys=new B,za=new B;class bo{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):wd.setFromPoints(e).getCenter(i);let s=0;for(let o=0,a=e.length;o<a;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);const t=Ys.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ys,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(za)),this.expandByPoint(Ys.copy(e.center).sub(za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const jn=new B,Ga=new B,Io=new B,mi=new B,Va=new B,Do=new B,Ha=new B;class yd{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ga.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(Ga);const o=e.distanceTo(t)*.5,a=-this.direction.dot(Io),r=mi.dot(this.direction),l=-mi.dot(Io),c=mi.lengthSq(),u=Math.abs(1-a*a);let f,h,d,v;if(u>0)if(f=a*l-r,h=a*r-l,v=o*u,f>=0)if(h>=-v)if(h<=v){const _=1/u;f*=_,h*=_,d=f*(f+a*h+2*r)+h*(a*f+h+2*l)+c}else h=o,f=Math.max(0,-(a*h+r)),d=-f*f+h*(h+2*l)+c;else h=-o,f=Math.max(0,-(a*h+r)),d=-f*f+h*(h+2*l)+c;else h<=-v?(f=Math.max(0,-(-a*o+r)),h=f>0?-o:Math.min(Math.max(-o,-l),o),d=-f*f+h*(h+2*l)+c):h<=v?(f=0,h=Math.min(Math.max(-o,-l),o),d=h*(h+2*l)+c):(f=Math.max(0,-(a*o+r)),h=f>0?o:Math.min(Math.max(-o,-l),o),d=-f*f+h*(h+2*l)+c);else h=a>0?-o:o,f=Math.max(0,-(a*h+r)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ga).addScaledVector(Io,h),d}intersectSphere(e,t){jn.subVectors(e.center,this.origin);const i=jn.dot(this.direction),s=jn.dot(jn)-i*i,o=e.radius*e.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=i-a,l=i+a;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,a,r,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(o=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(o=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),f>=0?(r=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(r=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,i,s,o){Va.subVectors(t,e),Do.subVectors(i,e),Ha.crossVectors(Va,Do);let a=this.direction.dot(Ha),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;mi.subVectors(this.origin,e);const l=r*this.direction.dot(Do.crossVectors(mi,Do));if(l<0)return null;const c=r*this.direction.dot(Va.cross(mi));if(c<0||l+c>a)return null;const u=-r*mi.dot(Ha);return u<0?null:this.at(u/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,i,s,o,a,r,l,c,u,f,h,d,v,_,g){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,a,r,l,c,u,f,h,d,v,_,g)}set(e,t,i,s,o,a,r,l,c,u,f,h,d,v,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=v,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),o=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,a=Math.cos(i),r=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const h=a*u,d=a*f,v=r*u,_=r*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+v*c,t[5]=h-_*c,t[9]=-r*l,t[2]=_-h*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,v=c*u,_=c*f;t[0]=h+_*r,t[4]=v*r-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-r,t[2]=d*r-v,t[6]=_+h*r,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,v=c*u,_=c*f;t[0]=h-_*r,t[4]=-a*f,t[8]=v+d*r,t[1]=d+v*r,t[5]=a*u,t[9]=_-h*r,t[2]=-a*c,t[6]=r,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,d=a*f,v=r*u,_=r*f;t[0]=l*u,t[4]=v*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-v,t[2]=-c,t[6]=r*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,d=a*c,v=r*l,_=r*c;t[0]=l*u,t[4]=_-h*f,t[8]=v*f+d,t[1]=f,t[5]=a*u,t[9]=-r*u,t[2]=-c*u,t[6]=d*f+v,t[10]=h-_*f}else if(e.order==="XZY"){const h=a*l,d=a*c,v=r*l,_=r*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=a*u,t[9]=d*f-v,t[2]=v*f-d,t[6]=r*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bd,e,Md)}lookAt(e,t,i){const s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),gi.crossVectors(i,vn),gi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),gi.crossVectors(i,vn)),gi.normalize(),No.crossVectors(vn,gi),s[0]=gi.x,s[4]=No.x,s[8]=vn.x,s[1]=gi.y,s[5]=No.y,s[9]=vn.y,s[2]=gi.z,s[6]=No.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,a=i[0],r=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],v=i[2],_=i[6],g=i[10],p=i[14],w=i[3],x=i[7],y=i[11],C=i[15],A=s[0],T=s[4],I=s[8],M=s[12],b=s[1],L=s[5],F=s[9],O=s[13],$=s[2],ee=s[6],ie=s[10],re=s[14],Q=s[3],me=s[7],ve=s[11],Ae=s[15];return o[0]=a*A+r*b+l*$+c*Q,o[4]=a*T+r*L+l*ee+c*me,o[8]=a*I+r*F+l*ie+c*ve,o[12]=a*M+r*O+l*re+c*Ae,o[1]=u*A+f*b+h*$+d*Q,o[5]=u*T+f*L+h*ee+d*me,o[9]=u*I+f*F+h*ie+d*ve,o[13]=u*M+f*O+h*re+d*Ae,o[2]=v*A+_*b+g*$+p*Q,o[6]=v*T+_*L+g*ee+p*me,o[10]=v*I+_*F+g*ie+p*ve,o[14]=v*M+_*O+g*re+p*Ae,o[3]=w*A+x*b+y*$+C*Q,o[7]=w*T+x*L+y*ee+C*me,o[11]=w*I+x*F+y*ie+C*ve,o[15]=w*M+x*O+y*re+C*Ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],a=e[1],r=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],v=e[3],_=e[7],g=e[11],p=e[15];return v*(+o*l*f-s*c*f-o*r*h+i*c*h+s*r*d-i*l*d)+_*(+t*l*d-t*c*h+o*a*h-s*a*d+s*c*u-o*l*u)+g*(+t*c*f-t*r*d-o*a*f+i*a*d+o*r*u-i*c*u)+p*(-s*r*u-t*l*f+t*r*h+s*a*f-i*a*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],v=e[12],_=e[13],g=e[14],p=e[15],w=f*g*c-_*h*c+_*l*d-r*g*d-f*l*p+r*h*p,x=v*h*c-u*g*c-v*l*d+a*g*d+u*l*p-a*h*p,y=u*_*c-v*f*c+v*r*d-a*_*d-u*r*p+a*f*p,C=v*f*l-u*_*l-v*r*h+a*_*h+u*r*g-a*f*g,A=t*w+i*x+s*y+o*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=w*T,e[1]=(_*h*o-f*g*o-_*s*d+i*g*d+f*s*p-i*h*p)*T,e[2]=(r*g*o-_*l*o+_*s*c-i*g*c-r*s*p+i*l*p)*T,e[3]=(f*l*o-r*h*o-f*s*c+i*h*c+r*s*d-i*l*d)*T,e[4]=x*T,e[5]=(u*g*o-v*h*o+v*s*d-t*g*d-u*s*p+t*h*p)*T,e[6]=(v*l*o-a*g*o-v*s*c+t*g*c+a*s*p-t*l*p)*T,e[7]=(a*h*o-u*l*o+u*s*c-t*h*c-a*s*d+t*l*d)*T,e[8]=y*T,e[9]=(v*f*o-u*_*o-v*i*d+t*_*d+u*i*p-t*f*p)*T,e[10]=(a*_*o-v*r*o+v*i*c-t*_*c-a*i*p+t*r*p)*T,e[11]=(u*r*o-a*f*o-u*i*c+t*f*c+a*i*d-t*r*d)*T,e[12]=C*T,e[13]=(u*_*s-v*f*s+v*i*h-t*_*h-u*i*g+t*f*g)*T,e[14]=(v*r*s-a*_*s-v*i*l+t*_*l+a*i*g-t*r*g)*T,e[15]=(a*f*s-u*r*s+u*i*l-t*f*l-a*i*h+t*r*h)*T,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,a=e.x,r=e.y,l=e.z,c=o*a,u=o*r;return this.set(c*a+i,c*r-s*l,c*l+s*r,0,c*r+s*l,u*r+i,u*l-s*a,0,c*l-s*r,u*l+s*a,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,a){return this.set(1,i,o,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,a=t._y,r=t._z,l=t._w,c=o+o,u=a+a,f=r+r,h=o*c,d=o*u,v=o*f,_=a*u,g=a*f,p=r*f,w=l*c,x=l*u,y=l*f,C=i.x,A=i.y,T=i.z;return s[0]=(1-(_+p))*C,s[1]=(d+y)*C,s[2]=(v-x)*C,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(h+p))*A,s[6]=(g+w)*A,s[7]=0,s[8]=(v+x)*T,s[9]=(g-w)*T,s[10]=(1-(h+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let o=as.set(s[0],s[1],s[2]).length();const a=as.set(s[4],s[5],s[6]).length(),r=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],In.copy(this);const c=1/o,u=1/a,f=1/r;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=f,In.elements[9]*=f,In.elements[10]*=f,t.setFromRotationMatrix(In),i.x=o,i.y=a,i.z=r,this}makePerspective(e,t,i,s,o,a,r=oi){const l=this.elements,c=2*o/(t-e),u=2*o/(i-s),f=(t+e)/(t-e),h=(i+s)/(i-s);let d,v;if(r===oi)d=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(r===xa)d=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,o,a,r=oi){const l=this.elements,c=1/(t-e),u=1/(i-s),f=1/(a-o),h=(t+e)*c,d=(i+s)*u;let v,_;if(r===oi)v=(a+o)*f,_=-2*f;else if(r===xa)v=o*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const as=new B,In=new _t,bd=new B(0,0,0),Md=new B(1,1,1),gi=new B,No=new B,vn=new B,Sc=new _t,Tc=new zs;class Xn{constructor(e=0,t=0,i=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],a=s[4],r=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class nu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sd=0;const Ec=new B,rs=new zs,Qn=new _t,Uo=new B,qs=new B,Td=new B,Ed=new zs,Ac=new B(1,0,0),Cc=new B(0,1,0),Rc=new B(0,0,1),Pc={type:"added"},Ad={type:"removed"},ls={type:"childadded",child:null},Wa={type:"childremoved",child:null};class Ot extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new B,t=new Xn,i=new zs,s=new B(1,1,1);function o(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new tt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(Ac,e)}rotateY(e){return this.rotateOnAxis(Cc,e)}rotateZ(e){return this.rotateOnAxis(Rc,e)}translateOnAxis(e,t){return Ec.copy(e).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ac,e)}translateY(e){return this.translateOnAxis(Cc,e)}translateZ(e){return this.translateOnAxis(Rc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Uo.copy(e):Uo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(qs,Uo,this.up):Qn.lookAt(Uo,qs,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Qn),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pc),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ad),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pc),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,Td),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(e.materials,this.material[l]));s.material=r}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(e.animations,l))}}if(t){const r=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),v=a(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(r){const l=[];for(const c in r){const u=r[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ot.DEFAULT_UP=new B(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new B,ei=new B,Xa=new B,ti=new B,cs=new B,fs=new B,Lc=new B,Ya=new B,qa=new B,Za=new B,$a=new Mt,Ka=new Mt,Ja=new Mt;class En{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Dn.subVectors(e,t),s.cross(Dn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){Dn.subVectors(s,t),ei.subVectors(i,t),Xa.subVectors(e,t);const a=Dn.dot(Dn),r=Dn.dot(ei),l=Dn.dot(Xa),c=ei.dot(ei),u=ei.dot(Xa),f=a*c-r*r;if(f===0)return o.set(0,0,0),null;const h=1/f,d=(c*l-r*u)*h,v=(a*u-r*l)*h;return o.set(1-d-v,v,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,i,s,o,a,r,l){return this.getBarycoord(e,t,i,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(r,ti.z),l)}static getInterpolatedAttribute(e,t,i,s,o,a){return $a.setScalar(0),Ka.setScalar(0),Ja.setScalar(0),$a.fromBufferAttribute(e,t),Ka.fromBufferAttribute(e,i),Ja.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($a,o.x),a.addScaledVector(Ka,o.y),a.addScaledVector(Ja,o.z),a}static isFrontFacing(e,t,i,s){return Dn.subVectors(i,t),ei.subVectors(e,t),Dn.cross(ei).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Dn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return En.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let a,r;cs.subVectors(s,i),fs.subVectors(o,i),Ya.subVectors(e,i);const l=cs.dot(Ya),c=fs.dot(Ya);if(l<=0&&c<=0)return t.copy(i);qa.subVectors(e,s);const u=cs.dot(qa),f=fs.dot(qa);if(u>=0&&f<=u)return t.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(cs,a);Za.subVectors(e,o);const d=cs.dot(Za),v=fs.dot(Za);if(v>=0&&d<=v)return t.copy(o);const _=d*c-l*v;if(_<=0&&c>=0&&v<=0)return r=c/(c-v),t.copy(i).addScaledVector(fs,r);const g=u*v-d*f;if(g<=0&&f-u>=0&&d-v>=0)return Lc.subVectors(o,s),r=(f-u)/(f-u+(d-v)),t.copy(s).addScaledVector(Lc,r);const p=1/(g+_+h);return a=_*p,r=h*p,t.copy(i).addScaledVector(cs,a).addScaledVector(fs,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function ja(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=cd(e,1),t=Yt(t,0,1),i=Yt(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,a=2*i-o;this.r=ja(a,o,e+1/3),this.g=ja(a,o,e),this.b=ja(a,o,e-1/3)}return ht.toWorkingColorSpace(this,s),this}setStyle(e,t=mn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const i=iu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return ht.fromWorkingColorSpace(Jt.copy(this),e),Math.round(Yt(Jt.r*255,0,255))*65536+Math.round(Yt(Jt.g*255,0,255))*256+Math.round(Yt(Jt.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(Jt.copy(this),t);const i=Jt.r,s=Jt.g,o=Jt.b,a=Math.max(i,s,o),r=Math.min(i,s,o);let l,c;const u=(r+a)/2;if(r===a)l=0,c=0;else{const f=a-r;switch(c=u<=.5?f/(a+r):f/(2-a-r),a){case i:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-i)/f+2;break;case o:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=mn){ht.fromWorkingColorSpace(Jt.copy(this),e);const t=Jt.r,i=Jt.g,s=Jt.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(ko);const i=Ua(vi.h,ko.h,t),s=Ua(vi.s,ko.s,t),o=Ua(vi.l,ko.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new Xe;Xe.NAMES=iu;let Cd=0;class Gs extends Bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ai(),this.name="",this.blending=qi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tr,this.blendDst=Er,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(i.blending=this.blending),this.side!==Fn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Tr&&(i.blendSrc=this.blendSrc),this.blendDst!==Er&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(t){const o=s(e.textures),a=s(e.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Je extends Gs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new B,Oo=new xe;class sn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),o=bt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}}class su extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ou extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class at extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Rd=0;const Sn=new _t,Qa=new Ot,us=new B,_n=new ji,Zs=new ji,Xt=new B;class Ft extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?ou:su)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new tt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return Qa.lookAt(e),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(i,3))}else{for(let i=0,s=t.count;i<s;i++){const o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];_n.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const r=t[o];Zs.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(_n.min,Zs.min),_n.expandByPoint(Xt),Xt.addVectors(_n.max,Zs.max),_n.expandByPoint(Xt)):(_n.expandByPoint(Zs.min),_n.expandByPoint(Zs.max))}_n.getCenter(i);let s=0;for(let o=0,a=e.count;o<a;o++)Xt.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let o=0,a=t.length;o<a;o++){const r=t[o],l=this.morphTargetsRelative;for(let c=0,u=r.count;c<u;c++)Xt.fromBufferAttribute(r,c),l&&(us.fromBufferAttribute(e,c),Xt.add(us)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let I=0;I<i.count;I++)r[I]=new B,l[I]=new B;const c=new B,u=new B,f=new B,h=new xe,d=new xe,v=new xe,_=new B,g=new B;function p(I,M,b){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,b),h.fromBufferAttribute(o,I),d.fromBufferAttribute(o,M),v.fromBufferAttribute(o,b),u.sub(c),f.sub(c),d.sub(h),v.sub(h);const L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(L),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(L),r[I].add(_),r[M].add(_),r[b].add(_),l[I].add(g),l[M].add(g),l[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,M=w.length;I<M;++I){const b=w[I],L=b.start,F=b.count;for(let O=L,$=L+F;O<$;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const x=new B,y=new B,C=new B,A=new B;function T(I){C.fromBufferAttribute(s,I),A.copy(C);const M=r[I];x.copy(M),x.sub(C.multiplyScalar(C.dot(M))).normalize(),y.crossVectors(A,M);const L=y.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,L)}for(let I=0,M=w.length;I<M;++I){const b=w[I],L=b.start,F=b.count;for(let O=L,$=L+F;O<$;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new B,o=new B,a=new B,r=new B,l=new B,c=new B,u=new B,f=new B;if(e)for(let h=0,d=e.count;h<d;h+=3){const v=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),u.subVectors(a,o),f.subVectors(s,o),u.cross(f),r.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),r.add(u),l.add(u),c.add(u),i.setXYZ(v,r.x,r.y,r.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),o.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,o),f.subVectors(s,o),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(r,l){const c=r.array,u=r.itemSize,f=r.normalized,h=new c.constructor(l.length*u);let d=0,v=0;for(let _=0,g=l.length;_<g;_++){r.isInterleavedBufferAttribute?d=l[_]*r.data.stride+r.offset:d=l[_]*u;for(let p=0;p<u;p++)h[v++]=c[d++]}return new sn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,i=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=e(l,i);t.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const o=e.morphAttributes;for(const c in o){const u=[],f=o[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ic=new _t,Ui=new yd,Fo=new bo,Dc=new B,Bo=new B,zo=new B,Go=new B,er=new B,Vo=new B,Nc=new B,Ho=new B;class Y extends Ot{constructor(e=new Ft,t=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const r=this.morphTargetInfluences;if(o&&r){Vo.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=r[l],f=o[l];u!==0&&(er.fromBufferAttribute(f,e),a?Vo.addScaledVector(er,u):Vo.addScaledVector(er.sub(t),u))}t.add(Vo)}return t}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(o),Ui.copy(e.ray).recast(e.near),!(Fo.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Fo,Dc)===null||Ui.origin.distanceToSquared(Dc)>(e.far-e.near)**2))&&(Ic.copy(o).invert(),Ui.copy(e.ray).applyMatrix4(Ic),!(i.boundingBox!==null&&Ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,i){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,h=o.groups,d=o.drawRange;if(r!==null)if(Array.isArray(a))for(let v=0,_=h.length;v<_;v++){const g=h[v],p=a[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(r.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,C=x;y<C;y+=3){const A=r.getX(y),T=r.getX(y+1),I=r.getX(y+2);s=Wo(this,p,e,i,c,u,f,A,T,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),_=Math.min(r.count,d.start+d.count);for(let g=v,p=_;g<p;g+=3){const w=r.getX(g),x=r.getX(g+1),y=r.getX(g+2);s=Wo(this,a,e,i,c,u,f,w,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=h.length;v<_;v++){const g=h[v],p=a[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,C=x;y<C;y+=3){const A=y,T=y+1,I=y+2;s=Wo(this,p,e,i,c,u,f,A,T,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=v,p=_;g<p;g+=3){const w=g,x=g+1,y=g+2;s=Wo(this,a,e,i,c,u,f,w,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Pd(n,e,t,i,s,o,a,r){let l;if(e.side===fn?l=i.intersectTriangle(a,o,s,!0,r):l=i.intersectTriangle(s,o,a,e.side===Fn,r),l===null)return null;Ho.copy(r),Ho.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ho);return c<t.near||c>t.far?null:{distance:c,point:Ho.clone(),object:n}}function Wo(n,e,t,i,s,o,a,r,l,c){n.getVertexPosition(r,Bo),n.getVertexPosition(l,zo),n.getVertexPosition(c,Go);const u=Pd(n,e,t,i,Bo,zo,Go,Nc);if(u){const f=new B;En.getBarycoord(Nc,Bo,zo,Go,f),s&&(u.uv=En.getInterpolatedAttribute(s,r,l,c,f,new xe)),o&&(u.uv1=En.getInterpolatedAttribute(o,r,l,c,f,new xe)),a&&(u.normal=En.getInterpolatedAttribute(a,r,l,c,f,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:r,b:l,c,normal:new B,materialIndex:0};En.getNormal(Bo,zo,Go,h.normal),u.face=h,u.barycoord=f}return u}class Cn extends Ft{constructor(e=1,t=1,i=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,d=0;v("z","y","x",-1,-1,i,t,e,a,o,0),v("z","y","x",1,-1,i,t,-e,a,o,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,o,4),v("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function v(_,g,p,w,x,y,C,A,T,I,M){const b=y/T,L=C/I,F=y/2,O=C/2,$=A/2,ee=T+1,ie=I+1;let re=0,Q=0;const me=new B;for(let ve=0;ve<ie;ve++){const Ae=ve*L-O;for(let Ve=0;Ve<ee;Ve++){const Be=Ve*b-F;me[_]=Be*w,me[g]=Ae*x,me[p]=$,c.push(me.x,me.y,me.z),me[_]=0,me[g]=0,me[p]=A>0?1:-1,u.push(me.x,me.y,me.z),f.push(Ve/T),f.push(1-ve/I),re+=1}}for(let ve=0;ve<I;ve++)for(let Ae=0;Ae<T;Ae++){const Ve=h+Ae+ee*ve,Be=h+Ae+ee*(ve+1),ne=h+(Ae+1)+ee*(ve+1),oe=h+(Ae+1)+ee*ve;l.push(Ve,Be,oe),l.push(Be,ne,oe),Q+=6}r.addGroup(d,Q,M),d+=Q,h+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ns(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function cn(n){const e={};for(let t=0;t<n.length;t++){const i=Ns(n[t]);for(const s in i)e[s]=i[s]}return e}function Ld(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function au(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Id={clone:Ns,merge:cn};var Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends Gs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=Ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ru extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new B,Uc=new xe,kc=new xe;class wn extends ru{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Uc,kc),t.subVectors(kc,Uc)}setViewOffset(e,t,i,s,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Na*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const r=this.filmOffset;r!==0&&(o+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hs=-90,ds=1;class Ud extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wn(hs,ds,e,t);s.layers=this.layers,this.add(s);const o=new wn(hs,ds,e,t);o.layers=this.layers,this.add(o);const a=new wn(hs,ds,e,t);a.layers=this.layers,this.add(a);const r=new wn(hs,ds,e,t);r.layers=this.layers,this.add(r);const l=new wn(hs,ds,e,t);l.layers=this.layers,this.add(l);const c=new wn(hs,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,a,r,l]=t;for(const c of t)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,r),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class lu extends nn{constructor(e,t,i,s,o,a,r,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Rs,super(e,t,i,s,o,a,r,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kd extends Ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new lu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),o=new Yn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Si});o.uniforms.tEquirect.value=t;const a=new Y(s,o),r=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Hn),new Ud(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(o)}}const tr=new B,Od=new B,Fd=new tt;class zi{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=tr.subVectors(i,t).cross(Od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(tr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Fd.getNormalMatrix(e),s=this.coplanarPoint(tr).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ki=new bo,Xo=new B;class Il{constructor(e=new zi,t=new zi,i=new zi,s=new zi,o=new zi,a=new zi){this.planes=[e,t,i,s,o,a]}set(e,t,i,s,o,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi){const i=this.planes,s=e.elements,o=s[0],a=s[1],r=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],d=s[8],v=s[9],_=s[10],g=s[11],p=s[12],w=s[13],x=s[14],y=s[15];if(i[0].setComponents(l-o,h-c,g-d,y-p).normalize(),i[1].setComponents(l+o,h+c,g+d,y+p).normalize(),i[2].setComponents(l+a,h+u,g+v,y+w).normalize(),i[3].setComponents(l-a,h-u,g-v,y-w).normalize(),i[4].setComponents(l-r,h-f,g-_,y-x).normalize(),t===oi)i[5].setComponents(l+r,h+f,g+_,y+x).normalize();else if(t===xa)i[5].setComponents(r,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cu(){let n=null,e=!1,t=null,i=null;function s(o,a){t(o,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Bd(n){const e=new WeakMap;function t(r,l){const c=r.array,u=r.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),r.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:f}}function i(r,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,r),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,v)=>d.start-v.start);let h=0;for(let d=1;d<f.length;d++){const v=f[h],_=f[d];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,v=f.length;d<v;d++){const _=f[d];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(n.deleteBuffer(l.buffer),e.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=e.get(r);(!u||u.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:s,remove:o,update:a}}class rt extends Ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,a=t/2,r=Math.floor(i),l=Math.floor(s),c=r+1,u=l+1,f=e/r,h=t/l,d=[],v=[],_=[],g=[];for(let p=0;p<u;p++){const w=p*h-a;for(let x=0;x<c;x++){const y=x*f-o;v.push(y,-w,0),_.push(0,0,1),g.push(x/r),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<r;w++){const x=w+c*p,y=w+c*(p+1),C=w+1+c*(p+1),A=w+1+c*p;d.push(x,y,A),d.push(y,C,A)}this.setIndex(d),this.setAttribute("position",new at(v,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.width,e.height,e.widthSegments,e.heightSegments)}}var zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,e0=`#ifdef USE_BUMPMAP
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,f0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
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
#endif`,F0=`struct PhysicalMaterial {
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
}`,B0=`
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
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
#endif`,cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,rm=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,cm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,hm=`#define TOON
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
}`,dm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,vm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:zd,alphahash_pars_fragment:Gd,alphamap_fragment:Vd,alphamap_pars_fragment:Hd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:Yd,aomap_pars_fragment:qd,batching_pars_vertex:Zd,batching_vertex:$d,begin_vertex:Kd,beginnormal_vertex:Jd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:e0,clipping_planes_fragment:t0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:o0,color_pars_fragment:a0,color_pars_vertex:r0,color_vertex:l0,common:c0,cube_uv_reflection_fragment:f0,defaultnormal_vertex:u0,displacementmap_pars_vertex:h0,displacementmap_vertex:d0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:v0,envmap_fragment:_0,envmap_common_pars_fragment:x0,envmap_pars_fragment:w0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:I0,envmap_vertex:b0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:T0,fog_pars_fragment:E0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:C0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:D0,lights_toon_pars_fragment:N0,lights_phong_fragment:U0,lights_phong_pars_fragment:k0,lights_physical_fragment:O0,lights_physical_pars_fragment:F0,lights_fragment_begin:B0,lights_fragment_maps:z0,lights_fragment_end:G0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:Y0,map_pars_fragment:q0,map_particle_fragment:Z0,map_particle_pars_fragment:$0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:J0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:ep,morphtarget_pars_vertex:tp,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:op,normal_pars_vertex:ap,normal_vertex:rp,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:cp,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:up,iridescence_pars_fragment:hp,opaque_fragment:dp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:vp,dithering_pars_fragment:_p,roughnessmap_fragment:xp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:bp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:Tp,skinning_pars_vertex:Ep,skinning_vertex:Ap,skinnormal_vertex:Cp,specularmap_fragment:Rp,specularmap_pars_fragment:Pp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Ip,transmission_fragment:Dp,transmission_pars_fragment:Np,uv_pars_fragment:Up,uv_pars_vertex:kp,uv_vertex:Op,worldpos_vertex:Fp,background_vert:Bp,background_frag:zp,backgroundCube_vert:Gp,backgroundCube_frag:Vp,cube_vert:Hp,cube_frag:Wp,depth_vert:Xp,depth_frag:Yp,distanceRGBA_vert:qp,distanceRGBA_frag:Zp,equirect_vert:$p,equirect_frag:Kp,linedashed_vert:Jp,linedashed_frag:jp,meshbasic_vert:Qp,meshbasic_frag:em,meshlambert_vert:tm,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:om,meshnormal_frag:am,meshphong_vert:rm,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:fm,meshtoon_vert:um,meshtoon_frag:hm,points_vert:dm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:vm,sprite_frag:_m},ge={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Gn={basic:{uniforms:cn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:cn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Xe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:cn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:cn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:cn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Xe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:cn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:cn([ge.points,ge.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:cn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:cn([ge.common,ge.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:cn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:cn([ge.sprite,ge.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:cn([ge.common,ge.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:cn([ge.lights,ge.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Gn.physical={uniforms:cn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Yo={r:0,b:0,g:0},Oi=new Xn,xm=new _t;function wm(n,e,t,i,s,o,a){const r=new Xe(0);let l=o===!0?0:1,c,u,f=null,h=0,d=null;function v(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function _(w){let x=!1;const y=v(w);y===null?p(r,l):y&&y.isColor&&(p(y,1),x=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,x){const y=v(x);y&&(y.isCubeTexture||y.mapping===Ea)?(u===void 0&&(u=new Y(new Cn(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Ns(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Oi.copy(x.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(Oi)),u.material.toneMapped=ht.getTransfer(y.colorSpace)!==yt,(f!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Y(new rt(2,2),new Yn({name:"BackgroundMaterial",uniforms:Ns(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ht.getTransfer(y.colorSpace)!==yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(Yo,au(n)),i.buffers.color.setClear(Yo.r,Yo.g,Yo.b,x,a)}return{getClearColor:function(){return r},setClearColor:function(w,x=1){r.set(w),l=x,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(r,l)},render:_,addToRenderList:g}}function ym(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let o=s,a=!1;function r(b,L,F,O,$){let ee=!1;const ie=f(O,F,L);o!==ie&&(o=ie,c(o.object)),ee=d(b,O,F,$),ee&&v(b,O,F,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,y(b,L,F,O),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,L,F){const O=F.wireframe===!0;let $=i[b.id];$===void 0&&($={},i[b.id]=$);let ee=$[L.id];ee===void 0&&(ee={},$[L.id]=ee);let ie=ee[O];return ie===void 0&&(ie=h(l()),ee[O]=ie),ie}function h(b){const L=[],F=[],O=[];for(let $=0;$<t;$++)L[$]=0,F[$]=0,O[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:O,object:b,attributes:{},index:null}}function d(b,L,F,O){const $=o.attributes,ee=L.attributes;let ie=0;const re=F.getAttributes();for(const Q in re)if(re[Q].location>=0){const ve=$[Q];let Ae=ee[Q];if(Ae===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(Ae=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(Ae=b.instanceColor)),ve===void 0||ve.attribute!==Ae||Ae&&ve.data!==Ae.data)return!0;ie++}return o.attributesNum!==ie||o.index!==O}function v(b,L,F,O){const $={},ee=L.attributes;let ie=0;const re=F.getAttributes();for(const Q in re)if(re[Q].location>=0){let ve=ee[Q];ve===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor));const Ae={};Ae.attribute=ve,ve&&ve.data&&(Ae.data=ve.data),$[Q]=Ae,ie++}o.attributes=$,o.attributesNum=ie,o.index=O}function _(){const b=o.newAttributes;for(let L=0,F=b.length;L<F;L++)b[L]=0}function g(b){p(b,0)}function p(b,L){const F=o.newAttributes,O=o.enabledAttributes,$=o.attributeDivisors;F[b]=1,O[b]===0&&(n.enableVertexAttribArray(b),O[b]=1),$[b]!==L&&(n.vertexAttribDivisor(b,L),$[b]=L)}function w(){const b=o.newAttributes,L=o.enabledAttributes;for(let F=0,O=L.length;F<O;F++)L[F]!==b[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function x(b,L,F,O,$,ee,ie){ie===!0?n.vertexAttribIPointer(b,L,F,$,ee):n.vertexAttribPointer(b,L,F,O,$,ee)}function y(b,L,F,O){_();const $=O.attributes,ee=F.getAttributes(),ie=L.defaultAttributeValues;for(const re in ee){const Q=ee[re];if(Q.location>=0){let me=$[re];if(me===void 0&&(re==="instanceMatrix"&&b.instanceMatrix&&(me=b.instanceMatrix),re==="instanceColor"&&b.instanceColor&&(me=b.instanceColor)),me!==void 0){const ve=me.normalized,Ae=me.itemSize,Ve=e.get(me);if(Ve===void 0)continue;const Be=Ve.buffer,ne=Ve.type,oe=Ve.bytesPerElement,W=ne===n.INT||ne===n.UNSIGNED_INT||me.gpuType===Tl;if(me.isInterleavedBufferAttribute){const te=me.data,q=te.stride,Z=me.offset;if(te.isInstancedInterleavedBuffer){for(let he=0;he<Q.locationSize;he++)p(Q.location+he,te.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<Q.locationSize;he++)g(Q.location+he);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let he=0;he<Q.locationSize;he++)x(Q.location+he,Ae/Q.locationSize,ne,ve,q*oe,(Z+Ae/Q.locationSize*he)*oe,W)}else{if(me.isInstancedBufferAttribute){for(let te=0;te<Q.locationSize;te++)p(Q.location+te,me.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let te=0;te<Q.locationSize;te++)g(Q.location+te);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let te=0;te<Q.locationSize;te++)x(Q.location+te,Ae/Q.locationSize,ne,ve,Ae*oe,Ae/Q.locationSize*te*oe,W)}}else if(ie!==void 0){const ve=ie[re];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(Q.location,ve);break;case 3:n.vertexAttrib3fv(Q.location,ve);break;case 4:n.vertexAttrib4fv(Q.location,ve);break;default:n.vertexAttrib1fv(Q.location,ve)}}}}w()}function C(){I();for(const b in i){const L=i[b];for(const F in L){const O=L[F];for(const $ in O)u(O[$].object),delete O[$];delete L[F]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;const L=i[b.id];for(const F in L){const O=L[F];for(const $ in O)u(O[$].object),delete O[$];delete L[F]}delete i[b.id]}function T(b){for(const L in i){const F=i[L];if(F[b.id]===void 0)continue;const O=F[b.id];for(const $ in O)u(O[$].object),delete O[$];delete F[b.id]}}function I(){M(),a=!0,o!==s&&(o=s,c(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:I,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function bm(n,e,t){let i;function s(c){i=c}function o(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function r(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let v=0;v<f;v++)d+=u[v];t.update(d,i,1)}function l(c,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)a(c[v],u[v],h[v]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let v=0;for(let _=0;_<f;_++)v+=u[_]*h[_];t.update(v,i,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Mm(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==kn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(T){const I=T===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ci&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Wn&&!I)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function Sm(n){const e=this;let t=null,i=0,s=!1,o=!1;const a=new zi,r=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const v=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||v===null||v.length===0||o&&!g)o?u(null):c();else{const w=o?0:i,x=w*4;let y=p.clippingState||null;l.value=y,y=u(v,h,x,d);for(let C=0;C!==x;++C)y[C]=t[C];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,v){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,v!==!0||g===null){const p=d+_*4,w=h.matrixWorldInverse;r.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=d;x!==_;++x,y+=4)a.copy(f[x]).applyMatrix4(w,r),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Tm(n){let e=new WeakMap;function t(a,r){return r===Nr?a.mapping=Rs:r===Ur&&(a.mapping=Ps),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===Nr||r===Ur)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new kd(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}class fu extends ru{constructor(e=-1,t=1,i=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,a=i+e,r=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=u*this.view.offsetY,l=r-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ms=4,Oc=[.125,.215,.35,.446,.526,.582],Hi=20,nr=new fu,Fc=new Xe;let ir=null,sr=0,or=0,ar=!1;const Gi=(1+Math.sqrt(5))/2,ps=1/Gi,Bc=[new B(-Gi,ps,0),new B(Gi,ps,0),new B(-ps,0,Gi),new B(ps,0,Gi),new B(0,Gi,-ps),new B(0,Gi,ps),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class zc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ir=this._renderer.getRenderTarget(),sr=this._renderer.getActiveCubeFace(),or=this._renderer.getActiveMipmapLevel(),ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ir,sr,or),this._renderer.xr.enabled=ar,e.scissorTest=!1,qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ir=this._renderer.getRenderTarget(),sr=this._renderer.getActiveCubeFace(),or=this._renderer.getActiveMipmapLevel(),ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:yo,format:kn,colorSpace:Fs,depthBuffer:!1},s=Gc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Em(o)),this._blurMaterial=Am(o,e,t)}return s}_compileMaterial(e){const t=new Y(this._lodPlanes[0],e);this._renderer.compile(t,nr)}_sceneToCubeUV(e,t,i,s){const r=new wn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Fc),u.toneMapping=Ei,u.autoClear=!1;const d=new Je({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),v=new Y(new Cn,d);let _=!1;const g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,_=!0):(d.color.copy(Fc),_=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):w===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const x=this._cubeSize;qo(s,w*x,p>2?x:0,x,x),u.setRenderTarget(s),_&&u.render(v,r),u.render(e,r)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Rs||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new Y(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=e;const l=this._cubeSize;qo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,nr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Bc[(s-o-1)%Bc.length];this._blur(e,o-1,o,a,r)}t.autoClear=i}_blur(e,t,i,s,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",o),this._halfBlur(a,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Y(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,v=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Hi-1),_=o/v,g=isFinite(o)?1+Math.floor(u*_):Hi;g>Hi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hi}`);const p=[];let w=0;for(let T=0;T<Hi;++T){const I=T/_,M=Math.exp(-I*I/2);p.push(M),T===0?w+=M:T<g&&(w+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/w;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",r&&(h.poleAxis.value=r);const{_lodMax:x}=this;h.dTheta.value=v,h.mipInt.value=x-i;const y=this._sizeLods[s],C=3*y*(s>x-Ms?s-x+Ms:0),A=4*(this._cubeSize-y);qo(t,C,A,3*y,2*y),l.setRenderTarget(t),l.render(f,nr)}}function Em(n){const e=[],t=[],i=[];let s=n;const o=n-Ms+1+Oc.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);t.push(r);let l=1/r;a>n-Ms?l=Oc[a-n+Ms-1]:a===0&&(l=0),i.push(l);const c=1/(r-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,v=6,_=3,g=2,p=1,w=new Float32Array(_*v*d),x=new Float32Array(g*v*d),y=new Float32Array(p*v*d);for(let A=0;A<d;A++){const T=A%3*2/3-1,I=A>2?0:-1,M=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];w.set(M,_*v*A),x.set(h,g*v*A);const b=[A,A,A,A,A,A];y.set(b,p*v*A)}const C=new Ft;C.setAttribute("position",new sn(w,_)),C.setAttribute("uv",new sn(x,g)),C.setAttribute("faceIndex",new sn(y,p)),e.push(C),s>Ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gc(n,e,t){const i=new Ki(n,e,t);return i.texture.mapping=Ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Am(n,e,t){const i=new Float32Array(Hi),s=new B(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Vc(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Hc(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function Cm(n){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Nr||l===Ur,u=l===Rs||l===Ps;if(c||u){let f=e.get(r);const h=f!==void 0?f.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==h)return t===null&&(t=new zc(n)),f=c?t.fromEquirectangular(r,f):t.fromCubemap(r,f),f.texture.pmremVersion=r.pmremVersion,e.set(r,f),f.texture;if(f!==void 0)return f.texture;{const d=r.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new zc(n)),f=c?t.fromEquirectangular(r):t.fromCubemap(r),f.texture.pmremVersion=r.pmremVersion,e.set(r,f),r.addEventListener("dispose",o),f.texture):null}}}return r}function s(r){let l=0;const c=6;for(let u=0;u<c;u++)r[u]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Rm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ao("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Pm(n,e,t,i){const s={},o=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const v in h.attributes)e.remove(h.attributes[v]);for(const v in h.morphAttributes){const _=h.morphAttributes[v];for(let g=0,p=_.length;g<p;g++)e.remove(_[g])}h.removeEventListener("dispose",a),delete s[h.id];const d=o.get(h);d&&(e.remove(d),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function r(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const v in h)e.update(h[v],n.ARRAY_BUFFER);const d=f.morphAttributes;for(const v in d){const _=d[v];for(let g=0,p=_.length;g<p;g++)e.update(_[g],n.ARRAY_BUFFER)}}function c(f){const h=[],d=f.index,v=f.attributes.position;let _=0;if(d!==null){const w=d.array;_=d.version;for(let x=0,y=w.length;x<y;x+=3){const C=w[x+0],A=w[x+1],T=w[x+2];h.push(C,A,A,T,T,C)}}else if(v!==void 0){const w=v.array;_=v.version;for(let x=0,y=w.length/3-1;x<y;x+=3){const C=x+0,A=x+1,T=x+2;h.push(C,A,A,T,T,C)}}else return;const g=new(Qf(h)?ou:su)(h,1);g.version=_;const p=o.get(f);p&&e.remove(p),o.set(f,g)}function u(f){const h=o.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return o.get(f)}return{get:r,update:l,getWireframeAttribute:u}}function Lm(n,e,t){let i;function s(h){i=h}let o,a;function r(h){o=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*a),t.update(d,i,1)}function c(h,d,v){v!==0&&(n.drawElementsInstanced(i,d,o,h*a,v),t.update(d,i,v))}function u(h,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,v);let g=0;for(let p=0;p<v;p++)g+=d[p];t.update(g,i,1)}function f(h,d,v,_){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,o,h,0,_,0,v);let p=0;for(let w=0;w<v;w++)p+=d[w]*_[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Im(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,r){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=r*(o/3);break;case n.LINES:t.lines+=r*(o/2);break;case n.LINE_STRIP:t.lines+=r*(o-1);break;case n.LINE_LOOP:t.lines+=r*o;break;case n.POINTS:t.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Dm(n,e,t){const i=new WeakMap,s=new Mt;function o(a,r,l){const c=a.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(r);if(h===void 0||h.count!==f){let b=function(){I.dispose(),i.delete(r),r.removeEventListener("dispose",b)};var d=b;h!==void 0&&h.texture.dispose();const v=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],w=r.morphAttributes.normal||[],x=r.morphAttributes.color||[];let y=0;v===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let C=r.attributes.position.count*y,A=1;C>e.maxTextureSize&&(A=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const T=new Float32Array(C*A*4*f),I=new tu(T,C,A,f);I.type=Wn,I.needsUpdate=!0;const M=y*4;for(let L=0;L<f;L++){const F=p[L],O=w[L],$=x[L],ee=C*A*4*L;for(let ie=0;ie<F.count;ie++){const re=ie*M;v===!0&&(s.fromBufferAttribute(F,ie),T[ee+re+0]=s.x,T[ee+re+1]=s.y,T[ee+re+2]=s.z,T[ee+re+3]=0),_===!0&&(s.fromBufferAttribute(O,ie),T[ee+re+4]=s.x,T[ee+re+5]=s.y,T[ee+re+6]=s.z,T[ee+re+7]=0),g===!0&&(s.fromBufferAttribute($,ie),T[ee+re+8]=s.x,T[ee+re+9]=s.y,T[ee+re+10]=s.z,T[ee+re+11]=$.itemSize===4?s.w:1)}}h={count:f,texture:I,size:new xe(C,A)},i.set(r,h),r.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const _=r.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:o}}function Nm(n,e,t,i){let s=new WeakMap;function o(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function a(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}class uu extends nn{constructor(e,t,i,s,o,a,r,l,c,u=Ts){if(u!==Ts&&u!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ts&&(i=$i),i===void 0&&u===Ds&&(i=Is),super(null,s,o,a,r,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const hu=new nn,Wc=new uu(1,1),du=new tu,pu=new xd,mu=new lu,Xc=[],Yc=[],qc=new Float32Array(16),Zc=new Float32Array(9),$c=new Float32Array(4);function Vs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let o=Xc[s];if(o===void 0&&(o=new Float32Array(s),Xc[s]=o),e!==0){i.toArray(o,0);for(let a=1,r=0;a!==e;++a)r+=t,n[a].toArray(o,r)}return o}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ca(n,e){let t=Yc[e];t===void 0&&(t=new Int32Array(e),Yc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Um(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function Om(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function Fm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function Bm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;$c.set(i),n.uniformMatrix2fv(this.addr,!1,$c),Wt(t,i)}}function zm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;Zc.set(i),n.uniformMatrix3fv(this.addr,!1,Zc),Wt(t,i)}}function Gm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;qc.set(i),n.uniformMatrix4fv(this.addr,!1,qc),Wt(t,i)}}function Vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function Wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function Xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function Ym(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function Zm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function $m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function Km(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Wc.compareFunction=jf,o=Wc):o=hu,t.setTexture2D(e||o,s)}function Jm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||pu,s)}function jm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||mu,s)}function Qm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||du,s)}function eg(n){switch(n){case 5126:return Um;case 35664:return km;case 35665:return Om;case 35666:return Fm;case 35674:return Bm;case 35675:return zm;case 35676:return Gm;case 5124:case 35670:return Vm;case 35667:case 35671:return Hm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return Ym;case 36294:return qm;case 36295:return Zm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Qm}}function tg(n,e){n.uniform1fv(this.addr,e)}function ng(n,e){const t=Vs(e,this.size,2);n.uniform2fv(this.addr,t)}function ig(n,e){const t=Vs(e,this.size,3);n.uniform3fv(this.addr,t)}function sg(n,e){const t=Vs(e,this.size,4);n.uniform4fv(this.addr,t)}function og(n,e){const t=Vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ag(n,e){const t=Vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rg(n,e){const t=Vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lg(n,e){n.uniform1iv(this.addr,e)}function cg(n,e){n.uniform2iv(this.addr,e)}function fg(n,e){n.uniform3iv(this.addr,e)}function ug(n,e){n.uniform4iv(this.addr,e)}function hg(n,e){n.uniform1uiv(this.addr,e)}function dg(n,e){n.uniform2uiv(this.addr,e)}function pg(n,e){n.uniform3uiv(this.addr,e)}function mg(n,e){n.uniform4uiv(this.addr,e)}function gg(n,e,t){const i=this.cache,s=e.length,o=Ca(t,s);Ht(i,o)||(n.uniform1iv(this.addr,o),Wt(i,o));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||hu,o[a])}function vg(n,e,t){const i=this.cache,s=e.length,o=Ca(t,s);Ht(i,o)||(n.uniform1iv(this.addr,o),Wt(i,o));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pu,o[a])}function _g(n,e,t){const i=this.cache,s=e.length,o=Ca(t,s);Ht(i,o)||(n.uniform1iv(this.addr,o),Wt(i,o));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||mu,o[a])}function xg(n,e,t){const i=this.cache,s=e.length,o=Ca(t,s);Ht(i,o)||(n.uniform1iv(this.addr,o),Wt(i,o));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||du,o[a])}function wg(n){switch(n){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return og;case 35675:return ag;case 35676:return rg;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return fg;case 35669:case 35673:return ug;case 5125:return hg;case 36294:return dg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}class yg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=eg(t.type)}}class bg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wg(t.type)}}class Mg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(e,t[r.id],i)}}}const rr=/(\w+)(\])?(\[|\.)?/g;function Kc(n,e){n.seq.push(e),n.map[e.id]=e}function Sg(n,e,t){const i=n.name,s=i.length;for(rr.lastIndex=0;;){const o=rr.exec(i),a=rr.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){Kc(t,c===void 0?new yg(r,n,e):new bg(r,n,e));break}else{let f=t.map[r];f===void 0&&(f=new Mg(r),Kc(t,f)),t=f}}}class ua{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),a=e.getUniformLocation(t,o.name);Sg(o,a,this)}}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,a=t.length;o!==a;++o){const r=t[o],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Jc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Tg=37297;let Eg=0;function Ag(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=s;a<o;a++){const r=a+1;i.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return i.join(`
`)}const jc=new tt;function Cg(n){ht._getMatrix(jc,ht.workingColorSpace,n);const e=`mat3( ${jc.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case Aa:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ag(n.getShaderSource(e),a)}else return s}function Rg(n,e){const t=Cg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Pg(n,e){let t;switch(e){case Yh:t="Linear";break;case qh:t="Reinhard";break;case Zh:t="Cineon";break;case zf:t="ACESFilmic";break;case Kh:t="AgX";break;case Jh:t="Neutral";break;case $h:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zo=new B;function Lg(){ht.getLuminanceCoefficients(Zo);const n=Zo.x.toFixed(4),e=Zo.y.toFixed(4),t=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ig(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Dg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ng(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(e,s),a=o.name;let r=1;o.type===n.FLOAT_MAT2&&(r=2),o.type===n.FLOAT_MAT3&&(r=3),o.type===n.FLOAT_MAT4&&(r=4),t[a]={type:o.type,location:n.getAttribLocation(e,a),locationSize:r}}return t}function ro(n){return n!==""}function ef(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(n){return n.replace(Ug,Og)}const kg=new Map;function Og(n,e){let t=it[e];if(t===void 0){const i=kg.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ul(t)}const Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(n){return n.replace(Fg,Bg)}function Bg(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function sf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ff?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function Gg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rs:case Ps:e="ENVMAP_TYPE_CUBE";break;case Ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ps:e="ENVMAP_MODE_REFRACTION";break}return e}function Hg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bf:e="ENVMAP_BLENDING_MULTIPLY";break;case Wh:e="ENVMAP_BLENDING_MIX";break;case Xh:e="ENVMAP_BLENDING_ADD";break}return e}function Wg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Xg(n,e,t,i){const s=n.getContext(),o=t.defines;let a=t.vertexShader,r=t.fragmentShader;const l=zg(t),c=Gg(t),u=Vg(t),f=Hg(t),h=Wg(t),d=Ig(t),v=Dg(o),_=s.createProgram();let g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ro).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ro).join(`
`),p.length>0&&(p+=`
`)):(g=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),p=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?it.tonemapping_pars_fragment:"",t.toneMapping!==Ei?Pg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Rg("linearToOutputTexel",t.outputColorSpace),Lg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=ul(a),a=ef(a,t),a=tf(a,t),r=ul(r),r=ef(r,t),r=tf(r,t),a=nf(a),r=nf(r),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+g+a,y=w+p+r,C=Jc(s,s.VERTEX_SHADER,x),A=Jc(s,s.FRAGMENT_SHADER,y);s.attachShader(_,C),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(L){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(C).trim(),$=s.getShaderInfoLog(A).trim();let ee=!0,ie=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,A);else{const re=Qc(s,C,"vertex"),Q=Qc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+re+`
`+Q)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||$==="")&&(ie=!1);ie&&(L.diagnostics={runnable:ee,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:$,prefix:p}})}s.deleteShader(C),s.deleteShader(A),I=new ua(s,_),M=Ng(s,_)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Tg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}let Yg=0;class qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Zg(e),t.set(e,i)),i}}class Zg{constructor(e){this.id=Yg++,this.code=e,this.usedTimes=0}}function $g(n,e,t,i,s,o,a){const r=new nu,l=new qg,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,L,F,O){const $=F.fog,ee=O.geometry,ie=M.isMeshStandardMaterial?F.environment:null,re=(M.isMeshStandardMaterial?t:e).get(M.envMap||ie),Q=re&&re.mapping===Ea?re.image.height:null,me=v[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const ve=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Ae=ve!==void 0?ve.length:0;let Ve=0;ee.morphAttributes.position!==void 0&&(Ve=1),ee.morphAttributes.normal!==void 0&&(Ve=2),ee.morphAttributes.color!==void 0&&(Ve=3);let Be,ne,oe,W;if(me){const xt=Gn[me];Be=xt.vertexShader,ne=xt.fragmentShader}else Be=M.vertexShader,ne=M.fragmentShader,l.update(M),oe=l.getVertexShaderID(M),W=l.getFragmentShaderID(M);const te=n.getRenderTarget(),q=n.state.buffers.depth.getReversed(),Z=O.isInstancedMesh===!0,he=O.isBatchedMesh===!0,Pe=!!M.map,Oe=!!M.matcap,pt=!!re,z=!!M.aoMap,Ut=!!M.lightMap,ot=!!M.bumpMap,st=!!M.normalMap,We=!!M.displacementMap,Ct=!!M.emissiveMap,He=!!M.metalnessMap,D=!!M.roughnessMap,E=M.anisotropy>0,K=M.clearcoat>0,le=M.dispersion>0,ue=M.iridescence>0,ae=M.sheen>0,ze=M.transmission>0,we=E&&!!M.anisotropyMap,Ee=K&&!!M.clearcoatMap,ut=K&&!!M.clearcoatNormalMap,de=K&&!!M.clearcoatRoughnessMap,Ce=ue&&!!M.iridescenceMap,Ye=ue&&!!M.iridescenceThicknessMap,qe=ae&&!!M.sheenColorMap,Re=ae&&!!M.sheenRoughnessMap,ct=!!M.specularMap,nt=!!M.specularColorMap,St=!!M.specularIntensityMap,G=ze&&!!M.transmissionMap,_e=ze&&!!M.thicknessMap,se=!!M.gradientMap,ce=!!M.alphaMap,Me=M.alphaTest>0,ye=!!M.alphaHash,je=!!M.extensions;let kt=Ei;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(kt=n.toneMapping);const $t={shaderID:me,shaderType:M.type,shaderName:M.name,vertexShader:Be,fragmentShader:ne,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:he,batchingColor:he&&O._colorsTexture!==null,instancing:Z,instancingColor:Z&&O.instanceColor!==null,instancingMorph:Z&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Fs,alphaToCoverage:!!M.alphaToCoverage,map:Pe,matcap:Oe,envMap:pt,envMapMode:pt&&re.mapping,envMapCubeUVHeight:Q,aoMap:z,lightMap:Ut,bumpMap:ot,normalMap:st,displacementMap:h&&We,emissiveMap:Ct,normalMapObjectSpace:st&&M.normalMapType===td,normalMapTangentSpace:st&&M.normalMapType===Jf,metalnessMap:He,roughnessMap:D,anisotropy:E,anisotropyMap:we,clearcoat:K,clearcoatMap:Ee,clearcoatNormalMap:ut,clearcoatRoughnessMap:de,dispersion:le,iridescence:ue,iridescenceMap:Ce,iridescenceThicknessMap:Ye,sheen:ae,sheenColorMap:qe,sheenRoughnessMap:Re,specularMap:ct,specularColorMap:nt,specularIntensityMap:St,transmission:ze,transmissionMap:G,thicknessMap:_e,gradientMap:se,opaque:M.transparent===!1&&M.blending===qi&&M.alphaToCoverage===!1,alphaMap:ce,alphaTest:Me,alphaHash:ye,combine:M.combine,mapUv:Pe&&_(M.map.channel),aoMapUv:z&&_(M.aoMap.channel),lightMapUv:Ut&&_(M.lightMap.channel),bumpMapUv:ot&&_(M.bumpMap.channel),normalMapUv:st&&_(M.normalMap.channel),displacementMapUv:We&&_(M.displacementMap.channel),emissiveMapUv:Ct&&_(M.emissiveMap.channel),metalnessMapUv:He&&_(M.metalnessMap.channel),roughnessMapUv:D&&_(M.roughnessMap.channel),anisotropyMapUv:we&&_(M.anisotropyMap.channel),clearcoatMapUv:Ee&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Re&&_(M.sheenRoughnessMap.channel),specularMapUv:ct&&_(M.specularMap.channel),specularColorMapUv:nt&&_(M.specularColorMap.channel),specularIntensityMapUv:St&&_(M.specularIntensityMap.channel),transmissionMapUv:G&&_(M.transmissionMap.channel),thicknessMapUv:_e&&_(M.thicknessMap.channel),alphaMapUv:ce&&_(M.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(st||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!ee.attributes.uv&&(Pe||ce),fog:!!$,useFog:M.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:q,skinning:O.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Ve,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,decodeVideoTexture:Pe&&M.map.isVideoTexture===!0&&ht.getTransfer(M.map.colorSpace)===yt,decodeVideoTextureEmissive:Ct&&M.emissiveMap.isVideoTexture===!0&&ht.getTransfer(M.emissiveMap.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===lt,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:je&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&M.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)b.push(L),b.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(w(b,M),x(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function w(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){r.disableAll(),b.supportsVertexTextures&&r.enable(0),b.instancing&&r.enable(1),b.instancingColor&&r.enable(2),b.instancingMorph&&r.enable(3),b.matcap&&r.enable(4),b.envMap&&r.enable(5),b.normalMapObjectSpace&&r.enable(6),b.normalMapTangentSpace&&r.enable(7),b.clearcoat&&r.enable(8),b.iridescence&&r.enable(9),b.alphaTest&&r.enable(10),b.vertexColors&&r.enable(11),b.vertexAlphas&&r.enable(12),b.vertexUv1s&&r.enable(13),b.vertexUv2s&&r.enable(14),b.vertexUv3s&&r.enable(15),b.vertexTangents&&r.enable(16),b.anisotropy&&r.enable(17),b.alphaHash&&r.enable(18),b.batching&&r.enable(19),b.dispersion&&r.enable(20),b.batchingColor&&r.enable(21),M.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reverseDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),M.push(r.mask)}function y(M){const b=v[M.type];let L;if(b){const F=Gn[b];L=Id.clone(F.uniforms)}else L=M.uniforms;return L}function C(M,b){let L;for(let F=0,O=u.length;F<O;F++){const $=u[F];if($.cacheKey===b){L=$,++L.usedTimes;break}}return L===void 0&&(L=new Xg(n,b,M,o),u.push(L)),L}function A(M){if(--M.usedTimes===0){const b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:T,programs:u,dispose:I}}function Kg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let r=n.get(a);return r===void 0&&(r={},n.set(a,r)),r}function i(a){n.delete(a)}function s(a,r,l){n.get(a)[r]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function Jg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function of(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function af(){const n=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function a(f,h,d,v,_,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:v,renderOrder:f.renderOrder,z:_,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=v,p.renderOrder=f.renderOrder,p.z=_,p.group=g),e++,p}function r(f,h,d,v,_,g){const p=a(f,h,d,v,_,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,h,d,v,_,g){const p=a(f,h,d,v,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,h){t.length>1&&t.sort(f||Jg),i.length>1&&i.sort(h||of),s.length>1&&s.sort(h||of)}function u(){for(let f=e,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:r,unshift:l,finish:u,sort:c}}function jg(){let n=new WeakMap;function e(i,s){const o=n.get(i);let a;return o===void 0?(a=new af,n.set(i,[a])):s>=o.length?(a=new af,o.push(a)):a=o[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Qg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Xe};break;case"SpotLight":t={position:new B,direction:new B,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function e1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let t1=0;function n1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function i1(n){const e=new Qg,t=e1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const s=new B,o=new _t,a=new _t;function r(c){let u=0,f=0,h=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,v=0,_=0,g=0,p=0,w=0,x=0,y=0,C=0,A=0,T=0;c.sort(n1);for(let M=0,b=c.length;M<b;M++){const L=c[M],F=L.color,O=L.intensity,$=L.distance,ee=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*O,f+=F.g*O,h+=F.b*O;else if(L.isLightProbe){for(let ie=0;ie<9;ie++)i.probe[ie].addScaledVector(L.sh.coefficients[ie],O);T++}else if(L.isDirectionalLight){const ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const re=L.shadow,Q=t.get(L);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,i.directionalShadow[d]=Q,i.directionalShadowMap[d]=ee,i.directionalShadowMatrix[d]=L.shadow.matrix,w++}i.directional[d]=ie,d++}else if(L.isSpotLight){const ie=e.get(L);ie.position.setFromMatrixPosition(L.matrixWorld),ie.color.copy(F).multiplyScalar(O),ie.distance=$,ie.coneCos=Math.cos(L.angle),ie.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ie.decay=L.decay,i.spot[_]=ie;const re=L.shadow;if(L.map&&(i.spotLightMap[C]=L.map,C++,re.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[_]=re.matrix,L.castShadow){const Q=t.get(L);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=ee,y++}_++}else if(L.isRectAreaLight){const ie=e.get(L);ie.color.copy(F).multiplyScalar(O),ie.halfWidth.set(L.width*.5,0,0),ie.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=ie,g++}else if(L.isPointLight){const ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),ie.distance=L.distance,ie.decay=L.decay,L.castShadow){const re=L.shadow,Q=t.get(L);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,Q.shadowCameraNear=re.camera.near,Q.shadowCameraFar=re.camera.far,i.pointShadow[v]=Q,i.pointShadowMap[v]=ee,i.pointShadowMatrix[v]=L.shadow.matrix,x++}i.point[v]=ie,v++}else if(L.isHemisphereLight){const ie=e.get(L);ie.skyColor.copy(L.color).multiplyScalar(O),ie.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[p]=ie,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const I=i.hash;(I.directionalLength!==d||I.pointLength!==v||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==w||I.numPointShadows!==x||I.numSpotShadows!==y||I.numSpotMaps!==C||I.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,I.directionalLength=d,I.pointLength=v,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=w,I.numPointShadows=x,I.numSpotShadows=y,I.numSpotMaps=C,I.numLightProbes=T,i.version=t1++)}function l(c,u){let f=0,h=0,d=0,v=0,_=0;const g=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const x=c[p];if(x.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(x.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),a.identity(),o.copy(x.matrixWorld),o.premultiply(g),a.extractRotation(o),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:r,setupView:l,state:i}}function rf(n){const e=new i1(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function r(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function s1(n){let e=new WeakMap;function t(s,o=0){const a=e.get(s);let r;return a===void 0?(r=new rf(n),e.set(s,[r])):o>=a.length?(r=new rf(n),a.push(r)):r=a[o],r}function i(){e=new WeakMap}return{get:t,dispose:i}}class o1 extends Gs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class a1 extends Gs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const r1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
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
}`;function c1(n,e,t){let i=new Il;const s=new xe,o=new xe,a=new Mt,r=new o1({depthPacking:ed}),l=new a1,c={},u=t.maxTextureSize,f={[Fn]:fn,[fn]:Fn,[lt]:lt},h=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:r1,fragmentShader:l1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const v=new Ft;v.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Y(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let p=this.type;this.render=function(A,T,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const M=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Si),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=p!==ni&&this.type===ni,$=p===ni&&this.type!==ni;for(let ee=0,ie=A.length;ee<ie;ee++){const re=A[ee],Q=re.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);const me=Q.getFrameExtents();if(s.multiply(me),o.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/me.x),s.x=o.x*me.x,Q.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/me.y),s.y=o.y*me.y,Q.mapSize.y=o.y)),Q.map===null||O===!0||$===!0){const Ae=this.type!==ni?{minFilter:yn,magFilter:yn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ki(s.x,s.y,Ae),Q.map.texture.name=re.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();const ve=Q.getViewportCount();for(let Ae=0;Ae<ve;Ae++){const Ve=Q.getViewport(Ae);a.set(o.x*Ve.x,o.y*Ve.y,o.x*Ve.z,o.y*Ve.w),F.viewport(a),Q.updateMatrices(re,Ae),i=Q.getFrustum(),y(T,I,Q.camera,re,this.type)}Q.isPointLightShadow!==!0&&this.type===ni&&w(Q,I),Q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,L)};function w(A,T){const I=e.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ki(s.x,s.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,I,h,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,I,d,_,null)}function x(A,T,I,M){let b=null;const L=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)b=L;else if(b=I.isPointLight===!0?l:r,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const F=b.uuid,O=T.uuid;let $=c[F];$===void 0&&($={},c[F]=$);let ee=$[O];ee===void 0&&(ee=b.clone(),$[O]=ee,T.addEventListener("dispose",C)),b=ee}if(b.visible=T.visible,b.wireframe=T.wireframe,M===ni?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:f[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=n.properties.get(b);F.light=I}return b}function y(A,T,I,M,b){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===ni)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const O=e.update(A),$=A.material;if(Array.isArray($)){const ee=O.groups;for(let ie=0,re=ee.length;ie<re;ie++){const Q=ee[ie],me=$[Q.materialIndex];if(me&&me.visible){const ve=x(A,me,M,b);A.onBeforeShadow(n,A,T,I,O,ve,Q),n.renderBufferDirect(I,null,O,ve,A,Q),A.onAfterShadow(n,A,T,I,O,ve,Q)}}}else if($.visible){const ee=x(A,$,M,b);A.onBeforeShadow(n,A,T,I,O,ee,null),n.renderBufferDirect(I,null,O,ee,A,null),A.onAfterShadow(n,A,T,I,O,ee,null)}}const F=A.children;for(let O=0,$=F.length;O<$;O++)y(F[O],T,I,M,b)}function C(A){A.target.removeEventListener("dispose",C);for(const I in c){const M=c[I],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const f1={[Ar]:Cr,[Rr]:Ir,[Pr]:Dr,[Cs]:Lr,[Cr]:Ar,[Ir]:Rr,[Dr]:Pr,[Lr]:Cs};function u1(n,e){function t(){let G=!1;const _e=new Mt;let se=null;const ce=new Mt(0,0,0,0);return{setMask:function(Me){se!==Me&&!G&&(n.colorMask(Me,Me,Me,Me),se=Me)},setLocked:function(Me){G=Me},setClear:function(Me,ye,je,kt,$t){$t===!0&&(Me*=kt,ye*=kt,je*=kt),_e.set(Me,ye,je,kt),ce.equals(_e)===!1&&(n.clearColor(Me,ye,je,kt),ce.copy(_e))},reset:function(){G=!1,se=null,ce.set(-1,0,0,0)}}}function i(){let G=!1,_e=!1,se=null,ce=null,Me=null;return{setReversed:function(ye){if(_e!==ye){const je=e.get("EXT_clip_control");_e?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);const kt=Me;Me=null,this.setClear(kt)}_e=ye},getReversed:function(){return _e},setTest:function(ye){ye?te(n.DEPTH_TEST):q(n.DEPTH_TEST)},setMask:function(ye){se!==ye&&!G&&(n.depthMask(ye),se=ye)},setFunc:function(ye){if(_e&&(ye=f1[ye]),ce!==ye){switch(ye){case Ar:n.depthFunc(n.NEVER);break;case Cr:n.depthFunc(n.ALWAYS);break;case Rr:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case Pr:n.depthFunc(n.EQUAL);break;case Lr:n.depthFunc(n.GEQUAL);break;case Ir:n.depthFunc(n.GREATER);break;case Dr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=ye}},setLocked:function(ye){G=ye},setClear:function(ye){Me!==ye&&(_e&&(ye=1-ye),n.clearDepth(ye),Me=ye)},reset:function(){G=!1,se=null,ce=null,Me=null,_e=!1}}}function s(){let G=!1,_e=null,se=null,ce=null,Me=null,ye=null,je=null,kt=null,$t=null;return{setTest:function(xt){G||(xt?te(n.STENCIL_TEST):q(n.STENCIL_TEST))},setMask:function(xt){_e!==xt&&!G&&(n.stencilMask(xt),_e=xt)},setFunc:function(xt,Rn,$n){(se!==xt||ce!==Rn||Me!==$n)&&(n.stencilFunc(xt,Rn,$n),se=xt,ce=Rn,Me=$n)},setOp:function(xt,Rn,$n){(ye!==xt||je!==Rn||kt!==$n)&&(n.stencilOp(xt,Rn,$n),ye=xt,je=Rn,kt=$n)},setLocked:function(xt){G=xt},setClear:function(xt){$t!==xt&&(n.clearStencil(xt),$t=xt)},reset:function(){G=!1,_e=null,se=null,ce=null,Me=null,ye=null,je=null,kt=null,$t=null}}}const o=new t,a=new i,r=new s,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,d=[],v=null,_=!1,g=null,p=null,w=null,x=null,y=null,C=null,A=null,T=new Xe(0,0,0),I=0,M=!1,b=null,L=null,F=null,O=null,$=null;const ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,re=0;const Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Q)[1]),ie=re>=1):Q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),ie=re>=2);let me=null,ve={};const Ae=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),Be=new Mt().fromArray(Ae),ne=new Mt().fromArray(Ve);function oe(G,_e,se,ce){const Me=new Uint8Array(4),ye=n.createTexture();n.bindTexture(G,ye),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<se;je++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(_e+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return ye}const W={};W[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),te(n.DEPTH_TEST),a.setFunc(Cs),ot(!1),st(hc),te(n.CULL_FACE),z(Si);function te(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function q(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function Z(G,_e){return f[G]!==_e?(n.bindFramebuffer(G,_e),f[G]=_e,G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_e),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function he(G,_e){let se=d,ce=!1;if(G){se=h.get(_e),se===void 0&&(se=[],h.set(_e,se));const Me=G.textures;if(se.length!==Me.length||se[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,je=Me.length;ye<je;ye++)se[ye]=n.COLOR_ATTACHMENT0+ye;se.length=Me.length,ce=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,ce=!0);ce&&n.drawBuffers(se)}function Pe(G){return v!==G?(n.useProgram(G),v=G,!0):!1}const Oe={[Vi]:n.FUNC_ADD,[Ah]:n.FUNC_SUBTRACT,[Ch]:n.FUNC_REVERSE_SUBTRACT};Oe[Rh]=n.MIN,Oe[Ph]=n.MAX;const pt={[Lh]:n.ZERO,[Ih]:n.ONE,[Dh]:n.SRC_COLOR,[Tr]:n.SRC_ALPHA,[Bh]:n.SRC_ALPHA_SATURATE,[Oh]:n.DST_COLOR,[Uh]:n.DST_ALPHA,[Nh]:n.ONE_MINUS_SRC_COLOR,[Er]:n.ONE_MINUS_SRC_ALPHA,[Fh]:n.ONE_MINUS_DST_COLOR,[kh]:n.ONE_MINUS_DST_ALPHA,[zh]:n.CONSTANT_COLOR,[Gh]:n.ONE_MINUS_CONSTANT_COLOR,[Vh]:n.CONSTANT_ALPHA,[Hh]:n.ONE_MINUS_CONSTANT_ALPHA};function z(G,_e,se,ce,Me,ye,je,kt,$t,xt){if(G===Si){_===!0&&(q(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),G!==Eh){if(G!==g||xt!==M){if((p!==Vi||y!==Vi)&&(n.blendEquation(n.FUNC_ADD),p=Vi,y=Vi),xt)switch(G){case qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFunc(n.ONE,n.ONE);break;case dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}w=null,x=null,C=null,A=null,T.set(0,0,0),I=0,g=G,M=xt}return}Me=Me||_e,ye=ye||se,je=je||ce,(_e!==p||Me!==y)&&(n.blendEquationSeparate(Oe[_e],Oe[Me]),p=_e,y=Me),(se!==w||ce!==x||ye!==C||je!==A)&&(n.blendFuncSeparate(pt[se],pt[ce],pt[ye],pt[je]),w=se,x=ce,C=ye,A=je),(kt.equals(T)===!1||$t!==I)&&(n.blendColor(kt.r,kt.g,kt.b,$t),T.copy(kt),I=$t),g=G,M=!1}function Ut(G,_e){G.side===lt?q(n.CULL_FACE):te(n.CULL_FACE);let se=G.side===fn;_e&&(se=!se),ot(se),G.blending===qi&&G.transparent===!1?z(Si):z(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),o.setMask(G.colorWrite);const ce=G.stencilWrite;r.setTest(ce),ce&&(r.setMask(G.stencilWriteMask),r.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),r.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ct(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):q(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(G){b!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),b=G)}function st(G){G!==Sh?(te(n.CULL_FACE),G!==L&&(G===hc?n.cullFace(n.BACK):G===Th?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):q(n.CULL_FACE),L=G}function We(G){G!==F&&(ie&&n.lineWidth(G),F=G)}function Ct(G,_e,se){G?(te(n.POLYGON_OFFSET_FILL),(O!==_e||$!==se)&&(n.polygonOffset(_e,se),O=_e,$=se)):q(n.POLYGON_OFFSET_FILL)}function He(G){G?te(n.SCISSOR_TEST):q(n.SCISSOR_TEST)}function D(G){G===void 0&&(G=n.TEXTURE0+ee-1),me!==G&&(n.activeTexture(G),me=G)}function E(G,_e,se){se===void 0&&(me===null?se=n.TEXTURE0+ee-1:se=me);let ce=ve[se];ce===void 0&&(ce={type:void 0,texture:void 0},ve[se]=ce),(ce.type!==G||ce.texture!==_e)&&(me!==se&&(n.activeTexture(se),me=se),n.bindTexture(G,_e||W[G]),ce.type=G,ce.texture=_e)}function K(){const G=ve[me];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ye(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(G){Be.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Be.copy(G))}function Re(G){ne.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ne.copy(G))}function ct(G,_e){let se=c.get(_e);se===void 0&&(se=new WeakMap,c.set(_e,se));let ce=se.get(G);ce===void 0&&(ce=n.getUniformBlockIndex(_e,G.name),se.set(G,ce))}function nt(G,_e){const ce=c.get(_e).get(G);l.get(_e)!==ce&&(n.uniformBlockBinding(_e,ce,G.__bindingPointIndex),l.set(_e,ce))}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},me=null,ve={},f={},h=new WeakMap,d=[],v=null,_=!1,g=null,p=null,w=null,x=null,y=null,C=null,A=null,T=new Xe(0,0,0),I=0,M=!1,b=null,L=null,F=null,O=null,$=null,Be.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:te,disable:q,bindFramebuffer:Z,drawBuffers:he,useProgram:Pe,setBlending:z,setMaterial:Ut,setFlipSided:ot,setCullFace:st,setLineWidth:We,setPolygonOffset:Ct,setScissorTest:He,activeTexture:D,bindTexture:E,unbindTexture:K,compressedTexImage2D:le,compressedTexImage3D:ue,texImage2D:Ce,texImage3D:Ye,updateUBOMapping:ct,uniformBlockBinding:nt,texStorage2D:ut,texStorage3D:de,texSubImage2D:ae,texSubImage3D:ze,compressedTexSubImage2D:we,compressedTexSubImage3D:Ee,scissor:qe,viewport:Re,reset:St}}function lf(n,e,t,i){const s=h1(i);switch(t){case Xf:return n*e;case qf:return n*e;case Zf:return n*e*2;case Cl:return n*e/s.components*s.byteLength;case Rl:return n*e/s.components*s.byteLength;case $f:return n*e*2/s.components*s.byteLength;case Pl:return n*e*2/s.components*s.byteLength;case Yf:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case Ll:return n*e*4/s.components*s.byteLength;case aa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fr:case zr:return Math.max(n,16)*Math.max(e,8)/4;case Or:case Br:return Math.max(n,8)*Math.max(e,8)/2;case Gr:case Vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xr:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yr:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qr:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zr:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $r:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kr:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jr:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jr:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qr:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fa:case sl:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kf:case al:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rl:case ll:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h1(n){switch(n){case ci:case Vf:return{byteLength:1,components:1};case mo:case Hf:case yo:return{byteLength:2,components:1};case El:case Al:return{byteLength:2,components:4};case $i:case Tl:case Wn:return{byteLength:4,components:1};case Wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function d1(n,e,t,i,s,o,a){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,E){return d?new OffscreenCanvas(D,E):wa("canvas")}function _(D,E,K){let le=1;const ue=He(D);if((ue.width>K||ue.height>K)&&(le=K/Math.max(ue.width,ue.height)),le<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ae=Math.floor(le*ue.width),ze=Math.floor(le*ue.height);f===void 0&&(f=v(ae,ze));const we=E?v(ae,ze):f;return we.width=ae,we.height=ze,we.getContext("2d").drawImage(D,0,0,ae,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ae+"x"+ze+")."),we}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(D,E,K,le,ue=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ae=E;if(E===n.RED&&(K===n.FLOAT&&(ae=n.R32F),K===n.HALF_FLOAT&&(ae=n.R16F),K===n.UNSIGNED_BYTE&&(ae=n.R8)),E===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.R8UI),K===n.UNSIGNED_SHORT&&(ae=n.R16UI),K===n.UNSIGNED_INT&&(ae=n.R32UI),K===n.BYTE&&(ae=n.R8I),K===n.SHORT&&(ae=n.R16I),K===n.INT&&(ae=n.R32I)),E===n.RG&&(K===n.FLOAT&&(ae=n.RG32F),K===n.HALF_FLOAT&&(ae=n.RG16F),K===n.UNSIGNED_BYTE&&(ae=n.RG8)),E===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RG8UI),K===n.UNSIGNED_SHORT&&(ae=n.RG16UI),K===n.UNSIGNED_INT&&(ae=n.RG32UI),K===n.BYTE&&(ae=n.RG8I),K===n.SHORT&&(ae=n.RG16I),K===n.INT&&(ae=n.RG32I)),E===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),K===n.UNSIGNED_INT&&(ae=n.RGB32UI),K===n.BYTE&&(ae=n.RGB8I),K===n.SHORT&&(ae=n.RGB16I),K===n.INT&&(ae=n.RGB32I)),E===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),K===n.UNSIGNED_INT&&(ae=n.RGBA32UI),K===n.BYTE&&(ae=n.RGBA8I),K===n.SHORT&&(ae=n.RGBA16I),K===n.INT&&(ae=n.RGBA32I)),E===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),E===n.RGBA){const ze=ue?Aa:ht.getTransfer(le);K===n.FLOAT&&(ae=n.RGBA32F),K===n.HALF_FLOAT&&(ae=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ae=ze===yt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function y(D,E){let K;return D?E===null||E===$i||E===Is?K=n.DEPTH24_STENCIL8:E===Wn?K=n.DEPTH32F_STENCIL8:E===mo&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$i||E===Is?K=n.DEPTH_COMPONENT24:E===Wn?K=n.DEPTH_COMPONENT32F:E===mo&&(K=n.DEPTH_COMPONENT16),K}function C(D,E){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==yn&&D.minFilter!==Hn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function A(D){const E=D.target;E.removeEventListener("dispose",A),I(E),E.isVideoTexture&&u.delete(E)}function T(D){const E=D.target;E.removeEventListener("dispose",T),b(E)}function I(D){const E=i.get(D);if(E.__webglInit===void 0)return;const K=D.source,le=h.get(K);if(le){const ue=le[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(D),Object.keys(le).length===0&&h.delete(K)}i.remove(D)}function M(D){const E=i.get(D);n.deleteTexture(E.__webglTexture);const K=D.source,le=h.get(K);delete le[E.__cacheKey],a.memory.textures--}function b(D){const E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let ue=0;ue<E.__webglFramebuffer[le].length;ue++)n.deleteFramebuffer(E.__webglFramebuffer[le][ue]);else n.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)n.deleteFramebuffer(E.__webglFramebuffer[le]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const K=D.textures;for(let le=0,ue=K.length;le<ue;le++){const ae=i.get(K[le]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(K[le])}i.remove(D)}let L=0;function F(){L=0}function O(){const D=L;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function $(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function ee(D,E){const K=i.get(D);if(D.isVideoTexture&&We(D),D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){const le=D.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(K,D,E);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+E)}function ie(D,E){const K=i.get(D);if(D.version>0&&K.__version!==D.version){ne(K,D,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+E)}function re(D,E){const K=i.get(D);if(D.version>0&&K.__version!==D.version){ne(K,D,E);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+E)}function Q(D,E){const K=i.get(D);if(D.version>0&&K.__version!==D.version){oe(K,D,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+E)}const me={[Ls]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[kr]:n.MIRRORED_REPEAT},ve={[yn]:n.NEAREST,[jh]:n.NEAREST_MIPMAP_NEAREST,[Co]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[Da]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},Ae={[nd]:n.NEVER,[ld]:n.ALWAYS,[id]:n.LESS,[jf]:n.LEQUAL,[sd]:n.EQUAL,[rd]:n.GEQUAL,[od]:n.GREATER,[ad]:n.NOTEQUAL};function Ve(D,E){if(E.type===Wn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Hn||E.magFilter===Da||E.magFilter===Co||E.magFilter===Yi||E.minFilter===Hn||E.minFilter===Da||E.minFilter===Co||E.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,me[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,me[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,me[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ve[E.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ve[E.minFilter]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Ae[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===yn||E.minFilter!==Co&&E.minFilter!==Yi||E.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Be(D,E){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",A));const le=E.source;let ue=h.get(le);ue===void 0&&(ue={},h.set(le,ue));const ae=$(E);if(ae!==D.__cacheKey){ue[ae]===void 0&&(ue[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ue[ae].usedTimes++;const ze=ue[D.__cacheKey];ze!==void 0&&(ue[D.__cacheKey].usedTimes--,ze.usedTimes===0&&M(E)),D.__cacheKey=ae,D.__webglTexture=ue[ae].texture}return K}function ne(D,E,K){let le=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=n.TEXTURE_3D);const ue=Be(D,E),ae=E.source;t.bindTexture(le,D.__webglTexture,n.TEXTURE0+K);const ze=i.get(ae);if(ae.version!==ze.__version||ue===!0){t.activeTexture(n.TEXTURE0+K);const we=ht.getPrimaries(ht.workingColorSpace),Ee=E.colorSpace===yi?null:ht.getPrimaries(E.colorSpace),ut=E.colorSpace===yi||we===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let de=_(E.image,!1,s.maxTextureSize);de=Ct(E,de);const Ce=o.convert(E.format,E.colorSpace),Ye=o.convert(E.type);let qe=x(E.internalFormat,Ce,Ye,E.colorSpace,E.isVideoTexture);Ve(le,E);let Re;const ct=E.mipmaps,nt=E.isVideoTexture!==!0,St=ze.__version===void 0||ue===!0,G=ae.dataReady,_e=C(E,de);if(E.isDepthTexture)qe=y(E.format===Ds,E.type),St&&(nt?t.texStorage2D(n.TEXTURE_2D,1,qe,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,qe,de.width,de.height,0,Ce,Ye,null));else if(E.isDataTexture)if(ct.length>0){nt&&St&&t.texStorage2D(n.TEXTURE_2D,_e,qe,ct[0].width,ct[0].height);for(let se=0,ce=ct.length;se<ce;se++)Re=ct[se],nt?G&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Re.width,Re.height,Ce,Ye,Re.data):t.texImage2D(n.TEXTURE_2D,se,qe,Re.width,Re.height,0,Ce,Ye,Re.data);E.generateMipmaps=!1}else nt?(St&&t.texStorage2D(n.TEXTURE_2D,_e,qe,de.width,de.height),G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,Ce,Ye,de.data)):t.texImage2D(n.TEXTURE_2D,0,qe,de.width,de.height,0,Ce,Ye,de.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){nt&&St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,qe,ct[0].width,ct[0].height,de.depth);for(let se=0,ce=ct.length;se<ce;se++)if(Re=ct[se],E.format!==kn)if(Ce!==null)if(nt){if(G)if(E.layerUpdates.size>0){const Me=lf(Re.width,Re.height,E.format,E.type);for(const ye of E.layerUpdates){const je=Re.data.subarray(ye*Me/Re.data.BYTES_PER_ELEMENT,(ye+1)*Me/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ye,Re.width,Re.height,1,Ce,je)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Re.width,Re.height,de.depth,Ce,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,qe,Re.width,Re.height,de.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?G&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Re.width,Re.height,de.depth,Ce,Ye,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,qe,Re.width,Re.height,de.depth,0,Ce,Ye,Re.data)}else{nt&&St&&t.texStorage2D(n.TEXTURE_2D,_e,qe,ct[0].width,ct[0].height);for(let se=0,ce=ct.length;se<ce;se++)Re=ct[se],E.format!==kn?Ce!==null?nt?G&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Re.width,Re.height,Ce,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,se,qe,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?G&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Re.width,Re.height,Ce,Ye,Re.data):t.texImage2D(n.TEXTURE_2D,se,qe,Re.width,Re.height,0,Ce,Ye,Re.data)}else if(E.isDataArrayTexture)if(nt){if(St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,qe,de.width,de.height,de.depth),G)if(E.layerUpdates.size>0){const se=lf(de.width,de.height,E.format,E.type);for(const ce of E.layerUpdates){const Me=de.data.subarray(ce*se/de.data.BYTES_PER_ELEMENT,(ce+1)*se/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,de.width,de.height,1,Ce,Ye,Me)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ce,Ye,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,qe,de.width,de.height,de.depth,0,Ce,Ye,de.data);else if(E.isData3DTexture)nt?(St&&t.texStorage3D(n.TEXTURE_3D,_e,qe,de.width,de.height,de.depth),G&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ce,Ye,de.data)):t.texImage3D(n.TEXTURE_3D,0,qe,de.width,de.height,de.depth,0,Ce,Ye,de.data);else if(E.isFramebufferTexture){if(St)if(nt)t.texStorage2D(n.TEXTURE_2D,_e,qe,de.width,de.height);else{let se=de.width,ce=de.height;for(let Me=0;Me<_e;Me++)t.texImage2D(n.TEXTURE_2D,Me,qe,se,ce,0,Ce,Ye,null),se>>=1,ce>>=1}}else if(ct.length>0){if(nt&&St){const se=He(ct[0]);t.texStorage2D(n.TEXTURE_2D,_e,qe,se.width,se.height)}for(let se=0,ce=ct.length;se<ce;se++)Re=ct[se],nt?G&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Ce,Ye,Re):t.texImage2D(n.TEXTURE_2D,se,qe,Ce,Ye,Re);E.generateMipmaps=!1}else if(nt){if(St){const se=He(de);t.texStorage2D(n.TEXTURE_2D,_e,qe,se.width,se.height)}G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Ye,de)}else t.texImage2D(n.TEXTURE_2D,0,qe,Ce,Ye,de);g(E)&&p(le),ze.__version=ae.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function oe(D,E,K){if(E.image.length!==6)return;const le=Be(D,E),ue=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+K);const ae=i.get(ue);if(ue.version!==ae.__version||le===!0){t.activeTexture(n.TEXTURE0+K);const ze=ht.getPrimaries(ht.workingColorSpace),we=E.colorSpace===yi?null:ht.getPrimaries(E.colorSpace),Ee=E.colorSpace===yi||ze===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const ut=E.isCompressedTexture||E.image[0].isCompressedTexture,de=E.image[0]&&E.image[0].isDataTexture,Ce=[];for(let ce=0;ce<6;ce++)!ut&&!de?Ce[ce]=_(E.image[ce],!0,s.maxCubemapSize):Ce[ce]=de?E.image[ce].image:E.image[ce],Ce[ce]=Ct(E,Ce[ce]);const Ye=Ce[0],qe=o.convert(E.format,E.colorSpace),Re=o.convert(E.type),ct=x(E.internalFormat,qe,Re,E.colorSpace),nt=E.isVideoTexture!==!0,St=ae.__version===void 0||le===!0,G=ue.dataReady;let _e=C(E,Ye);Ve(n.TEXTURE_CUBE_MAP,E);let se;if(ut){nt&&St&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,ct,Ye.width,Ye.height);for(let ce=0;ce<6;ce++){se=Ce[ce].mipmaps;for(let Me=0;Me<se.length;Me++){const ye=se[Me];E.format!==kn?qe!==null?nt?G&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,ye.width,ye.height,qe,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,ct,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,ye.width,ye.height,qe,Re,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,ct,ye.width,ye.height,0,qe,Re,ye.data)}}}else{if(se=E.mipmaps,nt&&St){se.length>0&&_e++;const ce=He(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,ct,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(de){nt?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ce[ce].width,Ce[ce].height,qe,Re,Ce[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ct,Ce[ce].width,Ce[ce].height,0,qe,Re,Ce[ce].data);for(let Me=0;Me<se.length;Me++){const je=se[Me].image[ce].image;nt?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,je.width,je.height,qe,Re,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,ct,je.width,je.height,0,qe,Re,je.data)}}else{nt?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,qe,Re,Ce[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ct,qe,Re,Ce[ce]);for(let Me=0;Me<se.length;Me++){const ye=se[Me];nt?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,qe,Re,ye.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,ct,qe,Re,ye.image[ce])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),ae.__version=ue.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function W(D,E,K,le,ue,ae){const ze=o.convert(K.format,K.colorSpace),we=o.convert(K.type),Ee=x(K.internalFormat,ze,we,K.colorSpace),ut=i.get(E),de=i.get(K);if(de.__renderTarget=E,!ut.__hasExternalTextures){const Ce=Math.max(1,E.width>>ae),Ye=Math.max(1,E.height>>ae);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,ae,Ee,Ce,Ye,E.depth,0,ze,we,null):t.texImage2D(ue,ae,Ee,Ce,Ye,0,ze,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),st(E)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ue,de.__webglTexture,0,ot(E)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ue,de.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(D,E,K){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){const le=E.depthTexture,ue=le&&le.isDepthTexture?le.type:null,ae=y(E.stencilBuffer,ue),ze=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=ot(E);st(E)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,ae,E.width,E.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,ae,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ae,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,D)}else{const le=E.textures;for(let ue=0;ue<le.length;ue++){const ae=le[ue],ze=o.convert(ae.format,ae.colorSpace),we=o.convert(ae.type),Ee=x(ae.internalFormat,ze,we,ae.colorSpace),ut=ot(E);K&&st(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,Ee,E.width,E.height):st(E)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,Ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function q(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=i.get(E.depthTexture);le.__renderTarget=E,(!le.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ee(E.depthTexture,0);const ue=le.__webglTexture,ae=ot(E);if(E.depthTexture.format===Ts)st(E)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(E.depthTexture.format===Ds)st(E)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Z(D){const E=i.get(D),K=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const le=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){const ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",ue)};le.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=le}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");q(E.__webglFramebuffer,D)}else if(K){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=n.createRenderbuffer(),te(E.__webglDepthbuffer[le],D,!1);else{const ue=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),te(E.__webglDepthbuffer,D,!1);else{const le=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(D,E,K){const le=i.get(D);E!==void 0&&W(le.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Z(D)}function Pe(D){const E=D.texture,K=i.get(D),le=i.get(E);D.addEventListener("dispose",T);const ue=D.textures,ae=D.isWebGLCubeRenderTarget===!0,ze=ue.length>1;if(ze||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=E.version,a.memory.textures++),ae){K.__webglFramebuffer=[];for(let we=0;we<6;we++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[we]=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)K.__webglFramebuffer[we][Ee]=n.createFramebuffer()}else K.__webglFramebuffer[we]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let we=0;we<E.mipmaps.length;we++)K.__webglFramebuffer[we]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(ze)for(let we=0,Ee=ue.length;we<Ee;we++){const ut=i.get(ue[we]);ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&st(D)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let we=0;we<ue.length;we++){const Ee=ue[we];K.__webglColorRenderbuffer[we]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[we]);const ut=o.convert(Ee.format,Ee.colorSpace),de=o.convert(Ee.type),Ce=x(Ee.internalFormat,ut,de,Ee.colorSpace,D.isXRRenderTarget===!0),Ye=ot(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Ce,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,K.__webglColorRenderbuffer[we])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),te(K.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,E);for(let we=0;we<6;we++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)W(K.__webglFramebuffer[we][Ee],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ee);else W(K.__webglFramebuffer[we],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);g(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let we=0,Ee=ue.length;we<Ee;we++){const ut=ue[we],de=i.get(ut);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),Ve(n.TEXTURE_2D,ut),W(K.__webglFramebuffer,D,ut,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,0),g(ut)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let we=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(we=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,le.__webglTexture),Ve(we,E),E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)W(K.__webglFramebuffer[Ee],D,E,n.COLOR_ATTACHMENT0,we,Ee);else W(K.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,we,0);g(E)&&p(we),t.unbindTexture()}D.depthBuffer&&Z(D)}function Oe(D){const E=D.textures;for(let K=0,le=E.length;K<le;K++){const ue=E[K];if(g(ue)){const ae=w(D),ze=i.get(ue).__webglTexture;t.bindTexture(ae,ze),p(ae),t.unbindTexture()}}}const pt=[],z=[];function Ut(D){if(D.samples>0){if(st(D)===!1){const E=D.textures,K=D.width,le=D.height;let ue=n.COLOR_BUFFER_BIT;const ae=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(D),we=E.length>1;if(we)for(let Ee=0;Ee<E.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ee=0;Ee<E.length;Ee++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),we){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Ee]);const ut=i.get(E[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,K,le,0,0,K,le,ue,n.NEAREST),l===!0&&(pt.length=0,z.length=0,pt.push(n.COLOR_ATTACHMENT0+Ee),D.depthBuffer&&D.resolveDepthBuffer===!1&&(pt.push(ae),z.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),we)for(let Ee=0;Ee<E.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Ee]);const ut=i.get(E[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,ut,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ot(D){return Math.min(s.maxSamples,D.samples)}function st(D){const E=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function We(D){const E=a.render.frame;u.get(D)!==E&&(u.set(D,E),D.update())}function Ct(D,E){const K=D.colorSpace,le=D.format,ue=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Fs&&K!==yi&&(ht.getTransfer(K)===yt?(le!==kn||ue!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),E}function He(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=ee,this.setTexture2DArray=ie,this.setTexture3D=re,this.setTextureCube=Q,this.rebindTextures=he,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=W,this.useMultisampledRTT=st}function p1(n,e){function t(i,s=yi){let o;const a=ht.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===El)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vf)return n.BYTE;if(i===Hf)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===Tl)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===yo)return n.HALF_FLOAT;if(i===Xf)return n.ALPHA;if(i===Yf)return n.RGB;if(i===kn)return n.RGBA;if(i===qf)return n.LUMINANCE;if(i===Zf)return n.LUMINANCE_ALPHA;if(i===Ts)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===Cl)return n.RED;if(i===Rl)return n.RED_INTEGER;if(i===$f)return n.RG;if(i===Pl)return n.RG_INTEGER;if(i===Ll)return n.RGBA_INTEGER;if(i===aa||i===ra||i===la||i===ca)if(a===yt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===aa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===aa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Or||i===Fr||i===Br||i===zr)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Or)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Br)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gr||i===Vr||i===Hr)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Gr||i===Vr)return a===yt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Hr)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wr||i===Xr||i===Yr||i===qr||i===Zr||i===$r||i===Kr||i===Jr||i===jr||i===Qr||i===el||i===tl||i===nl||i===il)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Wr)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xr)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yr)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qr)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zr)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$r)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kr)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jr)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jr)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qr)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tl)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return a===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fa||i===sl||i===ol)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===fa)return a===yt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kf||i===al||i===rl||i===ll)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===fa)return o.COMPRESSED_RED_RGTC1_EXT;if(i===al)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ll)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class m1 extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ie extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const g1={type:"move"};class lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&h>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(g1)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`;class x1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new nn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yn({vertexShader:v1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new rt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w1 extends Bs{constructor(e,t){super();const i=this;let s=null,o=1,a=null,r="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,v=null;const _=new x1,g=t.getContextAttributes();let p=null,w=null;const x=[],y=[],C=new xe;let A=null;const T=new wn;T.viewport=new Mt;const I=new wn;I.viewport=new Mt;const M=[T,I],b=new m1;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let oe=x[ne];return oe===void 0&&(oe=new lr,x[ne]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ne){let oe=x[ne];return oe===void 0&&(oe=new lr,x[ne]=oe),oe.getGripSpace()},this.getHand=function(ne){let oe=x[ne];return oe===void 0&&(oe=new lr,x[ne]=oe),oe.getHandSpace()};function O(ne){const oe=y.indexOf(ne.inputSource);if(oe===-1)return;const W=x[oe];W!==void 0&&(W.update(ne.inputSource,ne.frame,c||a),W.dispatchEvent({type:ne.type,data:ne.inputSource}))}function $(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ee);for(let ne=0;ne<x.length;ne++){const oe=y[ne];oe!==null&&(y[ne]=null,x[ne].disconnect(oe))}L=null,F=null,_.reset(),e.setRenderTarget(p),d=null,h=null,f=null,s=null,w=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ee),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){const oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Ki(d.framebufferWidth,d.framebufferHeight,{format:kn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,W=null,te=null;g.depth&&(te=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?Ds:Ts,W=g.stencil?Is:$i);const q={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:o};f=new XRWebGLBinding(s,t),h=f.createProjectionLayer(q),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Ki(h.textureWidth,h.textureHeight,{format:kn,type:ci,depthTexture:new uu(h.textureWidth,h.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(ne){for(let oe=0;oe<ne.removed.length;oe++){const W=ne.removed[oe],te=y.indexOf(W);te>=0&&(y[te]=null,x[te].disconnect(W))}for(let oe=0;oe<ne.added.length;oe++){const W=ne.added[oe];let te=y.indexOf(W);if(te===-1){for(let Z=0;Z<x.length;Z++)if(Z>=y.length){y.push(W),te=Z;break}else if(y[Z]===null){y[Z]=W,te=Z;break}if(te===-1)break}const q=x[te];q&&q.connect(W)}}const ie=new B,re=new B;function Q(ne,oe,W){ie.setFromMatrixPosition(oe.matrixWorld),re.setFromMatrixPosition(W.matrixWorld);const te=ie.distanceTo(re),q=oe.projectionMatrix.elements,Z=W.projectionMatrix.elements,he=q[14]/(q[10]-1),Pe=q[14]/(q[10]+1),Oe=(q[9]+1)/q[5],pt=(q[9]-1)/q[5],z=(q[8]-1)/q[0],Ut=(Z[8]+1)/Z[0],ot=he*z,st=he*Ut,We=te/(-z+Ut),Ct=We*-z;if(oe.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Ct),ne.translateZ(We),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),q[10]===-1)ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const He=he+We,D=Pe+We,E=ot-Ct,K=st+(te-Ct),le=Oe*Pe/D*He,ue=pt*Pe/D*He;ne.projectionMatrix.makePerspective(E,K,le,ue,He,D),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function me(ne,oe){oe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(oe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let oe=ne.near,W=ne.far;_.texture!==null&&(_.depthNear>0&&(oe=_.depthNear),_.depthFar>0&&(W=_.depthFar)),b.near=I.near=T.near=oe,b.far=I.far=T.far=W,(L!==b.near||F!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,F=b.far),T.layers.mask=ne.layers.mask|2,I.layers.mask=ne.layers.mask|4,b.layers.mask=T.layers.mask|I.layers.mask;const te=ne.parent,q=b.cameras;me(b,te);for(let Z=0;Z<q.length;Z++)me(q[Z],te);q.length===2?Q(b,T,I):b.projectionMatrix.copy(T.projectionMatrix),ve(ne,b,te)};function ve(ne,oe,W){W===null?ne.matrix.copy(oe.matrixWorld):(ne.matrix.copy(W.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(oe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=fl*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ne){l=ne,h!==null&&(h.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Ae=null;function Ve(ne,oe){if(u=oe.getViewerPose(c||a),v=oe,u!==null){const W=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let te=!1;W.length!==b.cameras.length&&(b.cameras.length=0,te=!0);for(let Z=0;Z<W.length;Z++){const he=W[Z];let Pe=null;if(d!==null)Pe=d.getViewport(he);else{const pt=f.getViewSubImage(h,he);Pe=pt.viewport,Z===0&&(e.setRenderTargetTextures(w,pt.colorTexture,h.ignoreDepthValues?void 0:pt.depthStencilTexture),e.setRenderTarget(w))}let Oe=M[Z];Oe===void 0&&(Oe=new wn,Oe.layers.enable(Z),Oe.viewport=new Mt,M[Z]=Oe),Oe.matrix.fromArray(he.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(he.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Z===0&&(b.matrix.copy(Oe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),te===!0&&b.cameras.push(Oe)}const q=s.enabledFeatures;if(q&&q.includes("depth-sensing")){const Z=f.getDepthInformation(W[0]);Z&&Z.isValid&&Z.texture&&_.init(e,Z,s.renderState)}}for(let W=0;W<x.length;W++){const te=y[W],q=x[W];te!==null&&q!==void 0&&q.update(te,oe,c||a)}Ae&&Ae(ne,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),v=null}const Be=new cu;Be.setAnimationLoop(Ve),this.setAnimationLoop=function(ne){Ae=ne},this.dispose=function(){}}}const Fi=new Xn,y1=new _t;function b1(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,au(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),f(g,p)):p.isMeshPhongMaterial?(o(g,p),u(g,p)):p.isMeshStandardMaterial?(o(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(o(g,p),v(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),_(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&r(g,p)):p.isPointsMaterial?l(g,p,w,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=e.get(p),x=w.envMap,y=w.envMapRotation;x&&(g.envMap.value=x,Fi.copy(y),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),g.envMapRotation.value.setFromMatrix4(y1.makeRotationFromEuler(Fi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function r(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function M1(n,e,t,i){let s={},o={},a=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const y=x.program;i.uniformBlockBinding(w,y)}function c(w,x){let y=s[w.id];y===void 0&&(v(w),y=u(w),s[w.id]=y,w.addEventListener("dispose",g));const C=x.program;i.updateUBOMapping(w,C);const A=e.render.frame;o[w.id]!==A&&(h(w),o[w.id]=A)}function u(w){const x=f();w.__bindingPointIndex=x;const y=n.createBuffer(),C=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function f(){for(let w=0;w<r;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const x=s[w.id],y=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,T=y.length;A<T;A++){const I=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,b=I.length;M<b;M++){const L=I[M];if(d(L,A,M,C)===!0){const F=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let $=0;for(let ee=0;ee<O.length;ee++){const ie=O[ee],re=_(ie);typeof ie=="number"||typeof ie=="boolean"?(L.__data[0]=ie,n.bufferSubData(n.UNIFORM_BUFFER,F+$,L.__data)):ie.isMatrix3?(L.__data[0]=ie.elements[0],L.__data[1]=ie.elements[1],L.__data[2]=ie.elements[2],L.__data[3]=0,L.__data[4]=ie.elements[3],L.__data[5]=ie.elements[4],L.__data[6]=ie.elements[5],L.__data[7]=0,L.__data[8]=ie.elements[6],L.__data[9]=ie.elements[7],L.__data[10]=ie.elements[8],L.__data[11]=0):(ie.toArray(L.__data,$),$+=re.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,x,y,C){const A=w.value,T=x+"_"+y;if(C[T]===void 0)return typeof A=="number"||typeof A=="boolean"?C[T]=A:C[T]=A.clone(),!0;{const I=C[T];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return C[T]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function v(w){const x=w.uniforms;let y=0;const C=16;for(let T=0,I=x.length;T<I;T++){const M=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,L=M.length;b<L;b++){const F=M[b],O=Array.isArray(F.value)?F.value:[F.value];for(let $=0,ee=O.length;$<ee;$++){const ie=O[$],re=_(ie),Q=y%C,me=Q%re.boundary,ve=Q+me;y+=me,ve!==0&&C-ve<re.storage&&(y+=C-ve),F.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=re.storage}}}const A=y%C;return A>0&&(y+=C-A),w.__size=y,w.__cache={},this}function _(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function g(w){const x=w.target;x.removeEventListener("dispose",g);const y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function p(){for(const w in s)n.deleteBuffer(s[w]);a=[],s={},o={}}return{bind:l,update:c,dispose:p}}class S1{constructor(e={}){const{canvas:t=ud(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const v=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const w=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=Ei,this.toneMappingExposure=1;const y=this;let C=!1,A=0,T=0,I=null,M=-1,b=null;const L=new Mt,F=new Mt;let O=null;const $=new Xe(0);let ee=0,ie=t.width,re=t.height,Q=1,me=null,ve=null;const Ae=new Mt(0,0,ie,re),Ve=new Mt(0,0,ie,re);let Be=!1;const ne=new Il;let oe=!1,W=!1;const te=new _t,q=new _t,Z=new B,he=new Mt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function pt(){return I===null?Q:1}let z=i;function Ut(R,V){return t.getContext(R,V)}try{const R={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sl}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ye,!1),z===null){const V="webgl2";if(z=Ut(V,R),z===null)throw Ut(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ot,st,We,Ct,He,D,E,K,le,ue,ae,ze,we,Ee,ut,de,Ce,Ye,qe,Re,ct,nt,St,G;function _e(){ot=new Rm(z),ot.init(),nt=new p1(z,ot),st=new Mm(z,ot,e,nt),We=new u1(z,ot),st.reverseDepthBuffer&&h&&We.buffers.depth.setReversed(!0),Ct=new Im(z),He=new Kg,D=new d1(z,ot,We,He,st,nt,Ct),E=new Tm(y),K=new Cm(y),le=new Bd(z),St=new ym(z,le),ue=new Pm(z,le,Ct,St),ae=new Nm(z,ue,le,Ct),qe=new Dm(z,st,D),de=new Sm(He),ze=new $g(y,E,K,ot,st,St,de),we=new b1(y,He),Ee=new jg,ut=new s1(ot),Ye=new wm(y,E,K,We,ae,d,l),Ce=new c1(y,ae,st),G=new M1(z,Ct,st,We),Re=new bm(z,ot,Ct),ct=new Lm(z,ot,Ct),Ct.programs=ze.programs,y.capabilities=st,y.extensions=ot,y.properties=He,y.renderLists=Ee,y.shadowMap=Ce,y.state=We,y.info=Ct}_e();const se=new w1(y,z);this.xr=se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(ie,re,!1))},this.getSize=function(R){return R.set(ie,re)},this.setSize=function(R,V,J=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=R,re=V,t.width=Math.floor(R*Q),t.height=Math.floor(V*Q),J===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(ie*Q,re*Q).floor()},this.setDrawingBufferSize=function(R,V,J){ie=R,re=V,Q=J,t.width=Math.floor(R*J),t.height=Math.floor(V*J),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Ae)},this.setViewport=function(R,V,J,j){R.isVector4?Ae.set(R.x,R.y,R.z,R.w):Ae.set(R,V,J,j),We.viewport(L.copy(Ae).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(Ve)},this.setScissor=function(R,V,J,j){R.isVector4?Ve.set(R.x,R.y,R.z,R.w):Ve.set(R,V,J,j),We.scissor(F.copy(Ve).multiplyScalar(Q).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(R){We.setScissorTest(Be=R)},this.setOpaqueSort=function(R){me=R},this.setTransparentSort=function(R){ve=R},this.getClearColor=function(R){return R.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(R=!0,V=!0,J=!0){let j=0;if(R){let H=!1;if(I!==null){const pe=I.texture.format;H=pe===Ll||pe===Pl||pe===Rl}if(H){const pe=I.texture.type,be=pe===ci||pe===$i||pe===mo||pe===Is||pe===El||pe===Al,De=Ye.getClearColor(),Ne=Ye.getClearAlpha(),Ze=De.r,Qe=De.g,Ue=De.b;be?(v[0]=Ze,v[1]=Qe,v[2]=Ue,v[3]=Ne,z.clearBufferuiv(z.COLOR,0,v)):(_[0]=Ze,_[1]=Qe,_[2]=Ue,_[3]=Ne,z.clearBufferiv(z.COLOR,0,_))}else j|=z.COLOR_BUFFER_BIT}V&&(j|=z.DEPTH_BUFFER_BIT),J&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ee.dispose(),ut.dispose(),He.dispose(),E.dispose(),K.dispose(),ae.dispose(),St.dispose(),G.dispose(),ze.dispose(),se.dispose(),se.removeEventListener("sessionstart",sc),se.removeEventListener("sessionend",oc),Ii.stop()};function ce(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const R=Ct.autoReset,V=Ce.enabled,J=Ce.autoUpdate,j=Ce.needsUpdate,H=Ce.type;_e(),Ct.autoReset=R,Ce.enabled=V,Ce.autoUpdate=J,Ce.needsUpdate=j,Ce.type=H}function ye(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function je(R){const V=R.target;V.removeEventListener("dispose",je),kt(V)}function kt(R){$t(R),He.remove(R)}function $t(R){const V=He.get(R).programs;V!==void 0&&(V.forEach(function(J){ze.releaseProgram(J)}),R.isShaderMaterial&&ze.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,J,j,H,pe){V===null&&(V=Pe);const be=H.isMesh&&H.matrixWorld.determinant()<0,De=yh(R,V,J,j,H);We.setMaterial(j,be);let Ne=J.index,Ze=1;if(j.wireframe===!0){if(Ne=ue.getWireframeAttribute(J),Ne===void 0)return;Ze=2}const Qe=J.drawRange,Ue=J.attributes.position;let dt=Qe.start*Ze,Tt=(Qe.start+Qe.count)*Ze;pe!==null&&(dt=Math.max(dt,pe.start*Ze),Tt=Math.min(Tt,(pe.start+pe.count)*Ze)),Ne!==null?(dt=Math.max(dt,0),Tt=Math.min(Tt,Ne.count)):Ue!=null&&(dt=Math.max(dt,0),Tt=Math.min(Tt,Ue.count));const Rt=Tt-dt;if(Rt<0||Rt===1/0)return;St.setup(H,j,De,J,Ne);let dn,mt=Re;if(Ne!==null&&(dn=le.get(Ne),mt=ct,mt.setIndex(dn)),H.isMesh)j.wireframe===!0?(We.setLineWidth(j.wireframeLinewidth*pt()),mt.setMode(z.LINES)):mt.setMode(z.TRIANGLES);else if(H.isLine){let Ge=j.linewidth;Ge===void 0&&(Ge=1),We.setLineWidth(Ge*pt()),H.isLineSegments?mt.setMode(z.LINES):H.isLineLoop?mt.setMode(z.LINE_LOOP):mt.setMode(z.LINE_STRIP)}else H.isPoints?mt.setMode(z.POINTS):H.isSprite&&mt.setMode(z.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)mt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ge=H._multiDrawStarts,Kn=H._multiDrawCounts,gt=H._multiDrawCount,Pn=Ne?le.get(Ne).bytesPerElement:1,es=He.get(j).currentProgram.getUniforms();for(let gn=0;gn<gt;gn++)es.setValue(z,"_gl_DrawID",gn),mt.render(Ge[gn]/Pn,Kn[gn])}else if(H.isInstancedMesh)mt.renderInstances(dt,Rt,H.count);else if(J.isInstancedBufferGeometry){const Ge=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Kn=Math.min(J.instanceCount,Ge);mt.renderInstances(dt,Rt,Kn)}else mt.render(dt,Rt)};function xt(R,V,J){R.transparent===!0&&R.side===lt&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,Ao(R,V,J),R.side=Fn,R.needsUpdate=!0,Ao(R,V,J),R.side=lt):Ao(R,V,J)}this.compile=function(R,V,J=null){J===null&&(J=R),p=ut.get(J),p.init(V),x.push(p),J.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==J&&R.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const j=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const pe=H.material;if(pe)if(Array.isArray(pe))for(let be=0;be<pe.length;be++){const De=pe[be];xt(De,J,H),j.add(De)}else xt(pe,J,H),j.add(pe)}),x.pop(),p=null,j},this.compileAsync=function(R,V,J=null){const j=this.compile(R,V,J);return new Promise(H=>{function pe(){if(j.forEach(function(be){He.get(be).currentProgram.isReady()&&j.delete(be)}),j.size===0){H(R);return}setTimeout(pe,10)}ot.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Rn=null;function $n(R){Rn&&Rn(R)}function sc(){Ii.stop()}function oc(){Ii.start()}const Ii=new cu;Ii.setAnimationLoop($n),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(R){Rn=R,se.setAnimationLoop(R),R===null?Ii.stop():Ii.start()},se.addEventListener("sessionstart",sc),se.addEventListener("sessionend",oc),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(V),V=se.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,V,I),p=ut.get(R,x.length),p.init(V),x.push(p),q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ne.setFromProjectionMatrix(q),W=this.localClippingEnabled,oe=de.init(this.clippingPlanes,W),g=Ee.get(R,w.length),g.init(),w.push(g),se.enabled===!0&&se.isPresenting===!0){const pe=y.xr.getDepthSensingMesh();pe!==null&&Ia(pe,V,-1/0,y.sortObjects)}Ia(R,V,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(me,ve),Oe=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Oe&&Ye.addToRenderList(g,R),this.info.render.frame++,oe===!0&&de.beginShadows();const J=p.state.shadowsArray;Ce.render(J,R,V),oe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,H=g.transmissive;if(p.setupLights(),V.isArrayCamera){const pe=V.cameras;if(H.length>0)for(let be=0,De=pe.length;be<De;be++){const Ne=pe[be];rc(j,H,R,Ne)}Oe&&Ye.render(R);for(let be=0,De=pe.length;be<De;be++){const Ne=pe[be];ac(g,R,Ne,Ne.viewport)}}else H.length>0&&rc(j,H,R,V),Oe&&Ye.render(R),ac(g,R,V);I!==null&&(D.updateMultisampleRenderTarget(I),D.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(y,R,V),St.resetDefaultState(),M=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],oe===!0&&de.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Ia(R,V,J,j){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ne.intersectsSprite(R)){j&&he.setFromMatrixPosition(R.matrixWorld).applyMatrix4(q);const be=ae.update(R),De=R.material;De.visible&&g.push(R,be,De,J,he.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ne.intersectsObject(R))){const be=ae.update(R),De=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),he.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),he.copy(be.boundingSphere.center)),he.applyMatrix4(R.matrixWorld).applyMatrix4(q)),Array.isArray(De)){const Ne=be.groups;for(let Ze=0,Qe=Ne.length;Ze<Qe;Ze++){const Ue=Ne[Ze],dt=De[Ue.materialIndex];dt&&dt.visible&&g.push(R,be,dt,J,he.z,Ue)}}else De.visible&&g.push(R,be,De,J,he.z,null)}}const pe=R.children;for(let be=0,De=pe.length;be<De;be++)Ia(pe[be],V,J,j)}function ac(R,V,J,j){const H=R.opaque,pe=R.transmissive,be=R.transparent;p.setupLightsView(J),oe===!0&&de.setGlobalState(y.clippingPlanes,J),j&&We.viewport(L.copy(j)),H.length>0&&Eo(H,V,J),pe.length>0&&Eo(pe,V,J),be.length>0&&Eo(be,V,J),We.buffers.depth.setTest(!0),We.buffers.depth.setMask(!0),We.buffers.color.setMask(!0),We.setPolygonOffset(!1)}function rc(R,V,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Ki(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?yo:ci,minFilter:Yi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const pe=p.state.transmissionRenderTarget[j.id],be=j.viewport||L;pe.setSize(be.z,be.w);const De=y.getRenderTarget();y.setRenderTarget(pe),y.getClearColor($),ee=y.getClearAlpha(),ee<1&&y.setClearColor(16777215,.5),y.clear(),Oe&&Ye.render(J);const Ne=y.toneMapping;y.toneMapping=Ei;const Ze=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),oe===!0&&de.setGlobalState(y.clippingPlanes,j),Eo(R,J,j),D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ue=0,dt=V.length;Ue<dt;Ue++){const Tt=V[Ue],Rt=Tt.object,dn=Tt.geometry,mt=Tt.material,Ge=Tt.group;if(mt.side===lt&&Rt.layers.test(j.layers)){const Kn=mt.side;mt.side=fn,mt.needsUpdate=!0,lc(Rt,J,j,dn,mt,Ge),mt.side=Kn,mt.needsUpdate=!0,Qe=!0}}Qe===!0&&(D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe))}y.setRenderTarget(De),y.setClearColor($,ee),Ze!==void 0&&(j.viewport=Ze),y.toneMapping=Ne}function Eo(R,V,J){const j=V.isScene===!0?V.overrideMaterial:null;for(let H=0,pe=R.length;H<pe;H++){const be=R[H],De=be.object,Ne=be.geometry,Ze=j===null?be.material:j,Qe=be.group;De.layers.test(J.layers)&&lc(De,V,J,Ne,Ze,Qe)}}function lc(R,V,J,j,H,pe){R.onBeforeRender(y,V,J,j,H,pe),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(y,V,J,j,R,pe),H.transparent===!0&&H.side===lt&&H.forceSinglePass===!1?(H.side=fn,H.needsUpdate=!0,y.renderBufferDirect(J,V,j,H,R,pe),H.side=Fn,H.needsUpdate=!0,y.renderBufferDirect(J,V,j,H,R,pe),H.side=lt):y.renderBufferDirect(J,V,j,H,R,pe),R.onAfterRender(y,V,J,j,H,pe)}function Ao(R,V,J){V.isScene!==!0&&(V=Pe);const j=He.get(R),H=p.state.lights,pe=p.state.shadowsArray,be=H.state.version,De=ze.getParameters(R,H.state,pe,V,J),Ne=ze.getProgramCacheKey(De);let Ze=j.programs;j.environment=R.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(R.isMeshStandardMaterial?K:E).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",je),Ze=new Map,j.programs=Ze);let Qe=Ze.get(Ne);if(Qe!==void 0){if(j.currentProgram===Qe&&j.lightsStateVersion===be)return fc(R,De),Qe}else De.uniforms=ze.getUniforms(R),R.onBeforeCompile(De,y),Qe=ze.acquireProgram(De,Ne),Ze.set(Ne,Qe),j.uniforms=De.uniforms;const Ue=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ue.clippingPlanes=de.uniform),fc(R,De),j.needsLights=Mh(R),j.lightsStateVersion=be,j.needsLights&&(Ue.ambientLightColor.value=H.state.ambient,Ue.lightProbe.value=H.state.probe,Ue.directionalLights.value=H.state.directional,Ue.directionalLightShadows.value=H.state.directionalShadow,Ue.spotLights.value=H.state.spot,Ue.spotLightShadows.value=H.state.spotShadow,Ue.rectAreaLights.value=H.state.rectArea,Ue.ltc_1.value=H.state.rectAreaLTC1,Ue.ltc_2.value=H.state.rectAreaLTC2,Ue.pointLights.value=H.state.point,Ue.pointLightShadows.value=H.state.pointShadow,Ue.hemisphereLights.value=H.state.hemi,Ue.directionalShadowMap.value=H.state.directionalShadowMap,Ue.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ue.spotShadowMap.value=H.state.spotShadowMap,Ue.spotLightMatrix.value=H.state.spotLightMatrix,Ue.spotLightMap.value=H.state.spotLightMap,Ue.pointShadowMap.value=H.state.pointShadowMap,Ue.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=Qe,j.uniformsList=null,Qe}function cc(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=ua.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function fc(R,V){const J=He.get(R);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function yh(R,V,J,j,H){V.isScene!==!0&&(V=Pe),D.resetTextureUnits();const pe=V.fog,be=j.isMeshStandardMaterial?V.environment:null,De=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Fs,Ne=(j.isMeshStandardMaterial?K:E).get(j.envMap||be),Ze=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qe=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ue=!!J.morphAttributes.position,dt=!!J.morphAttributes.normal,Tt=!!J.morphAttributes.color;let Rt=Ei;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Rt=y.toneMapping);const dn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,mt=dn!==void 0?dn.length:0,Ge=He.get(j),Kn=p.state.lights;if(oe===!0&&(W===!0||R!==b)){const Mn=R===b&&j.id===M;de.setState(j,R,Mn)}let gt=!1;j.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Kn.state.version||Ge.outputColorSpace!==De||H.isBatchedMesh&&Ge.batching===!1||!H.isBatchedMesh&&Ge.batching===!0||H.isBatchedMesh&&Ge.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ge.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ge.instancing===!1||!H.isInstancedMesh&&Ge.instancing===!0||H.isSkinnedMesh&&Ge.skinning===!1||!H.isSkinnedMesh&&Ge.skinning===!0||H.isInstancedMesh&&Ge.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ge.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ge.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ge.instancingMorph===!1&&H.morphTexture!==null||Ge.envMap!==Ne||j.fog===!0&&Ge.fog!==pe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==de.numPlanes||Ge.numIntersection!==de.numIntersection)||Ge.vertexAlphas!==Ze||Ge.vertexTangents!==Qe||Ge.morphTargets!==Ue||Ge.morphNormals!==dt||Ge.morphColors!==Tt||Ge.toneMapping!==Rt||Ge.morphTargetsCount!==mt)&&(gt=!0):(gt=!0,Ge.__version=j.version);let Pn=Ge.currentProgram;gt===!0&&(Pn=Ao(j,V,H));let es=!1,gn=!1,Hs=!1;const Pt=Pn.getUniforms(),zn=Ge.uniforms;if(We.useProgram(Pn.program)&&(es=!0,gn=!0,Hs=!0),j.id!==M&&(M=j.id,gn=!0),es||b!==R){We.buffers.depth.getReversed()?(te.copy(R.projectionMatrix),dd(te),pd(te),Pt.setValue(z,"projectionMatrix",te)):Pt.setValue(z,"projectionMatrix",R.projectionMatrix),Pt.setValue(z,"viewMatrix",R.matrixWorldInverse);const ui=Pt.map.cameraPosition;ui!==void 0&&ui.setValue(z,Z.setFromMatrixPosition(R.matrixWorld)),st.logarithmicDepthBuffer&&Pt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Pt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,gn=!0,Hs=!0)}if(H.isSkinnedMesh){Pt.setOptional(z,H,"bindMatrix"),Pt.setOptional(z,H,"bindMatrixInverse");const Mn=H.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Pt.setValue(z,"boneTexture",Mn.boneTexture,D))}H.isBatchedMesh&&(Pt.setOptional(z,H,"batchingTexture"),Pt.setValue(z,"batchingTexture",H._matricesTexture,D),Pt.setOptional(z,H,"batchingIdTexture"),Pt.setValue(z,"batchingIdTexture",H._indirectTexture,D),Pt.setOptional(z,H,"batchingColorTexture"),H._colorsTexture!==null&&Pt.setValue(z,"batchingColorTexture",H._colorsTexture,D));const Ws=J.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0)&&qe.update(H,J,Pn),(gn||Ge.receiveShadow!==H.receiveShadow)&&(Ge.receiveShadow=H.receiveShadow,Pt.setValue(z,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(zn.envMap.value=Ne,zn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(zn.envMapIntensity.value=V.environmentIntensity),gn&&(Pt.setValue(z,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&bh(zn,Hs),pe&&j.fog===!0&&we.refreshFogUniforms(zn,pe),we.refreshMaterialUniforms(zn,j,Q,re,p.state.transmissionRenderTarget[R.id]),ua.upload(z,cc(Ge),zn,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ua.upload(z,cc(Ge),zn,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Pt.setValue(z,"center",H.center),Pt.setValue(z,"modelViewMatrix",H.modelViewMatrix),Pt.setValue(z,"normalMatrix",H.normalMatrix),Pt.setValue(z,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Mn=j.uniformsGroups;for(let ui=0,hi=Mn.length;ui<hi;ui++){const uc=Mn[ui];G.update(uc,Pn),G.bind(uc,Pn)}}return Pn}function bh(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Mh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,V,J){He.get(R.texture).__webglTexture=V,He.get(R.depthTexture).__webglTexture=J;const j=He.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const J=He.get(R);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,J=0){I=R,A=V,T=J;let j=!0,H=null,pe=!1,be=!1;if(R){const Ne=He.get(R);if(Ne.__useDefaultFramebuffer!==void 0)We.bindFramebuffer(z.FRAMEBUFFER,null),j=!1;else if(Ne.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(Ne.__hasExternalTextures)D.rebindTextures(R,He.get(R.texture).__webglTexture,He.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ue=R.depthTexture;if(Ne.__boundDepthTexture!==Ue){if(Ue!==null&&He.has(Ue)&&(R.width!==Ue.image.width||R.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const Ze=R.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(be=!0);const Qe=He.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[V])?H=Qe[V][J]:H=Qe[V],pe=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?H=He.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?H=Qe[J]:H=Qe,L.copy(R.viewport),F.copy(R.scissor),O=R.scissorTest}else L.copy(Ae).multiplyScalar(Q).floor(),F.copy(Ve).multiplyScalar(Q).floor(),O=Be;if(We.bindFramebuffer(z.FRAMEBUFFER,H)&&j&&We.drawBuffers(R,H),We.viewport(L),We.scissor(F),We.setScissorTest(O),pe){const Ne=He.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ne.__webglTexture,J)}else if(be){const Ne=He.get(R.texture),Ze=V||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.__webglTexture,J||0,Ze)}M=-1},this.readRenderTargetPixels=function(R,V,J,j,H,pe,be){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(De=De[be]),De){We.bindFramebuffer(z.FRAMEBUFFER,De);try{const Ne=R.texture,Ze=Ne.format,Qe=Ne.type;if(!st.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-j&&J>=0&&J<=R.height-H&&z.readPixels(V,J,j,H,nt.convert(Ze),nt.convert(Qe),pe)}finally{const Ne=I!==null?He.get(I).__webglFramebuffer:null;We.bindFramebuffer(z.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(R,V,J,j,H,pe,be){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(De=De[be]),De){const Ne=R.texture,Ze=Ne.format,Qe=Ne.type;if(!st.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-j&&J>=0&&J<=R.height-H){We.bindFramebuffer(z.FRAMEBUFFER,De);const Ue=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ue),z.bufferData(z.PIXEL_PACK_BUFFER,pe.byteLength,z.STREAM_READ),z.readPixels(V,J,j,H,nt.convert(Ze),nt.convert(Qe),0);const dt=I!==null?He.get(I).__webglFramebuffer:null;We.bindFramebuffer(z.FRAMEBUFFER,dt);const Tt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await hd(z,Tt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ue),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pe),z.deleteBuffer(Ue),z.deleteSync(Tt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,J=0){R.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);const j=Math.pow(2,-J),H=Math.floor(R.image.width*j),pe=Math.floor(R.image.height*j),be=V!==null?V.x:0,De=V!==null?V.y:0;D.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,be,De,H,pe),We.unbindTexture()},this.copyTextureToTexture=function(R,V,J=null,j=null,H=0){R.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],V=arguments[2],H=arguments[3]||0,J=null);let pe,be,De,Ne,Ze,Qe,Ue,dt,Tt;const Rt=R.isCompressedTexture?R.mipmaps[H]:R.image;J!==null?(pe=J.max.x-J.min.x,be=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,Ne=J.min.x,Ze=J.min.y,Qe=J.isBox3?J.min.z:0):(pe=Rt.width,be=Rt.height,De=Rt.depth||1,Ne=0,Ze=0,Qe=0),j!==null?(Ue=j.x,dt=j.y,Tt=j.z):(Ue=0,dt=0,Tt=0);const dn=nt.convert(V.format),mt=nt.convert(V.type);let Ge;V.isData3DTexture?(D.setTexture3D(V,0),Ge=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(D.setTexture2DArray(V,0),Ge=z.TEXTURE_2D_ARRAY):(D.setTexture2D(V,0),Ge=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);const Kn=z.getParameter(z.UNPACK_ROW_LENGTH),gt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Pn=z.getParameter(z.UNPACK_SKIP_PIXELS),es=z.getParameter(z.UNPACK_SKIP_ROWS),gn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Rt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ne),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ze),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Qe);const Hs=R.isDataArrayTexture||R.isData3DTexture,Pt=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const zn=He.get(R),Ws=He.get(V),Mn=He.get(zn.__renderTarget),ui=He.get(Ws.__renderTarget);We.bindFramebuffer(z.READ_FRAMEBUFFER,Mn.__webglFramebuffer),We.bindFramebuffer(z.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let hi=0;hi<De;hi++)Hs&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(R).__webglTexture,H,Qe+hi),R.isDepthTexture?(Pt&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(V).__webglTexture,H,Tt+hi),z.blitFramebuffer(Ne,Ze,pe,be,Ue,dt,pe,be,z.DEPTH_BUFFER_BIT,z.NEAREST)):Pt?z.copyTexSubImage3D(Ge,H,Ue,dt,Tt+hi,Ne,Ze,pe,be):z.copyTexSubImage2D(Ge,H,Ue,dt,Tt+hi,Ne,Ze,pe,be);We.bindFramebuffer(z.READ_FRAMEBUFFER,null),We.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Pt?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ge,H,Ue,dt,Tt,pe,be,De,dn,mt,Rt.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Ge,H,Ue,dt,Tt,pe,be,De,dn,Rt.data):z.texSubImage3D(Ge,H,Ue,dt,Tt,pe,be,De,dn,mt,Rt):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,H,Ue,dt,pe,be,dn,mt,Rt.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,H,Ue,dt,Rt.width,Rt.height,dn,Rt.data):z.texSubImage2D(z.TEXTURE_2D,H,Ue,dt,pe,be,dn,mt,Rt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Kn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Pn),z.pixelStorei(z.UNPACK_SKIP_ROWS,es),z.pixelStorei(z.UNPACK_SKIP_IMAGES,gn),H===0&&V.generateMipmaps&&z.generateMipmap(Ge),We.unbindTexture()},this.copyTextureToTexture3D=function(R,V,J=null,j=null,H=0){return R.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,R=arguments[2],V=arguments[3],H=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,J,j,H)},this.initRenderTarget=function(R){He.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),We.unbindTexture()},this.resetState=function(){A=0,T=0,I=null,We.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}class Nl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=i}clone(){return new Nl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class T1 extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class E1{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cl,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new B;class ya{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Vn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),o=bt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ya(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Us extends Gs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ms;const $s=new B,gs=new B,vs=new B,_s=new xe,Ks=new xe,gu=new _t,$o=new B,Js=new B,Ko=new B,cf=new xe,cr=new xe,ff=new xe;class go extends Ot{constructor(e=new Us){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new Ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new E1(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new ya(i,3,0,!1)),ms.setAttribute("uv",new ya(i,2,3,!1))}this.geometry=ms,this.material=e,this.center=new xe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),gu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-vs.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const a=this.center;Jo($o.set(-.5,-.5,0),vs,a,gs,s,o),Jo(Js.set(.5,-.5,0),vs,a,gs,s,o),Jo(Ko.set(.5,.5,0),vs,a,gs,s,o),cf.set(0,0),cr.set(1,0),ff.set(1,1);let r=e.ray.intersectTriangle($o,Js,Ko,!1,$s);if(r===null&&(Jo(Js.set(-.5,.5,0),vs,a,gs,s,o),cr.set(0,1),r=e.ray.intersectTriangle($o,Ko,Js,!1,$s),r===null))return;const l=e.ray.origin.distanceTo($s);l<e.near||l>e.far||t.push({distance:l,point:$s.clone(),uv:En.getInterpolation($s,$o,Js,Ko,cf,cr,ff,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Jo(n,e,t,i,s,o){_s.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ks.x=o*_s.x-s*_s.y,Ks.y=s*_s.x+o*_s.y):Ks.copy(_s),n.copy(e),n.x+=Ks.x,n.y+=Ks.y,n.applyMatrix4(gu)}class A1 extends nn{constructor(e=null,t=1,i=1,s,o,a,r,l,c=yn,u=yn,f,h){super(null,a,r,l,c,u,s,o,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class uf extends sn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const xs=new _t,hf=new _t,jo=[],df=new ji,C1=new _t,js=new Y,Qs=new bo;class Ra extends Y{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new uf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,C1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),df.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(df)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),Qs.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=e*o+1;for(let r=0;r<i.length;r++)i[r]=s[a+r]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(i),e.ray.intersectsSphere(Qs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,xs),hf.multiplyMatrices(i,xs),js.matrixWorld=hf,js.raycast(e,jo);for(let a=0,r=jo.length;a<r;a++){const l=jo[a];l.instanceId=o,l.object=this,t.push(l)}jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new uf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new A1(new Float32Array(s*this.count),s,this.count,Cl,Wn));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=s*e;o[l]=r,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class R1 extends nn{constructor(e,t,i,s,o,a,r,l,c){super(e,t,i,s,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const o=i.length;let a;t?a=t:a=e*i[o-1];let r=0,l=o-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=i[s]-a,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(o-1);const u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=t||(a.isVector2?new xe:new B);return l.copy(r).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new B,s=[],o=[],a=[],r=new B,l=new _t;for(let d=0;d<=e;d++){const v=d/e;s[d]=this.getTangentAt(v,new B)}o[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),a[d]=a[d-1].clone(),r.crossVectors(s[d-1],s[d]),r.length()>Number.EPSILON){r.normalize();const v=Math.acos(Yt(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(r,v))}a[d].crossVectors(s[d],o[d])}if(t===!0){let d=Math.acos(Yt(o[0].dot(o[e]),-1,1));d/=e,s[0].dot(r.crossVectors(o[0],o[e]))>0&&(d=-d);for(let v=1;v<=e;v++)o[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],o[v])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ul extends Zn{constructor(e=0,t=0,i=1,s=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new xe){const i=t,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class P1 extends Ul{constructor(e,t,i,s,o,a){super(e,t,i,i,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function kl(){let n=0,e=0,t=0,i=0;function s(o,a,r,l){n=o,e=r,t=-3*o+3*a-2*r-l,i=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){s(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,u,f){let h=(a-o)/c-(r-o)/(c+u)+(r-a)/u,d=(r-a)/u-(l-a)/(u+f)+(l-r)/f;h*=u,d*=u,s(a,r,h,d)},calc:function(o){const a=o*o,r=a*o;return n+e*o+t*a+i*r}}}const Qo=new B,fr=new kl,ur=new kl,hr=new kl;class Ol extends Zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){const i=t,s=this.points,o=s.length,a=(o-(this.closed?0:1))*e;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,u;this.closed||r>0?c=s[(r-1)%o]:(Qo.subVectors(s[0],s[1]).add(s[0]),c=Qo);const f=s[r%o],h=s[(r+1)%o];if(this.closed||r+2<o?u=s[(r+2)%o]:(Qo.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),v<1e-4&&(v=_),g<1e-4&&(g=_),fr.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,v,_,g),ur.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,v,_,g),hr.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,v,_,g)}else this.curveType==="catmullrom"&&(fr.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),ur.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),hr.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(fr.calc(l),ur.calc(l),hr.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pf(n,e,t,i,s){const o=(i-e)*.5,a=(s-t)*.5,r=n*n,l=n*r;return(2*t-2*i+o+a)*l+(-3*t+3*i-2*o-a)*r+o*n+t}function L1(n,e){const t=1-n;return t*t*e}function I1(n,e){return 2*(1-n)*n*e}function D1(n,e){return n*n*e}function co(n,e,t,i){return L1(n,e)+I1(n,t)+D1(n,i)}function N1(n,e){const t=1-n;return t*t*t*e}function U1(n,e){const t=1-n;return 3*t*t*n*e}function k1(n,e){return 3*(1-n)*n*n*e}function O1(n,e){return n*n*n*e}function fo(n,e,t,i,s){return N1(n,e)+U1(n,t)+k1(n,i)+O1(n,s)}class vu extends Zn{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){const i=t,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(fo(e,s.x,o.x,a.x,r.x),fo(e,s.y,o.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class F1 extends Zn{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){const i=t,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(fo(e,s.x,o.x,a.x,r.x),fo(e,s.y,o.y,a.y,r.y),fo(e,s.z,o.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _u extends Zn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class B1 extends Zn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends Zn{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){const i=t,s=this.v0,o=this.v1,a=this.v2;return i.set(co(e,s.x,o.x,a.x),co(e,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wu extends Zn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){const i=t,s=this.v0,o=this.v1,a=this.v2;return i.set(co(e,s.x,o.x,a.x),co(e,s.y,o.y,a.y),co(e,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yu extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const i=t,s=this.points,o=(s.length-1)*e,a=Math.floor(o),r=o-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(pf(r,l.x,c.x,u.x,f.x),pf(r,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new xe().fromArray(s))}return this}}var hl=Object.freeze({__proto__:null,ArcCurve:P1,CatmullRomCurve3:Ol,CubicBezierCurve:vu,CubicBezierCurve3:F1,EllipseCurve:Ul,LineCurve:_u,LineCurve3:B1,QuadraticBezierCurve:xu,QuadraticBezierCurve3:wu,SplineCurve:yu});class z1 extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const a=s[o]-i,r=this.curves[o],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(r);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new hl[s.type]().fromJSON(s))}return this}}class G1 extends z1{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new _u(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const o=new xu(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,a){const r=new vu(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new yu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,i,s,o,a),this}absarc(e,t,i,s,o,a){return this.absellipse(e,t,i,i,s,o,a),this}ellipse(e,t,i,s,o,a,r,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,o,a,r,l),this}absellipse(e,t,i,s,o,a,r,l){const c=new Ul(e,t,i,s,o,a,r,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Fl extends Ft{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Yt(s,0,Math.PI*2);const o=[],a=[],r=[],l=[],c=[],u=1/t,f=new B,h=new xe,d=new B,v=new B,_=new B;let g=0,p=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:g=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(v)}for(let w=0;w<=t;w++){const x=i+w*u*s,y=Math.sin(x),C=Math.cos(x);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*y,f.y=e[A].y,f.z=e[A].x*C,a.push(f.x,f.y,f.z),h.x=w/t,h.y=A/(e.length-1),r.push(h.x,h.y);const T=l[3*A+0]*y,I=l[3*A+1],M=l[3*A+0]*C;c.push(T,I,M)}}for(let w=0;w<t;w++)for(let x=0;x<e.length-1;x++){const y=x+w*e.length,C=y,A=y+e.length,T=y+e.length+1,I=y+1;o.push(C,A,I),o.push(T,I,A)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(r,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.points,e.segments,e.phiStart,e.phiLength)}}class Ri extends Fl{constructor(e=1,t=1,i=4,s=8){const o=new G1;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new Ri(e.radius,e.length,e.capSegments,e.radialSegments)}}class Pi extends Ft{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],a=[],r=[],l=[],c=new B,u=new xe;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),r.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Nt extends Ft{constructor(e=1,t=1,i=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],f=[],h=[],d=[];let v=0;const _=[],g=i/2;let p=0;w(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function w(){const y=new B,C=new B;let A=0;const T=(t-e)/i;for(let I=0;I<=o;I++){const M=[],b=I/o,L=b*(t-e)+e;for(let F=0;F<=s;F++){const O=F/s,$=O*l+r,ee=Math.sin($),ie=Math.cos($);C.x=L*ee,C.y=-b*i+g,C.z=L*ie,f.push(C.x,C.y,C.z),y.set(ee,T,ie).normalize(),h.push(y.x,y.y,y.z),d.push(O,1-b),M.push(v++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<o;M++){const b=_[M][I],L=_[M+1][I],F=_[M+1][I+1],O=_[M][I+1];(e>0||M!==0)&&(u.push(b,L,O),A+=3),(t>0||M!==o-1)&&(u.push(L,F,O),A+=3)}c.addGroup(p,A,0),p+=A}function x(y){const C=v,A=new xe,T=new B;let I=0;const M=y===!0?e:t,b=y===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*b,0),h.push(0,b,0),d.push(.5,.5),v++;const L=v;for(let F=0;F<=s;F++){const $=F/s*l+r,ee=Math.cos($),ie=Math.sin($);T.x=M*ie,T.y=g*b,T.z=M*ee,f.push(T.x,T.y,T.z),h.push(0,b,0),A.x=ee*.5+.5,A.y=ie*.5*b+.5,d.push(A.x,A.y),v++}for(let F=0;F<s;F++){const O=C+F,$=L+F;y===!0?u.push($,$+1,O):u.push($+1,$,O),I+=3}c.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class un extends Nt{constructor(e=1,t=1,i=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,e,t,i,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(e){return new un(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bl extends Ft{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const o=[],a=[];r(s),c(i),u(),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(o.slice(),3)),this.setAttribute("uv",new at(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(w){const x=new B,y=new B,C=new B;for(let A=0;A<t.length;A+=3)d(t[A+0],x),d(t[A+1],y),d(t[A+2],C),l(x,y,C,w)}function l(w,x,y,C){const A=C+1,T=[];for(let I=0;I<=A;I++){T[I]=[];const M=w.clone().lerp(y,I/A),b=x.clone().lerp(y,I/A),L=A-I;for(let F=0;F<=L;F++)F===0&&I===A?T[I][F]=M:T[I][F]=M.clone().lerp(b,F/L)}for(let I=0;I<A;I++)for(let M=0;M<2*(A-I)-1;M++){const b=Math.floor(M/2);M%2===0?(h(T[I][b+1]),h(T[I+1][b]),h(T[I][b])):(h(T[I][b+1]),h(T[I+1][b+1]),h(T[I+1][b]))}}function c(w){const x=new B;for(let y=0;y<o.length;y+=3)x.x=o[y+0],x.y=o[y+1],x.z=o[y+2],x.normalize().multiplyScalar(w),o[y+0]=x.x,o[y+1]=x.y,o[y+2]=x.z}function u(){const w=new B;for(let x=0;x<o.length;x+=3){w.x=o[x+0],w.y=o[x+1],w.z=o[x+2];const y=g(w)/2/Math.PI+.5,C=p(w)/Math.PI+.5;a.push(y,1-C)}v(),f()}function f(){for(let w=0;w<a.length;w+=6){const x=a[w+0],y=a[w+2],C=a[w+4],A=Math.max(x,y,C),T=Math.min(x,y,C);A>.9&&T<.1&&(x<.2&&(a[w+0]+=1),y<.2&&(a[w+2]+=1),C<.2&&(a[w+4]+=1))}}function h(w){o.push(w.x,w.y,w.z)}function d(w,x){const y=w*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function v(){const w=new B,x=new B,y=new B,C=new B,A=new xe,T=new xe,I=new xe;for(let M=0,b=0;M<o.length;M+=9,b+=6){w.set(o[M+0],o[M+1],o[M+2]),x.set(o[M+3],o[M+4],o[M+5]),y.set(o[M+6],o[M+7],o[M+8]),A.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),I.set(a[b+4],a[b+5]),C.copy(w).add(x).add(y).divideScalar(3);const L=g(C);_(A,b+0,w,L),_(T,b+2,x,L),_(I,b+4,y,L)}}function _(w,x,y,C){C<0&&w.x===1&&(a[x]=w.x-1),y.x===0&&y.z===0&&(a[x]=C/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.vertices,e.indices,e.radius,e.details)}}class zl extends Bl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zl(e.radius,e.detail)}}class Vt extends Ft{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+r,Math.PI);let c=0;const u=[],f=new B,h=new B,d=[],v=[],_=[],g=[];for(let p=0;p<=i;p++){const w=[],x=p/i;let y=0;p===0&&a===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){const A=C/t;f.x=-e*Math.cos(s+A*o)*Math.sin(a+x*r),f.y=e*Math.cos(a+x*r),f.z=e*Math.sin(s+A*o)*Math.sin(a+x*r),v.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),g.push(A+y,1-x),w.push(c++)}u.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){const x=u[p][w+1],y=u[p][w],C=u[p+1][w],A=u[p+1][w+1];(p!==0||a>0)&&d.push(x,y,A),(p!==i-1||l<Math.PI)&&d.push(y,C,A)}this.setIndex(d),this.setAttribute("position",new at(v,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $e extends Ft{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const a=[],r=[],l=[],c=[],u=new B,f=new B,h=new B;for(let d=0;d<=i;d++)for(let v=0;v<=s;v++){const _=v/s*o,g=d/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),r.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(v/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let v=1;v<=s;v++){const _=(s+1)*d+v-1,g=(s+1)*(d-1)+v-1,p=(s+1)*(d-1)+v,w=(s+1)*d+v;a.push(_,g,w),a.push(g,p,w)}this.setIndex(a),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $e(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Gl extends Ft{constructor(e=new wu(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:o};const a=e.computeFrenetFrames(t,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new B,l=new B,c=new xe;let u=new B;const f=[],h=[],d=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function _(){for(let x=0;x<t;x++)g(x);g(o===!1?t:0),w(),p()}function g(x){u=e.getPointAt(x/t,u);const y=a.normals[x],C=a.binormals[x];for(let A=0;A<=s;A++){const T=A/s*Math.PI*2,I=Math.sin(T),M=-Math.cos(T);l.x=M*y.x+I*C.x,l.y=M*y.y+I*C.y,l.z=M*y.z+I*C.z,l.normalize(),h.push(l.x,l.y,l.z),r.x=u.x+i*l.x,r.y=u.y+i*l.y,r.z=u.z+i*l.z,f.push(r.x,r.y,r.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=s;y++){const C=(s+1)*(x-1)+(y-1),A=(s+1)*x+(y-1),T=(s+1)*x+y,I=(s+1)*(x-1)+y;v.push(C,A,I),v.push(A,T,I)}}function w(){for(let x=0;x<=t;x++)for(let y=0;y<=s;y++)c.x=x/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Gl(new hl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ke extends Gs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jf,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vl extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class V1 extends Vl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const dr=new _t,mf=new B,gf=new B;class bu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Il,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gf),t.updateMatrixWorld(),dr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vf=new _t,eo=new B,pr=new B;class H1 extends bu{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),eo.setFromMatrixPosition(e.matrixWorld),i.position.copy(eo),pr.copy(i.position),pr.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(pr),i.updateMatrixWorld(),s.makeTranslation(-eo.x,-eo.y,-eo.z),vf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf)}}class W1 extends Vl{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new H1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class X1 extends bu{constructor(){super(new fu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Y1 extends Vl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new X1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sl);function Qi(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function At(n,e,t,i={}){const s=document.createElement("canvas");s.width=n,s.height=e;const o=s.getContext("2d");t(o,n,e);const a=new R1(s);return a.colorSpace=mn,a.anisotropy=i.anisotropy??8,i.repeat&&(a.wrapS=Ls,a.wrapT=Ls,a.repeat.set(i.repeat[0],i.repeat[1])),a.needsUpdate=!0,a}function Pa(n,e,t,i,s,o,a=.5,r=2){for(let l=0;l<i;l++){n.fillStyle=s[Math.floor(o()*s.length)],n.globalAlpha=.25+o()*.45;const c=a+o()*(r-a);n.fillRect(o()*e,o()*t,c,c)}n.globalAlpha=1}function Mu(){const n=Qi(71);return At(256,256,(e,t,i)=>{const s=e.createLinearGradient(0,0,t,i);s.addColorStop(0,"#465367"),s.addColorStop(.5,"#3e4a5c"),s.addColorStop(1,"#46556b"),e.fillStyle=s,e.fillRect(0,0,t,i),Pa(e,t,i,1700,["#2e3848","#65748b","#526176","#303a49"],n,.6,1.8),e.strokeStyle="rgba(25,32,44,.22)",e.lineWidth=1;for(let o=0;o<4;o++){e.beginPath();let a=n()*t,r=n()*i;e.moveTo(a,r);for(let l=0;l<5;l++)a+=(n()-.5)*38,r+=n()*24,e.lineTo(a,r);e.stroke()}},{repeat:[1,1]})}function ys(n="#e8dcc8",e="#cdbda4"){const t=Qi(192);return At(256,256,(i,s,o)=>{i.fillStyle=n,i.fillRect(0,0,s,o),Pa(i,s,o,420,[e,"#fff8ec","#b7a994"],t,.6,2.1),i.strokeStyle="rgba(110,92,72,.23)",i.lineWidth=2,i.beginPath(),i.moveTo(0,o/2),i.lineTo(s,o/2),i.moveTo(s/2,0),i.lineTo(s/2,o),i.stroke(),i.strokeStyle="rgba(255,255,255,.22)",i.lineWidth=1,i.beginPath(),i.moveTo(0,o/2+2),i.lineTo(s,o/2+2),i.moveTo(s/2+2,0),i.lineTo(s/2+2,o),i.stroke()},{repeat:[1,1]})}function Su(n="#b97043",e="#8a4d2c",t="#d58d59"){const i=Qi(55);return At(256,256,(s,o,a)=>{s.fillStyle=n,s.fillRect(0,0,o,a);const r=8;for(let l=0;l<r;l++){const c=l/r*a,u=a/r;s.fillStyle=l%2?t:n,s.globalAlpha=.35+i()*.25,s.fillRect(0,c,o,u),s.globalAlpha=1,s.fillStyle=e,s.fillRect(0,c,o,2),s.fillStyle="rgba(255,225,180,.18)",s.fillRect(0,c+2,o,1);const f=l%3*(o/3)+i()*40;s.fillStyle=e,s.fillRect(f%o,c,2,u)}s.strokeStyle="rgba(92,45,22,.22)";for(let l=0;l<34;l++){const c=i()*a,u=i()*o;s.beginPath(),s.moveTo(u,c),s.bezierCurveTo(u+20,c+2,u+40,c-2,u+70,c+1),s.stroke()}},{repeat:[1,1]})}function dl(){const n=Qi(303);return At(256,256,(e,t,i)=>{const s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,"#f6dba6"),s.addColorStop(1,"#efd090"),e.fillStyle=s,e.fillRect(0,0,t,i),Pa(e,t,i,1700,["#d8b476","#fff1c9","#e4c187","#c49e66"],n,.5,1.8),e.strokeStyle="rgba(190,150,96,.15)",e.lineWidth=2;for(let o=0;o<9;o++){const a=o/9*i+8;e.beginPath();for(let r=0;r<=t;r+=8){const l=a+Math.sin(r/t*Math.PI*4+o)*4;r===0?e.moveTo(r,l):e.lineTo(r,l)}e.stroke()}},{repeat:[1,1]})}function Tu(){const n=Qi(120);return At(256,256,(e,t,i)=>{const s=e.createLinearGradient(0,0,t,0);s.addColorStop(0,"#d97862"),s.addColorStop(.5,"#e1846d"),s.addColorStop(1,"#d97862"),e.fillStyle=s,e.fillRect(0,0,t,i),Pa(e,t,i,600,["#bf6550","#f3a58c","#e79279"],n,.6,2)},{repeat:[1,1]})}function Ci(n,e,t=8){return At(128,128,(i,s,o)=>{const a=s/t;for(let r=0;r<t;r++)i.fillStyle=r%2===0?n:e,i.fillRect(r*a,0,a+1,o)})}function Eu(n){const{base:e,mode:t="tropical",colors:i=["#ffdc73","#ff7a6e","#f4f0dc"]}=n,s=Qi([...e+t+i.join("")].reduce((o,a)=>o*31+a.charCodeAt(0)|0,11)>>>0);return At(256,256,(o,a,r)=>{if(o.fillStyle=e,o.fillRect(0,0,a,r),t==="tropical"){for(let l=0;l<15;l++){const c=s()*a,u=s()*r,f=s()*Math.PI*2;o.save(),o.translate(c,u),o.rotate(f),o.fillStyle=i[l%i.length],o.beginPath(),o.ellipse(0,0,29,9.5,0,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(6,64,65,.45)",o.lineWidth=2,o.beginPath(),o.moveTo(-27,0),o.lineTo(27,0),o.stroke(),o.restore()}for(let l=0;l<5;l++){const c=s()*a,u=s()*r;o.fillStyle=i[(l+1)%i.length];for(let f=0;f<5;f++){const h=f/5*Math.PI*2;o.beginPath(),o.ellipse(c+Math.cos(h)*7,u+Math.sin(h)*7,7,4,h,0,Math.PI*2),o.fill()}o.fillStyle="#fff7c7",o.beginPath(),o.arc(c,u,3.5,0,Math.PI*2),o.fill()}}else if(t==="stripes"){o.lineWidth=10;for(let l=-r;l<a+r;l+=26)o.strokeStyle=i[Math.floor(l/26+100)%i.length],o.beginPath(),o.moveTo(l,0),o.lineTo(l+r,r),o.stroke()}else if(t==="dots")for(let l=16;l<r;l+=32)for(let c=16;c<a;c+=32)o.fillStyle=i[(c+l)/32%2?0:1],o.beginPath(),o.arc(c+l/32%2*12,l,8,0,Math.PI*2),o.fill();else if(t==="floral")for(let l=0;l<16;l++){const c=s()*a,u=s()*r,f=10+s()*8;o.save(),o.translate(c,u),o.rotate(s()*6),o.fillStyle=i[l%i.length];for(let h=0;h<5;h++)o.rotate(Math.PI*2/5),o.beginPath(),o.ellipse(0,-f,f*.5,f*.85,0,0,Math.PI*2),o.fill();o.fillStyle=i[(l+2)%i.length],o.beginPath(),o.arc(0,0,f*.36,0,Math.PI*2),o.fill(),o.restore()}else if(t==="diamond")for(let l=-16;l<r+32;l+=30)for(let c=-16;c<a+32;c+=30)o.save(),o.translate(c+l/30%2*15,l),o.rotate(Math.PI/4),o.strokeStyle=i[(c+l)%2?0:1],o.lineWidth=4,o.strokeRect(-9,-9,18,18),o.restore();else if(t==="uniform"){o.fillStyle=i[0],o.fillRect(0,r*.45,a,18),o.fillRect(0,r*.58,a,8),o.fillStyle=i[1];for(let l=8;l<a;l+=28)o.fillRect(l,r*.22,12,6);o.fillStyle="rgba(255,255,255,.3)";for(let l=16;l<r*.42;l+=22)o.fillRect(0,l,a,2)}else if(t==="suit"){o.fillStyle="rgba(255,255,255,.13)";for(let l=0;l<r;l+=12)o.fillRect(0,l,a,1);o.strokeStyle=i[1],o.lineWidth=5,o.beginPath(),o.moveTo(a*.5,0),o.lineTo(a*.36,r*.75),o.stroke(),o.beginPath(),o.moveTo(a*.5,0),o.lineTo(a*.64,r*.75),o.stroke(),o.fillStyle=i[0],o.beginPath(),o.moveTo(a*.5,22),o.lineTo(a*.43,80),o.lineTo(a*.52,104),o.closePath(),o.fill()}},{repeat:[2,2]})}function en(n){const{title:e="VICE BAY",sub:t="",bg:i="#13253d",fg:s="#fff2d2",accent:o="#ffcb58",border:a="#ffcb58",width:r=1024,height:l=256,fontSize:c=118,subSize:u=34,font:f="Bungee",shadow:h="rgba(0,0,0,.32)",vignette:d=!0,outline:v=null,arrow:_="",radius:g=26}=n;return At(r,l,(p,w,x)=>{if(p.clearRect(0,0,w,x),i!=="transparent"){const T=p.createLinearGradient(0,0,0,x);if(T.addColorStop(0,i),T.addColorStop(1,Au(i,-18)),p.fillStyle=T,On(p,6,6,w-12,x-12,g),p.fill(),d){const I=p.createRadialGradient(w/2,x/2,x*.15,w/2,x/2,w*.7);I.addColorStop(0,"rgba(255,255,255,.08)"),I.addColorStop(1,"rgba(0,0,0,.16)"),p.fillStyle=I,On(p,6,6,w-12,x-12,g),p.fill()}a&&(p.strokeStyle=a,p.lineWidth=Math.max(5,l*.028),On(p,16,16,w-32,x-32,Math.max(8,g-8)),p.stroke(),p.strokeStyle="rgba(255,255,255,.2)",p.lineWidth=2,On(p,25,25,w-50,x-50,Math.max(6,g-14)),p.stroke())}const y=!!t,C=y?x*.45:x*.52;let A=c;for(p.textAlign="center",p.textBaseline="middle",p.font=`${A}px "${f}", "Arial Black", Impact, sans-serif`;p.measureText(e).width>w*.86&&A>24;)A-=3,p.font=`${A}px "${f}", "Arial Black", Impact, sans-serif`;if(h&&(p.fillStyle=h,p.fillText(e,w/2+5,C+7)),v&&(p.strokeStyle=v,p.lineWidth=Math.max(5,A*.055),p.lineJoin="round",p.strokeText(e,w/2,C)),p.fillStyle=s,p.fillText(e,w/2,C),y){const T=Math.min(u,w*.82/Math.max(1,t.length*.62));p.font=`700 ${T}px "Outfit", "Arial", sans-serif`,"letterSpacing"in p&&(p.letterSpacing="3px"),p.fillStyle=o,p.fillText(t,w/2,x*.79),"letterSpacing"in p&&(p.letterSpacing="0px")}_&&(p.fillStyle=o,p.font=`700 ${x*.5}px "Arial Black", sans-serif`,p.fillText(_,w-70,x*.52))})}function q1(n,e={}){const{bg:t="#f7e1b5",fg:i="#162d46",accent:s="#ff7b60",border:o="#162d46",width:a=200,height:r=720,sub:l=""}=e;return At(a,r,(c,u,f)=>{c.fillStyle=t,On(c,4,4,u-8,f-8,20),c.fill(),c.strokeStyle=o,c.lineWidth=10,On(c,12,12,u-24,f-24,14),c.stroke();const h=n.replace(/\s+/g,"").split(""),d=(f-80)/h.length,v=Math.min(d*.86,u*.7);c.font=`${v}px "Bungee", "Arial Black", sans-serif`,c.textAlign="center",c.textBaseline="middle",h.forEach((_,g)=>{c.fillStyle="rgba(0,0,0,.2)",c.fillText(_,u/2+4,48+d*(g+.5)+4),c.fillStyle=g%2?s:i,c.fillText(_,u/2,48+d*(g+.5))}),l&&(c.fillStyle=s,c.fillRect(26,24,u-52,4))})}function Au(n,e){const t=new Xe(n);return t.offsetHSL(0,0,e/255),`#${t.getHexString()}`}function On(n,e,t,i,s,o){const a=Math.min(o,i/2,s/2);n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+s,a),n.arcTo(e+i,t+s,e,t+s,a),n.arcTo(e,t+s,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function Cu(n="#fff1c9"){return At(256,512,(e,t,i)=>{e.clearRect(0,0,t,i),e.strokeStyle=n,e.fillStyle=n,e.lineWidth=15,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.arc(t*.5,i*.57,56,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(t*.5,i*.8,56,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(t*.5,i*.57),e.lineTo(t*.5,i*.68),e.lineTo(t*.25,i*.8),e.lineTo(t*.46,i*.8),e.lineTo(t*.64,i*.69),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(t*.5,i*.57),e.lineTo(t*.76,i*.8),e.moveTo(t*.74,i*.68),e.lineTo(t*.55,i*.68),e.moveTo(t*.69,i*.64),e.lineTo(t*.84,i*.64),e.stroke(),e.beginPath(),e.moveTo(t*.5,i*.08),e.lineTo(t*.28,i*.31),e.lineTo(t*.42,i*.31),e.lineTo(t*.42,i*.43),e.lineTo(t*.58,i*.43),e.lineTo(t*.58,i*.31),e.lineTo(t*.72,i*.31),e.closePath(),e.fill()},{anisotropy:8})}function Ru(){return At(768,1024,(n,e,t)=>{const i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#173b5a"),i.addColorStop(.55,"#147f95"),i.addColorStop(1,"#f18a6c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#ffd76f",n.beginPath(),n.arc(e*.72,t*.24,100,0,Math.PI*2),n.fill();const s=["#5ae0d0","#20b7bf","#ffbd5c","#ff7180"];for(let o=0;o<7;o++){n.fillStyle=s[o%s.length],n.globalAlpha=.85,n.beginPath(),n.moveTo(0,t*.58+o*46);for(let a=0;a<=e;a+=16)n.lineTo(a,t*.58+o*46+Math.sin(a*.035+o*1.2)*22);n.lineTo(e,t),n.lineTo(0,t),n.closePath(),n.fill()}n.globalAlpha=1,n.save(),n.translate(e*.5,t*.32),n.rotate(-.06),n.textAlign="center",n.font='106px "Bungee", "Arial Black", sans-serif',n.lineWidth=18,n.strokeStyle="#11263e",n.strokeText("NO QUESTIONS.",0,0),n.fillStyle="#fff2d2",n.fillText("NO QUESTIONS.",0,0),n.font='76px "Bungee", "Arial Black", sans-serif',n.strokeText("NO REFUNDS.",0,94),n.fillStyle="#ffdb68",n.fillText("NO REFUNDS.",0,94),n.restore(),n.font='700 40px "Outfit", sans-serif',n.fillStyle="#12253d",n.textAlign="center",n.fillText("BIG TUNA BUYS ANYTHING WITH TWO WHEELS",e/2,t*.86),n.fillStyle="#fff2d2";for(let o=0;o<10;o++){const a=40+o*97%(e-80),r=40+o*173%170;Pu(n,a,r,12,5,2.4),n.fill()}})}function Pu(n,e,t,i,s,o){n.beginPath();for(let a=0;a<o*2;a++){const r=a%2?s:i,l=a*Math.PI/o-Math.PI/2,c=e+Math.cos(l)*r,u=t+Math.sin(l)*r;a===0?n.moveTo(c,u):n.lineTo(c,u)}n.closePath()}function Lu(n=["#ff6f69","#fff2d2","#22b8be","#ffd35a","#7a4bb3","#fff2d2"]){return At(256,128,(e,t,i)=>{const s=t/n.length;n.forEach((o,a)=>{e.fillStyle=o,e.fillRect(a*s,0,s+1,i)}),e.fillStyle="#fffaf0",e.beginPath(),e.ellipse(t/2,i/2,18,16,0,0,Math.PI*2),e.fill()})}function Iu(n="sun"){return At(768,256,(e,t,i)=>{if(n==="bike"){const s=e.createLinearGradient(0,0,t,i);s.addColorStop(0,"#ff835f"),s.addColorStop(.55,"#ffc65b"),s.addColorStop(1,"#24b8b7"),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle="#142843",e.font='104px "Bungee", "Arial Black", sans-serif',e.textAlign="left",e.fillText("RIDE THE",38,114),e.fillStyle="#fff5df",e.strokeStyle="#142843",e.lineWidth=12,e.strokeText("COAST",38,220),e.fillText("COAST",38,220),e.fillStyle="rgba(255,255,255,.85)",e.beginPath(),e.arc(640,128,82,0,Math.PI*2),e.fill(),e.strokeStyle="#142843",e.lineWidth=12,e.beginPath(),e.arc(640,132,54,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(552,154,30,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(552,154),e.lineTo(610,116),e.lineTo(654,154),e.lineTo(598,154),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(610,116),e.lineTo(594,84),e.lineTo(628,82),e.stroke()}else{const s=e.createLinearGradient(0,0,t,i);s.addColorStop(0,"#fce6b8"),s.addColorStop(1,"#ffba74"),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle="#14324e",e.textAlign="center",e.font='96px "Bungee", "Arial Black", sans-serif',e.fillText("VICE BAY",t/2,120),e.fillStyle="#f15f62",e.font='46px "Bungee", "Arial Black", sans-serif',e.fillText("SUN · SALT · PELICANS",t/2,196),e.strokeStyle="#14324e",e.lineWidth=6,e.strokeRect(14,14,t-28,i-28)}})}function Du(n="SUNNY D.",e="#fff1d4",t="#142843"){return At(512,160,(i,s,o)=>{i.fillStyle=e,On(i,6,6,s-12,o-12,24),i.fill(),i.strokeStyle=t,i.lineWidth=8,On(i,16,16,s-32,o-32,18),i.stroke(),i.fillStyle=t,i.textAlign="center",i.textBaseline="middle";let a=68;for(i.font=`${a}px "Bungee", "Arial Black", sans-serif`;i.measureText(n).width>s-74&&a>24;)a-=3,i.font=`${a}px "Bungee", "Arial Black", sans-serif`;i.fillText(n,s/2,o/2+3)})}function Nu(){return At(256,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="rgba(255,255,255,.88)",n.lineWidth=2;for(let i=-t;i<e+t;i+=16)n.beginPath(),n.moveTo(i,0),n.lineTo(i+t*.55,t),n.stroke(),n.beginPath(),n.moveTo(i,0),n.lineTo(i-t*.55,t),n.stroke()})}function Uu(){return At(128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.save(),n.translate(e/2,t/2),n.rotate(-.65);const i=n.createLinearGradient(0,-56,0,56);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(1,"rgba(255,240,220,.92)"),n.fillStyle=i,n.beginPath(),n.moveTo(0,-56),n.bezierCurveTo(28,-32,26,10,0,58),n.bezierCurveTo(-28,16,-26,-30,0,-56),n.fill(),n.strokeStyle="rgba(120,100,90,.45)",n.lineWidth=3,n.beginPath(),n.moveTo(0,-53),n.lineTo(0,64),n.stroke(),n.lineWidth=1.6;for(let s=-32;s<32;s+=12)n.beginPath(),n.moveTo(0,s),n.lineTo(16,s-8),n.moveTo(0,s),n.lineTo(-16,s-8),n.stroke();n.restore()})}function Mo(){return At(128,128,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,.7)"),i.addColorStop(.6,"rgba(255,255,255,.18)"),i.addColorStop(.84,"rgba(255,255,255,.05)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function ku(){return At(128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.translate(e/2,t/2);const i=n.createRadialGradient(0,0,0,0,0,62);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,.8)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.beginPath();for(let s=0;s<8;s++){const o=s*Math.PI/4,a=s%2?13:64,r=Math.cos(o)*a,l=Math.sin(o)*a;s===0?n.moveTo(r,l):n.lineTo(r,l)}n.closePath(),n.fill()})}function Ou(){return At(128,128,(n,e,t)=>{n.clearRect(0,0,e,t);const i=n.createRadialGradient(e/2,t/2,2,e/2,t/2,58);i.addColorStop(0,"rgba(255,255,255,.95)"),i.addColorStop(.45,"rgba(255,255,255,.55)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.beginPath(),n.arc(e/2,t/2,58,0,Math.PI*2),n.fill()})}function Fu(){return At(128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.translate(e/2,t/2),n.fillStyle="#fff",n.strokeStyle="rgba(255,255,255,.6)",n.lineWidth=5,n.lineJoin="round",Pu(n,0,0,54,24,5),n.stroke(),n.fill()})}function Bu(){return At(128,96,(n,e,t)=>{n.clearRect(0,0,e,t),n.fillStyle="#7ee09a",On(n,8,16,108,60,12),n.fill(),n.strokeStyle="#0e5a43",n.lineWidth=5,On(n,14,22,96,48,8),n.stroke(),n.fillStyle="#fff5c9",n.beginPath(),n.arc(61,46,19,0,Math.PI*2),n.fill(),n.fillStyle="#0e5a43",n.font='34px "Bungee", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("$",62,48)})}function zu(n="#ffd45a",e="#13263f"){return At(256,256,(t,i,s)=>{t.clearRect(0,0,i,s),t.fillStyle=n,t.beginPath(),t.arc(i/2,s/2,108,0,Math.PI*2),t.fill(),t.strokeStyle=e,t.lineWidth=14,t.beginPath(),t.arc(i/2,s/2,96,0,Math.PI*2),t.stroke(),t.fillStyle=e,t.font='160px "Bungee", "Arial Black", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("$",i/2,s/2+12)})}function Gu(){return At(64,64,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="rgba(255,255,255,.9)",n.lineWidth=4,n.beginPath(),n.arc(e/2,t/2,24,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(255,255,255,.35)",n.beginPath(),n.arc(e/2-7,t/2-8,6,0,Math.PI*2),n.fill()})}function Vu(){return At(64,64,(n,e,t)=>{n.clearRect(0,0,e,t),n.fillStyle="#fff",n.strokeStyle="#fff",n.lineWidth=6,n.beginPath(),n.ellipse(22,46,11,8,-.4,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(32,44),n.lineTo(32,12),n.lineTo(52,8),n.lineTo(52,34),n.stroke(),n.beginPath(),n.ellipse(42,38,11,8,-.4,0,Math.PI*2),n.fill()})}const Hl=Object.freeze(Object.defineProperty({__proto__:null,makeAsphaltTexture:Mu,makeBeachBallTexture:Lu,makeBikeLaneTexture:Tu,makeBikeStencilTexture:Cu,makeBubbleTexture:Gu,makeCanvasTexture:At,makeCashTexture:Bu,makeConcreteTexture:ys,makeDollarBadgeTexture:zu,makeFeatherTexture:Uu,makeGlowTexture:Mo,makeMuralTexture:Ru,makeMusicNoteTexture:Vu,makeNetTexture:Nu,makePlankTexture:Su,makePlateTexture:Du,makePosterTexture:Iu,makePuffTexture:Ou,makeSandTexture:dl,makeShirtTexture:Eu,makeSignTexture:en,makeSparkTexture:ku,makeStarSpriteTexture:Fu,makeStripeTexture:Ci,makeVerticalSignTexture:q1,mulberry32:Qi,roundRect:On,shade:Au},Symbol.toStringTag,{value:"Module"})),on=[-135,-90,-45,0,45,90,135],Zi=.5,Hu=-6.7,Wu=7.7,uo=78,vo=74,Wl=82,bi=-4.9,ri=5.9,ha=75.8,Z1=80.2,$1=5.4,xi={minX:-176,maxX:176,shoreZ:-31.2,maxZ:85.2},ft={x:-24,halfW:5,startZ:-12.8,endZ:-102.5,ferrisZ:-89},an={x:-29.2,z:19.2,radius:2.75,alleyMinX:-33,alleyMaxX:-25,backZ:26,archZ:12.3},xn={x:81,z:-1.35,yaw:-Math.PI/2};function Xl(n,e,t=.25){return n>=ft.x-ft.halfW-t&&n<=ft.x+ft.halfW+t&&e<=ft.startZ+.55&&e>=ft.endZ-.7}function Yl(n,e){if(Xl(n,e))return{y:.13,type:"pier"};if(e<-13.2)return{y:-.28,type:"sand"};if(e<-10.25)return{y:.105,type:"boardwalk"};if(e<-6.7)return{y:.06,type:"bikelane"};if(e<7.72)return{y:.025,type:"road"};if(e<12.72){for(const t of on)if(Math.abs(n-t)<5.15)return{y:.025,type:"road"};return{y:.135,type:"sidewalk"}}if(n>=an.alleyMinX-.2&&n<=an.alleyMaxX+.2&&e<=an.backZ+.1)return{y:.06,type:"alley"};if(e>73.95&&e<82.05)return{y:.025,type:"road"};for(const t of on){const i=Math.abs(n-t);if(i<5.15)return{y:.025,type:"road"};if(i<8.15)return{y:.135,type:"sidewalk"}}return e>81.95?{y:.135,type:"sidewalk"}:e>72&&e<74.05?{y:.135,type:"sidewalk"}:{y:.05,type:"plaza"}}function hn(n,e){return Yl(n,e).y}function ea(n,e,t=12){const i=[],s=$1;for(let o=e;o>=n+3;o-=t)i.push([o,bi]);for(let o=0;o<=4;o++){const a=o/4*Math.PI;i.push([n-Math.sin(a)*s,Zi-Math.cos(a)*s])}for(let o=n+t;o<e-2;o+=t)i.push([o,ri]);for(let o=0;o<=4;o++){const a=o/4*Math.PI;i.push([e+Math.sin(a)*s,Zi+Math.cos(a)*s])}return i.filter((o,a)=>a===0||Math.hypot(o[0]-i[a-1][0],o[1]-i[a-1][1])>.2)}function to(n,e,t=12){const i=[],s=e-2.45,o=n+2.45;for(let a=n+10;a<e-8;a+=t)i.push([a,ri]);i.push([e-7,ri],[e-3,4.5],[s,3.2]);for(let a=15;a<68;a+=t)i.push([s,a]);i.push([s,69.5],[e-1.2,73.8],[e-3.8,75.1],[e-8.5,ha]);for(let a=e-20;a>n+8;a-=t)i.push([a,ha]);i.push([n+7,ha],[n+3.6,75.3],[n+1.3,76.8],[o,71.5]);for(let a=64;a>12;a-=t)i.push([o,a]);return i.push([o,9.2],[n+3,6],[n+6.2,5.3],[n+10,ri]),i}function K1(){return{coastEast:ea(18,146,12),coast:ea(-158,158,14),coastMid:ea(-56,56,11),coastWest:ea(-146,-8,12),center:to(-45,45),midWest:to(-90,0),midEast:to(0,90),east:to(45,135),grand:to(-90,90)}}function La(n,e,t,i=1,s=0,o=9){let a=0,r=1/0;for(let l=0;l<n.length;l++){const c=n[l][0]-e,u=n[l][1]-t,f=c*i+u*s;if(f<-1.5)continue;const h=Math.hypot(c,u)+Math.abs(f)*.04;h<r&&(r=h,a=l)}if(r>o)for(let l=0;l<n.length;l++){const c=Math.hypot(n[l][0]-e,n[l][1]-t);c<r&&(r=c,a=l)}return a}const Bi=[-168,...on,168];function J1(){const n=[],e=new Map,t=(r,l,c)=>{const u={id:r,x:l,z:c,edges:[]};return e.set(r,u),n.push(u),u},i=(r,l)=>{e.get(r).edges.includes(l)||e.get(r).edges.push(l),e.get(l).edges.includes(r)||e.get(l).edges.push(r)};for(const r of Bi)t(`b${r}`,r,Zi);for(const r of Bi)t(`k${r}`,r,uo);for(const r of on)t(`v${r}`,r,uo),i(`b${r}`,`v${r}`);for(let r=0;r<Bi.length-1;r++)i(`b${Bi[r]}`,`b${Bi[r+1]}`),i(`k${Bi[r]}`,`k${Bi[r+1]}`);const s=(r,l)=>{let c=n[0],u=1/0;for(const f of n){const h=(f.x-r)**2+(f.z-l)**2;h<u&&(u=h,c=f)}return c},o=(r,l)=>{if(Math.abs(r.z-l.z)<.01){const u=Math.sign(l.x-r.x),h=Math.abs(r.z-uo)<.1?u>0?ha:Z1:u>0?bi:ri;return{x:l.x,z:h}}const c=Math.sign(l.z-r.z);return{x:l.x+c*2.45,z:l.z}};return{nodes:n,nearest:s,pathPoints:(r,l,c,u)=>{const f=s(r,l),h=s(c,u);if(f.id===h.id)return[{x:f.x,z:f.z,node:!0}];const d=[f.id],v=new Map([[f.id,null]]);for(;d.length;){const w=d.shift();if(w===h.id)break;for(const x of e.get(w).edges)v.has(x)||(v.set(x,w),d.push(x))}const _=[];let g=h.id;for(;g;)_.push(g),g=v.get(g);_.reverse();const p=[];for(let w=1;w<_.length;w++){const x=e.get(_[w-1]),y=e.get(_[w]),C=o(x,y);p.push({x:C.x,z:C.z,node:!0})}return p}}}function Xu(n,e,t,i,s){const o=t-n,a=i-e;let r=0,l=1;if(Math.abs(o)<1e-7){if(n<s.minX||n>s.maxX)return null}else{let c=(s.minX-n)/o,u=(s.maxX-n)/o;if(c>u&&([c,u]=[u,c]),r=Math.max(r,c),l=Math.min(l,u),r>l)return null}if(Math.abs(a)<1e-7){if(e<s.minZ||e>s.maxZ)return null}else{let c=(s.minZ-e)/a,u=(s.maxZ-e)/a;if(c>u&&([c,u]=[u,c]),r=Math.max(r,c),l=Math.min(l,u),r>l)return null}return r}function j1(n,e,t,i,s){for(const o of s){if(o.noLOS)continue;const a=Xu(n,e,t,i,o);if(a!==null&&a>.02&&a<.985)return!1}return!0}function Yu(n,e,t){const i=Math.max(t.minX,Math.min(n.x,t.maxX)),s=Math.max(t.minZ,Math.min(n.z,t.maxZ));let o=n.x-i,a=n.z-s,r=o*o+a*a;if(r>e*e)return null;if(r>1e-8){const d=Math.sqrt(r),v=e-d;return n.x+=o/d*v,n.z+=a/d*v,{nx:o/d,nz:a/d,depth:v}}const l=n.x-t.minX,c=t.maxX-n.x,u=n.z-t.minZ,f=t.maxZ-n.z,h=Math.min(l,c,u,f);return h===l?(n.x=t.minX-e,{nx:-1,nz:0,depth:e+l}):h===c?(n.x=t.maxX+e,{nx:1,nz:0,depth:e+c}):h===u?(n.z=t.minZ-e,{nx:0,nz:-1,depth:e+u}):(n.z=t.maxZ+e,{nx:0,nz:1,depth:e+f})}function ql(n){for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function So(n,e,t,i){return Math.atan2(t-n,i-e)}function Bn(n){return{x:Math.sin(n),z:Math.cos(n)}}function Ji(n){return{x:-Math.cos(n),z:Math.sin(n)}}function Zl(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},a={},r=n[0].morphTargetsRelative,l=new Ft;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(r!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let v=0;v<d.count;++v)f.push(d.getX(v)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(const u in o){const f=_f(o[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][h]);const v=_f(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function _f(n){let e,t,i,s=-1,o=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*t}const a=new e(o),r=new sn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let h=0,d=u.count;h<d;h++)for(let v=0;v<t;v++){const _=u.getComponent(h,v);r.setComponent(h+f,v,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(r.gpuType=s),r}function Q1(n){return Object.keys(n.attributes).sort().join(",")}function qu(n,e){const t=n.material,i=n.geometry;return[t.uuid,Q1(i),n.castShadow?1:0,n.receiveShadow?1:0,n.renderOrder||0,e?1:0].join("|")}function Zu(n,e,t){if(n.length<2)return n[0]||null;const i=Object.keys(n[0].geometry.attributes),s=[];for(const r of n){const l=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();for(const u of Object.keys(l.attributes))i.includes(u)||l.deleteAttribute(u);const c=t?r.matrixWorld:r.matrix;l.applyMatrix4(c),s.push(l)}let o;try{o=Zl(s,!1)}catch(r){return console.warn("Batch merge skipped",r),s.forEach(l=>l.dispose()),null}if(s.forEach(r=>r.dispose()),!o)return null;o.computeBoundingSphere(),o.computeBoundingBox();const a=new Y(o,n[0].material);a.castShadow=n[0].castShadow,a.receiveShadow=n[0].receiveShadow,a.renderOrder=n[0].renderOrder||0,a.frustumCulled=n[0].frustumCulled,t&&(a.matrixAutoUpdate=!1);for(const r of n)r.parent&&r.parent.remove(r);return e.add(a),a}const mr=new Map;function e2(n){return n<.36?.28:n<.62?.48:n<.82?.72:.92}function t2(n){return n<.18?.03:n<.5?.28:n<.72?.6:.82}function $u(n,e=!1){const t=n.material;if(!t||Array.isArray(t)||!t.color||t.vertexColors||t.map||t.emissiveMap||t.alphaMap||t.transparent||t.opacity<.999||t.alphaTest>0||t.depthWrite===!1)return null;if(t.isMeshStandardMaterial){if(t.emissive&&t.emissive.getHex()!==0)return null;const i=e2(t.roughness),s=t2(t.metalness),o=t.side,a=!!t.flatShading;return{key:`std|${i}|${s}|${o}|${a}`,family:"std",material:{vertexColors:!0,roughness:i,metalness:s,side:o,flatShading:a},attrs:["position","normal"]}}return e&&t.isMeshBasicMaterial?{key:`basic|${t.side}|${t.toneMapped?1:0}|${t.fog?1:0}`,family:"basic",material:{vertexColors:!0,side:t.side,toneMapped:t.toneMapped,fog:t.fog},attrs:["position"]}:null}function n2(n){if(mr.has(n.key))return mr.get(n.key);let e;return n.family==="std"?e=new ke({vertexColors:!0,roughness:n.material.roughness,metalness:n.material.metalness,side:n.material.side,flatShading:n.material.flatShading}):e=new Je({vertexColors:!0,side:n.material.side,toneMapped:n.material.toneMapped,fog:n.material.fog}),mr.set(n.key,e),e}function Ku(n,e,t){if(n.length<2)return null;const i=n[0].spec,s=[];for(const{mesh:l}of n){const c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(const v of Object.keys(c.attributes))i.attrs.includes(v)||c.deleteAttribute(v);i.family==="std"&&!c.attributes.normal&&c.computeVertexNormals();const u=t?l.matrixWorld:l.matrix;c.applyMatrix4(u);const f=l.material.color,h=c.attributes.position.count,d=new Float32Array(h*3);for(let v=0;v<h;v++)d[v*3]=f.r,d[v*3+1]=f.g,d[v*3+2]=f.b;c.setAttribute("color",new sn(d,3)),s.push(c)}let o;try{o=Zl(s,!1)}catch(l){return console.warn("Colour batch merge skipped",l),s.forEach(c=>c.dispose()),null}if(s.forEach(l=>l.dispose()),!o)return null;o.computeBoundingSphere(),o.computeBoundingBox();const a=n[0].mesh,r=new Y(o,n2(i));r.castShadow=n.some(l=>l.mesh.castShadow),r.receiveShadow=n.some(l=>l.mesh.receiveShadow),r.renderOrder=a.renderOrder||0,t&&(r.matrixAutoUpdate=!1);for(const{mesh:l}of n)l.parent&&l.parent.remove(l);return e.add(r),r}function Ju(n,e,t){return[e.key,n.renderOrder||0,t?1:0].join("|")}function i2(n){n.updateMatrixWorld(!0);const e=new Map,t=new Map,i=(a,r)=>{if(!(a!==n&&a.userData&&a.userData.noMerge)){if(a.isMesh&&!a.isInstancedMesh&&!a.isSkinnedMesh&&!a.isBatchedMesh&&!Array.isArray(a.material)&&a.children.length===0&&a.geometry&&a.geometry.attributes&&a.geometry.attributes.position&&!a.geometry.morphAttributes?.position){const c=$u(a,!0);if(c){const u=Ju(a,c,!0);t.has(u)||t.set(u,{spec:c,entries:[]}),t.get(u).entries.push({mesh:a,spec:c})}else{const u=qu(a,!0);e.has(u)||e.set(u,[]),e.get(u).push(a)}return}for(const l of a.children)i(l)}};i(n);let s=0,o=0;for(const a of e.values()){if(a.length<2)continue;Zu(a,n,!0)&&(s++,o+=a.length-1)}for(const a of t.values()){if(a.entries.length<2)continue;Ku(a.entries,n,!0)&&(s++,o+=a.entries.length-1)}return n.updateMatrixWorld(!0),{mergedGroups:s,removedMeshes:o}}function s2(n,e=null,t=!1){n.updateMatrix();const i=new Map;for(const o of[...n.children]){if(e&&e.has(o)||!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.isBatchedMesh||o.children.length>0||Array.isArray(o.material)||!o.geometry||!o.geometry.attributes.position||o.userData.noMerge)continue;o.updateMatrix();const a=qu(o,!1);i.has(a)||i.set(a,[]),i.get(a).push(o)}let s=0;for(const o of i.values()){if(o.length<2)continue;Zu(o,n,!1)&&(s+=o.length-1)}return t&&(s+=ju(n,e,!0)),s}function ju(n,e=null,t=!1){n.updateMatrix();const i=new Map;for(const o of[...n.children]){if(e&&e.has(o)||!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.isBatchedMesh||o.children.length>0||Array.isArray(o.material)||!o.geometry||!o.geometry.attributes.position||o.userData.noMerge||!t&&!o.material.isMeshStandardMaterial)continue;const a=$u(o,t);if(!a)continue;o.updateMatrix();const r=Ju(o,a,!1);i.has(r)||i.set(r,{spec:a,entries:[]}),i.get(r).entries.push({mesh:o,spec:a})}let s=0;for(const o of i.values()){if(o.entries.length<2)continue;Ku(o.entries,n,!1)&&(s+=o.entries.length-1)}return s}function It(n,e={}){const t=e.skip||null;let i=0;return i+=s2(n,t,!1),i+=ju(n,t,!!e.allowBasic),i}const S=B,Se=Math.PI,gr=new Map,li=new Map;function k(n,e={}){const{rough:t=.68,metal:i=.05,emissive:s=0,emissiveIntensity:o=0,side:a=Fn,transparent:r=!1,opacity:l=1,flat:c=!1}=e,u=`${n}|${t}|${i}|${s}|${o}|${a}|${r}|${l}|${c}`;if(gr.has(u))return gr.get(u);const f=new ke({color:n,roughness:t,metalness:i,emissive:s,emissiveIntensity:o,side:a,transparent:r,opacity:l,flatShading:c});return gr.set(u,f),f}function _o(n=10){const e=`cyl${n}`;return li.has(e)||li.set(e,new Nt(1,1,1,n,1)),li.get(e)}function da(n=20){const e=`sph${n}`;return li.has(e)||li.set(e,new Vt(1,n,Math.max(8,Math.round(n*.7)))),li.get(e)}function Te(n,e,t,i,s=null,o=20,a=!0){const r=new Y(da(o),t);return r.position.copy(i),r.scale.setScalar(e),s&&r.scale.multiply(new S(s.x,s.y,s.z)),r.castShadow=a,n.add(r),r}function U(n,e,t,i=new S,s=null,o=!0){const a=new Y(new Cn(e.x,e.y,e.z),t);return a.position.copy(i),s&&a.rotation.set(s.x,s.y,s.z),a.castShadow=o,n.add(a),a}function fe(n,e,t,i,s,o=10,a=!0,r=null){const l=new Y(_o(o),s),c=e instanceof S?e:new S(e[0],e[1],e[2]),u=t instanceof S?t:new S(t[0],t[1],t[2]),f=new S().subVectors(u,c),h=f.length();return l.position.copy(c).addScaledVector(f,.5),l.quaternion.setFromUnitVectors(new S(0,1,0),f.normalize()),l.scale.set(i,h,r??i),l.castShadow=a,n.add(l),l}function Lt(n,e,t,i,s=24,o=8,a=!0){const r=new Ol(e.map(u=>u instanceof S?u.clone():new S(u[0],u[1],u[2]))),l=new Gl(r,s,t,o,!1),c=new Y(l,i);return c.castShadow=a,n.add(c),{mesh:c,curve:r}}function o2(n=1,e=.3,t=.035){const i=`leaf${n}|${e}|${t}`;if(li.has(i))return li.get(i);const s=[[0,.14],[.16,.62],[.38,1],[.64,.86],[.86,.46],[1,.02]],o=[],a=[];s.forEach(([l,c],u)=>{const f=l*n,h=c*e*.5,d=-t*Math.sin(l*Se)+(l<.2?.02:0);if(o.push(-h,d,f,0,d+t*.85,f,h,d,f),u<s.length-1){const v=u*3,_=v+3;a.push(v,_,v+1,v+1,_,_+1),a.push(v+1,_+1,v+2,v+2,_+1,_+2)}});const r=new Ft;return r.setAttribute("position",new at(o,3)),r.setIndex(a),r.computeVertexNormals(),li.set(i,r),r}function ii(n,e,t,i=!1){const s=new Y(o2(n,e,.05),t);return s.castShadow=!0,i&&(s.scale.y=-1),s}const a2={duke:{name:"Duke Pellicano",body:"#fff8e8",shirt:{base:"#0b9d9a",mode:"tropical",colors:["#ffdd6a","#ff806b","#20c7bc","#07516a"]},hat:"cap",capColor:"#ffd34f",capBack:!0,glasses:"aviator",scarf:"#ff6e5b",chain:!0,limb:"#ffa13f"},babs:{name:"Babs Beakman",body:"#fff8e9",shirt:{base:"#a37bdd",mode:"floral",colors:["#fff2dd","#ffd26a","#ff93ad"]},hat:"sunhat",hatColor:"#ffecb7",ribbon:"#ff7f93",glasses:"round",glassesColor:"#ffd36a",limb:"#ffa348"},scooter:{name:"Scooter McGee",body:"#fff7e5",shirt:{base:"#ffd13f",mode:"dots",colors:["#ff734d","#274b9c"]},hat:"cap",capColor:"#ff6d4d",glasses:"shades",limb:"#ffa348"},chad:{name:"Chad Krill",body:"#fffaf0",shirt:{base:"#e34b48",mode:"stripes",colors:["#f8ebd3","#2852a6"]},hat:"sweatband",hatColor:"#ffe066",glasses:"sport",glassesColor:"#ff9f43",limb:"#ffab4e",crest:"#ff7a59"},brenda:{name:"Brenda Billworth",body:"#fff8ed",shirt:{base:"#ff5c9d",mode:"stripes",colors:["#fff1e2","#86217e"]},hat:"visor",hatColor:"#ffe168",glasses:"round",glassesColor:"#fff1d7",ponytail:"#ff85b2",limb:"#ffa348"},franny1:{name:"Franny Feathers",body:"#fff8e8",shirt:{base:"#22b5ae",mode:"floral",colors:["#fff4dd","#ffd15c","#ff7c86"]},hat:"flowercrown",glasses:"shades",limb:"#ffa348"},franny2:{name:"Tina Tailwind",body:"#fff6e3",shirt:{base:"#ff9654",mode:"floral",colors:["#fff1de","#32c4bc","#ffe16b"]},hat:"sunhat",hatColor:"#fff0c4",ribbon:"#20b6b0",glasses:"round",glassesColor:"#ffd46a",limb:"#ffa348"},countess:{name:"Countess von Pouch",body:"#fff8ee",shirt:{base:"#6334a4",mode:"diamond",colors:["#ffe294","#f1bedf"]},hat:"bighat",hatColor:"#51238d",ribbon:"#ffd36a",glasses:"round",glassesColor:"#ffdc82",plume:"#f4a6e6",limb:"#ffa348"},mayor:{name:"Mayor Mortimer",body:"#fff8e9",shirt:{base:"#27345f",mode:"suit",colors:["#ffd45a","#fff3d9","#1eb2b0"]},hat:"tophat",hatColor:"#253156",ribbon:"#ffce4d",glasses:"monocle",glassesColor:"#ffd35e",mustache:"#f4f0e8",sash:"#ffcf4c",chain:!0,limb:"#ffa348"},patrol:{name:"Bay Patrol",body:"#fff8e9",shirt:{base:"#1f376b",mode:"uniform",colors:["#91f4ea","#ffe377","#f8f3e0"]},hat:"police",hatColor:"#1c2e5c",ribbon:"#ffd25e",glasses:"shades",mustache:"#483527",badge:"#ffd25e",limb:"#ffa348"}},qt={sunny:{id:"sunny",name:"Sunny D.",value:0,tier:"starter",plate:"SUNNY D.",stats:{maxSpeed:15.2,accel:8.6,brake:19,reverse:5.2,reverseAccel:5.4,turn:2.26,boostSpeed:23.8,boostAccel:15.5},model:{kind:"cruiser",frame:"#ff744f",accent:"#ffd86a",accent2:"#1fc0b1",seat:"#2b3045",extras:["basketFish","rack","bell","tassels","fenders","rack","plate"]}},mint:{id:"mint",name:"Mint Condition",value:900,tier:"standard",plate:"MINT COND.",stats:{maxSpeed:15.5,accel:8.9,brake:19,reverse:5.2,reverseAccel:5.4,turn:2.32,boostSpeed:24.3,boostAccel:15.8},model:{kind:"cruiser",frame:"#78e0c0",accent:"#fbe9bd",accent2:"#ff7f95",seat:"#8a583e",extras:["basketFlowers","rack","bell","tassels","fenders","plate"]}},boom:{id:"boom",name:"Boom Box",value:1400,tier:"standard",plate:"BOOM BOX",stats:{maxSpeed:14.7,accel:8.2,brake:18,reverse:5,reverseAccel:5,turn:2.22,boostSpeed:23.2,boostAccel:15},model:{kind:"cargo",frame:"#ffd13f",accent:"#1e3155",accent2:"#ff6b4d",seat:"#262b3d",extras:["boombox","frontCrate","bell","flag","plate"]}},aero:{id:"aero",name:"Aero Guzzler",value:2200,tier:"sport",plate:"AERO 07",stats:{maxSpeed:18.8,accel:10.4,brake:20,reverse:4.4,reverseAccel:4.8,turn:1.98,boostSpeed:27.8,boostAccel:17},model:{kind:"road",frame:"#ef4c48",accent:"#f7f1e1",accent2:"#2e59b8",seat:"#1d2330",extras:["dropbars","bottle","number7","plate"]}},bomber:{id:"bomber",name:"Billworth Bomber",value:2600,tier:"sport",plate:"BOMBER",stats:{maxSpeed:17,accel:10.9,brake:20,reverse:4.8,reverseAccel:5,turn:2.1,boostSpeed:25.8,boostAccel:16.5},model:{kind:"ebike",frame:"#ff5c9d",accent:"#f6f0e3",accent2:"#782988",seat:"#262b3d",extras:["battery","deliveryBox","headlight","fenders","phone","plate"]}},tandem:{id:"tandem",name:"Double Trouble",value:3500,tier:"premium",plate:"2X TROUBLE",stats:{maxSpeed:15.9,accel:8.8,brake:18.5,reverse:4.8,reverseAccel:5,turn:2.02,boostSpeed:24.8,boostAccel:15.4},model:{kind:"tandem",frame:"#28bdb5",accent:"#ffe5a0",accent2:"#ff755f",seat:"#7d4f39",extras:["surfboard","rack","tassels","bell","plate"]}},royal:{id:"royal",name:"Royal Pouch",value:4800,tier:"premium",plate:"ROYAL POUCH",stats:{maxSpeed:16,accel:9.2,brake:19,reverse:5,reverseAccel:5.2,turn:2.18,boostSpeed:25.4,boostAccel:16.2},model:{kind:"vintage",frame:"#7438ab",accent:"#ffd36c",accent2:"#ff92c2",seat:"#3a224f",gold:!0,extras:["parasol","goldFenders","filigree","basketFlowers","bell","tassels","plate"]}},golden:{id:"golden",name:"Golden Beak",value:8e3,tier:"gold",plate:"GOLDEN BEAK",stats:{maxSpeed:18,accel:10.6,brake:21,reverse:5,reverseAccel:5.2,turn:2.12,boostSpeed:28,boostAccel:17.8},model:{kind:"chopper",frame:"#f7bd2f",accent:"#fff0b8",accent2:"#1c2d55",seat:"#f2bb58",gold:!0,extras:["sweptBars","bananaSeat","sissyBar","flagMayor","horn","bell","plate"]}},patrol:{id:"patrol",name:"Bay Patrol Interceptor",value:0,tier:"patrol",plate:"BAY PATROL",stats:{maxSpeed:15.4,accel:9.4,brake:21,reverse:5,reverseAccel:5.4,turn:2.36,boostSpeed:24.5,boostAccel:15.5},model:{kind:"patrol",frame:"#f3f4ef",accent:"#1a3e78",accent2:"#ff7758",seat:"#1d2740",extras:["patrol","fenders","rack","headlight","plate"]}},loaner:{id:"loaner",name:"The Squeaker",value:0,tier:"loaner",plate:"LOANER",stats:{maxSpeed:13.8,accel:8.3,brake:18.5,reverse:5,reverseAccel:5.2,turn:2.38,boostSpeed:22.4,boostAccel:15.2},model:{kind:"cruiser",frame:"#6ea9a0",accent:"#e7d4a5",accent2:"#c45a4b",seat:"#49392f",extras:["basketCrate","crookedRack","rust","bell","plate"]}}},r2=[{id:"babs",name:"Babs Beakman",bike:"mint",chars:["babs"],speed:4.25,route:"coastEast",spawn:{x:62,z:bi,dirX:-1,dirZ:0},barks:["HEY! THAT'S MY RIDE!","I JUST WAXED THAT!","SOMEONE CALL THE COAST GUARD!"]},{id:"scooter",name:"Scooter McGee",bike:"boom",chars:["scooter"],speed:5.75,route:"coastMid",spawn:{x:-10,z:bi,dirX:-1,dirZ:0},barks:["MY BOOM BOX!","NOT THE TAXI!","I HAD A PLAYLIST ON!"]},{id:"chad",name:"Chad Krill",bike:"aero",chars:["chad"],speed:10.15,route:"coast",spawn:{x:18,z:bi,dirX:-1,dirZ:0},barks:["BRO! MY PRs ARE RUINED!","THAT'S A RACE BIKE!","DO YOU EVEN KOM, BRO?"]},{id:"brenda",name:"Brenda Billworth",bike:"bomber",chars:["brenda"],speed:7.35,route:"center",spawn:{x:-35,z:ri,dirX:1,dirZ:0},barks:["THAT'S MY DELIVERY!","FISH DASH WILL FIND YOU!","OH, CLUCK OFF!"]},{id:"franny",name:"Franny Feathers +1",bike:"tandem",chars:["franny1","franny2"],speed:5.65,route:"midEast",spawn:{x:10,z:ri,dirX:1,dirZ:0},barks:["TANDEM DOWN!","WE WERE ON A DATE!","NOT THE SURFBOARD!"]},{id:"countess",name:"Countess von Pouch",bike:"royal",chars:["countess"],speed:4.72,route:"coastMid",spawn:{x:45,z:bi,dirX:-1,dirZ:0},barks:["HOW DARE YOU, PEASANT!","MY ROYAL POUCH!","I'LL HAVE YOUR TAIL FRIED!"]},{id:"mayor",name:"Mayor Mortimer",bike:"golden",chars:["mayor"],speed:6.9,route:"coast",spawn:{x:32,z:bi,dirX:-1,dirZ:0},barks:["MY GOLDEN BEAK!","VETO! VETO!","I'LL BUILD A WALL AROUND YOU!"]}],l2=[{id:"p1",name:"Officer Plume",route:"coastEast",spawn:{x:30,z:ri,dirX:1,dirZ:0}},{id:"p2",name:"Officer Sandpiper",route:"coast",spawn:{x:94,z:ri,dirX:1,dirZ:0}},{id:"p3",name:"Sergeant Seagull",route:"coastWest",spawn:{x:-50,z:bi,dirX:-1,dirZ:0}}],Li={starter:{label:"YOUR RIDE",color:"#f6efe2"},loaner:{label:"TUNA LOANER",color:"#d8c7a4"},standard:{label:"EASY PICKIN’",color:"#7ce4c6"},sport:{label:"FAST & FLASHY",color:"#6cc9ff"},premium:{label:"HIGH ROLLER",color:"#ff94d0"},gold:{label:"THE BIG ONE",color:"#ffd45a"},patrol:{label:"BAY PATROL",color:"#ff706a"}};function c2(n){const e=n.model.kind,t={wheelR:.58,rearR:.58,frontR:.58,rearZ:-.75,frontZ:.79,bbZ:-.06,bbY:.54,bbR:.26,seatZ:-.34,seatY:1.24,barZ:.48,barY:1.43,barW:.42,lean:.045};e==="road"?Object.assign(t,{wheelR:.55,rearR:.55,frontR:.55,rearZ:-.69,frontZ:.77,bbZ:-.05,bbY:.5,bbR:.24,seatZ:-.34,seatY:1.31,barZ:.58,barY:1.32,barW:.41,lean:.17}):e==="cargo"?Object.assign(t,{rearZ:-.83,frontZ:.87,bbZ:-.02,seatZ:-.41,barZ:.53,barY:1.42,barW:.45}):e==="ebike"?Object.assign(t,{wheelR:.57,rearR:.57,frontR:.57,rearZ:-.75,frontZ:.81,bbZ:-.06,bbY:.53,seatZ:-.36,seatY:1.27,barZ:.5,barY:1.44,lean:.09}):e==="tandem"?Object.assign(t,{wheelR:.57,rearR:.57,frontR:.57,rearZ:-1.27,frontZ:.94,bbZ:-.05,bbY:.54,seatZ:-.31,seatY:1.24,barZ:.5,barY:1.43,barW:.42}):e==="vintage"?Object.assign(t,{seatZ:-.37,seatY:1.25,barZ:.5,barY:1.46,barW:.44,bbZ:-.08}):e==="chopper"?Object.assign(t,{wheelR:.67,rearR:.67,frontR:.53,rearZ:-.94,frontZ:1,bbZ:-.1,bbY:.56,bbR:.25,seatZ:-.43,seatY:1.11,barZ:.62,barY:1.52,barW:.53,lean:-.035}):e==="patrol"&&Object.assign(t,{seatZ:-.34,seatY:1.27,barZ:.5,barY:1.46,barW:.43,bbZ:-.06,lean:.08});const i={seatZ:t.seatZ,seatY:t.seatY,barZ:t.barZ,barY:t.barY,barW:t.barW,bbZ:t.bbZ,bbY:t.bbY,bbR:t.bbR,lean:t.lean,wheelR:t.wheelR,phase:0},s=e==="tandem"?[{...i},{...i,seatZ:-1.05,barZ:-.56,barY:1.42,barW:.39,bbZ:-.83,phase:.35,lean:.03}]:[i];return{...t,kind:e,seats:s}}function xf(n,e,t,i,s,o){const a=new Ie,r=e==="road"||e==="tandem"&&!1,l=r?.043:e==="patrol"?.07:.068,c=k("#232833",{rough:.88,metal:0}),u=!r&&(e!=="patrol"||t.frame==="#f3f4ef")&&e!=="chopper"?!0:e==="chopper"||e==="patrol",f=new $e(n-l,l,10,38);f.rotateY(Se/2);const h=new Y(f,c);if(h.castShadow=!0,a.add(h),e==="road"){const p=new $e(n-l*1.8,.022,8,36);p.rotateY(Se/2);const w=new Y(p,i);a.add(w);const x=new $e(n-.13,.026,6,32);x.rotateY(Se/2);const y=new Y(x,s);a.add(y)}else{if(u){const x=new $e(n-l*1.35,.022,6,36);x.rotateY(Se/2);const y=new Y(x,k("#fff3d8",{rough:.8}));a.add(y)}const p=new $e(n-l*2.15,.018,6,36);p.rotateY(Se/2);const w=new Y(p,t.gold&&(e==="vintage"||e==="chopper")?o:i);a.add(w)}const d=new Nt(.065,.065,.18,12);d.rotateZ(Se/2);const v=new Y(d,i);a.add(v);const _=k(t.gold?"#ffd36a":"#d8dde3",{rough:.35,metal:t.gold?.75:.5}),g=12;for(let p=0;p<g;p++){const w=p/g*Se*2,x=new Y(_o(6),_);x.position.set(0,Math.cos(w)*(n-.08)*.5,Math.sin(w)*(n-.08)*.5),x.quaternion.setFromAxisAngle(new S(1,0,0),w),x.scale.set(.008,n-.09,.008),a.add(x)}return It(a),a}function wf(n,e){const t=new $e(n+.045,.04,6,26,Se*.94);t.rotateZ(Se*.03),t.rotateY(Se/2);const i=new Y(t,e);return i.castShadow=!0,i}function f2(n,e,t,i){const s=new Ie,o=k("#c8955d",{rough:.92}),a=k("#95643c",{rough:.92}),r=.62,l=.42,c=.46;if(n==="basketCrate"){const u=k("#b98c5c",{rough:.95});U(s,new S(r,.035,c),u,new S(0,-l/2,0)),U(s,new S(.035,l,c),u,new S(-r/2,0,0)),U(s,new S(.035,l,c),u,new S(r/2,0,0)),U(s,new S(r,l,.035),u,new S(0,0,-c/2)),U(s,new S(r,l,.035),u,new S(0,0,c/2));for(let f=-1;f<=1;f+=2)U(s,new S(r+.045,.045,.045),a,new S(0,l/2,f*c/2)),U(s,new S(.045,.045,c+.045),a,new S(f*r/2,l/2,0));for(let f=0;f<2;f++)fe(s,new S(-.12+f*.22,-.16,f?.06:-.05),new S(-.12+f*.22,.17,f?.06:-.05),.055,k(f?"#1fb6b0":"#ffbb54",{rough:.25,metal:.15}));return s}U(s,new S(r,.035,c),o,new S(0,-l/2,0)),U(s,new S(.035,l,c),a,new S(-r/2,0,0)),U(s,new S(.035,l,c),a,new S(r/2,0,0)),U(s,new S(r,l,.035),a,new S(0,0,-c/2)),U(s,new S(r,l,.035),a,new S(0,0,c/2));for(let u=0;u<4;u++){const f=-l/2+.06+u*(l-.12)/3,h=u%2?o:a;U(s,new S(r+.015,.034,.022),h,new S(0,f,c/2+.018),null,!1),U(s,new S(r+.015,.034,.022),h,new S(0,f,-c/2-.018),null,!1),U(s,new S(.022,.034,c+.015),h,new S(r/2+.018,f,0),null,!1),U(s,new S(.022,.034,c+.015),h,new S(-r/2-.018,f,0),null,!1)}if(U(s,new S(r+.05,.045,.05),a,new S(0,l/2,-c/2)),U(s,new S(r+.05,.045,.05),a,new S(0,l/2,c/2)),U(s,new S(.05,.045,c+.05),a,new S(-r/2,l/2,0)),U(s,new S(.05,.045,c+.05),a,new S(r/2,l/2,0)),n==="basketFish")for(let u=0;u<2;u++){const f=new Ie;Te(f,1,k(u?"#80bee2":"#a7d9ef",{rough:.25,metal:.5}),new S,{x:.075,y:.11,z:.28},14);const h=new Y(new un(.085,.16,4),k(u?"#5aa3d0":"#86c3e4",{rough:.3,metal:.4}));h.rotation.x=-Se/2,h.position.z=-.33,f.add(h),Te(f,.018,k("#162230",{rough:.3}),new S(.045,.04,.2),null,8,!1),Te(f,.018,k("#162230",{rough:.3}),new S(-.045,.04,.2),null,8,!1),f.position.set(u?.12:-.1,.09,u?.02:-.03),f.rotation.set(-.55,u?.25:-.2,u?.2:-.3),It(f),s.add(f)}else if(n==="basketFlowers"){const u=k("#2a8a53",{rough:.85}),f=[e.accent2||"#ff8aa5","#ffe178","#fff3da","#ff8c69"];for(let h=0;h<6;h++){const d=-.2+h%3*.2,v=-.09+Math.floor(h/3)*.17,_=.22+h%2*.1;fe(s,new S(d,-.1,v),new S(d*1.18,_,v*1.1),.012,u,6,!1);const g=new Ie,p=k(f[h%f.length],{rough:.7});for(let w=0;w<5;w++){const x=w/5*Se*2;Te(g,.062,p,new S(Math.cos(x)*.055,0,Math.sin(x)*.055),{x:1,y:.48,z:1},8,!1)}Te(g,.045,k("#ffd34f",{rough:.7}),new S(0,.025,0),{x:1,y:.65,z:1},8,!1),g.position.set(d*1.18,_,v*1.1),It(g),s.add(g)}}return s}function u2(n){const e=new Ie,t=k("#222a3c",{rough:.5,metal:.2}),i=k(n.accent2,{rough:.4,metal:.2});U(e,new S(.78,.47,.34),t,new S(0,.02,0)),U(e,new S(.82,.07,.38),i,new S(0,-.12,.01)),U(e,new S(.8,.07,.38),i,new S(0,.21,.01));const s=k("#111726",{rough:.55,metal:.3}),o=k("#505d78",{rough:.35,metal:.5});for(let l=-1;l<=1;l+=2){const c=new Y(new Nt(.145,.145,.05,24),s);c.rotation.x=Se/2,c.position.set(l*.22,.01,-.18),e.add(c);const u=new Y(new $e(.125,.018,6,24),o);u.position.set(l*.22,.01,-.21),e.add(u),Te(e,.05,o,new S(l*.22,.01,-.21),{x:1,y:1,z:.45},10,!1)}U(e,new S(.12,.15,.035),k("#111726",{rough:.35,metal:.2}),new S(0,.07,-.18)),U(e,new S(.07,.03,.045),k("#ff7ca5",{rough:.3,emissive:"#ff4c90",emissiveIntensity:.5}),new S(0,.09,-.2),null,!1),Lt(e,[new S(-.26,.25,0),new S(-.2,.36,0),new S(.2,.36,0),new S(.26,.25,0)],.026,i,16,6),fe(e,new S(.33,.24,.05),new S(.48,.78,.05),.012,i,6,!1);const a=[],r=["#ff5c9d","#ffd45a","#48e0d2","#ff5c9d","#48e0d2","#ffd45a"];for(let l=0;l<6;l++){const c=new Je({color:r[l],toneMapped:!1}),u=U(e,new S(.045,.028,.026),c,new S(-.185+l*.074,.16,-.185),null,!1);a.push(u)}return e.userData.leds=a,e}function h2(n,e){const t=new Ie,i=k(n,{rough:.35,metal:.05}),s=new Ri(.16,1.95,6,14),o=new Y(s,i);o.rotation.x=Se/2,o.scale.set(1.5,1,.34),o.castShadow=!0,t.add(o);const a=new Y(new Ri(.04,1.72,4,8),k(e,{rough:.4}));return a.rotation.x=Se/2,a.scale.set(.5,1,.35),a.position.set(0,.075,0),t.add(a),fe(t,new S(-.26,1.22,0),new S(.26,.95,0),.022,k("#f7ebd4",{rough:.8}),6,!1),t}function d2(){const n=new Ie,e=k("#ffd36c",{rough:.35,metal:.6});fe(n,new S(0,0,0),new S(0,1.8,0),.022,e,8);const t=new un(.62,.24,12,1,!0).toNonIndexed(),i=[new Xe("#ffd36c"),new Xe("#8b56c4"),new Xe("#fff1d7"),new Xe("#8b56c4")],s=t.attributes.position,o=new Float32Array(s.count*3);for(let l=0;l<s.count;l+=3){const c=i[l/3%i.length];for(let u=0;u<3;u++)o[(l+u)*3]=c.r,o[(l+u)*3+1]=c.g,o[(l+u)*3+2]=c.b}t.setAttribute("color",new sn(o,3)),t.computeVertexNormals();const a=new Y(t,new ke({vertexColors:!0,side:lt,roughness:.8}));a.position.y=1.86,a.castShadow=!0,n.add(a);const r=new Y(new $e(.59,.035,6,30),k("#ffd36c",{rough:.5,metal:.2}));return r.rotation.x=Se/2,r.position.y=1.74,n.add(r),Te(n,.065,k("#ffd36c",{rough:.3,metal:.7}),new S(0,2.02,0),null,12,!1),n}function $l(n){const e=n.model,t=e.kind,i=c2(n),s=new Ie,o=k(e.frame,{rough:e.gold?.24:t==="road"?.35:.42,metal:e.gold?.82:t==="road"?.35:.28}),a=k(e.accent,{rough:.34,metal:e.gold?.75:.42}),r=k(e.accent2,{rough:.44,metal:.15}),l=k(e.seat,{rough:.7,metal:.02}),c=k("#202736",{rough:.58,metal:.2}),u=k("#dfe5e8",{rough:.22,metal:.72}),f=k("#f8c442",{rough:.22,metal:.82}),h=e.gold?f:a,d=new S(0,i.rearR,i.rearZ),v=new S(0,i.frontR,i.frontZ),_=new S(0,i.bbY,i.bbZ),g=i.seats[0],p=new S(0,g.seatY-.05,g.seatZ+.05),w=new S(0,g.barY,g.barZ),x=new S(0,g.barY-.16,g.barZ-.08),y=new S(0,x.y-.35,x.z+.045),C=t==="road"?.032:t==="chopper"?.043:.04,A=xf(i.rearR,t,e,a,r,h);A.position.copy(d),s.add(A);const T=xf(i.frontR,t,e,a,r,h);if(T.position.copy(v),s.add(T),t==="cruiser"||t==="vintage"||t==="cargo")Lt(s,[p,new S(0,.94,.03),new S(0,.81,.27),y],C,o,22,10),Lt(s,[y,new S(0,.64,.42),new S(0,.51,.28),_],C*.95,o,20,10);else if(t==="chopper")Lt(s,[x,new S(0,1.19,.42),new S(0,.98,.02),p],C,o,24,10),Lt(s,[y,new S(0,.72,.56),new S(0,.55,.36),_],C,o,24,10);else if(t==="tandem"){fe(s,p,x,C,o,10),fe(s,y,_,C,o,10),fe(s,_,p,C,o,10);const q=i.seats[1],Z=new S(0,q.seatY-.05,q.seatZ+.05),he=new S(0,i.bbY,q.bbZ);fe(s,new S(0,_.y-.02,_.z),he,C,o,10),fe(s,he,Z,C,o,10),fe(s,new S(0,p.y-.13,p.z),new S(0,Z.y-.08,Z.z+.18),C*.82,o,10),fe(s,new S(0,q.barY-.02,q.barZ),new S(0,g.seatY-.09,g.seatZ),.032,o,10)}else fe(s,p,x,C,o,10),fe(s,y,_,C,o,10),fe(s,_,p,C,o,10);if(fe(s,_,d,C*.62,o,8),fe(s,p,d,C*.58,o,8),t==="tandem"){const q=i.seats[1],Z=new S(0,i.bbY,q.bbZ);fe(s,Z,d,C*.62,o,8),fe(s,new S(0,q.seatY-.05,q.seatZ+.05),d,C*.58,o,8)}fe(s,y,x,C*1.34,r,12),Lt(s,[y,new S(0,y.y-.18,v.z-.055),new S(0,v.y+.1,v.z-.02),v],C*.72,u,16,8),Te(s,.055,u,d,{x:.5,y:1,z:1},10,!1),Te(s,.052,u,new S(0,i.bbY,i.bbZ),{x:.7,y:1,z:1},10,!1);const I=new Y(new Nt(.085,.085,.24,14),r);I.rotation.z=Se/2,I.position.copy(_),s.add(I);for(let q=0;q<i.seats.length;q++){const Z=i.seats[q],he=new S(0,Z.seatY-.06,Z.seatZ+.05);fe(s,new S(0,Z.bbY,Z.bbZ),he,.028,u,8),Te(s,1,l,new S(0,Z.seatY,Z.seatZ),{x:.24,y:.09,z:t==="chopper"?.58:.38},18,!0),e.gold&&U(s,new S(.34,.025,.08),f,new S(0,Z.seatY-.02,Z.seatZ-.33),null,!1)}const M=t==="chopper"||t==="road"?u:o;fe(s,x,w.clone().add(new S(0,-.035,0)),.033,u,10);const b=k("#232735",{rough:.84,metal:0}),L=g.barW,F=g.barZ,O=g.barY;if(t==="road")for(let q=-1;q<=1;q+=2)Lt(s,[new S(0,O,F),new S(q*.2,O,F+.02),new S(q*.37,O-.02,F+.11),new S(q*.405,O-.17,F+.14),new S(q*.4,O-.3,F+.03),new S(q*.385,O-.32,F-.07)],.026,a,22,8),fe(s,new S(q*.402,O-.17,F+.14),new S(q*.395,O-.27,F-.01),.035,b,8,!1);else if(t==="chopper")for(let q=-1;q<=1;q+=2)Lt(s,[new S(0,O-.02,F),new S(q*.25,O+.09,F+.05),new S(q*.47,O+.11,F-.08),new S(q*.56,O+.08,F-.27)],.029,u,20,8),fe(s,new S(q*.47,O+.11,F-.08),new S(q*.57,O+.08,F-.29),.04,b,8,!1);else{Lt(s,[new S(-L,O,F+.035),new S(-L*.72,O,F),new S(L*.72,O,F),new S(L,O,F+.035)],.029,M,20,8);for(let q=-1;q<=1;q+=2)fe(s,new S(q*(L-.17),O,F+.032),new S(q*(L+.015),O,F+.036),.043,b,10,!1);t==="patrol"&&Lt(s,[new S(-L*.7,O,F+.02),new S(0,O+.1,F+.1),new S(L*.7,O,F+.02)],.022,u,16,6,!1)}const $=[],ee=t==="tandem"?2:1;for(let q=0;q<ee;q++){const Z=q===0?_:new S(0,i.bbY,i.seats[1].bbZ),he=new Ie;he.position.copy(Z);const Pe=e.gold?f:t==="road"?r:u,Oe=new Y(new $e(.14,.026,8,24),Pe);Oe.rotation.y=Se/2,Oe.position.x=.13,he.add(Oe);for(let pt=0;pt<3;pt++){const z=new Y(_o(6),Pe),Ut=pt/3*Se*2;z.position.set(.13,Math.cos(Ut)*.065,Math.sin(Ut)*.065),z.quaternion.setFromAxisAngle(new S(1,0,0),Ut),z.scale.set(.018,.13,.018),he.add(z)}fe(he,new S(-.15,0,0),new S(-.15,i.bbR,0),.025,u,8,!1),fe(he,new S(.15,0,0),new S(.15,-i.bbR,0),.025,u,8,!1),U(he,new S(.16,.035,.11),c,new S(-.23,i.bbR,0),null,!1),U(he,new S(.16,.035,.11),c,new S(.23,-i.bbR,0),null,!1),It(he),s.add(he),$.push(he),q===0&&(fe(s,new S(.11,Z.y+i.bbR+.13,Z.z),new S(.11,i.rearR+.075,i.rearZ),.012,c,6,!1),fe(s,new S(.11,Z.y-i.bbR-.135,Z.z),new S(.11,i.rearR-.075,i.rearZ),.012,c,6,!1))}const ie=n.plate||n.name.toUpperCase(),re=n.tier==="gold"?"#ffd45a":n.tier==="patrol"?"#d9efff":"#fff1d4",Q=Du(ie,re,"#142843"),me=t==="chopper"?1.13:.94,ve=i.rearZ-.4;U(s,new S(.42,.155,.035),c,new S(0,me,ve),null,!1);const Ae=new Y(new rt(.39,.13),new Je({map:Q,toneMapped:!1}));Ae.rotation.y=Se,Ae.position.set(0,me,ve-.022),s.add(Ae);const Ve={tassels:[],flags:[],leds:[],lights:null,headlight:null,parasol:null,boombox:null},Be=e.extras||[],ne=new S(0,O-.17,v.z+.28),oe=2*i.rearR+.09,W=i.rearZ-.03;let te=!1;for(const q of Be)if(q==="fenders"||q==="goldFenders"){const Z=q==="goldFenders"?f:t==="patrol"?r:a,he=wf(i.rearR,Z);he.position.set(0,d.y,d.z),s.add(he);const Pe=wf(i.frontR,Z);Pe.position.set(0,v.y,v.z),Pe.rotation.x=.65,s.add(Pe)}else if(q==="rack"||q==="crookedRack")te=!0,U(s,new S(.34,.035,.52),a,new S(0,oe,W),new S(0,0,q==="crookedRack"?.05:0),!1),fe(s,new S(-.16,oe,W-.2),new S(-.15,i.rearR,i.rearZ),.016,u,6,!1),fe(s,new S(.16,oe,W-.2),new S(.15,i.rearR,i.rearZ),.016,u,6,!1),fe(s,new S(-.16,oe,W+.22),new S(-.07,p.y-.1,p.z-.02),.016,u,6,!1),fe(s,new S(.16,oe,W+.22),new S(.07,p.y-.1,p.z-.02),.016,u,6,!1),t==="tandem"&&q==="rack"&&U(s,new S(.38,.035,.42),a,new S(0,oe,W),null,!1);else if(q==="basketFish"||q==="basketFlowers"||q==="basketCrate"||q==="frontCrate"){const Z=f2(q==="frontCrate"?"basketCrate":q,e);It(Z),Z.position.copy(ne),s.add(Z),fe(s,new S(-.18,ne.y+.18,ne.z-.22),new S(-.25,O-.03,F+.02),.018,u,6,!1),fe(s,new S(.18,ne.y+.18,ne.z-.22),new S(.25,O-.03,F+.02),.018,u,6,!1)}else if(q==="bell"){const Z=e.gold?f:u;Te(s,.055,Z,new S(-L*.68,O+.065,F+.015),{x:1,y:.72,z:1},12,!1),U(s,new S(.07,.018,.025),r,new S(-L*.74,O+.07,F-.02),null,!1)}else if(q==="tassels"){const Z=[e.accent2,e.accent,"#fff1d8"];for(let he=-1;he<=1;he+=2){const Pe=new Ie;Pe.position.set(he*L,O-.015,F+.045);for(let Oe=0;Oe<3;Oe++){const pt=U(Pe,new S(.022,.32,.012),k(Z[Oe%Z.length],{rough:.8}),new S(he*(Oe-1)*.028,-.17,-.01*Oe),null,!1);pt.rotation.z=he*-.05*(Oe-1)}It(Pe),s.add(Pe),Ve.tassels.push({g:Pe,phase:he*.8})}}else if(q==="flag"){fe(s,new S(.2,.95,W-.25),new S(.27,1.75,W-.3),.016,u,6,!1);const Z=new Ie;Z.position.set(.265,1.71,W-.295),U(Z,new S(.32,.21,.02),r,new S(.17,0,0),null,!1),Z.rotation.y=.38,s.add(Z),Ve.flags.push({g:Z,phase:1.2})}else if(q==="boombox"){te||U(s,new S(.38,.035,.55),a,new S(0,oe,W),null,!1);const Z=u2(e);It(Z),Z.position.set(0,oe+.255,W-.03),s.add(Z),Ve.boombox=Z,Ve.leds.push(...Z.userData.leds||[])}else if(q!=="dropbars"){if(q==="bottle")fe(s,new S(0,.82,.18),new S(0,1.1,.44),.062,r,12,!1),fe(s,new S(0,1.1,.44),new S(0,1.16,.485),.038,k("#f4f0e6",{rough:.6}),10,!1);else if(q==="number7"){const Z=en({title:"7",bg:"#f8f1df",fg:"#e94f4a",accent:"#1f3158",border:"#1f3158",width:128,height:128,fontSize:86,radius:16});U(s,new S(.24,.24,.024),k("#fff5df",{rough:.6}),new S(.06,.94,p.z-.03),new S(0,0,.1),!1);const he=new Y(new rt(.21,.21),new Je({map:Z,toneMapped:!1}));he.rotation.y=Se,he.position.set(.06,.94,p.z-.046),he.rotation.z=-.1,s.add(he)}else if(q==="battery")U(s,new S(.16,.22,.52),c,new S(0,.77,.2),new S(-.42,0,0)),U(s,new S(.175,.045,.34),k("#47f0df",{rough:.3,emissive:"#1fc1b9",emissiveIntensity:.6}),new S(0,.86,.2),new S(-.42,0,0),!1);else if(q==="deliveryBox"){const Z=new Ie;U(Z,new S(.62,.54,.5),k("#ffc94d",{rough:.72}),new S(0,.27,0)),U(Z,new S(.635,.12,.515),r,new S(0,.4,0)),U(Z,new S(.66,.07,.54),k("#fff3dd",{rough:.65}),new S(0,.58,0));const he=en({title:"FISH DASH",sub:"HOT & FRESH",bg:"#ff5c9d",fg:"#fff4dd",accent:"#ffe16c",border:"#ffe16c",width:512,height:320,fontSize:62,subSize:28,radius:20}),Pe=new Y(new rt(.56,.36),new Je({map:he,toneMapped:!1}));Pe.rotation.y=Se,Pe.position.set(0,.28,-.253),Z.add(Pe),Z.position.set(0,oe-.02,W+.02),s.add(Z),te||U(s,new S(.4,.035,.62),a,new S(0,oe-.025,W+.02),null,!1)}else if(q==="headlight"){fe(s,x.clone().add(new S(0,-.06,.08)),x.clone().add(new S(0,-.06,.2)),.085,u,14,!1);const Z=new Y(new Pi(.07,18),new Je({color:"#fff2b0",toneMapped:!1}));Z.position.copy(x).add(new S(0,-.06,.205)),s.add(Z),Ve.headlight=Z}else if(q==="phone")U(s,new S(.19,.025,.12),c,new S(0,O+.075,F+.02),new S(-.5,0,0),!1),U(s,new S(.16,.012,.09),k("#4ce8dc",{rough:.3,emissive:"#1bbeb8",emissiveIntensity:.6}),new S(0,O+.09,F+.025),new S(-.5,0,0),!1);else if(q==="surfboard"){const Z=h2("#ff8f62","#ffe074");It(Z),Z.position.set(.38,1.72,-.3),Z.rotation.set(.04,0,-.09),s.add(Z),fe(s,new S(.14,1.38,W+.26),new S(.44,1.82,-.22),.026,c,6,!1),fe(s,new S(.14,1.38,W-.3),new S(.44,1.98,-.38),.026,c,6,!1)}else if(q==="parasol"){const Z=d2();It(Z),Z.position.set(.13,1.01,W-.13),Z.rotation.set(-.2,0,-.14),s.add(Z),Ve.parasol=Z}else if(q==="filigree"){for(let Z=-1;Z<=1;Z+=2){const he=new Y(new $e(.11,.022,6,22,Se*1.45),f);he.position.set(Z*.06,.78,.08),he.rotation.y=Z*.3,he.rotation.z=.5*Z,s.add(he)}Te(s,.065,f,new S(0,1.02,.36),null,12,!1),U(s,new S(.02,.1,.52),f,new S(.113,i.bbY+.08,i.bbZ-.14),null,!1)}else if(q!=="sweptBars"){if(q==="bananaSeat")Te(s,1,l,new S(0,g.seatY-.01,g.seatZ-.13),{x:.26,y:.085,z:.68},18,!0);else if(q==="sissyBar"){for(let Z=-1;Z<=1;Z+=2)Lt(s,[new S(Z*.16,i.rearR,i.rearZ),new S(Z*.17,1.45,i.rearZ-.32),new S(Z*.13,2.12,i.rearZ-.4)],.03,u,16,8);fe(s,new S(-.15,2.08,i.rearZ-.398),new S(.15,2.08,i.rearZ-.398),.032,u,10,!1),fe(s,new S(-.15,1.74,i.rearZ-.36),new S(.15,1.74,i.rearZ-.36),.026,u,10,!1),U(s,new S(.32,.32,.08),l,new S(0,1.86,i.rearZ-.37),null,!1)}else if(q==="flagMayor"){fe(s,new S(0,2.1,i.rearZ-.4),new S(0,2.85,i.rearZ-.42),.024,f,8);const Z=en({title:"MAYOR",bg:"#fff1d5",fg:"#1b315b",accent:"#ffcc4f",border:"#1b315b",width:512,height:220,fontSize:92,sub:"4 VICE BAY",subSize:30,radius:14}),he=new Ie;he.position.set(0,2.62,i.rearZ-.42);const Pe=new Y(new rt(.58,.25),new Je({map:Z,side:lt,toneMapped:!1}));Pe.position.set(.32,.02,-.12),Pe.rotation.y=Math.PI+.35,he.add(Pe),s.add(he),Ve.flags.push({g:he,phase:2.1})}else if(q==="horn"){fe(s,new S(-.2,O-.12,F+.02),new S(-.34,O-.12,F+.1),.055,f,14,!1);const Z=new Y(new Nt(.095,.04,.14,16,1,!0),f);Z.rotation.x=Se/2,Z.rotation.z=-.5,Z.position.set(-.37,O-.12,F+.16),s.add(Z)}else if(q==="rust"){const Z=k("#9c5b32",{rough:.95});U(s,new S(.08,.16,.28),Z,new S(.01,.97,.15),new S(.2,.2,.1),!1),U(s,new S(.07,.22,.18),Z,new S(-.06,.66,-.31),null,!1),U(s,new S(.05,.09,.24),Z,new S(.26,.78,-.2),new S(0,0,.15),!1),U(s,new S(.02,.18,.26),k("#d6c596",{rough:.9}),new S(-.21,.92,-.1),new S(.08,0,.22),!1)}else if(q==="patrol"){U(s,new S(.24,.035,.42),a,new S(0,oe,W),null,!1),fe(s,new S(-.14,oe,W-.17),new S(0,oe+.26,W-.19),.016,u,6,!1),fe(s,new S(.14,oe,W-.17),new S(0,oe+.26,W-.19),.016,u,6,!1),U(s,new S(.54,.06,.16),c,new S(0,oe+.3,W-.2),null,!1);const Z=new Je({color:"#ff2b4f",toneMapped:!1}),he=new Je({color:"#2f77ff",toneMapped:!1});Te(s,.105,Z,new S(-.19,oe+.39,W-.2),{x:.9,y:.85,z:.85},16,!1),Te(s,.105,he,new S(.19,oe+.39,W-.2),{x:.9,y:.85,z:.85},16,!1);const Pe=Mo(),Oe=(z,Ut)=>{const ot=new Us({map:Pe,color:z,transparent:!0,opacity:.8,depthWrite:!1,blending:Ti,toneMapped:!1}),st=new go(ot);return st.position.set(Ut,oe+.39,W-.26),st.scale.set(1.3,1.3,1),s.add(st),st};Ve.lights={redMat:Z,blueMat:he,redGlow:Oe("#ff304c",-.19),blueGlow:Oe("#3d84ff",.19)};const pt=en({title:"BAY PATROL",bg:"#f2f3ed",fg:"#1b3f79",accent:"#ff7c5a",border:"#1b3f79",width:512,height:160,fontSize:78,radius:14});for(let z=-1;z<=1;z+=2){const Ut=new Y(new rt(.56,.2),new Je({map:pt,toneMapped:!1}));Ut.position.set(z*.2,.99,.02),Ut.rotation.y=z*Se/2,s.add(Ut),U(s,new S(.025,.26,.66),a,new S(z*.18,.98,.02),null,!1)}U(s,new S(.3,.22,.25),a,new S(0,oe+.02,W+.19)),U(s,new S(.05,.16,.26),r,new S(-.16,oe+.03,W+.19),null,!1),U(s,new S(.05,.16,.26),r,new S(.16,oe+.03,W+.19),null,!1)}}}return s.traverse(q=>{q.isMesh&&(q.frustumCulled=!0)}),It(s),{group:s,spec:n,cfg:i,wheels:[A,T],cranks:$,anim:Ve,spin:0,rearWheel:A,frontWheel:T}}function vr(n,{time:e,speedNorm:t,cadence:i,dt:s=0,pedaling:o=!0,boosting:a=!1,sirenPhase:r=0,lightsActive:l=!1}){const c=Math.min(1.25,Math.abs(t)/24);if(s>0){n.spin+=t*s/Math.max(.45,n.cfg.wheelR);for(const f of n.wheels)f.rotation.x=n.spin}for(const f of n.cranks)f.rotation.x=i;const u=n.anim;for(const f of u.tassels)f.g.rotation.x=.28+Math.sin(e*8+f.phase)*.12-c*.34,f.g.rotation.z=Math.sin(e*6.3+f.phase)*.1;for(const f of u.flags)f.g.rotation.x=Math.sin(e*5+f.phase)*.1+Math.sin(e*11+f.phase)*.04,f.g.rotation.z=Math.sin(e*7+f.phase)*.06;if(u.parasol&&(u.parasol.rotation.z=-.14+Math.sin(e*3.5)*.035+Math.sin(e*8)*c*.025,u.parasol.rotation.x=-.2+Math.sin(e*2.8+1)*.025),u.leds.length&&u.leds.forEach((f,h)=>{f.scale.y=.5+Math.abs(Math.sin(e*(5.2+h*.7)+h*1.3))*(a?1.5:.9)+(h%2?.5:0)*Math.max(0,Math.sin(e*9+h))}),u.lights){const f=u.lights,h=l?Math.sin(r*9)>0:!0,d=l?!h:!0;f.redMat.color.set(h?"#ff2a4a":"#4e1322"),f.blueMat.color.set(d?"#2d7aff":"#162a60"),f.redGlow.material.opacity=h?.9:.12,f.blueGlow.material.opacity=d?.9:.12;const v=1.15+(l?.25*Math.abs(Math.sin(r*12)):0);f.redGlow.scale.set(v,v,1),f.blueGlow.scale.set(v,v,1)}}function p2(n,e){const t=new Ie,i=e.hatColor||"#ffd45a",s=k(i,{rough:.68}),o=k(e.ribbon||"#ff826d",{rough:.55});k("#fff8e8",{rough:.85});const a=e.hat;if(a==="cap"){const r=new Y(new Vt(.295,26,14,0,Se*2,0,Se/2),s);r.scale.set(1,.65,1.03),r.position.set(0,.16,0),r.castShadow=!0,t.add(r);const l=Te(t,1,s,new S(0,.2,e.capBack?-.27:.27),{x:.29,y:.032,z:.19},20,!0);if(l.rotation.x=e.capBack?-.12:.12,Te(t,.038,o,new S(0,.355,0),null,10,!1),e.capBack){const c=new Y(new $e(.275,.025,6,24,Se*.8),k("#1f2b46",{rough:.6}));c.rotation.x=Se/2,c.rotation.z=Se+.3,c.position.y=.18,t.add(c)}else U(t,new S(.2,.085,.035),o,new S(0,.26,.277),new S(-.12,0,0),!1)}else if(a==="sunhat"){t.rotation.set(-.08,.08,-.11);const r=k("#ffe8b6",{rough:.86}),l=new Y(new Nt(.62,.66,.035,36),r);l.position.y=.21,l.castShadow=!0,t.add(l);const c=new Y(new Vt(.3,26,14,0,Se*2,0,Se*.54),s);c.scale.set(1,.72,1.03),c.position.y=.235,c.castShadow=!0,t.add(c);const u=new Y(new $e(.286,.036,8,28),o);u.rotation.x=Se/2,u.position.y=.305,t.add(u),Te(t,1,o,new S(-.3,.33,.09),{x:.11,y:.055,z:.06},12,!1),Te(t,1,o,new S(-.34,.25,.11),{x:.06,y:.14,z:.03},12,!1),Te(t,.035,k("#ffe178",{rough:.4}),new S(-.3,.33,.13),null,8,!1)}else if(a==="bighat"){t.rotation.set(-.09,.05,-.16);const r=k(i,{rough:.62}),l=new Y(new Nt(.72,.82,.045,40),r);l.position.y=.23,l.castShadow=!0,t.add(l);const c=new Y(new $e(.74,.022,6,40),o);c.rotation.x=Se/2,c.position.y=.258,t.add(c);const u=new Y(new Vt(.36,26,16,0,Se*2,0,Se*.56),s);u.scale.set(1,.9,1.02),u.position.y=.25,u.castShadow=!0,t.add(u);const f=new Y(new $e(.335,.044,8,28),o);f.rotation.x=Se/2,f.position.y=.345,t.add(f);const h=new ke({color:e.plume||"#f0a0e0",roughness:.7,side:lt});for(let d=0;d<3;d++){const v=ii(.72-d*.1,.26,h);v.position.set(.2+d*.03,.5,0),v.rotation.order="YXZ",v.rotation.set(-.75-d*.12,2+d*.25,.35),t.add(v)}Te(t,.065,k("#ffd45a",{rough:.2,metal:.8}),new S(.22,.42,.25),{x:1,y:1,z:.5},12,!1)}else if(a==="tophat"){t.rotation.set(-.02,.05,-.08);const r=new Y(new Nt(.275,.295,.48,28),s);r.position.y=.49,r.castShadow=!0,t.add(r);const l=new Y(new Nt(.283,.283,.035,28),s);l.position.y=.74,t.add(l);const c=new Y(new Nt(.42,.44,.04,32),s);c.position.y=.275,c.castShadow=!0,t.add(c);const u=new Y(new Nt(.299,.301,.105,28,1,!0),o);u.position.y=.34,t.add(u),U(t,new S(.11,.1,.035),k("#ffe06a",{rough:.25,metal:.75}),new S(0,.34,.295),null,!1),U(t,new S(.18,.11,.02),k("#ff7461",{rough:.65}),new S(.17,.37,.235),new S(0,.6,.14),!1)}else if(a==="police"){t.rotation.set(-.02,0,0);const r=new Y(new Vt(.305,26,14,0,Se*2,0,Se*.55),s);r.scale.set(1,.74,1.04),r.position.y=.17,r.castShadow=!0,t.add(r);const l=new Y(new Nt(.312,.314,.085,28,1,!0),k("#101b35",{rough:.55}));l.position.y=.252,t.add(l);const c=new Y(new $e(.29,.018,6,26),o);c.rotation.x=Se/2,c.position.y=.302,t.add(c);const u=Te(t,1,k("#131c33",{rough:.48}),new S(0,.205,.28),{x:.3,y:.035,z:.2},20,!0);u.rotation.x=.16;const f=new Y(new Pi(.065,8),k("#ffd25e",{rough:.25,metal:.7}));f.position.set(0,.335,.275),f.rotation.x=-.2,t.add(f),Te(t,.042,k("#fff2ba",{rough:.3,metal:.5}),new S(0,.47,0),{x:1,y:.5,z:1},10,!1)}else if(a==="visor"){const r=Te(t,1,s,new S(0,.18,.26),{x:.31,y:.032,z:.22},20,!0);r.rotation.x=.14;const l=new Y(new $e(.268,.038,8,26),s);l.rotation.x=Se/2,l.position.y=.17,t.add(l),U(t,new S(.12,.06,.04),o,new S(0,.2,.275),null,!1)}else if(a==="sweatband"){const r=new Y(new $e(.264,.042,8,26),s);r.rotation.x=Se/2,r.position.y=.15,t.add(r),Te(t,.06,s,new S(0,.14,-.27),null,10,!1);for(let l=-1;l<=1;l+=2){const c=U(t,new S(.065,.3,.02),s,new S(l*.07,0,-.3),new S(.3,0,l*.35),!1);c.castShadow=!1}}else if(a==="flowercrown"){const r=new Y(new $e(.266,.036,8,28),k("#3f8f58",{rough:.8}));r.rotation.x=Se/2,r.position.y=.2,t.add(r);const l=["#fff0d0","#ffd35e","#ff88a6","#fff0d0","#ffd35e","#ff88a6","#fff0d0"];for(let c=0;c<7;c++){const u=c/7*Se*2,f=new Ie,h=k(l[c],{rough:.72});for(let d=0;d<5;d++){const v=d/5*Se*2;Te(f,.05,h,new S(Math.cos(v)*.045,0,Math.sin(v)*.045),{x:1,y:.55,z:1},8,!1)}Te(f,.034,k("#ffb932",{rough:.7}),new S(0,.015,0),{x:1,y:.65,z:1},8,!1),f.position.set(Math.sin(u)*.255,.245,Math.cos(u)*.255),t.add(f)}}return n.add(t),t}function m2(n,e){const t=e.glasses,i=new Ie,s=k(e.glassesColor||"#ffd36a",{rough:.28,metal:.72}),o=new ke({color:"#192a38",roughness:.15,metalness:.55,emissive:"#0a1720",emissiveIntensity:.35});if(!t)return null;if(t==="aviator"){for(let a=-1;a<=1;a+=2){const r=Te(i,.1,o,new S(a*.12,.075,.238),{x:.95,y:.67,z:.22},16,!1);r.rotation.y=a*.22;const l=U(i,new S(.19,.025,.035),s,new S(a*.12,.147,.236),null,!1);l.rotation.y=a*.22,fe(i,new S(a*.215,.085,.21),new S(a*.252,.065,-.03),.018,s,6,!1),U(i,new S(.08,.018,.018),k("#ffe4a8",{rough:.2,emissive:"#ffbb6e",emissiveIntensity:.25}),new S(a*.1,.09,.264),new S(0,a*.2,-.55),!1)}fe(i,new S(-.035,.095,.255),new S(.035,.095,.255),.016,s,6,!1)}else if(t==="round"){for(let a=-1;a<=1;a+=2){const r=new Y(new $e(.082,.02,8,24),s);r.position.set(a*.118,.075,.252),r.rotation.y=a*.22,r.castShadow=!1,i.add(r);const l=new Y(new Pi(.07,20),o);l.position.set(a*.118,.075,.249),l.rotation.y=a*.22,i.add(l),U(i,new S(.055,.018,.015),k("#fff4da",{rough:.2,emissive:"#ffe3a0",emissiveIntensity:.2}),new S(a*.1,.095,.267),new S(0,a*.22,-.6),!1),fe(i,new S(a*.2,.09,.22),new S(a*.25,.065,-.04),.017,s,6,!1)}fe(i,new S(-.04,.085,.26),new S(.04,.085,.26),.015,s,6,!1)}else if(t==="shades"){for(let a=-1;a<=1;a+=2){const r=U(i,new S(.2,.088,.046),o,new S(a*.117,.078,.248),null,!1);r.rotation.y=a*.24,r.rotation.z=-a*.06,U(i,new S(.075,.017,.02),k("#6c96ab",{rough:.18,metal:.4,emissive:"#5d9ab3",emissiveIntensity:.25}),new S(a*.095,.102,.273),new S(0,a*.24,-.52),!1),fe(i,new S(a*.218,.085,.225),new S(a*.258,.065,-.035),.02,k("#171d2d",{rough:.4}),6,!1)}U(i,new S(.085,.032,.04),k("#171d2d",{rough:.4}),new S(0,.095,.254),null,!1)}else if(t==="sport"){const a=new ke({color:"#ff8a32",roughness:.12,metalness:.65,emissive:"#b9500f",emissiveIntensity:.35}),r=new Y(new Vt(.25,20,12,.35,Se*.72,1.25,.55),a);r.scale.set(1.05,.66,.68),r.position.set(0,.08,.045),i.add(r),Lt(i,[new S(-.022,.105,.273),new S(0,.135,.282),new S(.022,.105,.273)],.018,s,8,6,!1),U(i,new S(.23,.025,.035),s,new S(0,.132,.236),null,!1);for(let l=-1;l<=1;l+=2)fe(i,new S(l*.22,.085,.17),new S(l*.255,.065,-.04),.016,s,6,!1)}else if(t==="monocle"){const a=new Y(new $e(.087,.021,8,24),s);a.position.set(.122,.078,.255),a.rotation.y=.22,i.add(a);const r=new Y(new Pi(.073,20),new ke({color:"#d8f1f5",roughness:.05,metalness:.35,transparent:!0,opacity:.42}));r.position.set(.122,.078,.25),r.rotation.y=.22,i.add(r),Lt(i,[new S(.2,.02,.235),new S(.275,-.1,.2),new S(.285,-.24,.14),new S(.25,-.35,.08)],.012,s,16,6,!1),U(i,new S(.18,.035,.04),k("#f5f0e3",{rough:.8}),new S(-.12,.19,.22),new S(0,0,.22),!1)}return n.add(i),i}function g2(n,e,t){const i={};for(const s of[-1,1]){const o=new Y(_o(10),e),a=new Y(_o(10),e),r=new Y(da(10),e),l=new Y(da(10),e),c=new Ie,u=new Y(da(14),t);u.scale.set(.16,.06,.3),u.castShadow=!0,c.add(u);for(let f=-1;f<=1;f++){const h=new Y(new un(.055,.2,5),t);h.rotation.x=Se/2,h.position.set(f*.095,-.01,.27),h.scale.z=.55,c.add(h)}It(c),o.castShadow=a.castShadow=r.castShadow=l.castShadow=!0,r.scale.setScalar(.085),l.scale.setScalar(.1),n.add(o,a,r,l,c),i[s]={thigh:o,shin:a,knee:r,hip:l,foot:c}}return i}function Kl(n,e,t={}){const i=a2[n],s=new Ie,o=(t.seed??0)+n.length*.37,a=.56,r=e.seatY+.62,l=e.seatZ-.03,c=k(i.body||"#fff8e8",{rough:.84,metal:.02}),u=new ke({color:i.body||"#fff8e8",roughness:.85,metalness:.02,side:lt}),f=new Ie;f.position.set(0,r,l),f.rotation.x=e.lean,s.add(f),Te(f,a,c,new S(0,0,0),{x:.88,y:1.03,z:1.1},28,!0);const h=Eu(i.shirt),d=new ke({map:h,roughness:.8,metalness:.02,side:Fn}),v=new Vt(.572,32,20,0,Se*2,Se*.36,Se*.47),_=new Y(v,d);_.scale.set(.88,1.03,1.1),_.castShadow=!0,f.add(_);const g=new Y(new $e(.185,.04,8,24),k(i.ribbon||i.shirt.base,{rough:.7}));g.rotation.x=Se/2-.2,g.position.set(0,.45,.25),f.add(g);const p=new Ie;p.position.set(0,-.03,-.5),f.add(p);for(let W=-2;W<=2;W++){const te=ii(.86-Math.abs(W)*.06,.3,u);te.rotation.order="YXZ",te.rotation.set(-.2-Math.abs(W)*.04,Se+W*.22,0),te.position.set(W*.045,0,0),p.add(te)}const w=new Ie;w.position.set(0,.34,.25),f.add(w),Lt(w,[new S(0,-.07,-.02),new S(0,.25,-.07),new S(0,.56,.06),new S(0,.68,.31)],.155,c,22,14,!0);const x=new Ie;x.position.set(0,.72,.36),w.add(x),Te(x,.275,c,new S(0,0,0),{x:1,y:.98,z:1.04},28,!0);for(let W=-1;W<=1;W+=2){const te=ii(.28,.14,u);te.rotation.order="YXZ",te.rotation.set(-.1,Se+W*.65,W*.25),te.position.set(W*.19,-.05,-.13),x.add(te)}const y=k("#121725",{rough:.25,metal:.05}),C=new Je({color:"#ffffff"});for(let W=-1;W<=1;W+=2)Te(x,.088,k("#fffaf0",{rough:.4}),new S(W*.178,.075,.165),{x:.8,y:1,z:.55},14,!1),Te(x,.05,y,new S(W*.197,.075,.21),{x:.8,y:1,z:.6},12,!1),Te(x,.017,C,new S(W*.213,.092,.236),null,8,!1);for(let W=-1;W<=1;W+=2){const te=U(x,new S(.16,.034,.05),k(i.brow||"#f3e7d4",{rough:.85}),new S(W*.13,.2,.195),new S(0,W*.2,-W*.24),!1);te.castShadow=!1}const A=m2(x,i),T=new ke({color:"#ffc44a",roughness:.42,metalness:.04,emissive:"#b46412",emissiveIntensity:.06}),I=new ke({color:"#ff9848",roughness:.5,metalness:.02,emissive:"#b43f12",emissiveIntensity:.08}),M=new Ie;M.position.set(0,.015,.17),x.add(M);const b=[{z:0,w:.195,top:.105,bot:-.035},{z:.38,w:.175,top:.09,bot:-.035},{z:.76,w:.135,top:.042,bot:-.06},{z:1.02,w:.075,top:-.012,bot:-.1},{z:1.12,w:.03,top:-.075,bot:-.19},{z:1.13,w:.012,top:-.17,bot:-.235}],L=[],F=[];b.forEach((W,te)=>{if(L.push(0,W.top+.032,W.z,-W.w,W.top,W.z,-W.w*.86,W.bot,W.z,W.w*.86,W.bot,W.z,W.w,W.top,W.z),te<b.length-1){const q=te*5,Z=q+5;for(let he=0;he<5;he++){const Pe=(he+1)%5;F.push(q+he,q+Pe,Z+he,q+Pe,Z+Pe,Z+he)}}});const O=new Ft;O.setAttribute("position",new at(L,3)),O.setIndex(F),O.computeVertexNormals();const $=new Y(O,T);$.castShadow=!0,M.add($),Te(M,.06,k("#f38b2e",{rough:.45}),new S(0,-.16,1.1),{x:.65,y:1.15,z:1.1},12,!1),U(M,new S(.03,.025,.62),k("#ffe48a",{rough:.45}),new S(0,.11,.36),new S(.075,0,0),!1);const ee=new Ie;ee.position.set(0,-.02,.17),x.add(ee);const ie=Te(ee,.22,I,new S(0,-.175,.6),{x:.98,y:1.1,z:2.55},28,!0),re=ie.scale.clone();U(ee,new S(.35,.045,.9),k("#ffd35e",{rough:.48}),new S(0,-.055,.54),new S(.02,0,0),!1);for(let W=-1;W<=1;W+=2)Te(M,.022,k("#744016",{rough:.7}),new S(W*.06,.115,.18),{x:1,y:.3,z:1.3},8,!1);if(i.mustache){const W=new ke({color:i.mustache,roughness:.86,side:lt});for(let te=-1;te<=1;te+=2){const q=ii(.28,.12,W);q.rotation.order="YXZ",q.rotation.set(-1.25,Se+te*.38,-te*.45),q.position.set(te*.03,.01,.235),x.add(q)}}const Q=p2(x,i);if(i.ponytail){const W=new ke({color:i.ponytail,roughness:.82,side:lt}),te=new Y(new $e(.07,.028,6,16),k("#fff1d6",{rough:.6}));te.position.set(0,.13,-.28),te.rotation.x=.4,x.add(te);for(let q=0;q<3;q++){const Z=ii(.52-q*.07,.19,W);Z.rotation.order="YXZ",Z.rotation.set(.95+q*.08,Se-.15+q*.28,.12),Z.position.set(0,.14,-.29),x.add(Z)}}if(i.crest){const W=new ke({color:i.crest,roughness:.8,side:lt});for(let te=0;te<3;te++){const q=ii(.27,.1,W);q.rotation.order="YXZ",q.rotation.set(-.25,Se+(te-1)*.2,(te-1)*.2),q.position.set((te-1)*.04,.24,0),x.add(q)}}let me=null;if(i.scarf){me=new Ie,me.position.set(0,.44,.13);const W=new ke({color:i.scarf,roughness:.78,side:lt}),te=new Y(new $e(.205,.06,8,24),W);te.rotation.x=Se/2-.16,te.position.set(0,.02,.11),f.add(te);for(let q=0;q<2;q++){const Z=ii(.86-q*.12,.2,W);Z.rotation.order="YXZ",Z.rotation.set(.1,Se+(q?.28:-.2),0),Z.position.set(q?.035:-.035,0,0),me.add(Z)}f.add(me)}if(i.chain){const W=k("#ffd45a",{rough:.25,metal:.78}),te=new Y(new $e(.255,.026,6,26,Se*1.05),W);te.position.set(0,.28,.2),te.rotation.set(.35,0,Se*.98),f.add(te),Te(f,.062,W,new S(0,-.02,.575),{x:1,y:1.15,z:.35},12,!1)}if(i.sash){const W=k(i.sash,{rough:.62});U(f,new S(.145,1.02,.045),W,new S(.06,.02,-.588),new S(0,0,.55),!1),U(f,new S(.145,1.02,.045),W,new S(.06,.02,.6),new S(0,0,-.55),!1)}if(n==="patrol"){const W=en({title:"BAY PATROL",bg:"#ffd45a",fg:"#1b335c",accent:"#fff3da",border:"#1b335c",width:512,height:180,fontSize:78,radius:16}),te=new Y(new rt(.42,.15),new Je({map:W,toneMapped:!1}));te.rotation.y=Se,te.position.set(0,.17,-.608),f.add(te)}const ve={},Ae=new S(e.barW*.93,e.barY-r,e.barZ-l);for(const W of[-1,1]){const te=new Ie;te.position.set(W*.39,.24,.12),f.add(te);const Z=new S(W*Ae.x,Ae.y,Ae.z).clone().sub(te.position),he=new S(W*.25,-.13,.25);Lt(te,[new S(0,0,0),new S(W*.15,-.1,.16),he,Z.clone().multiplyScalar(.76).add(new S(W*.01,.01,.02)),Z],.105,c,20,10,!0),Te(te,.105,c,Z,{x:1.05,y:.82,z:1.08},14,!0);for(let Pe=0;Pe<3;Pe++){const Oe=ii(.32,.13,u);Oe.rotation.order="YXZ",Oe.rotation.set(-.62-Pe*.06,Se-W*(.2+Pe*.14),W*.1),Oe.position.copy(Z).add(new S(W*.045,.025,-.02)),te.add(Oe)}for(let Pe=0;Pe<3;Pe++){const Oe=ii(.68-Pe*.07,.21,u);Oe.rotation.order="YXZ",Oe.rotation.set(1.12+Pe*.04,Se+W*(.12+Pe*.1),W*.08),Oe.position.set(W*.08,-.07-Pe*.025,-.02),te.add(Oe)}ve[W]=te}const Ve=k(i.limb||"#ffa13f",{rough:.62,metal:.02}),Be=k("#f18d35",{rough:.58,metal:.02}),ne=g2(s,Ve,Be);It(f),It(p),It(x),A&&It(A),It(M),It(ee,{skip:new Set([ie])}),It(Q);for(const W of[-1,1])It(ve[W]);return{root:s,charKey:n,ch:i,seed:o,bodyGroup:f,bodyBaseY:r,bodyBaseZ:l,lean:e.lean,neckPivot:w,head:x,upperBeak:M,jaw:ee,pouch:ie,pouchBaseScale:re,glasses:A,hat:Q,tail:p,scarf:me,wings:ve,legs:ne,seat:e,cadenceAngle:t.phase||0,mouthOpen:0,lookBias:t.lookBias??-.27}}const v2=new S,_2=new S,ta=new S;new S;const x2=new S(0,1,0);function yf(n,e,t,i){ta.subVectors(t,e);const s=ta.length();n.position.copy(e).addScaledVector(ta,.5),n.quaternion.setFromUnitVectors(x2,ta.normalize()),n.scale.set(i,s,i)}function bf(n,e,t,i){const s=n.seat,o=n.legs[e],a=e*.205,r=s.seatY+.2,l=s.seatZ+.045,c=s.bbR;let u=e*.3,f=s.bbY+c*Math.cos(t)+.015,h=s.bbZ+c*Math.sin(t)+.03;if(i.kick>0&&i.kickSide===e){const ee=Math.sin(Math.min(1,Math.max(0,i.kick))*Se);u=e*(.3+.92*ee),f+=.28*ee,h+=.16*ee}const d=.6,v=.62;let _=f-r,g=h-l,p=Math.hypot(_,g);const w=d+v-.01;if(p>w){const ee=w/p;_*=ee,g*=ee,p=w,f=r+_,h=l+g}const x=_/p,y=g/p,C=(d*d-v*v+p*p)/(2*p),A=Math.sqrt(Math.max(0,d*d-C*C)),T=y,I=-x,M=a+(u-a)*.5+e*.04,b=r+x*C+T*A,L=l+y*C+I*A,F=v2.set(a,r,l),O=_2.set(M,b,L);yf(o.thigh,F,O,.092);const $=new S(u,f,h);yf(o.shin,O,$,.075),o.knee.position.copy(O),o.hip.position.copy(F),o.foot.position.set(u+e*.01,f-.035,h+.075),o.foot.rotation.x=-.12+Math.cos(t)*.16,o.foot.rotation.y=e*.06}function pa(n,e){const{time:t=0,speed:i=0,speedNorm:s=0,pedaling:o=!0,boosting:a=!1,steer:r=0,kick:l=0,kickSide:c=1,dazed:u=0,wreck:f=!1,mouthOpen:h=0,cadenceDelta:d=0,idle:v=!1}=e;d&&(n.cadenceAngle+=d*(n.seat.phase,1));const _=n.cadenceAngle,g=o&&!f?1:0,p=l>0?Math.sin(Math.min(1,Math.max(0,l))*Se):0,w=Math.sin(_*2+n.seed)*(.018+.014*(g?1:.3)),x=n.bodyGroup;f?(x.position.set(0,n.bodyBaseY,n.bodyBaseZ),x.rotation.x=n.lean+.25+Math.sin(t*9+n.seed)*.12,x.rotation.z=Math.sin(t*8+n.seed)*.18,x.rotation.y=Math.sin(t*7+n.seed)*.12):(x.position.y=n.bodyBaseY+w-(a?.02:0),x.position.z=n.bodyBaseZ,x.rotation.x=n.lean+(g?.022:.01)+(a?.09:0)+Math.sin(_*2+n.seed)*.012+(u?Math.sin(t*7)*.09*u:0),x.rotation.z=r*.13+c*p*.16+(u?Math.sin(t*10+1)*.12*u:0),x.rotation.y=Math.sin(_+n.seed)*.022*(g?1:.25));const y=n.neckPivot,C=n.lookBias+Math.sin(t*.85+n.seed*2)*.06+r*.08-(a?.1:0);y.rotation.y=f?Math.sin(t*6+n.seed)*.25:C-.04*Math.sin(_*2)*g,y.rotation.x=f?-.1+Math.sin(t*8)*.08:(g?.028+Math.sin(_*2+n.seed)*.018:.02)+(a?.1:0)-p*.1,y.rotation.z=f?0:r*.055+(u?Math.sin(t*11)*.14*u:0);const A=n.head;A.rotation.x=.035+Math.sin(t*1.6+n.seed)*.035*(v?1:.5)+p*.14,A.rotation.y=Math.sin(t*1.1+n.seed*1.7)*.035,A.rotation.z=r*.05+(f?Math.sin(t*12)*.2:0),n.hat&&(n.hat.rotation.x=Math.sin(t*2.2+n.seed)*.018+(a?-.06:0)+(f?-.12:0));const T=Math.min(1,Math.max(h,n.mouthOpen));n.upperBeak.rotation.x=-.055*T+Math.sin(t*2.1+n.seed)*.01-(a?.015:0),n.jaw.rotation.x=.1*T+Math.sin(t*2.6+n.seed)*.018+(a?.025:0);const I=1+Math.sin(t*5+n.seed+_*.6)*.035+s*.035+(a?.03:0);if(n.pouch.scale.set(n.pouchBaseScale.x,n.pouchBaseScale.y*I,n.pouchBaseScale.z*(1+Math.sin(t*4.5+_)*.012)),n.pouch.rotation.x=-.02+Math.sin(t*4.3+n.seed)*.014-.05*T,n.tail.rotation.y=Math.sin(t*3.6+n.seed)*.1+r*.17,n.tail.rotation.x=.07+Math.sin(t*3+n.seed)*.05+s*.12,n.scarf){const L=f?.6+Math.sin(t*13)*.3:.14+s*.58+(a?.34:0);n.scarf.rotation.x=L+Math.sin(t*(7+s*5)+n.seed)*.14,n.scarf.rotation.z=r*.3+Math.sin(t*5.2)*.07,n.scarf.children.forEach((F,O)=>{F.rotation.x=Math.sin(t*9+O*1.4)*.09,F.rotation.y=Se+(O?.28:-.2)+Math.sin(t*6+O)*.12})}const M=f?.72+Math.sin(t*17+n.seed)*.58:p*.5+Math.sin(t*2.2+n.seed)*.025+(a?.04:0)+(u?Math.sin(t*12)*.32*u:0);n.wings[-1].rotation.z=-M,n.wings[1].rotation.z=M,f&&(n.wings[-1].rotation.x=-.35+Math.sin(t*13)*.2,n.wings[1].rotation.x=-.35+Math.sin(t*13+1)*.2);const b={kick:l,kickSide:c};bf(n,-1,_,b),bf(n,1,_+Se,b)}const jt=Math.PI,N=B,{mulberry32:w2,shade:pl,makeSignTexture:bs,makeVerticalSignTexture:Mf}=Hl,xo=new ke({color:"#245a73",roughness:.16,metalness:.55,emissive:"#0b3348",emissiveIntensity:.5}),As=new ke({color:"#ffd88e",roughness:.3,metalness:.15,emissive:"#ffab44",emissiveIntensity:.95}),y2=new ke({color:"#ffd083",roughness:.26,metalness:.2,emissive:"#ff9e35",emissiveIntensity:.85}),wi=n=>new Je({color:n,toneMapped:!1}),b2=[{x:157.5,zFront:12.8,w:27,d:23,h:11.6,style:"surf",name:"CORAL & CO.",sub:"SURF · SKATE · SUNSCREEN",facade:"#77cdbb",trim:"#fff0d1",accent:"#ff7b60",baseColor:"#3f9e9b",signBg:"#123e4d",signFg:"#fff2d8",signAccent:"#ffd158",signBorder:"#ffd158",signW:10.6,signY:4.08,sfW:11.5},{x:112.5,zFront:12.8,w:28,d:28,h:22.8,style:"hotel",name:"TIKI TIDES",sub:"HOTEL · POOL · PINA COLADAS",facade:"#ffd8a7",trim:"#fff0d1",accent:"#21b3ad",baseColor:"#e1a272",signBg:"#12354a",signFg:"#ffe17a",signAccent:"#ff9870",signBorder:"#ffe17a",vTitle:"TIKI",signTitle:"TIKI TIDES",roofSub:"HOTEL · POOL · PINA COLADAS",signW:9.4,sfW:10.5,balconies:3,tower:!0,roofColor:"#b76760"},{x:58.4,zFront:12.8,w:10.8,d:18,h:9.6,style:"postcard",name:"PELICAN POST",sub:"POSTCARDS & BAD IDEAS",facade:"#ffe18d",trim:"#fff3d8",accent:"#16a6a5",baseColor:"#e0ac58",signBg:"#178f95",signFg:"#fff2d2",signAccent:"#ffe274",signBorder:"#fff2d2",signW:9.1,sfW:7},{x:73.4,zFront:12.8,w:16.4,d:22,h:13.3,style:"diner",name:"KRILL'S",sub:"BURGERS · SHAKES · SUNRISE",facade:"#ff7368",trim:"#fff2dd",accent:"#1ab1ac",baseColor:"#b7454e",signBg:"#13243e",signFg:"#fff0c2",signAccent:"#ffcf56",signBorder:"#fff0c2",signW:10.7,sfW:11.5,roofColor:"#7f3943"},{x:14.1,zFront:12.8,w:11.5,d:20,h:15.8,style:"cinema",name:"SALTWATER",sub:"CINEMA · 2 SCREENS",facade:"#f4e6c8",trim:"#b53b43",accent:"#f0ba47",baseColor:"#a85048",signBg:"#75243a",signFg:"#ffe7ae",signAccent:"#ffcf56",signBorder:"#ffcf56",signW:8.7,sfW:7.6,vTitle:"CINEMA",roofColor:"#5f2a35",awning:!1},{x:28.6,zFront:12.8,w:16.6,d:24,h:14.4,style:"arcade",name:"FLAMINGO ARCADE",signTitle:"FLAMINGO",sub:"ARCADE · PLAY · WIN · REPEAT",facade:"#302155",trim:"#ff8dca",accent:"#46e0e2",baseColor:"#1c133a",signBg:"#170d35",signFg:"#ffa5dc",signAccent:"#67f4e9",signBorder:"#ff8dca",signW:11.6,sfW:10.5,roofColor:"#20163f",awning:!1},{x:-16.5,zFront:12.8,w:16.1,d:32,h:11.4,style:"shop",name:"TIDE & TAN",sub:"SUNNIES · SANDALS · SOUVENIRS",facade:"#ffcab6",trim:"#fff1da",accent:"#21b3ad",baseColor:"#e69586",signBg:"#fff0d4",signFg:"#143b5e",signAccent:"#e45d61",signBorder:"#e45d61",signW:10.2,sfW:10.2,roofColor:"#b96e65"},{x:-29,zFront:26,w:21,d:20,h:13.6,style:"pawn",name:"BIG TUNA'S",sub:"PAWN & PEDALS · WE BUY HOT",facade:"#16949d",trim:"#ffd76b",accent:"#ffcd4e",baseColor:"#0d5968",signBg:"#102941",signFg:"#ffe46e",signAccent:"#75efe3",signBorder:"#ffe46e",signW:13.4,signH:2.4,signY:4.25,signTexW:1400,signTexH:256,signFontSize:126,sfW:8.5,upperStart:8.35,roofColor:"#0e3f52",awning:!1,warmWindows:1},{x:-74.9,zFront:12.8,w:12.2,d:19,h:10.2,style:"creamery",name:"GULLIBLE CREAMERY",signTitle:"GULLIBLE",sub:"CREAMERY · 32 FLAVORS · 0 REGRETS",facade:"#9fe4d3",trim:"#fff0d6",accent:"#ff8da6",baseColor:"#61bba9",signBg:"#ff8fab",signFg:"#fff8e7",signAccent:"#173958",signBorder:"#fff8e7",signW:10.4,sfW:8.6,roofColor:"#cc6b8c"},{x:-59.8,zFront:12.8,w:12.8,d:24,h:13.3,style:"tattoo",name:"SHELL SHOCK",sub:"TATTOO · NO CRYBABIES",facade:"#243857",trim:"#ff8e75",accent:"#56ded5",baseColor:"#14233d",signBg:"#11233c",signFg:"#ffa089",signAccent:"#6ce8dd",signBorder:"#ff8e75",signW:10.4,sfW:8.6,roofColor:"#17223a",awning:!1},{x:-112.5,zFront:12.8,w:28,d:28,h:25.8,style:"hotel",name:"HOTEL MIRAMAR",sub:"OCEANFRONT · COCKTAILS",facade:"#ffb7b2",trim:"#fff1d9",accent:"#1ba9af",baseColor:"#df7f86",signBg:"#15344e",signFg:"#fff4de",signAccent:"#ffce5d",signBorder:"#ffce5d",vTitle:"MIRAMAR",signTitle:"HOTEL MIRAMAR",roofSub:"OCEANFRONT · COCKTAILS · 1927",signW:9,sfW:10.5,balconies:4,tower:!0,roofColor:"#8d4c62"},{x:-157.5,zFront:12.8,w:27,d:28,h:28.2,style:"bank",name:"BEACON BANK",sub:"VICE BAY · EST. 1926",facade:"#eadfc7",trim:"#fff3dc",accent:"#1d9b9e",baseColor:"#a99983",signBg:"#143b53",signFg:"#ffe8b0",signAccent:"#ffce61",signBorder:"#ffce61",signW:10.4,signY:5.75,sfW:11.2,upperStart:7.5,roofColor:"#7b898c",awning:!1}],M2=[{x:-112,w:25,d:17,h:12.4,style:"storage",facing:"north",name:"SAND DOLLAR STORAGE",sub:"UNITS FROM $19 · BRING A BOAT",facade:"#f0d5a8",trim:"#fff0d7",accent:"#1b9a98",baseColor:"#bf9e70",signBg:"#173b52",signFg:"#ffe8b1",signAccent:"#50ddd1",signBorder:"#ffe8b1",signW:10.8,roofColor:"#a98260"},{x:-68,w:26,d:16,h:9.5,style:"industrial",facing:"north",name:"KRILL'S KOLD BREW",sub:"COLD COFFEE · WARM BEER",facade:"#c97d60",trim:"#ffefd7",accent:"#1fa7a5",baseColor:"#8b5043",signBg:"#15263e",signFg:"#ffd980",signAccent:"#ffb25d",signBorder:"#ffbc65",signW:10.4,roofColor:"#7f4d44"},{x:-22,w:23,d:18,h:11.6,style:"industrial",facing:"north",name:"VICE VOLT ELECTRIC",sub:"LIGHTS · WIRES · QUESTIONABLE ADVICE",facade:"#7ccfc3",trim:"#fff1d9",accent:"#ffd15a",baseColor:"#3d9b98",signBg:"#17384f",signFg:"#fff0c4",signAccent:"#ffe068",signBorder:"#ffe068",signW:10.2,roofColor:"#356f7b"},{x:16,w:23,d:16,h:13.6,style:"motel",facing:"north",name:"BAY BREEZE LAUNDRY",sub:"WASH · FOLD · FORGET YOUR TROUBLES",facade:"#f3b8c8",trim:"#fff1dd",accent:"#24aba8",baseColor:"#c782a2",signBg:"#1e4262",signFg:"#fff1dc",signAccent:"#ffdc72",signBorder:"#ffdc72",signW:9.4,roofColor:"#a56182",balconies:2},{x:68,w:26,d:17,h:11.8,style:"shop",facing:"north",name:"PARROT & PINE",sub:"PLANTS · RECORDS · GOOD VIBES",facade:"#f6d18c",trim:"#fff0d2",accent:"#1b9d99",baseColor:"#c59a5d",signBg:"#144750",signFg:"#fff1d2",signAccent:"#ffcc5b",signBorder:"#ffcc5b",signW:9.6,roofColor:"#a27a4c"},{x:112,w:25,d:18,h:16.2,style:"factory",facing:"north",name:"GULL'S GYM",sub:"LIFT HEAVY · FLY HIGH",facade:"#fb9f7f",trim:"#ffefd9",accent:"#1fa7a5",baseColor:"#bd6a58",signBg:"#172d4a",signFg:"#ffecbc",signAccent:"#5ee5da",signBorder:"#5ee5da",signW:9.2,roofColor:"#87483e"}],Qu=[...b2.map(n=>({...n,facing:"south",z:n.zFront+n.d/2})),...M2.map(n=>({...n,zFront:73.5,z:73.5-n.d/2}))];function ma(n,e,t){if(!e.length)return null;const i=new Ra(new Cn(1,1,1),t,e.length),s=new Ot;return e.forEach((o,a)=>{s.position.set(o.x,o.y,o.z),s.rotation.set(0,o.ry||0,0),s.scale.set(o.sx,o.sy,o.sz),s.updateMatrix(),i.setMatrixAt(a,s.matrix)}),i.instanceMatrix.needsUpdate=!0,i.castShadow=!1,i.receiveShadow=!1,n.add(i),i}function si(n,e,t,i,s,o,a,r={}){const l=new rt(t,i),c=new Je({map:e,toneMapped:!1,transparent:!!r.transparent,side:r.doubleSide?lt:Fn}),u=new Y(l,c);return u.position.set(s,o,a),u.rotation.y=jt,n.add(u),u}function Sf(n,e,t=!1){const i=new Ie;let s;t?s=new ke({map:Ci(n,e,5),roughness:.8,side:lt}):s=new ke({color:n,roughness:.8,side:lt});const o=new rt(1.5,.9,8,2),a=new Y(o,s);return a.position.set(.78,0,0),i.add(a),i.userData.flag=a,i}function S2(n,e,t,i){const{w:s,d:o,h:a,style:r}=e,l=-o/2,c=e.sfShift??0;if(r==="pawn"){U(n,new N(6.7+.55,3.55,.28),k(e.trim,{rough:.6}),new N(c,1.8,l-.08));const C=Ci("#263348","#3f526b",12),A=new ke({color:"#ffd276",roughness:.5,emissive:"#ef9b33",emissiveIntensity:.5});U(n,new N(6.7,2.95,.16),A,new N(c,1.75,l-.23));const T=new Y(new Cn(6.7,.5,.2),new ke({map:C,roughness:.55,metalness:.4}));T.position.set(c,3.25,l-.28),n.add(T);for(let L=0;L<4;L++)U(n,new N(6.7,.045,.08),k("#ffcf54",{rough:.6}),new N(c,1+L*.7,l-.33),null,!1);for(let L=-1;L<=1;L+=2)U(n,new N(.25,3.3,.12),k("#ffd452",{rough:.6,emissive:"#ffcc44",emissiveIntensity:.18}),new N(c+L*(6.7/2+.38),1.85,l-.27),null,!1);U(n,new N(1.15,2.45,.14),k("#19374d",{rough:.55}),new N(-s/2+2.2,1.55,l-.1)),U(n,new N(.7,1,.08),k("#ffd17a",{rough:.3,emissive:"#ffb244",emissiveIntensity:.45}),new N(-s/2+2.2,2.1,l-.19),null,!1),Te(n,.06,k("#ffd45a",{rough:.25,metal:.7}),new N(-s/2+1.76,1.52,l-.2),null,10,!1);const I=k("#b57948",{rough:.9});U(n,new N(.85,.85,.85),I,new N(s/2-2.2,.55,l-.65),new N(0,.22,0),!0),U(n,new N(.68,.68,.68),k("#d79b63",{rough:.9}),new N(s/2-2,1.27,l-.63),new N(0,-.18,0),!0);const M=Ci(e.accent,e.trim,11),b=new ke({map:M,roughness:.82});U(n,new N(6.7+.5,.1,1.5),b,new N(c,3.62,l-.8),new N(.22,0,0)),U(n,new N(6.7+.5,.28,.05),b,new N(c,3.38,l-1.52),null,!1);return}if(r==="bank"){const y=new ke({color:"#8c5e2b",roughness:.3,metalness:.65,emissive:"#4d2b0c",emissiveIntensity:.25});U(n,new N(3,3.75,.2),y,new N(0,2.18,l-.12)),U(n,new N(.08,3.6,.08),k("#ffd15a",{rough:.3,metal:.7}),new N(0,2.18,l-.25),null,!1);for(let C=-1;C<=1;C+=2)U(n,new N(1.06,1.45,.07),As,new N(C*.64,2.75,l-.24),null,!1),U(n,new N(2.25,2.65,.12),As,new N(C*5.15,2.05,l-.11)),U(n,new N(2.45,.16,.26),t,new N(C*5.15,3.43,l-.15)),U(n,new N(.1,2.8,.2),t,new N(C*5.15,2.05,l-.16),null,!1);for(let C=0;C<4;C++){const A=-3.55+C*2.36;fe(n,new N(A,.45,l-1.1),new N(A,4.42,l-1.1),.42,t,18),U(n,new N(1.15,.26,1.15),t,new N(A,.52,l-1.1)),U(n,new N(1.18,.24,1.18),k("#fff3d8",{rough:.65}),new N(A,4.45,l-1.1)),U(n,new N(.92,.16,.92),k("#d5b36c",{rough:.5,metal:.25}),new N(A,4.62,l-1.1))}U(n,new N(10.8,.55,1.35),t,new N(0,4.85,l-1)),U(n,new N(11.5,.22,1.7),k("#d1b274",{rough:.55,metal:.25}),new N(0,5.2,l-1));for(let C=0;C<3;C++)U(n,new N(13.2-C*0,.18,2.5-C*.45),k("#d9ccb5",{rough:.88}),new N(0,.17+C*.16,l-1.2-C*.16));U(n,new N(2.4,.035,3),k("#a83444",{rough:.9}),new N(0,.68,l-1.6),null,!1);return}const u=e.sfW??Math.min(s-3,10.5),f=1.08,h=.32,d=u-f-h,v=c-u/2,_=v+d/2,g=v+d+h+f/2,p=r==="arcade"?new ke({color:"#3a215b",roughness:.25,metalness:.3,emissive:"#7f2f89",emissiveIntensity:.5}):y2;U(n,new N(d,2.6,.14),p,new N(_,2.05,l-.065)),U(n,new N(d+.35,.3,.32),t,new N(_,.7,l-.1)),U(n,new N(d+.22,.2,.3),t,new N(_,3.4,l-.1));const w=r==="cinema"?k("#7d273a",{rough:.5}):k(pl(e.baseColor||"#1b3040",-20),{rough:.55});for(let y=0;y<=4;y++)U(n,new N(.085,2.68,.2),w,new N(_-d/2+d*y/4,2.05,l-.16),null,!1);const x=k(r==="arcade"?"#ff6fbf":"#9a531c",{rough:.55,emissive:r==="arcade"?"#8c236d":"#6a320a",emissiveIntensity:.35});for(let y=0;y<4;y++){const C=_-d/2+.65+y*(d-1.3)/3;U(n,new N(.38,.72+y%2*.32,.07),x,new N(C,1.52+y%2*.1,l-.18),null,!1),Te(n,.13,x,new N(C,2.36+y%2*.2,l-.19),{x:1,y:.8,z:.3},8,!1)}if(U(n,new N(f+.22,2.78,.2),t,new N(g,2,l-.08)),U(n,new N(f,2.52,.14),k(e.doorColor||e.accent,{rough:.46,metal:.14}),new N(g,1.9,l-.16)),U(n,new N(f*.62,1.2,.04),xo,new N(g,2.35,l-.245),null,!1),Te(n,.06,k("#ffd35a",{rough:.25,metal:.75}),new N(g+f*.3,1.8,l-.27),{x:.7,y:.7,z:1},10,!1),e.awning!==!1){const y=Ci(e.accent,"#fff2da",11),C=new ke({map:y,roughness:.86}),A=Math.min(u+.75,s-1.3);U(n,new N(A,.1,1.65),C,new N(c,3.25,l-.78),new N(.22,0,0)),U(n,new N(A,.24,.05),C,new N(c,3.02,l-1.59),null,!1),U(n,new N(A+.1,.06,.75),C,new N(c,3.38,l-.37),new N(-.8,0,0),!1)}}function T2(n,e,t,i){const{w:s,d:o,h:a,style:r}=e,{facadeMat:l,trimMat:c,accentMat:u}=t,f=-o/2;if(r==="hotel"){U(n,new N(s*.4,4.2,o*.42),l,new N(0,a+2.2,o*.06)),U(n,new N(s*.46,.28,o*.48),c,new N(0,a+4.35,o*.06)),U(n,new N(s*.25,1.9,o*.28),c,new N(0,a+5.4,o*.06));for(let T=-2;T<=2;T++)U(n,new N(.3,4,.22),u,new N(T*s*.075,a+2.4,o*.06-o*.21-.06),null,!1);for(let T=0;T<3;T++)U(n,new N(s*.08,.32,.28),As,new N(-s*.12+T*s*.12,a+2.1,o*.06-o*.21-.12),null,!1);fe(n,new N(0,a+6.2,o*.06),new N(0,a+9,o*.06),.09,c,8),Te(n,.25,k("#ffd25d",{rough:.25,metal:.75}),new N(0,a+9.05,o*.06),null,12,!1);const d=s/2-2.1,v=f+2.1,_=new Y(new Nt(2.3,2.3,a-1.2,22),u);_.position.set(d,(a-1.2)/2+.2,v),_.castShadow=!0,n.add(_);for(let T=5.1;T<a-2;T+=2.85){const I=new Y(new Nt(2.42,2.42,.22,22),c);I.position.set(d,T,v),n.add(I);for(let M=-1;M<=1;M++){const b=-jt/2+M*.55,L=U(n,new N(.85,1.45,.08),i()<.42?As:xo,new N(d+Math.cos(b)*2.27,T+1.1,v+Math.sin(b)*2.27+.02),new N(0,-(b+jt/2)*.7,0),!1);L.castShadow=!1}}const g=new Y(new un(2.55,2.5,22),c);g.position.set(d,a+1.65,v),g.castShadow=!0,n.add(g),Te(n,.26,k("#ffd25d",{rough:.25,metal:.75}),new N(d,a+3.05,v),null,12,!1);const p=bs({title:e.signTitle||e.name,sub:e.roofSub||e.sub,bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder,width:1200,height:300,fontSize:112,subSize:34,radius:26}),w=Math.min(s*.7,10.5),x=w*.25,y=a+6.95;U(n,new N(w+.28,x+.22,.18),k(e.signBg,{rough:.6}),new N(0,y,f+.9)),si(n,p,w,x,0,y,f+.79);for(let T=-1;T<=1;T+=2)fe(n,new N(T*w*.36,a+4.4,f+.9),new N(T*w*.36,y-x*.4,f+.9),.07,c,8);if(e.vTitle){const T=Mf(e.vTitle,{bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signFg,width:200,height:740}),I=-s/2+1.45,M=a+1.25;U(n,new N(1.95,6.35,.3),k(e.signBg,{rough:.55}),new N(I,M,f-.04)),U(n,new N(2.18,6.6,.14),u,new N(I,M,f+.1)),si(n,T,1.68,6,I,M,f-.21)}const C=e.balconies||0;for(let T=0;T<C;T++){const I=5.3+T*2.85;for(let M=-1;M<=1;M++){if(M===0&&T%2===1)continue;const b=M*3.1;U(n,new N(2.65,.13,.98),c,new N(b,I-1.06,f-.52)),U(n,new N(2.65,.58,.07),k("#78d9cf",{rough:.2,metal:.2,transparent:!0,opacity:.58}),new N(b,I-.72,f-1),null,!1),U(n,new N(2.65,.06,.11),c,new N(b,I-.43,f-1),null,!1),fe(n,new N(b-1.25,I-1.03,f-.98),new N(b+1.25,I-1.03,f-.98),.045,u,6,!1)}}const A=[[e.accent,"#fff4dd"],["#ffce5a",e.accent]];for(let T=-1;T<=1;T+=2){const I=T*(s/2-1.5);fe(n,new N(I,a,f+1.5),new N(I,a+4,f+1.5),.055,k("#f7f0e2",{rough:.45,metal:.4}),8,!1);const M=Sf(A[T<0?0:1][0],A[T<0?0:1][1],!0);M.position.set(I,a+3.55,f+1.5),M.rotation.y=T>0?.25:jt-.25,n.add(M)}return}if(r==="diner"){const d=bs({title:e.name,sub:e.sub,bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder,width:1200,height:300,fontSize:138,subSize:36,radius:24}),v=s*.68,_=v*.25,g=s*.1,p=a+2.15;U(n,new N(v+.3,_+.24,.2),k(e.signBg,{rough:.55}),new N(g,p,f+1.3)),si(n,d,v,_,g,p,f+1.18);for(let I=-1;I<=1;I+=2)fe(n,new N(g+I*v*.34,a,f+1.3),new N(g+I*v*.34,p-.15,f+1.3),.075,c,8);const w=-s*.31,x=a+2,y=f+1.7,C=new Y(new $e(1.25,.55,14,32),k("#d49454",{rough:.72}));C.rotation.y=.12,C.position.set(w,x,y),C.castShadow=!0,n.add(C);const A=new Y(new $e(1.25,.43,12,32),k("#ff89aa",{rough:.42,emissive:"#a83b65",emissiveIntensity:.1}));A.rotation.y=.12,A.position.set(w,x,y-.18),n.add(A);const T=["#fff1b8","#68dfe0","#ffd055","#ffffff"];for(let I=0;I<16;I++){const M=I*2.1,b=1.25+Math.cos(M*1.7)*.24,L=U(n,new N(.25,.06,.064),k(T[I%T.length],{rough:.55}),new N(w+Math.cos(M)*b,x+Math.sin(M)*b,y-.62),new N(0,0,M),!1);L.castShadow=!1}fe(n,new N(w,a,y),new N(w,x-1.4,y),.12,c,8),U(n,new N(s*.9,.13,.14),wi(e.signAccent),new N(0,a-.1,f-.42),null,!1);return}if(r==="surf"){const _=a+1.25,g=bs({title:e.name,sub:e.sub,bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder,width:1100,height:280,fontSize:128,subSize:34,radius:22});U(n,new N(8.9+.3,2.225+.24,.2),k(e.signBg,{rough:.55}),new N(0,_,f+1.3)),si(n,g,8.9,2.225,0,_,f+1.18);for(let w=-1;w<=1;w+=2)fe(n,new N(w*8.9*.34,a,f+1.3),new N(w*8.9*.34,_-2.225*.35,f+1.3),.07,c,8);const p=["#ffd15a","#ff8068","#21b9b2"];for(let w=0;w<3;w++){const x=new Y(new Ri(.23,2.5,6,12),k(p[w],{rough:.36}));x.rotation.z=(w-1)*.36+.22,x.rotation.y=.2,x.position.set(-s*.38+w*.68,a+1.6+w*.28,f+2.3),x.scale.set(1.35,1,.25),x.castShadow=!0,n.add(x)}for(let w=0;w<2;w++){const x=new Y(new Ri(.22,2.1,6,12),k(w?"#ffcf5a":"#ff775e",{rough:.42}));x.position.set(s*.31+w*.7,1.25,f-.55-w*.14),x.rotation.z=-.24+w*.08,x.rotation.x=-.12,x.scale.set(1.15,1,.28),x.castShadow=!0,n.add(x)}return}if(r==="postcard"){const d=Iu("sun"),v=6.8,_=2.25,g=a+1.45;U(n,new N(v+.42,_+.38,.24),c,new N(.35,g,f+1.25),new N(-.06,0,0));const p=si(n,d,v,_,.35,g,f+1.11);p.rotation.x=-.03;for(let w=-1;w<=1;w+=2)fe(n,new N(.35+w*v*.32,a,f+1.25),new N(.35+w*v*.32,g-_*.35,f+1.25),.07,c,8);return}if(r==="cinema"){const d=s-1.6,v=f-1.05;U(n,new N(d,.48,2.1),k("#7c253c",{rough:.58}),new N(0,3.43,v),null,!0),U(n,new N(d+.18,.16,2.28),k("#ffd063",{rough:.35,metal:.35}),new N(0,3.7,v),null,!1),U(n,new N(d,.5,.14),k("#6e1f35",{rough:.55}),new N(0,3.43,v-1.05),null,!1);const _=new Je({color:"#ffe58a",toneMapped:!1}),g=[],p=Math.floor(d/.55);for(let T=0;T<=p;T++){const I=-d/2+T/p*d;g.push({x:I,y:3.43,z:v-1.14,sx:.115,sy:.115,sz:.06}),T>0&&T<p&&g.push({x:I,y:3.22,z:v-.98,sx:.1,sy:.065,sz:.1})}ma(n,g,_);const w=bs({title:e.name,sub:e.sub,bg:"#7c243b",fg:"#ffe4aa",accent:"#ffce56",border:"#ffce56",width:1024,height:300,fontSize:128,subSize:36,radius:16});si(n,w,d*.9,d*.26,0,3.44,v-1.135);const x=Mf(e.vTitle||"CINEMA",{bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder,width:200,height:800}),y=-s/2+1.25,C=a+1.35;U(n,new N(1.85,6.4,.28),k(e.signBg,{rough:.55}),new N(y,C,f+.15)),U(n,new N(2.06,6.62,.12),u,new N(y,C,f+.3)),si(n,x,1.58,6.05,y,C,f+0);const A=k("#9e263f",{rough:.82});for(let T=-1;T<=1;T+=2)U(n,new N(.62,2.75,.22),A,new N(T*(s/2-1.45),2.05,f-.22)),Te(n,1,A,new N(T*(s/2-1.78),2.55,f-.25),{x:.22,y:.8,z:.14},12,!1);return}if(r==="arcade"){const d=wi("#ff4fae"),v=wi("#46f3ed"),_=wi("#ffe16a"),g=new Y(new $e(2.55,.16,8,36,jt),d);g.position.set(-.4,a+.3,f+1.8),n.add(g);const p=new Y(new $e(1.92,.13,8,32,jt),v);p.position.set(-.4,a+.3,f+1.55),n.add(p);const w=new Y(new $e(1.2,.09,8,28,jt),_);w.position.set(-.4,a+.3,f+1.3),n.add(w),U(n,new N(6.6,.24,.28),k("#14305e",{rough:.6}),new N(-.4,a+.25,f+1.8));for(let A=-1;A<=1;A+=2)U(n,new N(.14,a-4.5,.14),A<0?d:v,new N(A*(s/2-.55),4.35+(a-4.5)/2,f-.18),null,!1);U(n,new N(s*.84,.14,.14),v,new N(0,4.92,f-.2),null,!1);const x=0,y=a+2,C=s*.7;U(n,new N(C+.3,C*.27+.24,.2),k("#130b2d",{rough:.55}),new N(x,y,f+3)),si(n,bs({title:e.signTitle||e.name,sub:e.sub,bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder,width:1200,height:300,fontSize:120,subSize:32,radius:20}),C,C*.25,x,y,f+2.88);for(let A=-1;A<=1;A+=2)fe(n,new N(x+A*C*.34,a,f+3),new N(x+A*C*.34,y-.2,f+3),.07,c,8);return}if(r==="shop"){const d=k("#ffd15c",{rough:.25,metal:.75}),v=new ke({color:"#183546",roughness:.12,metalness:.6,side:lt,emissive:"#0c2232",emissiveIntensity:.4}),_=a+1.7,g=f+2;for(let p=-1;p<=1;p+=2){const w=new Y(new $e(.78,.09,10,30),d);w.position.set(.2+p*.84,_,g),w.castShadow=!0,n.add(w);const x=new Y(new Pi(.74,28),v);x.position.set(.2+p*.84,_,g-.01),n.add(x),U(n,new N(.1,.1,.1),d,new N(.2+p*1.62,_+.18,g),null,!1),fe(n,new N(.2+p*1.6,_+.15,g),new N(.2+p*1.5,_+.3,g+1.1),.075,d,8)}Lt(n,[new N(.2-.18,_+.08,g),new N(.2,_+.22,g-.05),new N(.2+.18,_+.08,g)],.085,d,10,8),U(n,new N(.4,1.2,.25),c,new N(.2,a+.6,g+.1));return}if(r==="creamery"){const d=-s*.18,v=f+2.1,_=new Y(new un(.86,1.85,18),k("#e0a65e",{rough:.85}));_.rotation.x=jt,_.position.set(d,a+1.45,v),_.castShadow=!0,n.add(_);const g=["#ff8eab","#9fe7d8","#fff0b9","#ff8eab"];for(let p=0;p<3;p++){const w=Te(n,.75-p*.05,k(g[p],{rough:.62,emissive:p===0?"#a33a59":"#000000",emissiveIntensity:.08}),new N(d+(p===1?.18:-.08),a+2.55+p*.78,v+(p===1?-.06:.03)),{x:1.02,y:.86,z:1},22,!0);w.rotation.z=p*.5}Te(n,.22,k("#c92f48",{rough:.4}),new N(d,a+4.86,v),null,14,!0),fe(n,new N(d,a+4.92,v),new N(d+.2,a+5.32,v-.06),.03,k("#4c7a3d",{rough:.75}),6,!1),U(n,new N(.5,1.4,.3),c,new N(d,a+.7,v+.2));for(let p=0;p<8;p++)U(n,new N(.26,.06,.08),k(g[p%3],{rough:.6}),new N(2.2+p%4*.45,a+.25,v-.2-Math.floor(p/4)*.35),new N(0,p*.8,0),!1);return}if(r==="tattoo"){const d=wi("#ff6e91"),v=wi("#4ce9df"),_=wi("#ffd35b");for(let g=0;g<3;g++){const p=new Y(new $e(2.1-g*.45,.13,8,32,jt*1.1),g%2?v:d);p.rotation.z=.45+g*.6,p.position.set(-s*.15,a+2.25,f+2+g*.05),n.add(p)}Lt(n,[new N(1.7,a+3.5,f+1.9),new N(1.3,a+2.6,f+1.9),new N(2.05,a+2.5,f+1.9),new N(1.45,a+.9,f+1.9)],.105,_,12,8,!1),U(n,new N(.4,1.6,.3),c,new N(-s*.15,a+.8,f+2.15)),U(n,new N(s*.76,.13,.14),v,new N(0,4.75,f-.22),null,!1);for(let g=-1;g<=1;g+=2)U(n,new N(.13,a-5,.14),g<0?d:v,new N(g*(s/2-.6),4.9+(a-5.2)/2,f-.2),null,!1);return}if(r==="bank"){U(n,new N(s*.42,4.6,o*.46),l,new N(0,a+2.3,0)),U(n,new N(s*.49,.3,o*.53),c,new N(0,a+4.7,0)),U(n,new N(s*.28,3.5,o*.32),l,new N(0,a+6.55,0)),U(n,new N(s*.34,.26,o*.38),c,new N(0,a+8.4,0)),U(n,new N(1.25,6.8,1.25),u,new N(0,a+11.8,0)),U(n,new N(1.6,.26,1.6),c,new N(0,a+15.3,0)),fe(n,new N(0,a+15.4,0),new N(0,a+19,0),.08,c,8),Te(n,.3,k("#ffd05a",{rough:.22,metal:.8}),new N(0,a+19,0),null,14,!1);for(let d=-2;d<=2;d++)U(n,new N(.24,4.2,.2),u,new N(d*s*.062,a+2.35,-o*.23-.12),null,!1),U(n,new N(.5,2.15,.16),As,new N(d*s*.062,a+6.5,-o*.16-.12),null,!1);for(let d=-1;d<=1;d+=2){fe(n,new N(d*(s*.38),a,f+1.5),new N(d*(s*.38),a+4.6,f+1.5),.065,k("#fff1d7",{rough:.45,metal:.4}),8,!1);const v=Sf(d<0?"#1d9fa1":"#ffd15c","#fff2db",!0);v.position.set(d*(s*.38),a+4.05,f+1.5),v.rotation.y=d>0?.25:jt-.25,n.add(v)}return}const h=2+Math.floor(i()*2);for(let d=0;d<h;d++){const v=-s*.25+i()*s*.5,_=f+3.2+i()*Math.max(1,o-6);U(n,new N(1.6,.8,1.4),k("#b9c3c7",{rough:.7,metal:.25}),new N(v,a+.62,_)),U(n,new N(1.35,.08,1.15),k("#5a6b78",{rough:.5,metal:.4}),new N(v,a+1.04,_),null,!1)}fe(n,new N(s*.24,a+.2,f+2.8),new N(s*.24,a+2.8,f+2.8),.08,c,8)}function E2(n,e,t){const i=new Ie;i.position.set(e.x,0,e.z),i.rotation.y=e.facing==="north"?jt:0;const s=e.w,o=e.d,a=e.h,r=-o/2,l=w2(Math.abs(e.x*73+e.h*131+e.w*17)|0);n.add(i),t.push({minX:e.x-s/2,maxX:e.x+s/2,minZ:e.z-o/2,maxZ:e.z+o/2,tag:"building"});const c=k(e.facade,{rough:.9,metal:.02}),u=k(e.trim,{rough:.78,metal:.03}),f=k(e.accent,{rough:.6,metal:.08}),h=k(e.baseColor||pl(e.facade,-45),{rough:.9,metal:.02}),d=k(e.roofColor||"#a89984",{rough:.92,metal:.02}),v=k(pl(e.facade,-75),{rough:.75});U(i,new N(s,a,o),c,new N(0,a/2,0)),U(i,new N(s+.28,.62,o+.28),h,new N(0,.31,0)),U(i,new N(s+.5,.32,o+.5),u,new N(0,a+.08,0)),U(i,new N(s-.8,.13,o-.8),d,new N(0,a+.27,0)),U(i,new N(s+.94,.22,.55),f,new N(0,a-.22,r-.1)),U(i,new N(s+.32,.22,o+.32),v,new N(0,4.62,0),null,!1);const _=e.style;if(["hotel","cinema","bank","diner"].includes(_)){for(let Be=7.9;Be<a-1.2;Be+=5.7)U(i,new N(s+.16,.16,.22),f,new N(0,Be,r-.1),null,!1);for(let Be=-1;Be<=1;Be+=2)U(i,new N(.38,a-4.9,.26),u,new N(Be*(s/2-.45),4.9+(a-4.9)/2,r-.1),null,!1)}S2(i,e,u);const p=e.upperStart??5,w=a-p-1.05,x=Math.max(1,Math.floor(w/2.85)),y=p+(w-x*2.85)/2+1.48,C=Math.max(2,Math.floor((s-2.3)/2.65)),A=(s-2.2)/C,T=Math.min(1.78,A*.6),I=1.72,M=[],b=[],L=[],F=e.warmWindows??.34;for(let Be=0;Be<x;Be++){const ne=y+Be*2.85;for(let oe=0;oe<C;oe++){const W=-s/2+1.1+A*(oe+.5);(l()<F||_==="arcade"&&l()<.45?b:M).push({x:W,y:ne,z:r-.055,sx:T,sy:I,sz:.08}),L.push({x:W,y:ne+I/2+.065,z:r-.08,sx:T+.2,sy:.085,sz:.15}),L.push({x:W,y:ne-I/2-.065,z:r-.08,sx:T+.26,sy:.08,sz:.2}),L.push({x:W,y:ne,z:r-.1,sx:.055,sy:I,sz:.08})}}const O=Math.max(1,Math.floor((o-5)/3.3)),$=(o-5)/O,ee=Math.min(1.5,$*.55);for(let Be=-1;Be<=1;Be+=2)for(let ne=0;ne<x;ne++){const oe=y+ne*2.85;for(let W=0;W<O;W++){const te=r+2.8+$*(W+.5);if(te>o/2-1)continue;(l()<F*.8?b:M).push({x:Be*(s/2+.055),y:oe,z:te,sx:.08,sy:I,sz:ee,ry:jt/2}),L.push({x:Be*(s/2+.08),y:oe-I/2-.065,z:te,sx:.18,sy:.08,sz:ee+.24,ry:jt/2}),L.push({x:Be*(s/2+.08),y:oe+I/2+.065,z:te,sx:.15,sy:.08,sz:ee+.18,ry:jt/2})}}ma(i,M,xo),ma(i,b,As),ma(i,L,u);const ie=e.signY??4.1,re=e.signW??Math.min(s*.66,10.2),Q=e.signH??re/4,me=e.signX??0,ve=e.signTitle||e.name,Ae=bs({title:ve,sub:e.sub,bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder||e.signAccent,width:e.signTexW||1024,height:e.signTexH||256,fontSize:e.signFontSize||118,subSize:33,radius:24});U(i,new N(re+.26,Q+.2,.18),k(e.signBg,{rough:.55}),new N(me,ie,r-.19)),si(i,Ae,re,Q,me,ie,r-.295);for(let Be=-1;Be<=1;Be+=2){const ne=me+Be*re*.38;fe(i,new N(ne,ie+Q*.56,r-.12),new N(ne,ie+Q*.56,r-.7),.035,k("#1a3147",{rough:.5,metal:.4}),6,!1);const oe=Te(i,.13,wi("#fff1b5"),new N(ne,ie+Q*.51,r-.72),{x:1,y:.7,z:1},12,!1);oe.castShadow=!1}return T2(i,e,{facadeMat:c,trimMat:u,accentMat:f},l),i.traverse(Be=>{Be.isMesh&&(Be.receiveShadow=!1)}),i.userData.spec=e,i}function Tf(n,e,t,i,s,o,a,r,l="flat"){const c=new Ie;c.position.set(e,0,t),n.add(c);const u=k(a,{rough:.88,metal:.02}),f=k(r,{rough:.72,metal:.08});U(c,new N(i,o,s),u,new N(0,o/2,0),null,!0);const h=Math.floor(o/3.8);for(let d=1;d<=h;d++){const v=d*3.8-.9;U(c,new N(i+.24,.34,s+.24),f,new N(0,v,0),null,!1),U(c,new N(i*.84,1.25,.15),xo,new N(0,v+1.6,-s/2-.08),null,!1),U(c,new N(i*.84,1.25,.15),xo,new N(0,v+1.6,s/2+.08),null,!1)}if(l==="spire")U(c,new N(i*.55,4.5,s*.55),f,new N(0,o+2.25,0),null,!1),fe(c,new N(0,o+4.5,0),new N(0,o+12,0),.16,f,6,!1);else if(l==="dome"){const d=new Y(new Vt(Math.min(i,s)*.34,16,10,0,jt*2,0,jt/2),f);d.position.set(0,o,0),c.add(d)}else U(c,new N(i*.62,.65,s*.62),f,new N(0,o+.35,0),null,!1);return c}function A2(n,e){const t=[];for(const o of Qu)t.push(E2(n,o,e));const i=[[-194,10,19,22,48,"#f2d1b5","#fff0d9","spire"],[-214,-8,22,24,65,"#9fcbd3","#fff3df","spire"],[-237,18,18,22,43,"#eec0c0","#fff0dc","dome"],[-224,44,20,22,39,"#f1d59d","#fff1d9","flat"],[-262,-2,23,26,76,"#95c5c9","#fff0df","spire"],[-190,-28,14,16,31,"#f3cf9c","#fff1db","flat"],[-244,52,22,20,46,"#e8b8c2","#fff0d9","flat"],[-278,42,24,24,55,"#c8bddd","#fff1e0","spire"],[202,12,19,22,42,"#f0cbb1","#fff0dd","flat"],[224,-6,21,22,54,"#a5cbd0","#fff0dc","dome"],[250,24,22,24,61,"#e8c0ca","#fff0dd","spire"]];for(const[o,a,r,l,c,u,f,h]of i)Tf(n,o,a,r,l,c,u,f,h);const s=[[-70,112,26,18,16,"#e8c5b5","#fff0dd","flat"],[-25,120,28,20,22,"#a4cbd0","#fff0de","dome"],[26,112,24,18,17,"#f1d29f","#fff0da","flat"],[78,118,30,20,24,"#e7b9c0","#fff1e0","spire"]];for(const[o,a,r,l,c,u,f,h]of s)Tf(n,o,a,r,l,c,u,f,h);return{groups:t}}const ml=Math.PI,eh=B,{mulberry32:C2}=Hl,no=new eh(-.9,.22,-.34).normalize(),R2=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,P2=`
varying vec3 vDir;
uniform vec3 uSunDir;
uniform float uTime;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 d = normalize(vDir);
  float h = max(d.y, 0.0);
  vec3 horizon = vec3(1.00, 0.63, 0.42);
  vec3 low = vec3(0.30, 0.73, 0.98);
  vec3 mid = vec3(0.050, 0.39, 0.88);
  vec3 top = vec3(0.020, 0.17, 0.65);
  vec3 col = mix(horizon, low, smoothstep(0.0, 0.055, h));
  col = mix(col, mid, smoothstep(0.035, 0.18, h));
  col = mix(col, top, smoothstep(0.16, 0.72, h));

  float sd = max(dot(d, uSunDir), 0.0);
  col += vec3(1.0, 0.58, 0.27) * pow(sd, 9.0) * 0.34;
  col += vec3(1.0, 0.82, 0.56) * pow(sd, 80.0) * 0.52;
  float disc = smoothstep(0.99955, 0.99982, sd);
  col = mix(col, vec3(1.0, 0.96, 0.80), disc);
  col += vec3(1.0, 0.90, 0.66) * disc * 0.55;

  // feathery high cloud bands
  vec2 cuv = d.xz / (abs(d.y) + 0.26);
  float cl = fbm(cuv * 1.15 + vec2(uTime * 0.014, uTime * 0.004));
  cl = smoothstep(0.56, 0.80, cl) * smoothstep(0.045, 0.22, h) * (1.0 - smoothstep(0.38, 0.8, h));
  vec3 cloudCol = mix(vec3(1.0, 0.74, 0.60), vec3(1.0, 0.96, 0.89), smoothstep(0.05, 0.5, h));
  col = mix(col, cloudCol, cl * 0.48);

  if (d.y < 0.0) {
    col = mix(horizon, vec3(0.06, 0.42, 0.70), smoothstep(0.0, -0.28, d.y));
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,L2=`
uniform float uTime;
varying vec3 vWorld;
varying float vCrest;

float wave(float x, float z, float t) {
  return sin(x * 0.105 + t * 0.85) * 0.20
       + sin(z * 0.215 - t * 1.15 + x * 0.032) * 0.14
       + sin((x + z) * 0.36 + t * 1.62) * 0.055;
}

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float w = wave(wp.x, wp.z, uTime);
  wp.y += w;
  vWorld = wp.xyz;
  vCrest = w;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,I2=`
uniform float uTime;
uniform vec3 uSunDir;
varying vec3 vWorld;
varying float vCrest;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}

void main() {
  float d = max(0.0, -31.3 - vWorld.z);
  float t1 = smoothstep(0.0, 26.0, d);
  float t2 = smoothstep(28.0, 120.0, d);
  vec3 cShallow = vec3(0.21, 0.86, 0.83);
  vec3 cMid = vec3(0.035, 0.56, 0.76);
  vec3 cDeep = vec3(0.018, 0.32, 0.64);
  vec3 col = mix(cShallow, cMid, t1);
  col = mix(col, cDeep, t2);

  // Glassy swell bands
  float swirl = sin(vWorld.x * 0.12 + vWorld.z * 0.42 + uTime * 0.72 + sin(vWorld.z * 0.18 - uTime * 0.4) * 2.1);
  float swell = smoothstep(0.76, 0.97, swirl) * 0.20 * (1.0 - t2 * 0.55);
  col += vec3(0.26, 0.48, 0.5) * swell;

  // Sparkling facets
  vec2 cell = floor(vWorld.xz * vec2(1.2, 1.9) + vec2(uTime * 0.5, -uTime * 0.75));
  float sparkle = hash21(cell);
  float facet = step(0.988, sparkle) * (0.5 + 0.5 * sin(uTime * 3.2 + sparkle * 30.0));
  col += vec3(0.9, 0.97, 1.0) * facet * 0.25 * smoothstep(4.0, 22.0, d);

  // Foam rolling into the shore
  float lines = sin(d * 1.62 - uTime * 1.55 + sin(vWorld.x * 0.13) * 2.4 + sin(vWorld.x * 0.033) * 3.4);
  float foam = smoothstep(0.54, 0.94, lines) * (1.0 - smoothstep(3.0, 17.0, d));
  float edgeFoam = (1.0 - smoothstep(0.0, 2.1, d)) * (0.72 + 0.28 * sin(vWorld.x * 0.62 + uTime * 2.1));
  foam = clamp(max(foam, edgeFoam), 0.0, 1.0);
  col = mix(col, vec3(1.0, 0.96, 0.89), foam * 0.9);

  // Sparse whitecaps farther out
  float cap = smoothstep(0.31, 0.54, vCrest + sin(vWorld.x * 0.28 + vWorld.z * 0.7 + uTime * 0.4) * 0.12)
            * smoothstep(12.0, 44.0, d) * 0.18 * sparkle;
  col = mix(col, vec3(0.87, 0.97, 1.0), cap);

  // Sun glitter
  vec3 N = normalize(vec3(
    sin(vWorld.x * 0.46 + uTime * 1.15) * 0.13 + sin(vWorld.z * 0.7 - uTime * 0.7) * 0.08,
    1.0,
    cos(vWorld.z * 0.52 + uTime * 0.92) * 0.13
  ));
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 H = normalize(V + normalize(uSunDir));
  float spec = pow(max(dot(N, H), 0.0), 110.0);
  float glint = step(0.993, sparkle) * smoothstep(0.0, 0.72, spec + 0.22);
  col += vec3(1.0, 0.91, 0.70) * (spec * 1.25 + glint * 0.95);

  // Warm sea haze at the horizon
  float dist = distance(cameraPosition, vWorld);
  float haze = smoothstep(150.0, 430.0, dist);
  col = mix(col, vec3(1.0, 0.80, 0.65), haze * 0.84);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function D2(n,e){const t=new Ie,i=new Je({color:"#fff9f2",transparent:!0,opacity:.6,depthWrite:!1,fog:!1,toneMapped:!1}),s=new zl(1,2),o=4+Math.floor(e()*3);for(let a=0;a<o;a++){const r=new Y(s,i),l=a/Math.max(1,o-1)-.5;r.position.set(l*44+(e()-.5)*10,(e()-.5)*5,(e()-.5)*14),r.scale.set(15+e()*12,4.4+e()*4.2,11+e()*8),a===0&&r.scale.multiplyScalar(1.25),t.add(r)}return t.scale.setScalar(n),It(t,{allowBasic:!0}),t}function N2(){const n=new Ie,e=new ke({color:"#fff9ec",roughness:.8}),t=new ke({color:"#c7d5e0",roughness:.8,side:lt}),i=new Y(new Vt(1,10,8),e);i.scale.set(.27,.23,.72),n.add(i);const s=new Y(new Vt(.2,10,8),e);s.position.set(0,.14,.64),n.add(s);const o=new Y(new un(.07,.3,6),new ke({color:"#ffb338",roughness:.6}));o.rotation.x=ml/2,o.position.set(0,.11,.94),n.add(o);const a=new Vt(1,8,6),r=new Ie,l=new Y(a,t);l.position.x=.64,l.scale.set(.64,.035,.27),r.add(l),r.position.set(.16,.08,.02),n.add(r);const c=new Ie,u=new Y(a,t);return u.position.x=-.64,u.scale.set(.64,.035,.27),c.add(u),c.position.set(-.16,.08,.02),n.add(c),n.traverse(f=>{f.isMesh&&(f.frustumCulled=!1)}),It(n),n.userData={wingR:r,wingL:c},n}function U2(n,e,t){const i=new Ie,s=new ke({color:"#fff6e8",roughness:.65}),o=new ke({color:n,roughness:.55,metalness:.06}),a=new Y(new Vt(1,16,10),o);a.scale.set(4.2,.65,1.35),a.position.y=.25,i.add(a);const r=new Y(new Cn(6.4,.16,1.4),s);r.position.y=.72,i.add(r);const l=new Y(new Cn(1.5,.55,1),s);l.position.set(-.8,1.04,0),i.add(l);const c=new Y(new Nt(.07,.09,6.8,8),new ke({color:"#d6b27b",roughness:.65}));c.position.set(.5,4.1,0),i.add(c);const u=new Ft;u.setAttribute("position",new at([.62,1.2,0,.62,7.25,0,3.55,1.25,0],3)),u.setIndex([0,1,2]),u.computeVertexNormals();const f=new ke({color:e,roughness:.78,side:lt}),h=new Y(u,f);i.add(h);const d=new Ft;d.setAttribute("position",new at([.36,1.2,0,.36,6.5,0,-2.1,1.2,0],3)),d.setIndex([0,1,2]),d.computeVertexNormals();const v=new Y(d,new ke({color:"#fff7e8",roughness:.78,side:lt}));i.add(v);const _=new Y(new Cn(.5,.26,.03),new ke({color:n,roughness:.7,side:lt}));return _.position.set(.25,7.55,0),i.add(_),It(i),i.userData.seed=t,i}function k2(n,e={}){const t=C2(881);n.fog=new Nl(16242874,135,485),n.background=new Xe("#7ecbe7");const i={uSunDir:{value:no.clone()},uTime:{value:0}},s=new Y(new Vt(760,48,24),new Yn({vertexShader:R2,fragmentShader:P2,uniforms:i,side:fn,depthWrite:!1,fog:!1}));s.renderOrder=-10,s.frustumCulled=!1,s.userData.noMerge=!0,n.add(s);const o=new go(new Us({map:Mo(),color:"#ffe0a3",transparent:!0,opacity:.74,blending:Ti,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));o.scale.set(180,180,1),o.renderOrder=-4,o.userData.noMerge=!0,n.add(o);const a=new V1(12971263,15777176,1.5);n.add(a);const r=new Y1(16773328,2.65);r.castShadow=!e.noShadows,r.shadow.mapSize.set(e.shadowSize||2048,e.shadowSize||2048),r.shadow.camera.left=-46,r.shadow.camera.right=46,r.shadow.camera.top=46,r.shadow.camera.bottom=-46,r.shadow.camera.near=10,r.shadow.camera.far=280,r.shadow.bias=-4e-4,r.shadow.normalBias=.035,n.add(r),n.add(r.target);const l={uTime:{value:0},uSunDir:{value:no.clone()}},c=new rt(980,320,110,34);c.rotateX(-ml/2);const u=new Y(c,new Yn({vertexShader:L2,fragmentShader:I2,uniforms:l,fog:!1}));u.position.set(0,-.19,-191.2),u.frustumCulled=!1,u.userData.noMerge=!0,n.add(u);const f=[[-300,-110,78,29,.42],[-360,-20,92,36,.3],[-270,-220,72,25,.48],[-425,-155,108,33,.35],[-220,150,86,27,.4],[-400,195,96,32,.3],[300,-170,80,28,.36],[360,110,98,35,.28],[120,-300,86,33,.3],[-40,-330,102,38,.22],[-490,80,136,36,.26],[70,300,92,30,.25],[-130,310,86,28,.32],[240,240,88,26,.3]],h=[];f.forEach(([x,y,C,A,T],I)=>{if(e.lowQuality&&I%2===1)return;const M=D2(A/30,t);M.position.set(x,C,y),M.rotation.y=t()*2,M.userData.speed=T,M.userData.noMerge=!0,n.add(M),h.push(M)});const d=[];[[-24,-58,24,22,.28,.8],[-72,-42,32,18,-.22,4.1],[28,-62,26,21,.24,2.2],[-112,-64,25,16,.2,5.3],[92,-48,34,25,-.19,1.4],[-152,-42,24,18,.26,3.2],[8,-108,30,27,.17,5.8]].forEach(([x,y,C,A,T,I])=>{const M=N2();M.userData.noMerge=!0,n.add(M),d.push({g:M,cx:x,cz:y,r:C,y:A,sp:T,phase:I})});const _=[];[[-70,-132,"#f27f69","#fff2d5",.55,.1],[38,-158,"#1baab0","#ffe27b",-.4,2.2],[150,-140,"#6f45a8","#fff2dd",.42,4],[-175,-170,"#ffc956","#fff0d5",.3,1.4],[250,-190,"#e45f8f","#fff6e4",-.35,3.3],[-282,-150,"#f27f69","#ffe588",.28,5.1]].forEach(([x,y,C,A,T,I],M)=>{if(e.lowQuality&&M%2===1)return;const b=U2(C,A,I);b.userData.noMerge=!0,b.position.set(x,.3,y),b.rotation.y=(M%2?ml:0)*.96,n.add(b),_.push({g:b,baseY:.3,speed:T,phase:I})});const p=new eh;function w(x,y,C,A){s.position.set(C.position.x,0,C.position.z),i.uTime.value=y,l.uTime.value=y,o.position.copy(C.position).addScaledVector(no,635),p.copy(A),p.y=0,r.target.position.copy(p),r.position.copy(p).addScaledVector(no,140),r.target.updateMatrixWorld();for(const T of h)T.position.x+=T.userData.speed*x,T.position.x>560&&(T.position.x-=1120);for(const T of _)T.g.position.x+=T.speed*x,T.g.position.x>360&&(T.g.position.x=-360),T.g.position.x<-360&&(T.g.position.x=360),T.g.position.y=T.baseY+Math.sin(y*.9+T.phase)*.18,T.g.rotation.z=Math.sin(y*.75+T.phase)*.055,T.g.rotation.x=Math.sin(y*.62+T.phase*1.3)*.035;for(const T of d){const I=T.phase+y*T.sp,M=T.cx+Math.cos(I)*T.r,b=T.cz+Math.sin(I)*T.r*.72,L=T.y+Math.sin(y*.55+T.phase)*2.2;T.g.position.set(M,L,b);const F=-Math.sin(I)*T.r*T.sp,O=Math.cos(I)*T.r*.72*T.sp;T.g.rotation.y=Math.atan2(F,O),T.g.rotation.z=T.sp>0?.22:-.22;const $=Math.sin(y*7.5+T.phase*2.1)*.46+.12;T.g.userData.wingR.rotation.z=$,T.g.userData.wingL.rotation.z=-$}}return{sky:s,ocean:u,sunSprite:o,sunLight:r,hemi:a,clouds:h,gulls:d,boats:_,update:w,sunDir:no}}const Ke=Math.PI,P=B,{mulberry32:To}=Hl,th=(n,e={})=>new Je({color:n,toneMapped:!1,...e});function O2(n,e,t,i,s){const a=To(s),r=[],l=[],c=[],u=new Xe(i[0]),f=new Xe(i[1]),h=new Xe(i[2]);for(let v=0;v<=7;v++){const _=v/7,g=_*n,p=(.55*_-t*_*_)*n,w=Math.pow(Math.sin(Math.min(1,_*.94+.055)*Ke),.62),x=Math.max(.012,w*e*.5*(v%2?.8:1)),y=(v%2?u:f).clone().offsetHSL(0,(a()-.5)*.05,(a()-.5)*.045);if(r.push(g,p-.035*w,-x,g,p+.075*w,0,g,p-.035*w,x),l.push(y.r,y.g,y.b,h.r,h.g,h.b,y.r,y.g,y.b),v<7){const C=v*3,A=C+3;c.push(C,C+1,A,C+1,A+1,A),c.push(C+1,C+2,A+1,C+2,A+2,A+1)}}const d=new Ft;return d.setAttribute("position",new at(r,3)),d.setAttribute("color",new at(l,3)),d.setIndex(c),d.computeVertexNormals(),d}function F2(n,e,t){const o=To(t+9),a=[],r=[],l=[],c=new Xe("#8f6042"),u=new Xe("#b7825b");for(let h=0;h<=10;h++){const d=h/10,v=d*n,_=e*d*d+Math.sin(d*5.5)*.08*(1-d),g=(.37-.2*d+.07*Math.pow(1-d,3))*(h===0?1.15:1);for(let p=0;p<=7;p++){const w=p/7*Ke*2,x=p===7?0:p;a.push(_+Math.cos(w)*g,v,Math.sin(w)*g);const y=(h%2===0?c:u).clone().offsetHSL(0,0,(x%2?-.025:.015)+(o()-.5)*.03);r.push(y.r,y.g,y.b)}}for(let h=0;h<10;h++)for(let d=0;d<7;d++){const v=h*8+d,_=v+7+1;l.push(v,_,v+1,v+1,_,_+1)}const f=new Ft;return f.setAttribute("position",new at(a,3)),f.setAttribute("color",new at(r,3)),f.setIndex(l),f.computeVertexNormals(),f}function B2(n,e=10,t=0){const i=To(n),s=[["#2f9864","#42a96f","#93d27a"],["#2b8f67","#4eb27b","#a5d982"],["#368f5d","#53ab6a","#b1dc82"]],o=s[t%s.length],a=[];for(let l=0;l<e;l++){const c=l/e*Ke*2+(i()-.5)*.25,u=3.5+i()*1-(l%3===0?.35:0),f=.65+i()*.2-(l%4===0?.16:0),h=.88+i()*.25-(l%4===0?.25:0),d=.3-l%4*.14+(i()-.5)*.08,v=O2(u,f,h,o,n*13+l),_=new _t().makeRotationY(c).multiply(new _t().makeRotationZ(d));v.applyMatrix4(_),a.push(v)}const r=Zl(a,!1);return a.forEach(l=>l.dispose()),r}function z2(n){const e=[{h:6.3,bend:-.8,seed:11,count:11,palette:0,coconuts:!0},{h:7.5,bend:.65,seed:23,count:10,palette:1,coconuts:!0},{h:5.5,bend:.45,seed:37,count:10,palette:2,coconuts:!1},{h:8.5,bend:-1,seed:51,count:11,palette:1,coconuts:!1}].map(h=>({...h,trunkGeo:F2(h.h,h.bend,h.seed),crownGeo:B2(h.seed,h.count,h.palette)})),t=new ke({vertexColors:!0,roughness:.93,metalness:0}),i=new ke({vertexColors:!0,roughness:.8,metalness:0,side:lt}),s=k("#6d4529",{rough:.88}),o=[],a=To(414);let r=0;const l=(h,d,v,_=1,g=null)=>{const p=e[v%e.length],w=new Ie,x=hn(h,d);w.position.set(h,x-.03,d),w.rotation.y=g??a()*Ke*2,w.scale.setScalar(_);const y=new Y(p.trunkGeo,t);y.castShadow=!0,w.add(y);const C=new Ie;C.position.set(p.bend,p.h,0),C.userData.noMerge=!0;const A=new Y(p.crownGeo,i);A.castShadow=!0,C.add(A),p.coconuts&&(Te(C,.24,s,new P(.18,-.06,.16),{x:1,y:1.05,z:1},12,!0),Te(C,.21,s,new P(-.2,-.12,-.07),{x:1,y:1.05,z:1},12,!0),Te(C,.2,s,new P(.02,-.18,-.2),{x:1,y:1.05,z:1},12,!1)),It(C),w.add(C),n.add(w),o.push({crown:C,phase:a()*10,amp:.034+a()*.018,speed:.8+a()*.35}),r++};let c=0;for(let h=-166;h<=166;h+=21.5)Math.abs(h-ft.x)<10.5||(l(h+(a()-.5)*3,-12.25,c%4,.95+a()*.17),c++);for(let h=-158;h<=158;h+=24.5)on.some(d=>Math.abs(h-d)<6.3)||h>an.alleyMinX-2&&h<an.alleyMaxX+2||(l(h+(a()-.5)*3,10.7,(c+1)%4,.8+a()*.15),c++);const u=[-148,-116,-80,0,42,102,130,164];for(const h of u)l(h,-15.9-a()*.8,(c+2)%4,1+a()*.18);on.forEach((h,d)=>{const v=d%2===0?1:-1;l(h+v*6.65,d%2===0?23.5:41,(d+1)%4,.82+a()*.14)});for(let h=-158;h<=158;h+=30)on.some(d=>Math.abs(h-d)<7)||l(h+(a()-.5)*4,83.65,3,.76+a()*.13);l(-36.4,15.3,2,.86,.4),l(16.5,10.9,0,.86,1.1);function f(h,d){for(const v of o){const _=d*v.speed+v.phase;v.crown.rotation.x=Math.sin(_)*v.amp+Math.sin(_*2.3+1)*v.amp*.35,v.crown.rotation.z=Math.cos(_*.8+v.phase*.3)*v.amp*.8,v.crown.rotation.y=Math.sin(_*.42)*v.amp*.8}}return{update:f,variants:e,count:r}}function ho(n,e,t,i,s={}){const o=new Ie;o.position.set(e,hn(e,t),t);const a=s.height??4.7,r=k("#18515e",{rough:.46,metal:.55}),l=k("#ffbd57",{rough:.35,metal:.45});fe(o,new P(0,0,0),new P(0,.55,0),.2,r,14),fe(o,new P(0,.55,0),new P(0,.8,0),.14,r,12),fe(o,new P(0,.8,0),new P(0,a,0),.075,r,10),fe(o,new P(0,1,0),new P(0,1.12,0),.1,l,10,!1),Lt(o,[new P(0,a-.04,0),new P(0,a+.42,i*.18),new P(0,a+.58,i*.68),new P(0,a+.5,i*1.35)],.055,r,16,8),fe(o,new P(0,a+.5,i*1.35),new P(0,a+.26,i*1.35),.045,l,8,!1);const c=new Y(new un(.34,.22,14,1,!0),r);if(c.position.set(0,a+.24,i*1.35),c.castShadow=!1,o.add(c),Te(o,.23,th("#fff0b4"),new P(0,a+.03,i*1.35),{x:1,y:1.18,z:1},14,!1),Te(o,.06,l,new P(0,a+.32,i*1.35),null,8,!1),s.basket){fe(o,new P(0,a-.7,0),new P(0,a-.95,-i*.45),.02,r,6,!1),Te(o,.26,k("#a5663b",{rough:.9}),new P(0,a-1.06,-i*.45),{x:1,y:.65,z:1},12,!0);const u=["#ff6f8e","#ffd55d","#fff1da","#2e9f68"];for(let f=0;f<5;f++){const h=f/5*Ke*2;Te(o,.1,k(u[f%3],{rough:.75}),new P(Math.cos(h)*.18,a-.9+f%2*.08,-i*.45+Math.sin(h)*.18),{x:1,y:.7,z:1},8,!1)}Te(o,.2,k(u[3],{rough:.8}),new P(0,a-.82,-i*.45),{x:1.2,y:.5,z:1},10,!1)}if(s.banner){const u=s.banner;fe(o,new P(0,a-1.85,0),new P(0,a-1.85,-i*.75),.024,r,6,!1);const f=new ke({color:u,roughness:.8,side:lt}),h=new Y(new rt(.52,1.1,3,3),f);h.position.set(0,a-2.4,-i*.48),h.rotation.y=.08,h.castShadow=!1,h.userData.noMerge=!0,o.add(h),o.userData.flag=h}return n.add(o),o}function na(n,e,t,i=0,s="#cf8b55"){const o=new Ie;o.position.set(e,hn(e,t),t),o.rotation.y=i;const a=k(s,{rough:.86}),r=k("#1c4855",{rough:.45,metal:.5});for(let l=0;l<4;l++)U(o,new P(2.1,.055,.13),a,new P(0,.53,-.19+l*.15),null,!0);for(let l=0;l<3;l++)U(o,new P(2.1,.115,.055),a,new P(0,.77+l*.165,.31+l*.035),new P(-.12,0,0),!0);for(const l of[-.82,.82])U(o,new P(.09,.52,.09),r,new P(l,.29,-.1)),U(o,new P(.09,.52,.09),r,new P(l,.29,.27)),U(o,new P(.08,.56,.08),r,new P(l,.78,.34),new P(-.13,0,0)),U(o,new P(.1,.08,.62),r,new P(l,.57,.07));return Lt(o,[new P(-.82,.84,.34),new P(-.88,1.02,.37),new P(-.82,1.08,.4),new P(-.82,.86,.4)],.032,r,10,6,!1),Lt(o,[new P(.82,.84,.34),new P(.88,1.02,.37),new P(.82,1.08,.4),new P(.82,.86,.4)],.032,r,10,6,!1),n.add(o),o}function _r(n,e,t,i="#1b9c9e"){const s=new Ie;s.position.set(e,hn(e,t),t);const o=k(i,{rough:.55,metal:.3});fe(s,new P(0,0,0),new P(0,.78,0),.28,o,14);const a=new Y(new $e(.29,.045,8,20),k("#183f4e",{rough:.5,metal:.4}));return a.rotation.x=Ke/2,a.position.y=.8,s.add(a),Te(s,.3,k("#183f4e",{rough:.5,metal:.4}),new P(0,.83,0),{x:1,y:.22,z:1},14,!0),n.add(s),s}function Ef(n,e,t,i=0){const s=new Ie;s.position.set(e,hn(e,t),t),s.rotation.y=i;const o=k("#e7dcc5",{rough:.48,metal:.42});for(let a=-1;a<=1;a++)Lt(s,[new P(a*.7,.02,-.42),new P(a*.7,.7,-.42),new P(a*.7,.9,-.22),new P(a*.7,.9,.22),new P(a*.7,.7,.42),new P(a*.7,.02,.42)],.038,o,18,8,!0);return U(s,new P(2.2,.06,.14),k("#1a9d9e",{rough:.6}),new P(0,.03,0),null,!1),n.add(s),s}function G2(n){const e=[],t=[-160,-122,-82,-46,4,48,96,142,168];let i=0;for(const f of t){if(Math.abs(f-ft.x)<8)continue;const h=["#ff7a69","#25b9b4","#ffd15c"];e.push(ho(n,f,-10.62,1,{height:4.7,basket:i%2===0,banner:h[i%3]})),i++}const s=[-151,-118,-86,-54,-12,44,84,121,151];for(const f of s){if(on.some(d=>Math.abs(f-d)<5.8)||f>an.alleyMinX-2.5&&f<an.alleyMaxX+2.5)continue;const h=["#ffd15c","#ff7a69","#25b9b4"];e.push(ho(n,f,8.68,-1,{height:4.5,basket:i%2===1,banner:h[i%3]})),i++}for(const f of[-132,-90,-45,0,45,90,132])e.push(ho(n,f+5.5,83.2,1,{height:4.1}));[-146,-98,-63,-5,58,108,152].forEach(f=>na(n,f,-12.42,0,"#cf8c58")),[-137,-88,19,76,127].forEach(f=>_r(n,f,-12.3,"#1b9fa0")),na(n,104,9.15,Ke,"#c98555"),na(n,30,9.15,Ke,"#c98555"),na(n,-78,9.15,Ke,"#c98555"),_r(n,110,9.1,"#e46e68"),_r(n,-86,9.1,"#e5ad47"),Ef(n,48.5,10.1,Ke/2),Ef(n,-90.5,10.1,Ke/2);const a=new Ie;a.position.set(67.3,.135,9.4),a.rotation.y=.18,U(a,new P(.72,1.1,.07),k("#15334e",{rough:.7}),new P(0,.62,0),new P(-.16,0,0));const r=en({title:"SHAKES",sub:"2 FOR $9",bg:"#ffe177",fg:"#e85050",accent:"#163b59",border:"#163b59",width:300,height:440,fontSize:78,subSize:44,radius:18,shadow:null}),l=new Y(new rt(.62,.9),new Je({map:r,toneMapped:!1}));l.position.set(0,.62,.045),l.rotation.x=-.16,a.add(l),n.add(a);const c=k("#1b4656",{rough:.45,metal:.5});for(let f=0;f<8;f++){const h=-140+f*39;if(on.some(v=>Math.abs(h-v)<6.2))continue;const d=new Ie;d.position.set(h,.135,8.15),fe(d,new P(0,0,0),new P(0,.92,0),.032,c,8,!1),U(d,new P(.2,.3,.16),k("#e6aa49",{rough:.45,metal:.45}),new P(0,1.05,0)),U(d,new P(.13,.09,.03),k("#143247",{rough:.3}),new P(0,1.09,.09),null,!1),n.add(d)}function u(f,h){for(const d of e)d.userData.flag&&(d.userData.flag.rotation.y=.08+Math.sin(h*3.1+d.position.x)*.22,d.userData.flag.rotation.x=Math.sin(h*2.2+d.position.z)*.05)}return{update:u,lamps:e}}const xr=new Map;function V2(n,e,t,i,s){const o=`${n}|${e}|${t}|${i}|${s}`;if(xr.has(o))return xr.get(o);const a=new un(n,e,t,1,!0).toNonIndexed(),r=a.attributes.position,l=new Float32Array(r.count*3),c=new Xe(i),u=new Xe(s);for(let f=0;f<r.count;f+=3){const h=f/3%2===0?c:u;for(let d=0;d<3;d++)l[(f+d)*3]=h.r,l[(f+d)*3+1]=h.g,l[(f+d)*3+2]=h.b}return a.setAttribute("color",new sn(l,3)),a.computeVertexNormals(),xr.set(o,a),a}const H2=new ke({vertexColors:!0,side:lt,roughness:.84,metalness:0}),wr=new Map;function yr(n,e){const t=`${n}|${e}`;return wr.has(t)||wr.set(t,new ke({map:Ci(n,e,7),roughness:.92})),wr.get(t)}function W2(n,e,t,i,s,o,a,r,l={}){const c=new Ie;c.position.set(t,-.28,i),c.rotation.y=l.rot??0;const u=k("#fff1d7",{rough:.5,metal:.25});fe(c,new P(0,0,0),new P(0,2.28,0),.045,u,8);const f=new Y(V2(1.65,.58,10,s,o),H2);f.position.y=2.02,f.castShadow=!0,c.add(f),Te(c,.07,k(s,{rough:.55}),new P(0,2.33,0),null,10,!1);const h=new Y(new $e(1.64,.035,6,28),k(s,{rough:.78}));h.rotation.x=Ke/2,h.position.y=1.73,c.add(h),c.rotation.z=(l.tilt??1)*.075,c.rotation.x=-.04;const d=U(c,new P(1.75,.035,1.12),yr(a,r),new P(.68,.025,.38),new P(0,.14,0),!1);if(d.castShadow=!1,l.cooler&&(U(c,new P(.52,.38,.34),k(l.cooler,{rough:.55}),new P(-.55,.19,.35),new P(0,-.22,0)),U(c,new P(.55,.07,.37),k("#fff3dc",{rough:.5}),new P(-.55,.41,.35),new P(0,-.22,0),!1)),l.lounger){const v=new Ie,_=k("#fff2db",{rough:.5,metal:.15});U(v,new P(.68,.08,1.46),_,new P(0,.3,0));for(const p of[-.27,.27])for(const w of[-.6,.6])U(v,new P(.05,.3,.05),_,new P(p,.15,w),null,!1);U(v,new P(.68,.07,1.36),yr(s,"#fff3da"),new P(0,.36,-.02),null,!1);const g=U(v,new P(.68,.075,.8),yr(s,"#fff3da"),new P(0,.6,.65),new P(-.9,0,0));g.castShadow=!1,v.position.set(-.8,.02,.55),v.rotation.y=.4,c.add(v)}return n.add(c),c}function X2(n,e,t,i,s=.33){const o=new ke({map:Lu(),roughness:.42,metalness:.02}),a=new Y(new Vt(s,22,16),o),r=-.28+s;return a.position.set(t,r,i),a.rotation.set(.4,.8,.1),a.castShadow=!0,a.userData.noMerge=!0,n.add(a),e.push({mesh:a,baseY:r,phase:e.length*1.7,amp:.025}),a}function Y2(n,e,t,i,s){const o=[{cabin:"#ffd0ab",trim:"#20ada9",roof:"#ff7965",accent:"#ffe277"},{cabin:"#a8e3d5",trim:"#ff826a",roof:"#ffe076",accent:"#1fa7a5"},{cabin:"#ffc5d2",trim:"#1da6a8",roof:"#ff8a6c",accent:"#ffe27c"},{cabin:"#ffe29b",trim:"#1fa5a3",roof:"#f66d5b",accent:"#fff2d7"}],a=o[s%o.length],r=new Ie;r.position.set(t,-.28,i);const l=k("#d7b484",{rough:.88}),c=k("#fff1d8",{rough:.75});for(const _ of[-1.45,1.45])for(const g of[-1.2,1.2])fe(r,new P(_,0,g),new P(_,2.02,g),.13,l,10);fe(r,new P(-1.45,.3,1.2),new P(1.45,1.7,1.2),.065,l,8,!1),fe(r,new P(1.45,.3,1.2),new P(-1.45,1.7,1.2),.065,l,8,!1),U(r,new P(4.15,.22,3.65),l,new P(0,2.06,0)),U(r,new P(2.85,2.15,2.65),k(a.cabin,{rough:.85}),new P(0,3.25,0)),U(r,new P(2.98,.22,2.78),c,new P(0,4.36,0));const u=new Y(new un(2.78,1,4),k(a.roof,{rough:.76}));u.rotation.y=Ke/4,u.position.y=4.93,u.castShadow=!0,r.add(u),Te(r,.11,k("#ffe079",{rough:.45,metal:.3}),new P(0,5.48,0),null,10,!1);for(const _ of[-1.34,1.34])U(r,new P(1.62,.92,.1),k("#ffd17c",{rough:.3,metal:.2,emissive:"#e8a441",emissiveIntensity:.35}),new P(.25,3.5,_)),U(r,new P(1.76,.12,.16),c,new P(.25,4.02,_),null,!1),U(r,new P(1.76,.12,.16),c,new P(.25,2.98,_),null,!1),U(r,new P(.08,.98,.17),c,new P(.25,3.5,_),null,!1),U(r,new P(1.76,.07,.17),c,new P(.25,3.5,_),null,!1);for(const _ of[-1.44,1.44])U(r,new P(.08,.86,1.15),k("#275a70",{rough:.22,metal:.45,emissive:"#12384a",emissiveIntensity:.4}),new P(_,3.5,.15)),U(r,new P(.14,.1,1.28),c,new P(_,4,.15),null,!1);for(const _ of[-.33,.33])fe(r,new P(_,.02,1.86),new P(_,2.7,1.52),.05,c,8,!1);for(let _=0;_<6;_++){const g=_/5;fe(r,new P(-.33,.25+g*2.18,1.84-g*.31),new P(.33,.25+g*2.18,1.84-g*.31),.04,c,8,!1)}const f=en({title:"LIFEGUARD",bg:a.trim,fg:"#fff2d9",accent:"#ffe178",border:"#fff2d9",width:640,height:150,fontSize:72,radius:16,sub:"",shadow:"rgba(0,0,0,.2)"});for(const _ of[-1.345,1.345]){const g=new Y(new rt(2.1,.49),new Je({map:f,toneMapped:!1}));g.position.set(0,4.08,_+(_>0?.112:-.112)),g.rotation.y=_>0?0:Ke,g.rotation.x=-.12,r.add(g)}const h=new Y(new $e(.36,.095,10,24),k("#ff6b58",{rough:.6}));h.position.set(-.93,3.3,1.52),r.add(h);for(let _=0;_<4;_++){const g=U(r,new P(.15,.115,.12),c,new P(-.93+Math.cos(_*Ke/2+Ke/4)*.36,3.3+Math.sin(_*Ke/2+Ke/4)*.36,1.52),new P(0,0,_*Ke/2+Ke/4),!1);g.castShadow=!1}fe(r,new P(-1.4,4,-1.3),new P(-1.4,7.05,-1.3),.05,c,8);const d=new Y(new rt(1.15,.65,4,2),new ke({color:a.roof,roughness:.75,side:lt}));d.position.set(-.82,6.65,-1.3),d.rotation.y=.12,d.userData.noMerge=!0,r.add(d),r.userData.flag=d;const v=new Y(new Ri(.21,1.95,6,12),k(s%2?"#ffd259":"#ff7f67",{rough:.4}));return v.scale.set(1.15,1,.26),v.position.set(1.85,1.32,1.52),v.rotation.z=-.18,v.rotation.y=.2,v.castShadow=!0,r.add(v),n.add(r),e.push({minX:t-2.25,maxX:t+2.25,minZ:i-2.15,maxZ:i+2.2,tag:"tower",noLOS:!0}),r}function q2(n,e,t){const i=new Ie;i.position.set(e,-.28,t);const s=k("#d9b273",{rough:.96}),o=k("#edcd94",{rough:.95});Te(i,1.5,s,new P(0,-.12,0),{x:1.35,y:.26,z:1.25},18,!0);const a=[[-.85,0,.5,.9],[.85,0,.5,.78],[0,.55,.62,1.32]];for(const[r,l,c,u]of a){fe(i,new P(r,0,l),new P(r,u,l),c,o,14);const f=new Y(new un(c*1.08,.5,14),k("#c99f61",{rough:.96}));f.position.set(r,u+.25,l),f.castShadow=!0,i.add(f);for(let h=-1;h<=1;h++)U(i,new P(.14,.18,.13),s,new P(r+h*c*.62,u-.02,l),null,!1)}fe(i,new P(0,1.35,.55),new P(0,2.05,.55),.02,k("#fff1d7",{rough:.6}),6,!1),U(i,new P(.38,.23,.025),k("#ff6d5b",{rough:.7}),new P(.2,1.93,.55),null,!1),n.add(i)}function Z2(n,e){const t=To(919),i=[],s=[];[[-162,-22.4,"#ff7567","#fff2dd","#22b7b2","#fff0d4",1],[-153,-25.5,"#24b8b3","#fff1da","#ffd15a","#ff806a",0],[-144,-21.1,"#ffd15d","#fff3dd","#ff8e74","#fff2d8",1],[-119,-21.9,"#ff8cb0","#fff1df","#1fb4ae","#fff1d8",0],[-111,-25.6,"#1eb6b2","#fff3de","#ffd360","#fff2d8",1],[-100,-22.8,"#ffce58","#fff2dd","#ff7b67","#fff3dd",0],[-88,-25.8,"#27b8b4","#fff1dc","#ffd15c","#ff866c",0],[-59,-25.4,"#ffd15b","#fff3df","#24b8b1","#fff2dd",1],[-34.7,-25.7,"#ff8eb2","#fff3de","#1fb4af","#fff2dc",0],[34.8,-21.2,"#1fb6b1","#fff1da","#ffd25a","#ff806c",1],[43.7,-25.5,"#ffcd56","#fff3df","#ff7d67","#fff3de",0],[52.8,-21.7,"#ff8ab0","#fff2df","#1eb6b2","#fff2dc",1],[61.7,-25.2,"#22b8b3","#fff2df","#ffd35c","#ff806b",0],[70.6,-22.6,"#ffd159","#fff3df","#ff816b","#fff1dc",0],[96.3,-21.9,"#ff7e68","#fff2dd","#1fb4af","#fff2da",1],[105.2,-25.4,"#21b5b0","#fff2de","#ffd25a","#ff8470",0],[114.3,-21.6,"#ffd15b","#fff3df","#22b6b2","#fff2de",1],[124,-25.5,"#ff8db0","#fff2df","#1cacaa","#fff2db",0],[140,-23.5,"#22b6b2","#fff2dd","#ffce57","#ff806a",1],[162.2,-21.3,"#ffce56","#fff2dd","#ff7c68","#fff3df",0],[168.6,-25.8,"#ff8bb1","#fff2df","#1fb5b1","#fff2da",0]].forEach(([p,w,x,y,C,A,T],I)=>{W2(n,i,p,w,x,y,C,A,{rot:t()*2.2-1.1,tilt:I%2?1:-1,cooler:I%3===0?["#1fa5a4","#ffcf56","#fa6e6c"][I%3]:null,lounger:!!T})}),[[-156,-23.7,.36],[-106,-22.1,.3],[-85,-23.7,.34],[47,-22.8,.36],[67.5,-24.1,.3],[108.5,-22.7,.34],[143.5,-25.6,.32],[165,-22.9,.36]].forEach(([p,w,x])=>X2(n,i,p,w,x)),[-128,-68,84,150].forEach((p,w)=>{const x=Y2(n,e,p,-17.8,w);s.push({mesh:x.userData.flag,phase:w*1.4})});const r=en({title:"MARIGOLD BEACH",sub:"VICE BAY PARKS & RECREATION",bg:"#ffd35a",fg:"#113e56",accent:"#087e8e",border:"#0c7082",width:1600,height:360,fontSize:156,subSize:46,radius:30,shadow:"rgba(80,40,20,.25)"}),l=new Ie;l.position.set(-47.5,1.65,-23.7),l.rotation.x=-.72,U(l,new P(14.25,3.45,.22),k("#0c7082",{rough:.62}),new P(0,0,-.13));const c=new Y(new rt(13.8,3.1),new Je({map:r,toneMapped:!1}));c.position.z=.002,l.add(c),n.add(l);for(const p of[-5.6,5.6])fe(n,new P(-47.5+p,-.28,-25.1),new P(-47.5+p,2.3,-25.1),.1,k("#98633d",{rough:.9}),8);const u=new Y(new rt(15.2,11.3),k("#efd293",{rough:.94}));u.rotation.x=-Ke/2,u.position.set(3.5,-.272,-24.4),u.receiveShadow=!0,n.add(u);const f=k("#fff6e6",{rough:.85});for(const p of[-6.9,6.9])U(n,new P(.1,.025,10.6),f,new P(3.5+p,-.255,-24.4),null,!1);for(const p of[-5.3,5.3])U(n,new P(13.9,.025,.1),f,new P(3.5,-.255,-24.4+p),null,!1);U(n,new P(.1,.025,10.6),f,new P(3.5,-.253,-24.4),null,!1);const h=k("#fff1d8",{rough:.55,metal:.25});for(const p of[-5.8,5.8])fe(n,new P(3.5+p,-.28,-24.4),new P(3.5+p,2.75,-24.4),.07,h,10),Te(n,.11,k("#ff7863",{rough:.6}),new P(3.5+p,2.8,-24.4),null,10,!1);const d=new Y(new rt(11.6,1.08,1,1),new ke({map:Nu(),transparent:!0,alphaTest:.08,side:lt,roughness:.85}));d.position.set(3.5,2.12,-24.4),n.add(d),U(n,new P(11.7,.07,.03),k("#fff6e5",{rough:.8}),new P(3.5,2.68,-24.4),null,!1),q2(n,-36.8,-24.1);const v=[[-146,-27.1,"#ff7c66","#ffe27b",.24],[-86,-20,"#24b8b2","#fff2d8",-.2],[44.5,-19.8,"#ffd05c","#ff7b64",.3],[131,-26.2,"#f28ab0","#fff3df",-.24]];for(const[p,w,x,y,C]of v){const A=new Ie;A.position.set(p,-.28,w);const T=new Y(new Ri(.23,2.35,6,12),k(x,{rough:.4}));T.scale.set(1.2,1,.27),T.position.y=1.22,T.rotation.z=C,T.rotation.x=-.1,T.castShadow=!0,A.add(T);const I=U(A,new P(.12,2.1,.05),k(y,{rough:.45}),new P(C*.42,1.25,.075),new P(-.1,0,C),!1);I.castShadow=!1,n.add(A)}const _=k("#6a9c52",{rough:.9});for(let p=0;p<28;p++){const w=-170+t()*340;if(w>-33&&w<-15)continue;const x=-13.65-t()*.55;for(let y=0;y<3;y++){const C=new Y(new un(.075,.7+t()*.35,4),_);C.position.set(w+(y-1)*.16,-.28+.34,x+(t()-.5)*.25),C.rotation.z=(y-1)*.26+(t()-.5)*.2,C.rotation.x=(t()-.5)*.2,n.add(C)}}Te(n,1.7,k("#ecd095",{rough:.95}),new P(-47.5,-.58,-23.8),{x:1.7,y:.22,z:.6},18,!1);function g(p,w){for(const x of i)x.mesh.position.y=x.baseY+Math.sin(w*1.7+x.phase)*x.amp,x.mesh.rotation.z+=p*.12;for(const x of s)x.mesh.rotation.y=.12+Math.sin(w*3.4+x.phase)*.22,x.mesh.rotation.z=Math.sin(w*2.6+x.phase)*.05}return{update:g}}function nh(n,e){const t=new Vt(.095,8,6),i=new Je({color:"#ffffff",toneMapped:!1});let s=0;e.forEach(c=>s+=c.count);const o=new Ra(t,i,s),a=new Ot,r=["#ffe17a","#ff8d92","#6be5dc","#fff2c0","#ffb457","#a6e5ff"];let l=0;return e.forEach((c,u)=>{const f=[c.a.clone(),c.a.clone().lerp(c.b,.5).add(new P(0,-c.sag,0)),c.b.clone()];Lt(n,f,.018,k("#1a2e42",{rough:.6}),16,5,!1);const h=new Ol(f);for(let d=0;d<c.count;d++){const v=(d+.5)/c.count,_=h.getPoint(v);a.position.set(_.x,_.y-.12,_.z),a.scale.setScalar(.85+d%3*.1),a.updateMatrix(),o.setMatrixAt(l,a.matrix),o.setColorAt(l,new Xe(c.colors?c.colors[d%c.colors.length]:r[(d+u)%r.length])),l++}}),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),n.add(o),o}function $2(n,e,t){const i=new Ie;i.position.set(e,0,t),i.rotation.y=-Ke/2,n.add(i);const s=22,o=15.5,a=k("#fff0d5",{rough:.5,metal:.12}),r=k("#ff7865",{rough:.5,metal:.12}),l=k("#22b4b0",{rough:.48,metal:.15}),c=k("#1b3d5b",{rough:.55,metal:.15});for(const b of[-6.25,6.25]){for(const L of[-5.1,5.1])Lt(i,[new P(L,-1.5,b),new P(L*.45,s*.52,b),new P(0,s,b)],.32,a,22,10,!0);fe(i,new P(-2.9,s*.46,b),new P(2.9,s*.46,b),.18,r,10,!0),fe(i,new P(-4.2,4.8,b),new P(4.2,4.8,b),.2,l,10,!0),U(i,new P(11.8,1.1,1.4),c,new P(0,.2,b),null,!0)}const u=new Y(new Nt(1.1,1.1,15.4,20),r);u.rotation.x=Ke/2,u.position.set(0,s,0),i.add(u);const f=en({title:"VICE BAY WHEEL",bg:"#16344e",fg:"#ffe27a",accent:"#ff9871",border:"#ffe27a",width:1100,height:220,fontSize:96,radius:22,sub:""}),h=new Y(new rt(8.6,1.72),new Je({map:f,toneMapped:!1,side:lt}));h.position.set(0,s,-7.95),h.rotation.y=Ke,i.add(h),U(i,new P(9,2.05,.22),c,new P(0,s,-7.76));const d=new Ie;d.position.set(0,s,0),d.userData.noMerge=!0,i.add(d);for(const b of[-.42,.42]){const L=new Y(new $e(o,.23,10,72),a);L.position.z=b,L.castShadow=!0,d.add(L);const F=new Y(new $e(o*.8,.085,8,64),l);F.position.z=b*.8,d.add(F);const O=new Y(new $e(o*.52,.065,8,48),r);O.position.z=b*.65,d.add(O)}for(let b=0;b<16;b++){const L=b/16*Ke*2,F=(b+1)/16*Ke*2;fe(d,new P(Math.cos(L)*o,Math.sin(L)*o,-.42),new P(Math.cos(F)*o,Math.sin(F)*o,.42),.075,r,6,!1),fe(d,new P(Math.cos(L)*o,Math.sin(L)*o,-.42),new P(0,0,-.4),.085,a,6,!0),fe(d,new P(Math.cos(L)*o,Math.sin(L)*o,.42),new P(0,0,.4),.075,a,6,!1),fe(d,new P(Math.cos(L)*o*.8,Math.sin(L)*o*.8,-.34),new P(Math.cos(F)*o*.8,Math.sin(F)*o*.8,.34),.06,l,6,!1)}const v=new Y(new Nt(2.25,2.25,2.3,28),r);v.rotation.x=Ke/2,d.add(v);const _=new Y(new Nt(1.45,1.45,2.6,24),a);_.rotation.x=Ke/2,d.add(_);const g=new Y(new Nt(.85,.85,2.75,10),l);g.rotation.x=Ke/2,d.add(g);const p=new Vt(.16,8,6),w=new Je({color:"#ffffff",toneMapped:!1}),x=40,y=new Ra(p,w,x),C=new Ot,A=["#ffe37a","#ff9ca4","#6ce7df","#fff4c9","#ffb95a"];for(let b=0;b<x;b++){const L=b/x*Ke*2;C.position.set(Math.cos(L)*(o+.02),Math.sin(L)*(o+.02),-.68),C.updateMatrix(),y.setMatrixAt(b,C.matrix),y.setColorAt(b,new Xe(A[b%A.length]))}y.instanceColor&&(y.instanceColor.needsUpdate=!0),d.add(y);const T=["#ff7967","#ffd15b","#22b8b3","#ff95b5","#7b5ac8","#55c78e","#ff9e4d","#56bce8"],I=[],M=12;for(let b=0;b<M;b++){const L=b/M*Ke*2,F=new Ie;F.position.set(Math.cos(L)*(o-.3),Math.sin(L)*(o-.3),-.82);const O=k(T[b%T.length],{rough:.48,metal:.1});fe(F,new P(0,0,0),new P(0,-1.15,0),.07,c,8,!1),fe(F,new P(0,-.38,0),new P(0,-.38,.55),.055,c,6,!1);const $=new Y(new Vt(1,20,14),O);$.scale.set(1.08,.92,.9),$.position.y=-1.9,$.castShadow=!0,F.add($),U(F,new P(1.95,.14,1.55),c,new P(0,-1.28,0)),Te(F,1,O,new P(0,-1.18,0),{x:1.12,y:.28,z:.95},16,!1),U(F,new P(1.82,.42,1.56),k("#d4f4f0",{rough:.22,metal:.2,emissive:"#8ed3d0",emissiveIntensity:.25}),new P(0,-1.78,0),null,!1),U(F,new P(.08,.42,1.65),c,new P(0,-1.78,0),null,!1),It(F),d.add(F),I.push(F)}return It(d),{root:i,wheel:d,gondolas:I,hubY:s}}function br(n,e,t,i,s,o){const a=new Ie;a.position.set(t,.13,i);const r=2.5,l=4,c=2.7,u=k(o.body,{rough:.82}),f=k(o.trim,{rough:.7}),h=k(o.accent,{rough:.62});U(a,new P(r,c,l),u,new P(0,c/2,0),null,!0),U(a,new P(r+.12,.22,l+.12),f,new P(0,c+.08,0),null,!0);const d=-s*(r/2+.03);U(a,new P(.12,1.25,2.9),k("#17394c",{rough:.3,metal:.2,emissive:"#e5a13b",emissiveIntensity:.35}),new P(d,1.68,0)),U(a,new P(.55,.1,3.2),f,new P(d-s*.2,1.03,0)),U(a,new P(.16,.18,3.1),f,new P(d,2.35,0)),U(a,new P(.24,.18,3.1),f,new P(d,1,0));const v=new ke({map:Ci(o.accent,"#fff2da",9),roughness:.85,side:lt});U(a,new P(1.15,.09,4.2),v,new P(d-s*.45,2.62,0),new P(0,0,s*.24),!0),U(a,new P(.05,.26,4.2),v,new P(d-s*.95,2.37,0),new P(0,0,s*.24),!1);const _=en({title:o.title,sub:o.sub||"",bg:"#13304b",fg:"#ffe37a",accent:"#ff9b78",border:"#ffe37a",width:768,height:210,fontSize:92,subSize:32,radius:18});U(a,new P(.18,1.06,3.55),k("#13304b",{rough:.58}),new P(d-s*.06,3.34,0));const g=new Y(new rt(3.35,.93),new Je({map:_,toneMapped:!1}));g.rotation.y=s>0?-Ke/2:Ke/2,g.position.set(d-s*.16,3.34,0),a.add(g),U(a,new P(r*.72,.35,l*.64),h,new P(0,c+.36,0),null,!0),U(a,new P(r*.46,.22,l*.4),f,new P(0,c+.65,0),null,!1),Te(a,.25,h,new P(0,c+.88,0),null,12,!0);for(let p=0;p<4;p++){const w=-1.25+p*.8;fe(a,new P(d-s*.18,1.1,w),new P(d-s*.18,1.34+p%2*.1,w),.11,k(["#ff7b7a","#ffd15c","#50c8c2","#ff9fb9"][p],{rough:.5}),10,!1)}return n.add(a),e.push({minX:t-r/2-.12,maxX:t+r/2+.12,minZ:i-l/2-.12,maxZ:i+l/2+.12,tag:"kiosk",noLOS:!0}),a}function K2(n,e){const t=ft.x,i=t,s=k("#6e4d36",{rough:.9}),o=k("#fff1d8",{rough:.68}),a=k("#1da9aa",{rough:.55}),r=new ke({map:Su("#b97a4f","#8e5636","#d59764"),roughness:.88}),l=new Y(new rt(10,90.2),r);l.rotation.x=-Ke/2,l.position.set(t,.128,-57.55);const c=l.geometry.attributes.uv;for(let b=0;b<c.count;b++)c.setXY(b,c.getX(b)*2.6,c.getY(b)*24);c.needsUpdate=!0,l.receiveShadow=!0,n.add(l);for(const b of[-1,1]){U(n,new P(.3,.46,90.3),s,new P(t+b*5,-.09,-57.55),null,!1),U(n,new P(.26,.3,90.3),o,new P(t+b*5,.22,-57.55),null,!1);for(let L=-15;L>=-102;L-=6)fe(n,new P(t+b*4.62,-1.6,L),new P(t+b*4.62,.15,L),.22,s,10,!1)}U(n,new P(9.9,.12,1.25),k("#bd8257",{rough:.86}),new P(t,.075,-12.65),null,!1);for(const b of[-1,1]){const L=t+b*4.86;for(let F=-14.1;F>=-102.2;F-=4.45)U(n,new P(.11,1.05,.11),o,new P(L,.65,F),null,!0),Math.abs(b)===1&&Te(n,.085,a,new P(L,1.22,F),null,8,!1);U(n,new P(.13,.1,88.2),o,new P(L,1.15,-58.15),null,!0),U(n,new P(.08,.065,88.2),o,new P(L,.72,-58.15),null,!1),U(n,new P(.06,.05,88.2),o,new P(L,.38,-58.15),null,!1),e.push({minX:L-.28,maxX:L+.28,minZ:-102.6,maxZ:-12.75,tag:"pierRail",noLOS:!0})}e.push({minX:t-5,maxX:t+5,minZ:-103.1,maxZ:-102.35,tag:"pierEnd",noLOS:!0}),U(n,new P(10,1.15,.16),o,new P(t,.7,-102.6),null,!0),U(n,new P(10.2,.18,.28),a,new P(t,1.28,-102.6),null,!0);const u=en({title:"END OF THE PIER",sub:"THE FISH ARE THAT WAY  ↓",bg:"#153750",fg:"#ffe27a",accent:"#ff9672",border:"#ffe27a",width:900,height:230,fontSize:84,subSize:32,radius:20}),f=new Y(new rt(6.4,1.64),new Je({map:u,toneMapped:!1}));f.position.set(t,2.3,-102.5),n.add(f),U(n,new P(6.7,1.9,.14),k("#153750",{rough:.58}),new P(t,2.3,-102.59));for(const b of[-1,1])fe(n,new P(t+b*2.6,.1,-102.55),new P(t+b*2.6,3.3,-102.55),.07,o,8);const h=-12.92;for(const b of[-1,1]){const L=t+b*4.85;U(n,new P(.76,6,.76),o,new P(L,3.12,h),null,!0),U(n,new P(.88,.38,.88),a,new P(L,1,h),null,!0),U(n,new P(.88,.38,.88),a,new P(L,4.7,h),null,!0),U(n,new P(.95,.34,.95),k("#ffcf59",{rough:.4,metal:.35}),new P(L,6.1,h),null,!0),Te(n,.32,a,new P(L,6.6,h),{x:1,y:1.15,z:1},12,!0)}U(n,new P(11,.42,.5),o,new P(t,6,h),null,!0),U(n,new P(10.7,2.15,.26),k("#143650",{rough:.58}),new P(t,5.22,h));const d=en({title:"PELICAN PIER",sub:"CANDY · RIDES · SUNSETS",bg:"#163b57",fg:"#ffe27a",accent:"#ff9c7b",border:"#ffe27a",width:1400,height:300,fontSize:140,subSize:42,radius:26}),v=new Y(new rt(10.35,2.02),new Je({map:d,toneMapped:!1}));v.position.set(t,5.22,h+.15),v.rotation.x=-.06,n.add(v);const _=new Y(new rt(1.15,.55,4,2),new ke({color:"#ff7f6b",roughness:.78,side:lt}));_.position.set(t-3.4,6.86,h),_.rotation.y=.2,_.userData.noMerge=!0,n.add(_);const g=new Y(new rt(1.15,.55,4,2),new ke({color:"#20b4af",roughness:.78,side:lt}));g.position.set(t+3.4,6.86,h),g.rotation.y=-.2,g.userData.noMerge=!0,n.add(g);const p=[],w=[-22,-39.5,-58,-76,-95];for(let b=0;b<w.length;b++){const L=w[b];ho(n,t-4.5,L,1,{height:4.6,basket:b%2===0}),ho(n,t+4.5,L,-1,{height:4.6,basket:b%2===1});const F=4.9+b%2*.25,O=4.95+(b+1)%2*.25;p.push({a:new P(t-4.5,F,L),b:new P(t+4.5,O,L+.9),sag:1,count:10})}nh(n,p);for(let b=0;b<w.length-1;b++)Lt(n,[new P(t-4.5,4.95,w[b]),new P(t-4.5,4.3,(w[b]+w[b+1])/2),new P(t-4.5,4.95,w[b+1])],.018,k("#1a2e42",{rough:.6}),12,5,!1),Lt(n,[new P(t+4.5,4.95,w[b]),new P(t+4.5,4.3,(w[b]+w[b+1])/2),new P(t+4.5,4.95,w[b+1])],.018,k("#1a2e42",{rough:.6}),12,5,!1);br(n,e,t+3.32,-34,1,{title:"SALTY TAFFY",sub:"PULLED FRESH DAILY",body:"#ffb4a3",trim:"#fff1d6",accent:"#1fb4b0"}),br(n,e,t-3.32,-49.5,-1,{title:"FUNNEL CAKES",sub:"POWDERED SUGAR · NO NAPKINS",body:"#ffe18a",trim:"#fff2dd",accent:"#ff7d6a"}),br(n,e,t+3.32,-67.2,1,{title:"PIER PRESSURE",sub:"COLD DRINKS · HOT GOSSIP",body:"#93d9d0",trim:"#fff1da",accent:"#7852bd"});const x=new Ie;x.position.set(t+6.9,.02,-16.2),U(x,new P(3.3,.16,3.6),k("#b97d54",{rough:.86}),new P(0,.02,0)),U(x,new P(2.3,2.5,2.3),k("#ffd6a4",{rough:.82}),new P(0,1.38,0),null,!0),U(x,new P(2.5,.2,2.5),k("#1caeaa",{rough:.65}),new P(0,2.72,0),null,!0),U(x,new P(.12,1,1.35),k("#163c52",{rough:.3,metal:.2,emissive:"#e7a43e",emissiveIntensity:.32}),new P(-1.18,1.6,0)),U(x,new P(.45,.09,1.6),k("#fff0d6",{rough:.65}),new P(-1.35,1.04,0));const y=en({title:"TICKETS",bg:"#143650",fg:"#ffe07a",accent:"#ff9a78",border:"#ffe07a",width:512,height:140,fontSize:84,radius:16}),C=new Y(new rt(2.15,.59),new Je({map:y,toneMapped:!1}));C.position.set(-1.25,2.42,0),C.rotation.y=-Ke/2,x.add(C);const A=new Y(new un(2.1,.9,4),k("#ff7e6b",{rough:.72}));A.rotation.y=Ke/4,A.position.y=3.24,x.add(A),n.add(x),e.push({minX:t+5.4,maxX:t+8.5,minZ:-18.1,maxZ:-14.3,tag:"ticketBooth",noLOS:!0});const T=$2(n,i,ft.ferrisZ);let I=0;function M(b,L){I-=b*.085,T.wheel.rotation.z=I;for(const F of T.gondolas)F.rotation.z=-I;_.rotation.y=.2+Math.sin(L*3.1)*.25,g.rotation.y=-.2+Math.sin(L*2.8+1.5)*.25}return{update:M,ferris:T,archSign:v}}function J2(n){const e=an.x,t=an.z,i=.07,s=new Je({color:"#ffd45a",toneMapped:!1}),o=new Je({color:"#fff1b4",toneMapped:!1}),a=new Je({color:"#ffbe3e",transparent:!0,opacity:.16,depthWrite:!1,blending:Ti,toneMapped:!1}),r=new Y(new $e(2.55,.12,10,52),s);r.rotation.x=Ke/2,r.position.set(e,i+.05,t),r.userData.noMerge=!0,n.add(r);const l=new Y(new $e(2.98,.04,8,56),o);l.rotation.x=Ke/2,l.position.set(e,i+.045,t),l.userData.noMerge=!0,n.add(l);const c=new Y(new Pi(2.48,44),a);c.rotation.x=-Ke/2,c.position.set(e,i+.025,t),c.userData.noMerge=!0,n.add(c);for(let O=0;O<3;O++){const $=U(n,new P(.85,.035,.18),k("#ffd45a",{rough:.6,emissive:"#ffbf3f",emissiveIntensity:.35}),new P(e,i+.03,t+3.7+O*.55),new P(0,Ke/4,0),!1);$.castShadow=!1}const u=new Je({color:"#ffd45a",transparent:!0,opacity:.085,depthWrite:!1,blending:Ti,side:lt,toneMapped:!1}),f=new Y(new Nt(2.05,2.5,8.6,28,1,!0),u);f.position.set(e,i+4.35,t),f.userData.noMerge=!0,n.add(f);const h=new Us({map:zu("#ffd45a","#13263f"),transparent:!0,depthWrite:!1,toneMapped:!1}),d=new go(h);d.position.set(e,8.2,t),d.scale.set(2.25,2.25,1),d.userData.noMerge=!0,n.add(d);const v=new Us({map:Mo(),color:"#ffd15a",transparent:!0,opacity:.5,depthWrite:!1,blending:Ti,toneMapped:!1}),_=new go(v);_.position.copy(d.position),_.scale.set(5.2,5.2,1),_.userData.noMerge=!0,n.add(_);const g=new W1("#ffce63",18,17,2);g.position.set(e,4.8,t),n.add(g);const p=an.archZ,w=k("#163a50",{rough:.6}),x=k("#ffd15a",{rough:.55});for(const O of[-33.15,-24.85])fe(n,new P(O,.02,p),new P(O,4.65,p),.085,w,10),fe(n,new P(O,4.34,p),new P(O,4.82,p),.125,x,10,!1);U(n,new P(9.3,.22,.26),w,new P(-29,4.72,p)),U(n,new P(9.3,2.08,.22),w,new P(-29,5.02,p));const y=en({title:"BIG TUNA’S",sub:"PAWN & PEDALS · WE BUY HOT",bg:"#102941",fg:"#ffe46e",accent:"#75efe3",border:"#ffe46e",width:1400,height:310,fontSize:150,subSize:44,radius:26}),C=new Y(new rt(9,2),new Je({map:y,toneMapped:!1}));C.position.set(-29,5.02,p+.125),n.add(C);for(let O=0;O<3;O++){const $=-32.2+O*3.2;Te(n,.11,th(O%2?"#ffe178":"#ff8f84"),new P($,4.84,p+.18),null,8,!1)}const A=new Y(new rt(7.6,9.5),new Je({map:Ru(),toneMapped:!1}));A.position.set(-24.49,5.25,19.3),A.rotation.y=-Ke/2,n.add(A);const T=[{a:new P(-32.7,4.75,14.6),b:new P(-25.35,4.85,15.4),sag:.55,count:8},{a:new P(-32.7,4.85,17.4),b:new P(-25.35,4.7,18.3),sag:.6,count:8},{a:new P(-32.7,4.7,20.4),b:new P(-25.35,4.8,21.1),sag:.55,count:8},{a:new P(-32.7,4.8,23.2),b:new P(-25.35,4.7,24),sag:.55,count:8}];nh(n,T);const I=k("#a96b3f",{rough:.9});U(n,new P(1.05,1.05,1.05),I,new P(-34.2,.6,24.3),new P(0,.3,0),!0),U(n,new P(.8,.8,.8),k("#c58b58",{rough:.9}),new P(-34.1,1.55,24.3),new P(0,-.2,0),!0),fe(n,new P(-35.4,.04,22.6),new P(-35.4,1.05,22.6),.42,k("#1d8d99",{rough:.55,metal:.25}),16,!0),fe(n,new P(-35.4,1.05,22.6),new P(-35.4,1.12,22.6),.445,k("#ffd15a",{rough:.5}),16,!1);const M=new Y(new $e(.44,.14,8,20),k("#232d3a",{rough:.8}));M.position.set(-25.45,.52,13.55),M.rotation.y=Ke/2,n.add(M);const b=en({title:"HOT BIKES?",sub:"WE PAY CASH →",bg:"#ffd45a",fg:"#143049",accent:"#e8514d",border:"#143049",width:520,height:240,fontSize:82,subSize:40,radius:18,shadow:null}),L=new Y(new rt(2.3,1.06),new Je({map:b,toneMapped:!1}));L.position.set(-34.7,2.15,12.42),n.add(L);for(const O of[-35.75,-33.65])fe(n,new P(O,.05,12.48),new P(O,2.8,12.48),.045,w,8,!1);function F(O,$){const ee=.5+.5*Math.sin($*3.2);l.scale.setScalar(1+Math.sin($*2.6)*.045),_.scale.setScalar(4.7+ee*.9),_.material.opacity=.35+ee*.25,a.opacity=.12+ee*.1,d.position.y=8.2+Math.sin($*1.8)*.22,_.position.y=d.position.y,_.position.x=e,_.position.z=t,f.rotation.y=$*.25,l.rotation.z=$*.35}return{update:F,marker:{ring:r,outerRing:l,inner:c,beam:f,dollar:d,halo:_,glowLight:g,ringMat:s,outerMat:o,beamMat:u,innerMat:a,haloMat:v},dropPos:new P(e,i,t)}}function j2(n,e){const t=z2(n),i=G2(n),s=Z2(n,e),o=K2(n,e),a=J2(n);function r(l,c){t.update(l,c),i.update(l,c),s.update(l,c),o.update(l,c),a.update(l,c)}return{palms:t,furniture:i,beach:s,pier:o,fence:a,update:r}}const Wi=Math.PI;function Nn(n,e,t,i,s,o,a,r=4){const l=new rt(e,t);l.rotateX(-Wi/2);const c=l.attributes.uv;for(let f=0;f<c.count;f++)c.setXY(f,c.getX(f)*e/r,c.getY(f)*t/r);c.needsUpdate=!0;const u=new Y(l,a);return u.position.set(i,s,o),u.receiveShadow=!0,n.add(u),u}function ia(n,e,t,i){if(!e.length)return null;const s=new rt(1,1);s.rotateX(-Wi/2);const o=new Je({color:i,toneMapped:!1}),a=new Ra(s,o,e.length),r=new Ot;return e.forEach((l,c)=>{r.position.set(l.x,t,l.z),r.rotation.set(0,l.rot||0,0),r.scale.set(l.sx,1,l.sz),r.updateMatrix(),a.setMatrixAt(c,r.matrix)}),a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,n.add(a),a}function Q2(n){const e={roadWhite:[],roadYellow:[],laneCream:[],laneDark:[]},t=(c,u,f,h,d=0)=>e.roadWhite.push({x:c,z:u,sx:f,sz:h,rot:d}),i=(c,u,f,h,d=0)=>e.roadYellow.push({x:c,z:u,sx:f,sz:h,rot:d}),s=(c,u=8.2)=>on.some(f=>Math.abs(c-f)<u);i(0,Zi-.16,354,.12),i(0,Zi+.16,354,.12);for(let c=-171;c<=171;c+=6)if(!s(c))for(const u of[-3.1,4.1])t(c,u,2.7,.115);t(0,Hu+.24,354,.11),t(0,Wu-.24,354,.11);for(const c of on){for(const u of[-7.4,7.4])for(let f=-5.6;f<=6.6;f+=1.15)t(c+u,f,2.35,.54);for(let u=c-4.15;u<=c+4.15;u+=1.05)t(u,10.25,.52,2.35);for(let u=17;u<=67;u+=6)Math.abs(u-42)<2||i(c,u,.115,2.7);t(c-4.68,43,.1,57.5),t(c+4.68,43,.1,57.5),t(c-2.3,14.5,4.3,.28);for(let u=c-4.15;u<=c+4.15;u+=1.05)t(u,vo+1.15,.52,2.2)}for(let c=-171;c<=171;c+=6)s(c,7.8)||i(c,uo,2.7,.115);t(0,vo+.25,354,.1),t(0,Wl-.25,354,.1),e.laneCream.push({x:0,z:-10.07,sx:354,sz:.115}),e.laneCream.push({x:0,z:-6.84,sx:354,sz:.115});for(let c=-170;c<=170;c+=5.5)e.laneDark.push({x:c,z:-8.45,sx:1.1,sz:.055});for(let c=-168;c<=168;c+=10.5)s(c,7)||(e.laneCream.push({x:c,z:-9.72,sx:1.1,sz:.1}),e.laneCream.push({x:c,z:-7.2,sx:1.1,sz:.1}));ia(n,e.roadWhite,.039,"#fff0d0"),ia(n,e.roadYellow,.039,"#ffd056"),ia(n,e.laneCream,.066,"#fff1d3"),ia(n,e.laneDark,.065,"#b55744");const o=Cu("#fff1d4"),a=new Je({map:o,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let c=-160;c<=160;c+=27){if(Math.abs(c-ft.x)<11)continue;const u=new rt(1.45,2.9);u.rotateX(-Wi/2);const f=new Y(u,a);f.position.set(c,.069,-8.45),f.rotation.y=-Wi/2,f.renderOrder=1,n.add(f)}const r=At(160,300,(c,u,f)=>{c.clearRect(0,0,u,f),c.fillStyle="#fff0d0",c.beginPath(),c.moveTo(u/2,8),c.lineTo(u-12,124),c.lineTo(u*.65,124),c.lineTo(u*.65,f-12),c.lineTo(u*.35,f-12),c.lineTo(u*.35,124),c.lineTo(12,124),c.closePath(),c.fill()}),l=new Je({map:r,transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(const[c,u]of[[128,-1.35],[64,-4.9],[0,-1.35],[-88,-4.9],[-132,-1.35],[104,2.3],[-45,5.9],[36,2.3]]){if(s(c,9))continue;const f=new rt(1.05,2.9);f.rotateX(-Wi/2);const h=new Y(f,l),d=u>Zi;h.position.set(c,.043,u),h.rotation.y=d?-Wi/2:Wi/2,h.renderOrder=1,n.add(h)}}function ev(n,e){const t=(s,o,a,r)=>{Nn(n,o-s,r-a,(s+o)/2,.132,(a+r)/2,e,3.4)};let i=-178;for(const s of on)t(i,s-5.15,7.72,12.82),i=s+5.15;t(i,178,7.72,12.82);for(const s of on)t(s-8.1,s-5.15,12.82,71.5),t(s+5.15,s+8.1,12.82,71.5);i=-178;for(const s of on)t(i,s-5.15,71.5,vo),i=s+5.15;t(i,178,71.5,vo),t(-178,178,Wl,85.5)}function tv(n,e={}){const t=[],i=A2(n,t),s=k2(n,{shadowSize:e.shadowSize||2048,noShadows:!!e.noShadows,lowQuality:!!e.lowQuality}),o=new ke({map:Mu(),roughness:.94,metalness:0}),a=new ke({map:dl(),roughness:.97,metalness:0}),r=new ke({map:Tu(),roughness:.9,metalness:0}),l=new ke({map:ys("#f1e3c8","#d4c2a1"),roughness:.93,metalness:0}),c=new ke({map:ys("#f5e8d1","#dccbae"),roughness:.93,metalness:0}),u=new ke({map:ys("#d3c3a9","#bfae95"),roughness:.96,metalness:0}),f=new ke({map:dl(),color:"#d8bd91",roughness:.62,metalness:.02}),h=new ke({map:ys("#e8d5b5","#c4ad8c"),roughness:.92,metalness:0}),v=new ke({map:ys("#f7e5c6","#d9c39f"),roughness:.91,metalness:0}).map;v.wrapS=v.wrapT=Ls,Nn(n,460,126,0,-.012,64,u,6.2),Nn(n,356,Wu-Hu,0,.02,Zi,o,8);for(const A of on)Nn(n,10.3,74.35,A,.019,44.85,o,8);Nn(n,356,Wl-vo,0,.02,uo,o,8),Nn(n,356,3.5,0,.058,-8.45,r,3.2),Nn(n,356,3.05,0,.105,-11.75,l,3.4),ws(n,356,.2,.2,0,.03,-10.2,k("#e8d4b2",{rough:.85})),ws(n,356,.24,.26,0,.02,-13.3,k("#e8d4b2",{rough:.85}));const _=k("#fff0d5",{rough:.82}),g=k("#ff8b72",{rough:.66}),p=ft.x-ft.halfW-.1- -178,w=178-(ft.x+ft.halfW+.1);ws(n,p,.34,.3,-178+p/2,.24,-13.42,_),ws(n,p+.05,.08,.4,-178+p/2,.45,-13.42,g),ws(n,w,.34,.3,178-w/2,.24,-13.42,_),ws(n,w+.05,.08,.4,178-w/2,.45,-13.42,g),Nn(n,430,27,0,-.285,-25,a,7.5),Nn(n,430,4.5,0,-.272,-30.45,f,7.5),Nn(n,9.2,13.45,-29,.07,19.42,h,2.8),Nn(n,8.2,1.15,-29,.071,13.2,new ke({map:Ci("#d77b62","#f6e4bf",8),roughness:.9}),2.8),ev(n,c),Q2(n);const x=j2(n,t),y=s.sunDir;function C(A,T,I,M){s.update(A,T,I,M),x.update(A,T)}return x.fence.update(0,1.2),i2(n),{colliders:t,buildings:i.groups,buildingSpecs:Qu,scenery:s,props:x,update:C,groundHeight:hn,surfaceAt:Yl,isOnPierDeck:Xl,sunDir:y,fence:{x:an.x,z:an.z,radius:an.radius,dropPos:x.fence.dropPos},pier:{x:ft.x,halfW:ft.halfW,startZ:ft.startZ,endZ:ft.endZ,ferrisZ:ft.ferrisZ},start:{...xn}}}function ws(n,e,t,i,s,o,a,r){const l=new Y(new Cn(e,t,i),r);return l.position.set(s,o,a),l.castShadow=!1,l.receiveShadow=!0,n.add(l),l}const zt=B,Le=(n,e)=>n+Math.random()*(e-n),Mr=n=>n[Math.floor(Math.random()*n.length)],nv={feather:{tex:"feather",colors:["#fff8e8","#fff1d9","#ffe5ea","#f7f5f2"],gravity:2.6,drag:2.3,life:[1.4,2.4],size:[.34,.58],endScale:.75,opacity:.98,spin:6,flutter:1.1},goldFeather:{tex:"feather",colors:["#ffe58a","#ffd157","#fff3c0","#ffcc44"],gravity:2.3,drag:2.2,life:[1.6,2.8],size:[.36,.62],endScale:.75,opacity:1,spin:6,flutter:1.1},dust:{tex:"puff",colors:["#eadfcf","#d8c9b7","#f3eadc","#cdbda7"],gravity:-.25,drag:2.4,life:[.45,.9],size:[.38,.9],endScale:2.4,opacity:.5,spin:1.6,flutter:0},sand:{tex:"puff",colors:["#edd098","#e1bd7b","#f6dda9","#d4ad6d"],gravity:.6,drag:2.1,life:[.4,.8],size:[.34,.8],endScale:2.2,opacity:.52,spin:1.2,flutter:0},spark:{tex:"spark",colors:["#ffe58a","#ffcf5a","#fff5d0","#5ce6e0"],gravity:5,drag:.4,life:[.28,.58],size:[.2,.42],endScale:.05,opacity:1,spin:4,flutter:0,additive:!0},boost:{tex:"spark",colors:["#5beee2","#ffc450","#fff3b0","#ff8a58"],gravity:-.1,drag:2.2,life:[.24,.52],size:[.24,.52],endScale:.1,opacity:.9,spin:3,flutter:0,additive:!0},cash:{tex:"cash",colors:["#b9f7c2","#8ce6a0","#d8ffcc","#fff1a8"],gravity:4.6,drag:1.1,life:[1,1.7],size:[.42,.68],endScale:.8,opacity:1,spin:8,flutter:0},star:{tex:"star",colors:["#ffe371","#fff1a8","#ffb95a"],gravity:-.4,drag:1.4,life:[.7,1.25],size:[.3,.5],endScale:.25,opacity:1,spin:5,flutter:0,additive:!0},splash:{tex:"bubble",colors:["#c4f5ff","#7adbea","#ffffff","#a4ebf3"],gravity:7,drag:.7,life:[.45,.9],size:[.18,.42],endScale:.65,opacity:.9,spin:1,flutter:0},note:{tex:"note",colors:["#ffe070","#ff7da8","#71e6dd"],gravity:-.7,drag:1,life:[1,1.6],size:[.34,.5],endScale:.85,opacity:.95,spin:1.8,flutter:.7}};class iv{constructor(e){this.scene=e,this.floorFn=null,this.active=[],this.pool=new Map,this.maps={feather:Uu(),glow:Mo(),spark:ku(),puff:Ou(),star:Fu(),cash:Bu(),bubble:Gu(),note:Vu()},this.maxActive=260}spawn(e,t,i={}){const s=nv[e];if(!s)return null;if(this.active.length>=this.maxActive){const f=this.active.shift();this.release(f)}let a=(this.pool.get(e)||[]).pop();if(!a){const f=new Us({map:this.maps[s.tex],transparent:!0,depthWrite:!1,blending:s.additive?Ti:qi,toneMapped:!1});a=new go(f),a.userData.fxType=e}const r=a.material;r.color.set(i.color||Mr(s.colors)),r.rotation=Le(0,Math.PI*2),r.opacity=i.opacity??s.opacity;const l=i.size??Le(s.size[0],s.size[1]);a.scale.set(l,l,1),a.position.copy(t),a.visible=!0,a.renderOrder=s.additive?8:7,a.parent||this.scene.add(a);const c=i.life??Le(s.life[0],s.life[1]),u={type:e,cfg:s,sprite:a,vel:i.vel?i.vel.clone():new zt(Le(-1,1),Le(.5,2.2),Le(-1,1)),gravity:i.gravity??s.gravity,drag:i.drag??s.drag,life:c,maxLife:c,size:l,endScale:i.endScale??s.endScale,baseOpacity:i.opacity??s.opacity,rot:r.rotation,rotV:Le(-s.spin,s.spin),flutter:i.flutter??s.flutter,phase:Le(0,10),additive:s.additive,scalePop:i.pop?0:1,finalScale:i.finalScale??1};return this.active.push(u),u}release(e){e.sprite.visible=!1;const t=this.pool.get(e.type)||[];t.push(e.sprite),this.pool.set(e.type,t)}clear(){for(const e of this.active)this.release(e);this.active.length=0}update(e,t,i=null){for(let s=this.active.length-1;s>=0;s--){const o=this.active[s];if(o.life-=e,o.life<=0){this.release(o),this.active.splice(s,1);continue}const a=o.sprite;o.vel.y-=o.gravity*e;const r=1/(1+o.drag*e);if(o.vel.x*=r,o.vel.y*=r,o.vel.z*=r,a.position.addScaledVector(o.vel,e),o.flutter>0&&(a.position.x+=Math.sin(t*5.2+o.phase)*o.flutter*e*.65,a.position.z+=Math.cos(t*4.4+o.phase)*o.flutter*e*.45),this.floorFn){const d=this.floorFn(a.position.x,a.position.z)+.08;a.position.y<d&&(a.position.y=d,o.vel.y=Math.abs(o.vel.y)*.28,o.vel.x*=.55,o.vel.z*=.55,o.rotV*=.6)}const l=1-o.life/o.maxLife;let c=o.size*(1+(o.endScale-1)*l)*o.finalScale;o.scalePop&&(c*=Math.min(1,l*8)),l>.72&&(c*=Math.max(.001,1-(l-.72)/.28)),a.scale.set(c,c,1),o.rot+=o.rotV*e,a.material.rotation=o.rot;const u=Math.min(1,l*10);let f=1;l>.62&&(f=Math.max(0,1-(l-.62)/.38));let h=o.baseOpacity*(o.type==="dust"||o.type==="sand"?f:Math.min(u,f));if(i){const d=a.position.x-i.position.x,v=a.position.y-i.position.y,_=a.position.z-i.position.z,g=Math.sqrt(d*d+v*v+_*_);g<2.6&&(h*=Math.max(0,Math.min(1,(g-.75)/1.85)))}a.material.opacity=h}}burstFeathers(e,t=null,i=17,s=1){for(let o=0;o<i;o++){const a=Le(0,Math.PI*2),r=Le(1.8,6.4)*s,l=Mr(["feather","feather","feather","goldFeather"]);this.spawn(l,new zt(e.x+Le(-.2,.2),e.y+Le(.5,2.2),e.z+Le(-.2,.2)),{color:t&&Math.random()<.55?Mr(t):void 0,vel:new zt(Math.cos(a)*r,Le(2.4,7.4)*s,Math.sin(a)*r)})}}burstDust(e,t,i=5,s=2,o=1){for(let a=0;a<i;a++){const r=Le(0,Math.PI*2),l=Le(.3,1.8)*s;this.spawn("dust",new zt(e.x+Le(-.25,.25),e.y+Le(.1,.4),e.z+Le(-.25,.25)),{color:t,vel:new zt(Math.cos(r)*l,Le(.35,1.4),Math.sin(r)*l),size:Le(.35,.72)*o,endScale:Le(2.2,3.2)})}}burstSand(e,t=5){for(let i=0;i<t;i++){const s=Le(0,Math.PI*2),o=Le(.5,2.4);this.spawn("sand",new zt(e.x+Le(-.2,.2),e.y+.1,e.z+Le(-.2,.2)),{vel:new zt(Math.cos(s)*o,Le(.8,2.5),Math.sin(s)*o),size:Le(.3,.62),endScale:2.2})}}burstSparks(e,t=null,i=9,s=1){for(let o=0;o<i;o++){const a=Le(0,Math.PI*2),r=Le(1.6,6.5)*s;this.spawn("spark",new zt(e.x,e.y,e.z),{color:t||void 0,vel:new zt(Math.cos(a)*r,Le(1.4,5.8)*s,Math.sin(a)*r),size:Le(.16,.38)*(.8+s*.3)})}}burstStars(e,t=5,i=null){for(let s=0;s<t;s++){const o=s/t*Math.PI*2+Le(-.4,.4);this.spawn("star",new zt(e.x,e.y+.2,e.z),{color:i||void 0,vel:new zt(Math.cos(o)*Le(.8,2),Le(1.2,2.7),Math.sin(o)*Le(.8,2)),size:Le(.3,.52)})}}burstCash(e,t=24){for(let i=0;i<t;i++){const s=Le(0,Math.PI*2),o=Le(1.2,5.2);this.spawn("cash",new zt(e.x+Le(-.3,.3),e.y+Le(.2,1.4),e.z+Le(-.3,.3)),{vel:new zt(Math.cos(s)*o,Le(3.8,8.8),Math.sin(s)*o),life:Le(1.1,1.9),size:Le(.4,.72)})}}burstSplash(e,t=16){for(let i=0;i<t;i++){const s=Le(0,Math.PI*2),o=Le(.8,3.6);this.spawn("splash",new zt(e.x+Le(-.5,.5),e.y+Le(.05,.3),e.z+Le(-.5,.5)),{vel:new zt(Math.cos(s)*o,Le(2.4,6.4),Math.sin(s)*o+.8),size:Le(.16,.45)})}}burstNotes(e,t=3){for(let i=0;i<t;i++)this.spawn("note",new zt(e.x+Le(-.4,.4),e.y+.6,e.z+Le(-.3,.3)),{vel:new zt(Le(-1.2,1.2),Le(1.2,2.2),Le(-.5,.5)),life:Le(1,1.5)})}}class sv{constructor(e,t){this.scene=e,this.particles=t,this.items=[]}launch(e,t,i,s={}){if(!e||!e.root.parent)return;t.updateWorldMatrix(!0,!0);const o=new zt;e.root.getWorldPosition(o);const a=new zs;e.root.getWorldQuaternion(a),this.scene.attach(e.root),o.y+=s.lift??.5,e.root.position.copy(o);const r={rider:e,vel:new zt(i.x,s.up??Le(5.4,7.2),i.z),ang:new zt(Le(-3.4,3.4),Le(-2.4,2.4),Le(-4.4,4.4)),life:s.life??4.3,landed:!1,bounce:0,seed:Math.random()*10,shrinkStarted:!1};return this.items.push(r),r}update(e,t,i){for(let s=this.items.length-1;s>=0;s--){const o=this.items[s];o.life-=e;const a=o.rider.root;o.vel.y-=17.5*e,a.position.addScaledVector(o.vel,e);const r=i(a.position.x,a.position.z)+.55;if(a.position.y<r&&(a.position.y=r,Math.abs(o.vel.y)>2.2?(o.vel.y=Math.abs(o.vel.y)*.3,o.vel.x*=.62,o.vel.z*=.62,o.ang.multiplyScalar(.55),o.landed||(o.landed=!0,this.particles.burstDust(a.position,"#e5d4c0",8,2.6,1.3),this.particles.burstFeathers(a.position,null,5,.7))):(o.vel.set(0,0,0),o.ang.multiplyScalar(.84),a.rotation.z+=Math.sign(a.rotation.z||1)*Math.min(.6,e*2.4))),a.rotation.x+=o.ang.x*e,a.rotation.y+=o.ang.y*e,a.rotation.z+=o.ang.z*e,pa(o.rider,{time:t+o.seed,speed:0,speedNorm:0,pedaling:!1,wreck:!0,cadenceDelta:0,mouthOpen:.8}),o.life<.55){const l=Math.max(.001,o.life/.55);a.scale.setScalar(l)}o.life<=0&&(a.parent&&a.parent.remove(a),this.items.splice(s,1))}}clear(){for(const e of this.items)e.rider.root.parent&&e.rider.root.parent.remove(e.rider.root);this.items.length=0}}const Tn=n=>440*Math.pow(2,(n-69)/12);class ov{constructor(){this.ctx=null,this.started=!1,this.musicVol=.56,this.sfxVol=.82,this.muted=!1,this.paused=!1,this.mode="cruise",this.chaseLevel=0,this.step=0,this.timer=null,this.nextStepTime=0,this.noiseBuffer=null,this.onBeat=null}get available(){return!!this.ctx}get state(){return this.ctx?this.ctx.state:"locked"}async unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;try{this.ctx=new e({latencyHint:"interactive"}),this.buildGraph(),this.buildSiren(),this.started=!0,this.startScheduler()}catch(t){return console.warn("Audio unavailable",t),this.ctx=null,!1}}if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}return this.applyVolumes(),!0}buildGraph(){const e=this.ctx;this.master=e.createGain(),this.master.gain.value=.9,this.compressor=e.createDynamicsCompressor(),this.compressor.threshold.value=-14,this.compressor.knee.value=22,this.compressor.ratio.value=5,this.compressor.attack.value=.006,this.compressor.release.value=.22,this.master.connect(this.compressor),this.compressor.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(this.master),this.sfxGain=e.createGain(),this.sfxGain.gain.value=0,this.sfxGain.connect(this.master),this.delayIn=e.createGain(),this.delay=e.createDelay(1.2),this.delay.delayTime.value=.39,this.delayFb=e.createGain(),this.delayFb.gain.value=.3,this.delayWet=e.createGain(),this.delayWet.gain.value=.3,this.delayIn.connect(this.delay),this.delay.connect(this.delayFb),this.delayFb.connect(this.delay),this.delay.connect(this.delayWet),this.delayWet.connect(this.musicGain);const t=Math.floor(e.sampleRate*2.2),i=e.createBuffer(1,t,e.sampleRate),s=i.getChannelData(0);for(let o=0;o<t;o++)s[o]=Math.random()*2-1;this.noiseBuffer=i,this.applyVolumes()}buildSiren(){const e=this.ctx,t=e.createGain();t.gain.value=0;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=900,i.Q.value=.8,t.connect(i),i.connect(this.sfxGain);const s=e.createOscillator();s.type="triangle",s.frequency.value=720;const o=e.createOscillator();o.type="sine",o.frequency.value=2.4;const a=e.createGain();a.gain.value=165,o.connect(a),a.connect(s.frequency),s.connect(t);const r=e.createOscillator();r.type="sine",r.frequency.value=1440;const l=e.createGain();l.gain.value=.16,r.connect(l),l.connect(t),s.start(),r.start(),o.start(),this.sirenGain=t}applyVolumes(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.muted?0:1,i=this.paused?.24:1;this.musicGain.gain.setTargetAtTime(this.musicVol*t*i*.95,e,.05),this.sfxGain.gain.setTargetAtTime(this.sfxVol*t,e,.03)}setVolumes(e,t){typeof e=="number"&&(this.musicVol=Math.min(1,Math.max(0,e))),typeof t=="number"&&(this.sfxVol=Math.min(1,Math.max(0,t))),this.applyVolumes()}setMuted(e){this.muted=!!e,this.applyVolumes()}setPaused(e){this.paused=!!e,this.applyVolumes()}setChase(e){if(this.chaseLevel=e,!this.ctx||!this.sirenGain)return;const t=this.paused||this.muted?0:Math.min(1,Math.max(0,e))*.045;this.sirenGain.gain.setTargetAtTime(t,this.ctx.currentTime,.18)}setMode(e){e!==this.mode&&(this.mode=e==="heat"?"heat":"cruise",this.ctx&&this.noiseSweep(this.ctx.currentTime,.35,.06,500,4200,1))}startScheduler(){this.timer||(this.nextStepTime=this.ctx.currentTime+.15,this.timer=setInterval(()=>this.scheduler(),25))}scheduler(){const e=this.ctx;if(!(!e||e.state!=="running"))for(this.nextStepTime<e.currentTime-.25&&(this.nextStepTime=e.currentTime+.06);this.nextStepTime<e.currentTime+.16;){this.scheduleStep(this.step,this.nextStepTime);const t=this.mode==="heat"?116:104;this.nextStepTime+=60/t/4,this.step++}}scheduleStep(e,t){const i=[{root:45,notes:[57,60,64,67]},{root:41,notes:[53,57,60,64]},{root:48,notes:[60,64,67,71]},{root:43,notes:[55,59,62,64]}],s=Math.floor(e/16),o=e%16,a=i[s%4],r=this.mode==="heat",l=60/(r?116:104),c=l/4,u=l*4;(r?[0,3,6,8,11,14]:[0,7,8,10]).includes(o)&&this.kick(t,o===0?1:.82),r&&s%4===3&&o>=12&&o<=15&&this.tom(t,[150,120,95,75][o-12]),(o===4||o===12)&&this.clap(t,o===4?.95:.85),r&&(o===7||o===15)&&s%2===1&&this.clap(t,.35),o%2===0&&this.hat(t,r?o%4===0?.85:.55:o%4===0?.7:.4,.036),r&&o%2===1&&this.hat(t,.25,.026),r&&(o===2||o===6||o===10||o===14)&&this.hat(t,.55,.16,!0),!r&&(o===2||o===6||o===10||o===14)&&this.hat(t,.42,.12,!0),this.shaker(t,r?.5:.35,o%4===0);const v=r?[[0,0,1,1],[1,0,.75,.6],[2,12,.75,.75],[3,0,.75,.62],[4,0,.95,.93],[5,0,.75,.6],[6,12,.75,.8],[7,7,.75,.7],[8,0,1,.98],[9,0,.75,.6],[10,12,.75,.78],[11,0,.75,.65],[12,10,.95,.88],[13,7,.75,.68],[14,12,.75,.8],[15,10,.75,.7]]:[[0,0,1.8,1],[2,0,1.4,.72],[3,12,.9,.85],[5,0,1.3,.7],[6,7,.9,.82],[8,0,1.2,.86],[10,10,.9,.78],[11,7,.9,.7],[12,12,1.1,.8],[14,10,.8,.74],[15,7,.8,.68]];for(const[w,x,y,C]of v)w===o&&this.bass(a.root+x,t,c*y*1.6,C*(r?.2:.18),r);if((r?[0,3,6,10,13]:[0,5,10]).includes(o)){const w=o===0?.09:.06;a.notes.forEach((x,y)=>{this.keys(x+0,t+y*.008,u*.42,w,r?1:0)})}o===0&&a.notes.forEach(w=>this.pad(w,t,u*(r?.9:1.02),r?.032:.038,r));const p=[[76,null,79,null,81,null,79,76,null,74,null,72,null,74,76,null],[72,null,76,null,77,null,76,72,null,69,null,72,null,74,76,null],[79,null,76,null,74,null,76,79,null,84,null,83,79,null,76,null],[74,null,71,null,74,76,79,null,77,null,76,null,74,null,71,null]][s%4];if(p[o]!==null&&p[o]!==void 0){const w=p[o];this.pluck(w,t,r?.135:.115,r),r&&o%4===0&&this.pluck(w+12,t+c*.5,.045,!0)}if(r&&s%2===1){const w=[a.notes[1]+12,a.notes[2]+12,a.notes[3]+12,a.notes[2]+12];this.pluck(w[o%4],t,.036,!0)}o===0&&s%4===0&&this.crash(t,.055),o===0&&s%8===4&&this.noiseSweep(t-.25,.32,.04,800,2400,1.5)}kick(e,t=1,i=null){const s=this.ctx,o=s.createOscillator(),a=s.createGain();o.type="sine",o.frequency.setValueAtTime(160,e),o.frequency.exponentialRampToValueAtTime(46,e+.12),a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.8*t,e+.006),a.gain.exponentialRampToValueAtTime(1e-4,e+.3),o.connect(a),a.connect(i||this.musicGain),o.start(e),o.stop(e+.32)}tom(e,t){const i=this.ctx,s=i.createOscillator(),o=i.createGain();s.type="sine",s.frequency.setValueAtTime(t*1.2,e),s.frequency.exponentialRampToValueAtTime(t*.62,e+.15),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.3,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+.22),s.connect(o),o.connect(this.musicGain),s.start(e),s.stop(e+.24)}noise(e,t,i,s,o,a,r=.8,l=null,c=.004){const u=this.ctx,f=u.createBufferSource();f.buffer=this.noiseBuffer,f.loop=!0;const h=u.createBiquadFilter();h.type=s,h.frequency.setValueAtTime(o,e),a&&a!==o&&h.frequency.exponentialRampToValueAtTime(Math.max(30,a),e+t),h.Q.value=r;const d=u.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),e+c),d.gain.exponentialRampToValueAtTime(1e-4,e+t),f.connect(h),h.connect(d),d.connect(l||this.musicGain),f.start(e,Math.random()*1.5),f.stop(e+t+.03)}noiseSweep(e,t,i,s,o,a=1,r=null){this.noise(e,t,i,"bandpass",s,o,a,r||this.sfxGain,.02)}clap(e,t=1){this.noise(e,.16,.22*t,"bandpass",1450,900,.9,this.musicGain,.003),this.noise(e+.012,.12,.13*t,"highpass",2800,1800,.7,this.musicGain,.002);const i=this.ctx,s=i.createOscillator(),o=i.createGain();s.type="triangle",s.frequency.setValueAtTime(210,e),s.frequency.exponentialRampToValueAtTime(150,e+.07),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.14*t,e+.004),o.gain.exponentialRampToValueAtTime(1e-4,e+.09),s.connect(o),o.connect(this.musicGain),s.start(e),s.stop(e+.11)}hat(e,t=.6,i=.04,s=!1){this.noise(e,s?i:Math.min(.06,i+.02),(s?.085:.065)*t,"highpass",7200,9e3,.7,this.musicGain,.002)}shaker(e,t=.4,i=!1){this.noise(e,.045,.028*t*(i?1.25:1),"highpass",4800,6800,.9,this.musicGain,.008)}crash(e,t=.08){this.noise(e,1.1,t,"highpass",3400,5200,.5,this.musicGain,.01)}bass(e,t,i,s=.18,o=!1){const a=this.ctx,r=Tn(e),l=a.createOscillator();l.type="sawtooth",l.frequency.value=r;const c=a.createOscillator();c.type="triangle",c.frequency.value=r/2;const u=a.createGain();u.gain.value=.5;const f=a.createBiquadFilter();f.type="lowpass",f.Q.value=4.5,f.frequency.setValueAtTime(o?900:620,t),f.frequency.exponentialRampToValueAtTime(170,t+Math.max(.09,i*.8));const h=a.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(s,t+.012),h.gain.setValueAtTime(s*.72,t+Math.min(.11,i*.4)),h.gain.exponentialRampToValueAtTime(1e-4,t+i),l.connect(f),c.connect(u),u.connect(f),f.connect(h),h.connect(this.musicGain),l.start(t),c.start(t),l.stop(t+i+.03),c.stop(t+i+.03)}keys(e,t,i,s=.06,o=0){const a=this.ctx,r=Tn(e),l=a.createBiquadFilter();l.type="lowpass",l.frequency.value=1350+o*1700,l.Q.value=.6;const c=a.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(s,t+.014),c.gain.exponentialRampToValueAtTime(s*.36,t+Math.min(i*.6,.34)),c.gain.exponentialRampToValueAtTime(1e-4,t+i);const u=a.createOscillator();u.type="triangle",u.frequency.value=r,u.detune.value=-4;const f=a.createOscillator();f.type="sine",f.frequency.value=r*2.001;const h=a.createGain();h.gain.value=.16,u.connect(l),f.connect(h),h.connect(l),l.connect(c),c.connect(this.musicGain),u.start(t),f.start(t),u.stop(t+i+.04),f.stop(t+i+.04)}pad(e,t,i,s=.035,o=!1){const a=this.ctx,r=Tn(e),l=a.createBiquadFilter();l.type="lowpass",l.frequency.value=o?1200:880,l.Q.value=.4;const c=a.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(s,t+.55),c.gain.setValueAtTime(s,t+i*.72),c.gain.linearRampToValueAtTime(1e-4,t+i+.5);const u=a.createOscillator();u.type="sawtooth",u.frequency.value=r,u.detune.value=-7;const f=a.createOscillator();f.type="sawtooth",f.frequency.value=r,f.detune.value=8,u.connect(l),f.connect(l),l.connect(c),c.connect(this.musicGain),u.start(t),f.start(t),u.stop(t+i+.55),f.stop(t+i+.55)}pluck(e,t,i=.1,s=!1){const o=this.ctx,a=Tn(e),r=o.createOscillator();r.type="sine",r.frequency.value=a;const l=o.createOscillator();l.type="sine",l.frequency.value=a*2;const c=o.createGain();c.gain.setValueAtTime(a*1.3,t),c.gain.exponentialRampToValueAtTime(a*.1,t+.16),l.connect(c),c.connect(r.frequency);const u=o.createGain(),f=s?.42:.58;u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(i,t+.006),u.gain.exponentialRampToValueAtTime(1e-4,t+f),r.connect(u),u.connect(this.musicGain),u.connect(this.delayIn),r.start(t),l.start(t),r.stop(t+f+.04),l.stop(t+f+.04)}tone({f0:e,f1:t=e,dur:i=.2,type:s="sine",gain:o=.15,bus:a=null,attack:r=.006,curve:l="exp"}){const c=this.ctx,u=c.currentTime,f=c.createOscillator(),h=c.createGain();f.type=s,f.frequency.setValueAtTime(e,u),t!==e&&f.frequency.exponentialRampToValueAtTime(Math.max(20,t),u+i),h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),u+r),l==="exp"?h.gain.exponentialRampToValueAtTime(1e-4,u+i):h.gain.linearRampToValueAtTime(1e-4,u+i),f.connect(h),h.connect(a||this.sfxGain),f.start(u),f.stop(u+i+.03)}bell(){if(!this.ctx)return;const e=this.ctx.currentTime;for(const t of[0,.14])for(const[i,s]of[[1980,.11],[2660,.055],[1300,.045]])this.toneAt(i,e+t,.45,"sine",s)}toneAt(e,t,i,s,o,a=null){const r=this.ctx,l=r.createOscillator(),c=r.createGain();l.type=s,l.frequency.setValueAtTime(e,t),a&&l.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+i),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),t+.004),c.gain.exponentialRampToValueAtTime(1e-4,t+i),l.connect(c),c.connect(this.sfxGain),l.start(t),l.stop(t+i+.03)}squawk(e=1,t=.28,i=.085){if(!this.ctx)return;const s=this.ctx,o=s.currentTime,a=s.createGain();a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.02),a.gain.setValueAtTime(i,o+t*.55),a.gain.exponentialRampToValueAtTime(1e-4,o+t);const r=s.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(980*e,o),r.frequency.exponentialRampToValueAtTime(1650*e,o+t*.35),r.frequency.exponentialRampToValueAtTime(820*e,o+t),r.Q.value=2.6;const l=s.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(310*e,o),l.frequency.exponentialRampToValueAtTime(590*e,o+t*.25),l.frequency.exponentialRampToValueAtTime(270*e,o+t);const c=s.createOscillator();c.type="square",c.frequency.setValueAtTime(460*e,o),c.frequency.exponentialRampToValueAtTime(760*e,o+t*.25),c.frequency.exponentialRampToValueAtTime(370*e,o+t);const u=s.createGain();u.gain.value=.32,l.connect(r),c.connect(u),u.connect(r),r.connect(a),a.connect(this.sfxGain),l.start(o),c.start(o),l.stop(o+t+.03),c.stop(o+t+.03)}whoosh(e=.5,t=.28){if(!this.ctx)return;const i=this.ctx.currentTime;this.noise(i,t,.08*e+.025,"bandpass",420,2400,1.3,this.sfxGain,.03)}sfx(e,t={}){if(!this.ctx||this.ctx.state!=="running")return;const i=this.ctx.currentTime;switch(e){case"bell":this.bell();break;case"ui":this.tone({f0:640,f1:500,dur:.07,type:"triangle",gain:.055});break;case"uiBig":this.tone({f0:520,f1:760,dur:.12,type:"triangle",gain:.08}),this.toneAt(1040,i+.07,.16,"sine",.05);break;case"whoosh":this.whoosh(t.strength??.7,t.dur??.28);break;case"snatch":this.whoosh(1,.3),this.squawk(1.05,.32,.095),this.bell(),[79,84,88,91].forEach((s,o)=>this.toneAt(Tn(s),i+.09+o*.055,.22,"triangle",.075));break;case"kickHit":this.tone({f0:150,f1:48,dur:.2,type:"sine",gain:.32}),this.noise(i,.13,.2,"bandpass",1e3,500,.9,this.sfxGain,.003),this.squawk(.82,.38,.11),this.noise(i+.05,.5,.06,"highpass",3800,6e3,.7,this.sfxGain,.01);break;case"kickAir":this.whoosh(.45,.22),this.tone({f0:280,f1:120,dur:.12,type:"triangle",gain:.04});break;case"crash":this.tone({f0:125,f1:42,dur:.26,type:"sine",gain:.3*(t.strength??1)}),this.noise(i,.34,.16*(t.strength??1),"lowpass",1800,380,.8,this.sfxGain,.003),this.toneAt(920,i+.015,.35,"triangle",.065,520);break;case"boost":this.tone({f0:180,f1:880,dur:.38,type:"sawtooth",gain:.065}),this.noise(i,.5,.12,"bandpass",600,3600,1.1,this.sfxGain,.05),this.tone({f0:120,f1:260,dur:.36,type:"square",gain:.035});break;case"boostEnd":this.tone({f0:520,f1:170,dur:.3,type:"triangle",gain:.04});break;case"cash":this.toneAt(1976,i,.6,"sine",.11),this.toneAt(2637,i+.03,.55,"sine",.07),this.toneAt(1319,i+.14,.45,"triangle",.085),this.noise(i+.04,.28,.055,"highpass",5200,7800,.8,this.sfxGain,.006),[76,81,84,88].forEach((s,o)=>this.toneAt(Tn(s),i+.18+o*.065,.36,"triangle",.075)),this.squawk(1.35,.22,.04);break;case"squawk":this.squawk(t.pitch??1,t.dur??.28,t.gain??.08);break;case"honk":this.squawk(.72,.42,.12),this.tone({f0:220,f1:196,dur:.34,type:"sawtooth",gain:.06});break;case"splash":this.noise(i,.55,.17,"lowpass",1900,280,.9,this.sfxGain,.006);for(let s=0;s<4;s++)this.toneAt(420+s*180,i+s*.055,.14,"sine",.045,780-s*70);break;case"busted":[55,54,53,52].forEach((s,o)=>{const a=i+o*.21,r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(Tn(s),a),r.frequency.setValueAtTime(Tn(s-1),a+.14);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=1100,l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.085,a+.02),l.gain.exponentialRampToValueAtTime(1e-4,a+.3),r.connect(c),c.connect(l),l.connect(this.sfxGain),r.start(a),r.stop(a+.32)}),this.noise(i+.78,.3,.14,"bandpass",900,640,.8,this.sfxGain,.002);break;case"evade":[64,67,71,76].forEach((s,o)=>this.toneAt(Tn(s),i+o*.075,.34,"triangle",.085)),this.noise(i,.18,.05,"bandpass",1300,2400,.9,this.sfxGain,.02);break;case"best":[72,76,79,84,88,91].forEach((s,o)=>this.toneAt(Tn(s),i+o*.085,.48,"triangle",.085)),this.bell();break;case"start":this.bell(),this.whoosh(.7,.38),[60,64,67,72].forEach((s,o)=>this.toneAt(Tn(s),i+.04+o*.06,.4,"triangle",.06));break;case"level":[72,76,79,84].forEach((s,o)=>this.toneAt(Tn(s),i+o*.08,.45,"triangle",.075));break}}}const ih=n=>document.getElementById(n),X={};["app","game-canvas","speedlines","vignette","hud","brandCard","heatStars","heatStatus","evadeFill","objectiveCard","objIcon","objEyebrow","objTitle","objSub","bankValue","bestValue","bankRank","pauseBtn","goalFill","goalLabel","worldTags","toasts","introCard","introKicker","introTitle","introSub","bustWarning","bustFill","rideCard","rideKicker","rideName","ridePill","boostRow","boostKey","boostBar","boostPct","radioChip","radioEq","radioStation","radioTrack","radioHint","promptDock","mapCard","minimap","speedValue","touchControls","touchKick","touchSnatch","pauseScreen","bustedScreen","resumeX","pauseBank","pauseBest","pauseLifted","pauseKicks","pauseRank","musicSlider","musicOut","sfxSlider","sfxOut","muteToggle","touchToggle","pauseRadioTitle","pauseRadioSub","resumeBtn","restartBtn","bustedCase","bustedQuip","bustedBank","bustedBestFlag","bustedImpounded","bustedImpoundedName","bustedLifted","bustedBest","bustedDistance","bustedKicks","bustedRank","againBtn","fadeCurtain","loadingScreen","loadingCopy"].forEach(n=>{X[n]=ih(n)});X.mapNorth=document.querySelector(".map-north");X.pauseCard=document.querySelector(".pause-card");X.pauseRadioSub=ih("pauseRadioSub");const pn=Math.PI,Et=B,tn=fd.clamp,ba=new URLSearchParams(window.location.search),sh=ba.get("quality")==="low",Ma=sh||(()=>{try{return(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=3}catch{return!1}})(),gl=12,ga=15e3,oh="pelican-vice-save-v1",Af=new Et,Cf=new Et,io=new Et,va=new Et,wt=n=>`$${Math.round(n).toLocaleString("en-US")}`,ah=[];for(let n=0;n<gl;n++){const e=document.createElement("i");e.className="boost-seg",X.boostBar.appendChild(e),ah.push(e)}const Rf=[{min:0,name:"SUNBURNT ROOKIE",blurb:"Everyone starts with sand in their feathers."},{min:1500,name:"BOARDWALK BANDIT",blurb:"The hot-dog carts know your name now."},{min:4e3,name:"CURB-SIDE MENACE",blurb:"Parents cross the street when they see you."},{min:8e3,name:"PELICAN OF INTEREST",blurb:"The mayor has mentioned you twice. Unprompted."},{min:15e3,name:"COAST KING",blurb:"Big Tuna framed your beak. You’ve made it."},{min:28e3,name:"VICE BAY LEGEND",blurb:"They’ll tell exaggerated stories about this shift forever."}];function wo(n){let e=Rf[0];for(const t of Rf)n>=t.min&&(e=t);return e}const so=["The patrol found your beak on camera. Honestly, it’s very photogenic.","Your getaway had a flat tire. And no tires. You were riding a bicycle.","Big Tuna does not accept collect calls from jail. He barely accepts cash.","Witnesses describe the suspect as “tall, white, and extremely beak-forward.”","Officer Plume says you “pedalled like a maniac and squawked like a goose.”","You can’t outrun a police bicycle by riding directly into a wall. We checked.","The cuffs barely fit around the wings. They made it work with zip ties.","Somewhere, a pelican you kicked is laughing. He’s also pressing charges."],Sr=["PULL OVER, HOTSHOT!","BAY PATROL! KICK IT DOWN!","YOU’RE BUSTED, BEAKMAN!","STOP THAT BICYCLE!","WE HAVE YOUR PLATE NUMBER!"];function av(){try{const n=localStorage.getItem(oh);if(!n)return{};const e=JSON.parse(n);return e&&typeof e=="object"?e:{}}catch{return{}}}const rh=av(),vl={bestShift:0,totalBanked:0,bikesLifted:0,kicks:0,bestBike:0,bestWanted:0,runs:0},lo=Object.assign({},vl,rh.career||{});for(const n of Object.keys(vl))(typeof lo[n]!="number"||!Number.isFinite(lo[n])||lo[n]<0)&&(lo[n]=vl[n]);const rv={music:.56,sfx:.82,muted:!1,touchMode:"auto"},qn=Object.assign({},rv,rh.settings||{});["auto","on","off"].includes(qn.touchMode)||(qn.touchMode="auto");qn.music=tn(Number(qn.music)||0,0,1);qn.sfx=tn(Number(qn.sfx)||0,0,1);const Fe=new ov;Fe.musicVol=qn.music;Fe.sfxVol=qn.sfx;Fe.muted=!!qn.muted;const m={ready:!1,mode:"loading",touch:!1,time:0,lastNow:0,viewW:window.innerWidth,viewH:window.innerHeight,career:lo,settings:qn,player:null,rivals:[],patrols:[],wanted:0,wantedPeak:0,spotted:!1,evadeTimer:0,evadeNeed:3.8,bustMeter:0,bustCop:null,targetSnatch:null,targetKick:null,fenceDist:999,fenceIn:!1,fenceNear:!1,fenceCooldown:0,fenceNagCooldown:0,fenceBarkText:"",fenceBarkTimer:0,hot:!1,hotBikeId:null,hotName:"",hotValue:0,shiftBank:0,shiftLifted:0,shiftKicks:0,shiftDistance:0,shiftDeliveries:0,shiftEscapes:0,shiftBestDelivered:0,shiftNumber:0,shiftFinalized:!0,shiftStartBest:0,newBestFlag:!1,camYaw:xn.yaw,camPos:new Et,camLook:new Et,camSnap:!0,orbitAngle:0,shake:0,hitStop:0,slowmo:0,kickToastCooldown:0,hintsTimer:10,wallNag:0,snatchNag:0,boostEmptyNag:0,sirenLevel:-1,introTimer:null,toasts:[],promptsSig:"__init__",objectiveSig:"__init__",fade:!1,restarting:!1,orbitBase:0,bustedInfo:null,ui:{speed:-1,boostCount:-1,boostPct:-1,bank:-1,best:-1,rank:"",heat:-1,heatStatus:"",evade:-1,goal:-1,goalLabel:"",bust:-1,bustShow:null,rideKey:"",radioState:"",radioTrack:""},lastKickToastAt:-10,perf:{acc:0,frames:0,adjusted:!1},loadingDone:!1,audioFreshUntil:0};let An,et,Gt,Dt,vt,ks,Jl,lh,Zt,Un;function Mi(){try{localStorage.setItem(oh,JSON.stringify({career:m.career,settings:m.settings}))}catch{}}function lv(){An=new T1,et=new wn(58,window.innerWidth/window.innerHeight,.1,1500),Gt=new S1({canvas:X["game-canvas"],antialias:!0,powerPreference:"high-performance",stencil:!1}),Gt.outputColorSpace=mn,Gt.toneMapping=zf,Gt.toneMappingExposure=1.04,Gt.shadowMap.enabled=!Ma,Gt.shadowMap.type=Ff,Gt.setClearColor("#7ecbe7",1),po()}function po(){if(!Gt||!et)return;const n=Math.max(320,window.innerWidth),e=Math.max(320,window.innerHeight);m.viewW=n,m.viewH=e;const t=m.touch?1.75:2;Gt.setPixelRatio(Ma?1:Math.min(window.devicePixelRatio||1,t)),Gt.setSize(n,e,!1),et.aspect=n/e,et.updateProjectionMatrix(),X["game-canvas"].style.width=`${n}px`,X["game-canvas"].style.height=`${e}px`}function cv(){const n=(navigator.hardwareConcurrency||4)>=6,e=sh?512:m.touch||!n?1024:2048;Dt=tv(An,{shadowSize:e,noShadows:Ma,lowQuality:Ma}),vt=new iv(An),vt.floorFn=Dt.groundHeight,ks=new sv(An,vt),Jl=K1(),lh=J1(),fv(),uv(),m.rivals=r2.map((s,o)=>hv(s,o)),m.patrols=l2.map((s,o)=>mv(s,o)),Gv();const t={meshes:0,instanced:0,groups:0,materials:0,cast:0},i=new Set;An.traverse(s=>{s.isMesh?(t.meshes++,s.isInstancedMesh&&t.instanced++,s.castShadow&&t.cast++,s.material&&i.add(s.material.uuid)):s.isGroup&&t.groups++}),t.materials=i.size,m.sceneCounts=t}function fv(){Zt=new Y(new $e(1.46,.085,8,40),new Je({color:"#ffe178",transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1})),Zt.rotation.x=pn/2,Zt.visible=!1,Zt.renderOrder=4,An.add(Zt);const n=new Y(new $e(1.76,.03,6,40),new Je({color:"#fff3d0",transparent:!0,opacity:.7,depthWrite:!1,toneMapped:!1}));Zt.add(n),Zt.userData.outer=n,Un=new Y(new un(.28,.56,4),new Je({color:"#ffe178",toneMapped:!1})),Un.rotation.z=pn,Un.rotation.y=pn/4,Un.visible=!1,An.add(Un)}function uv(){const n=new Ie;n.rotation.order="YXZ",An.add(n),m.player={root:n,yaw:xn.yaw,speed:0,steer:0,roll:0,boost:100,boosting:!1,bikeId:"sunny",bike:null,rider:null,riders:[],cadence:0,cadenceDelta:0,pedaling:!1,kickTime:0,kickDur:.42,kickSide:1,kickCooldown:0,hitCooldown:0,shoreCooldown:0,boundaryCooldown:0,boostTrailAcc:0,dustAcc:0,mouthT:0,surface:"road",groundY:0,hasMoved:!1,lastInp:null}}function jl(n,e={}){const t=m.player,i=qt[n];if(!i)return;t.bike&&t.root.remove(t.bike.group),t.rider&&t.root.remove(t.rider.root);const s=$l(i);t.root.add(s.group);const o=Kl("duke",s.cfg.seats[0],{lookBias:-.66,seed:1.4});t.root.add(o.root),o.cadenceAngle=t.cadence,t.bike=s,t.rider=o,t.riders=[o],t.bikeId=n,ic(!e.silent)}function hv(n,e){const t=new Ie;return t.rotation.order="YXZ",An.add(t),{id:n.id,def:n,root:t,bike:null,riders:[],route:Jl[n.route],routeIndex:0,yaw:0,speed:0,cadence:0,cadenceDelta:0,state:"wrecked",respawnTimer:0,looseTimer:0,barkText:"",barkTimer:0,barkIdx:0,seed:e*1.37+.5,tag:null}}function ch(n){n.bike&&n.bike.group.parent&&n.bike.group.parent.remove(n.bike.group);for(const e of n.riders)e.root.parent===n.root&&n.root.remove(e.root);n.bike=$l(qt[n.def.bike]),n.root.add(n.bike.group),n.riders=n.def.chars.map((e,t)=>Kl(e,n.bike.cfg.seats[t]||n.bike.cfg.seats[0],{seed:2.2+t*1.6+n.id.length*.31,lookBias:-.13})),n.riders.forEach(e=>{n.root.add(e.root),e.root.visible=!0,e.cadenceAngle=n.cadence+(e.seat.phase||0)}),n.root.visible=!0}function dv(n){n.cadence=0,n.cadenceDelta=0,ch(n);const e=n.def.spawn,t=La(n.route,e.x,e.z,e.dirX,e.dirZ,16),i=n.route[t];n.root.position.set(i[0],hn(i[0],i[1]),i[1]),n.routeIndex=(t+1)%n.route.length;const s=n.route[n.routeIndex];n.yaw=So(i[0],i[1],s[0],s[1]),n.speed=n.def.speed*.82,n.state="riding",n.respawnTimer=0,n.looseTimer=0,n.barkText="",n.barkTimer=0,n.root.rotation.set(0,n.yaw,0),n.riders.forEach(o=>o.cadenceAngle=0)}function pv(n){let e=n.routeIndex;const t=m.player.root.position.x,i=m.player.root.position.z;for(let a=0;a<16;a++){e=(e+5+Math.floor(Math.random()*6))%n.route.length;const r=n.route[e];if(Math.hypot(r[0]-t,r[1]-i)>42)break}n.cadence=0,n.cadenceDelta=0,n.routeIndex=e,ch(n);const s=n.route[e];n.root.position.set(s[0],hn(s[0],s[1]),s[1]),n.routeIndex=(e+1)%n.route.length;const o=n.route[n.routeIndex];n.yaw=So(s[0],s[1],o[0],o[1]),n.speed=n.def.speed*.9,n.state="riding",n.respawnTimer=0,n.looseTimer=0,n.root.rotation.set(0,n.yaw,0),n.riders.forEach(a=>a.cadenceAngle=0),vt.burstDust(n.root.position,"#f8ecd7",6,1.6,.8),vt.burstStars(new Et(s[0],n.root.position.y+2.4,s[1]),3,"#ffe078")}function fh(n){const e=n.def.barks,t=e[n.barkIdx%e.length];return n.barkIdx++,t}function uh(n,e,t=2.2){n.barkText=e,n.barkTimer=t}function mv(n,e){const t=new Ie;return t.rotation.order="YXZ",An.add(t),{id:n.id,def:n,root:t,bike:null,rider:null,route:Jl[n.route],routeIndex:0,yaw:0,speed:0,cadence:0,cadenceDelta:0,state:"patrol",path:[],pathIndex:0,pathTimer:0,radioTimer:0,searchTimer:0,stunTimer:0,losLost:0,sees:!1,distToPlayer:999,lastSeen:new Et,barkText:"",barkTimer:0,barkIdx:0,seed:e*1.93+2.7,skill:e*.22,turnInput:0,tag:null}}function gv(n){n.bike&&n.bike.group.parent&&n.bike.group.parent.remove(n.bike.group),n.rider&&n.rider.root.parent===n.root&&n.root.remove(n.rider.root),n.bike=$l(qt.patrol),n.root.add(n.bike.group),n.rider=Kl("patrol",n.bike.cfg.seats[0],{seed:4.4+n.id.length,lookBias:-.15}),n.root.add(n.rider.root),n.rider.root.visible=!0,n.rider.cadenceAngle=n.cadence,n.root.visible=!0}function vv(n){n.cadence=0,n.cadenceDelta=0,gv(n);const e=n.def.spawn,t=La(n.route,e.x,e.z,e.dirX,e.dirZ,16),i=n.route[t];n.root.position.set(i[0],hn(i[0],i[1]),i[1]),n.routeIndex=(t+1)%n.route.length;const s=n.route[n.routeIndex];n.yaw=So(i[0],i[1],s[0],s[1]),n.speed=5,n.state="patrol",n.path=[],n.pathIndex=0,n.pathTimer=0,n.radioTimer=0,n.searchTimer=0,n.stunTimer=0,n.losLost=0,n.sees=!1,n.distToPlayer=999,n.barkText="",n.barkTimer=0,n.turnInput=0,n.root.rotation.set(0,n.yaw,0),n.rider.cadenceAngle=0}function Sa(n,e,t=2.1){n.barkText=e,n.barkTimer=t}function hh(n){const e=Sr[(n.barkIdx+Math.floor(Math.random()*Sr.length))%Sr.length];return n.barkIdx++,e}const bn={keys:new Set,touch:{left:!1,right:!1,gas:!1,brake:!1,boost:!1},activePointers:new Map},_v=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyE","KeyF","KeyP","Escape","KeyR","Enter"]);function Ql(){for(const n of Object.keys(bn.touch))bn.touch[n]=!1;bn.activePointers.clear(),document.querySelectorAll("#touchControls .tbtn").forEach(n=>{n.classList.remove("active"),n._pid!==void 0&&(n._pid=null)})}function Qt(){const n=!Fe.available||Fe.state!=="running";n&&(m.audioFreshUntil=performance.now()+900),Fe.unlock().then(()=>{n&&Os(),fi()})}function xv(n){if(m.ready){if(_v.has(n.code)&&n.preventDefault(),n.repeat)return["KeyP","Escape","KeyE","KeyF","KeyR","Enter"].includes(n.code),void 0;if(Qt(),n.code==="KeyP"||n.code==="Escape"){(m.mode==="playing"||m.mode==="paused")&&Ss();return}if(m.mode==="busted"){(n.code==="KeyR"||n.code==="Enter")&&yl();return}if(m.mode==="paused"){n.code==="Enter"&&Ss();return}if(m.mode==="playing"){if(n.code==="KeyE"){ec();return}if(n.code==="KeyF"){tc();return}bn.keys.add(n.code)}}}function wv(n){bn.keys.delete(n.code)}function yv(){const n=bn.keys,e=bn.touch;return{gas:n.has("KeyW")||n.has("ArrowUp")||e.gas,brake:n.has("KeyS")||n.has("ArrowDown")||e.brake,left:n.has("KeyA")||n.has("ArrowLeft")||e.left,right:n.has("KeyD")||n.has("ArrowRight")||e.right,boost:n.has("Space")||n.has("ShiftLeft")||n.has("ShiftRight")||e.boost}}function bv(){const n=m.player;if(m.mode!=="playing"){m.targetSnatch=null,m.targetKick=null;return}const e=Bn(n.yaw),t=Ji(n.yaw),i=n.root.position.x,s=n.root.position.z;let o=null,a=1/0,r=null,l=1/0;for(const c of m.rivals){if(c.state!=="riding"&&c.state!=="loose")continue;const u=c.root.position.x-i,f=c.root.position.z-s,h=Math.hypot(u,f);if(h>8.2)continue;const d=u*e.x+f*e.z,v=u*t.x+f*t.z;if(h<5.65&&d>-2.9&&d<7.2&&Math.abs(v)<5.4){const _=h+Math.abs(d-.8)*.25+(c.state==="loose"?0:.18);_<a&&(a=_,o={kind:"rival",actor:c,loose:c.state==="loose"})}if(c.state==="riding"&&h<4.9&&d>-1.8&&Math.abs(v)<4.4){const _=h+Math.abs(d-.3)*.2;_<l&&(l=_,r={kind:"rival",actor:c})}}for(const c of m.patrols){if(c.state==="stunned")continue;const u=c.root.position.x-i,f=c.root.position.z-s,h=Math.hypot(u,f);if(h<4.85){const d=u*e.x+f*e.z,v=u*t.x+f*t.z;if(d>-1.8&&Math.abs(v)<4.4){const _=h+Math.abs(d-.3)*.2;_<l&&(l=_,r={kind:"patrol",actor:c})}}}m.targetSnatch=o,m.targetKick=r}function ec(){if(!m.ready||m.mode!=="playing"||m.fade||m.restarting)return;Qt();const n=m.targetSnatch,e=m.player;if(!n){m.snatchNag<=0&&(rn({eyebrow:"CLOSE, BUT NO BEAK",title:"Pull alongside first",sub:"Ride within a bike’s length of a pelican, then tap E again.",tone:"cool",mark:"E"}),m.snatchNag=4),Fe.sfx("ui");return}const t=n.actor,i=qt[t.def.bike],s=new Et(t.root.position.x,t.root.position.y+2.2,t.root.position.z),o=Bn(t.yaw),a=Ji(t.yaw);if(!n.loose){uh(t,fh(t),2.3);const c=Math.random()<.5?-1:1;t.riders.forEach((u,f)=>{const h=(f===0?c:-c)*(2.9+f*.8);ks.launch(u,t.root,{x:o.x*(t.speed*.32+1.9)+a.x*h,z:o.z*(t.speed*.32+1.9)+a.z*h},{up:6.3+f*.7,lift:.7,life:4.7+f*.25})}),vt.burstFeathers(s,null,23,1.06)}t.state="wrecked",t.respawnTimer=10.5+Math.random()*3.5,t.root.visible=!1,vt.burstStars(s,4,"#ffe078"),vt.burstSparks(s,"#ffe078",8,1);const r=m.hot?{name:m.hotName,value:m.hotValue}:null;m.hot=!0,m.hotBikeId=t.def.bike,m.hotName=i.name,m.hotValue=i.value,m.shiftLifted++,jl(t.def.bike),e.speed=Math.max(e.speed*.93,Math.min(i.stats.maxSpeed*.62,Math.max(e.speed*.9,t.speed||0)+2.2)),e.mouthT=.6,e.kickTime=0,e.steer*=.4,m.slowmo=Math.max(m.slowmo,.2),m.hitStop=Math.max(m.hitStop,.065),m.shake=Math.max(m.shake,.48),Fe.sfx("snatch"),(i.tier==="gold"||i.tier==="premium")&&vt.burstCash(new Et(s.x,s.y+.6,s.z),16);let l="Now shake the patrol, then fence it at Big Tuna’s for cash.";r&&(r.value>i.value?l=`Ditched ${r.name} (${wt(r.value)}) for a cheaper ride. Bold.`:r.value===i.value?l=`Ditched ${r.name} for a sideways move. Honk if you’re thriving.`:l=`Ditched ${r.name} (${wt(r.value)}). Now THAT’s a haul.`),rn({eyebrow:r?"RIDE SWAPPED!":"BIKE LIFTED!",title:`${i.name} · ${wt(i.value)}`,sub:l,tone:i.tier==="gold"?"gold":"good",mark:"$",hero:i.tier==="gold"||i.tier==="premium"}),ph(1,"theft"),Fe.sfx("whoosh",{strength:.8,dur:.25}),m.targetSnatch=null,m.targetKick=null}function tc(){if(!m.ready||m.mode!=="playing"||m.fade||m.restarting)return;Qt();const n=m.player;if(n.kickCooldown>0)return;n.kickCooldown=.62,n.kickTime=.001,n.kickDur=.42;const e=m.targetKick;if(!e){n.kickSide=1,Fe.sfx("kickAir");return}const t=e.actor;Bn(n.yaw);const i=Ji(n.yaw),s=t.root.position.x-n.root.position.x,o=t.root.position.z-n.root.position.z,a=s*i.x+o*i.z;n.kickSide=a>0?-1:1,m.shiftKicks++,m.slowmo=Math.max(m.slowmo,.1),m.hitStop=Math.max(m.hitStop,.055),m.shake=Math.max(m.shake,.58),n.mouthT=.4;const r=new Et(t.root.position.x,t.root.position.y+3.25,t.root.position.z);if(vt.burstStars(r,4,"#ffe078"),e.kind==="rival"){const l=t,c=Bn(l.yaw),u=Ji(l.yaw);if(uh(l,fh(l),2.3),l.state==="riding"){l.state="loose",l.looseTimer=12,l.speed=Math.max(1.3,l.speed*.78),l.looseSpeed=l.speed;const f=Math.random()<.5?-1:1;l.riders.forEach((h,d)=>{const v=(d===0?f:-f)*(3.4+d*.8);ks.launch(h,l.root,{x:c.x*(l.speed*.42+2.4)+u.x*v,z:c.z*(l.speed*.42+2.4)+u.z*v},{up:6.6+d*.7,lift:.75,life:4.8+d*.2})}),vt.burstFeathers(new Et(l.root.position.x,l.root.position.y+2.4,l.root.position.z),null,26,1.12),vt.burstDust(l.root.position,"#f3e4ca",5,1.8,.85)}n.boost=Math.min(100,n.boost+32),Fe.sfx("kickHit"),m.time-m.lastKickToastAt>1.8&&(m.lastKickToastAt=m.time,rn({eyebrow:"TAIL KICK! · +32 BOOST",title:"Rider down, ride up for grabs",sub:"The bike’s still rolling. Tap E beside it to grab your prize.",tone:"good",mark:"↯"}))}else if(e.kind==="patrol"){const l=t;l.state="stunned",l.stunTimer=2.9,l.sees=!1,l.speed=0,l.path=[],l.pathIndex=0,l.barkText="OW! MY BEAK! I’M TELLING!",l.barkTimer=2.7,vt.burstFeathers(new Et(l.root.position.x,l.root.position.y+2.3,l.root.position.z),null,12,.85),n.boost=Math.min(100,n.boost+20),Fe.sfx("kickHit"),m.wanted===0?ph(1,"assault"):(m.evadeTimer=0,nc()),rn({eyebrow:"PATROL PROBLEM · +20 BOOST",title:"Officer down — briefly",sub:"They’ll remember that. Use the head start.",tone:"danger",mark:"!"})}m.targetKick=null,m.targetSnatch=null}function sa(n,e){const t=m.player;t.speed*=-.12,m.shake=Math.max(m.shake,.28),t.boundaryCooldown<=0&&(t.boundaryCooldown=4,Fe.sfx("kickAir"),rn({eyebrow:"EDGE OF THE MAP",title:"That’s as far as the coast goes",sub:"Even Vice Bay has a planning department.",tone:"cool",mark:"↺"}))}function Mv(n){const e=m.player,t=qt[e.bikeId].stats,i=yv();e.lastInp=i,e.kickCooldown=Math.max(0,e.kickCooldown-n),e.hitCooldown=Math.max(0,e.hitCooldown-n),e.shoreCooldown=Math.max(0,e.shoreCooldown-n),e.boundaryCooldown=Math.max(0,e.boundaryCooldown-n),m.wallNag=Math.max(0,m.wallNag-n),m.snatchNag=Math.max(0,m.snatchNag-n),m.boostEmptyNag=Math.max(0,m.boostEmptyNag-n),m.fenceCooldown=Math.max(0,m.fenceCooldown-n),m.fenceNagCooldown=Math.max(0,m.fenceNagCooldown-n),m.fenceBarkTimer>0&&(m.fenceBarkTimer-=n),m.hintsTimer>0&&(m.hintsTimer-=n),e.mouthT=Math.max(0,e.mouthT-n),e.kickTime>0&&(e.kickTime+=n,e.kickTime>=e.kickDur&&(e.kickTime=0));const s=e.root.position,o=Yl(s.x,s.z);e.surface=o.type;const a=o.type==="sand",r=t.maxSpeed*(a?.76:1),l=t.boostSpeed*(a?.82:1),c=t.accel*(a?.8:1);(i.gas||i.brake||i.left||i.right)&&!e.hasMoved&&(e.hasMoved=!0),i.gas&&!e.bellPlayed&&(e.bellPlayed=!0,Fe.sfx("bell"));const u=(i.right?1:0)-(i.left?1:0);e.steer+=(u-e.steer)*Math.min(1,n*(u!==0?9.5:11.5)),Math.abs(e.steer)<.002&&(e.steer=0);const f=Math.abs(e.speed),h=.34+.66*Math.min(1,f/7);e.yaw-=e.steer*t.turn*h*n;const v=i.boost&&e.boost>.4&&!i.brake&&(f>.4||i.gas);v&&!e.boosting&&(Fe.sfx("boost"),m.shake=Math.max(m.shake,.18));const _=e.boosting;if(e.boosting=v,i.brake)e.boosting=!1,e.speed>.35?e.speed=Math.max(0,e.speed-t.brake*n):e.speed=Math.max(-t.reverse,e.speed-t.reverseAccel*n);else if(e.boosting)e.boost=Math.max(0,e.boost-27*n),e.speed+=t.boostAccel*n*(1+Math.max(0,1-Math.max(0,e.speed)/l)*.55),e.boost<=0&&(e.boost=0,e.boosting=!1);else if(i.gas)if(e.speed<0)e.speed=Math.min(0,e.speed+t.brake*.62*n);else{const $=1-.58*Math.min(1,Math.max(0,e.speed)/r);e.speed+=c*$*n}else{const $=1.55+f*.085+(a?.9:0);e.speed>0?e.speed=Math.max(0,e.speed-$*n):e.speed<0&&(e.speed=Math.min(0,e.speed+$*n))}e.boosting||(e.boost=Math.min(100,e.boost+4*n));const g=(e.boosting?l:r)+.2;e.speed>g&&(e.speed=Math.max(g,e.speed-9*n)),e.speed<-t.reverse&&(e.speed=-t.reverse),Math.abs(e.speed)<.012&&!i.gas&&!i.brake&&(e.speed=0),_&&!e.boosting&&e.boost<=0&&(Fe.sfx("boostEnd"),m.boostEmptyNag<=0&&(m.boostEmptyNag=5.5,rn({eyebrow:"BOOST DRY",title:"Fish-oil tank empty",sub:"Land a tail kick to top it up. You’re welcome.",tone:"cool",mark:"!"})));let p=(i.gas||e.boosting)&&!i.brake&&e.speed>.1,w=0;e.speed>.2?w=(Math.abs(e.speed)/e.bike.cfg.wheelR*(p?.36:.06)+(e.boosting?2.7:0))*n*(p?1:.3):i.gas&&!i.brake&&e.speed>=-.1?(p=!0,w=2.8*n):e.speed<-.1&&(w=-.9*n),e.boosting&&!i.gas&&(p=!0),e.pedaling=p,e.cadenceDelta=w,e.cadence+=w;const x=Bn(e.yaw),y=Ji(e.yaw),C=s.x,A=s.z;s.x+=x.x*e.speed*n,s.z+=x.z*e.speed*n;const T=Math.hypot(s.x-C,s.z-A);e.distance+=T,m.shiftDistance+=T;for(let $=0;$<2;$++)for(const ee of Dt.colliders){const ie=Yu(s,.68,ee);if(!ie)continue;const re=-(x.x*ie.nx+x.z*ie.nz),Q=Math.abs(e.speed*re);re>.02?e.hitCooldown<=0&&Q>2?(e.hitCooldown=.26,m.shake=Math.max(m.shake,Math.min(.72,.2+Q*.045)),Fe.sfx("crash",{strength:Math.min(1.1,.45+Q*.055)}),vt.burstSparks(new Et(s.x-x.x*.6,s.y+1,s.z-x.z*.6),null,7,.8),Q>6.5&&m.wallNag<=0&&ee.tag==="building"&&(m.wallNag=5,rn({eyebrow:"OOF",title:"Wall: 1 · Pelican: 0",sub:"The wall didn’t even apologize.",tone:"danger",mark:"!"})),e.speed*=-.14):e.speed*=$===0?.62:.85:e.speed*=.94}s.x<xi.minX+1.3&&(s.x=xi.minX+1.3,sa()),s.x>xi.maxX-1.3&&(s.x=xi.maxX-1.3,sa()),s.z>xi.maxZ-.9&&(s.z=xi.maxZ-.9,sa()),Xl(s.x,s.z,.4)?s.z<ft.endZ+.7&&(s.z=ft.endZ+.7,sa()):s.z<xi.shoreZ+.85&&(s.z=xi.shoreZ+.85,e.shoreCooldown<=0&&(e.shoreCooldown=4,Fe.sfx("splash"),vt.burstSplash(new Et(s.x,e.root.position.y+.15,s.z-1.2),24),rn({eyebrow:"SALTWATER RINSE",title:"Pelicans: 0 · Tide: 1",sub:"The ocean is not a bike lane. Even the ocean agrees.",tone:"cool",mark:"~"}),m.shake=Math.max(m.shake,.3)),e.speed=Math.min(e.speed*.22,2.2));const M=Dt.groundHeight(s.x,s.z);e.groundY+=(M-e.groundY)*Math.min(1,n*13),s.y=e.groundY;const b=e.steer*Math.min(1,f/8)*.34*(e.speed>=0?1:.35)+(e.boosting?.018:0);if(e.roll+=(b-e.roll)*(1-Math.exp(-9*n)),e.root.rotation.set(0,e.yaw,e.roll),e.boosting){e.boostTrailAcc+=n;let $=0;for(;e.boostTrailAcc>.032&&$++<5;){e.boostTrailAcc-=.032;const ee=.9+Math.random()*.5;vt.spawn("boost",new Et(s.x-x.x*ee+y.x*(Math.random()-.5)*.7,s.y+.5+Math.random()*.55,s.z-x.z*ee+y.z*(Math.random()-.5)*.7),{vel:new Et(-x.x*(1.4+Math.random()*2.2)+y.x*(Math.random()-.5)*3,.2+Math.random()*1.2,-x.z*(1.4+Math.random()*2.2)+y.z*(Math.random()-.5)*3),size:.28+Math.random()*.34,life:.22+Math.random()*.22,pop:!0})}}else e.boostTrailAcc=0;const L=new Et(s.x-x.x*.72,s.y+.08,s.z-x.z*.72),F=i.brake?8:a?5.2:Math.abs(e.steer)>.72?2.7:e.boosting?5.5:.55;e.dustAcc+=n*Math.min(1.2,Math.abs(e.speed)/13)*F;let O=0;for(;e.dustAcc>1&&O++<4;)e.dustAcc-=1,a?vt.burstSand(L,2):o.type==="pier"||o.type==="sidewalk"||o.type==="boardwalk"||o.type==="alley"?vt.burstDust(L,"#eee2ce",1,.85,.72):(i.brake||Math.abs(e.steer)>.82||e.boosting)&&vt.burstDust(L,"#d8d9d8",1,.8,.65)}function Sv(n){let e=0,t=1;const i=n.root.position,s=Bn(n.yaw),o=Ji(n.yaw),a=(r,l)=>{const c=r.x-i.x,u=r.z-i.z,f=Math.hypot(c,u);if(f>l||f<.02)return;const h=c*s.x+u*s.z,d=c*o.x+u*o.z;if(h>.5&&Math.abs(d)<2.3){const v=1-f/l;e+=(d>=0?1:-1)*v*1.5,t=Math.min(t,1-v*.34)}};for(const r of m.rivals)r!==n&&r.state==="riding"&&a(r.root.position,3.9);return m.mode==="playing"&&a(m.player.root.position,3.5),{push:e,slow:t}}function Tv(n,e){n.barkTimer>0&&(n.barkTimer-=e),n.cadenceDelta=0,n.steerVis=0;const t=n.root.position;if(n.state==="wrecked"){n.respawnTimer-=e,n.respawnTimer<=0&&pv(n);return}if(n.state==="loose"){n.looseTimer-=e,n.speed=Math.max(0,n.speed-2.35*e);const d=Bn(n.yaw);t.x+=d.x*n.speed*e,t.z+=d.z*n.speed*e;for(const _ of Dt.colliders){const g=Yu(t,.8,_);g&&-(d.x*g.nx+d.z*g.nz)>.05&&(n.speed*=.25)}t.y+=(hn(t.x,t.z)-t.y)*Math.min(1,e*11);const v=Math.sin(m.time*11.5+n.seed)*.17*Math.min(1,n.speed/3);n.root.rotation.set(Math.sin(m.time*7+n.seed)*.015,n.yaw,v),n.cadence+=e*.22,n.looseTimer<=0&&(n.state="wrecked",n.root.visible=!1,n.respawnTimer=6.5+Math.random()*3);return}let i=0,s=n.route[n.routeIndex],o=s[0]-t.x,a=s[1]-t.z,r=Math.hypot(o,a);for(;r<2.95&&i++<6;)n.routeIndex=(n.routeIndex+1)%n.route.length,s=n.route[n.routeIndex],o=s[0]-t.x,a=s[1]-t.z,r=Math.hypot(o,a);const l=Math.atan2(o,a);let c=ql(l-n.yaw);const u=2.65;n.yaw+=tn(c,-u*e,u*e),n.avoidPush&&(n.yaw+=tn(n.avoidPush,-1,1)*1.45*e);const f=n.def.speed*(1-.36*Math.min(1,Math.abs(c)/1.4))*(n.avoidSlow??1);n.speed+=tn(f-n.speed,-5.2*e,3.7*e),t.x+=Math.sin(n.yaw)*n.speed*e,t.z+=Math.cos(n.yaw)*n.speed*e,t.y+=(hn(t.x,t.z)-t.y)*Math.min(1,e*12);const h=tn(c,-.85,.85);n.root.rotation.set(0,n.yaw,-h*.25*Math.min(1,n.speed/5)),n.steerVis=-h,n.cadenceDelta=e*(2+n.speed*.38)*Math.min(1,.35+n.speed/4),n.cadence+=n.cadenceDelta}function Pf(n){for(const e of m.rivals){if(e.state==="riding"){const t=Sv(e);e.avoidPush=t.push,e.avoidSlow=t.slow}else e.avoidPush=0,e.avoidSlow=1;Tv(e,n)}}function Ev(n){const e=n.root.position,t=m.player.root.position,i=t.x-e.x,s=t.z-e.z,o=Math.hypot(i,s),a=m.mode==="playing"&&o<46&&j1(e.x,e.z,t.x,t.z,Dt.colliders);return n.distToPlayer=o,n.sees=a,{dist:o,sees:a}}function oa(n,e,t){n.path=lh.pathPoints(n.root.position.x,n.root.position.z,e,t),n.pathIndex=0,n.pathTimer=.46}function _l(n,e,t,i,s,o=3,a=8,r=13){const l=n.root.position,c=e-l.x,u=t-l.z;if(Math.abs(c)+Math.abs(u)<.02)return 0;const f=Math.atan2(c,u),h=ql(f-n.yaw);n.yaw+=tn(h,-o*i,o*i);const d=Math.max(0,s)*tn(1-Math.abs(h)*.42,.32,1);n.speed<d?n.speed=Math.min(d,n.speed+a*i):n.speed=Math.max(d,n.speed-r*i),l.x+=Math.sin(n.yaw)*n.speed*i,l.z+=Math.cos(n.yaw)*n.speed*i,l.y+=(hn(l.x,l.z)-l.y)*Math.min(1,i*12);const v=tn(h,-.85,.85);return n.turnInput=-v,n.root.rotation.set(0,n.yaw,-v*.25*Math.min(1,n.speed/5)),h}function Lf(n,e,t){if(!n.path.length){n.speed=Math.max(0,n.speed-6*e);return}let i=0,s=n.path[n.pathIndex];for(;i++<6&&n.pathIndex<n.path.length-1&&Math.hypot(s.x-n.root.position.x,s.z-n.root.position.z)<3.25;)n.pathIndex++,s=n.path[n.pathIndex];_l(n,s.x,s.z,e,t,3.15,8.2,14)}function If(n){n.state!=="chase"&&(n.state="chase",n.path=[],n.pathIndex=0,n.pathTimer=0,n.losLost=0,n.searchTimer=11,n.radioTimer=2.6,n.lastSeen.copy(m.player.root.position),n.barkTimer<=0&&Sa(n,hh(n),1.9),m.evadeTimer=0)}function Av(n){n.state="search",n.searchTimer=13,n.radioTimer=6,n.path=[],n.pathIndex=0,n.pathTimer=0,n.losLost=0,n.lastSeen.copy(m.player.root.position),n.barkTimer<=0&&Sa(n,hh(n),2.2)}function nc(){if(m.wanted<=0)return;const n=Math.min(m.wanted,m.patrols.length),e=m.patrols.filter(i=>i.state==="chase"||i.state==="search"||i.state==="stunned");if(e.length>=n)return;const t=m.patrols.filter(i=>i.state==="patrol"||i.state==="return").sort((i,s)=>(i.distToPlayer??999)-(s.distToPlayer??999));for(const i of t){if(e.length>=n)break;Av(i),e.push(i)}}function dh(n){n.state="patrol",n.stunTimer=0,n.path=[],n.pathIndex=0,n.pathTimer=0,n.sees=!1,n.searchTimer=0,n.radioTimer=0,n.losLost=0,n.speed*=.7;const e=Bn(n.yaw),t=La(n.route,n.root.position.x,n.root.position.z,e.x,e.z,50);n.routeIndex=t;const i=n.route[t];n.yaw=So(n.root.position.x,n.root.position.z,i[0],i[1]),n.root.rotation.set(0,n.yaw,0)}function Cv(n,e){n.barkTimer>0&&(n.barkTimer-=e),n.cadenceDelta=0,n.turnInput=0;const t=n.root.position;if(n.state==="stunned"){n.stunTimer-=e,n.speed=Math.max(0,n.speed-22*e);const s=Bn(n.yaw);if(t.x+=s.x*n.speed*e,t.z+=s.z*n.speed*e,t.y+=(hn(t.x,t.z)-t.y)*Math.min(1,e*12),n.root.rotation.set(0,n.yaw,Math.sin(m.time*16+n.seed)*.24*tn(n.stunTimer,0,1)),n.stunTimer<=0)if(n.state="patrol",n.path=[],n.pathTimer=0,Sa(n,"ALRIGHT, WHERE WERE WE?",1.6),m.wanted>0)n.state="search",n.searchTimer=9,n.radioTimer=3.2,n.lastSeen.copy(m.player.root.position),oa(n,m.player.root.position.x,m.player.root.position.z);else{const o=Bn(n.yaw);n.routeIndex=La(n.route,t.x,t.z,o.x,o.z,50);const a=n.route[n.routeIndex];n.yaw=So(t.x,t.z,a[0],a[1])}return}const i=Ev(n);if(n.state==="patrol"||n.state==="return")if(m.wanted>0&&i.sees&&i.dist<40)If(n);else{let s=0,o=n.route[n.routeIndex],a=o[0]-t.x,r=o[1]-t.z,l=Math.hypot(a,r);for(;l<3.25&&s++<5;)n.routeIndex=(n.routeIndex+1)%n.route.length,o=n.route[n.routeIndex],a=o[0]-t.x,r=o[1]-t.z,l=Math.hypot(a,r);_l(n,o[0],o[1],e,5.1,2.45,3.8,8),n.cadenceDelta=e*(2.1+n.speed*.36),n.cadence+=n.cadenceDelta;return}if(n.state==="chase"&&(n.searchTimer=11,i.sees?(n.lastSeen.copy(m.player.root.position),n.losLost=0):(n.losLost+=e,n.losLost>.26&&(n.state="search",n.searchTimer=10.5,n.radioTimer=2.8,n.path=[],n.pathIndex=0,n.pathTimer=0,oa(n,n.lastSeen.x,n.lastSeen.z),Sa(n,"WHERE’D THAT BEAK GO?",1.8)))),n.state==="chase"){const s=13.7+m.wanted*.95+n.skill;i.sees&&i.dist<28?(_l(n,m.player.root.position.x,m.player.root.position.z,e,i.dist<4?s*.42:s,3.25,9,14),n.path=[],n.pathIndex=0,n.pathTimer=0):(n.pathTimer-=e,(n.pathTimer<=0||!n.path.length)&&(oa(n,m.player.root.position.x,m.player.root.position.z),n.pathTimer=.44),Lf(n,e,s)),n.cadenceDelta=e*(2.2+n.speed*.27),n.cadence+=n.cadenceDelta;return}if(n.state==="search"){if(n.searchTimer-=e,n.radioTimer-=e,i.sees&&i.dist<43&&m.wanted>0){If(n),n.cadenceDelta=e*3,n.cadence+=n.cadenceDelta;return}if(n.searchTimer<=0){dh(n);return}n.radioTimer>0&&n.lastSeen.copy(m.player.root.position);const s=n.radioTimer>0||n.searchTimer>7.2?m.player.root.position:n.lastSeen;n.pathTimer-=e,(n.pathTimer<=0||!n.path.length)&&(oa(n,s.x,s.z),n.pathTimer=.48),Lf(n,e,11.4+m.wanted*.5),n.cadenceDelta=e*(2.1+n.speed*.32),n.cadence+=n.cadenceDelta}}function Rv(n){for(const e of m.patrols)Cv(e,n)}function ph(n,e="theft"){const t=m.wanted;m.wanted=Math.min(3,m.wanted+n),m.wantedPeak=Math.max(m.wantedPeak,m.wanted),m.evadeTimer=0,m.bustMeter=Math.max(0,m.bustMeter*.35),nc(),Fe.setMode("heat"),fi(),t>0&&rn({eyebrow:`HEAT LEVEL ${m.wanted}`,title:m.wanted>=3?"MAX HEAT — EVERYBODY’S COMING":"More patrols on your tail",sub:"Lose line of sight for four seconds — or kick the cuffs off.",tone:"danger",mark:"★"})}function Pv(n="evaded"){if(!(m.wanted<=0)){m.wanted=0,m.spotted=!1,m.evadeTimer=0,m.bustMeter=0,m.bustCop=null,m.sirenLevel=0,Fe.setChase(0),Fe.setMode("cruise");for(const e of m.patrols)dh(e),e.barkText="",e.barkTimer=0;if(fi(),n==="evaded"){m.shiftEscapes++;const e=m.shiftBank,t=150;m.shiftBank+=t,Fe.sfx("evade");const i=m.player.root.position;vt.burstStars(new Et(i.x,Df(i)+3,i.z),7,"#ffe078"),vt.burstCash(new Et(i.x,Df(i)+2.2,i.z),10),rn({eyebrow:`CLEAN GETAWAY · +$${t}`,title:"OFF THE HOOK!",sub:m.hot?`You’re clean for now. Fence ${m.hotName} at Big Tuna’s for ${wt(m.hotValue)}.`:"The patrol lost the scent. Use the quiet — or don’t.",tone:"cool",mark:"✓",hero:!0}),gh(e,m.shiftBank,!0)}}}function Df(n){return n.y}function Lv(n){if(m.wanted<=0){m.spotted=!1,m.evadeTimer=0,m.bustMeter=Math.max(0,m.bustMeter-n*2.2),m.bustCop=null;return}nc();let e=!1,t=1/0,i=null;for(const a of m.patrols)if(a.state==="chase"||a.state==="search"||a.state,a.state==="chase"&&a.sees&&(e=!0),a.state==="chase"||a.state==="search"){const r=a.distToPlayer??999;r<t&&(t=r,i=a)}if(m.spotted=e,e)m.evadeTimer=0;else if(m.evadeTimer+=n,m.evadeTimer>=m.evadeNeed){Pv("evaded");return}const s=m.player;i&&t<3.2&&Math.abs(s.speed)<9&&!s.boosting&&s.hitCooldown<=0?(m.bustMeter=Math.min(1,m.bustMeter+n*(.78+(3.2-t)*.2)*(1-Math.min(1,Math.abs(s.speed)/11)*.35)),m.bustCop=i):(m.bustMeter=Math.max(0,m.bustMeter-n*.9),m.bustMeter<=0&&(m.bustCop=null)),m.bustMeter>=1&&Iv(m.bustCop||i)}function mh(){if(m.shiftFinalized)return;m.shiftFinalized=!0;const n=m.career;n.totalBanked+=m.shiftBank,n.bikesLifted+=m.shiftLifted,n.kicks+=m.shiftKicks,n.runs+=1,n.bestWanted=Math.max(n.bestWanted,m.wantedPeak),n.bestBike=Math.max(n.bestBike,m.shiftBestDelivered||0),n.bestShift=Math.max(n.bestShift,m.shiftBank),Mi()}function Iv(n){if(m.mode!=="playing")return;const e=m.player;e.speed=0,e.boosting=!1,e.steer=0,e.roll=0,e.kickTime=0,m.targetSnatch=null,m.targetKick=null,m.bustedInfo={bank:m.shiftBank,lifted:m.shiftLifted,kicks:m.shiftKicks,distance:m.shiftDistance,impounded:m.hot?{name:m.hotName,value:m.hotValue}:null};const t=m.shiftStartBest;mh(),m.newBestFlag=m.bustedInfo.bank>t&&m.bustedInfo.bank>0,m.wanted=0,m.spotted=!1,m.bustMeter=1,m.bustCop=null,m.sirenLevel=0,m.mode="busted",m.orbitAngle=e.yaw-.66,m.orbitBase=m.orbitAngle;for(const s of m.patrols)s.state="patrol",s.sees=!1,s.speed=0,s.path=[],s.pathText="",s.barkText="",s.barkTimer=0,s.cadenceDelta=0;n&&(n.root.visible=!0,n.speed=0,n.sees=!1),Fe.setChase(0),Fe.setMode("cruise"),Fe.setPaused(!1),Fe.sfx("busted");const i=e.root.position;vt.burstFeathers(new Et(i.x,i.y+2.2,i.z),null,14,.8),fi(),kv(),Ta()}function Dv(){const n=m.player,e=m.hotValue,t=m.hotName,i=m.shiftBank;m.shiftBank+=e,m.shiftDeliveries++,m.shiftBestDelivered=Math.max(m.shiftBestDelivered||0,e),m.hot=!1,m.hotBikeId=null,m.hotName="",m.hotValue=0,jl("loaner"),n.speed=Math.min(n.speed,5.4)*.55,n.steer*=.35,n.mouthT=.4;const s=Dt.fence.x,o=Dt.fence.z;vt.burstCash(new Et(s,2.2,o),32),vt.burstSparks(new Et(s,2.3,o),"#ffe078",12,1.1),vt.burstStars(new Et(s,3.4,o),7,"#ffe078"),Fe.sfx("cash"),m.shake=Math.max(m.shake,.26),m.hitStop=Math.max(m.hitStop,.035),_a("PLEASURE DOING BUSINESS! Here’s a loaner. Don’t scratch it.",3.2),rn({eyebrow:"SOLD TO BIG TUNA",title:`+${wt(e)} · ${t}`,sub:"He slides you The Squeaker and a knowing wink. Now go find a bigger haul.",tone:"gold",mark:"$",hero:e>=3500}),gh(i,m.shiftBank,!1),ic(!0)}function gh(n,e,t=!1){const i=m.career;e>i.bestShift&&(i.bestShift=e);const s=wo(n),o=wo(e);if(o.name!==s.name){const a=m.player.root.position;Fe.sfx("level"),vt.burstStars(new Et(a.x,a.y+3.2,a.z),9,"#ffe078"),o.name==="COAST KING"&&vt.burstCash(new Et(a.x,a.y+2.5,a.z),18),rn({eyebrow:"NEW RANK",title:o.name,sub:o.blurb,tone:"gold",mark:"★",duration:4200})}Mi()}function _a(n,e=3){m.fenceBarkText=n,m.fenceBarkTimer=e}function Nv(n){const e=m.player,t=Dt.fence.x-e.root.position.x,i=Dt.fence.z-e.root.position.z,s=Math.hypot(t,i);m.fenceDist=s,m.fenceNear=s<Dt.fence.radius+5.6,m.fenceIn=s<Dt.fence.radius,m.fenceIn&&m.hot&&m.wanted===0?(m.fenceCooldown=2.4,Dv()):m.fenceIn&&m.fenceCooldown<=0?m.hot&&m.wanted>0?(m.fenceCooldown=2.8,m.fenceNagCooldown=5.8,_a("TOO HOT TO HOCK! Lose the patrol first, hotshot."),Fe.sfx("squawk",{pitch:.72,gain:.055}),rn({eyebrow:"BIG TUNA SAYS NO",title:"TOO HOT TO HOCK!",sub:"Lose the patrol before he’ll touch it. The ring stays dark until you do.",tone:"danger",mark:"!"})):(m.fenceCooldown=3.6,m.fenceNagCooldown=9,_a("COME BACK WITH SOMETHING HOT — I only buy stolen."),Fe.sfx("squawk",{pitch:.68,gain:.05}),rn({eyebrow:"BIG TUNA’S PAWN & PEDALS",title:"Bring me something hot",sub:"No hot bike, no sale. He only buys freshly lifted rides.",tone:"cool",mark:"$"})):m.fenceNear&&m.wanted>0&&m.hot&&m.fenceNagCooldown<=0&&(_a("NOT WHILE THEY’RE WATCHING!"),m.fenceNagCooldown=8),m.fenceBarkTimer<=0&&(m.fenceBarkText="")}function Nf(n){const e=m.player;if(e.bike&&e.rider){const t=qt[e.bikeId].stats,i=Math.min(1,Math.abs(e.speed)/t.boostSpeed),s=e.kickTime>0?Math.min(1,e.kickTime/e.kickDur):0;pa(e.rider,{time:m.time,speed:e.speed,speedNorm:i,pedaling:e.pedaling,boosting:e.boosting,steer:e.steer,kick:s,kickSide:e.kickSide,dazed:0,wreck:!1,mouthOpen:Math.min(1,e.mouthT*2.2+(e.boosting?.32:0)),cadenceDelta:e.cadenceDelta||0}),vr(e.bike,{time:m.time,speedNorm:e.speed,cadence:e.cadence,dt:n,pedaling:e.pedaling,boosting:e.boosting})}for(const t of m.rivals)if(!(!t.root.visible||!t.bike)&&(t.state==="riding"||t.state==="loose")){vr(t.bike,{time:m.time,speedNorm:t.speed,cadence:t.cadence,dt:t.state==="riding"?n:n*.5,pedaling:t.state==="riding",boosting:!1});for(const i of t.riders)i.root.parent===t.root&&pa(i,{time:m.time,speed:t.speed,speedNorm:Math.min(1,t.speed/13),pedaling:t.state==="riding",boosting:!1,steer:t.steerVis||0,kick:0,kickSide:1,dazed:0,wreck:!1,mouthOpen:t.barkTimer>0?.55:0,cadenceDelta:t.cadenceDelta||0})}for(const t of m.patrols){if(!t.root.visible||!t.bike||!t.rider)continue;const i=t.state==="stunned",s=t.state==="chase"||t.state==="search";vr(t.bike,{time:m.time,speedNorm:i?0:t.speed,cadence:t.cadence,dt:i?n*.25:n,pedaling:!i,boosting:!1,sirenPhase:m.time*1.1,lightsActive:s}),pa(t.rider,{time:m.time,speed:t.speed,speedNorm:Math.min(1,t.speed/15),pedaling:!i,boosting:!1,steer:t.turnInput||0,kick:0,kickSide:1,dazed:i?Math.min(1,.35+Math.max(0,t.stunTimer)/2.2):0,wreck:!1,mouthOpen:t.barkTimer>0?.62:0,cadenceDelta:t.cadenceDelta||0})}}function xl(){Zt&&(Zt.visible=!1),Un&&(Un.visible=!1)}function Uv(n){if(!Zt)return;if(m.mode!=="playing"){xl();return}const e=m.targetSnatch||m.targetKick;if(!e){xl();return}const t=e.actor,i=e.kind==="patrol"?qt.patrol:qt[t.def.bike],s=Li[i.tier]||Li.patrol,o=e.kind==="patrol"?"#ff8274":s.color,a=t.root.position;Zt.position.set(a.x,a.y+.08,a.z);const r=1+Math.sin(m.time*4.2)*.035;Zt.scale.set(r,r,1),Zt.material.color.set(o),Zt.userData.outer.material.color.set(o),Zt.userData.outer.rotation.x=0,Zt.userData.outer.scale.setScalar(1.02+Math.sin(m.time*3.1+1)*.06),Zt.visible=!0;const l=e.kind==="rival"&&t.state==="loose";Un.position.set(a.x,a.y+(l?3.5:5.08)+Math.sin(m.time*3.4)*.13,a.z),Un.material.color.set(o),Un.rotation.y+=n*2.2,Un.visible=!0}function vh(n){return n<.82?76:n<1.25?64:n<1.6?61:58}function wl(n){const e=m.player;if(!e)return;const t=e.root.position,i=qt[e.bikeId].stats;if(m.mode==="busted"){m.orbitAngle+=n*.42;const x=6.7+Math.sin(m.time*.35)*.45,y=m.orbitAngle,C=Af.set(t.x+Math.sin(y)*x,t.y+2.75+Math.sin(m.time*.45)*.35,t.z+Math.cos(y)*x);m.camSnap?(m.camSnap=!1,m.camPos.copy(C),m.camLook.set(t.x,t.y+2.25,t.z)):(m.camPos.lerp(C,1-Math.exp(-2.4*n)),m.camLook.lerp(Cf.set(t.x,t.y+2.25,t.z),1-Math.exp(-3.4*n))),et.position.copy(m.camPos),et.lookAt(m.camLook);const A=51;et.fov+=(A-et.fov)*(1-Math.exp(-3*n)),et.updateProjectionMatrix();return}m.camSnap&&(m.camYaw=e.yaw);const s=ql(e.yaw-m.camYaw);m.camSnap||(m.camYaw+=s*(1-Math.exp(-7.2*n)));const o=Bn(m.camYaw),a=Ji(m.camYaw),r=vh(et.aspect),l=Math.min(1,Math.abs(e.speed)/i.boostSpeed),c=et.aspect<.82,u=et.aspect<1.25,f=(c?9.6:u?8.3:7.15)+l*.7+(e.boosting?.7:0),h=(c?4.85:u?4.25:3.86)+l*.16-(e.boosting?.08:0),d=c?.06:u?.42:.52,v=c?1.85:u?1.35:1.72,_=Af.set(t.x-o.x*f+a.x*d,t.y+h,t.z-o.z*f+a.z*d);let g=1;for(const x of Dt.colliders){if(x.noLOS&&x.tag!=="kiosk"&&x.tag!=="tower"&&x.tag!=="ticketBooth")continue;const y={minX:x.minX-.42,maxX:x.maxX+.42,minZ:x.minZ-.42,maxZ:x.maxZ+.42},C=Xu(t.x,t.z,_.x,_.z,y);C!==null&&C>.06&&C<g&&(g=C)}if(g<1){const x=Math.max(.12,g-.04);_.x=t.x+(_.x-t.x)*x,_.z=t.z+(_.z-t.z)*x,_.y+=(1-x)*1.15}const p=Cf.set(t.x+o.x*(2.7+l*1.8)+a.x*v,t.y+2.22+(e.boosting?.06:0),t.z+o.z*(2.7+l*1.8)+a.z*v);if(m.camSnap&&(m.camSnap=!1,m.camPos.copy(_),m.camLook.copy(p),et.fov=r),m.camPos.lerp(_,1-Math.exp(-(e.boosting?8.4:7.2)*n)),m.camLook.lerp(p,1-Math.exp(-10*n)),m.shake+=(0-m.shake)*(1-Math.exp(-7.5*n)),m.shake<.001&&(m.shake=0),et.position.copy(m.camPos),m.shake>.001){const x=m.time;et.position.x+=(Math.sin(x*59)+Math.sin(x*97+1.1))*.5*m.shake*.15,et.position.y+=Math.sin(x*71+2.1)*m.shake*.12,et.position.z+=Math.cos(x*67+.6)*m.shake*.13}et.lookAt(m.camLook),et.rotateZ(-e.steer*.018-e.roll*.045);const w=r+l*3.6+(e.boosting?7.5:0)-(m.slowmo>0?1.2:0);et.fov+=(w-et.fov)*(1-Math.exp(-4.8*n)),et.updateProjectionMatrix()}function rn(n){const{eyebrow:e="",title:t="",sub:i="",tone:s="good",mark:o="!",hero:a=!1,duration:r}=n,l=document.createElement("div");l.className=`toast ${s}${a?" hero":""}`;const c=document.createElement("div");c.className="t-mark",c.textContent=o;const u=document.createElement("div");u.className="toast-copy";const f=document.createElement("span");f.className="toast-eyebrow",f.textContent=e;const h=document.createElement("span");if(h.className="toast-title",h.textContent=t,u.appendChild(f),u.appendChild(h),i){const v=document.createElement("span");v.className="toast-sub",v.textContent=i,u.appendChild(v)}if(l.appendChild(c),l.appendChild(u),a)for(;X.toasts.firstChild;)X.toasts.removeChild(X.toasts.firstChild);for(;X.toasts.children.length>=2;)X.toasts.removeChild(X.toasts.firstChild);X.toasts.appendChild(l),m.toasts.push({at:m.time,title:t}),m.toasts.length>6&&m.toasts.shift(),setTimeout(()=>{l.classList.add("out"),setTimeout(()=>l.remove(),340)},r??(a?3700:2900))}function Uf(n,e,t){X.introKicker.textContent=n,X.introTitle.textContent=e,X.introSub.textContent=t,X.introCard.classList.remove("show"),X.introCard.offsetWidth,X.introCard.classList.add("show"),clearTimeout(m.introTimer),m.introTimer=setTimeout(()=>X.introCard.classList.remove("show"),4500)}function Ta(){const n=X.pauseScreen.classList.contains("open")||X.bustedScreen.classList.contains("open");X.app.classList.toggle("overlay-open",n),X.app.classList.toggle("is-paused",m.mode==="paused"),X.app.classList.toggle("is-busted",m.mode==="busted")}function kv(){const n=m.bustedInfo;X.bustedCase.textContent=String(1042+m.shiftNumber*37%8999).padStart(4,"0");let e=so[Math.floor(Math.random()*so.length)];e===m.lastQuip&&(e=so[(so.indexOf(e)+1)%so.length]),m.lastQuip=e,X.bustedQuip.textContent=e,X.bustedBank.textContent=wt(n.bank),X.bustedBestFlag.classList.toggle("hidden",!m.newBestFlag),X.bustedImpounded.textContent=n.impounded?wt(n.impounded.value):"—",X.bustedImpoundedName.textContent=n.impounded?`${n.impounded.name} · “finders keepers”`:"Nothing hot on you",X.bustedLifted.textContent=String(n.lifted),X.bustedBest.textContent=wt(m.career.bestShift),X.bustedDistance.textContent=`${(n.distance/1e3).toFixed(2)} km`,X.bustedKicks.textContent=String(n.kicks),X.bustedRank.textContent=wo(n.bank).name,X.bustedScreen.classList.add("open"),X.bustedScreen.setAttribute("aria-hidden","false"),setTimeout(()=>{if(m.mode==="busted")try{X.againBtn.focus({preventScroll:!0})}catch{}},280)}function _h(){X.touchToggle&&(X.touchToggle.textContent=`TOUCH CONTROLS: ${m.settings.touchMode.toUpperCase()}`,X.touchToggle.classList.toggle("off",m.settings.touchMode==="off"))}function Os(){X.pauseBank.textContent=wt(m.shiftBank),X.pauseBest.textContent=wt(Math.max(m.career.bestShift,m.shiftBank)),X.pauseLifted.textContent=String(m.shiftLifted),X.pauseKicks.textContent=String(m.shiftKicks),X.pauseRank.textContent=wo(m.shiftBank).name;const n=Math.round(m.settings.music*100),e=Math.round(m.settings.sfx*100);X.musicSlider.value=String(n),X.sfxSlider.value=String(e),X.musicOut.textContent=`${n}%`,X.sfxOut.textContent=`${e}%`,X.muteToggle.textContent=`SOUND: ${m.settings.muted?"OFF":"ON"}`,X.muteToggle.classList.toggle("off",m.settings.muted),_h(),X.pauseRadioTitle.textContent=m.wanted>0?"Heatwave (Pursuit Mix)":"Marigold Cruise",X.pauseRadioSub.textContent=m.wanted>0?"Original soundtrack · faster, louder, significantly more sirens":"Original soundtrack · synths, steel drums & questionable decisions"}function fi(){const n=!!(Fe.available&&Fe.ctx&&Fe.ctx.state==="running"&&!Fe.paused),e=m.wanted>0?"Heatwave (Pursuit Mix)":"Marigold Cruise";m.ui.radioTrack!==e&&(m.ui.radioTrack=e,X.radioTrack.textContent=e),X.radioStation.textContent="VICE FM 98.6";const t=m.settings.muted;X.radioEq.classList.toggle("muted",t||!n),X.radioEq.classList.toggle("paused",m.mode==="paused"),X.radioChip.classList.toggle("muted",t||!n),X.radioHint.textContent=t?"MUTED":n?"ON AIR":Fe.state==="suspended"?"TAP TO RESUME":"TAP FOR SOUND",m.mode==="paused"&&Os()}function kf(){m.settings.muted=!m.settings.muted,Fe.setMuted(m.settings.muted),Mi(),Os(),fi(),Fe.sfx("ui")}function Ss(){if(!(!m.ready||m.fade||m.restarting)){if(m.mode==="playing")m.mode="paused",Qt(),Fe.setPaused(!0),Fe.setChase(0),m.sirenLevel=0,bn.keys.clear(),Ql(),Os(),X.pauseScreen.classList.add("open"),X.pauseScreen.setAttribute("aria-hidden","false"),X.pauseCard.scrollTop=0,Ta(),fi(),Fe.sfx("ui"),setTimeout(()=>{if(m.mode==="paused")try{X.resumeBtn.focus({preventScroll:!0})}catch{}},90);else if(m.mode==="paused"){m.mode="playing",Fe.setPaused(!1),Fe.sfx("ui"),X.pauseScreen.classList.remove("open"),X.pauseScreen.setAttribute("aria-hidden","true");try{X.pauseScreen.contains(document.activeElement)&&document.activeElement.blur()}catch{}Ta(),fi(),m.lastNow=performance.now()}}}function yl(){!m.ready||m.restarting||m.fade||(Qt(),m.restarting=!0,m.fade=!0,bn.keys.clear(),Ql(),Fe.sfx("whoosh",{strength:.7,dur:.3}),X.fadeCurtain.classList.add("on"),setTimeout(()=>{xh(!1),X.fadeCurtain.classList.remove("on"),m.fade=!1,m.restarting=!1,m.lastNow=performance.now()},370))}function Ov(){const e=m.player.root.position;if(m.wanted>0)return m.spotted?{eyebrow:`HEAT LEVEL ${m.wanted} · PATROL ON YOUR TAIL`,title:"Break their line of sight",sub:m.hot?"Duck behind a building or down a side street. Keep out of sight for 4 seconds.":"Alleys, side streets and the back street break their sight.",tone:"danger",icon:"!"}:{eyebrow:`HEAT LEVEL ${m.wanted} · PATROL BLIND`,title:"Stay out of sight — they’re guessing",sub:m.hot?"Four seconds hidden and the coast is clear. Boost if they get close.":"A tail kick can buy you a few precious seconds.",tone:"danger",icon:"◌"};if(m.hot){const s=m.fenceDist;return s<Dt.fence.radius+5.2?{eyebrow:`HOT RIDE · ${wt(m.hotValue)}`,title:"Roll into the golden ring",sub:"Big Tuna buys first, asks never. You’ll get a loaner.",tone:"gold",icon:"$"}:{eyebrow:`HOT RIDE · ${m.hotName} · ${wt(m.hotValue)}`,title:"Fence it at Big Tuna’s",sub:`Gold beacon in the alley on Marigold Mile — ${Math.max(0,Math.round(s/5)*5)} m away.`,tone:"gold",icon:"$"}}if(m.shiftLifted===0){const s=m.rivals.find(a=>a.id==="babs"),o=s?Math.hypot(s.root.position.x-e.x,s.root.position.z-e.z):0;return{eyebrow:"FIRST LIFT",title:"Catch Babs on the boulevard",sub:o<9?"Pull alongside, then press E to snatch her ride — or F to kick.":`She’s ${Math.max(1,Math.round(o-3))} m ahead in the coral bike lane. Hold W to pedal.`,tone:"teal",icon:"◆"}}let t=null,i=1/0;for(const s of m.rivals){if(s.state!=="riding")continue;const o=Math.hypot(s.root.position.x-e.x,s.root.position.z-e.z);o<i&&(i=o,t=s)}return m.shiftBank>=ga?{eyebrow:"SHIFT GOAL CRUSHED · COAST KING",title:"Bigger haul? The coast is yours",sub:"Stack the bank or chase a new best shift. The gold bike is worth $8,000.",tone:"gold",icon:"★"}:{eyebrow:t?`CHOOSE YOUR NEXT RIDE · ${t.def.name}`:"ROAM THE COAST",title:"Find a bigger haul",sub:t?`Nearest: ${qt[t.def.bike].name} · ${wt(qt[t.def.bike].value)} — ${Math.round(i)} m. Shop by value, speed and swagger.`:"Roll the boulevard or the back street. Every pelican is fair game.",tone:"teal",icon:"◆"}}function Fv(){if(m.mode!=="playing")return;const n=Ov(),e=`${n.eyebrow}|${n.title}|${n.sub}|${n.tone}|${n.icon}`;if(e===m.objectiveSig)return;m.objectiveSig=e;const t=m.objectiveEyebrow!==n.eyebrow;m.objectiveEyebrow=n.eyebrow,X.objEyebrow.textContent=n.eyebrow,X.objTitle.textContent=n.title,X.objSub.textContent=n.sub,X.objIcon.textContent=n.icon,X.objectiveCard.dataset.tone=n.tone||"calm",t&&(X.objectiveCard.classList.remove("flash"),X.objectiveCard.offsetWidth,X.objectiveCard.classList.add("flash"))}function Bv(n){if(n==="hidden"||n==="none"){X.promptDock.innerHTML="";return}let e="";const t=m.targetSnatch,i=m.targetKick;if(t){const s=qt[t.actor.def.bike];let o="SNATCH RIDE",a=`${s.name} · ${wt(s.value)}`,r="primary";t.loose?(o="GRAB RIDERLESS BIKE",a=`${s.name} · ${wt(s.value)}`):m.hot&&m.hotValue>0&&(s.value<m.hotValue?(r="warn",o=`SWAP & DITCH ${wt(m.hotValue)}`,a=`${s.name} is only ${wt(s.value)}`):s.value===m.hotValue?(o="SWAP RIDES",a=`${s.name} · ${wt(s.value)} · sidegrade`):(o="UPGRADE RIDE",a=`${s.name} · ${wt(s.value)} — upgrade`)),e+=`<button class="prompt-btn ${r}" type="button" data-action="snatch"><span class="prompt-key">E</span><span class="prompt-text"><b>${o}</b><small>${a}</small></span></button>`}if(i){const s=i.kind==="patrol";e+=`<button class="prompt-btn ${t?"secondary":"primary"}" type="button" data-action="kick"><span class="prompt-key">F</span><span class="prompt-text"><b>${s?"KICK THE PATROL":"TAIL KICK"}</b><small>${s?"Stun them · +20 boost":"Send them tumbling · +32 boost"}</small></span></button>`}m.hot&&m.wanted>0&&m.fenceNear?e+='<div class="dock-chip warn">TOO HOT TO HOCK<small>Lose the patrol before Big Tuna will touch it.</small></div>':m.hot&&m.wanted===0&&m.fenceNear&&(e+=`<div class="dock-chip gold">FENCE RING AHEAD<small>Roll in to sell ${m.hotName} for ${wt(m.hotValue)}.</small></div>`),!e&&n==="hints"&&(e+='<span class="dock-hint"><kbd>W</kbd> PEDAL</span><span class="dock-hint"><kbd>A</kbd><kbd>D</kbd> STEER</span><span class="dock-hint"><kbd>SPACE</kbd> BOOST</span>'),X.promptDock.innerHTML=e}function zv(){let n="hidden";if(m.mode==="playing"){const e=[],t=m.targetSnatch,i=m.targetKick;t&&e.push(`s:${t.actor.id}:${t.loose?1:0}:${m.hot?m.hotValue:0}:${t.actor.def.bike}`),i&&e.push(`k:${i.kind}:${i.actor.id}`),(m.fenceNear||m.fenceIn)&&e.push(`f:${m.hot?1:0}:${m.wanted>0?1:0}:${m.fenceIn?1:0}:${m.hotName}:${m.hotValue}`),e.length===0&&!m.player.hasMoved&&m.hintsTimer>0&&e.push("hints"),n=e.join("|")||"none"}n!==m.promptsSig&&(m.promptsSig=n,Bv(n))}function Gv(){X.worldTags.innerHTML="";const n=(e,t)=>{const i=document.createElement("div");return i.className=`wtag ${e}`,t&&(i.dataset.tier=t),i.innerHTML='<div class="wtag-bubble"><div class="wtag-top"><span class="wtag-name"></span><span class="wtag-value"></span></div><div class="wtag-sub"></div></div><div class="wtag-tip"></div>',X.worldTags.appendChild(i),{el:i,key:"",refs:{name:i.querySelector(".wtag-name"),value:i.querySelector(".wtag-value"),sub:i.querySelector(".wtag-sub")}}};for(const e of m.rivals)e.tag=n("rival",qt[e.def.bike].tier);for(const e of m.patrols)e.tag=n("patrol","patrol");m.fenceTag=n("fence","gold")}function Vv(n,e,t,i,s){const o=`${e}|${t}|${i}|${s}`;n.key!==o&&(n.key=o,n.el.className=e,n.refs.name.textContent=t,n.refs.value.textContent=i,n.refs.sub.textContent=s)}const Hv={x:0,y:0};function oo(n,e,t,i){const s=n-et.position.x,o=e-et.position.y,a=t-et.position.z;return s*va.x+o*va.y+a*va.z<.7||(io.set(n,e,t).project(et),io.z<-1||io.z>1)?!1:(i.x=(io.x*.5+.5)*m.viewW,i.y=(-io.y*.5+.5)*m.viewH,i.x>-130&&i.x<m.viewW+130&&i.y>-70&&i.y<m.viewH+100)}function Wv(){if(m.mode==="paused"||!m.player)return;et.getWorldDirection(va);const n=m.player.root.position.x,e=m.player.root.position.z,t=m.touch?48:82,i=Hv,s=[],o=new Map,a=(h,d,v,_,g,p,w,x)=>{s.push({tag:h,cls:d,name:v,value:_,sub:g,x:i.x,y:i.y,dist:p,priority:w,w:x})};for(const h of m.rivals){const d=h.tag;if(!d)continue;const v=Math.hypot(h.root.position.x-n,h.root.position.z-e),_=qt[h.def.bike];if(h.barkTimer>0&&h.state!=="riding"&&v<t+10)oo(h.root.position.x,h.root.position.y+4.95,h.root.position.z,i)&&a(d,"wtag rival visible barking",h.barkText,"","",v,0,Math.min(206,Math.max(120,h.barkText.length*6.6+26)));else if(h.state==="riding"&&v<t){if(oo(h.root.position.x,h.root.position.y+4.95,h.root.position.z,i)){let g="wtag rival visible";const p=m.targetSnatch&&m.targetSnatch.actor===h||m.targetKick&&m.targetKick.actor===h;p&&(g+=" ready"),v>t*.76&&(g+=" dim");const w=Li[_.tier]||Li.standard,x=h.def.name.toUpperCase(),y=wt(_.value);a(d,g,x,y,`${_.name.toUpperCase()} · ${w.label}`,v,p?0:1,Math.min(196,Math.max(118,x.length*6.9+y.length*7.1+22)))}}else if(h.state==="loose"&&v<t&&oo(h.root.position.x,h.root.position.y+3.45,h.root.position.z,i)){let g="wtag rival visible";const p=m.targetSnatch&&m.targetSnatch.actor===h;p&&(g+=" ready"),a(d,g,"RIDERLESS",wt(_.value),`${_.name.toUpperCase()} · TAP E TO GRAB`,v,p?0:1,166)}}for(const h of m.patrols){const d=h.tag;if(!d)continue;const v=Math.hypot(h.root.position.x-n,h.root.position.z-e),_=m.touch?62:90;if(v<_&&(m.wanted>0||h.state==="stunned"||v<24)&&oo(h.root.position.x,h.root.position.y+5,h.root.position.z,i)){let p="wtag patrol visible";h.state==="stunned"&&(p+=" stunned");const w=m.targetKick&&m.targetKick.kind==="patrol"&&m.targetKick.actor===h;if(w&&(p+=" ready"),h.barkTimer>0&&h.barkText)p+=" barking",a(d,p,h.barkText,"","",v,w?0:1,Math.min(206,Math.max(112,h.barkText.length*6.7+24)));else{const x=h.state==="chase"?h.sees?"ON YOUR TAIL":"HUNTING":h.state==="search"?"SEARCHING":h.state==="stunned"?"DAZED — NICE KICK":"ON PATROL";a(d,p,"BAY PATROL","",x,v,w?0:1,122)}}}const r=m.fenceTag;if(r&&(m.hot||m.wanted>0||m.fenceDist<34||m.fenceBarkTimer>0)&&oo(Dt.fence.x,10.35,Dt.fence.z,i))if(m.fenceBarkTimer>0&&m.fenceBarkText){const d=`BIG TUNA: “${m.fenceBarkText}”`;a(r,"wtag fence visible barking",d,"","",m.fenceDist,2,Math.min(246,Math.max(140,d.length*6.2+24)))}else{const d=m.wanted>0?"TOO HOT — LOSE THE PATROL":m.hot?`SELL ${m.hotName.toUpperCase()} · ${wt(m.hotValue)}`:"BRING SOMETHING HOT";a(r,"wtag fence visible","BIG TUNA’S FENCE",`${Math.round(m.fenceDist)}m`,d,m.fenceDist,2,168)}s.sort((h,d)=>h.priority-d.priority||h.dist-d.dist);const l=[],c=(h,d=6)=>{if(!h)return;const v=getComputedStyle(h);if(v.display==="none"||v.visibility==="hidden"||v.opacity==="0")return;const _=h.getBoundingClientRect();_.width<2||_.height<2||l.push({x1:_.left-d,x2:_.right+d,y1:_.top-d,y2:_.bottom+d})};for(const h of[X.brandCard,X.objectiveCard,X.bankCard,X.rideCard,X.mapCard])c(h,7);if(X.promptDock&&X.promptDock.children.length&&c(X.promptDock,6),X.toasts)for(const h of X.toasts.children)c(h,6);const u=6;for(const h of s){const d=h.tag===r?54:48;let v=h.y;for(let _=0;_<5;_++){const g=h.x-h.w/2-5,p=h.x+h.w/2+5,w=v-d,x=v+3;if(w<u)break;if(!l.some(C=>!(p<C.x1||g>C.x2||x<C.y1||w>C.y2))){l.push({x1:g,x2:p,y1:w,y2:x}),o.set(h.tag,{x:h.x,y:v,cls:h.cls,name:h.name,value:h.value,sub:h.sub});break}v-=d}}const f=(h,d)=>{const v=o.get(h);v?(Vv(h,v.cls,v.name,v.value,v.sub),h.el.style.transform=`translate3d(${v.x.toFixed(1)}px, ${v.y.toFixed(1)}px, 0) translate(-50%, -100%)`):h.el.className!==d&&(h.el.className=d,h.key="")};for(const h of m.rivals)h.tag&&f(h.tag,"wtag rival");for(const h of m.patrols)h.tag&&f(h.tag,"wtag patrol");r&&f(r,"wtag fence")}function Xv(n,e,t,i){const s=n-t,o=e-t,a=Math.hypot(s,o);if(a<=i)return{x:n,y:e};const r=i/a;return{x:t+s*r,y:t+o*r}}function Yv(n){const e=m.player;if(!e||!Dt)return;m.miniCtx||(m.miniCtx=X.minimap.getContext("2d"));const t=m.miniCtx,i=220,s=i/2;t.setTransform(2,0,0,2,0,0),t.clearRect(0,0,i,i),t.save(),t.beginPath(),t.arc(s,s,s-1,0,pn*2),t.clip();const o=t.createLinearGradient(0,0,i,i);o.addColorStop(0,"#1ca9c2"),o.addColorStop(1,"#0b6c98"),t.fillStyle=o,t.fillRect(0,0,i,i);const a=e.root.position.x,r=e.root.position.z,l=e.yaw,c=Math.cos(l),u=Math.sin(l),f=66,h=(s-7)/f;t.save(),t.translate(s,s),t.rotate(l+pn),t.scale(h,h),t.translate(-a,-r),t.fillStyle="#193950",t.fillRect(-240,-13.2,480,170),t.fillStyle="#e7c98e",t.fillRect(-240,-35.4,480,22.2),t.fillStyle="#cfb07a",t.fillRect(-240,-34.6,480,3.1),t.strokeStyle="rgba(255,246,224,.88)",t.lineWidth=.75,t.beginPath(),t.moveTo(-240,-35.4),t.lineTo(240,-35.4),t.stroke(),t.fillStyle="#bd865f",t.fillRect(-240,-13.2,480,2.95),t.fillStyle="#e27a62",t.fillRect(-240,-10.25,480,3.55),t.fillStyle="#f3e3c3",t.fillRect(-240,-6.7,480,14.4);for(const _ of on)t.fillRect(_-5.15,7.7,10.3,74.3);t.fillRect(-240,74,480,8),t.fillStyle="rgba(213,161,57,.92)",t.fillRect(-230,.15,460,.55),t.fillRect(-230,77.65,460,48/100),t.fillStyle="#244b64",t.strokeStyle="#4b7892",t.lineWidth=.55;for(const _ of Dt.buildingSpecs){const g=_.x-_.w/2,p=_.z-_.d/2;t.fillRect(g,p,_.w,_.d),t.strokeRect(g,p,_.w,_.d)}t.fillStyle="#dfb860",t.fillRect(an.alleyMinX,12.8,an.alleyMaxX-an.alleyMinX,12.9),t.fillStyle="#d69b64",t.fillRect(ft.x-ft.halfW,ft.endZ,ft.halfW*2,ft.startZ-ft.endZ),t.strokeStyle="rgba(51,73,86,.6)",t.lineWidth=.7,t.beginPath(),t.moveTo(ft.x,ft.endZ),t.lineTo(ft.x,ft.startZ),t.stroke(),t.strokeStyle="#ffe17a",t.lineWidth=1.15,t.beginPath(),t.arc(ft.x,ft.ferrisZ,4.8,0,pn*2),t.stroke(),t.restore();const d=(_,g)=>{const p=_-a,w=g-r;return{x:s+h*(-c*p+u*w),y:s+h*(-u*p-c*w)}},v=(_,g=8)=>Math.hypot(_.x-s,_.y-s)<s-g;if(m.hot||m.wanted>0||m.fenceDist<96){const _=d(Dt.fence.x,Dt.fence.z),g=Xv(_.x,_.y,s,s-11),p=1+Math.sin(n*4)*.08;t.save(),t.globalAlpha=m.hot?1:.8,t.beginPath(),t.arc(g.x,g.y,8.6*p,0,pn*2),t.fillStyle="#153048",t.fill(),t.lineWidth=2.2,t.strokeStyle="#ffd45a",t.stroke(),t.fillStyle="#ffd45a",t.font='700 11px "Bungee", "Arial Black", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("$",g.x,g.y+.8),t.restore()}for(const _ of m.rivals){if(_.state!=="riding"&&_.state!=="loose"||Math.hypot(_.root.position.x-a,_.root.position.z-r)>f*1.02)continue;const p=d(_.root.position.x,_.root.position.z);if(!v(p,8))continue;const w=qt[_.def.bike],x=(Li[w.tier]||Li.standard).color,y=w.tier==="gold"?4.2:w.tier==="premium"?3.6:w.tier==="sport"?3.2:3;_.state==="loose"?(t.beginPath(),t.arc(p.x,p.y,y+.2,0,pn*2),t.fillStyle="#102940",t.fill(),t.lineWidth=1.8,t.strokeStyle=x,t.stroke()):(t.beginPath(),t.arc(p.x,p.y,y,0,pn*2),t.fillStyle=x,t.fill(),t.lineWidth=1.8,t.strokeStyle="#102940",t.stroke(),w.tier==="gold"&&(t.beginPath(),t.arc(p.x,p.y,y+2.2+Math.sin(n*4.5)*.7,0,pn*2),t.strokeStyle="rgba(255,225,122,.9)",t.lineWidth=1.2,t.stroke())),m.targetSnatch&&m.targetSnatch.actor===_&&(t.beginPath(),t.arc(p.x,p.y,y+3.4+Math.sin(n*6)*.6,0,pn*2),t.strokeStyle="#fff4de",t.lineWidth=1.4,t.stroke())}for(const _ of m.patrols){if(Math.hypot(_.root.position.x-a,_.root.position.z-r)>f*1.05)continue;const p=d(_.root.position.x,_.root.position.z);if(!v(p,7))continue;if(m.wanted<=0){t.beginPath(),t.arc(p.x,p.y,2.6,0,pn*2),t.fillStyle="#a8d0e2",t.fill(),t.lineWidth=1.4,t.strokeStyle="#12324a",t.stroke();continue}const w=_.state==="stunned"?"#ffd85e":Math.floor(n*6+_.seed)%2===0?"#ff5b60":"#5f96ff";t.beginPath(),t.arc(p.x,p.y,4.3,0,pn*2),t.fillStyle=w,t.fill(),t.lineWidth=1.8,t.strokeStyle="#fff1dc",t.stroke(),_.state==="chase"&&(t.beginPath(),t.arc(p.x,p.y,7.1+Math.sin(n*8)*1,0,pn*2),t.strokeStyle=w,t.lineWidth=1.25,t.stroke())}t.save(),t.translate(s,s),t.beginPath(),t.moveTo(0,-9.2),t.lineTo(6.8,6.5),t.lineTo(0,3.4),t.lineTo(-6.8,6.5),t.closePath(),t.fillStyle="#fff4de",t.fill(),t.lineWidth=2.4,t.strokeStyle="#102940",t.lineJoin="round",t.stroke(),t.beginPath(),t.moveTo(0,-9.2),t.lineTo(0,3.4),t.lineTo(-2.7,2.2),t.lineTo(-4.2,5.3),t.closePath(),t.fillStyle="#ffd45a",t.fill(),t.restore(),t.restore(),X.mapNorth&&(X.mapNorth.style.left=`${50+Math.sin(l)*41}%`,X.mapNorth.style.top=`${50-Math.cos(l)*41}%`,X.mapNorth.style.transform="translate(-50%, -50%)")}function bl(n){if(!m.player||(Yv(m.time),Wv(),m.mode==="paused"))return;const e=m.player;qt[e.bikeId].stats;const t=m.ui,i=Math.round(Math.abs(e.speed)*3.6);i!==t.speed&&(X.speedValue.textContent=String(i),t.speed=i);const s=tn(e.boost/100,0,1),o=Math.round(s*gl);if(o!==t.boostCount){for(let p=0;p<gl;p++)ah[p].classList.toggle("on",p<o);X.boostBar.setAttribute("aria-valuenow",String(Math.round(s*100))),t.boostCount=o}X.boostRow.classList.toggle("low",s<=.24),X.boostRow.classList.toggle("high",s>.68);const a=Math.round(s*100);a!==t.boostPct&&(X.boostPct.textContent=`${a}%`,t.boostPct=a);const r=Math.floor(m.shiftBank);if(r!==t.bank){const p=t.bank;X.bankValue.textContent=wt(r),p>=0&&r>p&&(X.bankValue.classList.remove("bump"),X.bankValue.offsetWidth,X.bankValue.classList.add("bump")),t.bank=r}const l=Math.floor(Math.max(m.career.bestShift,m.shiftBank));l!==t.best&&(X.bestValue.textContent=wt(l),t.best=l);const c=wo(m.shiftBank).name;c!==t.rank&&(X.bankRank.textContent=c,t.rank=c);const u=Math.round(tn(m.shiftBank/ga,0,1)*100);u!==t.goal&&(X.goalFill.style.width=`${u}%`,t.goal=u);const f=m.shiftBank>=ga?`COAST KING · ${wt(m.shiftBank)}`:`${wt(m.shiftBank)} / ${wt(ga)}`;f!==t.goalLabel&&(X.goalLabel.textContent=f,t.goalLabel=f);const h=m.mode==="playing"?m.wanted:0;if(h!==t.heat){const p=X.heatStars.children;for(let w=0;w<p.length;w++)p[w].classList.toggle("active",w<h);X.brandCard.classList.toggle("wanted",h>0),X.mapCard.classList.toggle("wanted",h>0),t.heat=h}let d="LOW PROFILE",v=0;if(h>0)if(m.spotted)d=m.touch?"SPOTTED!":"SPOTTED — BREAK AWAY";else{const p=Math.max(0,m.evadeNeed-m.evadeTimer).toFixed(1);d=m.touch?`HIDDEN · ${p}s`:`PATROL BLIND · ${p}s`,v=tn(m.evadeTimer/m.evadeNeed,0,1)}d!==t.heatStatus&&(X.heatStatus.textContent=d,t.heatStatus=d);const _=Math.round(v*100);_!==t.evade&&(X.evadeFill.style.width=`${_}%`,t.evade=_),X.mapCard.classList.toggle("hot",m.hot),X.app.classList.toggle("is-wanted",m.mode==="playing"&&m.wanted>0),X.app.classList.toggle("is-boosting",m.mode==="playing"&&e.boosting);const g=m.mode==="playing"&&m.wanted>0&&m.bustMeter>.015;if(g!==t.bustShow&&(X.bustWarning.classList.toggle("show",g),t.bustShow=g),g){const p=Math.round(tn(m.bustMeter,0,1)*100);p!==t.bust&&(X.bustFill.style.width=`${p}%`,t.bust=p)}else t.bust!==0&&(t.bust=0,X.bustFill.style.width="0%");Fv(),zv(),X.touchSnatch.classList.toggle("ready",m.mode==="playing"&&!!m.targetSnatch),X.touchKick.classList.toggle("ready",m.mode==="playing"&&!!m.targetKick)}function xh(n){const e=m.player;n?m.shiftNumber=1:(m.shiftFinalized||mh(),m.shiftNumber++),Fe.setPaused(!1),Fe.setChase(0),Fe.setMode("cruise"),m.mode="playing",X.pauseScreen.classList.remove("open"),X.bustedScreen.classList.remove("open"),X.pauseScreen.setAttribute("aria-hidden","true"),X.bustedScreen.setAttribute("aria-hidden","true");try{document.activeElement&&document.activeElement!==document.body&&document.activeElement.blur()}catch{}for(Ta(),X.app.scrollTo&&X.app.scrollTo(0,0),X.app.scrollTop=0,X.app.scrollLeft=0,document.scrollingElement&&(document.scrollingElement.scrollTop=0,document.scrollingElement.scrollLeft=0),vt.clear(),ks.clear(),m.wanted=0,m.wantedPeak=0,m.spotted=!1,m.evadeTimer=0,m.bustMeter=0,m.bustCop=null,m.targetSnatch=null,m.targetKick=null,m.hot=!1,m.hotBikeId=null,m.hotName="",m.hotValue=0,m.shiftBank=0,m.shiftLifted=0,m.shiftKicks=0,m.shiftDistance=0,m.shiftDeliveries=0,m.shiftEscapes=0,m.shiftBestDelivered=0,m.shiftFinalized=!1,m.shiftStartBest=m.career.bestShift,m.newBestFlag=!1,m.fenceDist=999,m.fenceIn=!1,m.fenceNear=!1,m.fenceCooldown=1.2,m.fenceNagCooldown=0,m.fenceBarkText="",m.fenceBarkTimer=0,m.camYaw=xn.yaw,m.camSnap=!0,m.shake=0,m.hitStop=0,m.slowmo=0,m.orbitAngle=0,m.bustedInfo=null,m.bustedCop=null,m.kickToastCooldown=0,m.hintsTimer=9,m.wallNag=0,m.snatchNag=0,m.boostEmptyNag=0,m.lastKickToastAt=-10,m.sirenLevel=0,m.promptsSig="__reset__",m.objectiveSig="__reset__",m.objectiveEyebrow="",X.promptDock.innerHTML="";X.toasts.firstChild;)X.toasts.removeChild(X.toasts.firstChild);m.toasts.length=0,X.bustWarning.classList.remove("show"),X.bustFill.style.width="0%",m.ui.speed=-1,m.ui.boostCount=-1,m.ui.boostPct=-1,m.ui.bank=-1,m.ui.best=-1,m.ui.rank="",m.ui.heat=-1,m.ui.heatStatus="",m.ui.evade=-1,m.ui.goal=-1,m.ui.goalLabel="",m.ui.bust=0,m.ui.bustShow=!1,m.ui.rideKey="",m.ui.radioTrack="";const t=hn(xn.x,xn.z);e.root.position.set(xn.x,t,xn.z),e.yaw=xn.yaw,e.speed=3.8,e.steer=0,e.roll=0,e.boost=100,e.boosting=!1,e.kickTime=0,e.kickCooldown=0,e.hitCooldown=0,e.shoreCooldown=0,e.boundaryCooldown=0,e.cadence=0,e.cadenceDelta=0,e.mouthT=0,e.pedaling=!1,e.hasMoved=!1,e.bellPlayed=!1,e.groundY=t,e.distance=0,e.surface="road",e.root.position.y=t,e.root.rotation.set(0,e.yaw,0),jl("sunny",{silent:!0}),ic(!1);for(const i of m.rivals)i.barkText="",i.barkTimer=0,i.barkIdx=0,dv(i);for(const i of m.patrols)i.barkText="",i.barkTimer=0,i.barkIdx=0,vv(i);bn.keys.clear(),Ql(),m.camYaw=e.yaw,m.camSnap=!0,m.camPos.set(xn.x+7,t+4,xn.z-2.5),m.camLook.set(xn.x-3,t+2.2,xn.z),et.fov=vh(et.aspect),et.updateProjectionMatrix(),wl(.016),fi(),bl(),m.lastNow=performance.now(),n?Uf("VICE BAY · 2:42 PM · 86°F","MARIGOLD MILE","Sun's out. Beaks out."):(Uf(`SHIFT ${m.shiftNumber} · VICE BAY`,"MARIGOLD MILE","Same coast. Bigger haul."),rn({eyebrow:`SHIFT ${m.shiftNumber} · FRESH START`,title:"Fresh loaner. Fresh victims.",sub:"The coast reset. Your reputation didn’t.",tone:"cool",mark:"↻"}),Fe.sfx("start"))}function wh(n){if(requestAnimationFrame(wh),!m.ready)return;const e=m.lastNow?Math.min(.05,Math.max(5e-4,(n-m.lastNow)/1e3)):.016;if(m.lastNow=n,m.mode!=="paused"){if(m.mode==="playing"){let t=e;m.hitStop>0&&(m.hitStop-=e,t=e*.08),m.slowmo>0&&(m.slowmo-=e,t*=.36),m.time+=t,Mv(t),Pf(t),Rv(t),Lv(t),m.mode==="playing"&&(Nv(),bv()),ks.update(t,m.time,Dt.groundHeight),vt.update(t,m.time,et),Dt.update(t,m.time,et,m.player.root.position),Nf(t),Uv(t),wl(e),bl();const i=m.mode==="playing"&&m.wanted>0?m.spotted?1:.42:0;if(Math.abs(i-m.sirenLevel)>.03&&(m.sirenLevel=i,Fe.setChase(i)),m.perf.acc+=e,m.perf.frames++,m.perf.acc>=4.5){const s=m.perf.frames/m.perf.acc;m.perf.acc=0,m.perf.frames=0,!m.perf.adjusted&&s<25&&Gt.getPixelRatio()>1.05&&(Gt.setPixelRatio(1),Gt.setSize(m.viewW,m.viewH,!1),m.perf.adjusted=!0)}}else if(m.mode==="busted"){const t=e*.5;m.time+=t,Pf(t),ks.update(t,m.time,Dt.groundHeight),vt.update(t,m.time,et),Dt.update(t,m.time,et,m.player.root.position),Nf(t),xl(),wl(e),bl()}Gt.render(An,et)}}function ic(n=!1){const e=m.player;if(!e||!e.bike)return;const t=qt[e.bikeId],i=Li[t.tier]||Li.starter;X.rideName.textContent=t.name,X.rideName.title=t.name;let s;m.hot?s=`HOT RIDE · ${i.label}`:t.tier==="loaner"?s="BIG TUNA’S LOANER · CLEAN":s="HOME BIKE · CLEAN",X.rideKicker.textContent=s;let o;m.hot?o=`HOT ${wt(m.hotValue)}`:t.tier==="loaner"?o="LOANER":o="STARTER",X.ridePill.textContent=o,X.ridePill.classList.toggle("hot",m.hot),X.ridePill.classList.toggle("gold",m.hot&&m.hotValue>=3500),n&&(X.rideCard.classList.remove("swap"),X.rideCard.offsetWidth,X.rideCard.classList.add("swap"))}function qv(){try{return window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&!window.matchMedia("(any-pointer: fine)").matches}catch{return!1}}function Zv(){return ba.get("touch")==="1"?!0:ba.get("touch")==="0"?!1:m.settings.touchMode==="on"?!0:m.settings.touchMode==="off"?!1:qv()}function Ml(){const n=Zv();m.touch=n,document.body.classList.toggle("touch-mode",n),X.touchControls.setAttribute("aria-hidden",String(!n)),_h(),m.ready&&po()}function $v(){document.querySelectorAll("#touchControls [data-hold]").forEach(n=>{const e=n.dataset.hold,t=s=>{if(!(s.pointerType==="mouse"&&s.button!==0)&&(s.preventDefault(),Qt(),!(n._pid!==void 0&&n._pid!==null))){n._pid=s.pointerId;try{n.setPointerCapture(s.pointerId)}catch{}bn.touch[e]=!0,n.classList.add("active")}},i=s=>{n._pid===void 0||n._pid===null||s&&s.pointerId!==void 0&&s.pointerId!==n._pid||(n._pid=null,bn.touch[e]=!1,n.classList.remove("active"))};n.addEventListener("pointerdown",t),n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i),n.addEventListener("contextmenu",s=>s.preventDefault())}),document.querySelectorAll("#touchControls [data-action]").forEach(n=>{const e=n.dataset.action;n.addEventListener("pointerdown",t=>{t.pointerType==="mouse"&&t.button!==0||(t.preventDefault(),Qt(),e==="snatch"?ec():e==="kick"&&tc())}),n.addEventListener("click",t=>t.preventDefault()),n.addEventListener("contextmenu",t=>t.preventDefault())})}function Kv(){X.pauseBtn.addEventListener("click",n=>{n.preventDefault(),Qt(),Ss()}),X.resumeBtn.addEventListener("click",n=>{n.preventDefault(),Qt(),Fe.sfx("ui"),Ss()}),X.resumeX.addEventListener("click",n=>{n.preventDefault(),Qt(),Fe.sfx("ui"),Ss()}),X.restartBtn.addEventListener("click",n=>{n.preventDefault(),yl()}),X.againBtn.addEventListener("click",n=>{n.preventDefault(),yl()}),X.radioChip.addEventListener("click",n=>{if(n.preventDefault(),performance.now()<m.audioFreshUntil){m.settings.muted&&(m.settings.muted=!1,Fe.setMuted(!1),Mi(),Os(),fi());return}Qt(),kf()}),X.muteToggle.addEventListener("click",()=>{Qt(),kf()}),X.musicSlider.addEventListener("input",()=>{m.settings.music=tn(Number(X.musicSlider.value)/100,0,1),Fe.setVolumes(m.settings.music,m.settings.sfx),X.musicOut.textContent=`${Math.round(m.settings.music*100)}%`,Qt(),Mi()}),X.sfxSlider.addEventListener("input",()=>{m.settings.sfx=tn(Number(X.sfxSlider.value)/100,0,1),Fe.setVolumes(m.settings.music,m.settings.sfx),X.sfxOut.textContent=`${Math.round(m.settings.sfx*100)}%`,Qt(),Mi()}),X.touchToggle.addEventListener("click",()=>{const n=["auto","on","off"],e=n.indexOf(m.settings.touchMode);m.settings.touchMode=n[(e+1)%n.length],Ml(),Os(),Mi(),Fe.sfx("ui")}),X.promptDock.addEventListener("click",n=>{const e=n.target.closest("[data-action]");e&&(n.preventDefault(),Qt(),e.dataset.action==="snatch"?ec():e.dataset.action==="kick"&&tc())}),window.addEventListener("keydown",xv),window.addEventListener("keyup",wv),window.addEventListener("blur",()=>{bn.keys.clear()}),document.addEventListener("visibilitychange",()=>{document.hidden&&m.mode==="playing"&&m.ready&&Ss()}),window.addEventListener("pointerdown",()=>{m.ready&&Qt()},{passive:!0}),$v(),window.addEventListener("touchstart",()=>{ba.get("touch")!=="0"&&!document.body.classList.contains("touch-mode")&&m.settings.touchMode!=="off"&&(m.settings.touchMode="on",Ml(),Mi())},{passive:!0}),window.addEventListener("resize",()=>{m.ready&&po()}),window.addEventListener("orientationchange",()=>setTimeout(()=>m.ready&&po(),160)),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>{m.ready&&!m.touch&&po()}),X["game-canvas"].addEventListener("contextmenu",n=>n.preventDefault())}async function Jv(){Kv(),Ml();try{const n=Promise.all([document.fonts.load('400 64px "Bungee"'),document.fonts.load('400 64px "Lilita One"'),document.fonts.load('700 24px "Outfit Variable"')]).catch(()=>{});await Promise.race([n,new Promise(e=>setTimeout(e,2200))]),await Promise.race([document.fonts.ready.catch(()=>{}),new Promise(e=>setTimeout(e,900))]),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),X.loadingCopy&&(X.loadingCopy.textContent="BUILDING MARIGOLD MILE…"),lv(),cv(),m.ready=!0,xh(!0),X.loadingScreen.classList.add("hidden"),m.lastNow=performance.now(),requestAnimationFrame(wh),setTimeout(()=>{m.mode==="playing"&&m.toasts.length===0&&!m.touch&&rn({eyebrow:"SHIFT 1 · MARIGOLD MILE",title:"Babs is 19 m ahead — go say hi",sub:"Hold W to pedal. Pull alongside, then E to snatch or F to kick.",tone:"cool",mark:"◆",duration:4200})},1e3)}catch(n){console.error(n),X.loadingCopy&&(X.loadingCopy.textContent="THE COAST REFUSED TO LOAD — WebGL may be unavailable in this browser.")}}window.__PV={rigTree(n="player",e=0){const t=n==="player"?m.player.root:n==="rival"?m.rivals[e].root:m.patrols[e].root,i=(s,o=0)=>({m:s.children.filter(a=>a.isMesh).length,g:s.children.filter(a=>a.isGroup&&o<3).map(a=>i(a,o+1))});return i(t)},rigDetail(n="player",e=0){const t=n==="player"?m.player.root:n==="rival"?m.rivals[e].root:m.patrols[e].root,i=[],s=(o,a,r)=>{if(!(r>3))for(const l of o.children)if(l.isMesh){const c=l.material;i.push(`${a}:${l.type}:${c?.type}:${c?.color?.getHexString?.()||"-"}:${c?.roughness??c?.rough??"-"}:${c?.metalness??c?.metal??"-"}:${c?.map?"map":""}:${c?.vertexColors?"vc":""}:${c?.emissive?.getHex()?"em":""}:${l.castShadow?"cast":""}`)}else l.isGroup&&s(l,a+"/"+l.children.length,r+1)};return s(t,n,0),i},getPerf(){const n=e=>{let t=0,i=0;return e.traverse(s=>{s.isMesh&&(t++,s.castShadow&&i++)}),{meshes:t,cast:i}};return{calls:Gt.info.render.calls,triangles:Gt.info.render.triangles,geometries:Gt.info.memory.geometries,textures:Gt.info.memory.textures,pixelRatio:Gt.getPixelRatio(),shadowMap:Gt.shadowMap.enabled,view:[m.viewW,m.viewH],scene:m.sceneCounts,rigs:{player:n(m.player.root),rivals:m.rivals.map(e=>n(e.root)),patrols:m.patrols.map(e=>n(e.root)),worldRootMeshes:An.children.filter(e=>e.isMesh).length}}},getState(){const n=m.player;return{ready:m.ready,mode:m.mode,time:m.time,player:n?{x:+n.root.position.x.toFixed(2),y:+n.root.position.y.toFixed(2),z:+n.root.position.z.toFixed(2),yaw:+n.yaw.toFixed(3),speed:+n.speed.toFixed(2),steer:+n.steer.toFixed(2),boost:+n.boost.toFixed(1),boosting:n.boosting,bikeId:n.bikeId}:null,wanted:m.wanted,spotted:m.spotted,evadeTimer:+m.evadeTimer.toFixed(2),bustMeter:+m.bustMeter.toFixed(2),hot:m.hot,hotName:m.hotName,hotValue:m.hotValue,fenceBark:m.fenceBarkTimer>0?m.fenceBarkText:"",fence:{dist:+m.fenceDist.toFixed(2),inside:m.fenceIn,near:m.fenceNear,cooldown:+m.fenceCooldown.toFixed(2),nag:+m.fenceNagCooldown.toFixed(2)},shiftBank:m.shiftBank,shiftLifted:m.shiftLifted,shiftKicks:m.shiftKicks,shiftDeliveries:m.shiftDeliveries,targetSnatch:m.targetSnatch?{id:m.targetSnatch.actor.id,kind:m.targetSnatch.kind,loose:m.targetSnatch.loose}:null,targetKick:m.targetKick?{id:m.targetKick.actor.id,kind:m.targetKick.kind}:null,rivals:m.rivals.map(e=>({id:e.id,state:e.state,x:+e.root.position.x.toFixed(1),z:+e.root.position.z.toFixed(1),value:qt[e.def.bike].value,bark:e.barkTimer>0?e.barkText:""})),patrols:m.patrols.map(e=>({id:e.id,state:e.state,sees:e.sees,x:+e.root.position.x.toFixed(1),z:+e.root.position.z.toFixed(1),dist:+(e.distToPlayer||0).toFixed(1)})),career:{...m.career},settings:{...m.settings},camera:et?{x:+et.position.x.toFixed(2),y:+et.position.y.toFixed(2),z:+et.position.z.toFixed(2),fov:+et.fov.toFixed(1),aspect:+et.aspect.toFixed(2)}:null,touch:m.touch,audio:{ctx:Fe.state,mode:Fe.mode,siren:Fe.chaseLevel}}},teleport(n,e,t=null){const i=m.player;i&&(i.root.position.x=n,i.root.position.z=e,i.groundY=hn(n,e),i.root.position.y=i.groundY,typeof t=="number"&&(i.yaw=t),i.speed=0,m.camYaw=i.yaw,m.camSnap=!0)}};Jv();

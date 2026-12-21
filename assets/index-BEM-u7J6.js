(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wl="170",ld=0,Oc=1,cd=2,du=1,pu=2,ci=3,Xn=0,dn=1,rt=2,di=0,es=1,Wn=2,Fc=3,Bc=4,fd=5,$i=100,ud=101,hd=102,dd=103,pd=104,md=200,gd=201,vd=202,_d=203,Xr=204,Yr=205,xd=206,wd=207,bd=208,yd=209,Md=210,Sd=211,Td=212,Ed=213,Ad=214,qr=0,Zr=1,$r=2,zs=3,Kr=4,jr=5,Jr=6,Qr=7,mu=0,Cd=1,Rd=2,Di=0,gu=1,vu=2,_u=3,Xl=4,Pd=5,xu=6,wu=7,bu=300,Gs=301,Vs=302,el=303,tl=304,Xa=306,Hs=1e3,Ji=1001,nl=1002,En=1003,Ld=1004,Wo=1005,Kn=1006,Ja=1007,Qi=1008,vi=1009,yu=1010,Mu=1011,Io=1012,Yl=1013,ns=1014,jn=1015,Jn=1016,ql=1017,Zl=1018,Ws=1020,Su=35902,Tu=1021,Eu=1022,Vn=1023,Au=1024,Cu=1025,ks=1026,Xs=1027,$l=1028,Kl=1029,Ru=1030,jl=1031,Jl=1033,Ta=33776,Ea=33777,Aa=33778,Ca=33779,il=35840,sl=35841,ol=35842,al=35843,rl=36196,ll=37492,cl=37496,fl=37808,ul=37809,hl=37810,dl=37811,pl=37812,ml=37813,gl=37814,vl=37815,_l=37816,xl=37817,wl=37818,bl=37819,yl=37820,Ml=37821,Ra=36492,Sl=36494,Tl=36495,Pu=36283,El=36284,Al=36285,Cl=36286,Id=3200,Dd=3201,Lu=0,Nd=1,Pi="",vn="srgb",Js="srgb-linear",Ya="linear",bt="srgb",us=7680,zc=519,Ud=512,kd=513,Od=514,Iu=515,Fd=516,Bd=517,zd=518,Gd=519,Rl=35044,Gc="300 es",hi=2e3,Ba=2001;class Qs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qa=Math.PI/180,Pl=180/Math.PI;function Ni(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function $t(n,e,t){return Math.max(e,Math.min(t,n))}function Vd(n,e){return(n%e+e)%e}function er(n,e,t){return(1-t)*n+t*e}function $n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Hd={clamp:$t};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*i-a*s+e.x,this.y=o*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,t,i,s,o,a,r,l,c){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,a,r,l,c)}set(e,t,i,s,o,a,r,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=r,u[3]=t,u[4]=o,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,a=i[0],r=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],g=i[8],_=s[0],v=s[3],p=s[6],w=s[1],x=s[4],b=s[7],E=s[2],C=s[5],A=s[8];return o[0]=a*_+r*w+l*E,o[3]=a*v+r*x+l*C,o[6]=a*p+r*b+l*A,o[1]=c*_+u*w+f*E,o[4]=c*v+u*x+f*C,o[7]=c*p+u*b+f*A,o[2]=h*_+d*w+g*E,o[5]=h*v+d*x+g*C,o[8]=h*p+d*b+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*r*c-i*o*u+i*r*l+s*o*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],u=e[8],f=u*a-r*c,h=r*l-u*o,d=c*o-a*l,g=t*f+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(s*c-u*i)*_,e[2]=(r*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*o-r*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*o)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*a+c*r)+a+e,-s*c,s*l,-s*(-c*a+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(tr.makeScale(e,t)),this}rotate(e){return this.premultiply(tr.makeRotation(-e)),this}translate(e,t){return this.premultiply(tr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const tr=new tt;function Du(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wd(){const n=za("canvas");return n.style.display="block",n}const Vc={};function Mo(n){n in Vc||(Vc[n]=!0,console.warn(n))}function Xd(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function Yd(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qd(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ut={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(n.r=pi(n.r),n.g=pi(n.g),n.b=pi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(n.r=Os(n.r),n.g=Os(n.g),n.b=Os(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Pi?Ya:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Hc=[.64,.33,.3,.6,.15,.06],Wc=[.2126,.7152,.0722],Xc=[.3127,.329],Yc=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut.define({[Js]:{primaries:Hc,whitePoint:Xc,transfer:Ya,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:Wc,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:Hc,whitePoint:Xc,transfer:bt,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:Wc,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});let hs;class Zd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hs===void 0&&(hs=za("canvas")),hs.width=e.width,hs.height=e.height;const i=hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=za("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=pi(o[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pi(t[i]/255)*255):t[i]=pi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $d=0;class Nu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(nr(s[a].image)):o.push(nr(s[a]))}else o=nr(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function nr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kd=0;class rn extends Qs{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,i=Ji,s=Ji,o=Kn,a=Qi,r=Vn,l=vi,c=rn.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Ni(),this.name="",this.source=new Nu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=bu;rn.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,i=0,s=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],_=l[2],v=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+v)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,b=(d+1)/2,E=(p+1)/2,C=(u+h)/4,A=(f+_)/4,R=(g+v)/4;return x>b&&x>E?x<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(x),s=C/i,o=A/i):b>E?b<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),i=C/s,o=R/s):E<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(E),i=A/o,s=R/o),this.set(i,s,o,t),this}let w=Math.sqrt((v-g)*(v-g)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(v-g)/w,this.y=(f-_)/w,this.z=(h-u)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jd extends Qs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Nu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends jd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Uu extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jd extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class eo{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,a,r){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3];const h=o[a+0],d=o[a+1],g=o[a+2],_=o[a+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(r===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==h||c!==d||u!==g){let v=1-r;const p=l*h+c*d+u*g+f*_,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const E=Math.sqrt(x),C=Math.atan2(E,p*w);v=Math.sin(v*C)/E,r=Math.sin(r*C)/E}const b=r*w;if(l=l*v+h*b,c=c*v+d*b,u=u*v+g*b,f=f*v+_*b,v===1-r){const E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,o,a){const r=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=o[a],h=o[a+1],d=o[a+2],g=o[a+3];return e[t]=r*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-r*d,e[t+2]=c*g+u*d+r*h-l*f,e[t+3]=u*g-r*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,a=e._order,r=Math.cos,l=Math.sin,c=r(i/2),u=r(s/2),f=r(o/2),h=l(i/2),d=l(s/2),g=l(o/2);switch(a){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],a=t[1],r=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+r+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(o-c)*d,this._z=(a-s)*d}else if(i>r&&i>f){const d=2*Math.sqrt(1+i-r-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(o+c)/d}else if(r>f){const d=2*Math.sqrt(1+r-i-f);this._w=(o-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-r);this._w=(a-s)/d,this._x=(o+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,a=e._w,r=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*r+s*c-o*l,this._y=s*u+a*l+o*r-i*c,this._z=o*u+a*c+i*l-s*r,this._w=a*u-i*r-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,o=this._z,a=this._w;let r=a*e._w+i*e._x+s*e._y+o*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,r),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=o*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,a=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,a=e.y,r=e.z,l=e.w,c=2*(a*s-r*i),u=2*(r*t-o*s),f=2*(o*i-a*t);return this.x=t+l*c+a*f-r*u,this.y=i+l*u+r*c-o*f,this.z=s+l*f+o*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,a=t.x,r=t.y,l=t.z;return this.x=s*l-o*r,this.y=o*a-i*l,this.z=i*r-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ir.copy(this).projectOnVector(e),this.sub(ir)}reflect(e){return this.sub(ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ir=new O,Zc=new eo;class as{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(o,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xo.copy(i.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}const s=e.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),Yo.subVectors(this.max,ao),ds.subVectors(e.a,ao),ps.subVectors(e.b,ao),ms.subVectors(e.c,ao),bi.subVectors(ps,ds),yi.subVectors(ms,ps),zi.subVectors(ds,ms);let t=[0,-bi.z,bi.y,0,-yi.z,yi.y,0,-zi.z,zi.y,bi.z,0,-bi.x,yi.z,0,-yi.x,zi.z,0,-zi.x,-bi.y,bi.x,0,-yi.y,yi.x,0,-zi.y,zi.x,0];return!sr(t,ds,ps,ms,Yo)||(t=[1,0,0,0,1,0,0,0,1],!sr(t,ds,ps,ms,Yo))?!1:(qo.crossVectors(bi,yi),t=[qo.x,qo.y,qo.z],sr(t,ds,ps,ms,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const si=[new O,new O,new O,new O,new O,new O,new O,new O],On=new O,Xo=new as,ds=new O,ps=new O,ms=new O,bi=new O,yi=new O,zi=new O,ao=new O,Yo=new O,qo=new O,Gi=new O;function sr(n,e,t,i,s){for(let o=0,a=n.length-3;o<=a;o+=3){Gi.fromArray(n,o);const r=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>r)return!1}return!0}const Qd=new as,ro=new O,or=new O;class to{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Qd.setFromPoints(e).getCenter(i);let s=0;for(let o=0,a=e.length;o<a;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);const t=ro.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(or.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(or)),this.expandByPoint(ro.copy(e.center).sub(or))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const oi=new O,ar=new O,Zo=new O,Mi=new O,rr=new O,$o=new O,lr=new O;class ku{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ar.copy(e).add(t).multiplyScalar(.5),Zo.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(ar);const o=e.distanceTo(t)*.5,a=-this.direction.dot(Zo),r=Mi.dot(this.direction),l=-Mi.dot(Zo),c=Mi.lengthSq(),u=Math.abs(1-a*a);let f,h,d,g;if(u>0)if(f=a*l-r,h=a*r-l,g=o*u,f>=0)if(h>=-g)if(h<=g){const _=1/u;f*=_,h*=_,d=f*(f+a*h+2*r)+h*(a*f+h+2*l)+c}else h=o,f=Math.max(0,-(a*h+r)),d=-f*f+h*(h+2*l)+c;else h=-o,f=Math.max(0,-(a*h+r)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-a*o+r)),h=f>0?-o:Math.min(Math.max(-o,-l),o),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-o,-l),o),d=h*(h+2*l)+c):(f=Math.max(0,-(a*o+r)),h=f>0?o:Math.min(Math.max(-o,-l),o),d=-f*f+h*(h+2*l)+c);else h=a>0?-o:o,f=Math.max(0,-(a*h+r)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ar).addScaledVector(Zo,h),d}intersectSphere(e,t){oi.subVectors(e.center,this.origin);const i=oi.dot(this.direction),s=oi.dot(oi)-i*i,o=e.radius*e.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=i-a,l=i+a;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,a,r,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(o=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(o=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),f>=0?(r=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(r=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,i,s,o){rr.subVectors(t,e),$o.subVectors(i,e),lr.crossVectors(rr,$o);let a=this.direction.dot(lr),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Mi.subVectors(this.origin,e);const l=r*this.direction.dot($o.crossVectors(Mi,$o));if(l<0)return null;const c=r*this.direction.dot(rr.cross(Mi));if(c<0||l+c>a)return null;const u=-r*Mi.dot(lr);return u<0?null:this.at(u/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,i,s,o,a,r,l,c,u,f,h,d,g,_,v){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,a,r,l,c,u,f,h,d,g,_,v)}set(e,t,i,s,o,a,r,l,c,u,f,h,d,g,_,v){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=_,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),o=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,a=Math.cos(i),r=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const h=a*u,d=a*f,g=r*u,_=r*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-_*c,t[9]=-r*l,t[2]=_-h*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,g=c*u,_=c*f;t[0]=h+_*r,t[4]=g*r-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-r,t[2]=d*r-g,t[6]=_+h*r,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,g=c*u,_=c*f;t[0]=h-_*r,t[4]=-a*f,t[8]=g+d*r,t[1]=d+g*r,t[5]=a*u,t[9]=_-h*r,t[2]=-a*c,t[6]=r,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,d=a*f,g=r*u,_=r*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-g,t[2]=-c,t[6]=r*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,d=a*c,g=r*l,_=r*c;t[0]=l*u,t[4]=_-h*f,t[8]=g*f+d,t[1]=f,t[5]=a*u,t[9]=-r*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-_*f}else if(e.order==="XZY"){const h=a*l,d=a*c,g=r*l,_=r*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=a*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=r*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(e0,e,t0)}lookAt(e,t,i){const s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Si.crossVectors(i,wn),Si.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Si.crossVectors(i,wn)),Si.normalize(),Ko.crossVectors(wn,Si),s[0]=Si.x,s[4]=Ko.x,s[8]=wn.x,s[1]=Si.y,s[5]=Ko.y,s[9]=wn.y,s[2]=Si.z,s[6]=Ko.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,a=i[0],r=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],g=i[2],_=i[6],v=i[10],p=i[14],w=i[3],x=i[7],b=i[11],E=i[15],C=s[0],A=s[4],R=s[8],M=s[12],y=s[1],L=s[5],B=s[9],F=s[13],$=s[2],ee=s[6],ie=s[10],le=s[14],Q=s[3],me=s[7],xe=s[11],Ce=s[15];return o[0]=a*C+r*y+l*$+c*Q,o[4]=a*A+r*L+l*ee+c*me,o[8]=a*R+r*B+l*ie+c*xe,o[12]=a*M+r*F+l*le+c*Ce,o[1]=u*C+f*y+h*$+d*Q,o[5]=u*A+f*L+h*ee+d*me,o[9]=u*R+f*B+h*ie+d*xe,o[13]=u*M+f*F+h*le+d*Ce,o[2]=g*C+_*y+v*$+p*Q,o[6]=g*A+_*L+v*ee+p*me,o[10]=g*R+_*B+v*ie+p*xe,o[14]=g*M+_*F+v*le+p*Ce,o[3]=w*C+x*y+b*$+E*Q,o[7]=w*A+x*L+b*ee+E*me,o[11]=w*R+x*B+b*ie+E*xe,o[15]=w*M+x*F+b*le+E*Ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],a=e[1],r=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],_=e[7],v=e[11],p=e[15];return g*(+o*l*f-s*c*f-o*r*h+i*c*h+s*r*d-i*l*d)+_*(+t*l*d-t*c*h+o*a*h-s*a*d+s*c*u-o*l*u)+v*(+t*c*f-t*r*d-o*a*f+i*a*d+o*r*u-i*c*u)+p*(-s*r*u-t*l*f+t*r*h+s*a*f-i*a*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],_=e[13],v=e[14],p=e[15],w=f*v*c-_*h*c+_*l*d-r*v*d-f*l*p+r*h*p,x=g*h*c-u*v*c-g*l*d+a*v*d+u*l*p-a*h*p,b=u*_*c-g*f*c+g*r*d-a*_*d-u*r*p+a*f*p,E=g*f*l-u*_*l-g*r*h+a*_*h+u*r*v-a*f*v,C=t*w+i*x+s*b+o*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=w*A,e[1]=(_*h*o-f*v*o-_*s*d+i*v*d+f*s*p-i*h*p)*A,e[2]=(r*v*o-_*l*o+_*s*c-i*v*c-r*s*p+i*l*p)*A,e[3]=(f*l*o-r*h*o-f*s*c+i*h*c+r*s*d-i*l*d)*A,e[4]=x*A,e[5]=(u*v*o-g*h*o+g*s*d-t*v*d-u*s*p+t*h*p)*A,e[6]=(g*l*o-a*v*o-g*s*c+t*v*c+a*s*p-t*l*p)*A,e[7]=(a*h*o-u*l*o+u*s*c-t*h*c-a*s*d+t*l*d)*A,e[8]=b*A,e[9]=(g*f*o-u*_*o-g*i*d+t*_*d+u*i*p-t*f*p)*A,e[10]=(a*_*o-g*r*o+g*i*c-t*_*c-a*i*p+t*r*p)*A,e[11]=(u*r*o-a*f*o-u*i*c+t*f*c+a*i*d-t*r*d)*A,e[12]=E*A,e[13]=(u*_*s-g*f*s+g*i*h-t*_*h-u*i*v+t*f*v)*A,e[14]=(g*r*s-a*_*s-g*i*l+t*_*l+a*i*v-t*r*v)*A,e[15]=(a*f*s-u*r*s+u*i*l-t*f*l-a*i*h+t*r*h)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,a=e.x,r=e.y,l=e.z,c=o*a,u=o*r;return this.set(c*a+i,c*r-s*l,c*l+s*r,0,c*r+s*l,u*r+i,u*l-s*a,0,c*l-s*r,u*l+s*a,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,a){return this.set(1,i,o,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,a=t._y,r=t._z,l=t._w,c=o+o,u=a+a,f=r+r,h=o*c,d=o*u,g=o*f,_=a*u,v=a*f,p=r*f,w=l*c,x=l*u,b=l*f,E=i.x,C=i.y,A=i.z;return s[0]=(1-(_+p))*E,s[1]=(d+b)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(d-b)*C,s[5]=(1-(h+p))*C,s[6]=(v+w)*C,s[7]=0,s[8]=(g+x)*A,s[9]=(v-w)*A,s[10]=(1-(h+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let o=gs.set(s[0],s[1],s[2]).length();const a=gs.set(s[4],s[5],s[6]).length(),r=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);const c=1/o,u=1/a,f=1/r;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,t.setFromRotationMatrix(Fn),i.x=o,i.y=a,i.z=r,this}makePerspective(e,t,i,s,o,a,r=hi){const l=this.elements,c=2*o/(t-e),u=2*o/(i-s),f=(t+e)/(t-e),h=(i+s)/(i-s);let d,g;if(r===hi)d=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===Ba)d=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,o,a,r=hi){const l=this.elements,c=1/(t-e),u=1/(i-s),f=1/(a-o),h=(t+e)*c,d=(i+s)*u;let g,_;if(r===hi)g=(a+o)*f,_=-2*f;else if(r===Ba)g=o*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const gs=new O,Fn=new mt,e0=new O(0,0,0),t0=new O(1,1,1),Si=new O,Ko=new O,wn=new O,$c=new mt,Kc=new eo;class Qn{constructor(e=0,t=0,i=0,s=Qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],a=s[4],r=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($t(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin($t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $c.makeRotationFromQuaternion(e),this.setFromRotationMatrix($c,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qn.DEFAULT_ORDER="XYZ";class Ou{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let n0=0;const jc=new O,vs=new eo,ai=new mt,jo=new O,lo=new O,i0=new O,s0=new eo,Jc=new O(1,0,0),Qc=new O(0,1,0),ef=new O(0,0,1),tf={type:"added"},o0={type:"removed"},_s={type:"childadded",child:null},cr={type:"childremoved",child:null};class kt extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new O,t=new Qn,i=new eo,s=new O(1,1,1);function o(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new tt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ou,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Qc,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return jc.copy(e).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Qc,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jo.copy(e):jo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(lo,jo,this.up):ai.lookAt(jo,lo,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ai),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o0),cr.child=e,this.dispatchEvent(cr),cr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,i0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,s0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(e.materials,this.material[l]));s.material=r}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(e.animations,l))}}if(t){const r=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),g=a(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(r){const l=[];for(const c in r){const u=r[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}kt.DEFAULT_UP=new O(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new O,ri=new O,fr=new O,li=new O,xs=new O,ws=new O,nf=new O,ur=new O,hr=new O,dr=new O,pr=new St,mr=new St,gr=new St;class In{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Bn.subVectors(e,t),s.cross(Bn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){Bn.subVectors(s,t),ri.subVectors(i,t),fr.subVectors(e,t);const a=Bn.dot(Bn),r=Bn.dot(ri),l=Bn.dot(fr),c=ri.dot(ri),u=ri.dot(fr),f=a*c-r*r;if(f===0)return o.set(0,0,0),null;const h=1/f,d=(c*l-r*u)*h,g=(a*u-r*l)*h;return o.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,i,s,o,a,r,l){return this.getBarycoord(e,t,i,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,li.x),l.addScaledVector(a,li.y),l.addScaledVector(r,li.z),l)}static getInterpolatedAttribute(e,t,i,s,o,a){return pr.setScalar(0),mr.setScalar(0),gr.setScalar(0),pr.fromBufferAttribute(e,t),mr.fromBufferAttribute(e,i),gr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pr,o.x),a.addScaledVector(mr,o.y),a.addScaledVector(gr,o.z),a}static isFrontFacing(e,t,i,s){return Bn.subVectors(i,t),ri.subVectors(e,t),Bn.cross(ri).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Bn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return In.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let a,r;xs.subVectors(s,i),ws.subVectors(o,i),ur.subVectors(e,i);const l=xs.dot(ur),c=ws.dot(ur);if(l<=0&&c<=0)return t.copy(i);hr.subVectors(e,s);const u=xs.dot(hr),f=ws.dot(hr);if(u>=0&&f<=u)return t.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(xs,a);dr.subVectors(e,o);const d=xs.dot(dr),g=ws.dot(dr);if(g>=0&&d<=g)return t.copy(o);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return r=c/(c-g),t.copy(i).addScaledVector(ws,r);const v=u*g-d*f;if(v<=0&&f-u>=0&&d-g>=0)return nf.subVectors(o,s),r=(f-u)/(f-u+(d-g)),t.copy(s).addScaledVector(nf,r);const p=1/(v+_+h);return a=_*p,r=h*p,t.copy(i).addScaledVector(xs,a).addScaledVector(ws,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function vr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Vd(e,1),t=$t(t,0,1),i=$t(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,a=2*i-o;this.r=vr(a,o,e+1/3),this.g=vr(a,o,e),this.b=vr(a,o,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=vn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const i=Fu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return ut.fromWorkingColorSpace(sn.copy(this),e),Math.round($t(sn.r*255,0,255))*65536+Math.round($t(sn.g*255,0,255))*256+Math.round($t(sn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(sn.copy(this),t);const i=sn.r,s=sn.g,o=sn.b,a=Math.max(i,s,o),r=Math.min(i,s,o);let l,c;const u=(r+a)/2;if(r===a)l=0,c=0;else{const f=a-r;switch(c=u<=.5?f/(a+r):f/(2-a-r),a){case i:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-i)/f+2;break;case o:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=vn){ut.fromWorkingColorSpace(sn.copy(this),e);const t=sn.r,i=sn.g,s=sn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Jo);const i=er(Ti.h,Jo.h,t),s=er(Ti.s,Jo.s,t),o=er(Ti.l,Jo.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Be;Be.NAMES=Fu;let a0=0;class rs extends Qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ni(),this.name="",this.blending=es,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xr,this.blendDst=Yr,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(i.blending=this.blending),this.side!==Xn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xr&&(i.blendSrc=this.blendSrc),this.blendDst!==Yr&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(t){const o=s(e.textures),a=s(e.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class je extends rs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zt=new O,Qo=new ge;class Kt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rl,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),o=Mt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rl&&(e.usage=this.usage),e}}class Bu extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class zu extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class st extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let r0=0;const Rn=new mt,_r=new kt,bs=new O,bn=new as,co=new as,Zt=new O;class Ct extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Du(e)?zu:Bu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new tt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,i){return Rn.makeTranslation(e,t,i),this.applyMatrix4(Rn),this}scale(e,t,i){return Rn.makeScale(e,t,i),this.applyMatrix4(Rn),this}lookAt(e){return _r.lookAt(e),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{for(let i=0,s=t.count;i<s;i++){const o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];bn.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new to);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const r=t[o];co.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(bn.min,co.min),bn.expandByPoint(Zt),Zt.addVectors(bn.max,co.max),bn.expandByPoint(Zt)):(bn.expandByPoint(co.min),bn.expandByPoint(co.max))}bn.getCenter(i);let s=0;for(let o=0,a=e.count;o<a;o++)Zt.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Zt));if(t)for(let o=0,a=t.length;o<a;o++){const r=t[o],l=this.morphTargetsRelative;for(let c=0,u=r.count;c<u;c++)Zt.fromBufferAttribute(r,c),l&&(bs.fromBufferAttribute(e,c),Zt.add(bs)),s=Math.max(s,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let R=0;R<i.count;R++)r[R]=new O,l[R]=new O;const c=new O,u=new O,f=new O,h=new ge,d=new ge,g=new ge,_=new O,v=new O;function p(R,M,y){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,y),h.fromBufferAttribute(o,R),d.fromBufferAttribute(o,M),g.fromBufferAttribute(o,y),u.sub(c),f.sub(c),d.sub(h),g.sub(h);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(L),v.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(L),r[R].add(_),r[M].add(_),r[y].add(_),l[R].add(v),l[M].add(v),l[y].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,M=w.length;R<M;++R){const y=w[R],L=y.start,B=y.count;for(let F=L,$=L+B;F<$;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new O,b=new O,E=new O,C=new O;function A(R){E.fromBufferAttribute(s,R),C.copy(E);const M=r[R];x.copy(M),x.sub(E.multiplyScalar(E.dot(M))).normalize(),b.crossVectors(C,M);const L=b.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,L)}for(let R=0,M=w.length;R<M;++R){const y=w[R],L=y.start,B=y.count;for(let F=L,$=L+B;F<$;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new O,o=new O,a=new O,r=new O,l=new O,c=new O,u=new O,f=new O;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),_=e.getX(h+1),v=e.getX(h+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),u.subVectors(a,o),f.subVectors(s,o),u.cross(f),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),r.add(u),l.add(u),c.add(u),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),o.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,o),f.subVectors(s,o),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(r,l){const c=r.array,u=r.itemSize,f=r.normalized,h=new c.constructor(l.length*u);let d=0,g=0;for(let _=0,v=l.length;_<v;_++){r.isInterleavedBufferAttribute?d=l[_]*r.data.stride+r.offset:d=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[d++]}return new Kt(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,i=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=e(l,i);t.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const o=e.morphAttributes;for(const c in o){const u=[],f=o[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sf=new mt,Vi=new ku,ea=new to,of=new O,ta=new O,na=new O,ia=new O,xr=new O,sa=new O,af=new O,oa=new O;class Y extends kt{constructor(e=new Ct,t=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const r=this.morphTargetInfluences;if(o&&r){sa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=r[l],f=o[l];u!==0&&(xr.fromBufferAttribute(f,e),a?sa.addScaledVector(xr,u):sa.addScaledVector(xr.sub(t),u))}t.add(sa)}return t}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(o),Vi.copy(e.ray).recast(e.near),!(ea.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(ea,of)===null||Vi.origin.distanceToSquared(of)>(e.far-e.near)**2))&&(sf.copy(o).invert(),Vi.copy(e.ray).applyMatrix4(sf),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,i){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,h=o.groups,d=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const v=h[g],p=a[v.materialIndex],w=Math.max(v.start,d.start),x=Math.min(r.count,Math.min(v.start+v.count,d.start+d.count));for(let b=w,E=x;b<E;b+=3){const C=r.getX(b),A=r.getX(b+1),R=r.getX(b+2);s=aa(this,p,e,i,c,u,f,C,A,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(r.count,d.start+d.count);for(let v=g,p=_;v<p;v+=3){const w=r.getX(v),x=r.getX(v+1),b=r.getX(v+2);s=aa(this,a,e,i,c,u,f,w,x,b),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const v=h[g],p=a[v.materialIndex],w=Math.max(v.start,d.start),x=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let b=w,E=x;b<E;b+=3){const C=b,A=b+1,R=b+2;s=aa(this,p,e,i,c,u,f,C,A,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let v=g,p=_;v<p;v+=3){const w=v,x=v+1,b=v+2;s=aa(this,a,e,i,c,u,f,w,x,b),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function l0(n,e,t,i,s,o,a,r){let l;if(e.side===dn?l=i.intersectTriangle(a,o,s,!0,r):l=i.intersectTriangle(s,o,a,e.side===Xn,r),l===null)return null;oa.copy(r),oa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:n}}function aa(n,e,t,i,s,o,a,r,l,c){n.getVertexPosition(r,ta),n.getVertexPosition(l,na),n.getVertexPosition(c,ia);const u=l0(n,e,t,i,ta,na,ia,af);if(u){const f=new O;In.getBarycoord(af,ta,na,ia,f),s&&(u.uv=In.getInterpolatedAttribute(s,r,l,c,f,new ge)),o&&(u.uv1=In.getInterpolatedAttribute(o,r,l,c,f,new ge)),a&&(u.normal=In.getInterpolatedAttribute(a,r,l,c,f,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:r,b:l,c,normal:new O,materialIndex:0};In.getNormal(ta,na,ia,h.normal),u.face=h,u.barycoord=f}return u}class An extends Ct{constructor(e=1,t=1,i=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,i,t,e,a,o,0),g("z","y","x",1,-1,i,t,-e,a,o,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,o,4),g("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function g(_,v,p,w,x,b,E,C,A,R,M){const y=b/A,L=E/R,B=b/2,F=E/2,$=C/2,ee=A+1,ie=R+1;let le=0,Q=0;const me=new O;for(let xe=0;xe<ie;xe++){const Ce=xe*L-F;for(let He=0;He<ee;He++){const ze=He*y-B;me[_]=ze*w,me[v]=Ce*x,me[p]=$,c.push(me.x,me.y,me.z),me[_]=0,me[v]=0,me[p]=C>0?1:-1,u.push(me.x,me.y,me.z),f.push(He/A),f.push(1-xe/R),le+=1}}for(let xe=0;xe<R;xe++)for(let Ce=0;Ce<A;Ce++){const He=h+Ce+ee*xe,ze=h+Ce+ee*(xe+1),ne=h+(Ce+1)+ee*(xe+1),ae=h+(Ce+1)+ee*xe;l.push(He,ze,ae),l.push(ze,ne,ae),Q+=6}r.addGroup(d,Q,M),d+=Q,h+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ys(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function hn(n){const e={};for(let t=0;t<n.length;t++){const i=Ys(n[t]);for(const s in i)e[s]=i[s]}return e}function c0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Do={clone:Ys,merge:hn};var f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends rs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=c0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Vu extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new O,rf=new ge,lf=new ge;class Sn extends Vu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pl*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,rf,lf),t.subVectors(lf,rf)}setViewOffset(e,t,i,s,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const r=this.filmOffset;r!==0&&(o+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ys=-90,Ms=1;class h0 extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(ys,Ms,e,t);s.layers=this.layers,this.add(s);const o=new Sn(ys,Ms,e,t);o.layers=this.layers,this.add(o);const a=new Sn(ys,Ms,e,t);a.layers=this.layers,this.add(a);const r=new Sn(ys,Ms,e,t);r.layers=this.layers,this.add(r);const l=new Sn(ys,Ms,e,t);l.layers=this.layers,this.add(l);const c=new Sn(ys,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,a,r,l]=t;for(const c of t)this.remove(c);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,r),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Hu extends rn{constructor(e,t,i,s,o,a,r,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Gs,super(e,t,i,s,o,a,r,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class d0 extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Hu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),o=new Qt({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:di});o.uniforms.tEquirect.value=t;const a=new Y(s,o),r=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Kn),new h0(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(o)}}const wr=new O,p0=new O,m0=new tt;class qi{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=wr.subVectors(i,t).cross(p0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(wr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||m0.getNormalMatrix(e),s=this.coplanarPoint(wr).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new to,ra=new O;class Ql{constructor(e=new qi,t=new qi,i=new qi,s=new qi,o=new qi,a=new qi){this.planes=[e,t,i,s,o,a]}set(e,t,i,s,o,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi){const i=this.planes,s=e.elements,o=s[0],a=s[1],r=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],d=s[8],g=s[9],_=s[10],v=s[11],p=s[12],w=s[13],x=s[14],b=s[15];if(i[0].setComponents(l-o,h-c,v-d,b-p).normalize(),i[1].setComponents(l+o,h+c,v+d,b+p).normalize(),i[2].setComponents(l+a,h+u,v+g,b+w).normalize(),i[3].setComponents(l-a,h-u,v-g,b-w).normalize(),i[4].setComponents(l-r,h-f,v-_,b-x).normalize(),t===hi)i[5].setComponents(l+r,h+f,v+_,b+x).normalize();else if(t===Ba)i[5].setComponents(r,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ra.x=s.normal.x>0?e.max.x:e.min.x,ra.y=s.normal.y>0?e.max.y:e.min.y,ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wu(){let n=null,e=!1,t=null,i=null;function s(o,a){t(o,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function g0(n){const e=new WeakMap;function t(r,l){const c=r.array,u=r.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),r.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:f}}function i(r,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,r),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const _=f[d];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(n.deleteBuffer(l.buffer),e.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=e.get(r);(!u||u.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:s,remove:o,update:a}}class lt extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,a=t/2,r=Math.floor(i),l=Math.floor(s),c=r+1,u=l+1,f=e/r,h=t/l,d=[],g=[],_=[],v=[];for(let p=0;p<u;p++){const w=p*h-a;for(let x=0;x<c;x++){const b=x*f-o;g.push(b,-w,0),_.push(0,0,1),v.push(x/r),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<r;w++){const x=w+c*p,b=w+c*(p+1),E=w+1+c*(p+1),C=w+1+c*p;d.push(x,b,C),d.push(b,E,C)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lt(e.width,e.height,e.widthSegments,e.heightSegments)}}var v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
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
#endif`,mp=`struct PhysicalMaterial {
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
}`,gp=`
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ep=`#if defined( USE_POINTS_UV )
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
#endif`,Ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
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
#endif`,Dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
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
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tm=`float getShadowMask() {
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
}`,Sm=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Im=`#define LAMBERT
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
}`,Dm=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,zm=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define TOON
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
}`,Hm=`#define TOON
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,qm=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,$m=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:v0,alphahash_pars_fragment:_0,alphamap_fragment:x0,alphamap_pars_fragment:w0,alphatest_fragment:b0,alphatest_pars_fragment:y0,aomap_fragment:M0,aomap_pars_fragment:S0,batching_pars_vertex:T0,batching_vertex:E0,begin_vertex:A0,beginnormal_vertex:C0,bsdfs:R0,iridescence_fragment:P0,bumpmap_pars_fragment:L0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:U0,color_fragment:k0,color_pars_fragment:O0,color_pars_vertex:F0,color_vertex:B0,common:z0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:V0,displacementmap_pars_vertex:H0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:Y0,colorspace_fragment:q0,colorspace_pars_fragment:Z0,envmap_fragment:$0,envmap_common_pars_fragment:K0,envmap_pars_fragment:j0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:cp,envmap_vertex:Q0,fog_vertex:ep,fog_pars_vertex:tp,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_pars_fragment:op,lights_lambert_fragment:ap,lights_lambert_pars_fragment:rp,lights_pars_begin:lp,lights_toon_fragment:fp,lights_toon_pars_fragment:up,lights_phong_fragment:hp,lights_phong_pars_fragment:dp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:gp,lights_fragment_maps:vp,lights_fragment_end:_p,logdepthbuf_fragment:xp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:yp,map_fragment:Mp,map_pars_fragment:Sp,map_particle_fragment:Tp,map_particle_pars_fragment:Ep,metalnessmap_fragment:Ap,metalnessmap_pars_fragment:Cp,morphinstance_vertex:Rp,morphcolor_vertex:Pp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Dp,normal_fragment_begin:Np,normal_fragment_maps:Up,normal_pars_fragment:kp,normal_pars_vertex:Op,normal_vertex:Fp,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Hp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:Yp,project_vertex:qp,dithering_fragment:Zp,dithering_pars_fragment:$p,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:Jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:em,shadowmask_pars_fragment:tm,skinbase_vertex:nm,skinning_pars_vertex:im,skinning_vertex:sm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:rm,tonemapping_fragment:lm,tonemapping_pars_fragment:cm,transmission_fragment:fm,transmission_pars_fragment:um,uv_pars_fragment:hm,uv_pars_vertex:dm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:vm,backgroundCube_vert:_m,backgroundCube_frag:xm,cube_vert:wm,cube_frag:bm,depth_vert:ym,depth_frag:Mm,distanceRGBA_vert:Sm,distanceRGBA_frag:Tm,equirect_vert:Em,equirect_frag:Am,linedashed_vert:Cm,linedashed_frag:Rm,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Im,meshlambert_frag:Dm,meshmatcap_vert:Nm,meshmatcap_frag:Um,meshnormal_vert:km,meshnormal_frag:Om,meshphong_vert:Fm,meshphong_frag:Bm,meshphysical_vert:zm,meshphysical_frag:Gm,meshtoon_vert:Vm,meshtoon_frag:Hm,points_vert:Wm,points_frag:Xm,shadow_vert:Ym,shadow_frag:qm,sprite_vert:Zm,sprite_frag:$m},_e={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Zn={basic:{uniforms:hn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:hn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Be(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:hn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:hn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:hn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Be(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:hn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:hn([_e.points,_e.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:hn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:hn([_e.common,_e.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:hn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:hn([_e.sprite,_e.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:hn([_e.common,_e.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:hn([_e.lights,_e.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Zn.physical={uniforms:hn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const la={r:0,b:0,g:0},Wi=new Qn,Km=new mt;function jm(n,e,t,i,s,o,a){const r=new Be(0);let l=o===!0?0:1,c,u,f=null,h=0,d=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function _(w){let x=!1;const b=g(w);b===null?p(r,l):b&&b.isColor&&(p(b,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,x){const b=g(x);b&&(b.isCubeTexture||b.mapping===Xa)?(u===void 0&&(u=new Y(new An(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Ys(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Wi.copy(x.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Wi)),u.material.toneMapped=ut.getTransfer(b.colorSpace)!==bt,(f!==b||h!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=b,h=b.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Y(new lt(2,2),new Qt({name:"BackgroundMaterial",uniforms:Ys(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ut.getTransfer(b.colorSpace)!==bt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||h!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=b,h=b.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(la,Gu(n)),i.buffers.color.setClear(la.r,la.g,la.b,x,a)}return{getClearColor:function(){return r},setClearColor:function(w,x=1){r.set(w),l=x,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(r,l)},render:_,addToRenderList:v}}function Jm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let o=s,a=!1;function r(y,L,B,F,$){let ee=!1;const ie=f(F,B,L);o!==ie&&(o=ie,c(o.object)),ee=d(y,F,B,$),ee&&g(y,F,B,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,b(y,L,B,F),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function f(y,L,B){const F=B.wireframe===!0;let $=i[y.id];$===void 0&&($={},i[y.id]=$);let ee=$[L.id];ee===void 0&&(ee={},$[L.id]=ee);let ie=ee[F];return ie===void 0&&(ie=h(l()),ee[F]=ie),ie}function h(y){const L=[],B=[],F=[];for(let $=0;$<t;$++)L[$]=0,B[$]=0,F[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,L,B,F){const $=o.attributes,ee=L.attributes;let ie=0;const le=B.getAttributes();for(const Q in le)if(le[Q].location>=0){const xe=$[Q];let Ce=ee[Q];if(Ce===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(Ce=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(Ce=y.instanceColor)),xe===void 0||xe.attribute!==Ce||Ce&&xe.data!==Ce.data)return!0;ie++}return o.attributesNum!==ie||o.index!==F}function g(y,L,B,F){const $={},ee=L.attributes;let ie=0;const le=B.getAttributes();for(const Q in le)if(le[Q].location>=0){let xe=ee[Q];xe===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor));const Ce={};Ce.attribute=xe,xe&&xe.data&&(Ce.data=xe.data),$[Q]=Ce,ie++}o.attributes=$,o.attributesNum=ie,o.index=F}function _(){const y=o.newAttributes;for(let L=0,B=y.length;L<B;L++)y[L]=0}function v(y){p(y,0)}function p(y,L){const B=o.newAttributes,F=o.enabledAttributes,$=o.attributeDivisors;B[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),$[y]!==L&&(n.vertexAttribDivisor(y,L),$[y]=L)}function w(){const y=o.newAttributes,L=o.enabledAttributes;for(let B=0,F=L.length;B<F;B++)L[B]!==y[B]&&(n.disableVertexAttribArray(B),L[B]=0)}function x(y,L,B,F,$,ee,ie){ie===!0?n.vertexAttribIPointer(y,L,B,$,ee):n.vertexAttribPointer(y,L,B,F,$,ee)}function b(y,L,B,F){_();const $=F.attributes,ee=B.getAttributes(),ie=L.defaultAttributeValues;for(const le in ee){const Q=ee[le];if(Q.location>=0){let me=$[le];if(me===void 0&&(le==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),le==="instanceColor"&&y.instanceColor&&(me=y.instanceColor)),me!==void 0){const xe=me.normalized,Ce=me.itemSize,He=e.get(me);if(He===void 0)continue;const ze=He.buffer,ne=He.type,ae=He.bytesPerElement,X=ne===n.INT||ne===n.UNSIGNED_INT||me.gpuType===Yl;if(me.isInterleavedBufferAttribute){const te=me.data,q=te.stride,Z=me.offset;if(te.isInstancedInterleavedBuffer){for(let he=0;he<Q.locationSize;he++)p(Q.location+he,te.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<Q.locationSize;he++)v(Q.location+he);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let he=0;he<Q.locationSize;he++)x(Q.location+he,Ce/Q.locationSize,ne,xe,q*ae,(Z+Ce/Q.locationSize*he)*ae,X)}else{if(me.isInstancedBufferAttribute){for(let te=0;te<Q.locationSize;te++)p(Q.location+te,me.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let te=0;te<Q.locationSize;te++)v(Q.location+te);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let te=0;te<Q.locationSize;te++)x(Q.location+te,Ce/Q.locationSize,ne,xe,Ce*ae,Ce/Q.locationSize*te*ae,X)}}else if(ie!==void 0){const xe=ie[le];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(Q.location,xe);break;case 3:n.vertexAttrib3fv(Q.location,xe);break;case 4:n.vertexAttrib4fv(Q.location,xe);break;default:n.vertexAttrib1fv(Q.location,xe)}}}}w()}function E(){R();for(const y in i){const L=i[y];for(const B in L){const F=L[B];for(const $ in F)u(F[$].object),delete F[$];delete L[B]}delete i[y]}}function C(y){if(i[y.id]===void 0)return;const L=i[y.id];for(const B in L){const F=L[B];for(const $ in F)u(F[$].object),delete F[$];delete L[B]}delete i[y.id]}function A(y){for(const L in i){const B=i[L];if(B[y.id]===void 0)continue;const F=B[y.id];for(const $ in F)u(F[$].object),delete F[$];delete B[y.id]}}function R(){M(),a=!0,o!==s&&(o=s,c(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:R,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:v,disableUnusedAttributes:w}}function Qm(n,e,t){let i;function s(c){i=c}function o(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function r(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,i,1)}function l(c,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*h[_];t.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function eg(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Vn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const R=A===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==vi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==jn&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:E,maxSamples:C}}function tg(n){const e=this;let t=null,i=0,s=!1,o=!1;const a=new qi,r=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||o&&!v)o?u(null):c();else{const w=o?0:i,x=w*4;let b=p.clippingState||null;l.value=b,b=u(g,h,x,d);for(let E=0;E!==x;++E)b[E]=t[E];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,g){const _=f!==null?f.length:0;let v=null;if(_!==0){if(v=l.value,g!==!0||v===null){const p=d+_*4,w=h.matrixWorldInverse;r.getNormalMatrix(w),(v===null||v.length<p)&&(v=new Float32Array(p));for(let x=0,b=d;x!==_;++x,b+=4)a.copy(f[x]).applyMatrix4(w,r),a.normal.toArray(v,b),v[b+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function ng(n){let e=new WeakMap;function t(a,r){return r===el?a.mapping=Gs:r===tl&&(a.mapping=Vs),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===el||r===tl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new d0(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}class ec extends Vu{constructor(e=-1,t=1,i=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,a=i+e,r=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=u*this.view.offsetY,l=r-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ns=4,cf=[.125,.215,.35,.446,.526,.582],Ki=20,br=new ec,ff=new Be;let yr=null,Mr=0,Sr=0,Tr=!1;const Zi=(1+Math.sqrt(5))/2,Ss=1/Zi,uf=[new O(-Zi,Ss,0),new O(Zi,Ss,0),new O(-Ss,0,Zi),new O(Ss,0,Zi),new O(0,Zi,-Ss),new O(0,Zi,Ss),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class hf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){yr=this._renderer.getRenderTarget(),Mr=this._renderer.getActiveCubeFace(),Sr=this._renderer.getActiveMipmapLevel(),Tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yr,Mr,Sr),this._renderer.xr.enabled=Tr,e.scissorTest=!1,ca(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gs||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yr=this._renderer.getRenderTarget(),Mr=this._renderer.getActiveCubeFace(),Sr=this._renderer.getActiveMipmapLevel(),Tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Jn,format:Vn,colorSpace:Js,depthBuffer:!1},s=df(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ig(o)),this._blurMaterial=sg(o,e,t)}return s}_compileMaterial(e){const t=new Y(this._lodPlanes[0],e);this._renderer.compile(t,br)}_sceneToCubeUV(e,t,i,s){const r=new Sn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(ff),u.toneMapping=Di,u.autoClear=!1;const d=new je({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new Y(new An,d);let _=!1;const v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,_=!0):(d.color.copy(ff),_=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):w===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const x=this._cubeSize;ca(s,w*x,p>2?x:0,x,x),u.setRenderTarget(s),_&&u.render(g,r),u.render(e,r)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Gs||e.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new Y(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=e;const l=this._cubeSize;ca(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,br)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=uf[(s-o-1)%uf.length];this._blur(e,o-1,o,a,r)}t.autoClear=i}_blur(e,t,i,s,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",o),this._halfBlur(a,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Y(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),_=o/g,v=isFinite(o)?1+Math.floor(u*_):Ki;v>Ki&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ki}`);const p=[];let w=0;for(let A=0;A<Ki;++A){const R=A/_,M=Math.exp(-R*R/2);p.push(M),A===0?w+=M:A<v&&(w+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;h.envMap.value=e.texture,h.samples.value=v,h.weights.value=p,h.latitudinal.value=a==="latitudinal",r&&(h.poleAxis.value=r);const{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-i;const b=this._sizeLods[s],E=3*b*(s>x-Ns?s-x+Ns:0),C=4*(this._cubeSize-b);ca(t,E,C,3*b,2*b),l.setRenderTarget(t),l.render(f,br)}}function ig(n){const e=[],t=[],i=[];let s=n;const o=n-Ns+1+cf.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);t.push(r);let l=1/r;a>n-Ns?l=cf[a-n+Ns-1]:a===0&&(l=0),i.push(l);const c=1/(r-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,_=3,v=2,p=1,w=new Float32Array(_*g*d),x=new Float32Array(v*g*d),b=new Float32Array(p*g*d);for(let C=0;C<d;C++){const A=C%3*2/3-1,R=C>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];w.set(M,_*g*C),x.set(h,v*g*C);const y=[C,C,C,C,C,C];b.set(y,p*g*C)}const E=new Ct;E.setAttribute("position",new Kt(w,_)),E.setAttribute("uv",new Kt(x,v)),E.setAttribute("faceIndex",new Kt(b,p)),e.push(E),s>Ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function df(n,e,t){const i=new Nn(n,e,t);return i.texture.mapping=Xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ca(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function sg(n,e,t){const i=new Float32Array(Ki),s=new O(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function pf(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function mf(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function tc(){return`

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
	`}function og(n){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===el||l===tl,u=l===Gs||l===Vs;if(c||u){let f=e.get(r);const h=f!==void 0?f.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==h)return t===null&&(t=new hf(n)),f=c?t.fromEquirectangular(r,f):t.fromCubemap(r,f),f.texture.pmremVersion=r.pmremVersion,e.set(r,f),f.texture;if(f!==void 0)return f.texture;{const d=r.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new hf(n)),f=c?t.fromEquirectangular(r):t.fromCubemap(r),f.texture.pmremVersion=r.pmremVersion,e.set(r,f),r.addEventListener("dispose",o),f.texture):null}}}return r}function s(r){let l=0;const c=6;for(let u=0;u<c;u++)r[u]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function ag(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Mo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function rg(n,e,t,i){const s={},o=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);for(const g in h.morphAttributes){const _=h.morphAttributes[g];for(let v=0,p=_.length;v<p;v++)e.remove(_[v])}h.removeEventListener("dispose",a),delete s[h.id];const d=o.get(h);d&&(e.remove(d),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function r(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const g in h)e.update(h[g],n.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const _=d[g];for(let v=0,p=_.length;v<p;v++)e.update(_[v],n.ARRAY_BUFFER)}}function c(f){const h=[],d=f.index,g=f.attributes.position;let _=0;if(d!==null){const w=d.array;_=d.version;for(let x=0,b=w.length;x<b;x+=3){const E=w[x+0],C=w[x+1],A=w[x+2];h.push(E,C,C,A,A,E)}}else if(g!==void 0){const w=g.array;_=g.version;for(let x=0,b=w.length/3-1;x<b;x+=3){const E=x+0,C=x+1,A=x+2;h.push(E,C,C,A,A,E)}}else return;const v=new(Du(h)?zu:Bu)(h,1);v.version=_;const p=o.get(f);p&&e.remove(p),o.set(f,v)}function u(f){const h=o.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return o.get(f)}return{get:r,update:l,getWireframeAttribute:u}}function lg(n,e,t){let i;function s(h){i=h}let o,a;function r(h){o=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*a),t.update(d,i,1)}function c(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,o,h*a,g),t.update(d,i,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,g);let v=0;for(let p=0;p<g;p++)v+=d[p];t.update(v,i,1)}function f(h,d,g,_){if(g===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<h.length;p++)c(h[p]/a,d[p],_[p]);else{v.multiDrawElementsInstancedWEBGL(i,d,0,o,h,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*_[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function cg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,r){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=r*(o/3);break;case n.LINES:t.lines+=r*(o/2);break;case n.LINE_STRIP:t.lines+=r*(o-1);break;case n.LINE_LOOP:t.lines+=r*o;break;case n.POINTS:t.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fg(n,e,t){const i=new WeakMap,s=new St;function o(a,r,l){const c=a.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(r);if(h===void 0||h.count!==f){let y=function(){R.dispose(),i.delete(r),r.removeEventListener("dispose",y)};var d=y;h!==void 0&&h.texture.dispose();const g=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],w=r.morphAttributes.normal||[],x=r.morphAttributes.color||[];let b=0;g===!0&&(b=1),_===!0&&(b=2),v===!0&&(b=3);let E=r.attributes.position.count*b,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const A=new Float32Array(E*C*4*f),R=new Uu(A,E,C,f);R.type=jn,R.needsUpdate=!0;const M=b*4;for(let L=0;L<f;L++){const B=p[L],F=w[L],$=x[L],ee=E*C*4*L;for(let ie=0;ie<B.count;ie++){const le=ie*M;g===!0&&(s.fromBufferAttribute(B,ie),A[ee+le+0]=s.x,A[ee+le+1]=s.y,A[ee+le+2]=s.z,A[ee+le+3]=0),_===!0&&(s.fromBufferAttribute(F,ie),A[ee+le+4]=s.x,A[ee+le+5]=s.y,A[ee+le+6]=s.z,A[ee+le+7]=0),v===!0&&(s.fromBufferAttribute($,ie),A[ee+le+8]=s.x,A[ee+le+9]=s.y,A[ee+le+10]=s.z,A[ee+le+11]=$.itemSize===4?s.w:1)}}h={count:f,texture:R,size:new ge(E,C)},i.set(r,h),r.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const _=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:o}}function ug(n,e,t,i){let s=new WeakMap;function o(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function a(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}class Xu extends rn{constructor(e,t,i,s,o,a,r,l,c,u=ks){if(u!==ks&&u!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ks&&(i=ns),i===void 0&&u===Xs&&(i=Ws),super(null,s,o,a,r,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Yu=new rn,gf=new Xu(1,1),qu=new Uu,Zu=new Jd,$u=new Hu,vf=[],_f=[],xf=new Float32Array(16),wf=new Float32Array(9),bf=new Float32Array(4);function no(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let o=vf[s];if(o===void 0&&(o=new Float32Array(s),vf[s]=o),e!==0){i.toArray(o,0);for(let a=1,r=0;a!==e;++a)r+=t,n[a].toArray(o,r)}return o}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qa(n,e){let t=_f[e];t===void 0&&(t=new Int32Array(e),_f[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function pg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function gg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,i))return;bf.set(i),n.uniformMatrix2fv(this.addr,!1,bf),qt(t,i)}}function vg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,i))return;wf.set(i),n.uniformMatrix3fv(this.addr,!1,wf),qt(t,i)}}function _g(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,i))return;xf.set(i),n.uniformMatrix4fv(this.addr,!1,xf),qt(t,i)}}function xg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function Mg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function Tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function Eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function Ag(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(gf.compareFunction=Iu,o=gf):o=Yu,t.setTexture2D(e||o,s)}function Cg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zu,s)}function Rg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||$u,s)}function Pg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qu,s)}function Lg(n){switch(n){case 5126:return hg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return vg;case 35676:return _g;case 5124:case 35670:return xg;case 35667:case 35671:return wg;case 35668:case 35672:return bg;case 35669:case 35673:return yg;case 5125:return Mg;case 36294:return Sg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Pg}}function Ig(n,e){n.uniform1fv(this.addr,e)}function Dg(n,e){const t=no(e,this.size,2);n.uniform2fv(this.addr,t)}function Ng(n,e){const t=no(e,this.size,3);n.uniform3fv(this.addr,t)}function Ug(n,e){const t=no(e,this.size,4);n.uniform4fv(this.addr,t)}function kg(n,e){const t=no(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Og(n,e){const t=no(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fg(n,e){const t=no(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Bg(n,e){n.uniform1iv(this.addr,e)}function zg(n,e){n.uniform2iv(this.addr,e)}function Gg(n,e){n.uniform3iv(this.addr,e)}function Vg(n,e){n.uniform4iv(this.addr,e)}function Hg(n,e){n.uniform1uiv(this.addr,e)}function Wg(n,e){n.uniform2uiv(this.addr,e)}function Xg(n,e){n.uniform3uiv(this.addr,e)}function Yg(n,e){n.uniform4uiv(this.addr,e)}function qg(n,e,t){const i=this.cache,s=e.length,o=qa(t,s);Yt(i,o)||(n.uniform1iv(this.addr,o),qt(i,o));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Yu,o[a])}function Zg(n,e,t){const i=this.cache,s=e.length,o=qa(t,s);Yt(i,o)||(n.uniform1iv(this.addr,o),qt(i,o));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zu,o[a])}function $g(n,e,t){const i=this.cache,s=e.length,o=qa(t,s);Yt(i,o)||(n.uniform1iv(this.addr,o),qt(i,o));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||$u,o[a])}function Kg(n,e,t){const i=this.cache,s=e.length,o=qa(t,s);Yt(i,o)||(n.uniform1iv(this.addr,o),qt(i,o));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qu,o[a])}function jg(n){switch(n){case 5126:return Ig;case 35664:return Dg;case 35665:return Ng;case 35666:return Ug;case 35674:return kg;case 35675:return Og;case 35676:return Fg;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Hg;case 36294:return Wg;case 36295:return Xg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Kg}}class Jg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Lg(t.type)}}class Qg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}}class e1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(e,t[r.id],i)}}}const Er=/(\w+)(\])?(\[|\.)?/g;function yf(n,e){n.seq.push(e),n.map[e.id]=e}function t1(n,e,t){const i=n.name,s=i.length;for(Er.lastIndex=0;;){const o=Er.exec(i),a=Er.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){yf(t,c===void 0?new Jg(r,n,e):new Qg(r,n,e));break}else{let f=t.map[r];f===void 0&&(f=new e1(r),yf(t,f)),t=f}}}class Pa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),a=e.getUniformLocation(t,o.name);t1(o,a,this)}}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,a=t.length;o!==a;++o){const r=t[o],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Mf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const n1=37297;let i1=0;function s1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=s;a<o;a++){const r=a+1;i.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return i.join(`
`)}const Sf=new tt;function o1(n){ut._getMatrix(Sf,ut.workingColorSpace,n);const e=`mat3( ${Sf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Ya:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+s1(n.getShaderSource(e),a)}else return s}function a1(n,e){const t=o1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function r1(n,e){let t;switch(e){case gu:t="Linear";break;case vu:t="Reinhard";break;case _u:t="Cineon";break;case Xl:t="ACESFilmic";break;case xu:t="AgX";break;case wu:t="Neutral";break;case Pd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fa=new O;function l1(){ut.getLuminanceCoefficients(fa);const n=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function f1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function u1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(e,s),a=o.name;let r=1;o.type===n.FLOAT_MAT2&&(r=2),o.type===n.FLOAT_MAT3&&(r=3),o.type===n.FLOAT_MAT4&&(r=4),t[a]={type:o.type,location:n.getAttribLocation(e,a),locationSize:r}}return t}function So(n){return n!==""}function Ef(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Af(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(n){return n.replace(h1,p1)}const d1=new Map;function p1(n,e){let t=it[e];if(t===void 0){const i=d1.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ll(t)}const m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(n){return n.replace(m1,g1)}function g1(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Rf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function v1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===du?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===pu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function _1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Gs:case Vs:e="ENVMAP_TYPE_CUBE";break;case Xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function x1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function w1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mu:e="ENVMAP_BLENDING_MULTIPLY";break;case Cd:e="ENVMAP_BLENDING_MIX";break;case Rd:e="ENVMAP_BLENDING_ADD";break}return e}function b1(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function y1(n,e,t,i){const s=n.getContext(),o=t.defines;let a=t.vertexShader,r=t.fragmentShader;const l=v1(t),c=_1(t),u=x1(t),f=w1(t),h=b1(t),d=c1(t),g=f1(o),_=s.createProgram();let v,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(So).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(So).join(`
`),p.length>0&&(p+=`
`)):(v=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?it.tonemapping_pars_fragment:"",t.toneMapping!==Di?r1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,a1("linearToOutputTexel",t.outputColorSpace),l1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),a=Ll(a),a=Ef(a,t),a=Af(a,t),r=Ll(r),r=Ef(r,t),r=Af(r,t),a=Cf(a),r=Cf(r),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+v+a,b=w+p+r,E=Mf(s,s.VERTEX_SHADER,x),C=Mf(s,s.FRAGMENT_SHADER,b);s.attachShader(_,E),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(L){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(E).trim(),$=s.getShaderInfoLog(C).trim();let ee=!0,ie=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,C);else{const le=Tf(s,E,"vertex"),Q=Tf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+le+`
`+Q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||$==="")&&(ie=!1);ie&&(L.diagnostics={runnable:ee,programLog:B,vertexShader:{log:F,prefix:v},fragmentShader:{log:$,prefix:p}})}s.deleteShader(E),s.deleteShader(C),R=new Pa(s,_),M=u1(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,n1)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=C,this}let M1=0;class S1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new T1(e),t.set(e,i)),i}}class T1{constructor(e){this.id=M1++,this.code=e,this.usedTimes=0}}function E1(n,e,t,i,s,o,a){const r=new Ou,l=new S1,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function v(M,y,L,B,F){const $=B.fog,ee=F.geometry,ie=M.isMeshStandardMaterial?B.environment:null,le=(M.isMeshStandardMaterial?t:e).get(M.envMap||ie),Q=le&&le.mapping===Xa?le.image.height:null,me=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const xe=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Ce=xe!==void 0?xe.length:0;let He=0;ee.morphAttributes.position!==void 0&&(He=1),ee.morphAttributes.normal!==void 0&&(He=2),ee.morphAttributes.color!==void 0&&(He=3);let ze,ne,ae,X;if(me){const wt=Zn[me];ze=wt.vertexShader,ne=wt.fragmentShader}else ze=M.vertexShader,ne=M.fragmentShader,l.update(M),ae=l.getVertexShaderID(M),X=l.getFragmentShaderID(M);const te=n.getRenderTarget(),q=n.state.buffers.depth.getReversed(),Z=F.isInstancedMesh===!0,he=F.isBatchedMesh===!0,Le=!!M.map,Fe=!!M.matcap,gt=!!le,G=!!M.aoMap,Ot=!!M.lightMap,at=!!M.bumpMap,ot=!!M.normalMap,Ye=!!M.displacementMap,Pt=!!M.emissiveMap,We=!!M.metalnessMap,U=!!M.roughnessMap,T=M.anisotropy>0,K=M.clearcoat>0,ce=M.dispersion>0,ue=M.iridescence>0,re=M.sheen>0,Ge=M.transmission>0,be=T&&!!M.anisotropyMap,Ee=K&&!!M.clearcoatMap,ht=K&&!!M.clearcoatNormalMap,de=K&&!!M.clearcoatRoughnessMap,Re=ue&&!!M.iridescenceMap,qe=ue&&!!M.iridescenceThicknessMap,Ze=re&&!!M.sheenColorMap,Pe=re&&!!M.sheenRoughnessMap,ct=!!M.specularMap,nt=!!M.specularColorMap,Tt=!!M.specularIntensityMap,V=Ge&&!!M.transmissionMap,we=Ge&&!!M.thicknessMap,se=!!M.gradientMap,fe=!!M.alphaMap,Se=M.alphaTest>0,ye=!!M.alphaHash,Qe=!!M.extensions;let Ft=Di;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ft=n.toneMapping);const tn={shaderID:me,shaderType:M.type,shaderName:M.name,vertexShader:ze,fragmentShader:ne,defines:M.defines,customVertexShaderID:ae,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:he,batchingColor:he&&F._colorsTexture!==null,instancing:Z,instancingColor:Z&&F.instanceColor!==null,instancingMorph:Z&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Js,alphaToCoverage:!!M.alphaToCoverage,map:Le,matcap:Fe,envMap:gt,envMapMode:gt&&le.mapping,envMapCubeUVHeight:Q,aoMap:G,lightMap:Ot,bumpMap:at,normalMap:ot,displacementMap:h&&Ye,emissiveMap:Pt,normalMapObjectSpace:ot&&M.normalMapType===Nd,normalMapTangentSpace:ot&&M.normalMapType===Lu,metalnessMap:We,roughnessMap:U,anisotropy:T,anisotropyMap:be,clearcoat:K,clearcoatMap:Ee,clearcoatNormalMap:ht,clearcoatRoughnessMap:de,dispersion:ce,iridescence:ue,iridescenceMap:Re,iridescenceThicknessMap:qe,sheen:re,sheenColorMap:Ze,sheenRoughnessMap:Pe,specularMap:ct,specularColorMap:nt,specularIntensityMap:Tt,transmission:Ge,transmissionMap:V,thicknessMap:we,gradientMap:se,opaque:M.transparent===!1&&M.blending===es&&M.alphaToCoverage===!1,alphaMap:fe,alphaTest:Se,alphaHash:ye,combine:M.combine,mapUv:Le&&_(M.map.channel),aoMapUv:G&&_(M.aoMap.channel),lightMapUv:Ot&&_(M.lightMap.channel),bumpMapUv:at&&_(M.bumpMap.channel),normalMapUv:ot&&_(M.normalMap.channel),displacementMapUv:Ye&&_(M.displacementMap.channel),emissiveMapUv:Pt&&_(M.emissiveMap.channel),metalnessMapUv:We&&_(M.metalnessMap.channel),roughnessMapUv:U&&_(M.roughnessMap.channel),anisotropyMapUv:be&&_(M.anisotropyMap.channel),clearcoatMapUv:Ee&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ht&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(M.sheenRoughnessMap.channel),specularMapUv:ct&&_(M.specularMap.channel),specularColorMapUv:nt&&_(M.specularColorMap.channel),specularIntensityMapUv:Tt&&_(M.specularIntensityMap.channel),transmissionMapUv:V&&_(M.transmissionMap.channel),thicknessMapUv:we&&_(M.thicknessMap.channel),alphaMapUv:fe&&_(M.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(ot||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!ee.attributes.uv&&(Le||fe),fog:!!$,useFog:M.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:q,skinning:F.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:He,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Le&&M.map.isVideoTexture===!0&&ut.getTransfer(M.map.colorSpace)===bt,decodeVideoTextureEmissive:Pt&&M.emissiveMap.isVideoTexture===!0&&ut.getTransfer(M.emissiveMap.colorSpace)===bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===rt,flipSided:M.side===dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Qe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&M.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return tn.vertexUv1s=c.has(1),tn.vertexUv2s=c.has(2),tn.vertexUv3s=c.has(3),c.clear(),tn}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)y.push(L),y.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(w(y,M),x(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){r.disableAll(),y.supportsVertexTextures&&r.enable(0),y.instancing&&r.enable(1),y.instancingColor&&r.enable(2),y.instancingMorph&&r.enable(3),y.matcap&&r.enable(4),y.envMap&&r.enable(5),y.normalMapObjectSpace&&r.enable(6),y.normalMapTangentSpace&&r.enable(7),y.clearcoat&&r.enable(8),y.iridescence&&r.enable(9),y.alphaTest&&r.enable(10),y.vertexColors&&r.enable(11),y.vertexAlphas&&r.enable(12),y.vertexUv1s&&r.enable(13),y.vertexUv2s&&r.enable(14),y.vertexUv3s&&r.enable(15),y.vertexTangents&&r.enable(16),y.anisotropy&&r.enable(17),y.alphaHash&&r.enable(18),y.batching&&r.enable(19),y.dispersion&&r.enable(20),y.batchingColor&&r.enable(21),M.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reverseDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),M.push(r.mask)}function b(M){const y=g[M.type];let L;if(y){const B=Zn[y];L=Do.clone(B.uniforms)}else L=M.uniforms;return L}function E(M,y){let L;for(let B=0,F=u.length;B<F;B++){const $=u[B];if($.cacheKey===y){L=$,++L.usedTimes;break}}return L===void 0&&(L=new y1(n,y,M,o),u.push(L)),L}function C(M){if(--M.usedTimes===0){const y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function R(){l.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:b,acquireProgram:E,releaseProgram:C,releaseShaderCache:A,programs:u,dispose:R}}function A1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let r=n.get(a);return r===void 0&&(r={},n.set(a,r)),r}function i(a){n.delete(a)}function s(a,r,l){n.get(a)[r]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function C1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Pf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lf(){const n=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function a(f,h,d,g,_,v){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:v},n[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=v),e++,p}function r(f,h,d,g,_,v){const p=a(f,h,d,g,_,v);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,h,d,g,_,v){const p=a(f,h,d,g,_,v);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,h){t.length>1&&t.sort(f||C1),i.length>1&&i.sort(h||Pf),s.length>1&&s.sort(h||Pf)}function u(){for(let f=e,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:r,unshift:l,finish:u,sort:c}}function R1(){let n=new WeakMap;function e(i,s){const o=n.get(i);let a;return o===void 0?(a=new Lf,n.set(i,[a])):s>=o.length?(a=new Lf,o.push(a)):a=o[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function P1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Be};break;case"SpotLight":t={position:new O,direction:new O,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function L1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let I1=0;function D1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function N1(n){const e=new P1,t=L1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const s=new O,o=new mt,a=new mt;function r(c){let u=0,f=0,h=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,g=0,_=0,v=0,p=0,w=0,x=0,b=0,E=0,C=0,A=0;c.sort(D1);for(let M=0,y=c.length;M<y;M++){const L=c[M],B=L.color,F=L.intensity,$=L.distance,ee=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=B.r*F,f+=B.g*F,h+=B.b*F;else if(L.isLightProbe){for(let ie=0;ie<9;ie++)i.probe[ie].addScaledVector(L.sh.coefficients[ie],F);A++}else if(L.isDirectionalLight){const ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const le=L.shadow,Q=t.get(L);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,i.directionalShadow[d]=Q,i.directionalShadowMap[d]=ee,i.directionalShadowMatrix[d]=L.shadow.matrix,w++}i.directional[d]=ie,d++}else if(L.isSpotLight){const ie=e.get(L);ie.position.setFromMatrixPosition(L.matrixWorld),ie.color.copy(B).multiplyScalar(F),ie.distance=$,ie.coneCos=Math.cos(L.angle),ie.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ie.decay=L.decay,i.spot[_]=ie;const le=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,le.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[_]=le.matrix,L.castShadow){const Q=t.get(L);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=ee,b++}_++}else if(L.isRectAreaLight){const ie=e.get(L);ie.color.copy(B).multiplyScalar(F),ie.halfWidth.set(L.width*.5,0,0),ie.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=ie,v++}else if(L.isPointLight){const ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),ie.distance=L.distance,ie.decay=L.decay,L.castShadow){const le=L.shadow,Q=t.get(L);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,Q.shadowCameraNear=le.camera.near,Q.shadowCameraFar=le.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=ee,i.pointShadowMatrix[g]=L.shadow.matrix,x++}i.point[g]=ie,g++}else if(L.isHemisphereLight){const ie=e.get(L);ie.skyColor.copy(L.color).multiplyScalar(F),ie.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[p]=ie,p++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==v||R.hemiLength!==p||R.numDirectionalShadows!==w||R.numPointShadows!==x||R.numSpotShadows!==b||R.numSpotMaps!==E||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=v,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=b+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=v,R.hemiLength=p,R.numDirectionalShadows=w,R.numPointShadows=x,R.numSpotShadows=b,R.numSpotMaps=E,R.numLightProbes=A,i.version=I1++)}function l(c,u){let f=0,h=0,d=0,g=0,_=0;const v=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const x=c[p];if(x.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(v),f++}else if(x.isSpotLight){const b=i.spot[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(v),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(v),d++}else if(x.isRectAreaLight){const b=i.rectArea[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(v),a.identity(),o.copy(x.matrixWorld),o.premultiply(v),a.extractRotation(o),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const b=i.point[h];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(v),h++}else if(x.isHemisphereLight){const b=i.hemi[_];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(v),_++}}}return{setup:r,setupView:l,state:i}}function If(n){const e=new N1(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function r(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function U1(n){let e=new WeakMap;function t(s,o=0){const a=e.get(s);let r;return a===void 0?(r=new If(n),e.set(s,[r])):o>=a.length?(r=new If(n),a.push(r)):r=a[o],r}function i(){e=new WeakMap}return{get:t,dispose:i}}class k1 extends rs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class O1 extends rs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B1=`uniform sampler2D shadow_pass;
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
}`;function z1(n,e,t){let i=new Ql;const s=new ge,o=new ge,a=new St,r=new k1({depthPacking:Dd}),l=new O1,c={},u=t.maxTextureSize,f={[Xn]:dn,[dn]:Xn,[rt]:rt},h=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:F1,fragmentShader:B1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Y(g,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let p=this.type;this.render=function(C,A,R){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||C.length===0)return;const M=n.getRenderTarget(),y=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(di),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const F=p!==ci&&this.type===ci,$=p===ci&&this.type!==ci;for(let ee=0,ie=C.length;ee<ie;ee++){const le=C[ee],Q=le.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);const me=Q.getFrameExtents();if(s.multiply(me),o.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/me.x),s.x=o.x*me.x,Q.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/me.y),s.y=o.y*me.y,Q.mapSize.y=o.y)),Q.map===null||F===!0||$===!0){const Ce=this.type!==ci?{minFilter:En,magFilter:En}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Nn(s.x,s.y,Ce),Q.map.texture.name=le.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();const xe=Q.getViewportCount();for(let Ce=0;Ce<xe;Ce++){const He=Q.getViewport(Ce);a.set(o.x*He.x,o.y*He.y,o.x*He.z,o.y*He.w),B.viewport(a),Q.updateMatrices(le,Ce),i=Q.getFrustum(),b(A,R,Q.camera,le,this.type)}Q.isPointLightShadow!==!0&&this.type===ci&&w(Q,R),Q.needsUpdate=!1}p=this.type,v.needsUpdate=!1,n.setRenderTarget(M,y,L)};function w(C,A){const R=e.update(_);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Nn(s.x,s.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(A,null,R,h,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(A,null,R,d,_,null)}function x(C,A,R,M){let y=null;const L=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)y=L;else if(y=R.isPointLight===!0?l:r,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=y.uuid,F=A.uuid;let $=c[B];$===void 0&&($={},c[B]=$);let ee=$[F];ee===void 0&&(ee=y.clone(),$[F]=ee,A.addEventListener("dispose",E)),y=ee}if(y.visible=A.visible,y.wireframe=A.wireframe,M===ci?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:f[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=n.properties.get(y);B.light=R}return y}function b(C,A,R,M,y){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===ci)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);const F=e.update(C),$=C.material;if(Array.isArray($)){const ee=F.groups;for(let ie=0,le=ee.length;ie<le;ie++){const Q=ee[ie],me=$[Q.materialIndex];if(me&&me.visible){const xe=x(C,me,M,y);C.onBeforeShadow(n,C,A,R,F,xe,Q),n.renderBufferDirect(R,null,F,xe,C,Q),C.onAfterShadow(n,C,A,R,F,xe,Q)}}}else if($.visible){const ee=x(C,$,M,y);C.onBeforeShadow(n,C,A,R,F,ee,null),n.renderBufferDirect(R,null,F,ee,C,null),C.onAfterShadow(n,C,A,R,F,ee,null)}}const B=C.children;for(let F=0,$=B.length;F<$;F++)b(B[F],A,R,M,y)}function E(C){C.target.removeEventListener("dispose",E);for(const R in c){const M=c[R],y=C.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const G1={[qr]:Zr,[$r]:Jr,[Kr]:Qr,[zs]:jr,[Zr]:qr,[Jr]:$r,[Qr]:Kr,[jr]:zs};function V1(n,e){function t(){let V=!1;const we=new St;let se=null;const fe=new St(0,0,0,0);return{setMask:function(Se){se!==Se&&!V&&(n.colorMask(Se,Se,Se,Se),se=Se)},setLocked:function(Se){V=Se},setClear:function(Se,ye,Qe,Ft,tn){tn===!0&&(Se*=Ft,ye*=Ft,Qe*=Ft),we.set(Se,ye,Qe,Ft),fe.equals(we)===!1&&(n.clearColor(Se,ye,Qe,Ft),fe.copy(we))},reset:function(){V=!1,se=null,fe.set(-1,0,0,0)}}}function i(){let V=!1,we=!1,se=null,fe=null,Se=null;return{setReversed:function(ye){if(we!==ye){const Qe=e.get("EXT_clip_control");we?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);const Ft=Se;Se=null,this.setClear(Ft)}we=ye},getReversed:function(){return we},setTest:function(ye){ye?te(n.DEPTH_TEST):q(n.DEPTH_TEST)},setMask:function(ye){se!==ye&&!V&&(n.depthMask(ye),se=ye)},setFunc:function(ye){if(we&&(ye=G1[ye]),fe!==ye){switch(ye){case qr:n.depthFunc(n.NEVER);break;case Zr:n.depthFunc(n.ALWAYS);break;case $r:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case Kr:n.depthFunc(n.EQUAL);break;case jr:n.depthFunc(n.GEQUAL);break;case Jr:n.depthFunc(n.GREATER);break;case Qr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=ye}},setLocked:function(ye){V=ye},setClear:function(ye){Se!==ye&&(we&&(ye=1-ye),n.clearDepth(ye),Se=ye)},reset:function(){V=!1,se=null,fe=null,Se=null,we=!1}}}function s(){let V=!1,we=null,se=null,fe=null,Se=null,ye=null,Qe=null,Ft=null,tn=null;return{setTest:function(wt){V||(wt?te(n.STENCIL_TEST):q(n.STENCIL_TEST))},setMask:function(wt){we!==wt&&!V&&(n.stencilMask(wt),we=wt)},setFunc:function(wt,Un,ni){(se!==wt||fe!==Un||Se!==ni)&&(n.stencilFunc(wt,Un,ni),se=wt,fe=Un,Se=ni)},setOp:function(wt,Un,ni){(ye!==wt||Qe!==Un||Ft!==ni)&&(n.stencilOp(wt,Un,ni),ye=wt,Qe=Un,Ft=ni)},setLocked:function(wt){V=wt},setClear:function(wt){tn!==wt&&(n.clearStencil(wt),tn=wt)},reset:function(){V=!1,we=null,se=null,fe=null,Se=null,ye=null,Qe=null,Ft=null,tn=null}}}const o=new t,a=new i,r=new s,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,d=[],g=null,_=!1,v=null,p=null,w=null,x=null,b=null,E=null,C=null,A=new Be(0,0,0),R=0,M=!1,y=null,L=null,B=null,F=null,$=null;const ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,le=0;const Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(Q)[1]),ie=le>=1):Q.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),ie=le>=2);let me=null,xe={};const Ce=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),ze=new St().fromArray(Ce),ne=new St().fromArray(He);function ae(V,we,se,fe){const Se=new Uint8Array(4),ye=n.createTexture();n.bindTexture(V,ye),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<se;Qe++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(we+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return ye}const X={};X[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),te(n.DEPTH_TEST),a.setFunc(zs),at(!1),ot(Oc),te(n.CULL_FACE),G(di);function te(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function q(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function Z(V,we){return f[V]!==we?(n.bindFramebuffer(V,we),f[V]=we,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=we),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=we),!0):!1}function he(V,we){let se=d,fe=!1;if(V){se=h.get(we),se===void 0&&(se=[],h.set(we,se));const Se=V.textures;if(se.length!==Se.length||se[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Qe=Se.length;ye<Qe;ye++)se[ye]=n.COLOR_ATTACHMENT0+ye;se.length=Se.length,fe=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,fe=!0);fe&&n.drawBuffers(se)}function Le(V){return g!==V?(n.useProgram(V),g=V,!0):!1}const Fe={[$i]:n.FUNC_ADD,[ud]:n.FUNC_SUBTRACT,[hd]:n.FUNC_REVERSE_SUBTRACT};Fe[dd]=n.MIN,Fe[pd]=n.MAX;const gt={[md]:n.ZERO,[gd]:n.ONE,[vd]:n.SRC_COLOR,[Xr]:n.SRC_ALPHA,[Md]:n.SRC_ALPHA_SATURATE,[bd]:n.DST_COLOR,[xd]:n.DST_ALPHA,[_d]:n.ONE_MINUS_SRC_COLOR,[Yr]:n.ONE_MINUS_SRC_ALPHA,[yd]:n.ONE_MINUS_DST_COLOR,[wd]:n.ONE_MINUS_DST_ALPHA,[Sd]:n.CONSTANT_COLOR,[Td]:n.ONE_MINUS_CONSTANT_COLOR,[Ed]:n.CONSTANT_ALPHA,[Ad]:n.ONE_MINUS_CONSTANT_ALPHA};function G(V,we,se,fe,Se,ye,Qe,Ft,tn,wt){if(V===di){_===!0&&(q(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),V!==fd){if(V!==v||wt!==M){if((p!==$i||b!==$i)&&(n.blendEquation(n.FUNC_ADD),p=$i,b=$i),wt)switch(V){case es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFunc(n.ONE,n.ONE);break;case Fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}w=null,x=null,E=null,C=null,A.set(0,0,0),R=0,v=V,M=wt}return}Se=Se||we,ye=ye||se,Qe=Qe||fe,(we!==p||Se!==b)&&(n.blendEquationSeparate(Fe[we],Fe[Se]),p=we,b=Se),(se!==w||fe!==x||ye!==E||Qe!==C)&&(n.blendFuncSeparate(gt[se],gt[fe],gt[ye],gt[Qe]),w=se,x=fe,E=ye,C=Qe),(Ft.equals(A)===!1||tn!==R)&&(n.blendColor(Ft.r,Ft.g,Ft.b,tn),A.copy(Ft),R=tn),v=V,M=!1}function Ot(V,we){V.side===rt?q(n.CULL_FACE):te(n.CULL_FACE);let se=V.side===dn;we&&(se=!se),at(se),V.blending===es&&V.transparent===!1?G(di):G(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),o.setMask(V.colorWrite);const fe=V.stencilWrite;r.setTest(fe),fe&&(r.setMask(V.stencilWriteMask),r.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),r.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Pt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):q(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(V){y!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),y=V)}function ot(V){V!==ld?(te(n.CULL_FACE),V!==L&&(V===Oc?n.cullFace(n.BACK):V===cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):q(n.CULL_FACE),L=V}function Ye(V){V!==B&&(ie&&n.lineWidth(V),B=V)}function Pt(V,we,se){V?(te(n.POLYGON_OFFSET_FILL),(F!==we||$!==se)&&(n.polygonOffset(we,se),F=we,$=se)):q(n.POLYGON_OFFSET_FILL)}function We(V){V?te(n.SCISSOR_TEST):q(n.SCISSOR_TEST)}function U(V){V===void 0&&(V=n.TEXTURE0+ee-1),me!==V&&(n.activeTexture(V),me=V)}function T(V,we,se){se===void 0&&(me===null?se=n.TEXTURE0+ee-1:se=me);let fe=xe[se];fe===void 0&&(fe={type:void 0,texture:void 0},xe[se]=fe),(fe.type!==V||fe.texture!==we)&&(me!==se&&(n.activeTexture(se),me=se),n.bindTexture(V,we||X[V]),fe.type=V,fe.texture=we)}function K(){const V=xe[me];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ce(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ue(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ge(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function be(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Re(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qe(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ze(V){ze.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ze.copy(V))}function Pe(V){ne.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),ne.copy(V))}function ct(V,we){let se=c.get(we);se===void 0&&(se=new WeakMap,c.set(we,se));let fe=se.get(V);fe===void 0&&(fe=n.getUniformBlockIndex(we,V.name),se.set(V,fe))}function nt(V,we){const fe=c.get(we).get(V);l.get(we)!==fe&&(n.uniformBlockBinding(we,fe,V.__bindingPointIndex),l.set(we,fe))}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},me=null,xe={},f={},h=new WeakMap,d=[],g=null,_=!1,v=null,p=null,w=null,x=null,b=null,E=null,C=null,A=new Be(0,0,0),R=0,M=!1,y=null,L=null,B=null,F=null,$=null,ze.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:te,disable:q,bindFramebuffer:Z,drawBuffers:he,useProgram:Le,setBlending:G,setMaterial:Ot,setFlipSided:at,setCullFace:ot,setLineWidth:Ye,setPolygonOffset:Pt,setScissorTest:We,activeTexture:U,bindTexture:T,unbindTexture:K,compressedTexImage2D:ce,compressedTexImage3D:ue,texImage2D:Re,texImage3D:qe,updateUBOMapping:ct,uniformBlockBinding:nt,texStorage2D:ht,texStorage3D:de,texSubImage2D:re,texSubImage3D:Ge,compressedTexSubImage2D:be,compressedTexSubImage3D:Ee,scissor:Ze,viewport:Pe,reset:Tt}}function Df(n,e,t,i){const s=H1(i);switch(t){case Tu:return n*e;case Au:return n*e;case Cu:return n*e*2;case $l:return n*e/s.components*s.byteLength;case Kl:return n*e/s.components*s.byteLength;case Ru:return n*e*2/s.components*s.byteLength;case jl:return n*e*2/s.components*s.byteLength;case Eu:return n*e*3/s.components*s.byteLength;case Vn:return n*e*4/s.components*s.byteLength;case Jl:return n*e*4/s.components*s.byteLength;case Ta:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:case al:return Math.max(n,16)*Math.max(e,8)/4;case il:case ol:return Math.max(n,8)*Math.max(e,8)/2;case rl:case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ra:case Sl:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pu:case El:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Al:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function H1(n){switch(n){case vi:case yu:return{byteLength:1,components:1};case Io:case Mu:case Jn:return{byteLength:2,components:1};case ql:case Zl:return{byteLength:2,components:4};case ns:case Yl:case jn:return{byteLength:4,components:1};case Su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function W1(n,e,t,i,s,o,a){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,T){return d?new OffscreenCanvas(U,T):za("canvas")}function _(U,T,K){let ce=1;const ue=We(U);if((ue.width>K||ue.height>K)&&(ce=K/Math.max(ue.width,ue.height)),ce<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const re=Math.floor(ce*ue.width),Ge=Math.floor(ce*ue.height);f===void 0&&(f=g(re,Ge));const be=T?g(re,Ge):f;return be.width=re,be.height=Ge,be.getContext("2d").drawImage(U,0,0,re,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+re+"x"+Ge+")."),be}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),U;return U}function v(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(U,T,K,ce,ue=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let re=T;if(T===n.RED&&(K===n.FLOAT&&(re=n.R32F),K===n.HALF_FLOAT&&(re=n.R16F),K===n.UNSIGNED_BYTE&&(re=n.R8)),T===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.R8UI),K===n.UNSIGNED_SHORT&&(re=n.R16UI),K===n.UNSIGNED_INT&&(re=n.R32UI),K===n.BYTE&&(re=n.R8I),K===n.SHORT&&(re=n.R16I),K===n.INT&&(re=n.R32I)),T===n.RG&&(K===n.FLOAT&&(re=n.RG32F),K===n.HALF_FLOAT&&(re=n.RG16F),K===n.UNSIGNED_BYTE&&(re=n.RG8)),T===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RG8UI),K===n.UNSIGNED_SHORT&&(re=n.RG16UI),K===n.UNSIGNED_INT&&(re=n.RG32UI),K===n.BYTE&&(re=n.RG8I),K===n.SHORT&&(re=n.RG16I),K===n.INT&&(re=n.RG32I)),T===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RGB8UI),K===n.UNSIGNED_SHORT&&(re=n.RGB16UI),K===n.UNSIGNED_INT&&(re=n.RGB32UI),K===n.BYTE&&(re=n.RGB8I),K===n.SHORT&&(re=n.RGB16I),K===n.INT&&(re=n.RGB32I)),T===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),K===n.UNSIGNED_INT&&(re=n.RGBA32UI),K===n.BYTE&&(re=n.RGBA8I),K===n.SHORT&&(re=n.RGBA16I),K===n.INT&&(re=n.RGBA32I)),T===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),T===n.RGBA){const Ge=ue?Ya:ut.getTransfer(ce);K===n.FLOAT&&(re=n.RGBA32F),K===n.HALF_FLOAT&&(re=n.RGBA16F),K===n.UNSIGNED_BYTE&&(re=Ge===bt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function b(U,T){let K;return U?T===null||T===ns||T===Ws?K=n.DEPTH24_STENCIL8:T===jn?K=n.DEPTH32F_STENCIL8:T===Io&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ns||T===Ws?K=n.DEPTH_COMPONENT24:T===jn?K=n.DEPTH_COMPONENT32F:T===Io&&(K=n.DEPTH_COMPONENT16),K}function E(U,T){return v(U)===!0||U.isFramebufferTexture&&U.minFilter!==En&&U.minFilter!==Kn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function C(U){const T=U.target;T.removeEventListener("dispose",C),R(T),T.isVideoTexture&&u.delete(T)}function A(U){const T=U.target;T.removeEventListener("dispose",A),y(T)}function R(U){const T=i.get(U);if(T.__webglInit===void 0)return;const K=U.source,ce=h.get(K);if(ce){const ue=ce[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(U),Object.keys(ce).length===0&&h.delete(K)}i.remove(U)}function M(U){const T=i.get(U);n.deleteTexture(T.__webglTexture);const K=U.source,ce=h.get(K);delete ce[T.__cacheKey],a.memory.textures--}function y(U){const T=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let ue=0;ue<T.__webglFramebuffer[ce].length;ue++)n.deleteFramebuffer(T.__webglFramebuffer[ce][ue]);else n.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[ce]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const K=U.textures;for(let ce=0,ue=K.length;ce<ue;ce++){const re=i.get(K[ce]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),a.memory.textures--),i.remove(K[ce])}i.remove(U)}let L=0;function B(){L=0}function F(){const U=L;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),L+=1,U}function $(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function ee(U,T){const K=i.get(U);if(U.isVideoTexture&&Ye(U),U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){const ce=U.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(K,U,T);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+T)}function ie(U,T){const K=i.get(U);if(U.version>0&&K.__version!==U.version){ne(K,U,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+T)}function le(U,T){const K=i.get(U);if(U.version>0&&K.__version!==U.version){ne(K,U,T);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+T)}function Q(U,T){const K=i.get(U);if(U.version>0&&K.__version!==U.version){ae(K,U,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+T)}const me={[Hs]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[nl]:n.MIRRORED_REPEAT},xe={[En]:n.NEAREST,[Ld]:n.NEAREST_MIPMAP_NEAREST,[Wo]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[Ja]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},Ce={[Ud]:n.NEVER,[Gd]:n.ALWAYS,[kd]:n.LESS,[Iu]:n.LEQUAL,[Od]:n.EQUAL,[zd]:n.GEQUAL,[Fd]:n.GREATER,[Bd]:n.NOTEQUAL};function He(U,T){if(T.type===jn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Kn||T.magFilter===Ja||T.magFilter===Wo||T.magFilter===Qi||T.minFilter===Kn||T.minFilter===Ja||T.minFilter===Wo||T.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,me[T.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,me[T.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,me[T.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,xe[T.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,xe[T.minFilter]),T.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===En||T.minFilter!==Wo&&T.minFilter!==Qi||T.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ze(U,T){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",C));const ce=T.source;let ue=h.get(ce);ue===void 0&&(ue={},h.set(ce,ue));const re=$(T);if(re!==U.__cacheKey){ue[re]===void 0&&(ue[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ue[re].usedTimes++;const Ge=ue[U.__cacheKey];Ge!==void 0&&(ue[U.__cacheKey].usedTimes--,Ge.usedTimes===0&&M(T)),U.__cacheKey=re,U.__webglTexture=ue[re].texture}return K}function ne(U,T,K){let ce=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=n.TEXTURE_3D);const ue=ze(U,T),re=T.source;t.bindTexture(ce,U.__webglTexture,n.TEXTURE0+K);const Ge=i.get(re);if(re.version!==Ge.__version||ue===!0){t.activeTexture(n.TEXTURE0+K);const be=ut.getPrimaries(ut.workingColorSpace),Ee=T.colorSpace===Pi?null:ut.getPrimaries(T.colorSpace),ht=T.colorSpace===Pi||be===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let de=_(T.image,!1,s.maxTextureSize);de=Pt(T,de);const Re=o.convert(T.format,T.colorSpace),qe=o.convert(T.type);let Ze=x(T.internalFormat,Re,qe,T.colorSpace,T.isVideoTexture);He(ce,T);let Pe;const ct=T.mipmaps,nt=T.isVideoTexture!==!0,Tt=Ge.__version===void 0||ue===!0,V=re.dataReady,we=E(T,de);if(T.isDepthTexture)Ze=b(T.format===Xs,T.type),Tt&&(nt?t.texStorage2D(n.TEXTURE_2D,1,Ze,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ze,de.width,de.height,0,Re,qe,null));else if(T.isDataTexture)if(ct.length>0){nt&&Tt&&t.texStorage2D(n.TEXTURE_2D,we,Ze,ct[0].width,ct[0].height);for(let se=0,fe=ct.length;se<fe;se++)Pe=ct[se],nt?V&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Pe.width,Pe.height,Re,qe,Pe.data):t.texImage2D(n.TEXTURE_2D,se,Ze,Pe.width,Pe.height,0,Re,qe,Pe.data);T.generateMipmaps=!1}else nt?(Tt&&t.texStorage2D(n.TEXTURE_2D,we,Ze,de.width,de.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,Re,qe,de.data)):t.texImage2D(n.TEXTURE_2D,0,Ze,de.width,de.height,0,Re,qe,de.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){nt&&Tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ze,ct[0].width,ct[0].height,de.depth);for(let se=0,fe=ct.length;se<fe;se++)if(Pe=ct[se],T.format!==Vn)if(Re!==null)if(nt){if(V)if(T.layerUpdates.size>0){const Se=Df(Pe.width,Pe.height,T.format,T.type);for(const ye of T.layerUpdates){const Qe=Pe.data.subarray(ye*Se/Pe.data.BYTES_PER_ELEMENT,(ye+1)*Se/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ye,Pe.width,Pe.height,1,Re,Qe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Pe.width,Pe.height,de.depth,Re,Pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Ze,Pe.width,Pe.height,de.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Pe.width,Pe.height,de.depth,Re,qe,Pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Ze,Pe.width,Pe.height,de.depth,0,Re,qe,Pe.data)}else{nt&&Tt&&t.texStorage2D(n.TEXTURE_2D,we,Ze,ct[0].width,ct[0].height);for(let se=0,fe=ct.length;se<fe;se++)Pe=ct[se],T.format!==Vn?Re!==null?nt?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Pe.width,Pe.height,Re,Pe.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Ze,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?V&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Pe.width,Pe.height,Re,qe,Pe.data):t.texImage2D(n.TEXTURE_2D,se,Ze,Pe.width,Pe.height,0,Re,qe,Pe.data)}else if(T.isDataArrayTexture)if(nt){if(Tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ze,de.width,de.height,de.depth),V)if(T.layerUpdates.size>0){const se=Df(de.width,de.height,T.format,T.type);for(const fe of T.layerUpdates){const Se=de.data.subarray(fe*se/de.data.BYTES_PER_ELEMENT,(fe+1)*se/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,de.width,de.height,1,Re,qe,Se)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Re,qe,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ze,de.width,de.height,de.depth,0,Re,qe,de.data);else if(T.isData3DTexture)nt?(Tt&&t.texStorage3D(n.TEXTURE_3D,we,Ze,de.width,de.height,de.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Re,qe,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ze,de.width,de.height,de.depth,0,Re,qe,de.data);else if(T.isFramebufferTexture){if(Tt)if(nt)t.texStorage2D(n.TEXTURE_2D,we,Ze,de.width,de.height);else{let se=de.width,fe=de.height;for(let Se=0;Se<we;Se++)t.texImage2D(n.TEXTURE_2D,Se,Ze,se,fe,0,Re,qe,null),se>>=1,fe>>=1}}else if(ct.length>0){if(nt&&Tt){const se=We(ct[0]);t.texStorage2D(n.TEXTURE_2D,we,Ze,se.width,se.height)}for(let se=0,fe=ct.length;se<fe;se++)Pe=ct[se],nt?V&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Re,qe,Pe):t.texImage2D(n.TEXTURE_2D,se,Ze,Re,qe,Pe);T.generateMipmaps=!1}else if(nt){if(Tt){const se=We(de);t.texStorage2D(n.TEXTURE_2D,we,Ze,se.width,se.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,qe,de)}else t.texImage2D(n.TEXTURE_2D,0,Ze,Re,qe,de);v(T)&&p(ce),Ge.__version=re.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ae(U,T,K){if(T.image.length!==6)return;const ce=ze(U,T),ue=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+K);const re=i.get(ue);if(ue.version!==re.__version||ce===!0){t.activeTexture(n.TEXTURE0+K);const Ge=ut.getPrimaries(ut.workingColorSpace),be=T.colorSpace===Pi?null:ut.getPrimaries(T.colorSpace),Ee=T.colorSpace===Pi||Ge===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const ht=T.isCompressedTexture||T.image[0].isCompressedTexture,de=T.image[0]&&T.image[0].isDataTexture,Re=[];for(let fe=0;fe<6;fe++)!ht&&!de?Re[fe]=_(T.image[fe],!0,s.maxCubemapSize):Re[fe]=de?T.image[fe].image:T.image[fe],Re[fe]=Pt(T,Re[fe]);const qe=Re[0],Ze=o.convert(T.format,T.colorSpace),Pe=o.convert(T.type),ct=x(T.internalFormat,Ze,Pe,T.colorSpace),nt=T.isVideoTexture!==!0,Tt=re.__version===void 0||ce===!0,V=ue.dataReady;let we=E(T,qe);He(n.TEXTURE_CUBE_MAP,T);let se;if(ht){nt&&Tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,ct,qe.width,qe.height);for(let fe=0;fe<6;fe++){se=Re[fe].mipmaps;for(let Se=0;Se<se.length;Se++){const ye=se[Se];T.format!==Vn?Ze!==null?nt?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se,0,0,ye.width,ye.height,Ze,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se,ct,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se,0,0,ye.width,ye.height,Ze,Pe,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se,ct,ye.width,ye.height,0,Ze,Pe,ye.data)}}}else{if(se=T.mipmaps,nt&&Tt){se.length>0&&we++;const fe=We(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,ct,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(de){nt?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Re[fe].width,Re[fe].height,Ze,Pe,Re[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ct,Re[fe].width,Re[fe].height,0,Ze,Pe,Re[fe].data);for(let Se=0;Se<se.length;Se++){const Qe=se[Se].image[fe].image;nt?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se+1,0,0,Qe.width,Qe.height,Ze,Pe,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se+1,ct,Qe.width,Qe.height,0,Ze,Pe,Qe.data)}}else{nt?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ze,Pe,Re[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ct,Ze,Pe,Re[fe]);for(let Se=0;Se<se.length;Se++){const ye=se[Se];nt?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se+1,0,0,Ze,Pe,ye.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se+1,ct,Ze,Pe,ye.image[fe])}}}v(T)&&p(n.TEXTURE_CUBE_MAP),re.__version=ue.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function X(U,T,K,ce,ue,re){const Ge=o.convert(K.format,K.colorSpace),be=o.convert(K.type),Ee=x(K.internalFormat,Ge,be,K.colorSpace),ht=i.get(T),de=i.get(K);if(de.__renderTarget=T,!ht.__hasExternalTextures){const Re=Math.max(1,T.width>>re),qe=Math.max(1,T.height>>re);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,re,Ee,Re,qe,T.depth,0,Ge,be,null):t.texImage2D(ue,re,Ee,Re,qe,0,Ge,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),ot(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ue,de.__webglTexture,0,at(T)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ue,de.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(U,T,K){if(n.bindRenderbuffer(n.RENDERBUFFER,U),T.depthBuffer){const ce=T.depthTexture,ue=ce&&ce.isDepthTexture?ce.type:null,re=b(T.stencilBuffer,ue),Ge=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=at(T);ot(T)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,re,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,re,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ge,n.RENDERBUFFER,U)}else{const ce=T.textures;for(let ue=0;ue<ce.length;ue++){const re=ce[ue],Ge=o.convert(re.format,re.colorSpace),be=o.convert(re.type),Ee=x(re.internalFormat,Ge,be,re.colorSpace),ht=at(T);K&&ot(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Ee,T.width,T.height):ot(T)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function q(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ce=i.get(T.depthTexture);ce.__renderTarget=T,(!ce.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ee(T.depthTexture,0);const ue=ce.__webglTexture,re=at(T);if(T.depthTexture.format===ks)ot(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(T.depthTexture.format===Xs)ot(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Z(U){const T=i.get(U),K=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const ce=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){const ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",ue)};ce.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=ce}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");q(T.__webglFramebuffer,U)}else if(K){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=n.createRenderbuffer(),te(T.__webglDepthbuffer[ce],U,!1);else{const ue=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,re)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),te(T.__webglDepthbuffer,U,!1);else{const ce=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(U,T,K){const ce=i.get(U);T!==void 0&&X(ce.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Z(U)}function Le(U){const T=U.texture,K=i.get(U),ce=i.get(T);U.addEventListener("dispose",A);const ue=U.textures,re=U.isWebGLCubeRenderTarget===!0,Ge=ue.length>1;if(Ge||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=T.version,a.memory.textures++),re){K.__webglFramebuffer=[];for(let be=0;be<6;be++)if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[be]=[];for(let Ee=0;Ee<T.mipmaps.length;Ee++)K.__webglFramebuffer[be][Ee]=n.createFramebuffer()}else K.__webglFramebuffer[be]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let be=0;be<T.mipmaps.length;be++)K.__webglFramebuffer[be]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Ge)for(let be=0,Ee=ue.length;be<Ee;be++){const ht=i.get(ue[be]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&ot(U)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let be=0;be<ue.length;be++){const Ee=ue[be];K.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[be]);const ht=o.convert(Ee.format,Ee.colorSpace),de=o.convert(Ee.type),Re=x(Ee.internalFormat,ht,de,Ee.colorSpace,U.isXRRenderTarget===!0),qe=at(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,Re,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,K.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),te(K.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),He(n.TEXTURE_CUBE_MAP,T);for(let be=0;be<6;be++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)X(K.__webglFramebuffer[be][Ee],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ee);else X(K.__webglFramebuffer[be],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);v(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let be=0,Ee=ue.length;be<Ee;be++){const ht=ue[be],de=i.get(ht);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),He(n.TEXTURE_2D,ht),X(K.__webglFramebuffer,U,ht,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,0),v(ht)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(be=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,ce.__webglTexture),He(be,T),T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)X(K.__webglFramebuffer[Ee],U,T,n.COLOR_ATTACHMENT0,be,Ee);else X(K.__webglFramebuffer,U,T,n.COLOR_ATTACHMENT0,be,0);v(T)&&p(be),t.unbindTexture()}U.depthBuffer&&Z(U)}function Fe(U){const T=U.textures;for(let K=0,ce=T.length;K<ce;K++){const ue=T[K];if(v(ue)){const re=w(U),Ge=i.get(ue).__webglTexture;t.bindTexture(re,Ge),p(re),t.unbindTexture()}}}const gt=[],G=[];function Ot(U){if(U.samples>0){if(ot(U)===!1){const T=U.textures,K=U.width,ce=U.height;let ue=n.COLOR_BUFFER_BIT;const re=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=i.get(U),be=T.length>1;if(be)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ee]);const ht=i.get(T[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,K,ce,0,0,K,ce,ue,n.NEAREST),l===!0&&(gt.length=0,G.length=0,gt.push(n.COLOR_ATTACHMENT0+Ee),U.depthBuffer&&U.resolveDepthBuffer===!1&&(gt.push(re),G.push(re),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ee]);const ht=i.get(T[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,ht,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const T=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function at(U){return Math.min(s.maxSamples,U.samples)}function ot(U){const T=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ye(U){const T=a.render.frame;u.get(U)!==T&&(u.set(U,T),U.update())}function Pt(U,T){const K=U.colorSpace,ce=U.format,ue=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==Js&&K!==Pi&&(ut.getTransfer(K)===bt?(ce!==Vn||ue!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}function We(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=B,this.setTexture2D=ee,this.setTexture2DArray=ie,this.setTexture3D=le,this.setTextureCube=Q,this.rebindTextures=he,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=X,this.useMultisampledRTT=ot}function X1(n,e){function t(i,s=Pi){let o;const a=ut.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yu)return n.BYTE;if(i===Mu)return n.SHORT;if(i===Io)return n.UNSIGNED_SHORT;if(i===Yl)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===Tu)return n.ALPHA;if(i===Eu)return n.RGB;if(i===Vn)return n.RGBA;if(i===Au)return n.LUMINANCE;if(i===Cu)return n.LUMINANCE_ALPHA;if(i===ks)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===$l)return n.RED;if(i===Kl)return n.RED_INTEGER;if(i===Ru)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===Jl)return n.RGBA_INTEGER;if(i===Ta||i===Ea||i===Aa||i===Ca)if(a===bt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ta)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ta)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ea)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===sl||i===ol||i===al)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===il)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ol)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===al)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===ll||i===cl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===rl||i===ll)return a===bt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===cl)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fl||i===ul||i===hl||i===dl||i===pl||i===ml||i===gl||i===vl||i===_l||i===xl||i===wl||i===bl||i===yl||i===Ml)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===fl)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bl)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return a===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ra||i===Sl||i===Tl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Ra)return a===bt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pu||i===El||i===Al||i===Cl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Ra)return o.COMPRESSED_RED_RGTC1_EXT;if(i===El)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Y1 extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ae extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q1={type:"move"};class Ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),p=this._getHandJoint(c,_);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(q1)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`;class K1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new rn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Qt({vertexShader:Z1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new lt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class j1 extends Qs{constructor(e,t){super();const i=this;let s=null,o=1,a=null,r="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null;const _=new K1,v=t.getContextAttributes();let p=null,w=null;const x=[],b=[],E=new ge;let C=null;const A=new Sn;A.viewport=new St;const R=new Sn;R.viewport=new St;const M=[A,R],y=new Y1;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ae=x[ne];return ae===void 0&&(ae=new Ar,x[ne]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(ne){let ae=x[ne];return ae===void 0&&(ae=new Ar,x[ne]=ae),ae.getGripSpace()},this.getHand=function(ne){let ae=x[ne];return ae===void 0&&(ae=new Ar,x[ne]=ae),ae.getHandSpace()};function F(ne){const ae=b.indexOf(ne.inputSource);if(ae===-1)return;const X=x[ae];X!==void 0&&(X.update(ne.inputSource,ne.frame,c||a),X.dispatchEvent({type:ne.type,data:ne.inputSource}))}function $(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ee);for(let ne=0;ne<x.length;ne++){const ae=b[ne];ae!==null&&(b[ne]=null,x[ne].disconnect(ae))}L=null,B=null,_.reset(),e.setRenderTarget(p),d=null,h=null,f=null,s=null,w=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){const ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Nn(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ae=null,X=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?Xs:ks,X=v.stencil?Ws:ns);const q={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:o};f=new XRWebGLBinding(s,t),h=f.createProjectionLayer(q),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Nn(h.textureWidth,h.textureHeight,{format:Vn,type:vi,depthTexture:new Xu(h.textureWidth,h.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(ne){for(let ae=0;ae<ne.removed.length;ae++){const X=ne.removed[ae],te=b.indexOf(X);te>=0&&(b[te]=null,x[te].disconnect(X))}for(let ae=0;ae<ne.added.length;ae++){const X=ne.added[ae];let te=b.indexOf(X);if(te===-1){for(let Z=0;Z<x.length;Z++)if(Z>=b.length){b.push(X),te=Z;break}else if(b[Z]===null){b[Z]=X,te=Z;break}if(te===-1)break}const q=x[te];q&&q.connect(X)}}const ie=new O,le=new O;function Q(ne,ae,X){ie.setFromMatrixPosition(ae.matrixWorld),le.setFromMatrixPosition(X.matrixWorld);const te=ie.distanceTo(le),q=ae.projectionMatrix.elements,Z=X.projectionMatrix.elements,he=q[14]/(q[10]-1),Le=q[14]/(q[10]+1),Fe=(q[9]+1)/q[5],gt=(q[9]-1)/q[5],G=(q[8]-1)/q[0],Ot=(Z[8]+1)/Z[0],at=he*G,ot=he*Ot,Ye=te/(-G+Ot),Pt=Ye*-G;if(ae.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Pt),ne.translateZ(Ye),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),q[10]===-1)ne.projectionMatrix.copy(ae.projectionMatrix),ne.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const We=he+Ye,U=Le+Ye,T=at-Pt,K=ot+(te-Pt),ce=Fe*Le/U*We,ue=gt*Le/U*We;ne.projectionMatrix.makePerspective(T,K,ce,ue,We,U),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function me(ne,ae){ae===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ae.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ae=ne.near,X=ne.far;_.texture!==null&&(_.depthNear>0&&(ae=_.depthNear),_.depthFar>0&&(X=_.depthFar)),y.near=R.near=A.near=ae,y.far=R.far=A.far=X,(L!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,B=y.far),A.layers.mask=ne.layers.mask|2,R.layers.mask=ne.layers.mask|4,y.layers.mask=A.layers.mask|R.layers.mask;const te=ne.parent,q=y.cameras;me(y,te);for(let Z=0;Z<q.length;Z++)me(q[Z],te);q.length===2?Q(y,A,R):y.projectionMatrix.copy(A.projectionMatrix),xe(ne,y,te)};function xe(ne,ae,X){X===null?ne.matrix.copy(ae.matrixWorld):(ne.matrix.copy(X.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ae.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ae.projectionMatrix),ne.projectionMatrixInverse.copy(ae.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Pl*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ne){l=ne,h!==null&&(h.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Ce=null;function He(ne,ae){if(u=ae.getViewerPose(c||a),g=ae,u!==null){const X=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let te=!1;X.length!==y.cameras.length&&(y.cameras.length=0,te=!0);for(let Z=0;Z<X.length;Z++){const he=X[Z];let Le=null;if(d!==null)Le=d.getViewport(he);else{const gt=f.getViewSubImage(h,he);Le=gt.viewport,Z===0&&(e.setRenderTargetTextures(w,gt.colorTexture,h.ignoreDepthValues?void 0:gt.depthStencilTexture),e.setRenderTarget(w))}let Fe=M[Z];Fe===void 0&&(Fe=new Sn,Fe.layers.enable(Z),Fe.viewport=new St,M[Z]=Fe),Fe.matrix.fromArray(he.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(he.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Le.x,Le.y,Le.width,Le.height),Z===0&&(y.matrix.copy(Fe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),te===!0&&y.cameras.push(Fe)}const q=s.enabledFeatures;if(q&&q.includes("depth-sensing")){const Z=f.getDepthInformation(X[0]);Z&&Z.isValid&&Z.texture&&_.init(e,Z,s.renderState)}}for(let X=0;X<x.length;X++){const te=b[X],q=x[X];te!==null&&q!==void 0&&q.update(te,ae,c||a)}Ce&&Ce(ne,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),g=null}const ze=new Wu;ze.setAnimationLoop(He),this.setAnimationLoop=function(ne){Ce=ne},this.dispose=function(){}}}const Xi=new Qn,J1=new mt;function Q1(n,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,Gu(n)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,w,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(v,p):p.isMeshToonMaterial?(o(v,p),f(v,p)):p.isMeshPhongMaterial?(o(v,p),u(v,p)):p.isMeshStandardMaterial?(o(v,p),h(v,p),p.isMeshPhysicalMaterial&&d(v,p,b)):p.isMeshMatcapMaterial?(o(v,p),g(v,p)):p.isMeshDepthMaterial?o(v,p):p.isMeshDistanceMaterial?(o(v,p),_(v,p)):p.isMeshNormalMaterial?o(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&r(v,p)):p.isPointsMaterial?l(v,p,w,x):p.isSpriteMaterial?c(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===dn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===dn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const w=e.get(p),x=w.envMap,b=w.envMapRotation;x&&(v.envMap.value=x,Xi.copy(b),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),v.envMapRotation.value.setFromMatrix4(J1.makeRotationFromEuler(Xi)),v.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function r(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,w,x){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*w,v.scale.value=x*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function f(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function h(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function d(v,p,w){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=w.texture,v.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,p){p.matcap&&(v.matcap.value=p.matcap)}function _(v,p){const w=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(w.matrixWorld),v.nearDistance.value=w.shadow.camera.near,v.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e2(n,e,t,i){let s={},o={},a=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const b=x.program;i.uniformBlockBinding(w,b)}function c(w,x){let b=s[w.id];b===void 0&&(g(w),b=u(w),s[w.id]=b,w.addEventListener("dispose",v));const E=x.program;i.updateUBOMapping(w,E);const C=e.render.frame;o[w.id]!==C&&(h(w),o[w.id]=C)}function u(w){const x=f();w.__bindingPointIndex=x;const b=n.createBuffer(),E=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,b),b}function f(){for(let w=0;w<r;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const x=s[w.id],b=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let C=0,A=b.length;C<A;C++){const R=Array.isArray(b[C])?b[C]:[b[C]];for(let M=0,y=R.length;M<y;M++){const L=R[M];if(d(L,C,M,E)===!0){const B=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let $=0;for(let ee=0;ee<F.length;ee++){const ie=F[ee],le=_(ie);typeof ie=="number"||typeof ie=="boolean"?(L.__data[0]=ie,n.bufferSubData(n.UNIFORM_BUFFER,B+$,L.__data)):ie.isMatrix3?(L.__data[0]=ie.elements[0],L.__data[1]=ie.elements[1],L.__data[2]=ie.elements[2],L.__data[3]=0,L.__data[4]=ie.elements[3],L.__data[5]=ie.elements[4],L.__data[6]=ie.elements[5],L.__data[7]=0,L.__data[8]=ie.elements[6],L.__data[9]=ie.elements[7],L.__data[10]=ie.elements[8],L.__data[11]=0):(ie.toArray(L.__data,$),$+=le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,x,b,E){const C=w.value,A=x+"_"+b;if(E[A]===void 0)return typeof C=="number"||typeof C=="boolean"?E[A]=C:E[A]=C.clone(),!0;{const R=E[A];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return E[A]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function g(w){const x=w.uniforms;let b=0;const E=16;for(let A=0,R=x.length;A<R;A++){const M=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,L=M.length;y<L;y++){const B=M[y],F=Array.isArray(B.value)?B.value:[B.value];for(let $=0,ee=F.length;$<ee;$++){const ie=F[$],le=_(ie),Q=b%E,me=Q%le.boundary,xe=Q+me;b+=me,xe!==0&&E-xe<le.storage&&(b+=E-xe),B.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=le.storage}}}const C=b%E;return C>0&&(b+=E-C),w.__size=b,w.__cache={},this}function _(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function v(w){const x=w.target;x.removeEventListener("dispose",v);const b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function p(){for(const w in s)n.deleteBuffer(s[w]);a=[],s={},o={}}return{bind:l,update:c,dispose:p}}class t2{constructor(e={}){const{canvas:t=Wd(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let v=null,p=null;const w=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=Di,this.toneMappingExposure=1;const b=this;let E=!1,C=0,A=0,R=null,M=-1,y=null;const L=new St,B=new St;let F=null;const $=new Be(0);let ee=0,ie=t.width,le=t.height,Q=1,me=null,xe=null;const Ce=new St(0,0,ie,le),He=new St(0,0,ie,le);let ze=!1;const ne=new Ql;let ae=!1,X=!1;const te=new mt,q=new mt,Z=new O,he=new St,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function gt(){return R===null?Q:1}let G=i;function Ot(P,H){return t.getContext(P,H)}try{const P={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wl}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ye,!1),G===null){const H="webgl2";if(G=Ot(H,P),G===null)throw Ot(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let at,ot,Ye,Pt,We,U,T,K,ce,ue,re,Ge,be,Ee,ht,de,Re,qe,Ze,Pe,ct,nt,Tt,V;function we(){at=new ag(G),at.init(),nt=new X1(G,at),ot=new eg(G,at,e,nt),Ye=new V1(G,at),ot.reverseDepthBuffer&&h&&Ye.buffers.depth.setReversed(!0),Pt=new cg(G),We=new A1,U=new W1(G,at,Ye,We,ot,nt,Pt),T=new ng(b),K=new og(b),ce=new g0(G),Tt=new Jm(G,ce),ue=new rg(G,ce,Pt,Tt),re=new ug(G,ue,ce,Pt),Ze=new fg(G,ot,U),de=new tg(We),Ge=new E1(b,T,K,at,ot,Tt,de),be=new Q1(b,We),Ee=new R1,ht=new U1(at),qe=new jm(b,T,K,Ye,re,d,l),Re=new z1(b,re,ot),V=new e2(G,Pt,ot,Ye),Pe=new Qm(G,at,Pt),ct=new lg(G,at,Pt),Pt.programs=Ge.programs,b.capabilities=ot,b.extensions=at,b.properties=We,b.renderLists=Ee,b.shadowMap=Re,b.state=Ye,b.info=Pt}we();const se=new j1(b,G);this.xr=se,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const P=at.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=at.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(P){P!==void 0&&(Q=P,this.setSize(ie,le,!1))},this.getSize=function(P){return P.set(ie,le)},this.setSize=function(P,H,j=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=P,le=H,t.width=Math.floor(P*Q),t.height=Math.floor(H*Q),j===!0&&(t.style.width=P+"px",t.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(ie*Q,le*Q).floor()},this.setDrawingBufferSize=function(P,H,j){ie=P,le=H,Q=j,t.width=Math.floor(P*j),t.height=Math.floor(H*j),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(Ce)},this.setViewport=function(P,H,j,J){P.isVector4?Ce.set(P.x,P.y,P.z,P.w):Ce.set(P,H,j,J),Ye.viewport(L.copy(Ce).multiplyScalar(Q).round())},this.getScissor=function(P){return P.copy(He)},this.setScissor=function(P,H,j,J){P.isVector4?He.set(P.x,P.y,P.z,P.w):He.set(P,H,j,J),Ye.scissor(B.copy(He).multiplyScalar(Q).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(P){Ye.setScissorTest(ze=P)},this.setOpaqueSort=function(P){me=P},this.setTransparentSort=function(P){xe=P},this.getClearColor=function(P){return P.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(P=!0,H=!0,j=!0){let J=0;if(P){let W=!1;if(R!==null){const pe=R.texture.format;W=pe===Jl||pe===jl||pe===Kl}if(W){const pe=R.texture.type,Me=pe===vi||pe===ns||pe===Io||pe===Ws||pe===ql||pe===Zl,Ue=qe.getClearColor(),ke=qe.getClearAlpha(),Ke=Ue.r,et=Ue.g,Oe=Ue.b;Me?(g[0]=Ke,g[1]=et,g[2]=Oe,g[3]=ke,G.clearBufferuiv(G.COLOR,0,g)):(_[0]=Ke,_[1]=et,_[2]=Oe,_[3]=ke,G.clearBufferiv(G.COLOR,0,_))}else J|=G.COLOR_BUFFER_BIT}H&&(J|=G.DEPTH_BUFFER_BIT),j&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ee.dispose(),ht.dispose(),We.dispose(),T.dispose(),K.dispose(),re.dispose(),Tt.dispose(),V.dispose(),Ge.dispose(),se.dispose(),se.removeEventListener("sessionstart",Rc),se.removeEventListener("sessionend",Pc),Bi.stop()};function fe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const P=Pt.autoReset,H=Re.enabled,j=Re.autoUpdate,J=Re.needsUpdate,W=Re.type;we(),Pt.autoReset=P,Re.enabled=H,Re.autoUpdate=j,Re.needsUpdate=J,Re.type=W}function ye(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Qe(P){const H=P.target;H.removeEventListener("dispose",Qe),Ft(H)}function Ft(P){tn(P),We.remove(P)}function tn(P){const H=We.get(P).programs;H!==void 0&&(H.forEach(function(j){Ge.releaseProgram(j)}),P.isShaderMaterial&&Ge.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,j,J,W,pe){H===null&&(H=Le);const Me=W.isMesh&&W.matrixWorld.determinant()<0,Ue=od(P,H,j,J,W);Ye.setMaterial(J,Me);let ke=j.index,Ke=1;if(J.wireframe===!0){if(ke=ue.getWireframeAttribute(j),ke===void 0)return;Ke=2}const et=j.drawRange,Oe=j.attributes.position;let dt=et.start*Ke,Et=(et.start+et.count)*Ke;pe!==null&&(dt=Math.max(dt,pe.start*Ke),Et=Math.min(Et,(pe.start+pe.count)*Ke)),ke!==null?(dt=Math.max(dt,0),Et=Math.min(Et,ke.count)):Oe!=null&&(dt=Math.max(dt,0),Et=Math.min(Et,Oe.count));const Lt=Et-dt;if(Lt<0||Lt===1/0)return;Tt.setup(W,J,Ue,j,ke);let mn,vt=Pe;if(ke!==null&&(mn=ce.get(ke),vt=ct,vt.setIndex(mn)),W.isMesh)J.wireframe===!0?(Ye.setLineWidth(J.wireframeLinewidth*gt()),vt.setMode(G.LINES)):vt.setMode(G.TRIANGLES);else if(W.isLine){let Ve=J.linewidth;Ve===void 0&&(Ve=1),Ye.setLineWidth(Ve*gt()),W.isLineSegments?vt.setMode(G.LINES):W.isLineLoop?vt.setMode(G.LINE_LOOP):vt.setMode(G.LINE_STRIP)}else W.isPoints?vt.setMode(G.POINTS):W.isSprite&&vt.setMode(G.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)vt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))vt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ve=W._multiDrawStarts,ii=W._multiDrawCounts,_t=W._multiDrawCount,kn=ke?ce.get(ke).bytesPerElement:1,fs=We.get(J).currentProgram.getUniforms();for(let xn=0;xn<_t;xn++)fs.setValue(G,"_gl_DrawID",xn),vt.render(Ve[xn]/kn,ii[xn])}else if(W.isInstancedMesh)vt.renderInstances(dt,Lt,W.count);else if(j.isInstancedBufferGeometry){const Ve=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ii=Math.min(j.instanceCount,Ve);vt.renderInstances(dt,Lt,ii)}else vt.render(dt,Lt)};function wt(P,H,j){P.transparent===!0&&P.side===rt&&P.forceSinglePass===!1?(P.side=dn,P.needsUpdate=!0,Ho(P,H,j),P.side=Xn,P.needsUpdate=!0,Ho(P,H,j),P.side=rt):Ho(P,H,j)}this.compile=function(P,H,j=null){j===null&&(j=P),p=ht.get(j),p.init(H),x.push(p),j.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),P!==j&&P.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const J=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const pe=W.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){const Ue=pe[Me];wt(Ue,j,W),J.add(Ue)}else wt(pe,j,W),J.add(pe)}),x.pop(),p=null,J},this.compileAsync=function(P,H,j=null){const J=this.compile(P,H,j);return new Promise(W=>{function pe(){if(J.forEach(function(Me){We.get(Me).currentProgram.isReady()&&J.delete(Me)}),J.size===0){W(P);return}setTimeout(pe,10)}at.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Un=null;function ni(P){Un&&Un(P)}function Rc(){Bi.stop()}function Pc(){Bi.start()}const Bi=new Wu;Bi.setAnimationLoop(ni),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(P){Un=P,se.setAnimationLoop(P),P===null?Bi.stop():Bi.start()},se.addEventListener("sessionstart",Rc),se.addEventListener("sessionend",Pc),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(H),H=se.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,H,R),p=ht.get(P,x.length),p.init(H),x.push(p),q.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ne.setFromProjectionMatrix(q),X=this.localClippingEnabled,ae=de.init(this.clippingPlanes,X),v=Ee.get(P,w.length),v.init(),w.push(v),se.enabled===!0&&se.isPresenting===!0){const pe=b.xr.getDepthSensingMesh();pe!==null&&ja(pe,H,-1/0,b.sortObjects)}ja(P,H,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(me,xe),Fe=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Fe&&qe.addToRenderList(v,P),this.info.render.frame++,ae===!0&&de.beginShadows();const j=p.state.shadowsArray;Re.render(j,P,H),ae===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=v.opaque,W=v.transmissive;if(p.setupLights(),H.isArrayCamera){const pe=H.cameras;if(W.length>0)for(let Me=0,Ue=pe.length;Me<Ue;Me++){const ke=pe[Me];Ic(J,W,P,ke)}Fe&&qe.render(P);for(let Me=0,Ue=pe.length;Me<Ue;Me++){const ke=pe[Me];Lc(v,P,ke,ke.viewport)}}else W.length>0&&Ic(J,W,P,H),Fe&&qe.render(P),Lc(v,P,H);R!==null&&(U.updateMultisampleRenderTarget(R),U.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(b,P,H),Tt.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],ae===!0&&de.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?v=w[w.length-1]:v=null};function ja(P,H,j,J){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ne.intersectsSprite(P)){J&&he.setFromMatrixPosition(P.matrixWorld).applyMatrix4(q);const Me=re.update(P),Ue=P.material;Ue.visible&&v.push(P,Me,Ue,j,he.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ne.intersectsObject(P))){const Me=re.update(P),Ue=P.material;if(J&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),he.copy(P.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),he.copy(Me.boundingSphere.center)),he.applyMatrix4(P.matrixWorld).applyMatrix4(q)),Array.isArray(Ue)){const ke=Me.groups;for(let Ke=0,et=ke.length;Ke<et;Ke++){const Oe=ke[Ke],dt=Ue[Oe.materialIndex];dt&&dt.visible&&v.push(P,Me,dt,j,he.z,Oe)}}else Ue.visible&&v.push(P,Me,Ue,j,he.z,null)}}const pe=P.children;for(let Me=0,Ue=pe.length;Me<Ue;Me++)ja(pe[Me],H,j,J)}function Lc(P,H,j,J){const W=P.opaque,pe=P.transmissive,Me=P.transparent;p.setupLightsView(j),ae===!0&&de.setGlobalState(b.clippingPlanes,j),J&&Ye.viewport(L.copy(J)),W.length>0&&Vo(W,H,j),pe.length>0&&Vo(pe,H,j),Me.length>0&&Vo(Me,H,j),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function Ic(P,H,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Nn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Jn:vi,minFilter:Qi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const pe=p.state.transmissionRenderTarget[J.id],Me=J.viewport||L;pe.setSize(Me.z,Me.w);const Ue=b.getRenderTarget();b.setRenderTarget(pe),b.getClearColor($),ee=b.getClearAlpha(),ee<1&&b.setClearColor(16777215,.5),b.clear(),Fe&&qe.render(j);const ke=b.toneMapping;b.toneMapping=Di;const Ke=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),ae===!0&&de.setGlobalState(b.clippingPlanes,J),Vo(P,j,J),U.updateMultisampleRenderTarget(pe),U.updateRenderTargetMipmap(pe),at.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Oe=0,dt=H.length;Oe<dt;Oe++){const Et=H[Oe],Lt=Et.object,mn=Et.geometry,vt=Et.material,Ve=Et.group;if(vt.side===rt&&Lt.layers.test(J.layers)){const ii=vt.side;vt.side=dn,vt.needsUpdate=!0,Dc(Lt,j,J,mn,vt,Ve),vt.side=ii,vt.needsUpdate=!0,et=!0}}et===!0&&(U.updateMultisampleRenderTarget(pe),U.updateRenderTargetMipmap(pe))}b.setRenderTarget(Ue),b.setClearColor($,ee),Ke!==void 0&&(J.viewport=Ke),b.toneMapping=ke}function Vo(P,H,j){const J=H.isScene===!0?H.overrideMaterial:null;for(let W=0,pe=P.length;W<pe;W++){const Me=P[W],Ue=Me.object,ke=Me.geometry,Ke=J===null?Me.material:J,et=Me.group;Ue.layers.test(j.layers)&&Dc(Ue,H,j,ke,Ke,et)}}function Dc(P,H,j,J,W,pe){P.onBeforeRender(b,H,j,J,W,pe),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(b,H,j,J,P,pe),W.transparent===!0&&W.side===rt&&W.forceSinglePass===!1?(W.side=dn,W.needsUpdate=!0,b.renderBufferDirect(j,H,J,W,P,pe),W.side=Xn,W.needsUpdate=!0,b.renderBufferDirect(j,H,J,W,P,pe),W.side=rt):b.renderBufferDirect(j,H,J,W,P,pe),P.onAfterRender(b,H,j,J,W,pe)}function Ho(P,H,j){H.isScene!==!0&&(H=Le);const J=We.get(P),W=p.state.lights,pe=p.state.shadowsArray,Me=W.state.version,Ue=Ge.getParameters(P,W.state,pe,H,j),ke=Ge.getProgramCacheKey(Ue);let Ke=J.programs;J.environment=P.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(P.isMeshStandardMaterial?K:T).get(P.envMap||J.environment),J.envMapRotation=J.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",Qe),Ke=new Map,J.programs=Ke);let et=Ke.get(ke);if(et!==void 0){if(J.currentProgram===et&&J.lightsStateVersion===Me)return Uc(P,Ue),et}else Ue.uniforms=Ge.getUniforms(P),P.onBeforeCompile(Ue,b),et=Ge.acquireProgram(Ue,ke),Ke.set(ke,et),J.uniforms=Ue.uniforms;const Oe=J.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Oe.clippingPlanes=de.uniform),Uc(P,Ue),J.needsLights=rd(P),J.lightsStateVersion=Me,J.needsLights&&(Oe.ambientLightColor.value=W.state.ambient,Oe.lightProbe.value=W.state.probe,Oe.directionalLights.value=W.state.directional,Oe.directionalLightShadows.value=W.state.directionalShadow,Oe.spotLights.value=W.state.spot,Oe.spotLightShadows.value=W.state.spotShadow,Oe.rectAreaLights.value=W.state.rectArea,Oe.ltc_1.value=W.state.rectAreaLTC1,Oe.ltc_2.value=W.state.rectAreaLTC2,Oe.pointLights.value=W.state.point,Oe.pointLightShadows.value=W.state.pointShadow,Oe.hemisphereLights.value=W.state.hemi,Oe.directionalShadowMap.value=W.state.directionalShadowMap,Oe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Oe.spotShadowMap.value=W.state.spotShadowMap,Oe.spotLightMatrix.value=W.state.spotLightMatrix,Oe.spotLightMap.value=W.state.spotLightMap,Oe.pointShadowMap.value=W.state.pointShadowMap,Oe.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=et,J.uniformsList=null,et}function Nc(P){if(P.uniformsList===null){const H=P.currentProgram.getUniforms();P.uniformsList=Pa.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Uc(P,H){const j=We.get(P);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function od(P,H,j,J,W){H.isScene!==!0&&(H=Le),U.resetTextureUnits();const pe=H.fog,Me=J.isMeshStandardMaterial?H.environment:null,Ue=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Js,ke=(J.isMeshStandardMaterial?K:T).get(J.envMap||Me),Ke=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,et=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Oe=!!j.morphAttributes.position,dt=!!j.morphAttributes.normal,Et=!!j.morphAttributes.color;let Lt=Di;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Lt=b.toneMapping);const mn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,vt=mn!==void 0?mn.length:0,Ve=We.get(J),ii=p.state.lights;if(ae===!0&&(X===!0||P!==y)){const Cn=P===y&&J.id===M;de.setState(J,P,Cn)}let _t=!1;J.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==ii.state.version||Ve.outputColorSpace!==Ue||W.isBatchedMesh&&Ve.batching===!1||!W.isBatchedMesh&&Ve.batching===!0||W.isBatchedMesh&&Ve.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ve.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ve.instancing===!1||!W.isInstancedMesh&&Ve.instancing===!0||W.isSkinnedMesh&&Ve.skinning===!1||!W.isSkinnedMesh&&Ve.skinning===!0||W.isInstancedMesh&&Ve.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ve.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ve.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ve.instancingMorph===!1&&W.morphTexture!==null||Ve.envMap!==ke||J.fog===!0&&Ve.fog!==pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==de.numPlanes||Ve.numIntersection!==de.numIntersection)||Ve.vertexAlphas!==Ke||Ve.vertexTangents!==et||Ve.morphTargets!==Oe||Ve.morphNormals!==dt||Ve.morphColors!==Et||Ve.toneMapping!==Lt||Ve.morphTargetsCount!==vt)&&(_t=!0):(_t=!0,Ve.__version=J.version);let kn=Ve.currentProgram;_t===!0&&(kn=Ho(J,H,W));let fs=!1,xn=!1,so=!1;const It=kn.getUniforms(),qn=Ve.uniforms;if(Ye.useProgram(kn.program)&&(fs=!0,xn=!0,so=!0),J.id!==M&&(M=J.id,xn=!0),fs||y!==P){Ye.buffers.depth.getReversed()?(te.copy(P.projectionMatrix),Yd(te),qd(te),It.setValue(G,"projectionMatrix",te)):It.setValue(G,"projectionMatrix",P.projectionMatrix),It.setValue(G,"viewMatrix",P.matrixWorldInverse);const xi=It.map.cameraPosition;xi!==void 0&&xi.setValue(G,Z.setFromMatrixPosition(P.matrixWorld)),ot.logarithmicDepthBuffer&&It.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&It.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,xn=!0,so=!0)}if(W.isSkinnedMesh){It.setOptional(G,W,"bindMatrix"),It.setOptional(G,W,"bindMatrixInverse");const Cn=W.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),It.setValue(G,"boneTexture",Cn.boneTexture,U))}W.isBatchedMesh&&(It.setOptional(G,W,"batchingTexture"),It.setValue(G,"batchingTexture",W._matricesTexture,U),It.setOptional(G,W,"batchingIdTexture"),It.setValue(G,"batchingIdTexture",W._indirectTexture,U),It.setOptional(G,W,"batchingColorTexture"),W._colorsTexture!==null&&It.setValue(G,"batchingColorTexture",W._colorsTexture,U));const oo=j.morphAttributes;if((oo.position!==void 0||oo.normal!==void 0||oo.color!==void 0)&&Ze.update(W,j,kn),(xn||Ve.receiveShadow!==W.receiveShadow)&&(Ve.receiveShadow=W.receiveShadow,It.setValue(G,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(qn.envMap.value=ke,qn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(qn.envMapIntensity.value=H.environmentIntensity),xn&&(It.setValue(G,"toneMappingExposure",b.toneMappingExposure),Ve.needsLights&&ad(qn,so),pe&&J.fog===!0&&be.refreshFogUniforms(qn,pe),be.refreshMaterialUniforms(qn,J,Q,le,p.state.transmissionRenderTarget[P.id]),Pa.upload(G,Nc(Ve),qn,U)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Pa.upload(G,Nc(Ve),qn,U),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&It.setValue(G,"center",W.center),It.setValue(G,"modelViewMatrix",W.modelViewMatrix),It.setValue(G,"normalMatrix",W.normalMatrix),It.setValue(G,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Cn=J.uniformsGroups;for(let xi=0,wi=Cn.length;xi<wi;xi++){const kc=Cn[xi];V.update(kc,kn),V.bind(kc,kn)}}return kn}function ad(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function rd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,H,j){We.get(P.texture).__webglTexture=H,We.get(P.depthTexture).__webglTexture=j;const J=We.get(P);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,H){const j=We.get(P);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,j=0){R=P,C=H,A=j;let J=!0,W=null,pe=!1,Me=!1;if(P){const ke=We.get(P);if(ke.__useDefaultFramebuffer!==void 0)Ye.bindFramebuffer(G.FRAMEBUFFER,null),J=!1;else if(ke.__webglFramebuffer===void 0)U.setupRenderTarget(P);else if(ke.__hasExternalTextures)U.rebindTextures(P,We.get(P.texture).__webglTexture,We.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Oe=P.depthTexture;if(ke.__boundDepthTexture!==Oe){if(Oe!==null&&We.has(Oe)&&(P.width!==Oe.image.width||P.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(P)}}const Ke=P.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Me=!0);const et=We.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(et[H])?W=et[H][j]:W=et[H],pe=!0):P.samples>0&&U.useMultisampledRTT(P)===!1?W=We.get(P).__webglMultisampledFramebuffer:Array.isArray(et)?W=et[j]:W=et,L.copy(P.viewport),B.copy(P.scissor),F=P.scissorTest}else L.copy(Ce).multiplyScalar(Q).floor(),B.copy(He).multiplyScalar(Q).floor(),F=ze;if(Ye.bindFramebuffer(G.FRAMEBUFFER,W)&&J&&Ye.drawBuffers(P,W),Ye.viewport(L),Ye.scissor(B),Ye.setScissorTest(F),pe){const ke=We.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,ke.__webglTexture,j)}else if(Me){const ke=We.get(P.texture),Ke=H||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.__webglTexture,j||0,Ke)}M=-1},this.readRenderTargetPixels=function(P,H,j,J,W,pe,Me){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=We.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Me!==void 0&&(Ue=Ue[Me]),Ue){Ye.bindFramebuffer(G.FRAMEBUFFER,Ue);try{const ke=P.texture,Ke=ke.format,et=ke.type;if(!ot.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-J&&j>=0&&j<=P.height-W&&G.readPixels(H,j,J,W,nt.convert(Ke),nt.convert(et),pe)}finally{const ke=R!==null?We.get(R).__webglFramebuffer:null;Ye.bindFramebuffer(G.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(P,H,j,J,W,pe,Me){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=We.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Me!==void 0&&(Ue=Ue[Me]),Ue){const ke=P.texture,Ke=ke.format,et=ke.type;if(!ot.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=P.width-J&&j>=0&&j<=P.height-W){Ye.bindFramebuffer(G.FRAMEBUFFER,Ue);const Oe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.bufferData(G.PIXEL_PACK_BUFFER,pe.byteLength,G.STREAM_READ),G.readPixels(H,j,J,W,nt.convert(Ke),nt.convert(et),0);const dt=R!==null?We.get(R).__webglFramebuffer:null;Ye.bindFramebuffer(G.FRAMEBUFFER,dt);const Et=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Xd(G,Et,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pe),G.deleteBuffer(Oe),G.deleteSync(Et),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,H=null,j=0){P.isTexture!==!0&&(Mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,P=arguments[1]);const J=Math.pow(2,-j),W=Math.floor(P.image.width*J),pe=Math.floor(P.image.height*J),Me=H!==null?H.x:0,Ue=H!==null?H.y:0;U.setTexture2D(P,0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,Me,Ue,W,pe),Ye.unbindTexture()},this.copyTextureToTexture=function(P,H,j=null,J=null,W=0){P.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,P=arguments[1],H=arguments[2],W=arguments[3]||0,j=null);let pe,Me,Ue,ke,Ke,et,Oe,dt,Et;const Lt=P.isCompressedTexture?P.mipmaps[W]:P.image;j!==null?(pe=j.max.x-j.min.x,Me=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,ke=j.min.x,Ke=j.min.y,et=j.isBox3?j.min.z:0):(pe=Lt.width,Me=Lt.height,Ue=Lt.depth||1,ke=0,Ke=0,et=0),J!==null?(Oe=J.x,dt=J.y,Et=J.z):(Oe=0,dt=0,Et=0);const mn=nt.convert(H.format),vt=nt.convert(H.type);let Ve;H.isData3DTexture?(U.setTexture3D(H,0),Ve=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(U.setTexture2DArray(H,0),Ve=G.TEXTURE_2D_ARRAY):(U.setTexture2D(H,0),Ve=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);const ii=G.getParameter(G.UNPACK_ROW_LENGTH),_t=G.getParameter(G.UNPACK_IMAGE_HEIGHT),kn=G.getParameter(G.UNPACK_SKIP_PIXELS),fs=G.getParameter(G.UNPACK_SKIP_ROWS),xn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Lt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ke),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ke),G.pixelStorei(G.UNPACK_SKIP_IMAGES,et);const so=P.isDataArrayTexture||P.isData3DTexture,It=H.isDataArrayTexture||H.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const qn=We.get(P),oo=We.get(H),Cn=We.get(qn.__renderTarget),xi=We.get(oo.__renderTarget);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let wi=0;wi<Ue;wi++)so&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.get(P).__webglTexture,W,et+wi),P.isDepthTexture?(It&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.get(H).__webglTexture,W,Et+wi),G.blitFramebuffer(ke,Ke,pe,Me,Oe,dt,pe,Me,G.DEPTH_BUFFER_BIT,G.NEAREST)):It?G.copyTexSubImage3D(Ve,W,Oe,dt,Et+wi,ke,Ke,pe,Me):G.copyTexSubImage2D(Ve,W,Oe,dt,Et+wi,ke,Ke,pe,Me);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else It?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(Ve,W,Oe,dt,Et,pe,Me,Ue,mn,vt,Lt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Ve,W,Oe,dt,Et,pe,Me,Ue,mn,Lt.data):G.texSubImage3D(Ve,W,Oe,dt,Et,pe,Me,Ue,mn,vt,Lt):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,W,Oe,dt,pe,Me,mn,vt,Lt.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,W,Oe,dt,Lt.width,Lt.height,mn,Lt.data):G.texSubImage2D(G.TEXTURE_2D,W,Oe,dt,pe,Me,mn,vt,Lt);G.pixelStorei(G.UNPACK_ROW_LENGTH,ii),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_t),G.pixelStorei(G.UNPACK_SKIP_PIXELS,kn),G.pixelStorei(G.UNPACK_SKIP_ROWS,fs),G.pixelStorei(G.UNPACK_SKIP_IMAGES,xn),W===0&&H.generateMipmaps&&G.generateMipmap(Ve),Ye.unbindTexture()},this.copyTextureToTexture3D=function(P,H,j=null,J=null,W=0){return P.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,J=arguments[1]||null,P=arguments[2],H=arguments[3],W=arguments[4]||0),Mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,H,j,J,W)},this.initRenderTarget=function(P){We.get(P).__webglFramebuffer===void 0&&U.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?U.setTextureCube(P,0):P.isData3DTexture?U.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?U.setTexture2DArray(P,0):U.setTexture2D(P,0),Ye.unbindTexture()},this.resetState=function(){C=0,A=0,R=null,Ye.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}class nc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=i}clone(){return new nc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class n2 extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class i2{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const un=new O;class Ga{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=$n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),o=Mt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ga(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class is extends rs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ts;const fo=new O,Es=new O,As=new O,Cs=new ge,uo=new ge,Ku=new mt,ua=new O,ho=new O,ha=new O,Nf=new ge,Cr=new ge,Uf=new ge;class qs extends kt{constructor(e=new is){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Ct;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new i2(t,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Ga(i,3,0,!1)),Ts.setAttribute("uv",new Ga(i,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),Ku.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-As.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const a=this.center;da(ua.set(-.5,-.5,0),As,a,Es,s,o),da(ho.set(.5,-.5,0),As,a,Es,s,o),da(ha.set(.5,.5,0),As,a,Es,s,o),Nf.set(0,0),Cr.set(1,0),Uf.set(1,1);let r=e.ray.intersectTriangle(ua,ho,ha,!1,fo);if(r===null&&(da(ho.set(-.5,.5,0),As,a,Es,s,o),Cr.set(0,1),r=e.ray.intersectTriangle(ua,ha,ho,!1,fo),r===null))return;const l=e.ray.origin.distanceTo(fo);l<e.near||l>e.far||t.push({distance:l,point:fo.clone(),uv:In.getInterpolation(fo,ua,ho,ha,Nf,Cr,Uf,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function da(n,e,t,i,s,o){Cs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(uo.x=o*Cs.x-s*Cs.y,uo.y=s*Cs.x+o*Cs.y):uo.copy(Cs),n.copy(e),n.x+=uo.x,n.y+=uo.y,n.applyMatrix4(Ku)}class s2 extends rn{constructor(e=null,t=1,i=1,s,o,a,r,l,c=En,u=En,f,h){super(null,a,r,l,c,u,s,o,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kf extends Kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Rs=new mt,Of=new mt,pa=[],Ff=new as,o2=new mt,po=new Y,mo=new to;class Za extends Y{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,o2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new as),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),Ff.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Ff)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new to),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),mo.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=e*o+1;for(let r=0;r<i.length;r++)i[r]=s[a+r]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(i),e.ray.intersectsSphere(mo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Rs),Of.multiplyMatrices(i,Rs),po.matrixWorld=Of,po.raycast(e,pa);for(let a=0,r=pa.length;a<r;a++){const l=pa[a];l.instanceId=o,l.object=this,t.push(l)}pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new s2(new Float32Array(s*this.count),s,this.count,$l,jn));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=s*e;o[l]=r,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ju extends rs{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Bf=new mt,Il=new ku,ma=new to,ga=new O;class a2 extends kt{constructor(e=new Ct,t=new ju){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(s),ma.radius+=o,e.ray.intersectsSphere(ma)===!1)return;Bf.copy(s).invert(),Il.copy(e.ray).applyMatrix4(Bf);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=h,_=d;g<_;g++){const v=c.getX(g);ga.fromBufferAttribute(f,v),zf(ga,v,l,s,e,t,this)}}else{const h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=h,_=d;g<_;g++)ga.fromBufferAttribute(f,g),zf(ga,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function zf(n,e,t,i,s,o,a){const r=Il.distanceSqToPoint(n);if(r<t){const l=new O;Il.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class r2 extends rn{constructor(e,t,i,s,o,a,r,l,c){super(e,t,i,s,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const o=i.length;let a;t?a=t:a=e*i[o-1];let r=0,l=o-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=i[s]-a,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(o-1);const u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=t||(a.isVector2?new ge:new O);return l.copy(r).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new O,s=[],o=[],a=[],r=new O,l=new mt;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new O)}o[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),a[d]=a[d-1].clone(),r.crossVectors(s[d-1],s[d]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos($t(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(r,g))}a[d].crossVectors(s[d],o[d])}if(t===!0){let d=Math.acos($t(o[0].dot(o[e]),-1,1));d/=e,s[0].dot(r.crossVectors(o[0],o[e]))>0&&(d=-d);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ic extends ti{constructor(e=0,t=0,i=1,s=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new ge){const i=t,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class l2 extends ic{constructor(e,t,i,s,o,a){super(e,t,i,i,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function sc(){let n=0,e=0,t=0,i=0;function s(o,a,r,l){n=o,e=r,t=-3*o+3*a-2*r-l,i=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){s(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,u,f){let h=(a-o)/c-(r-o)/(c+u)+(r-a)/u,d=(r-a)/u-(l-a)/(u+f)+(l-r)/f;h*=u,d*=u,s(a,r,h,d)},calc:function(o){const a=o*o,r=a*o;return n+e*o+t*a+i*r}}}const va=new O,Rr=new sc,Pr=new sc,Lr=new sc;class oc extends ti{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){const i=t,s=this.points,o=s.length,a=(o-(this.closed?0:1))*e;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,u;this.closed||r>0?c=s[(r-1)%o]:(va.subVectors(s[0],s[1]).add(s[0]),c=va);const f=s[r%o],h=s[(r+1)%o];if(this.closed||r+2<o?u=s[(r+2)%o]:(va.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=va),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),v<1e-4&&(v=_),Rr.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,_,v),Pr.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,_,v),Lr.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,_,v)}else this.curveType==="catmullrom"&&(Rr.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Pr.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Lr.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Rr.calc(l),Pr.calc(l),Lr.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gf(n,e,t,i,s){const o=(i-e)*.5,a=(s-t)*.5,r=n*n,l=n*r;return(2*t-2*i+o+a)*l+(-3*t+3*i-2*o-a)*r+o*n+t}function c2(n,e){const t=1-n;return t*t*e}function f2(n,e){return 2*(1-n)*n*e}function u2(n,e){return n*n*e}function Eo(n,e,t,i){return c2(n,e)+f2(n,t)+u2(n,i)}function h2(n,e){const t=1-n;return t*t*t*e}function d2(n,e){const t=1-n;return 3*t*t*n*e}function p2(n,e){return 3*(1-n)*n*n*e}function m2(n,e){return n*n*n*e}function Ao(n,e,t,i,s){return h2(n,e)+d2(n,t)+p2(n,i)+m2(n,s)}class Ju extends ti{constructor(e=new ge,t=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ge){const i=t,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(Ao(e,s.x,o.x,a.x,r.x),Ao(e,s.y,o.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class g2 extends ti{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){const i=t,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(Ao(e,s.x,o.x,a.x,r.x),Ao(e,s.y,o.y,a.y,r.y),Ao(e,s.z,o.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qu extends ti{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class v2 extends ti{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eh extends ti{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){const i=t,s=this.v0,o=this.v1,a=this.v2;return i.set(Eo(e,s.x,o.x,a.x),Eo(e,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class th extends ti{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){const i=t,s=this.v0,o=this.v1,a=this.v2;return i.set(Eo(e,s.x,o.x,a.x),Eo(e,s.y,o.y,a.y),Eo(e,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nh extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const i=t,s=this.points,o=(s.length-1)*e,a=Math.floor(o),r=o-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Gf(r,l.x,c.x,u.x,f.x),Gf(r,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var Dl=Object.freeze({__proto__:null,ArcCurve:l2,CatmullRomCurve3:oc,CubicBezierCurve:Ju,CubicBezierCurve3:g2,EllipseCurve:ic,LineCurve:Qu,LineCurve3:v2,QuadraticBezierCurve:eh,QuadraticBezierCurve3:th,SplineCurve:nh});class _2 extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const a=s[o]-i,r=this.curves[o],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(r);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Dl[s.type]().fromJSON(s))}return this}}class x2 extends _2{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Qu(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const o=new eh(this.currentPoint.clone(),new ge(e,t),new ge(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,a){const r=new Ju(this.currentPoint.clone(),new ge(e,t),new ge(i,s),new ge(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new nh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,i,s,o,a),this}absarc(e,t,i,s,o,a){return this.absellipse(e,t,i,i,s,o,a),this}ellipse(e,t,i,s,o,a,r,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,o,a,r,l),this}absellipse(e,t,i,s,o,a,r,l){const c=new ic(e,t,i,s,o,a,r,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ac extends Ct{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=$t(s,0,Math.PI*2);const o=[],a=[],r=[],l=[],c=[],u=1/t,f=new O,h=new ge,d=new O,g=new O,_=new O;let v=0,p=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:v=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-v,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:v=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-v,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let w=0;w<=t;w++){const x=i+w*u*s,b=Math.sin(x),E=Math.cos(x);for(let C=0;C<=e.length-1;C++){f.x=e[C].x*b,f.y=e[C].y,f.z=e[C].x*E,a.push(f.x,f.y,f.z),h.x=w/t,h.y=C/(e.length-1),r.push(h.x,h.y);const A=l[3*C+0]*b,R=l[3*C+1],M=l[3*C+0]*E;c.push(A,R,M)}}for(let w=0;w<t;w++)for(let x=0;x<e.length-1;x++){const b=x+w*e.length,E=b,C=b+e.length,A=b+e.length+1,R=b+1;o.push(E,C,R),o.push(A,R,C)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(r,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ac(e.points,e.segments,e.phiStart,e.phiLength)}}class ki extends ac{constructor(e=1,t=1,i=4,s=8){const o=new x2;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new ki(e.radius,e.length,e.capSegments,e.radialSegments)}}class Oi extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],a=[],r=[],l=[],c=new O,u=new ge;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),r.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ut extends Ct{constructor(e=1,t=1,i=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],f=[],h=[],d=[];let g=0;const _=[],v=i/2;let p=0;w(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function w(){const b=new O,E=new O;let C=0;const A=(t-e)/i;for(let R=0;R<=o;R++){const M=[],y=R/o,L=y*(t-e)+e;for(let B=0;B<=s;B++){const F=B/s,$=F*l+r,ee=Math.sin($),ie=Math.cos($);E.x=L*ee,E.y=-y*i+v,E.z=L*ie,f.push(E.x,E.y,E.z),b.set(ee,A,ie).normalize(),h.push(b.x,b.y,b.z),d.push(F,1-y),M.push(g++)}_.push(M)}for(let R=0;R<s;R++)for(let M=0;M<o;M++){const y=_[M][R],L=_[M+1][R],B=_[M+1][R+1],F=_[M][R+1];(e>0||M!==0)&&(u.push(y,L,F),C+=3),(t>0||M!==o-1)&&(u.push(L,B,F),C+=3)}c.addGroup(p,C,0),p+=C}function x(b){const E=g,C=new ge,A=new O;let R=0;const M=b===!0?e:t,y=b===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,v*y,0),h.push(0,y,0),d.push(.5,.5),g++;const L=g;for(let B=0;B<=s;B++){const $=B/s*l+r,ee=Math.cos($),ie=Math.sin($);A.x=M*ie,A.y=v*y,A.z=M*ee,f.push(A.x,A.y,A.z),h.push(0,y,0),C.x=ee*.5+.5,C.y=ie*.5*y+.5,d.push(C.x,C.y),g++}for(let B=0;B<s;B++){const F=E+B,$=L+B;b===!0?u.push($,$+1,F):u.push($+1,$,F),R+=3}c.addGroup(p,R,b===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pn extends Ut{constructor(e=1,t=1,i=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,e,t,i,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(e){return new pn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rc extends Ct{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const o=[],a=[];r(s),c(i),u(),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(o.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(w){const x=new O,b=new O,E=new O;for(let C=0;C<t.length;C+=3)d(t[C+0],x),d(t[C+1],b),d(t[C+2],E),l(x,b,E,w)}function l(w,x,b,E){const C=E+1,A=[];for(let R=0;R<=C;R++){A[R]=[];const M=w.clone().lerp(b,R/C),y=x.clone().lerp(b,R/C),L=C-R;for(let B=0;B<=L;B++)B===0&&R===C?A[R][B]=M:A[R][B]=M.clone().lerp(y,B/L)}for(let R=0;R<C;R++)for(let M=0;M<2*(C-R)-1;M++){const y=Math.floor(M/2);M%2===0?(h(A[R][y+1]),h(A[R+1][y]),h(A[R][y])):(h(A[R][y+1]),h(A[R+1][y+1]),h(A[R+1][y]))}}function c(w){const x=new O;for(let b=0;b<o.length;b+=3)x.x=o[b+0],x.y=o[b+1],x.z=o[b+2],x.normalize().multiplyScalar(w),o[b+0]=x.x,o[b+1]=x.y,o[b+2]=x.z}function u(){const w=new O;for(let x=0;x<o.length;x+=3){w.x=o[x+0],w.y=o[x+1],w.z=o[x+2];const b=v(w)/2/Math.PI+.5,E=p(w)/Math.PI+.5;a.push(b,1-E)}g(),f()}function f(){for(let w=0;w<a.length;w+=6){const x=a[w+0],b=a[w+2],E=a[w+4],C=Math.max(x,b,E),A=Math.min(x,b,E);C>.9&&A<.1&&(x<.2&&(a[w+0]+=1),b<.2&&(a[w+2]+=1),E<.2&&(a[w+4]+=1))}}function h(w){o.push(w.x,w.y,w.z)}function d(w,x){const b=w*3;x.x=e[b+0],x.y=e[b+1],x.z=e[b+2]}function g(){const w=new O,x=new O,b=new O,E=new O,C=new ge,A=new ge,R=new ge;for(let M=0,y=0;M<o.length;M+=9,y+=6){w.set(o[M+0],o[M+1],o[M+2]),x.set(o[M+3],o[M+4],o[M+5]),b.set(o[M+6],o[M+7],o[M+8]),C.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),R.set(a[y+4],a[y+5]),E.copy(w).add(x).add(b).divideScalar(3);const L=v(E);_(C,y+0,w,L),_(A,y+2,x,L),_(R,y+4,b,L)}}function _(w,x,b,E){E<0&&w.x===1&&(a[x]=w.x-1),b.x===0&&b.z===0&&(a[x]=E/2/Math.PI+.5)}function v(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.vertices,e.indices,e.radius,e.details)}}class lc extends rc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lc(e.radius,e.detail)}}class Xt extends Ct{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+r,Math.PI);let c=0;const u=[],f=new O,h=new O,d=[],g=[],_=[],v=[];for(let p=0;p<=i;p++){const w=[],x=p/i;let b=0;p===0&&a===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){const C=E/t;f.x=-e*Math.cos(s+C*o)*Math.sin(a+x*r),f.y=e*Math.cos(a+x*r),f.z=e*Math.sin(s+C*o)*Math.sin(a+x*r),g.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),v.push(C+b,1-x),w.push(c++)}u.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){const x=u[p][w+1],b=u[p][w],E=u[p+1][w],C=u[p+1][w+1];(p!==0||a>0)&&d.push(x,b,C),(p!==i-1||l<Math.PI)&&d.push(b,E,C)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $e extends Ct{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const a=[],r=[],l=[],c=[],u=new O,f=new O,h=new O;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const _=g/s*o,v=d/i*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(_),f.y=(e+t*Math.cos(v))*Math.sin(_),f.z=t*Math.sin(v),r.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,v=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,w=(s+1)*d+g;a.push(_,v,w),a.push(v,p,w)}this.setIndex(a),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $e(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class cc extends Ct{constructor(e=new th(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:o};const a=e.computeFrenetFrames(t,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new O,l=new O,c=new ge;let u=new O;const f=[],h=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function _(){for(let x=0;x<t;x++)v(x);v(o===!1?t:0),w(),p()}function v(x){u=e.getPointAt(x/t,u);const b=a.normals[x],E=a.binormals[x];for(let C=0;C<=s;C++){const A=C/s*Math.PI*2,R=Math.sin(A),M=-Math.cos(A);l.x=M*b.x+R*E.x,l.y=M*b.y+R*E.y,l.z=M*b.z+R*E.z,l.normalize(),h.push(l.x,l.y,l.z),r.x=u.x+i*l.x,r.y=u.y+i*l.y,r.z=u.z+i*l.z,f.push(r.x,r.y,r.z)}}function p(){for(let x=1;x<=t;x++)for(let b=1;b<=s;b++){const E=(s+1)*(x-1)+(b-1),C=(s+1)*x+(b-1),A=(s+1)*x+b,R=(s+1)*(x-1)+b;g.push(E,C,R),g.push(C,A,R)}}function w(){for(let x=0;x<=t;x++)for(let b=0;b<=s;b++)c.x=x/t,c.y=b/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new cc(new Dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class w2 extends Qt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Ne extends rs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fc extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class b2 extends fc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ir=new mt,Vf=new O,Hf=new O;class ih{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ql,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vf),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),Ir.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ir),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ir)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wf=new mt,go=new O,Dr=new O;class y2 extends ih{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),go.setFromMatrixPosition(e.matrixWorld),i.position.copy(go),Dr.copy(i.position),Dr.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Dr),i.updateMatrixWorld(),s.makeTranslation(-go.x,-go.y,-go.z),Wf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wf)}}class M2 extends fc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new y2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class S2 extends ih{constructor(){super(new ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xf extends fc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new S2}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class T2{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Yf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Yf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Yf(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wl);const sh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class io{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const E2=new ec(-1,1,1,-1,0,1);class A2 extends Ct{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const C2=new A2;class uc{constructor(e){this._mesh=new Y(C2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,E2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class R2 extends io{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Do.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new uc(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class qf extends io{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class P2 extends io{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class L2{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ge);this._width=i.width,this._height=i.height,t=new Nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Jn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new R2(sh),this.copyPass.material.blending=di,this.clock=new T2}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}qf!==void 0&&(a instanceof qf?i=!0:a instanceof P2&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class I2 extends io{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Be}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const D2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Zs extends io{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new Be(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Nn(o,a,{type:Jn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new Nn(o,a,{type:Jn});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Nn(o,a,{type:Jn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),a=Math.round(a/2)}const r=D2;this.highPassUniforms=Do.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ge(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=sh;this.copyUniforms=Do.clone(u.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Wn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Be,this.oldClearAlpha=1,this.basic=new je,this.fsQuad=new uc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ge(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Zs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Zs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Zs.BlurDirectionX=new ge(1,0);Zs.BlurDirectionY=new ge(0,1);const N2={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class U2 extends io{constructor(){super();const e=N2;this.uniforms=Do.clone(e.uniforms),this.material=new w2({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new uc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_u?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function ls(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Rt(n,e,t,i={}){const s=document.createElement("canvas");s.width=n,s.height=e;const o=s.getContext("2d");t(o,n,e);const a=new r2(s);return a.colorSpace=vn,a.anisotropy=i.anisotropy??8,i.repeat&&(a.wrapS=Hs,a.wrapT=Hs,a.repeat.set(i.repeat[0],i.repeat[1])),a.needsUpdate=!0,a}function $a(n,e,t,i,s,o,a=.5,r=2){for(let l=0;l<i;l++){n.fillStyle=s[Math.floor(o()*s.length)],n.globalAlpha=.25+o()*.45;const c=a+o()*(r-a);n.fillRect(o()*e,o()*t,c,c)}n.globalAlpha=1}function oh(){const n=ls(71);return Rt(256,256,(e,t,i)=>{const s=e.createLinearGradient(0,0,t,i);s.addColorStop(0,"#465367"),s.addColorStop(.5,"#3e4a5c"),s.addColorStop(1,"#46556b"),e.fillStyle=s,e.fillRect(0,0,t,i),$a(e,t,i,1700,["#2e3848","#65748b","#526176","#303a49"],n,.6,1.8),e.strokeStyle="rgba(25,32,44,.22)",e.lineWidth=1;for(let o=0;o<4;o++){e.beginPath();let a=n()*t,r=n()*i;e.moveTo(a,r);for(let l=0;l<5;l++)a+=(n()-.5)*38,r+=n()*24,e.lineTo(a,r);e.stroke()}},{repeat:[1,1]})}function Ls(n="#e8dcc8",e="#cdbda4"){const t=ls(192);return Rt(256,256,(i,s,o)=>{i.fillStyle=n,i.fillRect(0,0,s,o),$a(i,s,o,420,[e,"#fff8ec","#b7a994"],t,.6,2.1),i.strokeStyle="rgba(110,92,72,.23)",i.lineWidth=2,i.beginPath(),i.moveTo(0,o/2),i.lineTo(s,o/2),i.moveTo(s/2,0),i.lineTo(s/2,o),i.stroke(),i.strokeStyle="rgba(255,255,255,.22)",i.lineWidth=1,i.beginPath(),i.moveTo(0,o/2+2),i.lineTo(s,o/2+2),i.moveTo(s/2+2,0),i.lineTo(s/2+2,o),i.stroke()},{repeat:[1,1]})}function ah(n="#b97043",e="#8a4d2c",t="#d58d59"){const i=ls(55);return Rt(256,256,(s,o,a)=>{s.fillStyle=n,s.fillRect(0,0,o,a);const r=8;for(let l=0;l<r;l++){const c=l/r*a,u=a/r;s.fillStyle=l%2?t:n,s.globalAlpha=.35+i()*.25,s.fillRect(0,c,o,u),s.globalAlpha=1,s.fillStyle=e,s.fillRect(0,c,o,2),s.fillStyle="rgba(255,225,180,.18)",s.fillRect(0,c+2,o,1);const f=l%3*(o/3)+i()*40;s.fillStyle=e,s.fillRect(f%o,c,2,u)}s.strokeStyle="rgba(92,45,22,.22)";for(let l=0;l<34;l++){const c=i()*a,u=i()*o;s.beginPath(),s.moveTo(u,c),s.bezierCurveTo(u+20,c+2,u+40,c-2,u+70,c+1),s.stroke()}},{repeat:[1,1]})}function Nl(){const n=ls(303);return Rt(256,256,(e,t,i)=>{const s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,"#f6dba6"),s.addColorStop(1,"#efd090"),e.fillStyle=s,e.fillRect(0,0,t,i),$a(e,t,i,1700,["#d8b476","#fff1c9","#e4c187","#c49e66"],n,.5,1.8),e.strokeStyle="rgba(190,150,96,.15)",e.lineWidth=2;for(let o=0;o<9;o++){const a=o/9*i+8;e.beginPath();for(let r=0;r<=t;r+=8){const l=a+Math.sin(r/t*Math.PI*4+o)*4;r===0?e.moveTo(r,l):e.lineTo(r,l)}e.stroke()}},{repeat:[1,1]})}function rh(){const n=ls(120);return Rt(256,256,(e,t,i)=>{const s=e.createLinearGradient(0,0,t,0);s.addColorStop(0,"#d97862"),s.addColorStop(.5,"#e1846d"),s.addColorStop(1,"#d97862"),e.fillStyle=s,e.fillRect(0,0,t,i),$a(e,t,i,600,["#bf6550","#f3a58c","#e79279"],n,.6,2)},{repeat:[1,1]})}function Ui(n,e,t=8){return Rt(128,128,(i,s,o)=>{const a=s/t;for(let r=0;r<t;r++)i.fillStyle=r%2===0?n:e,i.fillRect(r*a,0,a+1,o)})}function lh(n){const{base:e,mode:t="tropical",colors:i=["#ffdc73","#ff7a6e","#f4f0dc"]}=n,s=ls([...e+t+i.join("")].reduce((o,a)=>o*31+a.charCodeAt(0)|0,11)>>>0);return Rt(256,256,(o,a,r)=>{if(o.fillStyle=e,o.fillRect(0,0,a,r),t==="tropical"){for(let l=0;l<15;l++){const c=s()*a,u=s()*r,f=s()*Math.PI*2;o.save(),o.translate(c,u),o.rotate(f),o.fillStyle=i[l%i.length],o.beginPath(),o.ellipse(0,0,29,9.5,0,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(6,64,65,.45)",o.lineWidth=2,o.beginPath(),o.moveTo(-27,0),o.lineTo(27,0),o.stroke(),o.restore()}for(let l=0;l<5;l++){const c=s()*a,u=s()*r;o.fillStyle=i[(l+1)%i.length];for(let f=0;f<5;f++){const h=f/5*Math.PI*2;o.beginPath(),o.ellipse(c+Math.cos(h)*7,u+Math.sin(h)*7,7,4,h,0,Math.PI*2),o.fill()}o.fillStyle="#fff7c7",o.beginPath(),o.arc(c,u,3.5,0,Math.PI*2),o.fill()}}else if(t==="stripes"){o.lineWidth=10;for(let l=-r;l<a+r;l+=26)o.strokeStyle=i[Math.floor(l/26+100)%i.length],o.beginPath(),o.moveTo(l,0),o.lineTo(l+r,r),o.stroke()}else if(t==="dots")for(let l=16;l<r;l+=32)for(let c=16;c<a;c+=32)o.fillStyle=i[(c+l)/32%2?0:1],o.beginPath(),o.arc(c+l/32%2*12,l,8,0,Math.PI*2),o.fill();else if(t==="floral")for(let l=0;l<16;l++){const c=s()*a,u=s()*r,f=10+s()*8;o.save(),o.translate(c,u),o.rotate(s()*6),o.fillStyle=i[l%i.length];for(let h=0;h<5;h++)o.rotate(Math.PI*2/5),o.beginPath(),o.ellipse(0,-f,f*.5,f*.85,0,0,Math.PI*2),o.fill();o.fillStyle=i[(l+2)%i.length],o.beginPath(),o.arc(0,0,f*.36,0,Math.PI*2),o.fill(),o.restore()}else if(t==="diamond")for(let l=-16;l<r+32;l+=30)for(let c=-16;c<a+32;c+=30)o.save(),o.translate(c+l/30%2*15,l),o.rotate(Math.PI/4),o.strokeStyle=i[(c+l)%2?0:1],o.lineWidth=4,o.strokeRect(-9,-9,18,18),o.restore();else if(t==="uniform"){o.fillStyle=i[0],o.fillRect(0,r*.45,a,18),o.fillRect(0,r*.58,a,8),o.fillStyle=i[1];for(let l=8;l<a;l+=28)o.fillRect(l,r*.22,12,6);o.fillStyle="rgba(255,255,255,.3)";for(let l=16;l<r*.42;l+=22)o.fillRect(0,l,a,2)}else if(t==="suit"){o.fillStyle="rgba(255,255,255,.13)";for(let l=0;l<r;l+=12)o.fillRect(0,l,a,1);o.strokeStyle=i[1],o.lineWidth=5,o.beginPath(),o.moveTo(a*.5,0),o.lineTo(a*.36,r*.75),o.stroke(),o.beginPath(),o.moveTo(a*.5,0),o.lineTo(a*.64,r*.75),o.stroke(),o.fillStyle=i[0],o.beginPath(),o.moveTo(a*.5,22),o.lineTo(a*.43,80),o.lineTo(a*.52,104),o.closePath(),o.fill()}},{repeat:[2,2]})}function an(n){const{title:e="VICE BAY",sub:t="",bg:i="#13253d",fg:s="#fff2d2",accent:o="#ffcb58",border:a="#ffcb58",width:r=1024,height:l=256,fontSize:c=118,subSize:u=34,font:f="Bungee",shadow:h="rgba(0,0,0,.32)",vignette:d=!0,outline:g=null,arrow:_="",radius:v=26}=n;return Rt(r,l,(p,w,x)=>{if(p.clearRect(0,0,w,x),i!=="transparent"){const A=p.createLinearGradient(0,0,0,x);if(A.addColorStop(0,i),A.addColorStop(1,ch(i,-18)),p.fillStyle=A,Hn(p,6,6,w-12,x-12,v),p.fill(),d){const R=p.createRadialGradient(w/2,x/2,x*.15,w/2,x/2,w*.7);R.addColorStop(0,"rgba(255,255,255,.08)"),R.addColorStop(1,"rgba(0,0,0,.16)"),p.fillStyle=R,Hn(p,6,6,w-12,x-12,v),p.fill()}a&&(p.strokeStyle=a,p.lineWidth=Math.max(5,l*.028),Hn(p,16,16,w-32,x-32,Math.max(8,v-8)),p.stroke(),p.strokeStyle="rgba(255,255,255,.2)",p.lineWidth=2,Hn(p,25,25,w-50,x-50,Math.max(6,v-14)),p.stroke())}const b=!!t,E=b?x*.45:x*.52;let C=c;for(p.textAlign="center",p.textBaseline="middle",p.font=`${C}px "${f}", "Arial Black", Impact, sans-serif`;p.measureText(e).width>w*.86&&C>24;)C-=3,p.font=`${C}px "${f}", "Arial Black", Impact, sans-serif`;if(h&&(p.fillStyle=h,p.fillText(e,w/2+5,E+7)),g&&(p.strokeStyle=g,p.lineWidth=Math.max(5,C*.055),p.lineJoin="round",p.strokeText(e,w/2,E)),p.fillStyle=s,p.fillText(e,w/2,E),b){const A=Math.min(u,w*.82/Math.max(1,t.length*.62));p.font=`700 ${A}px "Outfit", "Arial", sans-serif`,"letterSpacing"in p&&(p.letterSpacing="3px"),p.fillStyle=o,p.fillText(t,w/2,x*.79),"letterSpacing"in p&&(p.letterSpacing="0px")}_&&(p.fillStyle=o,p.font=`700 ${x*.5}px "Arial Black", sans-serif`,p.fillText(_,w-70,x*.52))})}function k2(n,e={}){const{bg:t="#f7e1b5",fg:i="#162d46",accent:s="#ff7b60",border:o="#162d46",width:a=200,height:r=720,sub:l=""}=e;return Rt(a,r,(c,u,f)=>{c.fillStyle=t,Hn(c,4,4,u-8,f-8,20),c.fill(),c.strokeStyle=o,c.lineWidth=10,Hn(c,12,12,u-24,f-24,14),c.stroke();const h=n.replace(/\s+/g,"").split(""),d=(f-80)/h.length,g=Math.min(d*.86,u*.7);c.font=`${g}px "Bungee", "Arial Black", sans-serif`,c.textAlign="center",c.textBaseline="middle",h.forEach((_,v)=>{c.fillStyle="rgba(0,0,0,.2)",c.fillText(_,u/2+4,48+d*(v+.5)+4),c.fillStyle=v%2?s:i,c.fillText(_,u/2,48+d*(v+.5))}),l&&(c.fillStyle=s,c.fillRect(26,24,u-52,4))})}function ch(n,e){const t=new Be(n);return t.offsetHSL(0,0,e/255),`#${t.getHexString()}`}function Hn(n,e,t,i,s,o){const a=Math.min(o,i/2,s/2);n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+s,a),n.arcTo(e+i,t+s,e,t+s,a),n.arcTo(e,t+s,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function fh(n="#fff1c9"){return Rt(256,512,(e,t,i)=>{e.clearRect(0,0,t,i),e.strokeStyle=n,e.fillStyle=n,e.lineWidth=15,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.arc(t*.5,i*.57,56,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(t*.5,i*.8,56,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(t*.5,i*.57),e.lineTo(t*.5,i*.68),e.lineTo(t*.25,i*.8),e.lineTo(t*.46,i*.8),e.lineTo(t*.64,i*.69),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(t*.5,i*.57),e.lineTo(t*.76,i*.8),e.moveTo(t*.74,i*.68),e.lineTo(t*.55,i*.68),e.moveTo(t*.69,i*.64),e.lineTo(t*.84,i*.64),e.stroke(),e.beginPath(),e.moveTo(t*.5,i*.08),e.lineTo(t*.28,i*.31),e.lineTo(t*.42,i*.31),e.lineTo(t*.42,i*.43),e.lineTo(t*.58,i*.43),e.lineTo(t*.58,i*.31),e.lineTo(t*.72,i*.31),e.closePath(),e.fill()},{anisotropy:8})}function uh(){return Rt(768,1024,(n,e,t)=>{const i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#173b5a"),i.addColorStop(.55,"#147f95"),i.addColorStop(1,"#f18a6c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#ffd76f",n.beginPath(),n.arc(e*.72,t*.24,100,0,Math.PI*2),n.fill();const s=["#5ae0d0","#20b7bf","#ffbd5c","#ff7180"];for(let o=0;o<7;o++){n.fillStyle=s[o%s.length],n.globalAlpha=.85,n.beginPath(),n.moveTo(0,t*.58+o*46);for(let a=0;a<=e;a+=16)n.lineTo(a,t*.58+o*46+Math.sin(a*.035+o*1.2)*22);n.lineTo(e,t),n.lineTo(0,t),n.closePath(),n.fill()}n.globalAlpha=1,n.save(),n.translate(e*.5,t*.32),n.rotate(-.06),n.textAlign="center",n.font='106px "Bungee", "Arial Black", sans-serif',n.lineWidth=18,n.strokeStyle="#11263e",n.strokeText("NO QUESTIONS.",0,0),n.fillStyle="#fff2d2",n.fillText("NO QUESTIONS.",0,0),n.font='76px "Bungee", "Arial Black", sans-serif',n.strokeText("NO REFUNDS.",0,94),n.fillStyle="#ffdb68",n.fillText("NO REFUNDS.",0,94),n.restore(),n.font='700 40px "Outfit", sans-serif',n.fillStyle="#12253d",n.textAlign="center",n.fillText("BIG TUNA BUYS ANYTHING WITH TWO WHEELS",e/2,t*.86),n.fillStyle="#fff2d2";for(let o=0;o<10;o++){const a=40+o*97%(e-80),r=40+o*173%170;hh(n,a,r,12,5,2.4),n.fill()}})}function hh(n,e,t,i,s,o){n.beginPath();for(let a=0;a<o*2;a++){const r=a%2?s:i,l=a*Math.PI/o-Math.PI/2,c=e+Math.cos(l)*r,u=t+Math.sin(l)*r;a===0?n.moveTo(c,u):n.lineTo(c,u)}n.closePath()}function dh(n=["#ff6f69","#fff2d2","#22b8be","#ffd35a","#7a4bb3","#fff2d2"]){return Rt(256,128,(e,t,i)=>{const s=t/n.length;n.forEach((o,a)=>{e.fillStyle=o,e.fillRect(a*s,0,s+1,i)}),e.fillStyle="#fffaf0",e.beginPath(),e.ellipse(t/2,i/2,18,16,0,0,Math.PI*2),e.fill()})}function ph(n="sun"){return Rt(768,256,(e,t,i)=>{if(n==="bike"){const s=e.createLinearGradient(0,0,t,i);s.addColorStop(0,"#ff835f"),s.addColorStop(.55,"#ffc65b"),s.addColorStop(1,"#24b8b7"),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle="#142843",e.font='104px "Bungee", "Arial Black", sans-serif',e.textAlign="left",e.fillText("RIDE THE",38,114),e.fillStyle="#fff5df",e.strokeStyle="#142843",e.lineWidth=12,e.strokeText("COAST",38,220),e.fillText("COAST",38,220),e.fillStyle="rgba(255,255,255,.85)",e.beginPath(),e.arc(640,128,82,0,Math.PI*2),e.fill(),e.strokeStyle="#142843",e.lineWidth=12,e.beginPath(),e.arc(640,132,54,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(552,154,30,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(552,154),e.lineTo(610,116),e.lineTo(654,154),e.lineTo(598,154),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(610,116),e.lineTo(594,84),e.lineTo(628,82),e.stroke()}else{const s=e.createLinearGradient(0,0,t,i);s.addColorStop(0,"#fce6b8"),s.addColorStop(1,"#ffba74"),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle="#14324e",e.textAlign="center",e.font='96px "Bungee", "Arial Black", sans-serif',e.fillText("VICE BAY",t/2,120),e.fillStyle="#f15f62",e.font='46px "Bungee", "Arial Black", sans-serif',e.fillText("SUN · SALT · PELICANS",t/2,196),e.strokeStyle="#14324e",e.lineWidth=6,e.strokeRect(14,14,t-28,i-28)}})}function mh(n="SUNNY D.",e="#fff1d4",t="#142843"){return Rt(512,160,(i,s,o)=>{i.fillStyle=e,Hn(i,6,6,s-12,o-12,24),i.fill(),i.strokeStyle=t,i.lineWidth=8,Hn(i,16,16,s-32,o-32,18),i.stroke(),i.fillStyle=t,i.textAlign="center",i.textBaseline="middle";let a=68;for(i.font=`${a}px "Bungee", "Arial Black", sans-serif`;i.measureText(n).width>s-74&&a>24;)a-=3,i.font=`${a}px "Bungee", "Arial Black", sans-serif`;i.fillText(n,s/2,o/2+3)})}function gh(){return Rt(256,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="rgba(255,255,255,.88)",n.lineWidth=2;for(let i=-t;i<e+t;i+=16)n.beginPath(),n.moveTo(i,0),n.lineTo(i+t*.55,t),n.stroke(),n.beginPath(),n.moveTo(i,0),n.lineTo(i-t*.55,t),n.stroke()})}function vh(){return Rt(128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.save(),n.translate(e/2,t/2),n.rotate(-.65);const i=n.createLinearGradient(0,-56,0,56);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(1,"rgba(255,240,220,.92)"),n.fillStyle=i,n.beginPath(),n.moveTo(0,-56),n.bezierCurveTo(28,-32,26,10,0,58),n.bezierCurveTo(-28,16,-26,-30,0,-56),n.fill(),n.strokeStyle="rgba(120,100,90,.45)",n.lineWidth=3,n.beginPath(),n.moveTo(0,-53),n.lineTo(0,64),n.stroke(),n.lineWidth=1.6;for(let s=-32;s<32;s+=12)n.beginPath(),n.moveTo(0,s),n.lineTo(16,s-8),n.moveTo(0,s),n.lineTo(-16,s-8),n.stroke();n.restore()})}function cs(){return Rt(128,128,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,.7)"),i.addColorStop(.6,"rgba(255,255,255,.18)"),i.addColorStop(.84,"rgba(255,255,255,.05)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function _h(){return Rt(128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.translate(e/2,t/2);const i=n.createRadialGradient(0,0,0,0,0,62);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,.8)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.beginPath();for(let s=0;s<8;s++){const o=s*Math.PI/4,a=s%2?13:64,r=Math.cos(o)*a,l=Math.sin(o)*a;s===0?n.moveTo(r,l):n.lineTo(r,l)}n.closePath(),n.fill()})}function xh(){return Rt(128,128,(n,e,t)=>{n.clearRect(0,0,e,t);const i=n.createRadialGradient(e/2,t/2,2,e/2,t/2,58);i.addColorStop(0,"rgba(255,255,255,.95)"),i.addColorStop(.45,"rgba(255,255,255,.55)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.beginPath(),n.arc(e/2,t/2,58,0,Math.PI*2),n.fill()})}function wh(){return Rt(128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.translate(e/2,t/2),n.fillStyle="#fff",n.strokeStyle="rgba(255,255,255,.6)",n.lineWidth=5,n.lineJoin="round",hh(n,0,0,54,24,5),n.stroke(),n.fill()})}function bh(){return Rt(128,96,(n,e,t)=>{n.clearRect(0,0,e,t),n.fillStyle="#7ee09a",Hn(n,8,16,108,60,12),n.fill(),n.strokeStyle="#0e5a43",n.lineWidth=5,Hn(n,14,22,96,48,8),n.stroke(),n.fillStyle="#fff5c9",n.beginPath(),n.arc(61,46,19,0,Math.PI*2),n.fill(),n.fillStyle="#0e5a43",n.font='34px "Bungee", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("$",62,48)})}function yh(n="#ffd45a",e="#13263f"){return Rt(256,256,(t,i,s)=>{t.clearRect(0,0,i,s),t.fillStyle=n,t.beginPath(),t.arc(i/2,s/2,108,0,Math.PI*2),t.fill(),t.strokeStyle=e,t.lineWidth=14,t.beginPath(),t.arc(i/2,s/2,96,0,Math.PI*2),t.stroke(),t.fillStyle=e,t.font='160px "Bungee", "Arial Black", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("$",i/2,s/2+12)})}function Mh(){return Rt(64,64,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="rgba(255,255,255,.9)",n.lineWidth=4,n.beginPath(),n.arc(e/2,t/2,24,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(255,255,255,.35)",n.beginPath(),n.arc(e/2-7,t/2-8,6,0,Math.PI*2),n.fill()})}function Sh(){return Rt(64,64,(n,e,t)=>{n.clearRect(0,0,e,t),n.fillStyle="#fff",n.strokeStyle="#fff",n.lineWidth=6,n.beginPath(),n.ellipse(22,46,11,8,-.4,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(32,44),n.lineTo(32,12),n.lineTo(52,8),n.lineTo(52,34),n.stroke(),n.beginPath(),n.ellipse(42,38,11,8,-.4,0,Math.PI*2),n.fill()})}const hc=Object.freeze(Object.defineProperty({__proto__:null,makeAsphaltTexture:oh,makeBeachBallTexture:dh,makeBikeLaneTexture:rh,makeBikeStencilTexture:fh,makeBubbleTexture:Mh,makeCanvasTexture:Rt,makeCashTexture:bh,makeConcreteTexture:Ls,makeDollarBadgeTexture:yh,makeFeatherTexture:vh,makeGlowTexture:cs,makeMuralTexture:uh,makeMusicNoteTexture:Sh,makeNetTexture:gh,makePlankTexture:ah,makePlateTexture:mh,makePosterTexture:ph,makePuffTexture:xh,makeSandTexture:Nl,makeShirtTexture:lh,makeSignTexture:an,makeSparkTexture:_h,makeStarSpriteTexture:wh,makeStripeTexture:Ui,makeVerticalSignTexture:k2,mulberry32:ls,roundRect:Hn,shade:ch},Symbol.toStringTag,{value:"Module"})),ln=[-135,-90,-45,0,45,90,135],ts=.5,Th=-6.7,Eh=7.7,Co=78,No=74,dc=82,Li=-4.9,mi=5.9,La=75.8,O2=80.2,F2=5.4,Ai={minX:-176,maxX:176,shoreZ:-31.2,maxZ:85.2},ft={x:-24,halfW:5,startZ:-12.8,endZ:-102.5,ferrisZ:-89},cn={x:-29.2,z:19.2,radius:2.75,alleyMinX:-33,alleyMaxX:-25,backZ:26,archZ:12.3},yn={x:81,z:-1.35,yaw:-Math.PI/2};function pc(n,e,t=.25){return n>=ft.x-ft.halfW-t&&n<=ft.x+ft.halfW+t&&e<=ft.startZ+.55&&e>=ft.endZ-.7}function mc(n,e){if(pc(n,e))return{y:.13,type:"pier"};if(e<-13.2)return{y:-.28,type:"sand"};if(e<-10.25)return{y:.105,type:"boardwalk"};if(e<-6.7)return{y:.06,type:"bikelane"};if(e<7.72)return{y:.025,type:"road"};if(e<12.72){for(const t of ln)if(Math.abs(n-t)<5.15)return{y:.025,type:"road"};return{y:.135,type:"sidewalk"}}if(n>=cn.alleyMinX-.2&&n<=cn.alleyMaxX+.2&&e<=cn.backZ+.1)return{y:.06,type:"alley"};if(e>73.95&&e<82.05)return{y:.025,type:"road"};for(const t of ln){const i=Math.abs(n-t);if(i<5.15)return{y:.025,type:"road"};if(i<8.15)return{y:.135,type:"sidewalk"}}return e>81.95?{y:.135,type:"sidewalk"}:e>72&&e<74.05?{y:.135,type:"sidewalk"}:{y:.05,type:"plaza"}}function Ht(n,e){return mc(n,e).y}function _a(n,e,t=12){const i=[],s=F2;for(let o=e;o>=n+3;o-=t)i.push([o,Li]);for(let o=0;o<=4;o++){const a=o/4*Math.PI;i.push([n-Math.sin(a)*s,ts-Math.cos(a)*s])}for(let o=n+t;o<e-2;o+=t)i.push([o,mi]);for(let o=0;o<=4;o++){const a=o/4*Math.PI;i.push([e+Math.sin(a)*s,ts+Math.cos(a)*s])}return i.filter((o,a)=>a===0||Math.hypot(o[0]-i[a-1][0],o[1]-i[a-1][1])>.2)}function vo(n,e,t=12){const i=[],s=e-2.45,o=n+2.45;for(let a=n+10;a<e-8;a+=t)i.push([a,mi]);i.push([e-7,mi],[e-3,4.5],[s,3.2]);for(let a=15;a<68;a+=t)i.push([s,a]);i.push([s,69.5],[e-1.2,73.8],[e-3.8,75.1],[e-8.5,La]);for(let a=e-20;a>n+8;a-=t)i.push([a,La]);i.push([n+7,La],[n+3.6,75.3],[n+1.3,76.8],[o,71.5]);for(let a=64;a>12;a-=t)i.push([o,a]);return i.push([o,9.2],[n+3,6],[n+6.2,5.3],[n+10,mi]),i}function B2(){return{coastEast:_a(18,146,12),coast:_a(-158,158,14),coastMid:_a(-56,56,11),coastWest:_a(-146,-8,12),center:vo(-45,45),midWest:vo(-90,0),midEast:vo(0,90),east:vo(45,135),grand:vo(-90,90)}}function Ka(n,e,t,i=1,s=0,o=9){let a=0,r=1/0;for(let l=0;l<n.length;l++){const c=n[l][0]-e,u=n[l][1]-t,f=c*i+u*s;if(f<-1.5)continue;const h=Math.hypot(c,u)+Math.abs(f)*.04;h<r&&(r=h,a=l)}if(r>o)for(let l=0;l<n.length;l++){const c=Math.hypot(n[l][0]-e,n[l][1]-t);c<r&&(r=c,a=l)}return a}const Yi=[-168,...ln,168];function z2(){const n=[],e=new Map,t=(r,l,c)=>{const u={id:r,x:l,z:c,edges:[]};return e.set(r,u),n.push(u),u},i=(r,l)=>{e.get(r).edges.includes(l)||e.get(r).edges.push(l),e.get(l).edges.includes(r)||e.get(l).edges.push(r)};for(const r of Yi)t(`b${r}`,r,ts);for(const r of Yi)t(`k${r}`,r,Co);for(const r of ln)t(`v${r}`,r,Co),i(`b${r}`,`v${r}`);for(let r=0;r<Yi.length-1;r++)i(`b${Yi[r]}`,`b${Yi[r+1]}`),i(`k${Yi[r]}`,`k${Yi[r+1]}`);const s=(r,l)=>{let c=n[0],u=1/0;for(const f of n){const h=(f.x-r)**2+(f.z-l)**2;h<u&&(u=h,c=f)}return c},o=(r,l)=>{if(Math.abs(r.z-l.z)<.01){const u=Math.sign(l.x-r.x),h=Math.abs(r.z-Co)<.1?u>0?La:O2:u>0?Li:mi;return{x:l.x,z:h}}const c=Math.sign(l.z-r.z);return{x:l.x+c*2.45,z:l.z}};return{nodes:n,nearest:s,pathPoints:(r,l,c,u)=>{const f=s(r,l),h=s(c,u);if(f.id===h.id)return[{x:f.x,z:f.z,node:!0}];const d=[f.id],g=new Map([[f.id,null]]);for(;d.length;){const w=d.shift();if(w===h.id)break;for(const x of e.get(w).edges)g.has(x)||(g.set(x,w),d.push(x))}const _=[];let v=h.id;for(;v;)_.push(v),v=g.get(v);_.reverse();const p=[];for(let w=1;w<_.length;w++){const x=e.get(_[w-1]),b=e.get(_[w]),E=o(x,b);p.push({x:E.x,z:E.z,node:!0})}return p}}}function Ah(n,e,t,i,s){const o=t-n,a=i-e;let r=0,l=1;if(Math.abs(o)<1e-7){if(n<s.minX||n>s.maxX)return null}else{let c=(s.minX-n)/o,u=(s.maxX-n)/o;if(c>u&&([c,u]=[u,c]),r=Math.max(r,c),l=Math.min(l,u),r>l)return null}if(Math.abs(a)<1e-7){if(e<s.minZ||e>s.maxZ)return null}else{let c=(s.minZ-e)/a,u=(s.maxZ-e)/a;if(c>u&&([c,u]=[u,c]),r=Math.max(r,c),l=Math.min(l,u),r>l)return null}return r}function G2(n,e,t,i,s){for(const o of s){if(o.noLOS)continue;const a=Ah(n,e,t,i,o);if(a!==null&&a>.02&&a<.985)return!1}return!0}function Ch(n,e,t){const i=Math.max(t.minX,Math.min(n.x,t.maxX)),s=Math.max(t.minZ,Math.min(n.z,t.maxZ));let o=n.x-i,a=n.z-s,r=o*o+a*a;if(r>e*e)return null;if(r>1e-8){const d=Math.sqrt(r),g=e-d;return n.x+=o/d*g,n.z+=a/d*g,{nx:o/d,nz:a/d,depth:g}}const l=n.x-t.minX,c=t.maxX-n.x,u=n.z-t.minZ,f=t.maxZ-n.z,h=Math.min(l,c,u,f);return h===l?(n.x=t.minX-e,{nx:-1,nz:0,depth:e+l}):h===c?(n.x=t.maxX+e,{nx:1,nz:0,depth:e+c}):h===u?(n.z=t.minZ-e,{nx:0,nz:-1,depth:e+u}):(n.z=t.maxZ+e,{nx:0,nz:1,depth:e+f})}function gc(n){for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function zo(n,e,t,i){return Math.atan2(t-n,i-e)}function Yn(n){return{x:Math.sin(n),z:Math.cos(n)}}function ss(n){return{x:-Math.cos(n),z:Math.sin(n)}}function vc(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},a={},r=n[0].morphTargetsRelative,l=new Ct;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(r!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(const u in o){const f=Zf(o[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][h]);const g=Zf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Zf(n){let e,t,i,s=-1,o=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*t}const a=new e(o),r=new Kt(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<t;g++){const _=u.getComponent(h,g);r.setComponent(h+f,g,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(r.gpuType=s),r}function V2(n){return Object.keys(n.attributes).sort().join(",")}function Rh(n,e){const t=n.material,i=n.geometry;return[t.uuid,V2(i),n.castShadow?1:0,n.receiveShadow?1:0,n.renderOrder||0,e?1:0].join("|")}function Ph(n,e,t){if(n.length<2)return n[0]||null;const i=Object.keys(n[0].geometry.attributes),s=[];for(const r of n){const l=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();for(const u of Object.keys(l.attributes))i.includes(u)||l.deleteAttribute(u);const c=t?r.matrixWorld:r.matrix;l.applyMatrix4(c),s.push(l)}let o;try{o=vc(s,!1)}catch(r){return console.warn("Batch merge skipped",r),s.forEach(l=>l.dispose()),null}if(s.forEach(r=>r.dispose()),!o)return null;o.computeBoundingSphere(),o.computeBoundingBox();const a=new Y(o,n[0].material);a.castShadow=n[0].castShadow,a.receiveShadow=n[0].receiveShadow,a.renderOrder=n[0].renderOrder||0,a.frustumCulled=n[0].frustumCulled,t&&(a.matrixAutoUpdate=!1);for(const r of n)r.parent&&r.parent.remove(r);return e.add(a),a}const Nr=new Map;function H2(n){return n<.36?.28:n<.62?.48:n<.82?.72:.92}function W2(n){return n<.18?.03:n<.5?.28:n<.72?.6:.82}function Lh(n,e=!1){const t=n.material;if(!t||Array.isArray(t)||!t.color||t.vertexColors||t.map||t.emissiveMap||t.alphaMap||t.transparent||t.opacity<.999||t.alphaTest>0||t.depthWrite===!1)return null;if(t.isMeshStandardMaterial){if(t.emissive&&t.emissive.getHex()!==0)return null;const i=H2(t.roughness),s=W2(t.metalness),o=t.side,a=!!t.flatShading;return{key:`std|${i}|${s}|${o}|${a}`,family:"std",material:{vertexColors:!0,roughness:i,metalness:s,side:o,flatShading:a},attrs:["position","normal"]}}return e&&t.isMeshBasicMaterial?{key:`basic|${t.side}|${t.toneMapped?1:0}|${t.fog?1:0}`,family:"basic",material:{vertexColors:!0,side:t.side,toneMapped:t.toneMapped,fog:t.fog},attrs:["position"]}:null}function X2(n){if(Nr.has(n.key))return Nr.get(n.key);let e;return n.family==="std"?e=new Ne({vertexColors:!0,roughness:n.material.roughness,metalness:n.material.metalness,side:n.material.side,flatShading:n.material.flatShading}):e=new je({vertexColors:!0,side:n.material.side,toneMapped:n.material.toneMapped,fog:n.material.fog}),Nr.set(n.key,e),e}function Ih(n,e,t){if(n.length<2)return null;const i=n[0].spec,s=[];for(const{mesh:l}of n){const c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(const g of Object.keys(c.attributes))i.attrs.includes(g)||c.deleteAttribute(g);i.family==="std"&&!c.attributes.normal&&c.computeVertexNormals();const u=t?l.matrixWorld:l.matrix;c.applyMatrix4(u);const f=l.material.color,h=c.attributes.position.count,d=new Float32Array(h*3);for(let g=0;g<h;g++)d[g*3]=f.r,d[g*3+1]=f.g,d[g*3+2]=f.b;c.setAttribute("color",new Kt(d,3)),s.push(c)}let o;try{o=vc(s,!1)}catch(l){return console.warn("Colour batch merge skipped",l),s.forEach(c=>c.dispose()),null}if(s.forEach(l=>l.dispose()),!o)return null;o.computeBoundingSphere(),o.computeBoundingBox();const a=n[0].mesh,r=new Y(o,X2(i));r.castShadow=n.some(l=>l.mesh.castShadow),r.receiveShadow=n.some(l=>l.mesh.receiveShadow),r.renderOrder=a.renderOrder||0,t&&(r.matrixAutoUpdate=!1);for(const{mesh:l}of n)l.parent&&l.parent.remove(l);return e.add(r),r}function Dh(n,e,t){return[e.key,n.renderOrder||0,t?1:0].join("|")}function Y2(n){n.updateMatrixWorld(!0);const e=new Map,t=new Map,i=(a,r)=>{if(!(a!==n&&a.userData&&a.userData.noMerge)){if(a.isMesh&&!a.isInstancedMesh&&!a.isSkinnedMesh&&!a.isBatchedMesh&&!Array.isArray(a.material)&&a.children.length===0&&a.geometry&&a.geometry.attributes&&a.geometry.attributes.position&&!a.geometry.morphAttributes?.position){const c=Lh(a,!0);if(c){const u=Dh(a,c,!0);t.has(u)||t.set(u,{spec:c,entries:[]}),t.get(u).entries.push({mesh:a,spec:c})}else{const u=Rh(a,!0);e.has(u)||e.set(u,[]),e.get(u).push(a)}return}for(const l of a.children)i(l)}};i(n);let s=0,o=0;for(const a of e.values()){if(a.length<2)continue;Ph(a,n,!0)&&(s++,o+=a.length-1)}for(const a of t.values()){if(a.entries.length<2)continue;Ih(a.entries,n,!0)&&(s++,o+=a.entries.length-1)}return n.updateMatrixWorld(!0),{mergedGroups:s,removedMeshes:o}}function q2(n,e=null,t=!1){n.updateMatrix();const i=new Map;for(const o of[...n.children]){if(e&&e.has(o)||!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.isBatchedMesh||o.children.length>0||Array.isArray(o.material)||!o.geometry||!o.geometry.attributes.position||o.userData.noMerge)continue;o.updateMatrix();const a=Rh(o,!1);i.has(a)||i.set(a,[]),i.get(a).push(o)}let s=0;for(const o of i.values()){if(o.length<2)continue;Ph(o,n,!1)&&(s+=o.length-1)}return t&&(s+=Nh(n,e,!0)),s}function Nh(n,e=null,t=!1){n.updateMatrix();const i=new Map;for(const o of[...n.children]){if(e&&e.has(o)||!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.isBatchedMesh||o.children.length>0||Array.isArray(o.material)||!o.geometry||!o.geometry.attributes.position||o.userData.noMerge||!t&&!o.material.isMeshStandardMaterial)continue;const a=Lh(o,t);if(!a)continue;o.updateMatrix();const r=Dh(o,a,!1);i.has(r)||i.set(r,{spec:a,entries:[]}),i.get(r).entries.push({mesh:o,spec:a})}let s=0;for(const o of i.values()){if(o.entries.length<2)continue;Ih(o.entries,n,!1)&&(s+=o.entries.length-1)}return s}function yt(n,e={}){const t=e.skip||null;let i=0;return i+=q2(n,t,!1),i+=Nh(n,t,!!e.allowBasic),i}const S=O,Te=Math.PI,Ur=new Map,gi=new Map;function N(n,e={}){const{rough:t=.68,metal:i=.05,emissive:s=0,emissiveIntensity:o=0,side:a=Xn,transparent:r=!1,opacity:l=1,flat:c=!1}=e,u=`${n}|${t}|${i}|${s}|${o}|${a}|${r}|${l}|${c}`;if(Ur.has(u))return Ur.get(u);const f=new Ne({color:n,roughness:t,metalness:i,emissive:s,emissiveIntensity:o,side:a,transparent:r,opacity:l,flatShading:c});return Ur.set(u,f),f}function Uo(n=10){const e=`cyl${n}`;return gi.has(e)||gi.set(e,new Ut(1,1,1,n,1)),gi.get(e)}function Ia(n=20){const e=`sph${n}`;return gi.has(e)||gi.set(e,new Xt(1,n,Math.max(8,Math.round(n*.7)))),gi.get(e)}function ve(n,e,t,i,s=null,o=20,a=!0){const r=new Y(Ia(o),t);return r.position.copy(i),r.scale.setScalar(e),s&&r.scale.multiply(new S(s.x,s.y,s.z)),r.castShadow=a,n.add(r),r}function D(n,e,t,i=new S,s=null,o=!0){const a=new Y(new An(e.x,e.y,e.z),t);return a.position.copy(i),s&&a.rotation.set(s.x,s.y,s.z),a.castShadow=o,n.add(a),a}function oe(n,e,t,i,s,o=10,a=!0,r=null){const l=new Y(Uo(o),s),c=e instanceof S?e:new S(e[0],e[1],e[2]),u=t instanceof S?t:new S(t[0],t[1],t[2]),f=new S().subVectors(u,c),h=f.length();return l.position.copy(c).addScaledVector(f,.5),l.quaternion.setFromUnitVectors(new S(0,1,0),f.normalize()),l.scale.set(i,h,r??i),l.castShadow=a,n.add(l),l}function Dt(n,e,t,i,s=24,o=8,a=!0){const r=new oc(e.map(u=>u instanceof S?u.clone():new S(u[0],u[1],u[2]))),l=new cc(r,s,t,o,!1),c=new Y(l,i);return c.castShadow=a,n.add(c),{mesh:c,curve:r}}function Z2(n=1,e=.3,t=.035){const i=`leaf${n}|${e}|${t}`;if(gi.has(i))return gi.get(i);const s=[[0,.14],[.16,.62],[.38,1],[.64,.86],[.86,.46],[1,.02]],o=[],a=[];s.forEach(([l,c],u)=>{const f=l*n,h=c*e*.5,d=-t*Math.sin(l*Te)+(l<.2?.02:0);if(o.push(-h,d,f,0,d+t*.85,f,h,d,f),u<s.length-1){const g=u*3,_=g+3;a.push(g,_,g+1,g+1,_,_+1),a.push(g+1,_+1,g+2,g+2,_+1,_+2)}});const r=new Ct;return r.setAttribute("position",new st(o,3)),r.setIndex(a),r.computeVertexNormals(),gi.set(i,r),r}function fi(n,e,t,i=!1){const s=new Y(Z2(n,e,.05),t);return s.castShadow=!0,i&&(s.scale.y=-1),s}const $2={duke:{name:"Duke Pellicano",body:"#fff8e8",shirt:{base:"#0b9d9a",mode:"tropical",colors:["#ffdd6a","#ff806b","#20c7bc","#07516a"]},hat:"cap",capColor:"#ffd34f",capBack:!0,glasses:"aviator",scarf:"#ff6e5b",chain:!0,limb:"#ffa13f"},babs:{name:"Babs Beakman",body:"#fff8e9",shirt:{base:"#a37bdd",mode:"floral",colors:["#fff2dd","#ffd26a","#ff93ad"]},hat:"sunhat",hatColor:"#ffecb7",ribbon:"#ff7f93",glasses:"round",glassesColor:"#ffd36a",limb:"#ffa348"},scooter:{name:"Scooter McGee",body:"#fff7e5",shirt:{base:"#ffd13f",mode:"dots",colors:["#ff734d","#274b9c"]},hat:"cap",capColor:"#ff6d4d",glasses:"shades",limb:"#ffa348"},chad:{name:"Chad Krill",body:"#fffaf0",shirt:{base:"#e34b48",mode:"stripes",colors:["#f8ebd3","#2852a6"]},hat:"sweatband",hatColor:"#ffe066",glasses:"sport",glassesColor:"#ff9f43",limb:"#ffab4e",crest:"#ff7a59"},brenda:{name:"Brenda Billworth",body:"#fff8ed",shirt:{base:"#ff5c9d",mode:"stripes",colors:["#fff1e2","#86217e"]},hat:"visor",hatColor:"#ffe168",glasses:"round",glassesColor:"#fff1d7",ponytail:"#ff85b2",limb:"#ffa348"},franny1:{name:"Franny Feathers",body:"#fff8e8",shirt:{base:"#22b5ae",mode:"floral",colors:["#fff4dd","#ffd15c","#ff7c86"]},hat:"flowercrown",glasses:"shades",limb:"#ffa348"},franny2:{name:"Tina Tailwind",body:"#fff6e3",shirt:{base:"#ff9654",mode:"floral",colors:["#fff1de","#32c4bc","#ffe16b"]},hat:"sunhat",hatColor:"#fff0c4",ribbon:"#20b6b0",glasses:"round",glassesColor:"#ffd46a",limb:"#ffa348"},countess:{name:"Countess von Pouch",body:"#fff8ee",shirt:{base:"#6334a4",mode:"diamond",colors:["#ffe294","#f1bedf"]},hat:"bighat",hatColor:"#51238d",ribbon:"#ffd36a",glasses:"round",glassesColor:"#ffdc82",plume:"#f4a6e6",limb:"#ffa348"},mayor:{name:"Mayor Mortimer",body:"#fff8e9",shirt:{base:"#27345f",mode:"suit",colors:["#ffd45a","#fff3d9","#1eb2b0"]},hat:"tophat",hatColor:"#253156",ribbon:"#ffce4d",glasses:"monocle",glassesColor:"#ffd35e",mustache:"#f4f0e8",sash:"#ffcf4c",chain:!0,limb:"#ffa348"},patrol:{name:"Bay Patrol",body:"#fff8e9",shirt:{base:"#1f376b",mode:"uniform",colors:["#91f4ea","#ffe377","#f8f3e0"]},hat:"police",hatColor:"#1c2e5c",ribbon:"#ffd25e",glasses:"shades",mustache:"#483527",badge:"#ffd25e",limb:"#ffa348"}},jt={sunny:{id:"sunny",name:"Sunny D.",value:0,tier:"starter",plate:"SUNNY D.",stats:{maxSpeed:15.2,accel:8.6,brake:19,reverse:5.2,reverseAccel:5.4,turn:2.26,boostSpeed:23.8,boostAccel:15.5},model:{kind:"cruiser",frame:"#ff744f",accent:"#ffd86a",accent2:"#1fc0b1",seat:"#2b3045",extras:["basketFish","rack","bell","tassels","fenders","rack","plate"]}},mint:{id:"mint",name:"Mint Condition",value:900,tier:"standard",plate:"MINT COND.",stats:{maxSpeed:15.5,accel:8.9,brake:19,reverse:5.2,reverseAccel:5.4,turn:2.32,boostSpeed:24.3,boostAccel:15.8},model:{kind:"cruiser",frame:"#78e0c0",accent:"#fbe9bd",accent2:"#ff7f95",seat:"#8a583e",extras:["basketFlowers","rack","bell","tassels","fenders","plate"]}},boom:{id:"boom",name:"Boom Box",value:1400,tier:"standard",plate:"BOOM BOX",stats:{maxSpeed:14.7,accel:8.2,brake:18,reverse:5,reverseAccel:5,turn:2.22,boostSpeed:23.2,boostAccel:15},model:{kind:"cargo",frame:"#ffd13f",accent:"#1e3155",accent2:"#ff6b4d",seat:"#262b3d",extras:["boombox","frontCrate","bell","flag","plate"]}},aero:{id:"aero",name:"Aero Guzzler",value:2200,tier:"sport",plate:"AERO 07",stats:{maxSpeed:18.8,accel:10.4,brake:20,reverse:4.4,reverseAccel:4.8,turn:1.98,boostSpeed:27.8,boostAccel:17},model:{kind:"road",frame:"#ef4c48",accent:"#f7f1e1",accent2:"#2e59b8",seat:"#1d2330",extras:["dropbars","bottle","number7","plate"]}},bomber:{id:"bomber",name:"Billworth Bomber",value:2600,tier:"sport",plate:"BOMBER",stats:{maxSpeed:17,accel:10.9,brake:20,reverse:4.8,reverseAccel:5,turn:2.1,boostSpeed:25.8,boostAccel:16.5},model:{kind:"ebike",frame:"#ff5c9d",accent:"#f6f0e3",accent2:"#782988",seat:"#262b3d",extras:["battery","deliveryBox","headlight","fenders","phone","plate"]}},tandem:{id:"tandem",name:"Double Trouble",value:3500,tier:"premium",plate:"2X TROUBLE",stats:{maxSpeed:15.9,accel:8.8,brake:18.5,reverse:4.8,reverseAccel:5,turn:2.02,boostSpeed:24.8,boostAccel:15.4},model:{kind:"tandem",frame:"#28bdb5",accent:"#ffe5a0",accent2:"#ff755f",seat:"#7d4f39",extras:["surfboard","rack","tassels","bell","plate"]}},royal:{id:"royal",name:"Royal Pouch",value:4800,tier:"premium",plate:"ROYAL POUCH",stats:{maxSpeed:16,accel:9.2,brake:19,reverse:5,reverseAccel:5.2,turn:2.18,boostSpeed:25.4,boostAccel:16.2},model:{kind:"vintage",frame:"#7438ab",accent:"#ffd36c",accent2:"#ff92c2",seat:"#3a224f",gold:!0,extras:["parasol","goldFenders","filigree","basketFlowers","bell","tassels","plate"]}},golden:{id:"golden",name:"Golden Beak",value:8e3,tier:"gold",plate:"GOLDEN BEAK",stats:{maxSpeed:18,accel:10.6,brake:21,reverse:5,reverseAccel:5.2,turn:2.12,boostSpeed:28,boostAccel:17.8},model:{kind:"chopper",frame:"#f7bd2f",accent:"#fff0b8",accent2:"#1c2d55",seat:"#f2bb58",gold:!0,extras:["sweptBars","bananaSeat","sissyBar","flagMayor","horn","bell","plate"]}},patrol:{id:"patrol",name:"Bay Patrol Interceptor",value:0,tier:"patrol",plate:"BAY PATROL",stats:{maxSpeed:15.4,accel:9.4,brake:21,reverse:5,reverseAccel:5.4,turn:2.36,boostSpeed:24.5,boostAccel:15.5},model:{kind:"patrol",frame:"#f3f4ef",accent:"#1a3e78",accent2:"#ff7758",seat:"#1d2740",extras:["patrol","fenders","rack","headlight","plate"]}},loaner:{id:"loaner",name:"The Squeaker",value:0,tier:"loaner",plate:"LOANER",stats:{maxSpeed:13.8,accel:8.3,brake:18.5,reverse:5,reverseAccel:5.2,turn:2.38,boostSpeed:22.4,boostAccel:15.2},model:{kind:"cruiser",frame:"#6ea9a0",accent:"#e7d4a5",accent2:"#c45a4b",seat:"#49392f",extras:["basketCrate","crookedRack","rust","bell","plate"]}}},K2=[{id:"babs",name:"Babs Beakman",bike:"mint",chars:["babs"],speed:4.25,route:"coastEast",spawn:{x:62,z:Li,dirX:-1,dirZ:0},barks:["HEY! THAT'S MY RIDE!","I JUST WAXED THAT!","SOMEONE CALL THE COAST GUARD!"]},{id:"scooter",name:"Scooter McGee",bike:"boom",chars:["scooter"],speed:5.75,route:"coastMid",spawn:{x:-10,z:Li,dirX:-1,dirZ:0},barks:["MY BOOM BOX!","NOT THE TAXI!","I HAD A PLAYLIST ON!"]},{id:"chad",name:"Chad Krill",bike:"aero",chars:["chad"],speed:10.15,route:"coast",spawn:{x:18,z:Li,dirX:-1,dirZ:0},barks:["BRO! MY PRs ARE RUINED!","THAT'S A RACE BIKE!","DO YOU EVEN KOM, BRO?"]},{id:"brenda",name:"Brenda Billworth",bike:"bomber",chars:["brenda"],speed:7.35,route:"center",spawn:{x:-35,z:mi,dirX:1,dirZ:0},barks:["THAT'S MY DELIVERY!","FISH DASH WILL FIND YOU!","OH, CLUCK OFF!"]},{id:"franny",name:"Franny Feathers +1",bike:"tandem",chars:["franny1","franny2"],speed:5.65,route:"midEast",spawn:{x:10,z:mi,dirX:1,dirZ:0},barks:["TANDEM DOWN!","WE WERE ON A DATE!","NOT THE SURFBOARD!"]},{id:"countess",name:"Countess von Pouch",bike:"royal",chars:["countess"],speed:4.72,route:"coastMid",spawn:{x:45,z:Li,dirX:-1,dirZ:0},barks:["HOW DARE YOU, PEASANT!","MY ROYAL POUCH!","I'LL HAVE YOUR TAIL FRIED!"]},{id:"mayor",name:"Mayor Mortimer",bike:"golden",chars:["mayor"],speed:6.9,route:"coast",spawn:{x:32,z:Li,dirX:-1,dirZ:0},barks:["MY GOLDEN BEAK!","VETO! VETO!","I'LL BUILD A WALL AROUND YOU!"]}],j2=[{id:"p1",name:"Officer Plume",route:"coastEast",spawn:{x:30,z:mi,dirX:1,dirZ:0}},{id:"p2",name:"Officer Sandpiper",route:"coast",spawn:{x:94,z:mi,dirX:1,dirZ:0}},{id:"p3",name:"Sergeant Seagull",route:"coastWest",spawn:{x:-50,z:Li,dirX:-1,dirZ:0}}],Fi={starter:{label:"YOUR RIDE",color:"#f6efe2"},loaner:{label:"TUNA LOANER",color:"#d8c7a4"},standard:{label:"EASY PICKIN’",color:"#7ce4c6"},sport:{label:"FAST & FLASHY",color:"#6cc9ff"},premium:{label:"HIGH ROLLER",color:"#ff94d0"},gold:{label:"THE BIG ONE",color:"#ffd45a"},patrol:{label:"BAY PATROL",color:"#ff706a"}};function J2(n){const e=n.model.kind,t={wheelR:.58,rearR:.58,frontR:.58,rearZ:-.75,frontZ:.79,bbZ:-.06,bbY:.54,bbR:.26,seatZ:-.34,seatY:1.24,barZ:.48,barY:1.43,barW:.42,lean:.045};e==="road"?Object.assign(t,{wheelR:.55,rearR:.55,frontR:.55,rearZ:-.69,frontZ:.77,bbZ:-.05,bbY:.5,bbR:.24,seatZ:-.34,seatY:1.31,barZ:.58,barY:1.32,barW:.41,lean:.17}):e==="cargo"?Object.assign(t,{rearZ:-.83,frontZ:.87,bbZ:-.02,seatZ:-.41,barZ:.53,barY:1.42,barW:.45}):e==="ebike"?Object.assign(t,{wheelR:.57,rearR:.57,frontR:.57,rearZ:-.75,frontZ:.81,bbZ:-.06,bbY:.53,seatZ:-.36,seatY:1.27,barZ:.5,barY:1.44,lean:.09}):e==="tandem"?Object.assign(t,{wheelR:.57,rearR:.57,frontR:.57,rearZ:-1.27,frontZ:.94,bbZ:-.05,bbY:.54,seatZ:-.31,seatY:1.24,barZ:.5,barY:1.43,barW:.42}):e==="vintage"?Object.assign(t,{seatZ:-.37,seatY:1.25,barZ:.5,barY:1.46,barW:.44,bbZ:-.08}):e==="chopper"?Object.assign(t,{wheelR:.67,rearR:.67,frontR:.53,rearZ:-.94,frontZ:1,bbZ:-.1,bbY:.56,bbR:.25,seatZ:-.43,seatY:1.11,barZ:.62,barY:1.52,barW:.53,lean:-.035}):e==="patrol"&&Object.assign(t,{seatZ:-.34,seatY:1.27,barZ:.5,barY:1.46,barW:.43,bbZ:-.06,lean:.08});const i={seatZ:t.seatZ,seatY:t.seatY,barZ:t.barZ,barY:t.barY,barW:t.barW,bbZ:t.bbZ,bbY:t.bbY,bbR:t.bbR,lean:t.lean,wheelR:t.wheelR,phase:0},s=e==="tandem"?[{...i},{...i,seatZ:-1.05,barZ:-.56,barY:1.42,barW:.39,bbZ:-.83,phase:.35,lean:.03}]:[i];return{...t,kind:e,seats:s}}function $f(n,e,t,i,s,o){const a=new Ae,r=e==="road"||e==="tandem"&&!1,l=r?.043:e==="patrol"?.07:.068,c=N("#232833",{rough:.88,metal:0}),u=!r&&(e!=="patrol"||t.frame==="#f3f4ef")&&e!=="chopper"?!0:e==="chopper"||e==="patrol",f=new $e(n-l,l,10,38);f.rotateY(Te/2);const h=new Y(f,c);if(h.castShadow=!0,a.add(h),e==="road"){const p=new $e(n-l*1.8,.022,8,36);p.rotateY(Te/2);const w=new Y(p,i);a.add(w);const x=new $e(n-.13,.026,6,32);x.rotateY(Te/2);const b=new Y(x,s);a.add(b)}else{if(u){const x=new $e(n-l*1.35,.022,6,36);x.rotateY(Te/2);const b=new Y(x,N("#fff3d8",{rough:.8}));a.add(b)}const p=new $e(n-l*2.15,.018,6,36);p.rotateY(Te/2);const w=new Y(p,t.gold&&(e==="vintage"||e==="chopper")?o:i);a.add(w)}const d=new Ut(.065,.065,.18,12);d.rotateZ(Te/2);const g=new Y(d,i);a.add(g);const _=N(t.gold?"#ffd36a":"#d8dde3",{rough:.35,metal:t.gold?.75:.5}),v=12;for(let p=0;p<v;p++){const w=p/v*Te*2,x=new Y(Uo(6),_);x.position.set(0,Math.cos(w)*(n-.08)*.5,Math.sin(w)*(n-.08)*.5),x.quaternion.setFromAxisAngle(new S(1,0,0),w),x.scale.set(.008,n-.09,.008),a.add(x)}return yt(a),a}function Kf(n,e){const t=new $e(n+.045,.04,6,26,Te*.94);t.rotateZ(Te*.03),t.rotateY(Te/2);const i=new Y(t,e);return i.castShadow=!0,i}function Q2(n,e,t,i){const s=new Ae,o=N("#c8955d",{rough:.92}),a=N("#95643c",{rough:.92}),r=.62,l=.42,c=.46;if(n==="basketCrate"){const u=N("#b98c5c",{rough:.95});D(s,new S(r,.035,c),u,new S(0,-l/2,0)),D(s,new S(.035,l,c),u,new S(-r/2,0,0)),D(s,new S(.035,l,c),u,new S(r/2,0,0)),D(s,new S(r,l,.035),u,new S(0,0,-c/2)),D(s,new S(r,l,.035),u,new S(0,0,c/2));for(let f=-1;f<=1;f+=2)D(s,new S(r+.045,.045,.045),a,new S(0,l/2,f*c/2)),D(s,new S(.045,.045,c+.045),a,new S(f*r/2,l/2,0));for(let f=0;f<2;f++)oe(s,new S(-.12+f*.22,-.16,f?.06:-.05),new S(-.12+f*.22,.17,f?.06:-.05),.055,N(f?"#1fb6b0":"#ffbb54",{rough:.25,metal:.15}));return s}D(s,new S(r,.035,c),o,new S(0,-l/2,0)),D(s,new S(.035,l,c),a,new S(-r/2,0,0)),D(s,new S(.035,l,c),a,new S(r/2,0,0)),D(s,new S(r,l,.035),a,new S(0,0,-c/2)),D(s,new S(r,l,.035),a,new S(0,0,c/2));for(let u=0;u<4;u++){const f=-l/2+.06+u*(l-.12)/3,h=u%2?o:a;D(s,new S(r+.015,.034,.022),h,new S(0,f,c/2+.018),null,!1),D(s,new S(r+.015,.034,.022),h,new S(0,f,-c/2-.018),null,!1),D(s,new S(.022,.034,c+.015),h,new S(r/2+.018,f,0),null,!1),D(s,new S(.022,.034,c+.015),h,new S(-r/2-.018,f,0),null,!1)}if(D(s,new S(r+.05,.045,.05),a,new S(0,l/2,-c/2)),D(s,new S(r+.05,.045,.05),a,new S(0,l/2,c/2)),D(s,new S(.05,.045,c+.05),a,new S(-r/2,l/2,0)),D(s,new S(.05,.045,c+.05),a,new S(r/2,l/2,0)),n==="basketFish")for(let u=0;u<2;u++){const f=new Ae;ve(f,1,N(u?"#80bee2":"#a7d9ef",{rough:.25,metal:.5}),new S,{x:.075,y:.11,z:.28},14);const h=new Y(new pn(.085,.16,4),N(u?"#5aa3d0":"#86c3e4",{rough:.3,metal:.4}));h.rotation.x=-Te/2,h.position.z=-.33,f.add(h),ve(f,.018,N("#162230",{rough:.3}),new S(.045,.04,.2),null,8,!1),ve(f,.018,N("#162230",{rough:.3}),new S(-.045,.04,.2),null,8,!1),f.position.set(u?.12:-.1,.09,u?.02:-.03),f.rotation.set(-.55,u?.25:-.2,u?.2:-.3),yt(f),s.add(f)}else if(n==="basketFlowers"){const u=N("#2a8a53",{rough:.85}),f=[e.accent2||"#ff8aa5","#ffe178","#fff3da","#ff8c69"];for(let h=0;h<6;h++){const d=-.2+h%3*.2,g=-.09+Math.floor(h/3)*.17,_=.22+h%2*.1;oe(s,new S(d,-.1,g),new S(d*1.18,_,g*1.1),.012,u,6,!1);const v=new Ae,p=N(f[h%f.length],{rough:.7});for(let w=0;w<5;w++){const x=w/5*Te*2;ve(v,.062,p,new S(Math.cos(x)*.055,0,Math.sin(x)*.055),{x:1,y:.48,z:1},8,!1)}ve(v,.045,N("#ffd34f",{rough:.7}),new S(0,.025,0),{x:1,y:.65,z:1},8,!1),v.position.set(d*1.18,_,g*1.1),yt(v),s.add(v)}}return s}function ev(n){const e=new Ae,t=N("#222a3c",{rough:.5,metal:.2}),i=N(n.accent2,{rough:.4,metal:.2});D(e,new S(.78,.47,.34),t,new S(0,.02,0)),D(e,new S(.82,.07,.38),i,new S(0,-.12,.01)),D(e,new S(.8,.07,.38),i,new S(0,.21,.01));const s=N("#111726",{rough:.55,metal:.3}),o=N("#505d78",{rough:.35,metal:.5});for(let l=-1;l<=1;l+=2){const c=new Y(new Ut(.145,.145,.05,24),s);c.rotation.x=Te/2,c.position.set(l*.22,.01,-.18),e.add(c);const u=new Y(new $e(.125,.018,6,24),o);u.position.set(l*.22,.01,-.21),e.add(u),ve(e,.05,o,new S(l*.22,.01,-.21),{x:1,y:1,z:.45},10,!1)}D(e,new S(.12,.15,.035),N("#111726",{rough:.35,metal:.2}),new S(0,.07,-.18)),D(e,new S(.07,.03,.045),N("#ff7ca5",{rough:.3,emissive:"#ff4c90",emissiveIntensity:.5}),new S(0,.09,-.2),null,!1),Dt(e,[new S(-.26,.25,0),new S(-.2,.36,0),new S(.2,.36,0),new S(.26,.25,0)],.026,i,16,6),oe(e,new S(.33,.24,.05),new S(.48,.78,.05),.012,i,6,!1);const a=[],r=["#ff5c9d","#ffd45a","#48e0d2","#ff5c9d","#48e0d2","#ffd45a"];for(let l=0;l<6;l++){const c=new je({color:r[l],toneMapped:!1}),u=D(e,new S(.045,.028,.026),c,new S(-.185+l*.074,.16,-.185),null,!1);a.push(u)}return e.userData.leds=a,e}function tv(n,e){const t=new Ae,i=N(n,{rough:.35,metal:.05}),s=new ki(.16,1.95,6,14),o=new Y(s,i);o.rotation.x=Te/2,o.scale.set(1.5,1,.34),o.castShadow=!0,t.add(o);const a=new Y(new ki(.04,1.72,4,8),N(e,{rough:.4}));return a.rotation.x=Te/2,a.scale.set(.5,1,.35),a.position.set(0,.075,0),t.add(a),oe(t,new S(-.26,1.22,0),new S(.26,.95,0),.022,N("#f7ebd4",{rough:.8}),6,!1),t}function nv(){const n=new Ae,e=N("#ffd36c",{rough:.35,metal:.6});oe(n,new S(0,0,0),new S(0,1.8,0),.022,e,8);const t=new pn(.62,.24,12,1,!0).toNonIndexed(),i=[new Be("#ffd36c"),new Be("#8b56c4"),new Be("#fff1d7"),new Be("#8b56c4")],s=t.attributes.position,o=new Float32Array(s.count*3);for(let l=0;l<s.count;l+=3){const c=i[l/3%i.length];for(let u=0;u<3;u++)o[(l+u)*3]=c.r,o[(l+u)*3+1]=c.g,o[(l+u)*3+2]=c.b}t.setAttribute("color",new Kt(o,3)),t.computeVertexNormals();const a=new Y(t,new Ne({vertexColors:!0,side:rt,roughness:.8}));a.position.y=1.86,a.castShadow=!0,n.add(a);const r=new Y(new $e(.59,.035,6,30),N("#ffd36c",{rough:.5,metal:.2}));return r.rotation.x=Te/2,r.position.y=1.74,n.add(r),ve(n,.065,N("#ffd36c",{rough:.3,metal:.7}),new S(0,2.02,0),null,12,!1),n}function _c(n){const e=n.model,t=e.kind,i=J2(n),s=new Ae,o=N(e.frame,{rough:e.gold?.24:t==="road"?.35:.42,metal:e.gold?.82:t==="road"?.35:.28}),a=N(e.accent,{rough:.34,metal:e.gold?.75:.42}),r=N(e.accent2,{rough:.44,metal:.15}),l=N(e.seat,{rough:.7,metal:.02}),c=N("#202736",{rough:.58,metal:.2}),u=N("#dfe5e8",{rough:.22,metal:.72}),f=N("#f8c442",{rough:.22,metal:.82}),h=e.gold?f:a,d=new S(0,i.rearR,i.rearZ),g=new S(0,i.frontR,i.frontZ),_=new S(0,i.bbY,i.bbZ),v=i.seats[0],p=new S(0,v.seatY-.05,v.seatZ+.05),w=new S(0,v.barY,v.barZ),x=new S(0,v.barY-.16,v.barZ-.08),b=new S(0,x.y-.35,x.z+.045),E=t==="road"?.032:t==="chopper"?.043:.04,C=$f(i.rearR,t,e,a,r,h);C.position.copy(d),s.add(C);const A=$f(i.frontR,t,e,a,r,h);if(A.position.copy(g),s.add(A),t==="cruiser"||t==="vintage"||t==="cargo")Dt(s,[p,new S(0,.94,.03),new S(0,.81,.27),b],E,o,22,10),Dt(s,[b,new S(0,.64,.42),new S(0,.51,.28),_],E*.95,o,20,10);else if(t==="chopper")Dt(s,[x,new S(0,1.19,.42),new S(0,.98,.02),p],E,o,24,10),Dt(s,[b,new S(0,.72,.56),new S(0,.55,.36),_],E,o,24,10);else if(t==="tandem"){oe(s,p,x,E,o,10),oe(s,b,_,E,o,10),oe(s,_,p,E,o,10);const q=i.seats[1],Z=new S(0,q.seatY-.05,q.seatZ+.05),he=new S(0,i.bbY,q.bbZ);oe(s,new S(0,_.y-.02,_.z),he,E,o,10),oe(s,he,Z,E,o,10),oe(s,new S(0,p.y-.13,p.z),new S(0,Z.y-.08,Z.z+.18),E*.82,o,10),oe(s,new S(0,q.barY-.02,q.barZ),new S(0,v.seatY-.09,v.seatZ),.032,o,10)}else oe(s,p,x,E,o,10),oe(s,b,_,E,o,10),oe(s,_,p,E,o,10);if(oe(s,_,d,E*.62,o,8),oe(s,p,d,E*.58,o,8),t==="tandem"){const q=i.seats[1],Z=new S(0,i.bbY,q.bbZ);oe(s,Z,d,E*.62,o,8),oe(s,new S(0,q.seatY-.05,q.seatZ+.05),d,E*.58,o,8)}oe(s,b,x,E*1.34,r,12),Dt(s,[b,new S(0,b.y-.18,g.z-.055),new S(0,g.y+.1,g.z-.02),g],E*.72,u,16,8),ve(s,.055,u,d,{x:.5,y:1,z:1},10,!1),ve(s,.052,u,new S(0,i.bbY,i.bbZ),{x:.7,y:1,z:1},10,!1);const R=new Y(new Ut(.085,.085,.24,14),r);R.rotation.z=Te/2,R.position.copy(_),s.add(R);for(let q=0;q<i.seats.length;q++){const Z=i.seats[q],he=new S(0,Z.seatY-.06,Z.seatZ+.05);oe(s,new S(0,Z.bbY,Z.bbZ),he,.028,u,8),ve(s,1,l,new S(0,Z.seatY,Z.seatZ),{x:.24,y:.09,z:t==="chopper"?.58:.38},18,!0),e.gold&&D(s,new S(.34,.025,.08),f,new S(0,Z.seatY-.02,Z.seatZ-.33),null,!1)}const M=t==="chopper"||t==="road"?u:o;oe(s,x,w.clone().add(new S(0,-.035,0)),.033,u,10);const y=N("#232735",{rough:.84,metal:0}),L=v.barW,B=v.barZ,F=v.barY;if(t==="road")for(let q=-1;q<=1;q+=2)Dt(s,[new S(0,F,B),new S(q*.2,F,B+.02),new S(q*.37,F-.02,B+.11),new S(q*.405,F-.17,B+.14),new S(q*.4,F-.3,B+.03),new S(q*.385,F-.32,B-.07)],.026,a,22,8),oe(s,new S(q*.402,F-.17,B+.14),new S(q*.395,F-.27,B-.01),.035,y,8,!1);else if(t==="chopper")for(let q=-1;q<=1;q+=2)Dt(s,[new S(0,F-.02,B),new S(q*.25,F+.09,B+.05),new S(q*.47,F+.11,B-.08),new S(q*.56,F+.08,B-.27)],.029,u,20,8),oe(s,new S(q*.47,F+.11,B-.08),new S(q*.57,F+.08,B-.29),.04,y,8,!1);else{Dt(s,[new S(-L,F,B+.035),new S(-L*.72,F,B),new S(L*.72,F,B),new S(L,F,B+.035)],.029,M,20,8);for(let q=-1;q<=1;q+=2)oe(s,new S(q*(L-.17),F,B+.032),new S(q*(L+.015),F,B+.036),.043,y,10,!1);t==="patrol"&&Dt(s,[new S(-L*.7,F,B+.02),new S(0,F+.1,B+.1),new S(L*.7,F,B+.02)],.022,u,16,6,!1)}const $=[],ee=t==="tandem"?2:1;for(let q=0;q<ee;q++){const Z=q===0?_:new S(0,i.bbY,i.seats[1].bbZ),he=new Ae;he.position.copy(Z);const Le=e.gold?f:t==="road"?r:u,Fe=new Y(new $e(.14,.026,8,24),Le);Fe.rotation.y=Te/2,Fe.position.x=.13,he.add(Fe);for(let gt=0;gt<3;gt++){const G=new Y(Uo(6),Le),Ot=gt/3*Te*2;G.position.set(.13,Math.cos(Ot)*.065,Math.sin(Ot)*.065),G.quaternion.setFromAxisAngle(new S(1,0,0),Ot),G.scale.set(.018,.13,.018),he.add(G)}oe(he,new S(-.15,0,0),new S(-.15,i.bbR,0),.025,u,8,!1),oe(he,new S(.15,0,0),new S(.15,-i.bbR,0),.025,u,8,!1),D(he,new S(.16,.035,.11),c,new S(-.23,i.bbR,0),null,!1),D(he,new S(.16,.035,.11),c,new S(.23,-i.bbR,0),null,!1),yt(he),s.add(he),$.push(he),q===0&&(oe(s,new S(.11,Z.y+i.bbR+.13,Z.z),new S(.11,i.rearR+.075,i.rearZ),.012,c,6,!1),oe(s,new S(.11,Z.y-i.bbR-.135,Z.z),new S(.11,i.rearR-.075,i.rearZ),.012,c,6,!1))}const ie=n.plate||n.name.toUpperCase(),le=n.tier==="gold"?"#ffd45a":n.tier==="patrol"?"#d9efff":"#fff1d4",Q=mh(ie,le,"#142843"),me=t==="chopper"?1.13:.94,xe=i.rearZ-.4;D(s,new S(.42,.155,.035),c,new S(0,me,xe),null,!1);const Ce=new Y(new lt(.39,.13),new je({map:Q,toneMapped:!1}));Ce.rotation.y=Te,Ce.position.set(0,me,xe-.022),s.add(Ce);const He={tassels:[],flags:[],leds:[],lights:null,headlight:null,parasol:null,boombox:null},ze=e.extras||[],ne=new S(0,F-.17,g.z+.28),ae=2*i.rearR+.09,X=i.rearZ-.03;let te=!1;for(const q of ze)if(q==="fenders"||q==="goldFenders"){const Z=q==="goldFenders"?f:t==="patrol"?r:a,he=Kf(i.rearR,Z);he.position.set(0,d.y,d.z),s.add(he);const Le=Kf(i.frontR,Z);Le.position.set(0,g.y,g.z),Le.rotation.x=.65,s.add(Le)}else if(q==="rack"||q==="crookedRack")te=!0,D(s,new S(.34,.035,.52),a,new S(0,ae,X),new S(0,0,q==="crookedRack"?.05:0),!1),oe(s,new S(-.16,ae,X-.2),new S(-.15,i.rearR,i.rearZ),.016,u,6,!1),oe(s,new S(.16,ae,X-.2),new S(.15,i.rearR,i.rearZ),.016,u,6,!1),oe(s,new S(-.16,ae,X+.22),new S(-.07,p.y-.1,p.z-.02),.016,u,6,!1),oe(s,new S(.16,ae,X+.22),new S(.07,p.y-.1,p.z-.02),.016,u,6,!1),t==="tandem"&&q==="rack"&&D(s,new S(.38,.035,.42),a,new S(0,ae,X),null,!1);else if(q==="basketFish"||q==="basketFlowers"||q==="basketCrate"||q==="frontCrate"){const Z=Q2(q==="frontCrate"?"basketCrate":q,e);yt(Z),Z.position.copy(ne),s.add(Z),oe(s,new S(-.18,ne.y+.18,ne.z-.22),new S(-.25,F-.03,B+.02),.018,u,6,!1),oe(s,new S(.18,ne.y+.18,ne.z-.22),new S(.25,F-.03,B+.02),.018,u,6,!1)}else if(q==="bell"){const Z=e.gold?f:u;ve(s,.055,Z,new S(-L*.68,F+.065,B+.015),{x:1,y:.72,z:1},12,!1),D(s,new S(.07,.018,.025),r,new S(-L*.74,F+.07,B-.02),null,!1)}else if(q==="tassels"){const Z=[e.accent2,e.accent,"#fff1d8"];for(let he=-1;he<=1;he+=2){const Le=new Ae;Le.position.set(he*L,F-.015,B+.045);for(let Fe=0;Fe<3;Fe++){const gt=D(Le,new S(.022,.32,.012),N(Z[Fe%Z.length],{rough:.8}),new S(he*(Fe-1)*.028,-.17,-.01*Fe),null,!1);gt.rotation.z=he*-.05*(Fe-1)}yt(Le),s.add(Le),He.tassels.push({g:Le,phase:he*.8})}}else if(q==="flag"){oe(s,new S(.2,.95,X-.25),new S(.27,1.75,X-.3),.016,u,6,!1);const Z=new Ae;Z.position.set(.265,1.71,X-.295),D(Z,new S(.32,.21,.02),r,new S(.17,0,0),null,!1),Z.rotation.y=.38,s.add(Z),He.flags.push({g:Z,phase:1.2})}else if(q==="boombox"){te||D(s,new S(.38,.035,.55),a,new S(0,ae,X),null,!1);const Z=ev(e);yt(Z),Z.position.set(0,ae+.255,X-.03),s.add(Z),He.boombox=Z,He.leds.push(...Z.userData.leds||[])}else if(q!=="dropbars"){if(q==="bottle")oe(s,new S(0,.82,.18),new S(0,1.1,.44),.062,r,12,!1),oe(s,new S(0,1.1,.44),new S(0,1.16,.485),.038,N("#f4f0e6",{rough:.6}),10,!1);else if(q==="number7"){const Z=an({title:"7",bg:"#f8f1df",fg:"#e94f4a",accent:"#1f3158",border:"#1f3158",width:128,height:128,fontSize:86,radius:16});D(s,new S(.24,.24,.024),N("#fff5df",{rough:.6}),new S(.06,.94,p.z-.03),new S(0,0,.1),!1);const he=new Y(new lt(.21,.21),new je({map:Z,toneMapped:!1}));he.rotation.y=Te,he.position.set(.06,.94,p.z-.046),he.rotation.z=-.1,s.add(he)}else if(q==="battery")D(s,new S(.16,.22,.52),c,new S(0,.77,.2),new S(-.42,0,0)),D(s,new S(.175,.045,.34),N("#47f0df",{rough:.3,emissive:"#1fc1b9",emissiveIntensity:.6}),new S(0,.86,.2),new S(-.42,0,0),!1);else if(q==="deliveryBox"){const Z=new Ae;D(Z,new S(.62,.54,.5),N("#ffc94d",{rough:.72}),new S(0,.27,0)),D(Z,new S(.635,.12,.515),r,new S(0,.4,0)),D(Z,new S(.66,.07,.54),N("#fff3dd",{rough:.65}),new S(0,.58,0));const he=an({title:"FISH DASH",sub:"HOT & FRESH",bg:"#ff5c9d",fg:"#fff4dd",accent:"#ffe16c",border:"#ffe16c",width:512,height:320,fontSize:62,subSize:28,radius:20}),Le=new Y(new lt(.56,.36),new je({map:he,toneMapped:!1}));Le.rotation.y=Te,Le.position.set(0,.28,-.253),Z.add(Le),Z.position.set(0,ae-.02,X+.02),s.add(Z),te||D(s,new S(.4,.035,.62),a,new S(0,ae-.025,X+.02),null,!1)}else if(q==="headlight"){oe(s,x.clone().add(new S(0,-.06,.08)),x.clone().add(new S(0,-.06,.2)),.085,u,14,!1);const Z=new Y(new Oi(.07,18),new je({color:"#fff2b0",toneMapped:!1}));Z.position.copy(x).add(new S(0,-.06,.205)),s.add(Z),He.headlight=Z}else if(q==="phone")D(s,new S(.19,.025,.12),c,new S(0,F+.075,B+.02),new S(-.5,0,0),!1),D(s,new S(.16,.012,.09),N("#4ce8dc",{rough:.3,emissive:"#1bbeb8",emissiveIntensity:.6}),new S(0,F+.09,B+.025),new S(-.5,0,0),!1);else if(q==="surfboard"){const Z=tv("#ff8f62","#ffe074");yt(Z),Z.position.set(.38,1.72,-.3),Z.rotation.set(.04,0,-.09),s.add(Z),oe(s,new S(.14,1.38,X+.26),new S(.44,1.82,-.22),.026,c,6,!1),oe(s,new S(.14,1.38,X-.3),new S(.44,1.98,-.38),.026,c,6,!1)}else if(q==="parasol"){const Z=nv();yt(Z),Z.position.set(.13,1.01,X-.13),Z.rotation.set(-.2,0,-.14),s.add(Z),He.parasol=Z}else if(q==="filigree"){for(let Z=-1;Z<=1;Z+=2){const he=new Y(new $e(.11,.022,6,22,Te*1.45),f);he.position.set(Z*.06,.78,.08),he.rotation.y=Z*.3,he.rotation.z=.5*Z,s.add(he)}ve(s,.065,f,new S(0,1.02,.36),null,12,!1),D(s,new S(.02,.1,.52),f,new S(.113,i.bbY+.08,i.bbZ-.14),null,!1)}else if(q!=="sweptBars"){if(q==="bananaSeat")ve(s,1,l,new S(0,v.seatY-.01,v.seatZ-.13),{x:.26,y:.085,z:.68},18,!0);else if(q==="sissyBar"){for(let Z=-1;Z<=1;Z+=2)Dt(s,[new S(Z*.16,i.rearR,i.rearZ),new S(Z*.17,1.45,i.rearZ-.32),new S(Z*.13,2.12,i.rearZ-.4)],.03,u,16,8);oe(s,new S(-.15,2.08,i.rearZ-.398),new S(.15,2.08,i.rearZ-.398),.032,u,10,!1),oe(s,new S(-.15,1.74,i.rearZ-.36),new S(.15,1.74,i.rearZ-.36),.026,u,10,!1),D(s,new S(.32,.32,.08),l,new S(0,1.86,i.rearZ-.37),null,!1)}else if(q==="flagMayor"){oe(s,new S(0,2.1,i.rearZ-.4),new S(0,2.85,i.rearZ-.42),.024,f,8);const Z=an({title:"MAYOR",bg:"#fff1d5",fg:"#1b315b",accent:"#ffcc4f",border:"#1b315b",width:512,height:220,fontSize:92,sub:"4 VICE BAY",subSize:30,radius:14}),he=new Ae;he.position.set(0,2.62,i.rearZ-.42);const Le=new Y(new lt(.58,.25),new je({map:Z,side:rt,toneMapped:!1}));Le.position.set(.32,.02,-.12),Le.rotation.y=Math.PI+.35,he.add(Le),s.add(he),He.flags.push({g:he,phase:2.1})}else if(q==="horn"){oe(s,new S(-.2,F-.12,B+.02),new S(-.34,F-.12,B+.1),.055,f,14,!1);const Z=new Y(new Ut(.095,.04,.14,16,1,!0),f);Z.rotation.x=Te/2,Z.rotation.z=-.5,Z.position.set(-.37,F-.12,B+.16),s.add(Z)}else if(q==="rust"){const Z=N("#9c5b32",{rough:.95});D(s,new S(.08,.16,.28),Z,new S(.01,.97,.15),new S(.2,.2,.1),!1),D(s,new S(.07,.22,.18),Z,new S(-.06,.66,-.31),null,!1),D(s,new S(.05,.09,.24),Z,new S(.26,.78,-.2),new S(0,0,.15),!1),D(s,new S(.02,.18,.26),N("#d6c596",{rough:.9}),new S(-.21,.92,-.1),new S(.08,0,.22),!1)}else if(q==="patrol"){D(s,new S(.24,.035,.42),a,new S(0,ae,X),null,!1),oe(s,new S(-.14,ae,X-.17),new S(0,ae+.26,X-.19),.016,u,6,!1),oe(s,new S(.14,ae,X-.17),new S(0,ae+.26,X-.19),.016,u,6,!1),D(s,new S(.54,.06,.16),c,new S(0,ae+.3,X-.2),null,!1);const Z=new je({color:"#ff2b4f",toneMapped:!1}),he=new je({color:"#2f77ff",toneMapped:!1});ve(s,.105,Z,new S(-.19,ae+.39,X-.2),{x:.9,y:.85,z:.85},16,!1),ve(s,.105,he,new S(.19,ae+.39,X-.2),{x:.9,y:.85,z:.85},16,!1);const Le=cs(),Fe=(G,Ot)=>{const at=new is({map:Le,color:G,transparent:!0,opacity:.8,depthWrite:!1,blending:Wn,toneMapped:!1}),ot=new qs(at);return ot.position.set(Ot,ae+.39,X-.26),ot.scale.set(1.3,1.3,1),s.add(ot),ot};He.lights={redMat:Z,blueMat:he,redGlow:Fe("#ff304c",-.19),blueGlow:Fe("#3d84ff",.19)};const gt=an({title:"BAY PATROL",bg:"#f2f3ed",fg:"#1b3f79",accent:"#ff7c5a",border:"#1b3f79",width:512,height:160,fontSize:78,radius:14});for(let G=-1;G<=1;G+=2){const Ot=new Y(new lt(.56,.2),new je({map:gt,toneMapped:!1}));Ot.position.set(G*.2,.99,.02),Ot.rotation.y=G*Te/2,s.add(Ot),D(s,new S(.025,.26,.66),a,new S(G*.18,.98,.02),null,!1)}D(s,new S(.3,.22,.25),a,new S(0,ae+.02,X+.19)),D(s,new S(.05,.16,.26),r,new S(-.16,ae+.03,X+.19),null,!1),D(s,new S(.05,.16,.26),r,new S(.16,ae+.03,X+.19),null,!1)}}}return s.traverse(q=>{q.isMesh&&(q.frustumCulled=!0)}),yt(s),{group:s,spec:n,cfg:i,wheels:[C,A],cranks:$,anim:He,spin:0,rearWheel:C,frontWheel:A}}function kr(n,{time:e,speedNorm:t,cadence:i,dt:s=0,pedaling:o=!0,boosting:a=!1,sirenPhase:r=0,lightsActive:l=!1}){const c=Math.min(1.25,Math.abs(t)/24);if(s>0){n.spin+=t*s/Math.max(.45,n.cfg.wheelR);for(const f of n.wheels)f.rotation.x=n.spin}for(const f of n.cranks)f.rotation.x=i;const u=n.anim;for(const f of u.tassels)f.g.rotation.x=.28+Math.sin(e*8+f.phase)*.12-c*.34,f.g.rotation.z=Math.sin(e*6.3+f.phase)*.1;for(const f of u.flags)f.g.rotation.x=Math.sin(e*5+f.phase)*.1+Math.sin(e*11+f.phase)*.04,f.g.rotation.z=Math.sin(e*7+f.phase)*.06;if(u.parasol&&(u.parasol.rotation.z=-.14+Math.sin(e*3.5)*.035+Math.sin(e*8)*c*.025,u.parasol.rotation.x=-.2+Math.sin(e*2.8+1)*.025),u.leds.length&&u.leds.forEach((f,h)=>{f.scale.y=.5+Math.abs(Math.sin(e*(5.2+h*.7)+h*1.3))*(a?1.5:.9)+(h%2?.5:0)*Math.max(0,Math.sin(e*9+h))}),u.lights){const f=u.lights,h=l?Math.sin(r*9)>0:!0,d=l?!h:!0;f.redMat.color.set(h?"#ff2a4a":"#4e1322"),f.blueMat.color.set(d?"#2d7aff":"#162a60"),f.redGlow.material.opacity=h?.9:.12,f.blueGlow.material.opacity=d?.9:.12;const g=1.15+(l?.25*Math.abs(Math.sin(r*12)):0);f.redGlow.scale.set(g,g,1),f.blueGlow.scale.set(g,g,1)}}function iv(n,e){const t=new Ae,i=e.hatColor||"#ffd45a",s=N(i,{rough:.68}),o=N(e.ribbon||"#ff826d",{rough:.55});N("#fff8e8",{rough:.85});const a=e.hat;if(a==="cap"){const r=new Y(new Xt(.295,26,14,0,Te*2,0,Te/2),s);r.scale.set(1,.65,1.03),r.position.set(0,.16,0),r.castShadow=!0,t.add(r);const l=ve(t,1,s,new S(0,.2,e.capBack?-.27:.27),{x:.29,y:.032,z:.19},20,!0);if(l.rotation.x=e.capBack?-.12:.12,ve(t,.038,o,new S(0,.355,0),null,10,!1),e.capBack){const c=new Y(new $e(.275,.025,6,24,Te*.8),N("#1f2b46",{rough:.6}));c.rotation.x=Te/2,c.rotation.z=Te+.3,c.position.y=.18,t.add(c)}else D(t,new S(.2,.085,.035),o,new S(0,.26,.277),new S(-.12,0,0),!1)}else if(a==="sunhat"){t.rotation.set(-.08,.08,-.11);const r=N("#ffe8b6",{rough:.86}),l=new Y(new Ut(.62,.66,.035,36),r);l.position.y=.21,l.castShadow=!0,t.add(l);const c=new Y(new Xt(.3,26,14,0,Te*2,0,Te*.54),s);c.scale.set(1,.72,1.03),c.position.y=.235,c.castShadow=!0,t.add(c);const u=new Y(new $e(.286,.036,8,28),o);u.rotation.x=Te/2,u.position.y=.305,t.add(u),ve(t,1,o,new S(-.3,.33,.09),{x:.11,y:.055,z:.06},12,!1),ve(t,1,o,new S(-.34,.25,.11),{x:.06,y:.14,z:.03},12,!1),ve(t,.035,N("#ffe178",{rough:.4}),new S(-.3,.33,.13),null,8,!1)}else if(a==="bighat"){t.rotation.set(-.09,.05,-.16);const r=N(i,{rough:.62}),l=new Y(new Ut(.72,.82,.045,40),r);l.position.y=.23,l.castShadow=!0,t.add(l);const c=new Y(new $e(.74,.022,6,40),o);c.rotation.x=Te/2,c.position.y=.258,t.add(c);const u=new Y(new Xt(.36,26,16,0,Te*2,0,Te*.56),s);u.scale.set(1,.9,1.02),u.position.y=.25,u.castShadow=!0,t.add(u);const f=new Y(new $e(.335,.044,8,28),o);f.rotation.x=Te/2,f.position.y=.345,t.add(f);const h=new Ne({color:e.plume||"#f0a0e0",roughness:.7,side:rt});for(let d=0;d<3;d++){const g=fi(.72-d*.1,.26,h);g.position.set(.2+d*.03,.5,0),g.rotation.order="YXZ",g.rotation.set(-.75-d*.12,2+d*.25,.35),t.add(g)}ve(t,.065,N("#ffd45a",{rough:.2,metal:.8}),new S(.22,.42,.25),{x:1,y:1,z:.5},12,!1)}else if(a==="tophat"){t.rotation.set(-.02,.05,-.08);const r=new Y(new Ut(.275,.295,.48,28),s);r.position.y=.49,r.castShadow=!0,t.add(r);const l=new Y(new Ut(.283,.283,.035,28),s);l.position.y=.74,t.add(l);const c=new Y(new Ut(.42,.44,.04,32),s);c.position.y=.275,c.castShadow=!0,t.add(c);const u=new Y(new Ut(.299,.301,.105,28,1,!0),o);u.position.y=.34,t.add(u),D(t,new S(.11,.1,.035),N("#ffe06a",{rough:.25,metal:.75}),new S(0,.34,.295),null,!1),D(t,new S(.18,.11,.02),N("#ff7461",{rough:.65}),new S(.17,.37,.235),new S(0,.6,.14),!1)}else if(a==="police"){t.rotation.set(-.02,0,0);const r=new Y(new Xt(.305,26,14,0,Te*2,0,Te*.55),s);r.scale.set(1,.74,1.04),r.position.y=.17,r.castShadow=!0,t.add(r);const l=new Y(new Ut(.312,.314,.085,28,1,!0),N("#101b35",{rough:.55}));l.position.y=.252,t.add(l);const c=new Y(new $e(.29,.018,6,26),o);c.rotation.x=Te/2,c.position.y=.302,t.add(c);const u=ve(t,1,N("#131c33",{rough:.48}),new S(0,.205,.28),{x:.3,y:.035,z:.2},20,!0);u.rotation.x=.16;const f=new Y(new Oi(.065,8),N("#ffd25e",{rough:.25,metal:.7}));f.position.set(0,.335,.275),f.rotation.x=-.2,t.add(f),ve(t,.042,N("#fff2ba",{rough:.3,metal:.5}),new S(0,.47,0),{x:1,y:.5,z:1},10,!1)}else if(a==="visor"){const r=ve(t,1,s,new S(0,.18,.26),{x:.31,y:.032,z:.22},20,!0);r.rotation.x=.14;const l=new Y(new $e(.268,.038,8,26),s);l.rotation.x=Te/2,l.position.y=.17,t.add(l),D(t,new S(.12,.06,.04),o,new S(0,.2,.275),null,!1)}else if(a==="sweatband"){const r=new Y(new $e(.264,.042,8,26),s);r.rotation.x=Te/2,r.position.y=.15,t.add(r),ve(t,.06,s,new S(0,.14,-.27),null,10,!1);for(let l=-1;l<=1;l+=2){const c=D(t,new S(.065,.3,.02),s,new S(l*.07,0,-.3),new S(.3,0,l*.35),!1);c.castShadow=!1}}else if(a==="flowercrown"){const r=new Y(new $e(.266,.036,8,28),N("#3f8f58",{rough:.8}));r.rotation.x=Te/2,r.position.y=.2,t.add(r);const l=["#fff0d0","#ffd35e","#ff88a6","#fff0d0","#ffd35e","#ff88a6","#fff0d0"];for(let c=0;c<7;c++){const u=c/7*Te*2,f=new Ae,h=N(l[c],{rough:.72});for(let d=0;d<5;d++){const g=d/5*Te*2;ve(f,.05,h,new S(Math.cos(g)*.045,0,Math.sin(g)*.045),{x:1,y:.55,z:1},8,!1)}ve(f,.034,N("#ffb932",{rough:.7}),new S(0,.015,0),{x:1,y:.65,z:1},8,!1),f.position.set(Math.sin(u)*.255,.245,Math.cos(u)*.255),t.add(f)}}return n.add(t),t}function sv(n,e){const t=e.glasses,i=new Ae,s=N(e.glassesColor||"#ffd36a",{rough:.28,metal:.72}),o=new Ne({color:"#192a38",roughness:.15,metalness:.55,emissive:"#0a1720",emissiveIntensity:.35});if(!t)return null;if(t==="aviator"){for(let a=-1;a<=1;a+=2){const r=ve(i,.1,o,new S(a*.12,.075,.238),{x:.95,y:.67,z:.22},16,!1);r.rotation.y=a*.22;const l=D(i,new S(.19,.025,.035),s,new S(a*.12,.147,.236),null,!1);l.rotation.y=a*.22,oe(i,new S(a*.215,.085,.21),new S(a*.252,.065,-.03),.018,s,6,!1),D(i,new S(.08,.018,.018),N("#ffe4a8",{rough:.2,emissive:"#ffbb6e",emissiveIntensity:.25}),new S(a*.1,.09,.264),new S(0,a*.2,-.55),!1)}oe(i,new S(-.035,.095,.255),new S(.035,.095,.255),.016,s,6,!1)}else if(t==="round"){for(let a=-1;a<=1;a+=2){const r=new Y(new $e(.082,.02,8,24),s);r.position.set(a*.118,.075,.252),r.rotation.y=a*.22,r.castShadow=!1,i.add(r);const l=new Y(new Oi(.07,20),o);l.position.set(a*.118,.075,.249),l.rotation.y=a*.22,i.add(l),D(i,new S(.055,.018,.015),N("#fff4da",{rough:.2,emissive:"#ffe3a0",emissiveIntensity:.2}),new S(a*.1,.095,.267),new S(0,a*.22,-.6),!1),oe(i,new S(a*.2,.09,.22),new S(a*.25,.065,-.04),.017,s,6,!1)}oe(i,new S(-.04,.085,.26),new S(.04,.085,.26),.015,s,6,!1)}else if(t==="shades"){for(let a=-1;a<=1;a+=2){const r=D(i,new S(.2,.088,.046),o,new S(a*.117,.078,.248),null,!1);r.rotation.y=a*.24,r.rotation.z=-a*.06,D(i,new S(.075,.017,.02),N("#6c96ab",{rough:.18,metal:.4,emissive:"#5d9ab3",emissiveIntensity:.25}),new S(a*.095,.102,.273),new S(0,a*.24,-.52),!1),oe(i,new S(a*.218,.085,.225),new S(a*.258,.065,-.035),.02,N("#171d2d",{rough:.4}),6,!1)}D(i,new S(.085,.032,.04),N("#171d2d",{rough:.4}),new S(0,.095,.254),null,!1)}else if(t==="sport"){const a=new Ne({color:"#ff8a32",roughness:.12,metalness:.65,emissive:"#b9500f",emissiveIntensity:.35}),r=new Y(new Xt(.25,20,12,.35,Te*.72,1.25,.55),a);r.scale.set(1.05,.66,.68),r.position.set(0,.08,.045),i.add(r),Dt(i,[new S(-.022,.105,.273),new S(0,.135,.282),new S(.022,.105,.273)],.018,s,8,6,!1),D(i,new S(.23,.025,.035),s,new S(0,.132,.236),null,!1);for(let l=-1;l<=1;l+=2)oe(i,new S(l*.22,.085,.17),new S(l*.255,.065,-.04),.016,s,6,!1)}else if(t==="monocle"){const a=new Y(new $e(.087,.021,8,24),s);a.position.set(.122,.078,.255),a.rotation.y=.22,i.add(a);const r=new Y(new Oi(.073,20),new Ne({color:"#d8f1f5",roughness:.05,metalness:.35,transparent:!0,opacity:.42}));r.position.set(.122,.078,.25),r.rotation.y=.22,i.add(r),Dt(i,[new S(.2,.02,.235),new S(.275,-.1,.2),new S(.285,-.24,.14),new S(.25,-.35,.08)],.012,s,16,6,!1),D(i,new S(.18,.035,.04),N("#f5f0e3",{rough:.8}),new S(-.12,.19,.22),new S(0,0,.22),!1)}return n.add(i),i}function ov(n,e,t){const i={};for(const s of[-1,1]){const o=new Y(Uo(10),e),a=new Y(Uo(10),e),r=new Y(Ia(10),e),l=new Y(Ia(10),e),c=new Ae,u=new Y(Ia(14),t);u.scale.set(.16,.06,.3),u.castShadow=!0,c.add(u);for(let f=-1;f<=1;f++){const h=new Y(new pn(.055,.2,5),t);h.rotation.x=Te/2,h.position.set(f*.095,-.01,.27),h.scale.z=.55,c.add(h)}yt(c),o.castShadow=a.castShadow=r.castShadow=l.castShadow=!0,r.scale.setScalar(.085),l.scale.setScalar(.1),n.add(o,a,r,l,c),i[s]={thigh:o,shin:a,knee:r,hip:l,foot:c}}return i}function xc(n,e,t={}){const i=$2[n],s=new Ae,o=(t.seed??0)+n.length*.37,a=.56,r=e.seatY+.62,l=e.seatZ-.03,c=N(i.body||"#fff8e8",{rough:.84,metal:.02}),u=new Ne({color:i.body||"#fff8e8",roughness:.85,metalness:.02,side:rt}),f=new Ae;f.position.set(0,r,l),f.rotation.x=e.lean,s.add(f),ve(f,a,c,new S(0,0,0),{x:.88,y:1.03,z:1.1},28,!0);const h=lh(i.shirt),d=new Ne({map:h,roughness:.8,metalness:.02,side:Xn}),g=new Xt(.572,32,20,0,Te*2,Te*.36,Te*.47),_=new Y(g,d);_.scale.set(.88,1.03,1.1),_.castShadow=!0,f.add(_);const v=new Y(new $e(.185,.04,8,24),N(i.ribbon||i.shirt.base,{rough:.7}));v.rotation.x=Te/2-.2,v.position.set(0,.45,.25),f.add(v);const p=new Ae;p.position.set(0,-.03,-.5),f.add(p);for(let X=-2;X<=2;X++){const te=fi(.86-Math.abs(X)*.06,.3,u);te.rotation.order="YXZ",te.rotation.set(-.2-Math.abs(X)*.04,Te+X*.22,0),te.position.set(X*.045,0,0),p.add(te)}const w=new Ae;w.position.set(0,.34,.25),f.add(w),Dt(w,[new S(0,-.07,-.02),new S(0,.25,-.07),new S(0,.56,.06),new S(0,.68,.31)],.155,c,22,14,!0);const x=new Ae;x.position.set(0,.72,.36),w.add(x),ve(x,.275,c,new S(0,0,0),{x:1,y:.98,z:1.04},28,!0);for(let X=-1;X<=1;X+=2){const te=fi(.28,.14,u);te.rotation.order="YXZ",te.rotation.set(-.1,Te+X*.65,X*.25),te.position.set(X*.19,-.05,-.13),x.add(te)}const b=N("#121725",{rough:.25,metal:.05}),E=new je({color:"#ffffff"});for(let X=-1;X<=1;X+=2)ve(x,.088,N("#fffaf0",{rough:.4}),new S(X*.178,.075,.165),{x:.8,y:1,z:.55},14,!1),ve(x,.05,b,new S(X*.197,.075,.21),{x:.8,y:1,z:.6},12,!1),ve(x,.017,E,new S(X*.213,.092,.236),null,8,!1);for(let X=-1;X<=1;X+=2){const te=D(x,new S(.16,.034,.05),N(i.brow||"#f3e7d4",{rough:.85}),new S(X*.13,.2,.195),new S(0,X*.2,-X*.24),!1);te.castShadow=!1}const C=sv(x,i),A=new Ne({color:"#ffc44a",roughness:.42,metalness:.04,emissive:"#b46412",emissiveIntensity:.06}),R=new Ne({color:"#ff9848",roughness:.5,metalness:.02,emissive:"#b43f12",emissiveIntensity:.08}),M=new Ae;M.position.set(0,.015,.17),x.add(M);const y=[{z:0,w:.195,top:.105,bot:-.035},{z:.38,w:.175,top:.09,bot:-.035},{z:.76,w:.135,top:.042,bot:-.06},{z:1.02,w:.075,top:-.012,bot:-.1},{z:1.12,w:.03,top:-.075,bot:-.19},{z:1.13,w:.012,top:-.17,bot:-.235}],L=[],B=[];y.forEach((X,te)=>{if(L.push(0,X.top+.032,X.z,-X.w,X.top,X.z,-X.w*.86,X.bot,X.z,X.w*.86,X.bot,X.z,X.w,X.top,X.z),te<y.length-1){const q=te*5,Z=q+5;for(let he=0;he<5;he++){const Le=(he+1)%5;B.push(q+he,q+Le,Z+he,q+Le,Z+Le,Z+he)}}});const F=new Ct;F.setAttribute("position",new st(L,3)),F.setIndex(B),F.computeVertexNormals();const $=new Y(F,A);$.castShadow=!0,M.add($),ve(M,.06,N("#f38b2e",{rough:.45}),new S(0,-.16,1.1),{x:.65,y:1.15,z:1.1},12,!1),D(M,new S(.03,.025,.62),N("#ffe48a",{rough:.45}),new S(0,.11,.36),new S(.075,0,0),!1);const ee=new Ae;ee.position.set(0,-.02,.17),x.add(ee);const ie=ve(ee,.22,R,new S(0,-.175,.6),{x:.98,y:1.1,z:2.55},28,!0),le=ie.scale.clone();D(ee,new S(.35,.045,.9),N("#ffd35e",{rough:.48}),new S(0,-.055,.54),new S(.02,0,0),!1);for(let X=-1;X<=1;X+=2)ve(M,.022,N("#744016",{rough:.7}),new S(X*.06,.115,.18),{x:1,y:.3,z:1.3},8,!1);if(i.mustache){const X=new Ne({color:i.mustache,roughness:.86,side:rt});for(let te=-1;te<=1;te+=2){const q=fi(.28,.12,X);q.rotation.order="YXZ",q.rotation.set(-1.25,Te+te*.38,-te*.45),q.position.set(te*.03,.01,.235),x.add(q)}}const Q=iv(x,i);if(i.ponytail){const X=new Ne({color:i.ponytail,roughness:.82,side:rt}),te=new Y(new $e(.07,.028,6,16),N("#fff1d6",{rough:.6}));te.position.set(0,.13,-.28),te.rotation.x=.4,x.add(te);for(let q=0;q<3;q++){const Z=fi(.52-q*.07,.19,X);Z.rotation.order="YXZ",Z.rotation.set(.95+q*.08,Te-.15+q*.28,.12),Z.position.set(0,.14,-.29),x.add(Z)}}if(i.crest){const X=new Ne({color:i.crest,roughness:.8,side:rt});for(let te=0;te<3;te++){const q=fi(.27,.1,X);q.rotation.order="YXZ",q.rotation.set(-.25,Te+(te-1)*.2,(te-1)*.2),q.position.set((te-1)*.04,.24,0),x.add(q)}}let me=null;if(i.scarf){me=new Ae,me.position.set(0,.44,.13);const X=new Ne({color:i.scarf,roughness:.78,side:rt}),te=new Y(new $e(.205,.06,8,24),X);te.rotation.x=Te/2-.16,te.position.set(0,.02,.11),f.add(te);for(let q=0;q<2;q++){const Z=fi(.86-q*.12,.2,X);Z.rotation.order="YXZ",Z.rotation.set(.1,Te+(q?.28:-.2),0),Z.position.set(q?.035:-.035,0,0),me.add(Z)}f.add(me)}if(i.chain){const X=N("#ffd45a",{rough:.25,metal:.78}),te=new Y(new $e(.255,.026,6,26,Te*1.05),X);te.position.set(0,.28,.2),te.rotation.set(.35,0,Te*.98),f.add(te),ve(f,.062,X,new S(0,-.02,.575),{x:1,y:1.15,z:.35},12,!1)}if(i.sash){const X=N(i.sash,{rough:.62});D(f,new S(.145,1.02,.045),X,new S(.06,.02,-.588),new S(0,0,.55),!1),D(f,new S(.145,1.02,.045),X,new S(.06,.02,.6),new S(0,0,-.55),!1)}if(n==="patrol"){const X=an({title:"BAY PATROL",bg:"#ffd45a",fg:"#1b335c",accent:"#fff3da",border:"#1b335c",width:512,height:180,fontSize:78,radius:16}),te=new Y(new lt(.42,.15),new je({map:X,toneMapped:!1}));te.rotation.y=Te,te.position.set(0,.17,-.608),f.add(te)}const xe={},Ce=new S(e.barW*.93,e.barY-r,e.barZ-l);for(const X of[-1,1]){const te=new Ae;te.position.set(X*.39,.24,.12),f.add(te);const Z=new S(X*Ce.x,Ce.y,Ce.z).clone().sub(te.position),he=new S(X*.25,-.13,.25);Dt(te,[new S(0,0,0),new S(X*.15,-.1,.16),he,Z.clone().multiplyScalar(.76).add(new S(X*.01,.01,.02)),Z],.105,c,20,10,!0),ve(te,.105,c,Z,{x:1.05,y:.82,z:1.08},14,!0);for(let Le=0;Le<3;Le++){const Fe=fi(.32,.13,u);Fe.rotation.order="YXZ",Fe.rotation.set(-.62-Le*.06,Te-X*(.2+Le*.14),X*.1),Fe.position.copy(Z).add(new S(X*.045,.025,-.02)),te.add(Fe)}for(let Le=0;Le<3;Le++){const Fe=fi(.68-Le*.07,.21,u);Fe.rotation.order="YXZ",Fe.rotation.set(1.12+Le*.04,Te+X*(.12+Le*.1),X*.08),Fe.position.set(X*.08,-.07-Le*.025,-.02),te.add(Fe)}xe[X]=te}const He=N(i.limb||"#ffa13f",{rough:.62,metal:.02}),ze=N("#f18d35",{rough:.58,metal:.02}),ne=ov(s,He,ze);yt(f),yt(p),yt(x),C&&yt(C),yt(M),yt(ee,{skip:new Set([ie])}),yt(Q);for(const X of[-1,1])yt(xe[X]);return{root:s,charKey:n,ch:i,seed:o,bodyGroup:f,bodyBaseY:r,bodyBaseZ:l,lean:e.lean,neckPivot:w,head:x,upperBeak:M,jaw:ee,pouch:ie,pouchBaseScale:le,glasses:C,hat:Q,tail:p,scarf:me,wings:xe,legs:ne,seat:e,cadenceAngle:t.phase||0,mouthOpen:0,lookBias:t.lookBias??-.27}}const av=new S,rv=new S,xa=new S;new S;const lv=new S(0,1,0);function jf(n,e,t,i){xa.subVectors(t,e);const s=xa.length();n.position.copy(e).addScaledVector(xa,.5),n.quaternion.setFromUnitVectors(lv,xa.normalize()),n.scale.set(i,s,i)}function Jf(n,e,t,i){const s=n.seat,o=n.legs[e],a=e*.205,r=s.seatY+.2,l=s.seatZ+.045,c=s.bbR;let u=e*.3,f=s.bbY+c*Math.cos(t)+.015,h=s.bbZ+c*Math.sin(t)+.03;if(i.kick>0&&i.kickSide===e){const ee=Math.sin(Math.min(1,Math.max(0,i.kick))*Te);u=e*(.3+.92*ee),f+=.28*ee,h+=.16*ee}const d=.6,g=.62;let _=f-r,v=h-l,p=Math.hypot(_,v);const w=d+g-.01;if(p>w){const ee=w/p;_*=ee,v*=ee,p=w,f=r+_,h=l+v}const x=_/p,b=v/p,E=(d*d-g*g+p*p)/(2*p),C=Math.sqrt(Math.max(0,d*d-E*E)),A=b,R=-x,M=a+(u-a)*.5+e*.04,y=r+x*E+A*C,L=l+b*E+R*C,B=av.set(a,r,l),F=rv.set(M,y,L);jf(o.thigh,B,F,.092);const $=new S(u,f,h);jf(o.shin,F,$,.075),o.knee.position.copy(F),o.hip.position.copy(B),o.foot.position.set(u+e*.01,f-.035,h+.075),o.foot.rotation.x=-.12+Math.cos(t)*.16,o.foot.rotation.y=e*.06}function Da(n,e){const{time:t=0,speed:i=0,speedNorm:s=0,pedaling:o=!0,boosting:a=!1,steer:r=0,kick:l=0,kickSide:c=1,dazed:u=0,wreck:f=!1,mouthOpen:h=0,cadenceDelta:d=0,idle:g=!1}=e;d&&(n.cadenceAngle+=d*(n.seat.phase,1));const _=n.cadenceAngle,v=o&&!f?1:0,p=l>0?Math.sin(Math.min(1,Math.max(0,l))*Te):0,w=Math.sin(_*2+n.seed)*(.018+.014*(v?1:.3)),x=n.bodyGroup;f?(x.position.set(0,n.bodyBaseY,n.bodyBaseZ),x.rotation.x=n.lean+.25+Math.sin(t*9+n.seed)*.12,x.rotation.z=Math.sin(t*8+n.seed)*.18,x.rotation.y=Math.sin(t*7+n.seed)*.12):(x.position.y=n.bodyBaseY+w-(a?.02:0),x.position.z=n.bodyBaseZ,x.rotation.x=n.lean+(v?.022:.01)+(a?.09:0)+Math.sin(_*2+n.seed)*.012+(u?Math.sin(t*7)*.09*u:0),x.rotation.z=r*.13+c*p*.16+(u?Math.sin(t*10+1)*.12*u:0),x.rotation.y=Math.sin(_+n.seed)*.022*(v?1:.25));const b=n.neckPivot,E=n.lookBias+Math.sin(t*.85+n.seed*2)*.06+r*.08-(a?.1:0);b.rotation.y=f?Math.sin(t*6+n.seed)*.25:E-.04*Math.sin(_*2)*v,b.rotation.x=f?-.1+Math.sin(t*8)*.08:(v?.028+Math.sin(_*2+n.seed)*.018:.02)+(a?.1:0)-p*.1,b.rotation.z=f?0:r*.055+(u?Math.sin(t*11)*.14*u:0);const C=n.head;C.rotation.x=.035+Math.sin(t*1.6+n.seed)*.035*(g?1:.5)+p*.14,C.rotation.y=Math.sin(t*1.1+n.seed*1.7)*.035,C.rotation.z=r*.05+(f?Math.sin(t*12)*.2:0),n.hat&&(n.hat.rotation.x=Math.sin(t*2.2+n.seed)*.018+(a?-.06:0)+(f?-.12:0));const A=Math.min(1,Math.max(h,n.mouthOpen));n.upperBeak.rotation.x=-.055*A+Math.sin(t*2.1+n.seed)*.01-(a?.015:0),n.jaw.rotation.x=.1*A+Math.sin(t*2.6+n.seed)*.018+(a?.025:0);const R=1+Math.sin(t*5+n.seed+_*.6)*.035+s*.035+(a?.03:0);if(n.pouch.scale.set(n.pouchBaseScale.x,n.pouchBaseScale.y*R,n.pouchBaseScale.z*(1+Math.sin(t*4.5+_)*.012)),n.pouch.rotation.x=-.02+Math.sin(t*4.3+n.seed)*.014-.05*A,n.tail.rotation.y=Math.sin(t*3.6+n.seed)*.1+r*.17,n.tail.rotation.x=.07+Math.sin(t*3+n.seed)*.05+s*.12,n.scarf){const L=f?.6+Math.sin(t*13)*.3:.14+s*.58+(a?.34:0);n.scarf.rotation.x=L+Math.sin(t*(7+s*5)+n.seed)*.14,n.scarf.rotation.z=r*.3+Math.sin(t*5.2)*.07,n.scarf.children.forEach((B,F)=>{B.rotation.x=Math.sin(t*9+F*1.4)*.09,B.rotation.y=Te+(F?.28:-.2)+Math.sin(t*6+F)*.12})}const M=f?.72+Math.sin(t*17+n.seed)*.58:p*.5+Math.sin(t*2.2+n.seed)*.025+(a?.04:0)+(u?Math.sin(t*12)*.32*u:0);n.wings[-1].rotation.z=-M,n.wings[1].rotation.z=M,f&&(n.wings[-1].rotation.x=-.35+Math.sin(t*13)*.2,n.wings[1].rotation.x=-.35+Math.sin(t*13+1)*.2);const y={kick:l,kickSide:c};Jf(n,-1,_,y),Jf(n,1,_+Te,y)}const on=Math.PI,k=O,{mulberry32:cv,shade:Ul,makeSignTexture:Is,makeVerticalSignTexture:Qf}=hc,ko=new Ne({color:"#245a73",roughness:.16,metalness:.55,emissive:"#0b3348",emissiveIntensity:.5}),Fs=new Ne({color:"#ffd88e",roughness:.3,metalness:.15,emissive:"#ffab44",emissiveIntensity:.95}),fv=new Ne({color:"#ffd083",roughness:.26,metalness:.2,emissive:"#ff9e35",emissiveIntensity:.85}),Ri=n=>new je({color:n,toneMapped:!1}),uv=[{x:157.5,zFront:12.8,w:27,d:23,h:11.6,style:"surf",name:"CORAL & CO.",sub:"SURF · SKATE · SUNSCREEN",facade:"#77cdbb",trim:"#fff0d1",accent:"#ff7b60",baseColor:"#3f9e9b",signBg:"#123e4d",signFg:"#fff2d8",signAccent:"#ffd158",signBorder:"#ffd158",signW:10.6,signY:4.08,sfW:11.5},{x:112.5,zFront:12.8,w:28,d:28,h:22.8,style:"hotel",name:"TIKI TIDES",sub:"HOTEL · POOL · PINA COLADAS",facade:"#ffd8a7",trim:"#fff0d1",accent:"#21b3ad",baseColor:"#e1a272",signBg:"#12354a",signFg:"#ffe17a",signAccent:"#ff9870",signBorder:"#ffe17a",vTitle:"TIKI",signTitle:"TIKI TIDES",roofSub:"HOTEL · POOL · PINA COLADAS",signW:9.4,sfW:10.5,balconies:3,tower:!0,roofColor:"#b76760"},{x:58.4,zFront:12.8,w:10.8,d:18,h:9.6,style:"postcard",name:"PELICAN POST",sub:"POSTCARDS & BAD IDEAS",facade:"#ffe18d",trim:"#fff3d8",accent:"#16a6a5",baseColor:"#e0ac58",signBg:"#178f95",signFg:"#fff2d2",signAccent:"#ffe274",signBorder:"#fff2d2",signW:9.1,sfW:7},{x:73.4,zFront:12.8,w:16.4,d:22,h:13.3,style:"diner",name:"KRILL'S",sub:"BURGERS · SHAKES · SUNRISE",facade:"#ff7368",trim:"#fff2dd",accent:"#1ab1ac",baseColor:"#b7454e",signBg:"#13243e",signFg:"#fff0c2",signAccent:"#ffcf56",signBorder:"#fff0c2",signW:10.7,sfW:11.5,roofColor:"#7f3943"},{x:14.1,zFront:12.8,w:11.5,d:20,h:15.8,style:"cinema",name:"SALTWATER",sub:"CINEMA · 2 SCREENS",facade:"#f4e6c8",trim:"#b53b43",accent:"#f0ba47",baseColor:"#a85048",signBg:"#75243a",signFg:"#ffe7ae",signAccent:"#ffcf56",signBorder:"#ffcf56",signW:8.7,sfW:7.6,vTitle:"CINEMA",roofColor:"#5f2a35",awning:!1},{x:28.6,zFront:12.8,w:16.6,d:24,h:14.4,style:"arcade",name:"FLAMINGO ARCADE",signTitle:"FLAMINGO",sub:"ARCADE · PLAY · WIN · REPEAT",facade:"#302155",trim:"#ff8dca",accent:"#46e0e2",baseColor:"#1c133a",signBg:"#170d35",signFg:"#ffa5dc",signAccent:"#67f4e9",signBorder:"#ff8dca",signW:11.6,sfW:10.5,roofColor:"#20163f",awning:!1},{x:-16.5,zFront:12.8,w:16.1,d:32,h:11.4,style:"shop",name:"TIDE & TAN",sub:"SUNNIES · SANDALS · SOUVENIRS",facade:"#ffcab6",trim:"#fff1da",accent:"#21b3ad",baseColor:"#e69586",signBg:"#fff0d4",signFg:"#143b5e",signAccent:"#e45d61",signBorder:"#e45d61",signW:10.2,sfW:10.2,roofColor:"#b96e65"},{x:-29,zFront:26,w:21,d:20,h:13.6,style:"pawn",name:"BIG TUNA'S",sub:"PAWN & PEDALS · WE BUY HOT",facade:"#16949d",trim:"#ffd76b",accent:"#ffcd4e",baseColor:"#0d5968",signBg:"#102941",signFg:"#ffe46e",signAccent:"#75efe3",signBorder:"#ffe46e",signW:13.4,signH:2.4,signY:4.25,signTexW:1400,signTexH:256,signFontSize:126,sfW:8.5,upperStart:8.35,roofColor:"#0e3f52",awning:!1,warmWindows:1},{x:-74.9,zFront:12.8,w:12.2,d:19,h:10.2,style:"creamery",name:"GULLIBLE CREAMERY",signTitle:"GULLIBLE",sub:"CREAMERY · 32 FLAVORS · 0 REGRETS",facade:"#9fe4d3",trim:"#fff0d6",accent:"#ff8da6",baseColor:"#61bba9",signBg:"#ff8fab",signFg:"#fff8e7",signAccent:"#173958",signBorder:"#fff8e7",signW:10.4,sfW:8.6,roofColor:"#cc6b8c"},{x:-59.8,zFront:12.8,w:12.8,d:24,h:13.3,style:"tattoo",name:"SHELL SHOCK",sub:"TATTOO · NO CRYBABIES",facade:"#243857",trim:"#ff8e75",accent:"#56ded5",baseColor:"#14233d",signBg:"#11233c",signFg:"#ffa089",signAccent:"#6ce8dd",signBorder:"#ff8e75",signW:10.4,sfW:8.6,roofColor:"#17223a",awning:!1},{x:-112.5,zFront:12.8,w:28,d:28,h:25.8,style:"hotel",name:"HOTEL MIRAMAR",sub:"OCEANFRONT · COCKTAILS",facade:"#ffb7b2",trim:"#fff1d9",accent:"#1ba9af",baseColor:"#df7f86",signBg:"#15344e",signFg:"#fff4de",signAccent:"#ffce5d",signBorder:"#ffce5d",vTitle:"MIRAMAR",signTitle:"HOTEL MIRAMAR",roofSub:"OCEANFRONT · COCKTAILS · 1927",signW:9,sfW:10.5,balconies:4,tower:!0,roofColor:"#8d4c62"},{x:-157.5,zFront:12.8,w:27,d:28,h:28.2,style:"bank",name:"BEACON BANK",sub:"VICE BAY · EST. 1926",facade:"#eadfc7",trim:"#fff3dc",accent:"#1d9b9e",baseColor:"#a99983",signBg:"#143b53",signFg:"#ffe8b0",signAccent:"#ffce61",signBorder:"#ffce61",signW:10.4,signY:5.75,sfW:11.2,upperStart:7.5,roofColor:"#7b898c",awning:!1}],hv=[{x:-112,w:25,d:17,h:12.4,style:"storage",facing:"north",name:"SAND DOLLAR STORAGE",sub:"UNITS FROM $19 · BRING A BOAT",facade:"#f0d5a8",trim:"#fff0d7",accent:"#1b9a98",baseColor:"#bf9e70",signBg:"#173b52",signFg:"#ffe8b1",signAccent:"#50ddd1",signBorder:"#ffe8b1",signW:10.8,roofColor:"#a98260"},{x:-68,w:26,d:16,h:9.5,style:"industrial",facing:"north",name:"KRILL'S KOLD BREW",sub:"COLD COFFEE · WARM BEER",facade:"#c97d60",trim:"#ffefd7",accent:"#1fa7a5",baseColor:"#8b5043",signBg:"#15263e",signFg:"#ffd980",signAccent:"#ffb25d",signBorder:"#ffbc65",signW:10.4,roofColor:"#7f4d44"},{x:-22,w:23,d:18,h:11.6,style:"industrial",facing:"north",name:"VICE VOLT ELECTRIC",sub:"LIGHTS · WIRES · QUESTIONABLE ADVICE",facade:"#7ccfc3",trim:"#fff1d9",accent:"#ffd15a",baseColor:"#3d9b98",signBg:"#17384f",signFg:"#fff0c4",signAccent:"#ffe068",signBorder:"#ffe068",signW:10.2,roofColor:"#356f7b"},{x:16,w:23,d:16,h:13.6,style:"motel",facing:"north",name:"BAY BREEZE LAUNDRY",sub:"WASH · FOLD · FORGET YOUR TROUBLES",facade:"#f3b8c8",trim:"#fff1dd",accent:"#24aba8",baseColor:"#c782a2",signBg:"#1e4262",signFg:"#fff1dc",signAccent:"#ffdc72",signBorder:"#ffdc72",signW:9.4,roofColor:"#a56182",balconies:2},{x:68,w:26,d:17,h:11.8,style:"shop",facing:"north",name:"PARROT & PINE",sub:"PLANTS · RECORDS · GOOD VIBES",facade:"#f6d18c",trim:"#fff0d2",accent:"#1b9d99",baseColor:"#c59a5d",signBg:"#144750",signFg:"#fff1d2",signAccent:"#ffcc5b",signBorder:"#ffcc5b",signW:9.6,roofColor:"#a27a4c"},{x:112,w:25,d:18,h:16.2,style:"factory",facing:"north",name:"GULL'S GYM",sub:"LIFT HEAVY · FLY HIGH",facade:"#fb9f7f",trim:"#ffefd9",accent:"#1fa7a5",baseColor:"#bd6a58",signBg:"#172d4a",signFg:"#ffecbc",signAccent:"#5ee5da",signBorder:"#5ee5da",signW:9.2,roofColor:"#87483e"}],Uh=[...uv.map(n=>({...n,facing:"south",z:n.zFront+n.d/2})),...hv.map(n=>({...n,zFront:73.5,z:73.5-n.d/2}))];function Na(n,e,t){if(!e.length)return null;const i=new Za(new An(1,1,1),t,e.length),s=new kt;return e.forEach((o,a)=>{s.position.set(o.x,o.y,o.z),s.rotation.set(0,o.ry||0,0),s.scale.set(o.sx,o.sy,o.sz),s.updateMatrix(),i.setMatrixAt(a,s.matrix)}),i.instanceMatrix.needsUpdate=!0,i.castShadow=!1,i.receiveShadow=!1,n.add(i),i}function ui(n,e,t,i,s,o,a,r={}){const l=new lt(t,i),c=new je({map:e,toneMapped:!1,transparent:!!r.transparent,side:r.doubleSide?rt:Xn}),u=new Y(l,c);return u.position.set(s,o,a),u.rotation.y=on,n.add(u),u}function eu(n,e,t=!1){const i=new Ae;let s;t?s=new Ne({map:Ui(n,e,5),roughness:.8,side:rt}):s=new Ne({color:n,roughness:.8,side:rt});const o=new lt(1.5,.9,8,2),a=new Y(o,s);return a.position.set(.78,0,0),i.add(a),i.userData.flag=a,i}function dv(n,e,t,i){const{w:s,d:o,h:a,style:r}=e,l=-o/2,c=e.sfShift??0;if(r==="pawn"){D(n,new k(6.7+.55,3.55,.28),N(e.trim,{rough:.6}),new k(c,1.8,l-.08));const E=Ui("#263348","#3f526b",12),C=new Ne({color:"#ffd276",roughness:.5,emissive:"#ef9b33",emissiveIntensity:.5});D(n,new k(6.7,2.95,.16),C,new k(c,1.75,l-.23));const A=new Y(new An(6.7,.5,.2),new Ne({map:E,roughness:.55,metalness:.4}));A.position.set(c,3.25,l-.28),n.add(A);for(let L=0;L<4;L++)D(n,new k(6.7,.045,.08),N("#ffcf54",{rough:.6}),new k(c,1+L*.7,l-.33),null,!1);for(let L=-1;L<=1;L+=2)D(n,new k(.25,3.3,.12),N("#ffd452",{rough:.6,emissive:"#ffcc44",emissiveIntensity:.18}),new k(c+L*(6.7/2+.38),1.85,l-.27),null,!1);D(n,new k(1.15,2.45,.14),N("#19374d",{rough:.55}),new k(-s/2+2.2,1.55,l-.1)),D(n,new k(.7,1,.08),N("#ffd17a",{rough:.3,emissive:"#ffb244",emissiveIntensity:.45}),new k(-s/2+2.2,2.1,l-.19),null,!1),ve(n,.06,N("#ffd45a",{rough:.25,metal:.7}),new k(-s/2+1.76,1.52,l-.2),null,10,!1);const R=N("#b57948",{rough:.9});D(n,new k(.85,.85,.85),R,new k(s/2-2.2,.55,l-.65),new k(0,.22,0),!0),D(n,new k(.68,.68,.68),N("#d79b63",{rough:.9}),new k(s/2-2,1.27,l-.63),new k(0,-.18,0),!0);const M=Ui(e.accent,e.trim,11),y=new Ne({map:M,roughness:.82});D(n,new k(6.7+.5,.1,1.5),y,new k(c,3.62,l-.8),new k(.22,0,0)),D(n,new k(6.7+.5,.28,.05),y,new k(c,3.38,l-1.52),null,!1);return}if(r==="bank"){const b=new Ne({color:"#8c5e2b",roughness:.3,metalness:.65,emissive:"#4d2b0c",emissiveIntensity:.25});D(n,new k(3,3.75,.2),b,new k(0,2.18,l-.12)),D(n,new k(.08,3.6,.08),N("#ffd15a",{rough:.3,metal:.7}),new k(0,2.18,l-.25),null,!1);for(let E=-1;E<=1;E+=2)D(n,new k(1.06,1.45,.07),Fs,new k(E*.64,2.75,l-.24),null,!1),D(n,new k(2.25,2.65,.12),Fs,new k(E*5.15,2.05,l-.11)),D(n,new k(2.45,.16,.26),t,new k(E*5.15,3.43,l-.15)),D(n,new k(.1,2.8,.2),t,new k(E*5.15,2.05,l-.16),null,!1);for(let E=0;E<4;E++){const C=-3.55+E*2.36;oe(n,new k(C,.45,l-1.1),new k(C,4.42,l-1.1),.42,t,18),D(n,new k(1.15,.26,1.15),t,new k(C,.52,l-1.1)),D(n,new k(1.18,.24,1.18),N("#fff3d8",{rough:.65}),new k(C,4.45,l-1.1)),D(n,new k(.92,.16,.92),N("#d5b36c",{rough:.5,metal:.25}),new k(C,4.62,l-1.1))}D(n,new k(10.8,.55,1.35),t,new k(0,4.85,l-1)),D(n,new k(11.5,.22,1.7),N("#d1b274",{rough:.55,metal:.25}),new k(0,5.2,l-1));for(let E=0;E<3;E++)D(n,new k(13.2-E*0,.18,2.5-E*.45),N("#d9ccb5",{rough:.88}),new k(0,.17+E*.16,l-1.2-E*.16));D(n,new k(2.4,.035,3),N("#a83444",{rough:.9}),new k(0,.68,l-1.6),null,!1);return}const u=e.sfW??Math.min(s-3,10.5),f=1.08,h=.32,d=u-f-h,g=c-u/2,_=g+d/2,v=g+d+h+f/2,p=r==="arcade"?new Ne({color:"#3a215b",roughness:.25,metalness:.3,emissive:"#7f2f89",emissiveIntensity:.5}):fv;D(n,new k(d,2.6,.14),p,new k(_,2.05,l-.065)),D(n,new k(d+.35,.3,.32),t,new k(_,.7,l-.1)),D(n,new k(d+.22,.2,.3),t,new k(_,3.4,l-.1));const w=r==="cinema"?N("#7d273a",{rough:.5}):N(Ul(e.baseColor||"#1b3040",-20),{rough:.55});for(let b=0;b<=4;b++)D(n,new k(.085,2.68,.2),w,new k(_-d/2+d*b/4,2.05,l-.16),null,!1);const x=N(r==="arcade"?"#ff6fbf":"#9a531c",{rough:.55,emissive:r==="arcade"?"#8c236d":"#6a320a",emissiveIntensity:.35});for(let b=0;b<4;b++){const E=_-d/2+.65+b*(d-1.3)/3;D(n,new k(.38,.72+b%2*.32,.07),x,new k(E,1.52+b%2*.1,l-.18),null,!1),ve(n,.13,x,new k(E,2.36+b%2*.2,l-.19),{x:1,y:.8,z:.3},8,!1)}if(D(n,new k(f+.22,2.78,.2),t,new k(v,2,l-.08)),D(n,new k(f,2.52,.14),N(e.doorColor||e.accent,{rough:.46,metal:.14}),new k(v,1.9,l-.16)),D(n,new k(f*.62,1.2,.04),ko,new k(v,2.35,l-.245),null,!1),ve(n,.06,N("#ffd35a",{rough:.25,metal:.75}),new k(v+f*.3,1.8,l-.27),{x:.7,y:.7,z:1},10,!1),e.awning!==!1){const b=Ui(e.accent,"#fff2da",11),E=new Ne({map:b,roughness:.86}),C=Math.min(u+.75,s-1.3);D(n,new k(C,.1,1.65),E,new k(c,3.25,l-.78),new k(.22,0,0)),D(n,new k(C,.24,.05),E,new k(c,3.02,l-1.59),null,!1),D(n,new k(C+.1,.06,.75),E,new k(c,3.38,l-.37),new k(-.8,0,0),!1)}}function pv(n,e,t,i){const{w:s,d:o,h:a,style:r}=e,{facadeMat:l,trimMat:c,accentMat:u}=t,f=-o/2;if(r==="hotel"){D(n,new k(s*.4,4.2,o*.42),l,new k(0,a+2.2,o*.06)),D(n,new k(s*.46,.28,o*.48),c,new k(0,a+4.35,o*.06)),D(n,new k(s*.25,1.9,o*.28),c,new k(0,a+5.4,o*.06));for(let A=-2;A<=2;A++)D(n,new k(.3,4,.22),u,new k(A*s*.075,a+2.4,o*.06-o*.21-.06),null,!1);for(let A=0;A<3;A++)D(n,new k(s*.08,.32,.28),Fs,new k(-s*.12+A*s*.12,a+2.1,o*.06-o*.21-.12),null,!1);oe(n,new k(0,a+6.2,o*.06),new k(0,a+9,o*.06),.09,c,8),ve(n,.25,N("#ffd25d",{rough:.25,metal:.75}),new k(0,a+9.05,o*.06),null,12,!1);const d=s/2-2.1,g=f+2.1,_=new Y(new Ut(2.3,2.3,a-1.2,22),u);_.position.set(d,(a-1.2)/2+.2,g),_.castShadow=!0,n.add(_);for(let A=5.1;A<a-2;A+=2.85){const R=new Y(new Ut(2.42,2.42,.22,22),c);R.position.set(d,A,g),n.add(R);for(let M=-1;M<=1;M++){const y=-on/2+M*.55,L=D(n,new k(.85,1.45,.08),i()<.42?Fs:ko,new k(d+Math.cos(y)*2.27,A+1.1,g+Math.sin(y)*2.27+.02),new k(0,-(y+on/2)*.7,0),!1);L.castShadow=!1}}const v=new Y(new pn(2.55,2.5,22),c);v.position.set(d,a+1.65,g),v.castShadow=!0,n.add(v),ve(n,.26,N("#ffd25d",{rough:.25,metal:.75}),new k(d,a+3.05,g),null,12,!1);const p=Is({title:e.signTitle||e.name,sub:e.roofSub||e.sub,bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder,width:1200,height:300,fontSize:112,subSize:34,radius:26}),w=Math.min(s*.7,10.5),x=w*.25,b=a+6.95;D(n,new k(w+.28,x+.22,.18),N(e.signBg,{rough:.6}),new k(0,b,f+.9)),ui(n,p,w,x,0,b,f+.79);for(let A=-1;A<=1;A+=2)oe(n,new k(A*w*.36,a+4.4,f+.9),new k(A*w*.36,b-x*.4,f+.9),.07,c,8);if(e.vTitle){const A=Qf(e.vTitle,{bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signFg,width:200,height:740}),R=-s/2+1.45,M=a+1.25;D(n,new k(1.95,6.35,.3),N(e.signBg,{rough:.55}),new k(R,M,f-.04)),D(n,new k(2.18,6.6,.14),u,new k(R,M,f+.1)),ui(n,A,1.68,6,R,M,f-.21)}const E=e.balconies||0;for(let A=0;A<E;A++){const R=5.3+A*2.85;for(let M=-1;M<=1;M++){if(M===0&&A%2===1)continue;const y=M*3.1;D(n,new k(2.65,.13,.98),c,new k(y,R-1.06,f-.52)),D(n,new k(2.65,.58,.07),N("#78d9cf",{rough:.2,metal:.2,transparent:!0,opacity:.58}),new k(y,R-.72,f-1),null,!1),D(n,new k(2.65,.06,.11),c,new k(y,R-.43,f-1),null,!1),oe(n,new k(y-1.25,R-1.03,f-.98),new k(y+1.25,R-1.03,f-.98),.045,u,6,!1)}}const C=[[e.accent,"#fff4dd"],["#ffce5a",e.accent]];for(let A=-1;A<=1;A+=2){const R=A*(s/2-1.5);oe(n,new k(R,a,f+1.5),new k(R,a+4,f+1.5),.055,N("#f7f0e2",{rough:.45,metal:.4}),8,!1);const M=eu(C[A<0?0:1][0],C[A<0?0:1][1],!0);M.position.set(R,a+3.55,f+1.5),M.rotation.y=A>0?.25:on-.25,n.add(M)}return}if(r==="diner"){const d=Is({title:e.name,sub:e.sub,bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder,width:1200,height:300,fontSize:138,subSize:36,radius:24}),g=s*.68,_=g*.25,v=s*.1,p=a+2.15;D(n,new k(g+.3,_+.24,.2),N(e.signBg,{rough:.55}),new k(v,p,f+1.3)),ui(n,d,g,_,v,p,f+1.18);for(let R=-1;R<=1;R+=2)oe(n,new k(v+R*g*.34,a,f+1.3),new k(v+R*g*.34,p-.15,f+1.3),.075,c,8);const w=-s*.31,x=a+2,b=f+1.7,E=new Y(new $e(1.25,.55,14,32),N("#d49454",{rough:.72}));E.rotation.y=.12,E.position.set(w,x,b),E.castShadow=!0,n.add(E);const C=new Y(new $e(1.25,.43,12,32),N("#ff89aa",{rough:.42,emissive:"#a83b65",emissiveIntensity:.1}));C.rotation.y=.12,C.position.set(w,x,b-.18),n.add(C);const A=["#fff1b8","#68dfe0","#ffd055","#ffffff"];for(let R=0;R<16;R++){const M=R*2.1,y=1.25+Math.cos(M*1.7)*.24,L=D(n,new k(.25,.06,.064),N(A[R%A.length],{rough:.55}),new k(w+Math.cos(M)*y,x+Math.sin(M)*y,b-.62),new k(0,0,M),!1);L.castShadow=!1}oe(n,new k(w,a,b),new k(w,x-1.4,b),.12,c,8),D(n,new k(s*.9,.13,.14),Ri(e.signAccent),new k(0,a-.1,f-.42),null,!1);return}if(r==="surf"){const _=a+1.25,v=Is({title:e.name,sub:e.sub,bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder,width:1100,height:280,fontSize:128,subSize:34,radius:22});D(n,new k(8.9+.3,2.225+.24,.2),N(e.signBg,{rough:.55}),new k(0,_,f+1.3)),ui(n,v,8.9,2.225,0,_,f+1.18);for(let w=-1;w<=1;w+=2)oe(n,new k(w*8.9*.34,a,f+1.3),new k(w*8.9*.34,_-2.225*.35,f+1.3),.07,c,8);const p=["#ffd15a","#ff8068","#21b9b2"];for(let w=0;w<3;w++){const x=new Y(new ki(.23,2.5,6,12),N(p[w],{rough:.36}));x.rotation.z=(w-1)*.36+.22,x.rotation.y=.2,x.position.set(-s*.38+w*.68,a+1.6+w*.28,f+2.3),x.scale.set(1.35,1,.25),x.castShadow=!0,n.add(x)}for(let w=0;w<2;w++){const x=new Y(new ki(.22,2.1,6,12),N(w?"#ffcf5a":"#ff775e",{rough:.42}));x.position.set(s*.31+w*.7,1.25,f-.55-w*.14),x.rotation.z=-.24+w*.08,x.rotation.x=-.12,x.scale.set(1.15,1,.28),x.castShadow=!0,n.add(x)}return}if(r==="postcard"){const d=ph("sun"),g=6.8,_=2.25,v=a+1.45;D(n,new k(g+.42,_+.38,.24),c,new k(.35,v,f+1.25),new k(-.06,0,0));const p=ui(n,d,g,_,.35,v,f+1.11);p.rotation.x=-.03;for(let w=-1;w<=1;w+=2)oe(n,new k(.35+w*g*.32,a,f+1.25),new k(.35+w*g*.32,v-_*.35,f+1.25),.07,c,8);return}if(r==="cinema"){const d=s-1.6,g=f-1.05;D(n,new k(d,.48,2.1),N("#7c253c",{rough:.58}),new k(0,3.43,g),null,!0),D(n,new k(d+.18,.16,2.28),N("#ffd063",{rough:.35,metal:.35}),new k(0,3.7,g),null,!1),D(n,new k(d,.5,.14),N("#6e1f35",{rough:.55}),new k(0,3.43,g-1.05),null,!1);const _=new je({color:"#ffe58a",toneMapped:!1}),v=[],p=Math.floor(d/.55);for(let A=0;A<=p;A++){const R=-d/2+A/p*d;v.push({x:R,y:3.43,z:g-1.14,sx:.115,sy:.115,sz:.06}),A>0&&A<p&&v.push({x:R,y:3.22,z:g-.98,sx:.1,sy:.065,sz:.1})}Na(n,v,_);const w=Is({title:e.name,sub:e.sub,bg:"#7c243b",fg:"#ffe4aa",accent:"#ffce56",border:"#ffce56",width:1024,height:300,fontSize:128,subSize:36,radius:16});ui(n,w,d*.9,d*.26,0,3.44,g-1.135);const x=Qf(e.vTitle||"CINEMA",{bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder,width:200,height:800}),b=-s/2+1.25,E=a+1.35;D(n,new k(1.85,6.4,.28),N(e.signBg,{rough:.55}),new k(b,E,f+.15)),D(n,new k(2.06,6.62,.12),u,new k(b,E,f+.3)),ui(n,x,1.58,6.05,b,E,f+0);const C=N("#9e263f",{rough:.82});for(let A=-1;A<=1;A+=2)D(n,new k(.62,2.75,.22),C,new k(A*(s/2-1.45),2.05,f-.22)),ve(n,1,C,new k(A*(s/2-1.78),2.55,f-.25),{x:.22,y:.8,z:.14},12,!1);return}if(r==="arcade"){const d=Ri("#ff4fae"),g=Ri("#46f3ed"),_=Ri("#ffe16a"),v=new Y(new $e(2.55,.16,8,36,on),d);v.position.set(-.4,a+.3,f+1.8),n.add(v);const p=new Y(new $e(1.92,.13,8,32,on),g);p.position.set(-.4,a+.3,f+1.55),n.add(p);const w=new Y(new $e(1.2,.09,8,28,on),_);w.position.set(-.4,a+.3,f+1.3),n.add(w),D(n,new k(6.6,.24,.28),N("#14305e",{rough:.6}),new k(-.4,a+.25,f+1.8));for(let C=-1;C<=1;C+=2)D(n,new k(.14,a-4.5,.14),C<0?d:g,new k(C*(s/2-.55),4.35+(a-4.5)/2,f-.18),null,!1);D(n,new k(s*.84,.14,.14),g,new k(0,4.92,f-.2),null,!1);const x=0,b=a+2,E=s*.7;D(n,new k(E+.3,E*.27+.24,.2),N("#130b2d",{rough:.55}),new k(x,b,f+3)),ui(n,Is({title:e.signTitle||e.name,sub:e.sub,bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder,width:1200,height:300,fontSize:120,subSize:32,radius:20}),E,E*.25,x,b,f+2.88);for(let C=-1;C<=1;C+=2)oe(n,new k(x+C*E*.34,a,f+3),new k(x+C*E*.34,b-.2,f+3),.07,c,8);return}if(r==="shop"){const d=N("#ffd15c",{rough:.25,metal:.75}),g=new Ne({color:"#183546",roughness:.12,metalness:.6,side:rt,emissive:"#0c2232",emissiveIntensity:.4}),_=a+1.7,v=f+2;for(let p=-1;p<=1;p+=2){const w=new Y(new $e(.78,.09,10,30),d);w.position.set(.2+p*.84,_,v),w.castShadow=!0,n.add(w);const x=new Y(new Oi(.74,28),g);x.position.set(.2+p*.84,_,v-.01),n.add(x),D(n,new k(.1,.1,.1),d,new k(.2+p*1.62,_+.18,v),null,!1),oe(n,new k(.2+p*1.6,_+.15,v),new k(.2+p*1.5,_+.3,v+1.1),.075,d,8)}Dt(n,[new k(.2-.18,_+.08,v),new k(.2,_+.22,v-.05),new k(.2+.18,_+.08,v)],.085,d,10,8),D(n,new k(.4,1.2,.25),c,new k(.2,a+.6,v+.1));return}if(r==="creamery"){const d=-s*.18,g=f+2.1,_=new Y(new pn(.86,1.85,18),N("#e0a65e",{rough:.85}));_.rotation.x=on,_.position.set(d,a+1.45,g),_.castShadow=!0,n.add(_);const v=["#ff8eab","#9fe7d8","#fff0b9","#ff8eab"];for(let p=0;p<3;p++){const w=ve(n,.75-p*.05,N(v[p],{rough:.62,emissive:p===0?"#a33a59":"#000000",emissiveIntensity:.08}),new k(d+(p===1?.18:-.08),a+2.55+p*.78,g+(p===1?-.06:.03)),{x:1.02,y:.86,z:1},22,!0);w.rotation.z=p*.5}ve(n,.22,N("#c92f48",{rough:.4}),new k(d,a+4.86,g),null,14,!0),oe(n,new k(d,a+4.92,g),new k(d+.2,a+5.32,g-.06),.03,N("#4c7a3d",{rough:.75}),6,!1),D(n,new k(.5,1.4,.3),c,new k(d,a+.7,g+.2));for(let p=0;p<8;p++)D(n,new k(.26,.06,.08),N(v[p%3],{rough:.6}),new k(2.2+p%4*.45,a+.25,g-.2-Math.floor(p/4)*.35),new k(0,p*.8,0),!1);return}if(r==="tattoo"){const d=Ri("#ff6e91"),g=Ri("#4ce9df"),_=Ri("#ffd35b");for(let v=0;v<3;v++){const p=new Y(new $e(2.1-v*.45,.13,8,32,on*1.1),v%2?g:d);p.rotation.z=.45+v*.6,p.position.set(-s*.15,a+2.25,f+2+v*.05),n.add(p)}Dt(n,[new k(1.7,a+3.5,f+1.9),new k(1.3,a+2.6,f+1.9),new k(2.05,a+2.5,f+1.9),new k(1.45,a+.9,f+1.9)],.105,_,12,8,!1),D(n,new k(.4,1.6,.3),c,new k(-s*.15,a+.8,f+2.15)),D(n,new k(s*.76,.13,.14),g,new k(0,4.75,f-.22),null,!1);for(let v=-1;v<=1;v+=2)D(n,new k(.13,a-5,.14),v<0?d:g,new k(v*(s/2-.6),4.9+(a-5.2)/2,f-.2),null,!1);return}if(r==="bank"){D(n,new k(s*.42,4.6,o*.46),l,new k(0,a+2.3,0)),D(n,new k(s*.49,.3,o*.53),c,new k(0,a+4.7,0)),D(n,new k(s*.28,3.5,o*.32),l,new k(0,a+6.55,0)),D(n,new k(s*.34,.26,o*.38),c,new k(0,a+8.4,0)),D(n,new k(1.25,6.8,1.25),u,new k(0,a+11.8,0)),D(n,new k(1.6,.26,1.6),c,new k(0,a+15.3,0)),oe(n,new k(0,a+15.4,0),new k(0,a+19,0),.08,c,8),ve(n,.3,N("#ffd05a",{rough:.22,metal:.8}),new k(0,a+19,0),null,14,!1);for(let d=-2;d<=2;d++)D(n,new k(.24,4.2,.2),u,new k(d*s*.062,a+2.35,-o*.23-.12),null,!1),D(n,new k(.5,2.15,.16),Fs,new k(d*s*.062,a+6.5,-o*.16-.12),null,!1);for(let d=-1;d<=1;d+=2){oe(n,new k(d*(s*.38),a,f+1.5),new k(d*(s*.38),a+4.6,f+1.5),.065,N("#fff1d7",{rough:.45,metal:.4}),8,!1);const g=eu(d<0?"#1d9fa1":"#ffd15c","#fff2db",!0);g.position.set(d*(s*.38),a+4.05,f+1.5),g.rotation.y=d>0?.25:on-.25,n.add(g)}return}const h=2+Math.floor(i()*2);for(let d=0;d<h;d++){const g=-s*.25+i()*s*.5,_=f+3.2+i()*Math.max(1,o-6);D(n,new k(1.6,.8,1.4),N("#b9c3c7",{rough:.7,metal:.25}),new k(g,a+.62,_)),D(n,new k(1.35,.08,1.15),N("#5a6b78",{rough:.5,metal:.4}),new k(g,a+1.04,_),null,!1)}oe(n,new k(s*.24,a+.2,f+2.8),new k(s*.24,a+2.8,f+2.8),.08,c,8)}function mv(n,e,t){const i=new Ae;i.position.set(e.x,0,e.z),i.rotation.y=e.facing==="north"?on:0;const s=e.w,o=e.d,a=e.h,r=-o/2,l=cv(Math.abs(e.x*73+e.h*131+e.w*17)|0);n.add(i),t.push({minX:e.x-s/2,maxX:e.x+s/2,minZ:e.z-o/2,maxZ:e.z+o/2,tag:"building"});const c=N(e.facade,{rough:.9,metal:.02}),u=N(e.trim,{rough:.78,metal:.03}),f=N(e.accent,{rough:.6,metal:.08}),h=N(e.baseColor||Ul(e.facade,-45),{rough:.9,metal:.02}),d=N(e.roofColor||"#a89984",{rough:.92,metal:.02}),g=N(Ul(e.facade,-75),{rough:.75});D(i,new k(s,a,o),c,new k(0,a/2,0)),D(i,new k(s+.28,.62,o+.28),h,new k(0,.31,0)),D(i,new k(s+.5,.32,o+.5),u,new k(0,a+.08,0)),D(i,new k(s-.8,.13,o-.8),d,new k(0,a+.27,0)),D(i,new k(s+.94,.22,.55),f,new k(0,a-.22,r-.1)),D(i,new k(s+.32,.22,o+.32),g,new k(0,4.62,0),null,!1);const _=e.style;if(["hotel","cinema","bank","diner"].includes(_)){for(let ze=7.9;ze<a-1.2;ze+=5.7)D(i,new k(s+.16,.16,.22),f,new k(0,ze,r-.1),null,!1);for(let ze=-1;ze<=1;ze+=2)D(i,new k(.38,a-4.9,.26),u,new k(ze*(s/2-.45),4.9+(a-4.9)/2,r-.1),null,!1)}dv(i,e,u);const p=e.upperStart??5,w=a-p-1.05,x=Math.max(1,Math.floor(w/2.85)),b=p+(w-x*2.85)/2+1.48,E=Math.max(2,Math.floor((s-2.3)/2.65)),C=(s-2.2)/E,A=Math.min(1.78,C*.6),R=1.72,M=[],y=[],L=[],B=e.warmWindows??.34;for(let ze=0;ze<x;ze++){const ne=b+ze*2.85;for(let ae=0;ae<E;ae++){const X=-s/2+1.1+C*(ae+.5);(l()<B||_==="arcade"&&l()<.45?y:M).push({x:X,y:ne,z:r-.055,sx:A,sy:R,sz:.08}),L.push({x:X,y:ne+R/2+.065,z:r-.08,sx:A+.2,sy:.085,sz:.15}),L.push({x:X,y:ne-R/2-.065,z:r-.08,sx:A+.26,sy:.08,sz:.2}),L.push({x:X,y:ne,z:r-.1,sx:.055,sy:R,sz:.08})}}const F=Math.max(1,Math.floor((o-5)/3.3)),$=(o-5)/F,ee=Math.min(1.5,$*.55);for(let ze=-1;ze<=1;ze+=2)for(let ne=0;ne<x;ne++){const ae=b+ne*2.85;for(let X=0;X<F;X++){const te=r+2.8+$*(X+.5);if(te>o/2-1)continue;(l()<B*.8?y:M).push({x:ze*(s/2+.055),y:ae,z:te,sx:.08,sy:R,sz:ee,ry:on/2}),L.push({x:ze*(s/2+.08),y:ae-R/2-.065,z:te,sx:.18,sy:.08,sz:ee+.24,ry:on/2}),L.push({x:ze*(s/2+.08),y:ae+R/2+.065,z:te,sx:.15,sy:.08,sz:ee+.18,ry:on/2})}}Na(i,M,ko),Na(i,y,Fs),Na(i,L,u);const ie=e.signY??4.1,le=e.signW??Math.min(s*.66,10.2),Q=e.signH??le/4,me=e.signX??0,xe=e.signTitle||e.name,Ce=Is({title:xe,sub:e.sub,bg:e.signBg,fg:e.signFg,accent:e.signAccent,border:e.signBorder||e.signAccent,width:e.signTexW||1024,height:e.signTexH||256,fontSize:e.signFontSize||118,subSize:33,radius:24});D(i,new k(le+.26,Q+.2,.18),N(e.signBg,{rough:.55}),new k(me,ie,r-.19)),ui(i,Ce,le,Q,me,ie,r-.295);for(let ze=-1;ze<=1;ze+=2){const ne=me+ze*le*.38;oe(i,new k(ne,ie+Q*.56,r-.12),new k(ne,ie+Q*.56,r-.7),.035,N("#1a3147",{rough:.5,metal:.4}),6,!1);const ae=ve(i,.13,Ri("#fff1b5"),new k(ne,ie+Q*.51,r-.72),{x:1,y:.7,z:1},12,!1);ae.castShadow=!1}return pv(i,e,{facadeMat:c,trimMat:u,accentMat:f},l),i.traverse(ze=>{ze.isMesh&&(ze.receiveShadow=!1)}),i.userData.spec=e,i}function tu(n,e,t,i,s,o,a,r,l="flat"){const c=new Ae;c.position.set(e,0,t),n.add(c);const u=N(a,{rough:.88,metal:.02}),f=N(r,{rough:.72,metal:.08});D(c,new k(i,o,s),u,new k(0,o/2,0),null,!0);const h=Math.floor(o/3.8);for(let d=1;d<=h;d++){const g=d*3.8-.9;D(c,new k(i+.24,.34,s+.24),f,new k(0,g,0),null,!1),D(c,new k(i*.84,1.25,.15),ko,new k(0,g+1.6,-s/2-.08),null,!1),D(c,new k(i*.84,1.25,.15),ko,new k(0,g+1.6,s/2+.08),null,!1)}if(l==="spire")D(c,new k(i*.55,4.5,s*.55),f,new k(0,o+2.25,0),null,!1),oe(c,new k(0,o+4.5,0),new k(0,o+12,0),.16,f,6,!1);else if(l==="dome"){const d=new Y(new Xt(Math.min(i,s)*.34,16,10,0,on*2,0,on/2),f);d.position.set(0,o,0),c.add(d)}else D(c,new k(i*.62,.65,s*.62),f,new k(0,o+.35,0),null,!1);return c}function gv(n,e){const t=[];for(const o of Uh)t.push(mv(n,o,e));const i=[[-194,10,19,22,48,"#f2d1b5","#fff0d9","spire"],[-214,-8,22,24,65,"#9fcbd3","#fff3df","spire"],[-237,18,18,22,43,"#eec0c0","#fff0dc","dome"],[-224,44,20,22,39,"#f1d59d","#fff1d9","flat"],[-262,-2,23,26,76,"#95c5c9","#fff0df","spire"],[-190,-28,14,16,31,"#f3cf9c","#fff1db","flat"],[-244,52,22,20,46,"#e8b8c2","#fff0d9","flat"],[-278,42,24,24,55,"#c8bddd","#fff1e0","spire"],[202,12,19,22,42,"#f0cbb1","#fff0dd","flat"],[224,-6,21,22,54,"#a5cbd0","#fff0dc","dome"],[250,24,22,24,61,"#e8c0ca","#fff0dd","spire"]];for(const[o,a,r,l,c,u,f,h]of i)tu(n,o,a,r,l,c,u,f,h);const s=[[-70,112,26,18,16,"#e8c5b5","#fff0dd","flat"],[-25,120,28,20,22,"#a4cbd0","#fff0de","dome"],[26,112,24,18,17,"#f1d29f","#fff0da","flat"],[78,118,30,20,24,"#e7b9c0","#fff1e0","spire"]];for(const[o,a,r,l,c,u,f,h]of s)tu(n,o,a,r,l,c,u,f,h);return{groups:t}}const kl=Math.PI,kh=O,{mulberry32:vv}=hc,_o=new kh(-.9,.165,-.3).normalize(),_v=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,xv=`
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
  // Golden hour: molten apricot on the horizon, rose haze, then a deep
  // periwinkle zenith. The bloom pass turns the sun and lit windows into glow.
  vec3 horizon = vec3(1.00, 0.42, 0.24);
  vec3 low = vec3(1.00, 0.55, 0.42);
  vec3 mid = vec3(0.25, 0.27, 0.68);
  vec3 top = vec3(0.028, 0.052, 0.25);
  vec3 col = mix(horizon, low, smoothstep(0.0, 0.055, h));
  col = mix(col, mid, smoothstep(0.032, 0.17, h));
  col = mix(col, top, smoothstep(0.15, 0.68, h));

  float sd = max(dot(d, uSunDir), 0.0);
  col += vec3(1.0, 0.36, 0.14) * pow(sd, 5.0) * 0.28;
  col += vec3(1.0, 0.62, 0.29) * pow(sd, 24.0) * 0.42;
  col += vec3(1.0, 0.84, 0.55) * pow(sd, 120.0) * 0.55;
  float disc = smoothstep(0.99935, 0.99972, sd);
  col = mix(col, vec3(1.0, 0.91, 0.68), disc);
  col += vec3(1.0, 0.68, 0.32) * disc * 0.55;

  // feathery high cloud bands
  vec2 cuv = d.xz / (abs(d.y) + 0.26);
  float cl = fbm(cuv * 1.15 + vec2(uTime * 0.014, uTime * 0.004));
  cl = smoothstep(0.53, 0.80, cl) * smoothstep(0.035, 0.2, h) * (1.0 - smoothstep(0.46, 0.86, h));
  vec3 cloudCol = mix(vec3(1.0, 0.48, 0.36), vec3(1.0, 0.76, 0.64), smoothstep(0.02, 0.25, h));
  cloudCol = mix(cloudCol, vec3(0.76, 0.64, 0.84), smoothstep(0.24, 0.6, h));
  // Sun-kissed bellies and edges on the clouds nearest the light.
  cloudCol += vec3(1.0, 0.44, 0.20) * pow(sd, 5.0) * 0.75;
  col = mix(col, cloudCol, cl * 0.58);

  if (d.y < 0.0) {
    col = mix(horizon, vec3(0.06, 0.16, 0.34), smoothstep(0.0, -0.28, d.y));
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,wv=`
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
`,bv=`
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
  vec3 cShallow = vec3(0.21, 0.63, 0.65);
  vec3 cMid = vec3(0.065, 0.36, 0.56);
  vec3 cDeep = vec3(0.030, 0.16, 0.41);
  vec3 col = mix(cShallow, cMid, t1);
  col = mix(col, cDeep, t2);

  // Glassy swell bands
  float swirl = sin(vWorld.x * 0.12 + vWorld.z * 0.42 + uTime * 0.72 + sin(vWorld.z * 0.18 - uTime * 0.4) * 2.1);
  float swell = smoothstep(0.76, 0.97, swirl) * 0.20 * (1.0 - t2 * 0.55);
  col += vec3(0.44, 0.36, 0.34) * swell;

  // Sparkling facets
  vec2 cell = floor(vWorld.xz * vec2(1.2, 1.9) + vec2(uTime * 0.5, -uTime * 0.75));
  float sparkle = hash21(cell);
  float facet = step(0.988, sparkle) * (0.5 + 0.5 * sin(uTime * 3.2 + sparkle * 30.0));
  col += vec3(1.0, 0.78, 0.52) * facet * 0.36 * smoothstep(4.0, 22.0, d);

  // Foam rolling into the shore
  float lines = sin(d * 1.62 - uTime * 1.55 + sin(vWorld.x * 0.13) * 2.4 + sin(vWorld.x * 0.033) * 3.4);
  float foam = smoothstep(0.54, 0.94, lines) * (1.0 - smoothstep(3.0, 17.0, d));
  float edgeFoam = (1.0 - smoothstep(0.0, 2.1, d)) * (0.72 + 0.28 * sin(vWorld.x * 0.62 + uTime * 2.1));
  foam = clamp(max(foam, edgeFoam), 0.0, 1.0);
  col = mix(col, vec3(1.0, 0.90, 0.76), foam * 0.9);

  // Sparse whitecaps farther out
  float cap = smoothstep(0.31, 0.54, vCrest + sin(vWorld.x * 0.28 + vWorld.z * 0.7 + uTime * 0.4) * 0.12)
            * smoothstep(12.0, 44.0, d) * 0.18 * sparkle;
  col = mix(col, vec3(1.0, 0.88, 0.76), cap);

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
  col += vec3(1.0, 0.69, 0.33) * (spec * 2.0 + glint * 1.35);

  // Warm sea haze at the horizon
  float dist = distance(cameraPosition, vWorld);
  float haze = smoothstep(150.0, 430.0, dist);
  col = mix(col, vec3(1.0, 0.57, 0.40), haze * 0.88);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function yv(n,e,t="#ffd0b8"){const i=new Ae,s=new je({color:t,transparent:!0,opacity:.58,depthWrite:!1,fog:!1,toneMapped:!1}),o=new lc(1,2),a=4+Math.floor(e()*3);for(let r=0;r<a;r++){const l=new Y(o,s),c=r/Math.max(1,a-1)-.5;l.position.set(c*44+(e()-.5)*10,(e()-.5)*5,(e()-.5)*14),l.scale.set(15+e()*12,4.4+e()*4.2,11+e()*8),r===0&&l.scale.multiplyScalar(1.25),i.add(l)}return i.scale.setScalar(n),yt(i,{allowBasic:!0}),i}function Mv(){const n=new Ae,e=new Ne({color:"#fff9ec",roughness:.8}),t=new Ne({color:"#c7d5e0",roughness:.8,side:rt}),i=new Y(new Xt(1,10,8),e);i.scale.set(.27,.23,.72),n.add(i);const s=new Y(new Xt(.2,10,8),e);s.position.set(0,.14,.64),n.add(s);const o=new Y(new pn(.07,.3,6),new Ne({color:"#ffb338",roughness:.6}));o.rotation.x=kl/2,o.position.set(0,.11,.94),n.add(o);const a=new Xt(1,8,6),r=new Ae,l=new Y(a,t);l.position.x=.64,l.scale.set(.64,.035,.27),r.add(l),r.position.set(.16,.08,.02),n.add(r);const c=new Ae,u=new Y(a,t);return u.position.x=-.64,u.scale.set(.64,.035,.27),c.add(u),c.position.set(-.16,.08,.02),n.add(c),n.traverse(f=>{f.isMesh&&(f.frustumCulled=!1)}),yt(n),n.userData={wingR:r,wingL:c},n}function Sv(n,e,t){const i=new Ae,s=new Ne({color:"#fff6e8",roughness:.65}),o=new Ne({color:n,roughness:.55,metalness:.06}),a=new Y(new Xt(1,16,10),o);a.scale.set(4.2,.65,1.35),a.position.y=.25,i.add(a);const r=new Y(new An(6.4,.16,1.4),s);r.position.y=.72,i.add(r);const l=new Y(new An(1.5,.55,1),s);l.position.set(-.8,1.04,0),i.add(l);const c=new Y(new Ut(.07,.09,6.8,8),new Ne({color:"#d6b27b",roughness:.65}));c.position.set(.5,4.1,0),i.add(c);const u=new Ct;u.setAttribute("position",new st([.62,1.2,0,.62,7.25,0,3.55,1.25,0],3)),u.setIndex([0,1,2]),u.computeVertexNormals();const f=new Ne({color:e,roughness:.78,side:rt}),h=new Y(u,f);i.add(h);const d=new Ct;d.setAttribute("position",new st([.36,1.2,0,.36,6.5,0,-2.1,1.2,0],3)),d.setIndex([0,1,2]),d.computeVertexNormals();const g=new Y(d,new Ne({color:"#fff7e8",roughness:.78,side:rt}));i.add(g);const _=new Y(new An(.5,.26,.03),new Ne({color:n,roughness:.7,side:rt}));return _.position.set(.25,7.55,0),i.add(_),yt(i),i.userData.seed=t,i}function Tv(n,e={}){const t=vv(881);n.fog=new nc(14259849,150,520),n.background=new Be("#b08c9d");const i={uSunDir:{value:_o.clone()},uTime:{value:0}},s=new Y(new Xt(760,48,24),new Qt({vertexShader:_v,fragmentShader:xv,uniforms:i,side:dn,depthWrite:!1,fog:!1}));s.renderOrder=-10,s.frustumCulled=!1,s.userData.noMerge=!0,n.add(s);const o=new qs(new is({map:cs(),color:"#ffc17d",transparent:!0,opacity:.48,blending:Wn,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));o.scale.set(155,155,1),o.renderOrder=-4,o.userData.noMerge=!0,n.add(o);const a=new b2(10402047,16751993,1.22);n.add(a);const r=new Xf(16756849,2.95);r.castShadow=!e.noShadows,r.shadow.mapSize.set(e.shadowSize||2048,e.shadowSize||2048),r.shadow.camera.left=-46,r.shadow.camera.right=46,r.shadow.camera.top=46,r.shadow.camera.bottom=-46,r.shadow.camera.near=10,r.shadow.camera.far=280,r.shadow.bias=-4e-4,r.shadow.normalBias=.035,n.add(r),n.add(r.target);const l=new Xf(8235263,.5);l.position.set(60,42,85),n.add(l),n.add(l.target);const c={uTime:{value:0},uSunDir:{value:_o.clone()}},u=new lt(980,320,110,34);u.rotateX(-kl/2);const f=new Y(u,new Qt({vertexShader:wv,fragmentShader:bv,uniforms:c,fog:!1}));f.position.set(0,-.19,-191.2),f.frustumCulled=!1,f.userData.noMerge=!0,n.add(f);const h=[[-300,-110,78,29,.42],[-360,-20,92,36,.3],[-270,-220,72,25,.48],[-425,-155,108,33,.35],[-220,150,86,27,.4],[-400,195,96,32,.3],[300,-170,80,28,.36],[360,110,98,35,.28],[120,-300,86,33,.3],[-40,-330,102,38,.22],[-490,80,136,36,.26],[70,300,92,30,.25],[-130,310,86,28,.32],[240,240,88,26,.3]],d=[];h.forEach(([b,E,C,A,R],M)=>{if(e.lowQuality&&M%2===1)return;const y=yv(A/30,t,M%3===0?"#c7b5dc":M%3===1?"#ffc0a6":"#ffe0c4");y.position.set(b,C,E),y.rotation.y=t()*2,y.userData.speed=R,y.userData.noMerge=!0,n.add(y),d.push(y)});const g=[];[[-24,-58,24,22,.28,.8],[-72,-42,32,18,-.22,4.1],[28,-62,26,21,.24,2.2],[-112,-64,25,16,.2,5.3],[92,-48,34,25,-.19,1.4],[-152,-42,24,18,.26,3.2],[8,-108,30,27,.17,5.8]].forEach(([b,E,C,A,R,M])=>{const y=Mv();y.userData.noMerge=!0,n.add(y),g.push({g:y,cx:b,cz:E,r:C,y:A,sp:R,phase:M})});const v=[];[[-70,-132,"#f27f69","#fff2d5",.55,.1],[38,-158,"#1baab0","#ffe27b",-.4,2.2],[150,-140,"#6f45a8","#fff2dd",.42,4],[-175,-170,"#ffc956","#fff0d5",.3,1.4],[250,-190,"#e45f8f","#fff6e4",-.35,3.3],[-282,-150,"#f27f69","#ffe588",.28,5.1]].forEach(([b,E,C,A,R,M],y)=>{if(e.lowQuality&&y%2===1)return;const L=Sv(C,A,M);L.userData.noMerge=!0,L.position.set(b,.3,E),L.rotation.y=(y%2?kl:0)*.96,n.add(L),v.push({g:L,baseY:.3,speed:R,phase:M})});const w=new kh;function x(b,E,C,A){s.position.set(C.position.x,0,C.position.z),i.uTime.value=E,c.uTime.value=E,o.position.copy(C.position).addScaledVector(_o,635),w.copy(A),w.y=0,r.target.position.copy(w),r.position.copy(w).addScaledVector(_o,140),r.target.updateMatrixWorld();for(const R of d)R.position.x+=R.userData.speed*b,R.position.x>560&&(R.position.x-=1120);for(const R of v)R.g.position.x+=R.speed*b,R.g.position.x>360&&(R.g.position.x=-360),R.g.position.x<-360&&(R.g.position.x=360),R.g.position.y=R.baseY+Math.sin(E*.9+R.phase)*.18,R.g.rotation.z=Math.sin(E*.75+R.phase)*.055,R.g.rotation.x=Math.sin(E*.62+R.phase*1.3)*.035;for(const R of g){const M=R.phase+E*R.sp,y=R.cx+Math.cos(M)*R.r,L=R.cz+Math.sin(M)*R.r*.72,B=R.y+Math.sin(E*.55+R.phase)*2.2;R.g.position.set(y,B,L);const F=-Math.sin(M)*R.r*R.sp,$=Math.cos(M)*R.r*.72*R.sp;R.g.rotation.y=Math.atan2(F,$),R.g.rotation.z=R.sp>0?.22:-.22;const ee=Math.sin(E*7.5+R.phase*2.1)*.46+.12;R.g.userData.wingR.rotation.z=ee,R.g.userData.wingL.rotation.z=-ee}}return{sky:s,ocean:f,sunSprite:o,sunLight:r,hemi:a,fill:l,clouds:d,gulls:g,boats:v,update:x,sunDir:_o}}const Je=Math.PI,I=O,{mulberry32:Go}=hc,Oh=(n,e={})=>new je({color:n,toneMapped:!1,...e});function Ev(n,e,t,i,s){const a=Go(s),r=[],l=[],c=[],u=new Be(i[0]),f=new Be(i[1]),h=new Be(i[2]);for(let g=0;g<=7;g++){const _=g/7,v=_*n,p=(.55*_-t*_*_)*n,w=Math.pow(Math.sin(Math.min(1,_*.94+.055)*Je),.62),x=Math.max(.012,w*e*.5*(g%2?.8:1)),b=(g%2?u:f).clone().offsetHSL(0,(a()-.5)*.05,(a()-.5)*.045);if(r.push(v,p-.035*w,-x,v,p+.075*w,0,v,p-.035*w,x),l.push(b.r,b.g,b.b,h.r,h.g,h.b,b.r,b.g,b.b),g<7){const E=g*3,C=E+3;c.push(E,E+1,C,E+1,C+1,C),c.push(E+1,E+2,C+1,E+2,C+2,C+1)}}const d=new Ct;return d.setAttribute("position",new st(r,3)),d.setAttribute("color",new st(l,3)),d.setIndex(c),d.computeVertexNormals(),d}function Av(n,e,t){const o=Go(t+9),a=[],r=[],l=[],c=new Be("#8f6042"),u=new Be("#b7825b");for(let h=0;h<=10;h++){const d=h/10,g=d*n,_=e*d*d+Math.sin(d*5.5)*.08*(1-d),v=(.37-.2*d+.07*Math.pow(1-d,3))*(h===0?1.15:1);for(let p=0;p<=7;p++){const w=p/7*Je*2,x=p===7?0:p;a.push(_+Math.cos(w)*v,g,Math.sin(w)*v);const b=(h%2===0?c:u).clone().offsetHSL(0,0,(x%2?-.025:.015)+(o()-.5)*.03);r.push(b.r,b.g,b.b)}}for(let h=0;h<10;h++)for(let d=0;d<7;d++){const g=h*8+d,_=g+7+1;l.push(g,_,g+1,g+1,_,_+1)}const f=new Ct;return f.setAttribute("position",new st(a,3)),f.setAttribute("color",new st(r,3)),f.setIndex(l),f.computeVertexNormals(),f}function Cv(n,e=10,t=0){const i=Go(n),s=[["#2f9864","#42a96f","#93d27a"],["#2b8f67","#4eb27b","#a5d982"],["#368f5d","#53ab6a","#b1dc82"]],o=s[t%s.length],a=[];for(let l=0;l<e;l++){const c=l/e*Je*2+(i()-.5)*.25,u=3.5+i()*1-(l%3===0?.35:0),f=.65+i()*.2-(l%4===0?.16:0),h=.88+i()*.25-(l%4===0?.25:0),d=.3-l%4*.14+(i()-.5)*.08,g=Ev(u,f,h,o,n*13+l),_=new mt().makeRotationY(c).multiply(new mt().makeRotationZ(d));g.applyMatrix4(_),a.push(g)}const r=vc(a,!1);return a.forEach(l=>l.dispose()),r}function Rv(n){const e=[{h:6.3,bend:-.8,seed:11,count:11,palette:0,coconuts:!0},{h:7.5,bend:.65,seed:23,count:10,palette:1,coconuts:!0},{h:5.5,bend:.45,seed:37,count:10,palette:2,coconuts:!1},{h:8.5,bend:-1,seed:51,count:11,palette:1,coconuts:!1}].map(h=>({...h,trunkGeo:Av(h.h,h.bend,h.seed),crownGeo:Cv(h.seed,h.count,h.palette)})),t=new Ne({vertexColors:!0,roughness:.93,metalness:0}),i=new Ne({vertexColors:!0,roughness:.8,metalness:0,side:rt}),s=N("#6d4529",{rough:.88}),o=[],a=Go(414);let r=0;const l=(h,d,g,_=1,v=null)=>{const p=e[g%e.length],w=new Ae,x=Ht(h,d);w.position.set(h,x-.03,d),w.rotation.y=v??a()*Je*2,w.scale.setScalar(_);const b=new Y(p.trunkGeo,t);b.castShadow=!0,w.add(b);const E=new Ae;E.position.set(p.bend,p.h,0),E.userData.noMerge=!0;const C=new Y(p.crownGeo,i);C.castShadow=!0,E.add(C),p.coconuts&&(ve(E,.24,s,new I(.18,-.06,.16),{x:1,y:1.05,z:1},12,!0),ve(E,.21,s,new I(-.2,-.12,-.07),{x:1,y:1.05,z:1},12,!0),ve(E,.2,s,new I(.02,-.18,-.2),{x:1,y:1.05,z:1},12,!1)),yt(E),w.add(E),n.add(w),o.push({crown:E,phase:a()*10,amp:.034+a()*.018,speed:.8+a()*.35}),r++};let c=0;for(let h=-166;h<=166;h+=21.5)Math.abs(h-ft.x)<10.5||(l(h+(a()-.5)*3,-12.25,c%4,.95+a()*.17),c++);for(let h=-158;h<=158;h+=24.5)ln.some(d=>Math.abs(h-d)<6.3)||h>cn.alleyMinX-2&&h<cn.alleyMaxX+2||(l(h+(a()-.5)*3,10.7,(c+1)%4,.8+a()*.15),c++);const u=[-148,-116,-80,0,42,102,130,164];for(const h of u)l(h,-15.9-a()*.8,(c+2)%4,1+a()*.18);ln.forEach((h,d)=>{const g=d%2===0?1:-1;l(h+g*6.65,d%2===0?23.5:41,(d+1)%4,.82+a()*.14)});for(let h=-158;h<=158;h+=30)ln.some(d=>Math.abs(h-d)<7)||l(h+(a()-.5)*4,83.65,3,.76+a()*.13);l(-36.4,15.3,2,.86,.4),l(16.5,10.9,0,.86,1.1);function f(h,d){for(const g of o){const _=d*g.speed+g.phase;g.crown.rotation.x=Math.sin(_)*g.amp+Math.sin(_*2.3+1)*g.amp*.35,g.crown.rotation.z=Math.cos(_*.8+g.phase*.3)*g.amp*.8,g.crown.rotation.y=Math.sin(_*.42)*g.amp*.8}}return{update:f,variants:e,count:r}}function Ro(n,e,t,i,s={}){const o=new Ae;o.position.set(e,Ht(e,t),t);const a=s.height??4.7,r=N("#18515e",{rough:.46,metal:.55}),l=N("#ffbd57",{rough:.35,metal:.45});oe(o,new I(0,0,0),new I(0,.55,0),.2,r,14),oe(o,new I(0,.55,0),new I(0,.8,0),.14,r,12),oe(o,new I(0,.8,0),new I(0,a,0),.075,r,10),oe(o,new I(0,1,0),new I(0,1.12,0),.1,l,10,!1),Dt(o,[new I(0,a-.04,0),new I(0,a+.42,i*.18),new I(0,a+.58,i*.68),new I(0,a+.5,i*1.35)],.055,r,16,8),oe(o,new I(0,a+.5,i*1.35),new I(0,a+.26,i*1.35),.045,l,8,!1);const c=new Y(new pn(.34,.22,14,1,!0),r);if(c.position.set(0,a+.24,i*1.35),c.castShadow=!1,o.add(c),ve(o,.23,Oh("#fff0b4"),new I(0,a+.03,i*1.35),{x:1,y:1.18,z:1},14,!1),ve(o,.06,l,new I(0,a+.32,i*1.35),null,8,!1),s.basket){oe(o,new I(0,a-.7,0),new I(0,a-.95,-i*.45),.02,r,6,!1),ve(o,.26,N("#a5663b",{rough:.9}),new I(0,a-1.06,-i*.45),{x:1,y:.65,z:1},12,!0);const u=["#ff6f8e","#ffd55d","#fff1da","#2e9f68"];for(let f=0;f<5;f++){const h=f/5*Je*2;ve(o,.1,N(u[f%3],{rough:.75}),new I(Math.cos(h)*.18,a-.9+f%2*.08,-i*.45+Math.sin(h)*.18),{x:1,y:.7,z:1},8,!1)}ve(o,.2,N(u[3],{rough:.8}),new I(0,a-.82,-i*.45),{x:1.2,y:.5,z:1},10,!1)}if(s.banner){const u=s.banner;oe(o,new I(0,a-1.85,0),new I(0,a-1.85,-i*.75),.024,r,6,!1);const f=new Ne({color:u,roughness:.8,side:rt}),h=new Y(new lt(.52,1.1,3,3),f);h.position.set(0,a-2.4,-i*.48),h.rotation.y=.08,h.castShadow=!1,h.userData.noMerge=!0,o.add(h),o.userData.flag=h}return n.add(o),o}function wa(n,e,t,i=0,s="#cf8b55"){const o=new Ae;o.position.set(e,Ht(e,t),t),o.rotation.y=i;const a=N(s,{rough:.86}),r=N("#1c4855",{rough:.45,metal:.5});for(let l=0;l<4;l++)D(o,new I(2.1,.055,.13),a,new I(0,.53,-.19+l*.15),null,!0);for(let l=0;l<3;l++)D(o,new I(2.1,.115,.055),a,new I(0,.77+l*.165,.31+l*.035),new I(-.12,0,0),!0);for(const l of[-.82,.82])D(o,new I(.09,.52,.09),r,new I(l,.29,-.1)),D(o,new I(.09,.52,.09),r,new I(l,.29,.27)),D(o,new I(.08,.56,.08),r,new I(l,.78,.34),new I(-.13,0,0)),D(o,new I(.1,.08,.62),r,new I(l,.57,.07));return Dt(o,[new I(-.82,.84,.34),new I(-.88,1.02,.37),new I(-.82,1.08,.4),new I(-.82,.86,.4)],.032,r,10,6,!1),Dt(o,[new I(.82,.84,.34),new I(.88,1.02,.37),new I(.82,1.08,.4),new I(.82,.86,.4)],.032,r,10,6,!1),n.add(o),o}function Or(n,e,t,i="#1b9c9e"){const s=new Ae;s.position.set(e,Ht(e,t),t);const o=N(i,{rough:.55,metal:.3});oe(s,new I(0,0,0),new I(0,.78,0),.28,o,14);const a=new Y(new $e(.29,.045,8,20),N("#183f4e",{rough:.5,metal:.4}));return a.rotation.x=Je/2,a.position.y=.8,s.add(a),ve(s,.3,N("#183f4e",{rough:.5,metal:.4}),new I(0,.83,0),{x:1,y:.22,z:1},14,!0),n.add(s),s}function nu(n,e,t,i=0){const s=new Ae;s.position.set(e,Ht(e,t),t),s.rotation.y=i;const o=N("#e7dcc5",{rough:.48,metal:.42});for(let a=-1;a<=1;a++)Dt(s,[new I(a*.7,.02,-.42),new I(a*.7,.7,-.42),new I(a*.7,.9,-.22),new I(a*.7,.9,.22),new I(a*.7,.7,.42),new I(a*.7,.02,.42)],.038,o,18,8,!0);return D(s,new I(2.2,.06,.14),N("#1a9d9e",{rough:.6}),new I(0,.03,0),null,!1),n.add(s),s}function Pv(n){const e=[],t=[-160,-122,-82,-46,4,48,96,142,168];let i=0;for(const f of t){if(Math.abs(f-ft.x)<8)continue;const h=["#ff7a69","#25b9b4","#ffd15c"];e.push(Ro(n,f,-10.62,1,{height:4.7,basket:i%2===0,banner:h[i%3]})),i++}const s=[-151,-118,-86,-54,-12,44,84,121,151];for(const f of s){if(ln.some(d=>Math.abs(f-d)<5.8)||f>cn.alleyMinX-2.5&&f<cn.alleyMaxX+2.5)continue;const h=["#ffd15c","#ff7a69","#25b9b4"];e.push(Ro(n,f,8.68,-1,{height:4.5,basket:i%2===1,banner:h[i%3]})),i++}for(const f of[-132,-90,-45,0,45,90,132])e.push(Ro(n,f+5.5,83.2,1,{height:4.1}));[-146,-98,-63,-5,58,108,152].forEach(f=>wa(n,f,-12.42,0,"#cf8c58")),[-137,-88,19,76,127].forEach(f=>Or(n,f,-12.3,"#1b9fa0")),wa(n,104,9.15,Je,"#c98555"),wa(n,30,9.15,Je,"#c98555"),wa(n,-78,9.15,Je,"#c98555"),Or(n,110,9.1,"#e46e68"),Or(n,-86,9.1,"#e5ad47"),nu(n,48.5,10.1,Je/2),nu(n,-90.5,10.1,Je/2);const a=new Ae;a.position.set(67.3,.135,9.4),a.rotation.y=.18,D(a,new I(.72,1.1,.07),N("#15334e",{rough:.7}),new I(0,.62,0),new I(-.16,0,0));const r=an({title:"SHAKES",sub:"2 FOR $9",bg:"#ffe177",fg:"#e85050",accent:"#163b59",border:"#163b59",width:300,height:440,fontSize:78,subSize:44,radius:18,shadow:null}),l=new Y(new lt(.62,.9),new je({map:r,toneMapped:!1}));l.position.set(0,.62,.045),l.rotation.x=-.16,a.add(l),n.add(a);const c=N("#1b4656",{rough:.45,metal:.5});for(let f=0;f<8;f++){const h=-140+f*39;if(ln.some(g=>Math.abs(h-g)<6.2))continue;const d=new Ae;d.position.set(h,.135,8.15),oe(d,new I(0,0,0),new I(0,.92,0),.032,c,8,!1),D(d,new I(.2,.3,.16),N("#e6aa49",{rough:.45,metal:.45}),new I(0,1.05,0)),D(d,new I(.13,.09,.03),N("#143247",{rough:.3}),new I(0,1.09,.09),null,!1),n.add(d)}function u(f,h){for(const d of e)d.userData.flag&&(d.userData.flag.rotation.y=.08+Math.sin(h*3.1+d.position.x)*.22,d.userData.flag.rotation.x=Math.sin(h*2.2+d.position.z)*.05)}return{update:u,lamps:e}}const Fr=new Map;function Lv(n,e,t,i,s){const o=`${n}|${e}|${t}|${i}|${s}`;if(Fr.has(o))return Fr.get(o);const a=new pn(n,e,t,1,!0).toNonIndexed(),r=a.attributes.position,l=new Float32Array(r.count*3),c=new Be(i),u=new Be(s);for(let f=0;f<r.count;f+=3){const h=f/3%2===0?c:u;for(let d=0;d<3;d++)l[(f+d)*3]=h.r,l[(f+d)*3+1]=h.g,l[(f+d)*3+2]=h.b}return a.setAttribute("color",new Kt(l,3)),a.computeVertexNormals(),Fr.set(o,a),a}const Iv=new Ne({vertexColors:!0,side:rt,roughness:.84,metalness:0}),Br=new Map;function zr(n,e){const t=`${n}|${e}`;return Br.has(t)||Br.set(t,new Ne({map:Ui(n,e,7),roughness:.92})),Br.get(t)}function Dv(n,e,t,i,s,o,a,r,l={}){const c=new Ae;c.position.set(t,-.28,i),c.rotation.y=l.rot??0;const u=N("#fff1d7",{rough:.5,metal:.25});oe(c,new I(0,0,0),new I(0,2.28,0),.045,u,8);const f=new Y(Lv(1.65,.58,10,s,o),Iv);f.position.y=2.02,f.castShadow=!0,c.add(f),ve(c,.07,N(s,{rough:.55}),new I(0,2.33,0),null,10,!1);const h=new Y(new $e(1.64,.035,6,28),N(s,{rough:.78}));h.rotation.x=Je/2,h.position.y=1.73,c.add(h),c.rotation.z=(l.tilt??1)*.075,c.rotation.x=-.04;const d=D(c,new I(1.75,.035,1.12),zr(a,r),new I(.68,.025,.38),new I(0,.14,0),!1);if(d.castShadow=!1,l.cooler&&(D(c,new I(.52,.38,.34),N(l.cooler,{rough:.55}),new I(-.55,.19,.35),new I(0,-.22,0)),D(c,new I(.55,.07,.37),N("#fff3dc",{rough:.5}),new I(-.55,.41,.35),new I(0,-.22,0),!1)),l.lounger){const g=new Ae,_=N("#fff2db",{rough:.5,metal:.15});D(g,new I(.68,.08,1.46),_,new I(0,.3,0));for(const p of[-.27,.27])for(const w of[-.6,.6])D(g,new I(.05,.3,.05),_,new I(p,.15,w),null,!1);D(g,new I(.68,.07,1.36),zr(s,"#fff3da"),new I(0,.36,-.02),null,!1);const v=D(g,new I(.68,.075,.8),zr(s,"#fff3da"),new I(0,.6,.65),new I(-.9,0,0));v.castShadow=!1,g.position.set(-.8,.02,.55),g.rotation.y=.4,c.add(g)}return n.add(c),c}function Nv(n,e,t,i,s=.33){const o=new Ne({map:dh(),roughness:.42,metalness:.02}),a=new Y(new Xt(s,22,16),o),r=-.28+s;return a.position.set(t,r,i),a.rotation.set(.4,.8,.1),a.castShadow=!0,a.userData.noMerge=!0,n.add(a),e.push({mesh:a,baseY:r,phase:e.length*1.7,amp:.025}),a}function Uv(n,e,t,i,s){const o=[{cabin:"#ffd0ab",trim:"#20ada9",roof:"#ff7965",accent:"#ffe277"},{cabin:"#a8e3d5",trim:"#ff826a",roof:"#ffe076",accent:"#1fa7a5"},{cabin:"#ffc5d2",trim:"#1da6a8",roof:"#ff8a6c",accent:"#ffe27c"},{cabin:"#ffe29b",trim:"#1fa5a3",roof:"#f66d5b",accent:"#fff2d7"}],a=o[s%o.length],r=new Ae;r.position.set(t,-.28,i);const l=N("#d7b484",{rough:.88}),c=N("#fff1d8",{rough:.75});for(const _ of[-1.45,1.45])for(const v of[-1.2,1.2])oe(r,new I(_,0,v),new I(_,2.02,v),.13,l,10);oe(r,new I(-1.45,.3,1.2),new I(1.45,1.7,1.2),.065,l,8,!1),oe(r,new I(1.45,.3,1.2),new I(-1.45,1.7,1.2),.065,l,8,!1),D(r,new I(4.15,.22,3.65),l,new I(0,2.06,0)),D(r,new I(2.85,2.15,2.65),N(a.cabin,{rough:.85}),new I(0,3.25,0)),D(r,new I(2.98,.22,2.78),c,new I(0,4.36,0));const u=new Y(new pn(2.78,1,4),N(a.roof,{rough:.76}));u.rotation.y=Je/4,u.position.y=4.93,u.castShadow=!0,r.add(u),ve(r,.11,N("#ffe079",{rough:.45,metal:.3}),new I(0,5.48,0),null,10,!1);for(const _ of[-1.34,1.34])D(r,new I(1.62,.92,.1),N("#ffd17c",{rough:.3,metal:.2,emissive:"#e8a441",emissiveIntensity:.35}),new I(.25,3.5,_)),D(r,new I(1.76,.12,.16),c,new I(.25,4.02,_),null,!1),D(r,new I(1.76,.12,.16),c,new I(.25,2.98,_),null,!1),D(r,new I(.08,.98,.17),c,new I(.25,3.5,_),null,!1),D(r,new I(1.76,.07,.17),c,new I(.25,3.5,_),null,!1);for(const _ of[-1.44,1.44])D(r,new I(.08,.86,1.15),N("#275a70",{rough:.22,metal:.45,emissive:"#12384a",emissiveIntensity:.4}),new I(_,3.5,.15)),D(r,new I(.14,.1,1.28),c,new I(_,4,.15),null,!1);for(const _ of[-.33,.33])oe(r,new I(_,.02,1.86),new I(_,2.7,1.52),.05,c,8,!1);for(let _=0;_<6;_++){const v=_/5;oe(r,new I(-.33,.25+v*2.18,1.84-v*.31),new I(.33,.25+v*2.18,1.84-v*.31),.04,c,8,!1)}const f=an({title:"LIFEGUARD",bg:a.trim,fg:"#fff2d9",accent:"#ffe178",border:"#fff2d9",width:640,height:150,fontSize:72,radius:16,sub:"",shadow:"rgba(0,0,0,.2)"});for(const _ of[-1.345,1.345]){const v=new Y(new lt(2.1,.49),new je({map:f,toneMapped:!1}));v.position.set(0,4.08,_+(_>0?.112:-.112)),v.rotation.y=_>0?0:Je,v.rotation.x=-.12,r.add(v)}const h=new Y(new $e(.36,.095,10,24),N("#ff6b58",{rough:.6}));h.position.set(-.93,3.3,1.52),r.add(h);for(let _=0;_<4;_++){const v=D(r,new I(.15,.115,.12),c,new I(-.93+Math.cos(_*Je/2+Je/4)*.36,3.3+Math.sin(_*Je/2+Je/4)*.36,1.52),new I(0,0,_*Je/2+Je/4),!1);v.castShadow=!1}oe(r,new I(-1.4,4,-1.3),new I(-1.4,7.05,-1.3),.05,c,8);const d=new Y(new lt(1.15,.65,4,2),new Ne({color:a.roof,roughness:.75,side:rt}));d.position.set(-.82,6.65,-1.3),d.rotation.y=.12,d.userData.noMerge=!0,r.add(d),r.userData.flag=d;const g=new Y(new ki(.21,1.95,6,12),N(s%2?"#ffd259":"#ff7f67",{rough:.4}));return g.scale.set(1.15,1,.26),g.position.set(1.85,1.32,1.52),g.rotation.z=-.18,g.rotation.y=.2,g.castShadow=!0,r.add(g),n.add(r),e.push({minX:t-2.25,maxX:t+2.25,minZ:i-2.15,maxZ:i+2.2,tag:"tower",noLOS:!0}),r}function kv(n,e,t){const i=new Ae;i.position.set(e,-.28,t);const s=N("#d9b273",{rough:.96}),o=N("#edcd94",{rough:.95});ve(i,1.5,s,new I(0,-.12,0),{x:1.35,y:.26,z:1.25},18,!0);const a=[[-.85,0,.5,.9],[.85,0,.5,.78],[0,.55,.62,1.32]];for(const[r,l,c,u]of a){oe(i,new I(r,0,l),new I(r,u,l),c,o,14);const f=new Y(new pn(c*1.08,.5,14),N("#c99f61",{rough:.96}));f.position.set(r,u+.25,l),f.castShadow=!0,i.add(f);for(let h=-1;h<=1;h++)D(i,new I(.14,.18,.13),s,new I(r+h*c*.62,u-.02,l),null,!1)}oe(i,new I(0,1.35,.55),new I(0,2.05,.55),.02,N("#fff1d7",{rough:.6}),6,!1),D(i,new I(.38,.23,.025),N("#ff6d5b",{rough:.7}),new I(.2,1.93,.55),null,!1),n.add(i)}function Ov(n,e){const t=Go(919),i=[],s=[];[[-162,-22.4,"#ff7567","#fff2dd","#22b7b2","#fff0d4",1],[-153,-25.5,"#24b8b3","#fff1da","#ffd15a","#ff806a",0],[-144,-21.1,"#ffd15d","#fff3dd","#ff8e74","#fff2d8",1],[-119,-21.9,"#ff8cb0","#fff1df","#1fb4ae","#fff1d8",0],[-111,-25.6,"#1eb6b2","#fff3de","#ffd360","#fff2d8",1],[-100,-22.8,"#ffce58","#fff2dd","#ff7b67","#fff3dd",0],[-88,-25.8,"#27b8b4","#fff1dc","#ffd15c","#ff866c",0],[-59,-25.4,"#ffd15b","#fff3df","#24b8b1","#fff2dd",1],[-34.7,-25.7,"#ff8eb2","#fff3de","#1fb4af","#fff2dc",0],[34.8,-21.2,"#1fb6b1","#fff1da","#ffd25a","#ff806c",1],[43.7,-25.5,"#ffcd56","#fff3df","#ff7d67","#fff3de",0],[52.8,-21.7,"#ff8ab0","#fff2df","#1eb6b2","#fff2dc",1],[61.7,-25.2,"#22b8b3","#fff2df","#ffd35c","#ff806b",0],[70.6,-22.6,"#ffd159","#fff3df","#ff816b","#fff1dc",0],[96.3,-21.9,"#ff7e68","#fff2dd","#1fb4af","#fff2da",1],[105.2,-25.4,"#21b5b0","#fff2de","#ffd25a","#ff8470",0],[114.3,-21.6,"#ffd15b","#fff3df","#22b6b2","#fff2de",1],[124,-25.5,"#ff8db0","#fff2df","#1cacaa","#fff2db",0],[140,-23.5,"#22b6b2","#fff2dd","#ffce57","#ff806a",1],[162.2,-21.3,"#ffce56","#fff2dd","#ff7c68","#fff3df",0],[168.6,-25.8,"#ff8bb1","#fff2df","#1fb5b1","#fff2da",0]].forEach(([p,w,x,b,E,C,A],R)=>{Dv(n,i,p,w,x,b,E,C,{rot:t()*2.2-1.1,tilt:R%2?1:-1,cooler:R%3===0?["#1fa5a4","#ffcf56","#fa6e6c"][R%3]:null,lounger:!!A})}),[[-156,-23.7,.36],[-106,-22.1,.3],[-85,-23.7,.34],[47,-22.8,.36],[67.5,-24.1,.3],[108.5,-22.7,.34],[143.5,-25.6,.32],[165,-22.9,.36]].forEach(([p,w,x])=>Nv(n,i,p,w,x)),[-128,-68,84,150].forEach((p,w)=>{const x=Uv(n,e,p,-17.8,w);s.push({mesh:x.userData.flag,phase:w*1.4})});const r=an({title:"MARIGOLD BEACH",sub:"VICE BAY PARKS & RECREATION",bg:"#ffd35a",fg:"#113e56",accent:"#087e8e",border:"#0c7082",width:1600,height:360,fontSize:156,subSize:46,radius:30,shadow:"rgba(80,40,20,.25)"}),l=new Ae;l.position.set(-47.5,1.65,-23.7),l.rotation.x=-.72,D(l,new I(14.25,3.45,.22),N("#0c7082",{rough:.62}),new I(0,0,-.13));const c=new Y(new lt(13.8,3.1),new je({map:r,toneMapped:!1}));c.position.z=.002,l.add(c),n.add(l);for(const p of[-5.6,5.6])oe(n,new I(-47.5+p,-.28,-25.1),new I(-47.5+p,2.3,-25.1),.1,N("#98633d",{rough:.9}),8);const u=new Y(new lt(15.2,11.3),N("#efd293",{rough:.94}));u.rotation.x=-Je/2,u.position.set(3.5,-.272,-24.4),u.receiveShadow=!0,n.add(u);const f=N("#fff6e6",{rough:.85});for(const p of[-6.9,6.9])D(n,new I(.1,.025,10.6),f,new I(3.5+p,-.255,-24.4),null,!1);for(const p of[-5.3,5.3])D(n,new I(13.9,.025,.1),f,new I(3.5,-.255,-24.4+p),null,!1);D(n,new I(.1,.025,10.6),f,new I(3.5,-.253,-24.4),null,!1);const h=N("#fff1d8",{rough:.55,metal:.25});for(const p of[-5.8,5.8])oe(n,new I(3.5+p,-.28,-24.4),new I(3.5+p,2.75,-24.4),.07,h,10),ve(n,.11,N("#ff7863",{rough:.6}),new I(3.5+p,2.8,-24.4),null,10,!1);const d=new Y(new lt(11.6,1.08,1,1),new Ne({map:gh(),transparent:!0,alphaTest:.08,side:rt,roughness:.85}));d.position.set(3.5,2.12,-24.4),n.add(d),D(n,new I(11.7,.07,.03),N("#fff6e5",{rough:.8}),new I(3.5,2.68,-24.4),null,!1),kv(n,-36.8,-24.1);const g=[[-146,-27.1,"#ff7c66","#ffe27b",.24],[-86,-20,"#24b8b2","#fff2d8",-.2],[44.5,-19.8,"#ffd05c","#ff7b64",.3],[131,-26.2,"#f28ab0","#fff3df",-.24]];for(const[p,w,x,b,E]of g){const C=new Ae;C.position.set(p,-.28,w);const A=new Y(new ki(.23,2.35,6,12),N(x,{rough:.4}));A.scale.set(1.2,1,.27),A.position.y=1.22,A.rotation.z=E,A.rotation.x=-.1,A.castShadow=!0,C.add(A);const R=D(C,new I(.12,2.1,.05),N(b,{rough:.45}),new I(E*.42,1.25,.075),new I(-.1,0,E),!1);R.castShadow=!1,n.add(C)}const _=N("#6a9c52",{rough:.9});for(let p=0;p<28;p++){const w=-170+t()*340;if(w>-33&&w<-15)continue;const x=-13.65-t()*.55;for(let b=0;b<3;b++){const E=new Y(new pn(.075,.7+t()*.35,4),_);E.position.set(w+(b-1)*.16,-.28+.34,x+(t()-.5)*.25),E.rotation.z=(b-1)*.26+(t()-.5)*.2,E.rotation.x=(t()-.5)*.2,n.add(E)}}ve(n,1.7,N("#ecd095",{rough:.95}),new I(-47.5,-.58,-23.8),{x:1.7,y:.22,z:.6},18,!1);function v(p,w){for(const x of i)x.mesh.position.y=x.baseY+Math.sin(w*1.7+x.phase)*x.amp,x.mesh.rotation.z+=p*.12;for(const x of s)x.mesh.rotation.y=.12+Math.sin(w*3.4+x.phase)*.22,x.mesh.rotation.z=Math.sin(w*2.6+x.phase)*.05}return{update:v}}function Fh(n,e){const t=new Xt(.095,8,6),i=new je({color:"#ffffff",toneMapped:!1});let s=0;e.forEach(c=>s+=c.count);const o=new Za(t,i,s),a=new kt,r=["#ffe17a","#ff8d92","#6be5dc","#fff2c0","#ffb457","#a6e5ff"];let l=0;return e.forEach((c,u)=>{const f=[c.a.clone(),c.a.clone().lerp(c.b,.5).add(new I(0,-c.sag,0)),c.b.clone()];Dt(n,f,.018,N("#1a2e42",{rough:.6}),16,5,!1);const h=new oc(f);for(let d=0;d<c.count;d++){const g=(d+.5)/c.count,_=h.getPoint(g);a.position.set(_.x,_.y-.12,_.z),a.scale.setScalar(.85+d%3*.1),a.updateMatrix(),o.setMatrixAt(l,a.matrix),o.setColorAt(l,new Be(c.colors?c.colors[d%c.colors.length]:r[(d+u)%r.length])),l++}}),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),n.add(o),o}function Fv(n,e,t){const i=new Ae;i.position.set(e,0,t),i.rotation.y=-Je/2,n.add(i);const s=22,o=15.5,a=N("#fff0d5",{rough:.5,metal:.12}),r=N("#ff7865",{rough:.5,metal:.12}),l=N("#22b4b0",{rough:.48,metal:.15}),c=N("#1b3d5b",{rough:.55,metal:.15});for(const y of[-6.25,6.25]){for(const L of[-5.1,5.1])Dt(i,[new I(L,-1.5,y),new I(L*.45,s*.52,y),new I(0,s,y)],.32,a,22,10,!0);oe(i,new I(-2.9,s*.46,y),new I(2.9,s*.46,y),.18,r,10,!0),oe(i,new I(-4.2,4.8,y),new I(4.2,4.8,y),.2,l,10,!0),D(i,new I(11.8,1.1,1.4),c,new I(0,.2,y),null,!0)}const u=new Y(new Ut(1.1,1.1,15.4,20),r);u.rotation.x=Je/2,u.position.set(0,s,0),i.add(u);const f=an({title:"VICE BAY WHEEL",bg:"#16344e",fg:"#ffe27a",accent:"#ff9871",border:"#ffe27a",width:1100,height:220,fontSize:96,radius:22,sub:""}),h=new Y(new lt(8.6,1.72),new je({map:f,toneMapped:!1,side:rt}));h.position.set(0,s,-7.95),h.rotation.y=Je,i.add(h),D(i,new I(9,2.05,.22),c,new I(0,s,-7.76));const d=new Ae;d.position.set(0,s,0),d.userData.noMerge=!0,i.add(d);for(const y of[-.42,.42]){const L=new Y(new $e(o,.23,10,72),a);L.position.z=y,L.castShadow=!0,d.add(L);const B=new Y(new $e(o*.8,.085,8,64),l);B.position.z=y*.8,d.add(B);const F=new Y(new $e(o*.52,.065,8,48),r);F.position.z=y*.65,d.add(F)}for(let y=0;y<16;y++){const L=y/16*Je*2,B=(y+1)/16*Je*2;oe(d,new I(Math.cos(L)*o,Math.sin(L)*o,-.42),new I(Math.cos(B)*o,Math.sin(B)*o,.42),.075,r,6,!1),oe(d,new I(Math.cos(L)*o,Math.sin(L)*o,-.42),new I(0,0,-.4),.085,a,6,!0),oe(d,new I(Math.cos(L)*o,Math.sin(L)*o,.42),new I(0,0,.4),.075,a,6,!1),oe(d,new I(Math.cos(L)*o*.8,Math.sin(L)*o*.8,-.34),new I(Math.cos(B)*o*.8,Math.sin(B)*o*.8,.34),.06,l,6,!1)}const g=new Y(new Ut(2.25,2.25,2.3,28),r);g.rotation.x=Je/2,d.add(g);const _=new Y(new Ut(1.45,1.45,2.6,24),a);_.rotation.x=Je/2,d.add(_);const v=new Y(new Ut(.85,.85,2.75,10),l);v.rotation.x=Je/2,d.add(v);const p=new Xt(.16,8,6),w=new je({color:"#ffffff",toneMapped:!1}),x=40,b=new Za(p,w,x),E=new kt,C=["#ffe37a","#ff9ca4","#6ce7df","#fff4c9","#ffb95a"];for(let y=0;y<x;y++){const L=y/x*Je*2;E.position.set(Math.cos(L)*(o+.02),Math.sin(L)*(o+.02),-.68),E.updateMatrix(),b.setMatrixAt(y,E.matrix),b.setColorAt(y,new Be(C[y%C.length]))}b.instanceColor&&(b.instanceColor.needsUpdate=!0),d.add(b);const A=["#ff7967","#ffd15b","#22b8b3","#ff95b5","#7b5ac8","#55c78e","#ff9e4d","#56bce8"],R=[],M=12;for(let y=0;y<M;y++){const L=y/M*Je*2,B=new Ae;B.position.set(Math.cos(L)*(o-.3),Math.sin(L)*(o-.3),-.82);const F=N(A[y%A.length],{rough:.48,metal:.1});oe(B,new I(0,0,0),new I(0,-1.15,0),.07,c,8,!1),oe(B,new I(0,-.38,0),new I(0,-.38,.55),.055,c,6,!1);const $=new Y(new Xt(1,20,14),F);$.scale.set(1.08,.92,.9),$.position.y=-1.9,$.castShadow=!0,B.add($),D(B,new I(1.95,.14,1.55),c,new I(0,-1.28,0)),ve(B,1,F,new I(0,-1.18,0),{x:1.12,y:.28,z:.95},16,!1),D(B,new I(1.82,.42,1.56),N("#d4f4f0",{rough:.22,metal:.2,emissive:"#8ed3d0",emissiveIntensity:.25}),new I(0,-1.78,0),null,!1),D(B,new I(.08,.42,1.65),c,new I(0,-1.78,0),null,!1),yt(B),d.add(B),R.push(B)}return yt(d),{root:i,wheel:d,gondolas:R,hubY:s}}function Gr(n,e,t,i,s,o){const a=new Ae;a.position.set(t,.13,i);const r=2.5,l=4,c=2.7,u=N(o.body,{rough:.82}),f=N(o.trim,{rough:.7}),h=N(o.accent,{rough:.62});D(a,new I(r,c,l),u,new I(0,c/2,0),null,!0),D(a,new I(r+.12,.22,l+.12),f,new I(0,c+.08,0),null,!0);const d=-s*(r/2+.03);D(a,new I(.12,1.25,2.9),N("#17394c",{rough:.3,metal:.2,emissive:"#e5a13b",emissiveIntensity:.35}),new I(d,1.68,0)),D(a,new I(.55,.1,3.2),f,new I(d-s*.2,1.03,0)),D(a,new I(.16,.18,3.1),f,new I(d,2.35,0)),D(a,new I(.24,.18,3.1),f,new I(d,1,0));const g=new Ne({map:Ui(o.accent,"#fff2da",9),roughness:.85,side:rt});D(a,new I(1.15,.09,4.2),g,new I(d-s*.45,2.62,0),new I(0,0,s*.24),!0),D(a,new I(.05,.26,4.2),g,new I(d-s*.95,2.37,0),new I(0,0,s*.24),!1);const _=an({title:o.title,sub:o.sub||"",bg:"#13304b",fg:"#ffe37a",accent:"#ff9b78",border:"#ffe37a",width:768,height:210,fontSize:92,subSize:32,radius:18});D(a,new I(.18,1.06,3.55),N("#13304b",{rough:.58}),new I(d-s*.06,3.34,0));const v=new Y(new lt(3.35,.93),new je({map:_,toneMapped:!1}));v.rotation.y=s>0?-Je/2:Je/2,v.position.set(d-s*.16,3.34,0),a.add(v),D(a,new I(r*.72,.35,l*.64),h,new I(0,c+.36,0),null,!0),D(a,new I(r*.46,.22,l*.4),f,new I(0,c+.65,0),null,!1),ve(a,.25,h,new I(0,c+.88,0),null,12,!0);for(let p=0;p<4;p++){const w=-1.25+p*.8;oe(a,new I(d-s*.18,1.1,w),new I(d-s*.18,1.34+p%2*.1,w),.11,N(["#ff7b7a","#ffd15c","#50c8c2","#ff9fb9"][p],{rough:.5}),10,!1)}return n.add(a),e.push({minX:t-r/2-.12,maxX:t+r/2+.12,minZ:i-l/2-.12,maxZ:i+l/2+.12,tag:"kiosk",noLOS:!0}),a}function Bv(n,e){const t=ft.x,i=t,s=N("#6e4d36",{rough:.9}),o=N("#fff1d8",{rough:.68}),a=N("#1da9aa",{rough:.55}),r=new Ne({map:ah("#b97a4f","#8e5636","#d59764"),roughness:.88}),l=new Y(new lt(10,90.2),r);l.rotation.x=-Je/2,l.position.set(t,.128,-57.55);const c=l.geometry.attributes.uv;for(let y=0;y<c.count;y++)c.setXY(y,c.getX(y)*2.6,c.getY(y)*24);c.needsUpdate=!0,l.receiveShadow=!0,n.add(l);for(const y of[-1,1]){D(n,new I(.3,.46,90.3),s,new I(t+y*5,-.09,-57.55),null,!1),D(n,new I(.26,.3,90.3),o,new I(t+y*5,.22,-57.55),null,!1);for(let L=-15;L>=-102;L-=6)oe(n,new I(t+y*4.62,-1.6,L),new I(t+y*4.62,.15,L),.22,s,10,!1)}D(n,new I(9.9,.12,1.25),N("#bd8257",{rough:.86}),new I(t,.075,-12.65),null,!1);for(const y of[-1,1]){const L=t+y*4.86;for(let B=-14.1;B>=-102.2;B-=4.45)D(n,new I(.11,1.05,.11),o,new I(L,.65,B),null,!0),Math.abs(y)===1&&ve(n,.085,a,new I(L,1.22,B),null,8,!1);D(n,new I(.13,.1,88.2),o,new I(L,1.15,-58.15),null,!0),D(n,new I(.08,.065,88.2),o,new I(L,.72,-58.15),null,!1),D(n,new I(.06,.05,88.2),o,new I(L,.38,-58.15),null,!1),e.push({minX:L-.28,maxX:L+.28,minZ:-102.6,maxZ:-12.75,tag:"pierRail",noLOS:!0})}e.push({minX:t-5,maxX:t+5,minZ:-103.1,maxZ:-102.35,tag:"pierEnd",noLOS:!0}),D(n,new I(10,1.15,.16),o,new I(t,.7,-102.6),null,!0),D(n,new I(10.2,.18,.28),a,new I(t,1.28,-102.6),null,!0);const u=an({title:"END OF THE PIER",sub:"THE FISH ARE THAT WAY  ↓",bg:"#153750",fg:"#ffe27a",accent:"#ff9672",border:"#ffe27a",width:900,height:230,fontSize:84,subSize:32,radius:20}),f=new Y(new lt(6.4,1.64),new je({map:u,toneMapped:!1}));f.position.set(t,2.3,-102.5),n.add(f),D(n,new I(6.7,1.9,.14),N("#153750",{rough:.58}),new I(t,2.3,-102.59));for(const y of[-1,1])oe(n,new I(t+y*2.6,.1,-102.55),new I(t+y*2.6,3.3,-102.55),.07,o,8);const h=-12.92;for(const y of[-1,1]){const L=t+y*4.85;D(n,new I(.76,6,.76),o,new I(L,3.12,h),null,!0),D(n,new I(.88,.38,.88),a,new I(L,1,h),null,!0),D(n,new I(.88,.38,.88),a,new I(L,4.7,h),null,!0),D(n,new I(.95,.34,.95),N("#ffcf59",{rough:.4,metal:.35}),new I(L,6.1,h),null,!0),ve(n,.32,a,new I(L,6.6,h),{x:1,y:1.15,z:1},12,!0)}D(n,new I(11,.42,.5),o,new I(t,6,h),null,!0),D(n,new I(10.7,2.15,.26),N("#143650",{rough:.58}),new I(t,5.22,h));const d=an({title:"PELICAN PIER",sub:"CANDY · RIDES · SUNSETS",bg:"#163b57",fg:"#ffe27a",accent:"#ff9c7b",border:"#ffe27a",width:1400,height:300,fontSize:140,subSize:42,radius:26}),g=new Y(new lt(10.35,2.02),new je({map:d,toneMapped:!1}));g.position.set(t,5.22,h+.15),g.rotation.x=-.06,n.add(g);const _=new Y(new lt(1.15,.55,4,2),new Ne({color:"#ff7f6b",roughness:.78,side:rt}));_.position.set(t-3.4,6.86,h),_.rotation.y=.2,_.userData.noMerge=!0,n.add(_);const v=new Y(new lt(1.15,.55,4,2),new Ne({color:"#20b4af",roughness:.78,side:rt}));v.position.set(t+3.4,6.86,h),v.rotation.y=-.2,v.userData.noMerge=!0,n.add(v);const p=[],w=[-22,-39.5,-58,-76,-95];for(let y=0;y<w.length;y++){const L=w[y];Ro(n,t-4.5,L,1,{height:4.6,basket:y%2===0}),Ro(n,t+4.5,L,-1,{height:4.6,basket:y%2===1});const B=4.9+y%2*.25,F=4.95+(y+1)%2*.25;p.push({a:new I(t-4.5,B,L),b:new I(t+4.5,F,L+.9),sag:1,count:10})}Fh(n,p);for(let y=0;y<w.length-1;y++)Dt(n,[new I(t-4.5,4.95,w[y]),new I(t-4.5,4.3,(w[y]+w[y+1])/2),new I(t-4.5,4.95,w[y+1])],.018,N("#1a2e42",{rough:.6}),12,5,!1),Dt(n,[new I(t+4.5,4.95,w[y]),new I(t+4.5,4.3,(w[y]+w[y+1])/2),new I(t+4.5,4.95,w[y+1])],.018,N("#1a2e42",{rough:.6}),12,5,!1);Gr(n,e,t+3.32,-34,1,{title:"SALTY TAFFY",sub:"PULLED FRESH DAILY",body:"#ffb4a3",trim:"#fff1d6",accent:"#1fb4b0"}),Gr(n,e,t-3.32,-49.5,-1,{title:"FUNNEL CAKES",sub:"POWDERED SUGAR · NO NAPKINS",body:"#ffe18a",trim:"#fff2dd",accent:"#ff7d6a"}),Gr(n,e,t+3.32,-67.2,1,{title:"PIER PRESSURE",sub:"COLD DRINKS · HOT GOSSIP",body:"#93d9d0",trim:"#fff1da",accent:"#7852bd"});const x=new Ae;x.position.set(t+6.9,.02,-16.2),D(x,new I(3.3,.16,3.6),N("#b97d54",{rough:.86}),new I(0,.02,0)),D(x,new I(2.3,2.5,2.3),N("#ffd6a4",{rough:.82}),new I(0,1.38,0),null,!0),D(x,new I(2.5,.2,2.5),N("#1caeaa",{rough:.65}),new I(0,2.72,0),null,!0),D(x,new I(.12,1,1.35),N("#163c52",{rough:.3,metal:.2,emissive:"#e7a43e",emissiveIntensity:.32}),new I(-1.18,1.6,0)),D(x,new I(.45,.09,1.6),N("#fff0d6",{rough:.65}),new I(-1.35,1.04,0));const b=an({title:"TICKETS",bg:"#143650",fg:"#ffe07a",accent:"#ff9a78",border:"#ffe07a",width:512,height:140,fontSize:84,radius:16}),E=new Y(new lt(2.15,.59),new je({map:b,toneMapped:!1}));E.position.set(-1.25,2.42,0),E.rotation.y=-Je/2,x.add(E);const C=new Y(new pn(2.1,.9,4),N("#ff7e6b",{rough:.72}));C.rotation.y=Je/4,C.position.y=3.24,x.add(C),n.add(x),e.push({minX:t+5.4,maxX:t+8.5,minZ:-18.1,maxZ:-14.3,tag:"ticketBooth",noLOS:!0});const A=Fv(n,i,ft.ferrisZ);let R=0;function M(y,L){R-=y*.085,A.wheel.rotation.z=R;for(const B of A.gondolas)B.rotation.z=-R;_.rotation.y=.2+Math.sin(L*3.1)*.25,v.rotation.y=-.2+Math.sin(L*2.8+1.5)*.25}return{update:M,ferris:A,archSign:g}}function zv(n){const e=cn.x,t=cn.z,i=.07,s=new je({color:"#ffd45a",toneMapped:!1}),o=new je({color:"#fff1b4",toneMapped:!1}),a=new je({color:"#ffbe3e",transparent:!0,opacity:.16,depthWrite:!1,blending:Wn,toneMapped:!1}),r=new Y(new $e(2.55,.12,10,52),s);r.rotation.x=Je/2,r.position.set(e,i+.05,t),r.userData.noMerge=!0,n.add(r);const l=new Y(new $e(2.98,.04,8,56),o);l.rotation.x=Je/2,l.position.set(e,i+.045,t),l.userData.noMerge=!0,n.add(l);const c=new Y(new Oi(2.48,44),a);c.rotation.x=-Je/2,c.position.set(e,i+.025,t),c.userData.noMerge=!0,n.add(c);for(let F=0;F<3;F++){const $=D(n,new I(.85,.035,.18),N("#ffd45a",{rough:.6,emissive:"#ffbf3f",emissiveIntensity:.35}),new I(e,i+.03,t+3.7+F*.55),new I(0,Je/4,0),!1);$.castShadow=!1}const u=new je({color:"#ffd45a",transparent:!0,opacity:.085,depthWrite:!1,blending:Wn,side:rt,toneMapped:!1}),f=new Y(new Ut(2.05,2.5,8.6,28,1,!0),u);f.position.set(e,i+4.35,t),f.userData.noMerge=!0,n.add(f);const h=new is({map:yh("#ffd45a","#13263f"),transparent:!0,depthWrite:!1,toneMapped:!1}),d=new qs(h);d.position.set(e,8.2,t),d.scale.set(2.25,2.25,1),d.userData.noMerge=!0,n.add(d);const g=new is({map:cs(),color:"#ffd15a",transparent:!0,opacity:.5,depthWrite:!1,blending:Wn,toneMapped:!1}),_=new qs(g);_.position.copy(d.position),_.scale.set(5.2,5.2,1),_.userData.noMerge=!0,n.add(_);const v=new M2("#ffce63",18,17,2);v.position.set(e,4.8,t),n.add(v);const p=cn.archZ,w=N("#163a50",{rough:.6}),x=N("#ffd15a",{rough:.55});for(const F of[-33.15,-24.85])oe(n,new I(F,.02,p),new I(F,4.65,p),.085,w,10),oe(n,new I(F,4.34,p),new I(F,4.82,p),.125,x,10,!1);D(n,new I(9.3,.22,.26),w,new I(-29,4.72,p)),D(n,new I(9.3,2.08,.22),w,new I(-29,5.02,p));const b=an({title:"BIG TUNA’S",sub:"PAWN & PEDALS · WE BUY HOT",bg:"#102941",fg:"#ffe46e",accent:"#75efe3",border:"#ffe46e",width:1400,height:310,fontSize:150,subSize:44,radius:26}),E=new Y(new lt(9,2),new je({map:b,toneMapped:!1}));E.position.set(-29,5.02,p+.125),n.add(E);for(let F=0;F<3;F++){const $=-32.2+F*3.2;ve(n,.11,Oh(F%2?"#ffe178":"#ff8f84"),new I($,4.84,p+.18),null,8,!1)}const C=new Y(new lt(7.6,9.5),new je({map:uh(),toneMapped:!1}));C.position.set(-24.49,5.25,19.3),C.rotation.y=-Je/2,n.add(C);const A=[{a:new I(-32.7,4.75,14.6),b:new I(-25.35,4.85,15.4),sag:.55,count:8},{a:new I(-32.7,4.85,17.4),b:new I(-25.35,4.7,18.3),sag:.6,count:8},{a:new I(-32.7,4.7,20.4),b:new I(-25.35,4.8,21.1),sag:.55,count:8},{a:new I(-32.7,4.8,23.2),b:new I(-25.35,4.7,24),sag:.55,count:8}];Fh(n,A);const R=N("#a96b3f",{rough:.9});D(n,new I(1.05,1.05,1.05),R,new I(-34.2,.6,24.3),new I(0,.3,0),!0),D(n,new I(.8,.8,.8),N("#c58b58",{rough:.9}),new I(-34.1,1.55,24.3),new I(0,-.2,0),!0),oe(n,new I(-35.4,.04,22.6),new I(-35.4,1.05,22.6),.42,N("#1d8d99",{rough:.55,metal:.25}),16,!0),oe(n,new I(-35.4,1.05,22.6),new I(-35.4,1.12,22.6),.445,N("#ffd15a",{rough:.5}),16,!1);const M=new Y(new $e(.44,.14,8,20),N("#232d3a",{rough:.8}));M.position.set(-25.45,.52,13.55),M.rotation.y=Je/2,n.add(M);const y=an({title:"HOT BIKES?",sub:"WE PAY CASH →",bg:"#ffd45a",fg:"#143049",accent:"#e8514d",border:"#143049",width:520,height:240,fontSize:82,subSize:40,radius:18,shadow:null}),L=new Y(new lt(2.3,1.06),new je({map:y,toneMapped:!1}));L.position.set(-34.7,2.15,12.42),n.add(L);for(const F of[-35.75,-33.65])oe(n,new I(F,.05,12.48),new I(F,2.8,12.48),.045,w,8,!1);function B(F,$){const ee=.5+.5*Math.sin($*3.2);l.scale.setScalar(1+Math.sin($*2.6)*.045),_.scale.setScalar(4.7+ee*.9),_.material.opacity=.35+ee*.25,a.opacity=.12+ee*.1,d.position.y=8.2+Math.sin($*1.8)*.22,_.position.y=d.position.y,_.position.x=e,_.position.z=t,f.rotation.y=$*.25,l.rotation.z=$*.35}return{update:B,marker:{ring:r,outerRing:l,inner:c,beam:f,dollar:d,halo:_,glowLight:v,ringMat:s,outerMat:o,beamMat:u,innerMat:a,haloMat:g},dropPos:new I(e,i,t)}}function Gv(n,e){const t=Rv(n),i=Pv(n),s=Ov(n,e),o=Bv(n,e),a=zv(n);function r(l,c){t.update(l,c),i.update(l,c),s.update(l,c),o.update(l,c),a.update(l,c)}return{palms:t,furniture:i,beach:s,pier:o,fence:a,update:r}}const xo=new O;function Pn(n,e,t,i,s,o){const a=2*Math.PI*s/4,r=Math.max(o-2*s,0),l=Math.PI/4;xo.copy(e),xo[i]=0,xo.normalize();const c=.5*a/(a+r),u=1-xo.angleTo(n)/l;return Math.sign(xo[t])===1?u*c:r/(a+r)+c+c*(1-u)}class Vv extends An{constructor(e=1,t=1,i=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,i/2,o),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const r=new O,l=new O,c=new O(e,t,i).divideScalar(2).subScalar(o),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,d=u.length/6,g=new O,_=.5/s;for(let v=0,p=0;v<u.length;v+=3,p+=2)switch(r.fromArray(u,v),l.copy(r),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[v+0]=c.x*Math.sign(r.x)+l.x*o,u[v+1]=c.y*Math.sign(r.y)+l.y*o,u[v+2]=c.z*Math.sign(r.z)+l.z*o,f[v+0]=l.x,f[v+1]=l.y,f[v+2]=l.z,Math.floor(v/d)){case 0:g.set(1,0,0),h[p+0]=Pn(g,l,"z","y",o,i),h[p+1]=1-Pn(g,l,"y","z",o,t);break;case 1:g.set(-1,0,0),h[p+0]=1-Pn(g,l,"z","y",o,i),h[p+1]=1-Pn(g,l,"y","z",o,t);break;case 2:g.set(0,1,0),h[p+0]=1-Pn(g,l,"x","z",o,e),h[p+1]=Pn(g,l,"z","x",o,i);break;case 3:g.set(0,-1,0),h[p+0]=1-Pn(g,l,"x","z",o,e),h[p+1]=1-Pn(g,l,"z","x",o,i);break;case 4:g.set(0,0,1),h[p+0]=1-Pn(g,l,"x","y",o,e),h[p+1]=1-Pn(g,l,"y","x",o,t);break;case 5:g.set(0,0,-1),h[p+0]=Pn(g,l,"x","y",o,e),h[p+1]=1-Pn(g,l,"y","x",o,t);break}}}const os=Math.PI,Vt=O;function Ci(n,e,t,i,s,o,a,r=null,l=!0){const c=new Y(new Vv(e,t,i,2,Math.min(s,e*.45,t*.45,i*.45)),o);return c.position.copy(a),r&&c.rotation.set(r.x,r.y,r.z),c.castShadow=l,c.receiveShadow=!0,n.add(c),c}function Hv(n){const e=new Ae,t=N(n.color,{rough:.34,metal:.22}),i=N(n.roof||n.color,{rough:.4,metal:.12}),s=N("#fff2dc",{rough:.55}),o=N("#dbe9ef",{rough:.18,metal:.88}),a=N("#1b2029",{rough:.86,metal:.02}),r=N("#f6eedb",{rough:.8}),l=N("#f5dca5",{rough:.3,metal:.72}),c=N("#19222b",{rough:.55}),u=new Ne({color:"#173449",roughness:.1,metalness:.68,emissive:"#0a2234",emissiveIntensity:.45}),f=N("#fff0bd",{rough:.22,metal:.2,emissive:"#ffbd5b",emissiveIntensity:2.4}),h=N("#e94840",{rough:.35,emissive:"#bd1b16",emissiveIntensity:1.6}),d=n.style==="van",g=(p,w,x)=>new Vt(p,w,x);if(d){Ci(e,2.04,1.82,4.95,.26,t,g(0,1.33,0)),Ci(e,1.96,.45,4.86,.18,s,g(0,.62,0)),D(e,g(2.08,.13,4.9),s,g(0,1.32,0)),D(e,g(.035,.16,4.4),N(n.stripe||"#ff826a",{rough:.5}),g(1.04,1.05,0)),D(e,g(.035,.16,4.4),N(n.stripe||"#ff826a",{rough:.5}),g(-1.04,1.05,0)),Ci(e,1.52,.55,.06,.08,u,g(0,1.83,2.38),new Vt(-.13,0,0),!1),D(e,g(.05,.56,1.12),u,g(1.035,1.82,1.72),null,!1),D(e,g(.05,.56,1.12),u,g(-1.035,1.82,1.72),null,!1),D(e,g(1.75,.06,.08),s,g(0,2.12,2.27)),D(e,g(1.9,.16,.24),o,g(0,.52,2.52)),D(e,g(1.9,.16,.24),o,g(0,.52,-2.52)),D(e,g(1.1,.28,.08),c,g(0,.88,2.49),null,!1);for(const p of[-1,1])ve(e,.16,f,g(p*.67,.94,2.48),{x:1,y:1,z:.45},14,!1),D(e,g(.22,.35,.05),h,g(p*.78,.95,-2.5),null,!1),D(e,g(.06,.05,1.16),o,g(p*1.036,1.08,-.6),null,!1);Ci(e,1.25,.54,.08,.12,N("#fff1d2",{rough:.5}),g(0,2.42,-.55)),Ci(e,1.09,.4,.03,.08,N(n.stripe||"#ff826a",{rough:.5}),g(0,2.42,-.59),null,!1);for(const p of[-.58,.58])oe(e,g(1.05,.9,-2.46+p*.02),g(1.05,2.2,-2.46+p*.02),.035,o,8,!1);for(let p=0;p<4;p++)D(e,g(.05,.045,.56),o,g(1.075,1.15+p*.28,-1.92),null,!1);n.length=5}else{Ci(e,1.78,.58,4.25,.24,t,g(0,.68,0));for(const p of[-1,1])for(const w of[-1,1])ve(e,.3,t,g(p*.82,.58,w*1.33),{x:1.05,y:.72,z:1.5},16,!0);Ci(e,1.48,.56,1.94,.25,i,g(0,1.16,-.24)),D(e,g(.035,.055,3.04),o,g(.9,.871,.02),null,!1),D(e,g(.035,.055,3.04),o,g(-.9,.871,.02),null,!1),D(e,g(.04,.16,1.55),N(n.stripe||"#fff2dc",{rough:.5}),g(.898,.77,-.2),null,!1),D(e,g(.04,.16,1.55),N(n.stripe||"#fff2dc",{rough:.5}),g(-.898,.77,-.2),null,!1),D(e,g(1.35,.35,.045),u,g(0,1.22,.72),new Vt(-.32,0,0),!1),D(e,g(1.3,.31,.045),u,g(0,1.23,-1.2),new Vt(.3,0,0),!1),D(e,g(.045,.31,1.38),u,g(.746,1.2,-.23),null,!1),D(e,g(.045,.31,1.38),u,g(-.746,1.2,-.23),null,!1),D(e,g(1.87,.14,.22),o,g(0,.54,2.13)),D(e,g(1.87,.14,.22),o,g(0,.54,-2.13)),D(e,g(.88,.23,.06),c,g(0,.7,2.13),null,!1);for(let p=0;p<3;p++)D(e,g(.82,.026,.03),o,g(0,.63+p*.07,2.17),null,!1);for(const p of[-1,1])ve(e,.145,f,g(p*.63,.8,2.08),{x:1,y:1,z:.4},14,!1),D(e,g(.27,.13,.055),h,g(p*.6,.83,-2.135),null,!1);if(Ci(e,.55,.17,.04,.04,s,g(0,.58,-2.25),null,!1),n.style==="surf"){ve(e,.38,N(n.board||"#ffd45a",{rough:.42}),g(.13,1.59,-.28),{x:1.12,y:.15,z:2.55},18,!0),D(e,g(.14,.016,1.45),N(n.stripe||"#fff2dc",{rough:.45}),g(.13,1.65,-.28),null,!1);for(const p of[-.92,.4])D(e,g(1.4,.045,.07),o,g(0,1.48,p),null,!1)}n.length=4.45}const _=d?1.65:1.34,v=d?.43:.38;for(const p of[-1,1])for(const w of[-1,1]){const x=p*(d?1.01:.93),b=oe(e,g(x-.13,v,w*_),g(x+.13,v,w*_),v,a,20,!0);b.castShadow=!0;const E=new Y(new $e(v*.62,.047,8,22),r);E.rotation.y=os/2,E.position.set(x+p*.132,v,w*_),e.add(E),oe(e,g(x+p*.121,v,w*_),g(x+p*.158,v,w*_),v*.39,l,16,!1)}return yt(e),e}function Wv(n,e,t){const i=[],s=[],o=new Be("#ff806b"),a=new Be("#fff2d8");for(let l=0;l<t;l++){const c=l/t*os*2,u=(l+1)/t*os*2,f=l%2?a:o;i.push(0,e,0,Math.cos(u)*n,0,Math.sin(u)*n,Math.cos(c)*n,0,Math.sin(c)*n);for(let h=0;h<3;h++)s.push(f.r,f.g,f.b)}const r=new Ct;return r.setAttribute("position",new st(i,3)),r.setAttribute("color",new st(s,3)),r.computeVertexNormals(),r}function iu(n,e,t,i,s){const o=new Ae;o.position.set(t,Ht(t,i)+.006,i);const a=N("#d98a56",{rough:.62,metal:.1}),r=N("#1c4351",{rough:.4,metal:.62}),l=N("#fff3de",{rough:.56}),c=(d,g,_)=>new Vt(d,g,_);oe(o,c(0,.04,0),c(0,.78,0),.055,r,10,!0),oe(o,c(0,.03,0),c(0,.09,0),.32,r,16,!0),oe(o,c(0,.77,0),c(0,.835,0),.58,l,24,!0),oe(o,c(0,.836,0),c(0,.865,0),.585,a,24,!1),oe(o,c(.19,.875,.08),c(.19,1.01,.08),.085,l,12,!1),oe(o,c(.19,1.01,.08),c(.19,1.025,.08),.072,N("#743a28",{rough:.5}),12,!1),oe(o,c(-.2,.866,-.07),c(-.2,1.12,-.07),.026,N("#6ac7c1",{rough:.22,metal:.15}),10,!1);const u=["#ff7c8b","#ffd05d","#fff4dc"];for(let d=0;d<3;d++){const g=d*2.1+s;ve(o,.07,N(u[d],{rough:.78}),c(-.2+Math.cos(g)*.075,1.2+d%2*.06,-.07+Math.sin(g)*.075),null,10,!1),oe(o,c(-.2,1.1,-.07),c(-.2+Math.cos(g)*.06,1.2+d%2*.05,-.07+Math.sin(g)*.06),.012,N("#3f9e68",{rough:.8}),6,!1)}for(const d of[-1,1]){const g=d*.82,_=.47;D(o,c(.46,.055,.44),a,c(g,_,.06));for(const v of[-1,1])for(const p of[-1,1])oe(o,c(g+v*.19,.02,.06+p*.18),c(g+v*.18,_-.03,.06+p*.17),.022,r,8,!1);D(o,c(.46,.4,.055),a,c(g,.76,.3),new Vt(-.15,0,0));for(const v of[-1,1])D(o,c(.04,.49,.04),r,c(g+v*.19,.7,.27),new Vt(-.15,0,0))}oe(o,c(0,.08,0),c(0,2.64,0),.036,l,10,!0);const f=new Ne({vertexColors:!0,roughness:.82,side:rt}),h=new Y(Wv(1.48,.55,14),f);h.position.y=2.65,h.rotation.y=s*.7,h.castShadow=!0,h.receiveShadow=!1,o.add(h),ve(o,.075,N("#ffd45a",{rough:.35,metal:.45}),c(0,3.23,0),null,10,!1);for(let d=0;d<14;d++){const g=d/14*os*2+s*.7,_=d%2?"#fff2d8":"#ff806b",v=D(o,c(.25,.21,.035),N(_,{rough:.82}),c(Math.cos(g)*1.42,2.63,Math.sin(g)*1.42),null,!1);v.rotation.y=-g+os/2}return yt(o),n.add(o),e&&e.push({minX:t-.58,maxX:t+.58,minZ:i-.58,maxZ:i+.58,tag:"cafe",noLOS:!0}),o}function Xv(n,e,t,i){const s=new Ae;s.position.set(e,Ht(e,t),t);const o=N(i%2?"#ffd7b0":"#f5c8a2",{rough:.7}),a=N("#fff2db",{rough:.65}),r=N("#3d9973",{rough:.88}),l=N("#65b784",{rough:.9}),c=N("#6f4a34",{rough:.96});D(s,new Vt(1.85,.52,.6),o,new Vt(0,.28,0)),D(s,new Vt(1.95,.11,.68),a,new Vt(0,.56,0)),D(s,new Vt(1.68,.06,.47),c,new Vt(0,.62,0));for(let f=0;f<5;f++){const h=-.66+f*.33;ve(s,.26,f%2?r:l,new Vt(h,.8+f%2*.07,(f%3-1)*.06),{x:1,y:.86,z:.85},12,!0)}const u=["#ff7e8f","#ffd45a","#fff1dc","#ff9f68"];for(let f=0;f<8;f++)ve(s,.095,N(u[(f+i)%u.length],{rough:.7}),new Vt(-.72+f*.205,.99+f%3*.06,(f*7%5-2)*.09),{x:1,y:.85,z:1},8,!1);yt(s),n.add(s)}function ba(n,e,t,i,s,o){const a=new Ae;a.position.set(e,Ht(e,t)+.02,t),a.rotation.z=o,a.rotation.x=-.09,ve(a,1,N(i,{rough:.35,metal:.04}),new Vt(0,1.18,0),{x:.34,y:1.16,z:.065},22,!0),D(a,new Vt(.07,1.72,.045),N(s,{rough:.4}),new Vt(0,1.18,.062),null,!1),ve(a,.09,N("#142d42",{rough:.4}),new Vt(.23,.28,-.015),{x:.25,y:2.2,z:.5},10,!1),yt(a),n.add(a)}function Yv(n){const e=cs(),t=[];let i=1337;const s=()=>(i=i*1664525+1013904223>>>0,i/4294967296),o=["#ffd28a","#ffbe83","#ffe2aa","#ff9c8a","#ffd77a","#9ee6d4"],a=()=>{const c=s();return c<.48?[(s()-.42)*210,.6+s()*6,-12.2+s()*22]:c<.76?[-24+(s()-.5)*16,.6+s()*5.2,-76+s()*62]:[(s()-.45)*190,.5+s()*4,-29+s()*14]},r=(c,u,f)=>{const h=new Float32Array(c*3),d=new Float32Array(c*3),g=new Float32Array(c),_=new Float32Array(c*3),v=new Be;for(let b=0;b<c;b++){const[E,C,A]=a();h[b*3]=_[b*3]=E,h[b*3+1]=_[b*3+1]=C,h[b*3+2]=_[b*3+2]=A,v.set(o[Math.floor(s()*o.length)]),d[b*3]=v.r,d[b*3+1]=v.g,d[b*3+2]=v.b,g[b]=s()*os*2}const p=new Ct;p.setAttribute("position",new Kt(h,3)),p.setAttribute("color",new Kt(d,3));const w=new ju({map:e,size:u,vertexColors:!0,transparent:!0,opacity:f,sizeAttenuation:!0,depthWrite:!1,blending:Wn,toneMapped:!1,alphaTest:.01,fog:!1}),x=new a2(p,w);x.frustumCulled=!1,x.userData.noMerge=!0,x.renderOrder=3,n.add(x),t.push({points:x,base:_,phase:g,count:c})};r(42,1,.22),r(58,.46,.32);function l(c){for(const u of t){const f=u.points.geometry.attributes.position.array;for(let h=0;h<u.count;h++){const d=u.phase[h];f[h*3]=u.base[h*3]+Math.sin(c*.27+d)*.55,f[h*3+1]=u.base[h*3+1]+Math.sin(c*.43+d*1.7)*.34,f[h*3+2]=u.base[h*3+2]+Math.cos(c*.21+d)*.45}u.points.geometry.attributes.position.needsUpdate=!0,u.points.material.opacity=(u.count===42?.22:.32)*(.84+Math.sin(c*.8)*.16)}}return{update:l,sets:t}}function qv(n,e,t){const i=new is({map:t,color:"#ffc27a",transparent:!0,opacity:.42,blending:Wn,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1});for(const s of e){s.updateMatrixWorld(!0);let o=null;if(s.traverse(l=>{o||l.isMesh&&l.material&&l.material.isMeshBasicMaterial&&l.material.color.getHexString()==="fff0b4"&&(o=l)}),!o)continue;const a=new Vt;o.getWorldPosition(a);const r=new qs(i);r.position.copy(a),r.scale.set(2.7,2.7,1),r.userData.noMerge=!0,n.add(r)}}function Zv(n,e,t,i={}){const s=!!i.lowQuality,o=cs();e.furniture&&e.furniture.lamps&&qv(n,e.furniture.lamps,o);const a=[{x:56,z:8.95,color:"#f3dcc0",roof:"#f7ead6",stripe:"#24b8b1",style:"surf",board:"#ffd45a",rot:1},{x:36.4,z:8.95,color:"#ff8d78",roof:"#fff0dc",stripe:"#fff0dc",style:"surf",board:"#63d4cb",rot:-1},{x:20.2,z:8.95,color:"#68cfc0",roof:"#f8e9d2",stripe:"#fff2dc",style:"coupe",rot:1},{x:-8.5,z:8.95,color:"#ffd461",roof:"#fff0cf",stripe:"#f26e5e",style:"coupe",rot:-1},{x:-64.4,z:8.95,color:"#2fbab6",roof:"#fff0d8",stripe:"#ff8d6e",style:"van",rot:1},{x:-112.2,z:8.95,color:"#f29cba",roof:"#fff0dd",stripe:"#fff2dc",style:"coupe",rot:1}];for(const u of a){if(s&&u.x!==56&&u.x!==36.4)continue;const f=Hv({...u});f.position.set(u.x,Ht(u.x,u.z)+.004,u.z),f.rotation.y=os/2*u.rot,n.add(f);const h=u.style==="van"?2.72:2.38;t.push({minX:u.x-h,maxX:u.x+h,minZ:u.z-1.05,maxZ:u.z+1.05,tag:"parkedCar",noLOS:!0})}iu(n,t,75.3,10.25,1.2),s||iu(n,t,78.25,10.3,3.7),[61.9,42.8,26.4,5.8,-18.5,-49.5,-75,-101,-139].forEach((u,f)=>{s&&f%2===1||Xv(n,u,12.25,f)}),ba(n,57.7,12.32,"#ff796b","#fff1d8",.11),ba(n,58.5,12.2,"#25b7b1","#ffe17c",.2),ba(n,155.8,12.28,"#ffd15b","#ff7a69",.13),ba(n,-17.2,12.26,"#8e6bd1","#fff0dc",.18);const l=Yv(n);s&&l.sets.forEach(u=>u.points.visible=!1);function c(u,f){l.update(f)}return{update:c,bokeh:l,cars:a}}const ji=Math.PI;function zn(n,e,t,i,s,o,a,r=4){const l=new lt(e,t);l.rotateX(-ji/2);const c=l.attributes.uv;for(let f=0;f<c.count;f++)c.setXY(f,c.getX(f)*e/r,c.getY(f)*t/r);c.needsUpdate=!0;const u=new Y(l,a);return u.position.set(i,s,o),u.receiveShadow=!0,n.add(u),u}function ya(n,e,t,i){if(!e.length)return null;const s=new lt(1,1);s.rotateX(-ji/2);const o=new je({color:i,toneMapped:!1}),a=new Za(s,o,e.length),r=new kt;return e.forEach((l,c)=>{r.position.set(l.x,t,l.z),r.rotation.set(0,l.rot||0,0),r.scale.set(l.sx,1,l.sz),r.updateMatrix(),a.setMatrixAt(c,r.matrix)}),a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,n.add(a),a}function $v(n){const e={roadWhite:[],roadYellow:[],laneCream:[],laneDark:[]},t=(c,u,f,h,d=0)=>e.roadWhite.push({x:c,z:u,sx:f,sz:h,rot:d}),i=(c,u,f,h,d=0)=>e.roadYellow.push({x:c,z:u,sx:f,sz:h,rot:d}),s=(c,u=8.2)=>ln.some(f=>Math.abs(c-f)<u);i(0,ts-.16,354,.12),i(0,ts+.16,354,.12);for(let c=-171;c<=171;c+=6)if(!s(c))for(const u of[-3.1,4.1])t(c,u,2.7,.115);t(0,Th+.24,354,.11),t(0,Eh-.24,354,.11);for(const c of ln){for(const u of[-7.4,7.4])for(let f=-5.6;f<=6.6;f+=1.15)t(c+u,f,2.35,.54);for(let u=c-4.15;u<=c+4.15;u+=1.05)t(u,10.25,.52,2.35);for(let u=17;u<=67;u+=6)Math.abs(u-42)<2||i(c,u,.115,2.7);t(c-4.68,43,.1,57.5),t(c+4.68,43,.1,57.5),t(c-2.3,14.5,4.3,.28);for(let u=c-4.15;u<=c+4.15;u+=1.05)t(u,No+1.15,.52,2.2)}for(let c=-171;c<=171;c+=6)s(c,7.8)||i(c,Co,2.7,.115);t(0,No+.25,354,.1),t(0,dc-.25,354,.1),e.laneCream.push({x:0,z:-10.07,sx:354,sz:.115}),e.laneCream.push({x:0,z:-6.84,sx:354,sz:.115});for(let c=-170;c<=170;c+=5.5)e.laneDark.push({x:c,z:-8.45,sx:1.1,sz:.055});for(let c=-168;c<=168;c+=10.5)s(c,7)||(e.laneCream.push({x:c,z:-9.72,sx:1.1,sz:.1}),e.laneCream.push({x:c,z:-7.2,sx:1.1,sz:.1}));ya(n,e.roadWhite,.039,"#fff0d0"),ya(n,e.roadYellow,.039,"#ffd056"),ya(n,e.laneCream,.066,"#fff1d3"),ya(n,e.laneDark,.065,"#b55744");const o=fh("#fff1d4"),a=new je({map:o,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let c=-160;c<=160;c+=27){if(Math.abs(c-ft.x)<11)continue;const u=new lt(1.45,2.9);u.rotateX(-ji/2);const f=new Y(u,a);f.position.set(c,.069,-8.45),f.rotation.y=-ji/2,f.renderOrder=1,n.add(f)}const r=Rt(160,300,(c,u,f)=>{c.clearRect(0,0,u,f),c.fillStyle="#fff0d0",c.beginPath(),c.moveTo(u/2,8),c.lineTo(u-12,124),c.lineTo(u*.65,124),c.lineTo(u*.65,f-12),c.lineTo(u*.35,f-12),c.lineTo(u*.35,124),c.lineTo(12,124),c.closePath(),c.fill()}),l=new je({map:r,transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(const[c,u]of[[128,-1.35],[64,-4.9],[0,-1.35],[-88,-4.9],[-132,-1.35],[104,2.3],[-45,5.9],[36,2.3]]){if(s(c,9))continue;const f=new lt(1.05,2.9);f.rotateX(-ji/2);const h=new Y(f,l),d=u>ts;h.position.set(c,.043,u),h.rotation.y=d?-ji/2:ji/2,h.renderOrder=1,n.add(h)}}function Kv(n,e){const t=(s,o,a,r)=>{zn(n,o-s,r-a,(s+o)/2,.132,(a+r)/2,e,3.4)};let i=-178;for(const s of ln)t(i,s-5.15,7.72,12.82),i=s+5.15;t(i,178,7.72,12.82);for(const s of ln)t(s-8.1,s-5.15,12.82,71.5),t(s+5.15,s+8.1,12.82,71.5);i=-178;for(const s of ln)t(i,s-5.15,71.5,No),i=s+5.15;t(i,178,71.5,No),t(-178,178,dc,85.5)}function jv(n,e={}){const t=[],i=gv(n,t),s=Tv(n,{shadowSize:e.shadowSize||2048,noShadows:!!e.noShadows,lowQuality:!!e.lowQuality}),o=new Ne({map:oh(),color:"#b9b5ce",roughness:.94,metalness:0}),a=new Ne({map:Nl(),roughness:.97,metalness:0}),r=new Ne({map:rh(),roughness:.9,metalness:0}),l=new Ne({map:Ls("#f1e3c8","#d4c2a1"),roughness:.93,metalness:0}),c=new Ne({map:Ls("#f5e8d1","#dccbae"),roughness:.93,metalness:0}),u=new Ne({map:Ls("#d3c3a9","#bfae95"),roughness:.96,metalness:0}),f=new Ne({map:Nl(),color:"#d8bd91",roughness:.62,metalness:.02}),h=new Ne({map:Ls("#e8d5b5","#c4ad8c"),roughness:.92,metalness:0}),g=new Ne({map:Ls("#f7e5c6","#d9c39f"),roughness:.91,metalness:0}).map;g.wrapS=g.wrapT=Hs,zn(n,460,126,0,-.012,64,u,6.2),zn(n,356,Eh-Th,0,.02,ts,o,8);for(const A of ln)zn(n,10.3,74.35,A,.019,44.85,o,8);zn(n,356,dc-No,0,.02,Co,o,8),zn(n,356,3.5,0,.058,-8.45,r,3.2),zn(n,356,3.05,0,.105,-11.75,l,3.4),Ps(n,356,.2,.2,0,.03,-10.2,N("#e8d4b2",{rough:.85})),Ps(n,356,.24,.26,0,.02,-13.3,N("#e8d4b2",{rough:.85}));const _=N("#fff0d5",{rough:.82}),v=N("#ff8b72",{rough:.66}),p=ft.x-ft.halfW-.1- -178,w=178-(ft.x+ft.halfW+.1);Ps(n,p,.34,.3,-178+p/2,.24,-13.42,_),Ps(n,p+.05,.08,.4,-178+p/2,.45,-13.42,v),Ps(n,w,.34,.3,178-w/2,.24,-13.42,_),Ps(n,w+.05,.08,.4,178-w/2,.45,-13.42,v),zn(n,430,27,0,-.285,-25,a,7.5),zn(n,430,4.5,0,-.272,-30.45,f,7.5),zn(n,9.2,13.45,-29,.07,19.42,h,2.8),zn(n,8.2,1.15,-29,.071,13.2,new Ne({map:Ui("#d77b62","#f6e4bf",8),roughness:.9}),2.8),Kv(n,c),$v(n);const x=Gv(n,t),b=Zv(n,x,t,{lowQuality:!!e.lowQuality}),E=s.sunDir;function C(A,R,M,y){s.update(A,R,M,y),x.update(A,R),b.update(A,R)}return x.fence.update(0,1.2),Y2(n),{colliders:t,buildings:i.groups,buildingSpecs:Uh,scenery:s,props:x,ambient:b,update:C,groundHeight:Ht,surfaceAt:mc,isOnPierDeck:pc,sunDir:E,fence:{x:cn.x,z:cn.z,radius:cn.radius,dropPos:x.fence.dropPos},pier:{x:ft.x,halfW:ft.halfW,startZ:ft.startZ,endZ:ft.endZ,ferrisZ:ft.ferrisZ},start:{...yn}}}function Ps(n,e,t,i,s,o,a,r){const l=new Y(new An(e,t,i),r);return l.position.set(s,o,a),l.castShadow=!1,l.receiveShadow=!0,n.add(l),l}const Gt=O,Ie=(n,e)=>n+Math.random()*(e-n),Vr=n=>n[Math.floor(Math.random()*n.length)],Jv={feather:{tex:"feather",colors:["#fff8e8","#fff1d9","#ffe5ea","#f7f5f2"],gravity:2.6,drag:2.3,life:[1.4,2.4],size:[.34,.58],endScale:.75,opacity:.98,spin:6,flutter:1.1},goldFeather:{tex:"feather",colors:["#ffe58a","#ffd157","#fff3c0","#ffcc44"],gravity:2.3,drag:2.2,life:[1.6,2.8],size:[.36,.62],endScale:.75,opacity:1,spin:6,flutter:1.1},dust:{tex:"puff",colors:["#eadfcf","#d8c9b7","#f3eadc","#cdbda7"],gravity:-.25,drag:2.4,life:[.45,.9],size:[.38,.9],endScale:2.4,opacity:.5,spin:1.6,flutter:0},sand:{tex:"puff",colors:["#edd098","#e1bd7b","#f6dda9","#d4ad6d"],gravity:.6,drag:2.1,life:[.4,.8],size:[.34,.8],endScale:2.2,opacity:.52,spin:1.2,flutter:0},spark:{tex:"spark",colors:["#ffe58a","#ffcf5a","#fff5d0","#5ce6e0"],gravity:5,drag:.4,life:[.28,.58],size:[.2,.42],endScale:.05,opacity:1,spin:4,flutter:0,additive:!0},boost:{tex:"spark",colors:["#5beee2","#ffc450","#fff3b0","#ff8a58"],gravity:-.1,drag:2.2,life:[.24,.52],size:[.24,.52],endScale:.1,opacity:.9,spin:3,flutter:0,additive:!0},cash:{tex:"cash",colors:["#b9f7c2","#8ce6a0","#d8ffcc","#fff1a8"],gravity:4.6,drag:1.1,life:[1,1.7],size:[.42,.68],endScale:.8,opacity:1,spin:8,flutter:0},star:{tex:"star",colors:["#ffe371","#fff1a8","#ffb95a"],gravity:-.4,drag:1.4,life:[.7,1.25],size:[.3,.5],endScale:.25,opacity:1,spin:5,flutter:0,additive:!0},splash:{tex:"bubble",colors:["#c4f5ff","#7adbea","#ffffff","#a4ebf3"],gravity:7,drag:.7,life:[.45,.9],size:[.18,.42],endScale:.65,opacity:.9,spin:1,flutter:0},note:{tex:"note",colors:["#ffe070","#ff7da8","#71e6dd"],gravity:-.7,drag:1,life:[1,1.6],size:[.34,.5],endScale:.85,opacity:.95,spin:1.8,flutter:.7}};class Qv{constructor(e){this.scene=e,this.floorFn=null,this.active=[],this.pool=new Map,this.maps={feather:vh(),glow:cs(),spark:_h(),puff:xh(),star:wh(),cash:bh(),bubble:Mh(),note:Sh()},this.maxActive=260}spawn(e,t,i={}){const s=Jv[e];if(!s)return null;if(this.active.length>=this.maxActive){const f=this.active.shift();this.release(f)}let a=(this.pool.get(e)||[]).pop();if(!a){const f=new is({map:this.maps[s.tex],transparent:!0,depthWrite:!1,blending:s.additive?Wn:es,toneMapped:!1});a=new qs(f),a.userData.fxType=e}const r=a.material;r.color.set(i.color||Vr(s.colors)),r.rotation=Ie(0,Math.PI*2),r.opacity=i.opacity??s.opacity;const l=i.size??Ie(s.size[0],s.size[1]);a.scale.set(l,l,1),a.position.copy(t),a.visible=!0,a.renderOrder=s.additive?8:7,a.parent||this.scene.add(a);const c=i.life??Ie(s.life[0],s.life[1]),u={type:e,cfg:s,sprite:a,vel:i.vel?i.vel.clone():new Gt(Ie(-1,1),Ie(.5,2.2),Ie(-1,1)),gravity:i.gravity??s.gravity,drag:i.drag??s.drag,life:c,maxLife:c,size:l,endScale:i.endScale??s.endScale,baseOpacity:i.opacity??s.opacity,rot:r.rotation,rotV:Ie(-s.spin,s.spin),flutter:i.flutter??s.flutter,phase:Ie(0,10),additive:s.additive,scalePop:i.pop?0:1,finalScale:i.finalScale??1};return this.active.push(u),u}release(e){e.sprite.visible=!1;const t=this.pool.get(e.type)||[];t.push(e.sprite),this.pool.set(e.type,t)}clear(){for(const e of this.active)this.release(e);this.active.length=0}update(e,t,i=null){for(let s=this.active.length-1;s>=0;s--){const o=this.active[s];if(o.life-=e,o.life<=0){this.release(o),this.active.splice(s,1);continue}const a=o.sprite;o.vel.y-=o.gravity*e;const r=1/(1+o.drag*e);if(o.vel.x*=r,o.vel.y*=r,o.vel.z*=r,a.position.addScaledVector(o.vel,e),o.flutter>0&&(a.position.x+=Math.sin(t*5.2+o.phase)*o.flutter*e*.65,a.position.z+=Math.cos(t*4.4+o.phase)*o.flutter*e*.45),this.floorFn){const d=this.floorFn(a.position.x,a.position.z)+.08;a.position.y<d&&(a.position.y=d,o.vel.y=Math.abs(o.vel.y)*.28,o.vel.x*=.55,o.vel.z*=.55,o.rotV*=.6)}const l=1-o.life/o.maxLife;let c=o.size*(1+(o.endScale-1)*l)*o.finalScale;o.scalePop&&(c*=Math.min(1,l*8)),l>.72&&(c*=Math.max(.001,1-(l-.72)/.28)),a.scale.set(c,c,1),o.rot+=o.rotV*e,a.material.rotation=o.rot;const u=Math.min(1,l*10);let f=1;l>.62&&(f=Math.max(0,1-(l-.62)/.38));let h=o.baseOpacity*(o.type==="dust"||o.type==="sand"?f:Math.min(u,f));if(i){const d=a.position.x-i.position.x,g=a.position.y-i.position.y,_=a.position.z-i.position.z,v=Math.sqrt(d*d+g*g+_*_);v<2.6&&(h*=Math.max(0,Math.min(1,(v-.75)/1.85)))}a.material.opacity=h}}burstFeathers(e,t=null,i=17,s=1){for(let o=0;o<i;o++){const a=Ie(0,Math.PI*2),r=Ie(1.8,6.4)*s,l=Vr(["feather","feather","feather","goldFeather"]);this.spawn(l,new Gt(e.x+Ie(-.2,.2),e.y+Ie(.5,2.2),e.z+Ie(-.2,.2)),{color:t&&Math.random()<.55?Vr(t):void 0,vel:new Gt(Math.cos(a)*r,Ie(2.4,7.4)*s,Math.sin(a)*r)})}}burstDust(e,t,i=5,s=2,o=1){for(let a=0;a<i;a++){const r=Ie(0,Math.PI*2),l=Ie(.3,1.8)*s;this.spawn("dust",new Gt(e.x+Ie(-.25,.25),e.y+Ie(.1,.4),e.z+Ie(-.25,.25)),{color:t,vel:new Gt(Math.cos(r)*l,Ie(.35,1.4),Math.sin(r)*l),size:Ie(.35,.72)*o,endScale:Ie(2.2,3.2)})}}burstSand(e,t=5){for(let i=0;i<t;i++){const s=Ie(0,Math.PI*2),o=Ie(.5,2.4);this.spawn("sand",new Gt(e.x+Ie(-.2,.2),e.y+.1,e.z+Ie(-.2,.2)),{vel:new Gt(Math.cos(s)*o,Ie(.8,2.5),Math.sin(s)*o),size:Ie(.3,.62),endScale:2.2})}}burstSparks(e,t=null,i=9,s=1){for(let o=0;o<i;o++){const a=Ie(0,Math.PI*2),r=Ie(1.6,6.5)*s;this.spawn("spark",new Gt(e.x,e.y,e.z),{color:t||void 0,vel:new Gt(Math.cos(a)*r,Ie(1.4,5.8)*s,Math.sin(a)*r),size:Ie(.16,.38)*(.8+s*.3)})}}burstStars(e,t=5,i=null){for(let s=0;s<t;s++){const o=s/t*Math.PI*2+Ie(-.4,.4);this.spawn("star",new Gt(e.x,e.y+.2,e.z),{color:i||void 0,vel:new Gt(Math.cos(o)*Ie(.8,2),Ie(1.2,2.7),Math.sin(o)*Ie(.8,2)),size:Ie(.3,.52)})}}burstCash(e,t=24){for(let i=0;i<t;i++){const s=Ie(0,Math.PI*2),o=Ie(1.2,5.2);this.spawn("cash",new Gt(e.x+Ie(-.3,.3),e.y+Ie(.2,1.4),e.z+Ie(-.3,.3)),{vel:new Gt(Math.cos(s)*o,Ie(3.8,8.8),Math.sin(s)*o),life:Ie(1.1,1.9),size:Ie(.4,.72)})}}burstSplash(e,t=16){for(let i=0;i<t;i++){const s=Ie(0,Math.PI*2),o=Ie(.8,3.6);this.spawn("splash",new Gt(e.x+Ie(-.5,.5),e.y+Ie(.05,.3),e.z+Ie(-.5,.5)),{vel:new Gt(Math.cos(s)*o,Ie(2.4,6.4),Math.sin(s)*o+.8),size:Ie(.16,.45)})}}burstNotes(e,t=3){for(let i=0;i<t;i++)this.spawn("note",new Gt(e.x+Ie(-.4,.4),e.y+.6,e.z+Ie(-.3,.3)),{vel:new Gt(Ie(-1.2,1.2),Ie(1.2,2.2),Ie(-.5,.5)),life:Ie(1,1.5)})}}class e_{constructor(e,t){this.scene=e,this.particles=t,this.items=[]}launch(e,t,i,s={}){if(!e||!e.root.parent)return;t.updateWorldMatrix(!0,!0);const o=new Gt;e.root.getWorldPosition(o);const a=new eo;e.root.getWorldQuaternion(a),this.scene.attach(e.root),o.y+=s.lift??.5,e.root.position.copy(o);const r={rider:e,vel:new Gt(i.x,s.up??Ie(5.4,7.2),i.z),ang:new Gt(Ie(-3.4,3.4),Ie(-2.4,2.4),Ie(-4.4,4.4)),life:s.life??4.3,landed:!1,bounce:0,seed:Math.random()*10,shrinkStarted:!1};return this.items.push(r),r}update(e,t,i){for(let s=this.items.length-1;s>=0;s--){const o=this.items[s];o.life-=e;const a=o.rider.root;o.vel.y-=17.5*e,a.position.addScaledVector(o.vel,e);const r=i(a.position.x,a.position.z)+.55;if(a.position.y<r&&(a.position.y=r,Math.abs(o.vel.y)>2.2?(o.vel.y=Math.abs(o.vel.y)*.3,o.vel.x*=.62,o.vel.z*=.62,o.ang.multiplyScalar(.55),o.landed||(o.landed=!0,this.particles.burstDust(a.position,"#e5d4c0",8,2.6,1.3),this.particles.burstFeathers(a.position,null,5,.7))):(o.vel.set(0,0,0),o.ang.multiplyScalar(.84),a.rotation.z+=Math.sign(a.rotation.z||1)*Math.min(.6,e*2.4))),a.rotation.x+=o.ang.x*e,a.rotation.y+=o.ang.y*e,a.rotation.z+=o.ang.z*e,Da(o.rider,{time:t+o.seed,speed:0,speedNorm:0,pedaling:!1,wreck:!0,cadenceDelta:0,mouthOpen:.8}),o.life<.55){const l=Math.max(.001,o.life/.55);a.scale.setScalar(l)}o.life<=0&&(a.parent&&a.parent.remove(a),this.items.splice(s,1))}}clear(){for(const e of this.items)e.rider.root.parent&&e.rider.root.parent.remove(e.rider.root);this.items.length=0}}const Ln=n=>440*Math.pow(2,(n-69)/12);class t_{constructor(){this.ctx=null,this.started=!1,this.musicVol=.56,this.sfxVol=.82,this.muted=!1,this.paused=!1,this.mode="cruise",this.chaseLevel=0,this.step=0,this.timer=null,this.nextStepTime=0,this.noiseBuffer=null,this.onBeat=null}get available(){return!!this.ctx}get state(){return this.ctx?this.ctx.state:"locked"}async unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;try{this.ctx=new e({latencyHint:"interactive"}),this.buildGraph(),this.buildSiren(),this.started=!0,this.startScheduler()}catch(t){return console.warn("Audio unavailable",t),this.ctx=null,!1}}if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}return this.applyVolumes(),!0}buildGraph(){const e=this.ctx;this.master=e.createGain(),this.master.gain.value=.9,this.compressor=e.createDynamicsCompressor(),this.compressor.threshold.value=-14,this.compressor.knee.value=22,this.compressor.ratio.value=5,this.compressor.attack.value=.006,this.compressor.release.value=.22,this.master.connect(this.compressor),this.compressor.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(this.master),this.sfxGain=e.createGain(),this.sfxGain.gain.value=0,this.sfxGain.connect(this.master),this.delayIn=e.createGain(),this.delay=e.createDelay(1.2),this.delay.delayTime.value=.39,this.delayFb=e.createGain(),this.delayFb.gain.value=.3,this.delayWet=e.createGain(),this.delayWet.gain.value=.3,this.delayIn.connect(this.delay),this.delay.connect(this.delayFb),this.delayFb.connect(this.delay),this.delay.connect(this.delayWet),this.delayWet.connect(this.musicGain);const t=Math.floor(e.sampleRate*2.2),i=e.createBuffer(1,t,e.sampleRate),s=i.getChannelData(0);for(let o=0;o<t;o++)s[o]=Math.random()*2-1;this.noiseBuffer=i,this.applyVolumes()}buildSiren(){const e=this.ctx,t=e.createGain();t.gain.value=0;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=900,i.Q.value=.8,t.connect(i),i.connect(this.sfxGain);const s=e.createOscillator();s.type="triangle",s.frequency.value=720;const o=e.createOscillator();o.type="sine",o.frequency.value=2.4;const a=e.createGain();a.gain.value=165,o.connect(a),a.connect(s.frequency),s.connect(t);const r=e.createOscillator();r.type="sine",r.frequency.value=1440;const l=e.createGain();l.gain.value=.16,r.connect(l),l.connect(t),s.start(),r.start(),o.start(),this.sirenGain=t}applyVolumes(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.muted?0:1,i=this.paused?.24:1;this.musicGain.gain.setTargetAtTime(this.musicVol*t*i*.95,e,.05),this.sfxGain.gain.setTargetAtTime(this.sfxVol*t,e,.03)}setVolumes(e,t){typeof e=="number"&&(this.musicVol=Math.min(1,Math.max(0,e))),typeof t=="number"&&(this.sfxVol=Math.min(1,Math.max(0,t))),this.applyVolumes()}setMuted(e){this.muted=!!e,this.applyVolumes()}setPaused(e){this.paused=!!e,this.applyVolumes()}setChase(e){if(this.chaseLevel=e,!this.ctx||!this.sirenGain)return;const t=this.paused||this.muted?0:Math.min(1,Math.max(0,e))*.045;this.sirenGain.gain.setTargetAtTime(t,this.ctx.currentTime,.18)}setMode(e){e!==this.mode&&(this.mode=e==="heat"?"heat":"cruise",this.ctx&&this.noiseSweep(this.ctx.currentTime,.35,.06,500,4200,1))}startScheduler(){this.timer||(this.nextStepTime=this.ctx.currentTime+.15,this.timer=setInterval(()=>this.scheduler(),25))}scheduler(){const e=this.ctx;if(!(!e||e.state!=="running"))for(this.nextStepTime<e.currentTime-.25&&(this.nextStepTime=e.currentTime+.06);this.nextStepTime<e.currentTime+.16;){this.scheduleStep(this.step,this.nextStepTime);const t=this.mode==="heat"?116:104;this.nextStepTime+=60/t/4,this.step++}}scheduleStep(e,t){const i=[{root:45,notes:[57,60,64,67]},{root:41,notes:[53,57,60,64]},{root:48,notes:[60,64,67,71]},{root:43,notes:[55,59,62,64]}],s=Math.floor(e/16),o=e%16,a=i[s%4],r=this.mode==="heat",l=60/(r?116:104),c=l/4,u=l*4;(r?[0,3,6,8,11,14]:[0,7,8,10]).includes(o)&&this.kick(t,o===0?1:.82),r&&s%4===3&&o>=12&&o<=15&&this.tom(t,[150,120,95,75][o-12]),(o===4||o===12)&&this.clap(t,o===4?.95:.85),r&&(o===7||o===15)&&s%2===1&&this.clap(t,.35),o%2===0&&this.hat(t,r?o%4===0?.85:.55:o%4===0?.7:.4,.036),r&&o%2===1&&this.hat(t,.25,.026),r&&(o===2||o===6||o===10||o===14)&&this.hat(t,.55,.16,!0),!r&&(o===2||o===6||o===10||o===14)&&this.hat(t,.42,.12,!0),this.shaker(t,r?.5:.35,o%4===0);const g=r?[[0,0,1,1],[1,0,.75,.6],[2,12,.75,.75],[3,0,.75,.62],[4,0,.95,.93],[5,0,.75,.6],[6,12,.75,.8],[7,7,.75,.7],[8,0,1,.98],[9,0,.75,.6],[10,12,.75,.78],[11,0,.75,.65],[12,10,.95,.88],[13,7,.75,.68],[14,12,.75,.8],[15,10,.75,.7]]:[[0,0,1.8,1],[2,0,1.4,.72],[3,12,.9,.85],[5,0,1.3,.7],[6,7,.9,.82],[8,0,1.2,.86],[10,10,.9,.78],[11,7,.9,.7],[12,12,1.1,.8],[14,10,.8,.74],[15,7,.8,.68]];for(const[w,x,b,E]of g)w===o&&this.bass(a.root+x,t,c*b*1.6,E*(r?.2:.18),r);if((r?[0,3,6,10,13]:[0,5,10]).includes(o)){const w=o===0?.09:.06;a.notes.forEach((x,b)=>{this.keys(x+0,t+b*.008,u*.42,w,r?1:0)})}o===0&&a.notes.forEach(w=>this.pad(w,t,u*(r?.9:1.02),r?.032:.038,r));const p=[[76,null,79,null,81,null,79,76,null,74,null,72,null,74,76,null],[72,null,76,null,77,null,76,72,null,69,null,72,null,74,76,null],[79,null,76,null,74,null,76,79,null,84,null,83,79,null,76,null],[74,null,71,null,74,76,79,null,77,null,76,null,74,null,71,null]][s%4];if(p[o]!==null&&p[o]!==void 0){const w=p[o];this.pluck(w,t,r?.135:.115,r),r&&o%4===0&&this.pluck(w+12,t+c*.5,.045,!0)}if(r&&s%2===1){const w=[a.notes[1]+12,a.notes[2]+12,a.notes[3]+12,a.notes[2]+12];this.pluck(w[o%4],t,.036,!0)}o===0&&s%4===0&&this.crash(t,.055),o===0&&s%8===4&&this.noiseSweep(t-.25,.32,.04,800,2400,1.5)}kick(e,t=1,i=null){const s=this.ctx,o=s.createOscillator(),a=s.createGain();o.type="sine",o.frequency.setValueAtTime(160,e),o.frequency.exponentialRampToValueAtTime(46,e+.12),a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.8*t,e+.006),a.gain.exponentialRampToValueAtTime(1e-4,e+.3),o.connect(a),a.connect(i||this.musicGain),o.start(e),o.stop(e+.32)}tom(e,t){const i=this.ctx,s=i.createOscillator(),o=i.createGain();s.type="sine",s.frequency.setValueAtTime(t*1.2,e),s.frequency.exponentialRampToValueAtTime(t*.62,e+.15),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.3,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+.22),s.connect(o),o.connect(this.musicGain),s.start(e),s.stop(e+.24)}noise(e,t,i,s,o,a,r=.8,l=null,c=.004){const u=this.ctx,f=u.createBufferSource();f.buffer=this.noiseBuffer,f.loop=!0;const h=u.createBiquadFilter();h.type=s,h.frequency.setValueAtTime(o,e),a&&a!==o&&h.frequency.exponentialRampToValueAtTime(Math.max(30,a),e+t),h.Q.value=r;const d=u.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),e+c),d.gain.exponentialRampToValueAtTime(1e-4,e+t),f.connect(h),h.connect(d),d.connect(l||this.musicGain),f.start(e,Math.random()*1.5),f.stop(e+t+.03)}noiseSweep(e,t,i,s,o,a=1,r=null){this.noise(e,t,i,"bandpass",s,o,a,r||this.sfxGain,.02)}clap(e,t=1){this.noise(e,.16,.22*t,"bandpass",1450,900,.9,this.musicGain,.003),this.noise(e+.012,.12,.13*t,"highpass",2800,1800,.7,this.musicGain,.002);const i=this.ctx,s=i.createOscillator(),o=i.createGain();s.type="triangle",s.frequency.setValueAtTime(210,e),s.frequency.exponentialRampToValueAtTime(150,e+.07),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.14*t,e+.004),o.gain.exponentialRampToValueAtTime(1e-4,e+.09),s.connect(o),o.connect(this.musicGain),s.start(e),s.stop(e+.11)}hat(e,t=.6,i=.04,s=!1){this.noise(e,s?i:Math.min(.06,i+.02),(s?.085:.065)*t,"highpass",7200,9e3,.7,this.musicGain,.002)}shaker(e,t=.4,i=!1){this.noise(e,.045,.028*t*(i?1.25:1),"highpass",4800,6800,.9,this.musicGain,.008)}crash(e,t=.08){this.noise(e,1.1,t,"highpass",3400,5200,.5,this.musicGain,.01)}bass(e,t,i,s=.18,o=!1){const a=this.ctx,r=Ln(e),l=a.createOscillator();l.type="sawtooth",l.frequency.value=r;const c=a.createOscillator();c.type="triangle",c.frequency.value=r/2;const u=a.createGain();u.gain.value=.5;const f=a.createBiquadFilter();f.type="lowpass",f.Q.value=4.5,f.frequency.setValueAtTime(o?900:620,t),f.frequency.exponentialRampToValueAtTime(170,t+Math.max(.09,i*.8));const h=a.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(s,t+.012),h.gain.setValueAtTime(s*.72,t+Math.min(.11,i*.4)),h.gain.exponentialRampToValueAtTime(1e-4,t+i),l.connect(f),c.connect(u),u.connect(f),f.connect(h),h.connect(this.musicGain),l.start(t),c.start(t),l.stop(t+i+.03),c.stop(t+i+.03)}keys(e,t,i,s=.06,o=0){const a=this.ctx,r=Ln(e),l=a.createBiquadFilter();l.type="lowpass",l.frequency.value=1350+o*1700,l.Q.value=.6;const c=a.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(s,t+.014),c.gain.exponentialRampToValueAtTime(s*.36,t+Math.min(i*.6,.34)),c.gain.exponentialRampToValueAtTime(1e-4,t+i);const u=a.createOscillator();u.type="triangle",u.frequency.value=r,u.detune.value=-4;const f=a.createOscillator();f.type="sine",f.frequency.value=r*2.001;const h=a.createGain();h.gain.value=.16,u.connect(l),f.connect(h),h.connect(l),l.connect(c),c.connect(this.musicGain),u.start(t),f.start(t),u.stop(t+i+.04),f.stop(t+i+.04)}pad(e,t,i,s=.035,o=!1){const a=this.ctx,r=Ln(e),l=a.createBiquadFilter();l.type="lowpass",l.frequency.value=o?1200:880,l.Q.value=.4;const c=a.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(s,t+.55),c.gain.setValueAtTime(s,t+i*.72),c.gain.linearRampToValueAtTime(1e-4,t+i+.5);const u=a.createOscillator();u.type="sawtooth",u.frequency.value=r,u.detune.value=-7;const f=a.createOscillator();f.type="sawtooth",f.frequency.value=r,f.detune.value=8,u.connect(l),f.connect(l),l.connect(c),c.connect(this.musicGain),u.start(t),f.start(t),u.stop(t+i+.55),f.stop(t+i+.55)}pluck(e,t,i=.1,s=!1){const o=this.ctx,a=Ln(e),r=o.createOscillator();r.type="sine",r.frequency.value=a;const l=o.createOscillator();l.type="sine",l.frequency.value=a*2;const c=o.createGain();c.gain.setValueAtTime(a*1.3,t),c.gain.exponentialRampToValueAtTime(a*.1,t+.16),l.connect(c),c.connect(r.frequency);const u=o.createGain(),f=s?.42:.58;u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(i,t+.006),u.gain.exponentialRampToValueAtTime(1e-4,t+f),r.connect(u),u.connect(this.musicGain),u.connect(this.delayIn),r.start(t),l.start(t),r.stop(t+f+.04),l.stop(t+f+.04)}tone({f0:e,f1:t=e,dur:i=.2,type:s="sine",gain:o=.15,bus:a=null,attack:r=.006,curve:l="exp"}){const c=this.ctx,u=c.currentTime,f=c.createOscillator(),h=c.createGain();f.type=s,f.frequency.setValueAtTime(e,u),t!==e&&f.frequency.exponentialRampToValueAtTime(Math.max(20,t),u+i),h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),u+r),l==="exp"?h.gain.exponentialRampToValueAtTime(1e-4,u+i):h.gain.linearRampToValueAtTime(1e-4,u+i),f.connect(h),h.connect(a||this.sfxGain),f.start(u),f.stop(u+i+.03)}bell(){if(!this.ctx)return;const e=this.ctx.currentTime;for(const t of[0,.14])for(const[i,s]of[[1980,.11],[2660,.055],[1300,.045]])this.toneAt(i,e+t,.45,"sine",s)}toneAt(e,t,i,s,o,a=null){const r=this.ctx,l=r.createOscillator(),c=r.createGain();l.type=s,l.frequency.setValueAtTime(e,t),a&&l.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+i),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),t+.004),c.gain.exponentialRampToValueAtTime(1e-4,t+i),l.connect(c),c.connect(this.sfxGain),l.start(t),l.stop(t+i+.03)}squawk(e=1,t=.28,i=.085){if(!this.ctx)return;const s=this.ctx,o=s.currentTime,a=s.createGain();a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.02),a.gain.setValueAtTime(i,o+t*.55),a.gain.exponentialRampToValueAtTime(1e-4,o+t);const r=s.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(980*e,o),r.frequency.exponentialRampToValueAtTime(1650*e,o+t*.35),r.frequency.exponentialRampToValueAtTime(820*e,o+t),r.Q.value=2.6;const l=s.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(310*e,o),l.frequency.exponentialRampToValueAtTime(590*e,o+t*.25),l.frequency.exponentialRampToValueAtTime(270*e,o+t);const c=s.createOscillator();c.type="square",c.frequency.setValueAtTime(460*e,o),c.frequency.exponentialRampToValueAtTime(760*e,o+t*.25),c.frequency.exponentialRampToValueAtTime(370*e,o+t);const u=s.createGain();u.gain.value=.32,l.connect(r),c.connect(u),u.connect(r),r.connect(a),a.connect(this.sfxGain),l.start(o),c.start(o),l.stop(o+t+.03),c.stop(o+t+.03)}whoosh(e=.5,t=.28){if(!this.ctx)return;const i=this.ctx.currentTime;this.noise(i,t,.08*e+.025,"bandpass",420,2400,1.3,this.sfxGain,.03)}sfx(e,t={}){if(!this.ctx||this.ctx.state!=="running")return;const i=this.ctx.currentTime;switch(e){case"bell":this.bell();break;case"ui":this.tone({f0:640,f1:500,dur:.07,type:"triangle",gain:.055});break;case"uiBig":this.tone({f0:520,f1:760,dur:.12,type:"triangle",gain:.08}),this.toneAt(1040,i+.07,.16,"sine",.05);break;case"whoosh":this.whoosh(t.strength??.7,t.dur??.28);break;case"snatch":this.whoosh(1,.3),this.squawk(1.05,.32,.095),this.bell(),[79,84,88,91].forEach((s,o)=>this.toneAt(Ln(s),i+.09+o*.055,.22,"triangle",.075));break;case"kickHit":this.tone({f0:150,f1:48,dur:.2,type:"sine",gain:.32}),this.noise(i,.13,.2,"bandpass",1e3,500,.9,this.sfxGain,.003),this.squawk(.82,.38,.11),this.noise(i+.05,.5,.06,"highpass",3800,6e3,.7,this.sfxGain,.01);break;case"kickAir":this.whoosh(.45,.22),this.tone({f0:280,f1:120,dur:.12,type:"triangle",gain:.04});break;case"crash":this.tone({f0:125,f1:42,dur:.26,type:"sine",gain:.3*(t.strength??1)}),this.noise(i,.34,.16*(t.strength??1),"lowpass",1800,380,.8,this.sfxGain,.003),this.toneAt(920,i+.015,.35,"triangle",.065,520);break;case"boost":this.tone({f0:180,f1:880,dur:.38,type:"sawtooth",gain:.065}),this.noise(i,.5,.12,"bandpass",600,3600,1.1,this.sfxGain,.05),this.tone({f0:120,f1:260,dur:.36,type:"square",gain:.035});break;case"boostEnd":this.tone({f0:520,f1:170,dur:.3,type:"triangle",gain:.04});break;case"cash":this.toneAt(1976,i,.6,"sine",.11),this.toneAt(2637,i+.03,.55,"sine",.07),this.toneAt(1319,i+.14,.45,"triangle",.085),this.noise(i+.04,.28,.055,"highpass",5200,7800,.8,this.sfxGain,.006),[76,81,84,88].forEach((s,o)=>this.toneAt(Ln(s),i+.18+o*.065,.36,"triangle",.075)),this.squawk(1.35,.22,.04);break;case"squawk":this.squawk(t.pitch??1,t.dur??.28,t.gain??.08);break;case"honk":this.squawk(.72,.42,.12),this.tone({f0:220,f1:196,dur:.34,type:"sawtooth",gain:.06});break;case"splash":this.noise(i,.55,.17,"lowpass",1900,280,.9,this.sfxGain,.006);for(let s=0;s<4;s++)this.toneAt(420+s*180,i+s*.055,.14,"sine",.045,780-s*70);break;case"busted":[55,54,53,52].forEach((s,o)=>{const a=i+o*.21,r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(Ln(s),a),r.frequency.setValueAtTime(Ln(s-1),a+.14);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=1100,l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.085,a+.02),l.gain.exponentialRampToValueAtTime(1e-4,a+.3),r.connect(c),c.connect(l),l.connect(this.sfxGain),r.start(a),r.stop(a+.32)}),this.noise(i+.78,.3,.14,"bandpass",900,640,.8,this.sfxGain,.002);break;case"evade":[64,67,71,76].forEach((s,o)=>this.toneAt(Ln(s),i+o*.075,.34,"triangle",.085)),this.noise(i,.18,.05,"bandpass",1300,2400,.9,this.sfxGain,.02);break;case"best":[72,76,79,84,88,91].forEach((s,o)=>this.toneAt(Ln(s),i+o*.085,.48,"triangle",.085)),this.bell();break;case"start":this.bell(),this.whoosh(.7,.38),[60,64,67,72].forEach((s,o)=>this.toneAt(Ln(s),i+.04+o*.06,.4,"triangle",.06));break;case"level":[72,76,79,84].forEach((s,o)=>this.toneAt(Ln(s),i+o*.08,.45,"triangle",.075));break}}}const Bh=n=>document.getElementById(n),z={};["app","game-canvas","speedlines","vignette","grain","hud","titleScreen","titleStart","titleStartHint","titleStartLabel","titleHow","titleHowPanel","titleHowClose","titleSound","titleSoundLabel","titleRank","titleBanked","titleBest","titleLifted","brandCard","heatStars","heatStatus","evadeFill","objectiveCard","objIcon","objEyebrow","objTitle","objSub","bankValue","bestValue","bankRank","pauseBtn","goalFill","goalLabel","worldTags","toasts","introCard","introKicker","introTitle","introSub","bustWarning","bustFill","rideCard","rideKicker","rideName","ridePill","boostRow","boostKey","boostBar","boostPct","radioChip","radioEq","radioStation","radioTrack","radioHint","promptDock","mapCard","minimap","speedValue","touchControls","touchKick","touchSnatch","pauseScreen","bustedScreen","resumeX","pauseBank","pauseBest","pauseLifted","pauseKicks","pauseRank","musicSlider","musicOut","sfxSlider","sfxOut","muteToggle","touchToggle","pauseRadioTitle","pauseRadioSub","resumeBtn","restartBtn","bustedCase","bustedQuip","bustedBank","bustedBestFlag","bustedImpounded","bustedImpoundedName","bustedLifted","bustedBest","bustedDistance","bustedKicks","bustedRank","againBtn","fadeCurtain","loadingScreen","loadingCopy"].forEach(n=>{z[n]=Bh(n)});z.mapNorth=document.querySelector(".map-north");z.pauseCard=document.querySelector(".pause-card");z.pauseRadioSub=Bh("pauseRadioSub");const gn=Math.PI,At=O,en=Hd.clamp,Va=new URLSearchParams(window.location.search),zh=Va.get("quality")==="low",Oo=zh||(()=>{try{return(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=3}catch{return!1}})(),Ol=12,Ua=15e3,Gh="pelican-vice-save-v1",Mn={x:-24.2,z:-21.8,yaw:.2,lookBias:-.34,camX:-25.3,camY:2.4,camZ:-14.4,lookX:-26.35,lookY:2.8,lookZ:-22.5},su=new At,ou=new At,wo=new At,ka=new At,pt=n=>`$${Math.round(n).toLocaleString("en-US")}`,Vh=[];for(let n=0;n<Ol;n++){const e=document.createElement("i");e.className="boost-seg",z.boostBar.appendChild(e),Vh.push(e)}const Ds={};document.querySelectorAll("[data-ride-stat]").forEach(n=>{Ds[n.dataset.rideStat]=n});const au=[{min:0,name:"SUNBURNT ROOKIE",blurb:"Everyone starts with sand in their feathers."},{min:1500,name:"BOARDWALK BANDIT",blurb:"The hot-dog carts know your name now."},{min:4e3,name:"CURB-SIDE MENACE",blurb:"Parents cross the street when they see you."},{min:8e3,name:"PELICAN OF INTEREST",blurb:"The mayor has mentioned you twice. Unprompted."},{min:15e3,name:"COAST KING",blurb:"Big Tuna framed your beak. You’ve made it."},{min:28e3,name:"VICE BAY LEGEND",blurb:"They’ll tell exaggerated stories about this shift forever."}];function $s(n){let e=au[0];for(const t of au)n>=t.min&&(e=t);return e}const bo=["The patrol found your beak on camera. Honestly, it’s very photogenic.","Your getaway had a flat tire. And no tires. You were riding a bicycle.","Big Tuna does not accept collect calls from jail. He barely accepts cash.","Witnesses describe the suspect as “tall, white, and extremely beak-forward.”","Officer Plume says you “pedalled like a maniac and squawked like a goose.”","You can’t outrun a police bicycle by riding directly into a wall. We checked.","The cuffs barely fit around the wings. They made it work with zip ties.","Somewhere, a pelican you kicked is laughing. He’s also pressing charges."],Hr=["PULL OVER, HOTSHOT!","BAY PATROL! KICK IT DOWN!","YOU’RE BUSTED, BEAKMAN!","STOP THAT BICYCLE!","WE HAVE YOUR PLATE NUMBER!"];function n_(){try{const n=localStorage.getItem(Gh);if(!n)return{};const e=JSON.parse(n);return e&&typeof e=="object"?e:{}}catch{return{}}}const Hh=n_(),Fl={bestShift:0,totalBanked:0,bikesLifted:0,kicks:0,bestBike:0,bestWanted:0,runs:0},To=Object.assign({},Fl,Hh.career||{});for(const n of Object.keys(Fl))(typeof To[n]!="number"||!Number.isFinite(To[n])||To[n]<0)&&(To[n]=Fl[n]);const i_={music:.56,sfx:.82,muted:!1,touchMode:"auto"},ei=Object.assign({},i_,Hh.settings||{});["auto","on","off"].includes(ei.touchMode)||(ei.touchMode="auto");ei.music=en(Number(ei.music)||0,0,1);ei.sfx=en(Number(ei.sfx)||0,0,1);const De=new t_;De.musicVol=ei.music;De.sfxVol=ei.sfx;De.muted=!!ei.muted;const m={ready:!1,mode:"loading",touch:!1,time:0,lastNow:0,viewW:window.innerWidth,viewH:window.innerHeight,career:To,settings:ei,player:null,rivals:[],patrols:[],wanted:0,wantedPeak:0,spotted:!1,evadeTimer:0,evadeNeed:3.8,bustMeter:0,bustCop:null,targetSnatch:null,targetKick:null,fenceDist:999,fenceIn:!1,fenceNear:!1,fenceCooldown:0,fenceNagCooldown:0,fenceBarkText:"",fenceBarkTimer:0,hot:!1,hotBikeId:null,hotName:"",hotValue:0,shiftBank:0,shiftLifted:0,shiftKicks:0,shiftDistance:0,shiftDeliveries:0,shiftEscapes:0,shiftBestDelivered:0,shiftNumber:0,shiftFinalized:!0,shiftStartBest:0,newBestFlag:!1,camYaw:yn.yaw,camPos:new At,camLook:new At,camSnap:!0,orbitAngle:0,shake:0,hitStop:0,slowmo:0,kickToastCooldown:0,hintsTimer:10,wallNag:0,snatchNag:0,boostEmptyNag:0,sirenLevel:-1,introTimer:null,toasts:[],promptsSig:"__init__",objectiveSig:"__init__",fade:!1,restarting:!1,orbitBase:0,bustedInfo:null,ui:{speed:-1,boostCount:-1,boostPct:-1,bank:-1,best:-1,rank:"",heat:-1,heatStatus:"",evade:-1,goal:-1,goalLabel:"",bust:-1,bustShow:null,rideKey:"",radioState:"",radioTrack:""},lastKickToastAt:-10,perf:{acc:0,frames:0,adjusted:!1},loadingDone:!1,audioFreshUntil:0,welcomeTimer:null};let Tn,Xe,Bt,Nt,xt,Ks,wc,Wh,Jt,Gn,Dn=null,Bs=null,Po=!1;function Ii(){try{localStorage.setItem(Gh,JSON.stringify({career:m.career,settings:m.settings}))}catch{}}function s_(){if(Tn=new n2,Xe=new Sn(58,window.innerWidth/window.innerHeight,.1,1500),Bt=new t2({canvas:z["game-canvas"],antialias:!0,powerPreference:"high-performance",stencil:!1}),Bt.outputColorSpace=vn,Bt.toneMapping=Xl,Bt.toneMappingExposure=1.04,Bt.shadowMap.enabled=!Oo,Bt.shadowMap.type=pu,Bt.setClearColor("#7ecbe7",1),Po=!Oo&&!m.touch,Po)try{const n=new Nn(1,1,{type:Jn,samples:4});Dn=new L2(Bt,n),Dn.addPass(new I2(Tn,Xe)),Bs=new Zs(new ge(window.innerWidth,window.innerHeight),.27,.56,.82),Dn.addPass(Bs),Dn.addPass(new U2)}catch(n){console.warn("Bloom unavailable, using direct rendering.",n),Dn=null,Bs=null,Po=!1}Lo()}function Xh(){if(!Dn)return;const n=Bt.getPixelRatio();Dn.setPixelRatio(n),Dn.setSize(m.viewW,m.viewH),Bs&&Bs.setSize(Math.max(64,Math.floor(m.viewW*n*.5)),Math.max(64,Math.floor(m.viewH*n*.5)))}function ru(){Dn?Dn.render():Bt.render(Tn,Xe)}function Lo(){if(!Bt||!Xe)return;const n=Math.max(320,window.innerWidth),e=Math.max(320,window.innerHeight);m.viewW=n,m.viewH=e;const t=m.touch?1.75:2;Bt.setPixelRatio(Oo?1:Math.min(window.devicePixelRatio||1,t)),Bt.setSize(n,e,!1),Xe.aspect=n/e,Xe.updateProjectionMatrix(),z["game-canvas"].style.width=`${n}px`,z["game-canvas"].style.height=`${e}px`,Xh()}function o_(){const n=(navigator.hardwareConcurrency||4)>=6,e=zh?512:m.touch||!n?1024:2048;Nt=jv(Tn,{shadowSize:e,noShadows:Oo,lowQuality:Oo}),xt=new Qv(Tn),xt.floorFn=Nt.groundHeight,Ks=new e_(Tn,xt),wc=B2(),Wh=z2(),a_(),r_(),m.rivals=K2.map((s,o)=>l_(s,o)),m.patrols=j2.map((s,o)=>u_(s,o)),z_();const t={meshes:0,instanced:0,groups:0,materials:0,cast:0},i=new Set;Tn.traverse(s=>{s.isMesh?(t.meshes++,s.isInstancedMesh&&t.instanced++,s.castShadow&&t.cast++,s.material&&i.add(s.material.uuid)):s.isGroup&&t.groups++}),t.materials=i.size,m.sceneCounts=t}function a_(){Jt=new Y(new $e(1.46,.085,8,40),new je({color:"#ffe178",transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1})),Jt.rotation.x=gn/2,Jt.visible=!1,Jt.renderOrder=4,Tn.add(Jt);const n=new Y(new $e(1.76,.03,6,40),new je({color:"#fff3d0",transparent:!0,opacity:.7,depthWrite:!1,toneMapped:!1}));Jt.add(n),Jt.userData.outer=n,Gn=new Y(new pn(.28,.56,4),new je({color:"#ffe178",toneMapped:!1})),Gn.rotation.z=gn,Gn.rotation.y=gn/4,Gn.visible=!1,Tn.add(Gn)}function r_(){const n=new Ae;n.rotation.order="YXZ",Tn.add(n),m.player={root:n,yaw:yn.yaw,speed:0,steer:0,roll:0,boost:100,boosting:!1,bikeId:"sunny",bike:null,rider:null,riders:[],cadence:0,cadenceDelta:0,pedaling:!1,kickTime:0,kickDur:.42,kickSide:1,kickCooldown:0,hitCooldown:0,shoreCooldown:0,boundaryCooldown:0,boostTrailAcc:0,dustAcc:0,mouthT:0,surface:"road",groundY:0,hasMoved:!1,lastInp:null}}function bc(n,e={}){const t=m.player,i=jt[n];if(!i)return;t.bike&&t.root.remove(t.bike.group),t.rider&&t.root.remove(t.rider.root);const s=_c(i);t.root.add(s.group);const o=xc("duke",s.cfg.seats[0],{lookBias:-.66,seed:1.4});t.root.add(o.root),o.cadenceAngle=t.cadence,t.bike=s,t.rider=o,t.riders=[o],t.bikeId=n,Cc(!e.silent)}function l_(n,e){const t=new Ae;return t.rotation.order="YXZ",Tn.add(t),{id:n.id,def:n,root:t,bike:null,riders:[],route:wc[n.route],routeIndex:0,yaw:0,speed:0,cadence:0,cadenceDelta:0,state:"wrecked",respawnTimer:0,looseTimer:0,barkText:"",barkTimer:0,barkIdx:0,seed:e*1.37+.5,tag:null}}function Yh(n){n.bike&&n.bike.group.parent&&n.bike.group.parent.remove(n.bike.group);for(const e of n.riders)e.root.parent===n.root&&n.root.remove(e.root);n.bike=_c(jt[n.def.bike]),n.root.add(n.bike.group),n.riders=n.def.chars.map((e,t)=>xc(e,n.bike.cfg.seats[t]||n.bike.cfg.seats[0],{seed:2.2+t*1.6+n.id.length*.31,lookBias:-.13})),n.riders.forEach(e=>{n.root.add(e.root),e.root.visible=!0,e.cadenceAngle=n.cadence+(e.seat.phase||0)}),n.root.visible=!0}function c_(n){n.cadence=0,n.cadenceDelta=0,Yh(n);const e=n.def.spawn,t=Ka(n.route,e.x,e.z,e.dirX,e.dirZ,16),i=n.route[t];n.root.position.set(i[0],Ht(i[0],i[1]),i[1]),n.routeIndex=(t+1)%n.route.length;const s=n.route[n.routeIndex];n.yaw=zo(i[0],i[1],s[0],s[1]),n.speed=n.def.speed*.82,n.state="riding",n.respawnTimer=0,n.looseTimer=0,n.barkText="",n.barkTimer=0,n.root.rotation.set(0,n.yaw,0),n.riders.forEach(o=>o.cadenceAngle=0)}function f_(n){let e=n.routeIndex;const t=m.player.root.position.x,i=m.player.root.position.z;for(let a=0;a<16;a++){e=(e+5+Math.floor(Math.random()*6))%n.route.length;const r=n.route[e];if(Math.hypot(r[0]-t,r[1]-i)>42)break}n.cadence=0,n.cadenceDelta=0,n.routeIndex=e,Yh(n);const s=n.route[e];n.root.position.set(s[0],Ht(s[0],s[1]),s[1]),n.routeIndex=(e+1)%n.route.length;const o=n.route[n.routeIndex];n.yaw=zo(s[0],s[1],o[0],o[1]),n.speed=n.def.speed*.9,n.state="riding",n.respawnTimer=0,n.looseTimer=0,n.root.rotation.set(0,n.yaw,0),n.riders.forEach(a=>a.cadenceAngle=0),xt.burstDust(n.root.position,"#f8ecd7",6,1.6,.8),xt.burstStars(new At(s[0],n.root.position.y+2.4,s[1]),3,"#ffe078")}function qh(n){const e=n.def.barks,t=e[n.barkIdx%e.length];return n.barkIdx++,t}function Zh(n,e,t=2.2){n.barkText=e,n.barkTimer=t}function u_(n,e){const t=new Ae;return t.rotation.order="YXZ",Tn.add(t),{id:n.id,def:n,root:t,bike:null,rider:null,route:wc[n.route],routeIndex:0,yaw:0,speed:0,cadence:0,cadenceDelta:0,state:"patrol",path:[],pathIndex:0,pathTimer:0,radioTimer:0,searchTimer:0,stunTimer:0,losLost:0,sees:!1,distToPlayer:999,lastSeen:new At,barkText:"",barkTimer:0,barkIdx:0,seed:e*1.93+2.7,skill:e*.22,turnInput:0,tag:null}}function h_(n){n.bike&&n.bike.group.parent&&n.bike.group.parent.remove(n.bike.group),n.rider&&n.rider.root.parent===n.root&&n.root.remove(n.rider.root),n.bike=_c(jt.patrol),n.root.add(n.bike.group),n.rider=xc("patrol",n.bike.cfg.seats[0],{seed:4.4+n.id.length,lookBias:-.15}),n.root.add(n.rider.root),n.rider.root.visible=!0,n.rider.cadenceAngle=n.cadence,n.root.visible=!0}function d_(n){n.cadence=0,n.cadenceDelta=0,h_(n);const e=n.def.spawn,t=Ka(n.route,e.x,e.z,e.dirX,e.dirZ,16),i=n.route[t];n.root.position.set(i[0],Ht(i[0],i[1]),i[1]),n.routeIndex=(t+1)%n.route.length;const s=n.route[n.routeIndex];n.yaw=zo(i[0],i[1],s[0],s[1]),n.speed=5,n.state="patrol",n.path=[],n.pathIndex=0,n.pathTimer=0,n.radioTimer=0,n.searchTimer=0,n.stunTimer=0,n.losLost=0,n.sees=!1,n.distToPlayer=999,n.barkText="",n.barkTimer=0,n.turnInput=0,n.root.rotation.set(0,n.yaw,0),n.rider.cadenceAngle=0}function Ha(n,e,t=2.1){n.barkText=e,n.barkTimer=t}function $h(n){const e=Hr[(n.barkIdx+Math.floor(Math.random()*Hr.length))%Hr.length];return n.barkIdx++,e}const _n={keys:new Set,touch:{left:!1,right:!1,gas:!1,brake:!1,boost:!1},activePointers:new Map},p_=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyE","KeyF","KeyP","Escape","KeyR","Enter"]);function yc(){for(const n of Object.keys(_n.touch))_n.touch[n]=!1;_n.activePointers.clear(),document.querySelectorAll("#touchControls .tbtn").forEach(n=>{n.classList.remove("active"),n._pid!==void 0&&(n._pid=null)})}function Wt(){const n=!De.available||De.state!=="running";n&&(m.audioFreshUntil=performance.now()+900),De.unlock().then(()=>{n&&js(),_i()})}function m_(n){if(!m.ready)return;const e=m.mode==="title"&&n.target&&typeof n.target.closest=="function"&&n.target.closest("button");if(p_.has(n.code)&&!(e&&(n.code==="Enter"||n.code==="Space"))&&n.preventDefault(),n.repeat)return["KeyP","Escape","KeyE","KeyF","KeyR","Enter"].includes(n.code),void 0;if(Wt(),m.mode==="title"&&z.titleScreen.classList.contains("open")){if(z.titleHowPanel.classList.contains("open")){if(n.code==="Escape"){n.preventDefault(),Fo();return}if(e)return;(n.code==="Enter"||n.code==="Space")&&Fo();return}if(e)return;(n.code==="Enter"||n.code==="Space"||n.code==="KeyR")&&Ec();return}if(n.code==="KeyP"||n.code==="Escape"){(m.mode==="playing"||m.mode==="paused")&&Us();return}if(m.mode==="busted"){(n.code==="KeyR"||n.code==="Enter")&&Gl();return}if(m.mode==="paused"){n.code==="Enter"&&Us();return}if(m.mode==="playing"){if(n.code==="KeyE"){Mc();return}if(n.code==="KeyF"){Sc();return}_n.keys.add(n.code)}}function g_(n){_n.keys.delete(n.code)}function v_(){const n=_n.keys,e=_n.touch;return{gas:n.has("KeyW")||n.has("ArrowUp")||e.gas,brake:n.has("KeyS")||n.has("ArrowDown")||e.brake,left:n.has("KeyA")||n.has("ArrowLeft")||e.left,right:n.has("KeyD")||n.has("ArrowRight")||e.right,boost:n.has("Space")||n.has("ShiftLeft")||n.has("ShiftRight")||e.boost}}function __(){const n=m.player;if(m.mode!=="playing"){m.targetSnatch=null,m.targetKick=null;return}const e=Yn(n.yaw),t=ss(n.yaw),i=n.root.position.x,s=n.root.position.z;let o=null,a=1/0,r=null,l=1/0;for(const c of m.rivals){if(c.state!=="riding"&&c.state!=="loose")continue;const u=c.root.position.x-i,f=c.root.position.z-s,h=Math.hypot(u,f);if(h>8.2)continue;const d=u*e.x+f*e.z,g=u*t.x+f*t.z;if(h<5.65&&d>-2.9&&d<7.2&&Math.abs(g)<5.4){const _=h+Math.abs(d-.8)*.25+(c.state==="loose"?0:.18);_<a&&(a=_,o={kind:"rival",actor:c,loose:c.state==="loose"})}if(c.state==="riding"&&h<4.9&&d>-1.8&&Math.abs(g)<4.4){const _=h+Math.abs(d-.3)*.2;_<l&&(l=_,r={kind:"rival",actor:c})}}for(const c of m.patrols){if(c.state==="stunned")continue;const u=c.root.position.x-i,f=c.root.position.z-s,h=Math.hypot(u,f);if(h<4.85){const d=u*e.x+f*e.z,g=u*t.x+f*t.z;if(d>-1.8&&Math.abs(g)<4.4){const _=h+Math.abs(d-.3)*.2;_<l&&(l=_,r={kind:"patrol",actor:c})}}}m.targetSnatch=o,m.targetKick=r}function Mc(){if(!m.ready||m.mode!=="playing"||m.fade||m.restarting)return;Wt();const n=m.targetSnatch,e=m.player;if(!n){m.snatchNag<=0&&(fn({eyebrow:"CLOSE, BUT NO BEAK",title:"Pull alongside first",sub:"Ride within a bike’s length of a pelican, then tap E again.",tone:"cool",mark:"E"}),m.snatchNag=4),De.sfx("ui");return}const t=n.actor,i=jt[t.def.bike],s=new At(t.root.position.x,t.root.position.y+2.2,t.root.position.z),o=Yn(t.yaw),a=ss(t.yaw);if(!n.loose){Zh(t,qh(t),2.3);const c=Math.random()<.5?-1:1;t.riders.forEach((u,f)=>{const h=(f===0?c:-c)*(2.9+f*.8);Ks.launch(u,t.root,{x:o.x*(t.speed*.32+1.9)+a.x*h,z:o.z*(t.speed*.32+1.9)+a.z*h},{up:6.3+f*.7,lift:.7,life:4.7+f*.25})}),xt.burstFeathers(s,null,23,1.06)}t.state="wrecked",t.respawnTimer=10.5+Math.random()*3.5,t.root.visible=!1,xt.burstStars(s,4,"#ffe078"),xt.burstSparks(s,"#ffe078",8,1);const r=m.hot?{name:m.hotName,value:m.hotValue}:null;m.hot=!0,m.hotBikeId=t.def.bike,m.hotName=i.name,m.hotValue=i.value,m.shiftLifted++,bc(t.def.bike),e.speed=Math.max(e.speed*.93,Math.min(i.stats.maxSpeed*.62,Math.max(e.speed*.9,t.speed||0)+2.2)),e.mouthT=.6,e.kickTime=0,e.steer*=.4,m.slowmo=Math.max(m.slowmo,.2),m.hitStop=Math.max(m.hitStop,.065),m.shake=Math.max(m.shake,.48),De.sfx("snatch"),(i.tier==="gold"||i.tier==="premium")&&xt.burstCash(new At(s.x,s.y+.6,s.z),16);let l="Now shake the patrol, then fence it at Big Tuna’s for cash.";r&&(r.value>i.value?l=`Ditched ${r.name} (${pt(r.value)}) for a cheaper ride. Bold.`:r.value===i.value?l=`Ditched ${r.name} for a sideways move. Honk if you’re thriving.`:l=`Ditched ${r.name} (${pt(r.value)}). Now THAT’s a haul.`),fn({eyebrow:r?"RIDE SWAPPED!":"BIKE LIFTED!",title:`${i.name} · ${pt(i.value)}`,sub:l,tone:i.tier==="gold"?"gold":"good",mark:"$",hero:i.tier==="gold"||i.tier==="premium"}),jh(1,"theft"),De.sfx("whoosh",{strength:.8,dur:.25}),m.targetSnatch=null,m.targetKick=null}function Sc(){if(!m.ready||m.mode!=="playing"||m.fade||m.restarting)return;Wt();const n=m.player;if(n.kickCooldown>0)return;n.kickCooldown=.62,n.kickTime=.001,n.kickDur=.42;const e=m.targetKick;if(!e){n.kickSide=1,De.sfx("kickAir");return}const t=e.actor;Yn(n.yaw);const i=ss(n.yaw),s=t.root.position.x-n.root.position.x,o=t.root.position.z-n.root.position.z,a=s*i.x+o*i.z;n.kickSide=a>0?-1:1,m.shiftKicks++,m.slowmo=Math.max(m.slowmo,.1),m.hitStop=Math.max(m.hitStop,.055),m.shake=Math.max(m.shake,.58),n.mouthT=.4;const r=new At(t.root.position.x,t.root.position.y+3.25,t.root.position.z);if(xt.burstStars(r,4,"#ffe078"),e.kind==="rival"){const l=t,c=Yn(l.yaw),u=ss(l.yaw);if(Zh(l,qh(l),2.3),l.state==="riding"){l.state="loose",l.looseTimer=12,l.speed=Math.max(1.3,l.speed*.78),l.looseSpeed=l.speed;const f=Math.random()<.5?-1:1;l.riders.forEach((h,d)=>{const g=(d===0?f:-f)*(3.4+d*.8);Ks.launch(h,l.root,{x:c.x*(l.speed*.42+2.4)+u.x*g,z:c.z*(l.speed*.42+2.4)+u.z*g},{up:6.6+d*.7,lift:.75,life:4.8+d*.2})}),xt.burstFeathers(new At(l.root.position.x,l.root.position.y+2.4,l.root.position.z),null,26,1.12),xt.burstDust(l.root.position,"#f3e4ca",5,1.8,.85)}n.boost=Math.min(100,n.boost+32),De.sfx("kickHit"),m.time-m.lastKickToastAt>1.8&&(m.lastKickToastAt=m.time,fn({eyebrow:"TAIL KICK! · +32 BOOST",title:"Rider down, ride up for grabs",sub:"The bike’s still rolling. Tap E beside it to grab your prize.",tone:"good",mark:"↯"}))}else if(e.kind==="patrol"){const l=t;l.state="stunned",l.stunTimer=2.9,l.sees=!1,l.speed=0,l.path=[],l.pathIndex=0,l.barkText="OW! MY BEAK! I’M TELLING!",l.barkTimer=2.7,xt.burstFeathers(new At(l.root.position.x,l.root.position.y+2.3,l.root.position.z),null,12,.85),n.boost=Math.min(100,n.boost+20),De.sfx("kickHit"),m.wanted===0?jh(1,"assault"):(m.evadeTimer=0,Tc()),fn({eyebrow:"PATROL PROBLEM · +20 BOOST",title:"Officer down — briefly",sub:"They’ll remember that. Use the head start.",tone:"danger",mark:"!"})}m.targetKick=null,m.targetSnatch=null}function Ma(n,e){const t=m.player;t.speed*=-.12,m.shake=Math.max(m.shake,.28),t.boundaryCooldown<=0&&(t.boundaryCooldown=4,De.sfx("kickAir"),fn({eyebrow:"EDGE OF THE MAP",title:"That’s as far as the coast goes",sub:"Even Vice Bay has a planning department.",tone:"cool",mark:"↺"}))}function x_(n){const e=m.player,t=jt[e.bikeId].stats,i=v_();e.lastInp=i,e.kickCooldown=Math.max(0,e.kickCooldown-n),e.hitCooldown=Math.max(0,e.hitCooldown-n),e.shoreCooldown=Math.max(0,e.shoreCooldown-n),e.boundaryCooldown=Math.max(0,e.boundaryCooldown-n),m.wallNag=Math.max(0,m.wallNag-n),m.snatchNag=Math.max(0,m.snatchNag-n),m.boostEmptyNag=Math.max(0,m.boostEmptyNag-n),m.fenceCooldown=Math.max(0,m.fenceCooldown-n),m.fenceNagCooldown=Math.max(0,m.fenceNagCooldown-n),m.fenceBarkTimer>0&&(m.fenceBarkTimer-=n),m.hintsTimer>0&&(m.hintsTimer-=n),e.mouthT=Math.max(0,e.mouthT-n),e.kickTime>0&&(e.kickTime+=n,e.kickTime>=e.kickDur&&(e.kickTime=0));const s=e.root.position,o=mc(s.x,s.z);e.surface=o.type;const a=o.type==="sand",r=t.maxSpeed*(a?.76:1),l=t.boostSpeed*(a?.82:1),c=t.accel*(a?.8:1);(i.gas||i.brake||i.left||i.right)&&!e.hasMoved&&(e.hasMoved=!0),i.gas&&!e.bellPlayed&&(e.bellPlayed=!0,De.sfx("bell"));const u=(i.right?1:0)-(i.left?1:0);e.steer+=(u-e.steer)*Math.min(1,n*(u!==0?9.5:11.5)),Math.abs(e.steer)<.002&&(e.steer=0);const f=Math.abs(e.speed),h=.34+.66*Math.min(1,f/7);e.yaw-=e.steer*t.turn*h*n;const g=i.boost&&e.boost>.4&&!i.brake&&(f>.4||i.gas);g&&!e.boosting&&(De.sfx("boost"),m.shake=Math.max(m.shake,.18));const _=e.boosting;if(e.boosting=g,i.brake)e.boosting=!1,e.speed>.35?e.speed=Math.max(0,e.speed-t.brake*n):e.speed=Math.max(-t.reverse,e.speed-t.reverseAccel*n);else if(e.boosting)e.boost=Math.max(0,e.boost-27*n),e.speed+=t.boostAccel*n*(1+Math.max(0,1-Math.max(0,e.speed)/l)*.55),e.boost<=0&&(e.boost=0,e.boosting=!1);else if(i.gas)if(e.speed<0)e.speed=Math.min(0,e.speed+t.brake*.62*n);else{const $=1-.58*Math.min(1,Math.max(0,e.speed)/r);e.speed+=c*$*n}else{const $=1.55+f*.085+(a?.9:0);e.speed>0?e.speed=Math.max(0,e.speed-$*n):e.speed<0&&(e.speed=Math.min(0,e.speed+$*n))}e.boosting||(e.boost=Math.min(100,e.boost+4*n));const v=(e.boosting?l:r)+.2;e.speed>v&&(e.speed=Math.max(v,e.speed-9*n)),e.speed<-t.reverse&&(e.speed=-t.reverse),Math.abs(e.speed)<.012&&!i.gas&&!i.brake&&(e.speed=0),_&&!e.boosting&&e.boost<=0&&(De.sfx("boostEnd"),m.boostEmptyNag<=0&&(m.boostEmptyNag=5.5,fn({eyebrow:"BOOST DRY",title:"Fish-oil tank empty",sub:"Land a tail kick to top it up. You’re welcome.",tone:"cool",mark:"!"})));let p=(i.gas||e.boosting)&&!i.brake&&e.speed>.1,w=0;e.speed>.2?w=(Math.abs(e.speed)/e.bike.cfg.wheelR*(p?.36:.06)+(e.boosting?2.7:0))*n*(p?1:.3):i.gas&&!i.brake&&e.speed>=-.1?(p=!0,w=2.8*n):e.speed<-.1&&(w=-.9*n),e.boosting&&!i.gas&&(p=!0),e.pedaling=p,e.cadenceDelta=w,e.cadence+=w;const x=Yn(e.yaw),b=ss(e.yaw),E=s.x,C=s.z;s.x+=x.x*e.speed*n,s.z+=x.z*e.speed*n;const A=Math.hypot(s.x-E,s.z-C);e.distance+=A,m.shiftDistance+=A;for(let $=0;$<2;$++)for(const ee of Nt.colliders){const ie=Ch(s,.68,ee);if(!ie)continue;const le=-(x.x*ie.nx+x.z*ie.nz),Q=Math.abs(e.speed*le);le>.02?e.hitCooldown<=0&&Q>2?(e.hitCooldown=.26,m.shake=Math.max(m.shake,Math.min(.72,.2+Q*.045)),De.sfx("crash",{strength:Math.min(1.1,.45+Q*.055)}),xt.burstSparks(new At(s.x-x.x*.6,s.y+1,s.z-x.z*.6),null,7,.8),Q>6.5&&m.wallNag<=0&&ee.tag==="building"&&(m.wallNag=5,fn({eyebrow:"OOF",title:"Wall: 1 · Pelican: 0",sub:"The wall didn’t even apologize.",tone:"danger",mark:"!"})),e.speed*=-.14):e.speed*=$===0?.62:.85:e.speed*=.94}s.x<Ai.minX+1.3&&(s.x=Ai.minX+1.3,Ma()),s.x>Ai.maxX-1.3&&(s.x=Ai.maxX-1.3,Ma()),s.z>Ai.maxZ-.9&&(s.z=Ai.maxZ-.9,Ma()),pc(s.x,s.z,.4)?s.z<ft.endZ+.7&&(s.z=ft.endZ+.7,Ma()):s.z<Ai.shoreZ+.85&&(s.z=Ai.shoreZ+.85,e.shoreCooldown<=0&&(e.shoreCooldown=4,De.sfx("splash"),xt.burstSplash(new At(s.x,e.root.position.y+.15,s.z-1.2),24),fn({eyebrow:"SALTWATER RINSE",title:"Pelicans: 0 · Tide: 1",sub:"The ocean is not a bike lane. Even the ocean agrees.",tone:"cool",mark:"~"}),m.shake=Math.max(m.shake,.3)),e.speed=Math.min(e.speed*.22,2.2));const M=Nt.groundHeight(s.x,s.z);e.groundY+=(M-e.groundY)*Math.min(1,n*13),s.y=e.groundY;const y=e.steer*Math.min(1,f/8)*.34*(e.speed>=0?1:.35)+(e.boosting?.018:0);if(e.roll+=(y-e.roll)*(1-Math.exp(-9*n)),e.root.rotation.set(0,e.yaw,e.roll),e.boosting){e.boostTrailAcc+=n;let $=0;for(;e.boostTrailAcc>.032&&$++<5;){e.boostTrailAcc-=.032;const ee=.9+Math.random()*.5;xt.spawn("boost",new At(s.x-x.x*ee+b.x*(Math.random()-.5)*.7,s.y+.5+Math.random()*.55,s.z-x.z*ee+b.z*(Math.random()-.5)*.7),{vel:new At(-x.x*(1.4+Math.random()*2.2)+b.x*(Math.random()-.5)*3,.2+Math.random()*1.2,-x.z*(1.4+Math.random()*2.2)+b.z*(Math.random()-.5)*3),size:.28+Math.random()*.34,life:.22+Math.random()*.22,pop:!0})}}else e.boostTrailAcc=0;const L=new At(s.x-x.x*.72,s.y+.08,s.z-x.z*.72),B=i.brake?8:a?5.2:Math.abs(e.steer)>.72?2.7:e.boosting?5.5:.55;e.dustAcc+=n*Math.min(1.2,Math.abs(e.speed)/13)*B;let F=0;for(;e.dustAcc>1&&F++<4;)e.dustAcc-=1,a?xt.burstSand(L,2):o.type==="pier"||o.type==="sidewalk"||o.type==="boardwalk"||o.type==="alley"?xt.burstDust(L,"#eee2ce",1,.85,.72):(i.brake||Math.abs(e.steer)>.82||e.boosting)&&xt.burstDust(L,"#d8d9d8",1,.8,.65)}function w_(n){let e=0,t=1;const i=n.root.position,s=Yn(n.yaw),o=ss(n.yaw),a=(r,l)=>{const c=r.x-i.x,u=r.z-i.z,f=Math.hypot(c,u);if(f>l||f<.02)return;const h=c*s.x+u*s.z,d=c*o.x+u*o.z;if(h>.5&&Math.abs(d)<2.3){const g=1-f/l;e+=(d>=0?1:-1)*g*1.5,t=Math.min(t,1-g*.34)}};for(const r of m.rivals)r!==n&&r.state==="riding"&&a(r.root.position,3.9);return m.mode==="playing"&&a(m.player.root.position,3.5),{push:e,slow:t}}function b_(n,e){n.barkTimer>0&&(n.barkTimer-=e),n.cadenceDelta=0,n.steerVis=0;const t=n.root.position;if(n.state==="wrecked"){n.respawnTimer-=e,n.respawnTimer<=0&&f_(n);return}if(n.state==="loose"){n.looseTimer-=e,n.speed=Math.max(0,n.speed-2.35*e);const d=Yn(n.yaw);t.x+=d.x*n.speed*e,t.z+=d.z*n.speed*e;for(const _ of Nt.colliders){const v=Ch(t,.8,_);v&&-(d.x*v.nx+d.z*v.nz)>.05&&(n.speed*=.25)}t.y+=(Ht(t.x,t.z)-t.y)*Math.min(1,e*11);const g=Math.sin(m.time*11.5+n.seed)*.17*Math.min(1,n.speed/3);n.root.rotation.set(Math.sin(m.time*7+n.seed)*.015,n.yaw,g),n.cadence+=e*.22,n.looseTimer<=0&&(n.state="wrecked",n.root.visible=!1,n.respawnTimer=6.5+Math.random()*3);return}let i=0,s=n.route[n.routeIndex],o=s[0]-t.x,a=s[1]-t.z,r=Math.hypot(o,a);for(;r<2.95&&i++<6;)n.routeIndex=(n.routeIndex+1)%n.route.length,s=n.route[n.routeIndex],o=s[0]-t.x,a=s[1]-t.z,r=Math.hypot(o,a);const l=Math.atan2(o,a);let c=gc(l-n.yaw);const u=2.65;n.yaw+=en(c,-u*e,u*e),n.avoidPush&&(n.yaw+=en(n.avoidPush,-1,1)*1.45*e);const f=n.def.speed*(1-.36*Math.min(1,Math.abs(c)/1.4))*(n.avoidSlow??1);n.speed+=en(f-n.speed,-5.2*e,3.7*e),t.x+=Math.sin(n.yaw)*n.speed*e,t.z+=Math.cos(n.yaw)*n.speed*e,t.y+=(Ht(t.x,t.z)-t.y)*Math.min(1,e*12);const h=en(c,-.85,.85);n.root.rotation.set(0,n.yaw,-h*.25*Math.min(1,n.speed/5)),n.steerVis=-h,n.cadenceDelta=e*(2+n.speed*.38)*Math.min(1,.35+n.speed/4),n.cadence+=n.cadenceDelta}function lu(n){for(const e of m.rivals){if(e.state==="riding"){const t=w_(e);e.avoidPush=t.push,e.avoidSlow=t.slow}else e.avoidPush=0,e.avoidSlow=1;b_(e,n)}}function y_(n){const e=n.root.position,t=m.player.root.position,i=t.x-e.x,s=t.z-e.z,o=Math.hypot(i,s),a=m.mode==="playing"&&o<46&&G2(e.x,e.z,t.x,t.z,Nt.colliders);return n.distToPlayer=o,n.sees=a,{dist:o,sees:a}}function Sa(n,e,t){n.path=Wh.pathPoints(n.root.position.x,n.root.position.z,e,t),n.pathIndex=0,n.pathTimer=.46}function Bl(n,e,t,i,s,o=3,a=8,r=13){const l=n.root.position,c=e-l.x,u=t-l.z;if(Math.abs(c)+Math.abs(u)<.02)return 0;const f=Math.atan2(c,u),h=gc(f-n.yaw);n.yaw+=en(h,-o*i,o*i);const d=Math.max(0,s)*en(1-Math.abs(h)*.42,.32,1);n.speed<d?n.speed=Math.min(d,n.speed+a*i):n.speed=Math.max(d,n.speed-r*i),l.x+=Math.sin(n.yaw)*n.speed*i,l.z+=Math.cos(n.yaw)*n.speed*i,l.y+=(Ht(l.x,l.z)-l.y)*Math.min(1,i*12);const g=en(h,-.85,.85);return n.turnInput=-g,n.root.rotation.set(0,n.yaw,-g*.25*Math.min(1,n.speed/5)),h}function cu(n,e,t){if(!n.path.length){n.speed=Math.max(0,n.speed-6*e);return}let i=0,s=n.path[n.pathIndex];for(;i++<6&&n.pathIndex<n.path.length-1&&Math.hypot(s.x-n.root.position.x,s.z-n.root.position.z)<3.25;)n.pathIndex++,s=n.path[n.pathIndex];Bl(n,s.x,s.z,e,t,3.15,8.2,14)}function fu(n){n.state!=="chase"&&(n.state="chase",n.path=[],n.pathIndex=0,n.pathTimer=0,n.losLost=0,n.searchTimer=11,n.radioTimer=2.6,n.lastSeen.copy(m.player.root.position),n.barkTimer<=0&&Ha(n,$h(n),1.9),m.evadeTimer=0)}function M_(n){n.state="search",n.searchTimer=13,n.radioTimer=6,n.path=[],n.pathIndex=0,n.pathTimer=0,n.losLost=0,n.lastSeen.copy(m.player.root.position),n.barkTimer<=0&&Ha(n,$h(n),2.2)}function Tc(){if(m.wanted<=0)return;const n=Math.min(m.wanted,m.patrols.length),e=m.patrols.filter(i=>i.state==="chase"||i.state==="search"||i.state==="stunned");if(e.length>=n)return;const t=m.patrols.filter(i=>i.state==="patrol"||i.state==="return").sort((i,s)=>(i.distToPlayer??999)-(s.distToPlayer??999));for(const i of t){if(e.length>=n)break;M_(i),e.push(i)}}function Kh(n){n.state="patrol",n.stunTimer=0,n.path=[],n.pathIndex=0,n.pathTimer=0,n.sees=!1,n.searchTimer=0,n.radioTimer=0,n.losLost=0,n.speed*=.7;const e=Yn(n.yaw),t=Ka(n.route,n.root.position.x,n.root.position.z,e.x,e.z,50);n.routeIndex=t;const i=n.route[t];n.yaw=zo(n.root.position.x,n.root.position.z,i[0],i[1]),n.root.rotation.set(0,n.yaw,0)}function S_(n,e){n.barkTimer>0&&(n.barkTimer-=e),n.cadenceDelta=0,n.turnInput=0;const t=n.root.position;if(n.state==="stunned"){n.stunTimer-=e,n.speed=Math.max(0,n.speed-22*e);const s=Yn(n.yaw);if(t.x+=s.x*n.speed*e,t.z+=s.z*n.speed*e,t.y+=(Ht(t.x,t.z)-t.y)*Math.min(1,e*12),n.root.rotation.set(0,n.yaw,Math.sin(m.time*16+n.seed)*.24*en(n.stunTimer,0,1)),n.stunTimer<=0)if(n.state="patrol",n.path=[],n.pathTimer=0,Ha(n,"ALRIGHT, WHERE WERE WE?",1.6),m.wanted>0)n.state="search",n.searchTimer=9,n.radioTimer=3.2,n.lastSeen.copy(m.player.root.position),Sa(n,m.player.root.position.x,m.player.root.position.z);else{const o=Yn(n.yaw);n.routeIndex=Ka(n.route,t.x,t.z,o.x,o.z,50);const a=n.route[n.routeIndex];n.yaw=zo(t.x,t.z,a[0],a[1])}return}const i=y_(n);if(n.state==="patrol"||n.state==="return")if(m.wanted>0&&i.sees&&i.dist<40)fu(n);else{let s=0,o=n.route[n.routeIndex],a=o[0]-t.x,r=o[1]-t.z,l=Math.hypot(a,r);for(;l<3.25&&s++<5;)n.routeIndex=(n.routeIndex+1)%n.route.length,o=n.route[n.routeIndex],a=o[0]-t.x,r=o[1]-t.z,l=Math.hypot(a,r);Bl(n,o[0],o[1],e,5.1,2.45,3.8,8),n.cadenceDelta=e*(2.1+n.speed*.36),n.cadence+=n.cadenceDelta;return}if(n.state==="chase"&&(n.searchTimer=11,i.sees?(n.lastSeen.copy(m.player.root.position),n.losLost=0):(n.losLost+=e,n.losLost>.26&&(n.state="search",n.searchTimer=10.5,n.radioTimer=2.8,n.path=[],n.pathIndex=0,n.pathTimer=0,Sa(n,n.lastSeen.x,n.lastSeen.z),Ha(n,"WHERE’D THAT BEAK GO?",1.8)))),n.state==="chase"){const s=13.7+m.wanted*.95+n.skill;i.sees&&i.dist<28?(Bl(n,m.player.root.position.x,m.player.root.position.z,e,i.dist<4?s*.42:s,3.25,9,14),n.path=[],n.pathIndex=0,n.pathTimer=0):(n.pathTimer-=e,(n.pathTimer<=0||!n.path.length)&&(Sa(n,m.player.root.position.x,m.player.root.position.z),n.pathTimer=.44),cu(n,e,s)),n.cadenceDelta=e*(2.2+n.speed*.27),n.cadence+=n.cadenceDelta;return}if(n.state==="search"){if(n.searchTimer-=e,n.radioTimer-=e,i.sees&&i.dist<43&&m.wanted>0){fu(n),n.cadenceDelta=e*3,n.cadence+=n.cadenceDelta;return}if(n.searchTimer<=0){Kh(n);return}n.radioTimer>0&&n.lastSeen.copy(m.player.root.position);const s=n.radioTimer>0||n.searchTimer>7.2?m.player.root.position:n.lastSeen;n.pathTimer-=e,(n.pathTimer<=0||!n.path.length)&&(Sa(n,s.x,s.z),n.pathTimer=.48),cu(n,e,11.4+m.wanted*.5),n.cadenceDelta=e*(2.1+n.speed*.32),n.cadence+=n.cadenceDelta}}function T_(n){for(const e of m.patrols)S_(e,n)}function jh(n,e="theft"){const t=m.wanted;m.wanted=Math.min(3,m.wanted+n),m.wantedPeak=Math.max(m.wantedPeak,m.wanted),m.evadeTimer=0,m.bustMeter=Math.max(0,m.bustMeter*.35),Tc(),De.setMode("heat"),_i(),t>0&&fn({eyebrow:`HEAT LEVEL ${m.wanted}`,title:m.wanted>=3?"MAX HEAT — EVERYBODY’S COMING":"More patrols on your tail",sub:"Lose line of sight for four seconds — or kick the cuffs off.",tone:"danger",mark:"★"})}function E_(n="evaded"){if(!(m.wanted<=0)){m.wanted=0,m.spotted=!1,m.evadeTimer=0,m.bustMeter=0,m.bustCop=null,m.sirenLevel=0,De.setChase(0),De.setMode("cruise");for(const e of m.patrols)Kh(e),e.barkText="",e.barkTimer=0;if(_i(),n==="evaded"){m.shiftEscapes++;const e=m.shiftBank,t=150;m.shiftBank+=t,De.sfx("evade");const i=m.player.root.position;xt.burstStars(new At(i.x,uu(i)+3,i.z),7,"#ffe078"),xt.burstCash(new At(i.x,uu(i)+2.2,i.z),10),fn({eyebrow:`CLEAN GETAWAY · +$${t}`,title:"OFF THE HOOK!",sub:m.hot?`You’re clean for now. Fence ${m.hotName} at Big Tuna’s for ${pt(m.hotValue)}.`:"The patrol lost the scent. Use the quiet — or don’t.",tone:"cool",mark:"✓",hero:!0}),Qh(e,m.shiftBank,!0)}}}function uu(n){return n.y}function A_(n){if(m.wanted<=0){m.spotted=!1,m.evadeTimer=0,m.bustMeter=Math.max(0,m.bustMeter-n*2.2),m.bustCop=null;return}Tc();let e=!1,t=1/0,i=null;for(const a of m.patrols)if(a.state==="chase"||a.state==="search"||a.state,a.state==="chase"&&a.sees&&(e=!0),a.state==="chase"||a.state==="search"){const r=a.distToPlayer??999;r<t&&(t=r,i=a)}if(m.spotted=e,e)m.evadeTimer=0;else if(m.evadeTimer+=n,m.evadeTimer>=m.evadeNeed){E_("evaded");return}const s=m.player;i&&t<3.2&&Math.abs(s.speed)<9&&!s.boosting&&s.hitCooldown<=0?(m.bustMeter=Math.min(1,m.bustMeter+n*(.78+(3.2-t)*.2)*(1-Math.min(1,Math.abs(s.speed)/11)*.35)),m.bustCop=i):(m.bustMeter=Math.max(0,m.bustMeter-n*.9),m.bustMeter<=0&&(m.bustCop=null)),m.bustMeter>=1&&C_(m.bustCop||i)}function Jh(){if(m.shiftFinalized)return;m.shiftFinalized=!0;const n=m.career;n.totalBanked+=m.shiftBank,n.bikesLifted+=m.shiftLifted,n.kicks+=m.shiftKicks,n.runs+=1,n.bestWanted=Math.max(n.bestWanted,m.wantedPeak),n.bestBike=Math.max(n.bestBike,m.shiftBestDelivered||0),n.bestShift=Math.max(n.bestShift,m.shiftBank),Ii()}function C_(n){if(m.mode!=="playing")return;const e=m.player;e.speed=0,e.boosting=!1,e.steer=0,e.roll=0,e.kickTime=0,m.targetSnatch=null,m.targetKick=null,m.bustedInfo={bank:m.shiftBank,lifted:m.shiftLifted,kicks:m.shiftKicks,distance:m.shiftDistance,impounded:m.hot?{name:m.hotName,value:m.hotValue}:null};const t=m.shiftStartBest;Jh(),m.newBestFlag=m.bustedInfo.bank>t&&m.bustedInfo.bank>0,m.wanted=0,m.spotted=!1,m.bustMeter=1,m.bustCop=null,m.sirenLevel=0,m.mode="busted",m.orbitAngle=e.yaw-.66,m.orbitBase=m.orbitAngle;for(const s of m.patrols)s.state="patrol",s.sees=!1,s.speed=0,s.path=[],s.pathText="",s.barkText="",s.barkTimer=0,s.cadenceDelta=0;n&&(n.root.visible=!0,n.speed=0,n.sees=!1),De.setChase(0),De.setMode("cruise"),De.setPaused(!1),De.sfx("busted");const i=e.root.position;xt.burstFeathers(new At(i.x,i.y+2.2,i.z),null,14,.8),_i(),U_(),Bo()}function R_(){const n=m.player,e=m.hotValue,t=m.hotName,i=m.shiftBank;m.shiftBank+=e,m.shiftDeliveries++,m.shiftBestDelivered=Math.max(m.shiftBestDelivered||0,e),m.hot=!1,m.hotBikeId=null,m.hotName="",m.hotValue=0,bc("loaner"),n.speed=Math.min(n.speed,5.4)*.55,n.steer*=.35,n.mouthT=.4;const s=Nt.fence.x,o=Nt.fence.z;xt.burstCash(new At(s,2.2,o),32),xt.burstSparks(new At(s,2.3,o),"#ffe078",12,1.1),xt.burstStars(new At(s,3.4,o),7,"#ffe078"),De.sfx("cash"),m.shake=Math.max(m.shake,.26),m.hitStop=Math.max(m.hitStop,.035),Oa("PLEASURE DOING BUSINESS! Here’s a loaner. Don’t scratch it.",3.2),fn({eyebrow:"SOLD TO BIG TUNA",title:`+${pt(e)} · ${t}`,sub:"He slides you The Squeaker and a knowing wink. Now go find a bigger haul.",tone:"gold",mark:"$",hero:e>=3500}),Qh(i,m.shiftBank,!1),Cc(!0)}function Qh(n,e,t=!1){const i=m.career;e>i.bestShift&&(i.bestShift=e);const s=$s(n),o=$s(e);if(o.name!==s.name){const a=m.player.root.position;De.sfx("level"),xt.burstStars(new At(a.x,a.y+3.2,a.z),9,"#ffe078"),o.name==="COAST KING"&&xt.burstCash(new At(a.x,a.y+2.5,a.z),18),fn({eyebrow:"NEW RANK",title:o.name,sub:o.blurb,tone:"gold",mark:"★",duration:4200})}Ii()}function Oa(n,e=3){m.fenceBarkText=n,m.fenceBarkTimer=e}function P_(n){const e=m.player,t=Nt.fence.x-e.root.position.x,i=Nt.fence.z-e.root.position.z,s=Math.hypot(t,i);m.fenceDist=s,m.fenceNear=s<Nt.fence.radius+5.6,m.fenceIn=s<Nt.fence.radius,m.fenceIn&&m.hot&&m.wanted===0?(m.fenceCooldown=2.4,R_()):m.fenceIn&&m.fenceCooldown<=0?m.hot&&m.wanted>0?(m.fenceCooldown=2.8,m.fenceNagCooldown=5.8,Oa("TOO HOT TO HOCK! Lose the patrol first, hotshot."),De.sfx("squawk",{pitch:.72,gain:.055}),fn({eyebrow:"BIG TUNA SAYS NO",title:"TOO HOT TO HOCK!",sub:"Lose the patrol before he’ll touch it. The ring stays dark until you do.",tone:"danger",mark:"!"})):(m.fenceCooldown=3.6,m.fenceNagCooldown=9,Oa("COME BACK WITH SOMETHING HOT — I only buy stolen."),De.sfx("squawk",{pitch:.68,gain:.05}),fn({eyebrow:"BIG TUNA’S PAWN & PEDALS",title:"Bring me something hot",sub:"No hot bike, no sale. He only buys freshly lifted rides.",tone:"cool",mark:"$"})):m.fenceNear&&m.wanted>0&&m.hot&&m.fenceNagCooldown<=0&&(Oa("NOT WHILE THEY’RE WATCHING!"),m.fenceNagCooldown=8),m.fenceBarkTimer<=0&&(m.fenceBarkText="")}function Fa(n){const e=m.player;if(e.bike&&e.rider){const t=jt[e.bikeId].stats,i=Math.min(1,Math.abs(e.speed)/t.boostSpeed),s=e.kickTime>0?Math.min(1,e.kickTime/e.kickDur):0;Da(e.rider,{time:m.time,speed:e.speed,speedNorm:i,pedaling:e.pedaling,boosting:e.boosting,steer:e.steer,kick:s,kickSide:e.kickSide,dazed:0,wreck:!1,mouthOpen:Math.min(1,e.mouthT*2.2+(e.boosting?.32:0)),cadenceDelta:e.cadenceDelta||0}),kr(e.bike,{time:m.time,speedNorm:e.speed,cadence:e.cadence,dt:n,pedaling:e.pedaling,boosting:e.boosting})}for(const t of m.rivals)if(!(!t.root.visible||!t.bike)&&(t.state==="riding"||t.state==="loose")){kr(t.bike,{time:m.time,speedNorm:t.speed,cadence:t.cadence,dt:t.state==="riding"?n:n*.5,pedaling:t.state==="riding",boosting:!1});for(const i of t.riders)i.root.parent===t.root&&Da(i,{time:m.time,speed:t.speed,speedNorm:Math.min(1,t.speed/13),pedaling:t.state==="riding",boosting:!1,steer:t.steerVis||0,kick:0,kickSide:1,dazed:0,wreck:!1,mouthOpen:t.barkTimer>0?.55:0,cadenceDelta:t.cadenceDelta||0})}for(const t of m.patrols){if(!t.root.visible||!t.bike||!t.rider)continue;const i=t.state==="stunned",s=t.state==="chase"||t.state==="search";kr(t.bike,{time:m.time,speedNorm:i?0:t.speed,cadence:t.cadence,dt:i?n*.25:n,pedaling:!i,boosting:!1,sirenPhase:m.time*1.1,lightsActive:s}),Da(t.rider,{time:m.time,speed:t.speed,speedNorm:Math.min(1,t.speed/15),pedaling:!i,boosting:!1,steer:t.turnInput||0,kick:0,kickSide:1,dazed:i?Math.min(1,.35+Math.max(0,t.stunTimer)/2.2):0,wreck:!1,mouthOpen:t.barkTimer>0?.62:0,cadenceDelta:t.cadenceDelta||0})}}function Wa(){Jt&&(Jt.visible=!1),Gn&&(Gn.visible=!1)}function L_(n){if(!Jt)return;if(m.mode!=="playing"){Wa();return}const e=m.targetSnatch||m.targetKick;if(!e){Wa();return}const t=e.actor,i=e.kind==="patrol"?jt.patrol:jt[t.def.bike],s=Fi[i.tier]||Fi.patrol,o=e.kind==="patrol"?"#ff8274":s.color,a=t.root.position;Jt.position.set(a.x,a.y+.08,a.z);const r=1+Math.sin(m.time*4.2)*.035;Jt.scale.set(r,r,1),Jt.material.color.set(o),Jt.userData.outer.material.color.set(o),Jt.userData.outer.rotation.x=0,Jt.userData.outer.scale.setScalar(1.02+Math.sin(m.time*3.1+1)*.06),Jt.visible=!0;const l=e.kind==="rival"&&t.state==="loose";Gn.position.set(a.x,a.y+(l?3.5:5.08)+Math.sin(m.time*3.4)*.13,a.z),Gn.material.color.set(o),Gn.rotation.y+=n*2.2,Gn.visible=!0}function ed(n){return n<.82?76:n<1.25?64:n<1.6?61:58}function zl(n){const e=m.player;if(!e)return;const t=e.root.position,i=jt[e.bikeId].stats;if(m.mode==="busted"){m.orbitAngle+=n*.42;const x=6.7+Math.sin(m.time*.35)*.45,b=m.orbitAngle,E=su.set(t.x+Math.sin(b)*x,t.y+2.75+Math.sin(m.time*.45)*.35,t.z+Math.cos(b)*x);m.camSnap?(m.camSnap=!1,m.camPos.copy(E),m.camLook.set(t.x,t.y+2.25,t.z)):(m.camPos.lerp(E,1-Math.exp(-2.4*n)),m.camLook.lerp(ou.set(t.x,t.y+2.25,t.z),1-Math.exp(-3.4*n))),Xe.position.copy(m.camPos),Xe.lookAt(m.camLook);const C=51;Xe.fov+=(C-Xe.fov)*(1-Math.exp(-3*n)),Xe.updateProjectionMatrix();return}m.camSnap&&(m.camYaw=e.yaw);const s=gc(e.yaw-m.camYaw);m.camSnap||(m.camYaw+=s*(1-Math.exp(-7.2*n)));const o=Yn(m.camYaw),a=ss(m.camYaw),r=ed(Xe.aspect),l=Math.min(1,Math.abs(e.speed)/i.boostSpeed),c=Xe.aspect<.82,u=Xe.aspect<1.25,f=(c?9.6:u?8.1:6.8)+l*.7+(e.boosting?.7:0),h=(c?4.85:u?4.1:3.58)+l*.16-(e.boosting?.08:0),d=c?.06:u?.42:.5,g=c?1.85:u?1.35:1.68,_=su.set(t.x-o.x*f+a.x*d,t.y+h,t.z-o.z*f+a.z*d);let v=1;for(const x of Nt.colliders){if(x.noLOS&&x.tag!=="kiosk"&&x.tag!=="tower"&&x.tag!=="ticketBooth")continue;const b={minX:x.minX-.42,maxX:x.maxX+.42,minZ:x.minZ-.42,maxZ:x.maxZ+.42},E=Ah(t.x,t.z,_.x,_.z,b);E!==null&&E>.06&&E<v&&(v=E)}if(v<1){const x=Math.max(.12,v-.04);_.x=t.x+(_.x-t.x)*x,_.z=t.z+(_.z-t.z)*x,_.y+=(1-x)*1.15}const p=ou.set(t.x+o.x*(2.7+l*1.8)+a.x*g,t.y+2.22+(e.boosting?.06:0),t.z+o.z*(2.7+l*1.8)+a.z*g);if(m.camSnap&&(m.camSnap=!1,m.camPos.copy(_),m.camLook.copy(p),Xe.fov=r),m.camPos.lerp(_,1-Math.exp(-(e.boosting?8.4:7.2)*n)),m.camLook.lerp(p,1-Math.exp(-10*n)),m.shake+=(0-m.shake)*(1-Math.exp(-7.5*n)),m.shake<.001&&(m.shake=0),Xe.position.copy(m.camPos),m.shake>.001){const x=m.time;Xe.position.x+=(Math.sin(x*59)+Math.sin(x*97+1.1))*.5*m.shake*.15,Xe.position.y+=Math.sin(x*71+2.1)*m.shake*.12,Xe.position.z+=Math.cos(x*67+.6)*m.shake*.13}Xe.lookAt(m.camLook),Xe.rotateZ(-e.steer*.018-e.roll*.045);const w=r+l*3.6+(e.boosting?7.5:0)-(m.slowmo>0?1.2:0);Xe.fov+=(w-Xe.fov)*(1-Math.exp(-4.8*n)),Xe.updateProjectionMatrix()}function fn(n){const{eyebrow:e="",title:t="",sub:i="",tone:s="good",mark:o="!",hero:a=!1,duration:r}=n,l=document.createElement("div");l.className=`toast ${s}${a?" hero":""}`;const c=document.createElement("div");c.className="t-mark",c.textContent=o;const u=document.createElement("div");u.className="toast-copy";const f=document.createElement("span");f.className="toast-eyebrow",f.textContent=e;const h=document.createElement("span");if(h.className="toast-title",h.textContent=t,u.appendChild(f),u.appendChild(h),i){const g=document.createElement("span");g.className="toast-sub",g.textContent=i,u.appendChild(g)}if(l.appendChild(c),l.appendChild(u),a)for(;z.toasts.firstChild;)z.toasts.removeChild(z.toasts.firstChild);for(;z.toasts.children.length>=2;)z.toasts.removeChild(z.toasts.firstChild);z.toasts.appendChild(l),m.toasts.push({at:m.time,title:t}),m.toasts.length>6&&m.toasts.shift(),setTimeout(()=>{l.classList.add("out"),setTimeout(()=>l.remove(),340)},r??(a?3700:2900))}function hu(n,e,t){z.introKicker.textContent=n,z.introTitle.textContent=e,z.introSub.textContent=t,z.introCard.classList.remove("show"),z.introCard.offsetWidth,z.introCard.classList.add("show"),clearTimeout(m.introTimer),m.introTimer=setTimeout(()=>z.introCard.classList.remove("show"),4500)}function td(){const n=m.career.bestShift||0,e=m.career.runs>0||n>0||m.career.bikesLifted>0;z.titleRank.textContent=$s(n).name,z.titleBanked.textContent=pt(m.career.totalBanked||0),z.titleBest.textContent=pt(n),z.titleLifted.textContent=String(m.career.bikesLifted||0),z.titleStartLabel.textContent=e?"KEEP RIDING":"START RIDING",z.titleStartHint.textContent=e?`CONTINUE · BEST SHIFT ${pt(n)}`:"SHIFT 1 · GOLDEN HOUR",z.titleSoundLabel.textContent=m.settings.muted?"SOUND OFF":"SOUND ON",z.titleSound.classList.toggle("off",m.settings.muted)}function nd(n,e=!1){const t=Xe.aspect,i=t<.82,s=t<1.25,o=i?60:s?55:52,a=m.time,r=i?.35:0,l=Mn.camX+Math.sin(a*.13)*.22+(i?.45:0),c=Mn.camY+Math.sin(a*.21)*.07+(i?.5:0),u=Mn.camZ+Math.cos(a*.16)*.14-(i?.8:0),f=Mn.lookX+Math.sin(a*.17)*.09+(i?.75:0),h=Mn.lookY+Math.sin(a*.19)*.06+r;Xe.position.set(l,c,u),Xe.lookAt(f,h,Mn.lookZ),e?Xe.fov=o:Xe.fov+=(o-Xe.fov)*(1-Math.exp(-3*n)),Xe.updateProjectionMatrix()}function Fo(){if(z.titleHowPanel.classList.remove("open"),z.titleHowPanel.setAttribute("aria-hidden","true"),m.mode==="title")try{z.titleStart.focus({preventScroll:!0})}catch{}}function I_(){z.titleHowPanel.classList.add("open"),z.titleHowPanel.setAttribute("aria-hidden","false"),setTimeout(()=>{try{z.titleHowClose.focus({preventScroll:!0})}catch{}},80)}function D_(){clearTimeout(m.welcomeTimer),!m.touch&&(m.welcomeTimer=setTimeout(()=>{m.mode==="playing"&&m.toasts.length===0&&fn({eyebrow:"SHIFT 1 · MARIGOLD MILE",title:"Babs is 19 m ahead — go say hi",sub:"Hold W to pedal. Pull alongside, then E to snatch or F to kick.",tone:"cool",mark:"◆",duration:4200})},1400))}function N_(){for(m.mode="title",clearTimeout(m.introTimer),clearTimeout(m.welcomeTimer),z.introCard.classList.remove("show");z.toasts.firstChild;)z.toasts.removeChild(z.toasts.firstChild);m.toasts.length=0,z.pauseScreen.classList.remove("open"),z.bustedScreen.classList.remove("open"),z.pauseScreen.setAttribute("aria-hidden","true"),z.bustedScreen.setAttribute("aria-hidden","true"),Fo(),z.titleScreen.classList.add("open"),z.titleScreen.setAttribute("aria-hidden","false"),Bo(),De.setPaused(!0);const n=m.player;n.root.position.set(Mn.x,Ht(Mn.x,Mn.z),Mn.z),n.yaw=Mn.yaw,n.speed=0,n.steer=0,n.roll=0,n.boosting=!1,n.pedaling=!0,n.cadence=0,n.cadenceDelta=0,n.root.rotation.set(0,Mn.yaw,0),n.rider&&(n.rider.lookBias=Mn.lookBias),m.targetSnatch=null,m.targetKick=null,m.spotted=!1,m.camSnap=!0,Fa(.016),nd(.016,!0),td(),setTimeout(()=>{if(!(m.mode!=="title"||z.titleHowPanel.classList.contains("open")))try{z.titleStart.focus({preventScroll:!0})}catch{}},500)}function Ec(){m.mode!=="title"||m.fade||(Fo(),Wt(),m.fade=!0,_n.keys.clear(),z.fadeCurtain.classList.add("on"),z.titleScreen.classList.add("leaving"),De.sfx("ui"),setTimeout(()=>{z.titleScreen.classList.remove("open","leaving"),z.titleScreen.setAttribute("aria-hidden","true"),Ac(!0),z.fadeCurtain.classList.remove("on"),m.fade=!1,m.lastNow=performance.now(),De.sfx("start"),D_()},390))}function Bo(){const n=z.pauseScreen.classList.contains("open")||z.bustedScreen.classList.contains("open");z.app.classList.toggle("overlay-open",n),z.app.classList.toggle("is-paused",m.mode==="paused"),z.app.classList.toggle("is-busted",m.mode==="busted"),z.app.classList.toggle("title-open",m.mode==="title")}function U_(){const n=m.bustedInfo;z.bustedCase.textContent=String(1042+m.shiftNumber*37%8999).padStart(4,"0");let e=bo[Math.floor(Math.random()*bo.length)];e===m.lastQuip&&(e=bo[(bo.indexOf(e)+1)%bo.length]),m.lastQuip=e,z.bustedQuip.textContent=e,z.bustedBank.textContent=pt(n.bank),z.bustedBestFlag.classList.toggle("hidden",!m.newBestFlag),z.bustedImpounded.textContent=n.impounded?pt(n.impounded.value):"—",z.bustedImpoundedName.textContent=n.impounded?`${n.impounded.name} · “finders keepers”`:"Nothing hot on you",z.bustedLifted.textContent=String(n.lifted),z.bustedBest.textContent=pt(m.career.bestShift),z.bustedDistance.textContent=`${(n.distance/1e3).toFixed(2)} km`,z.bustedKicks.textContent=String(n.kicks),z.bustedRank.textContent=$s(n.bank).name,z.bustedScreen.classList.add("open"),z.bustedScreen.setAttribute("aria-hidden","false"),setTimeout(()=>{if(m.mode==="busted")try{z.againBtn.focus({preventScroll:!0})}catch{}},280)}function id(){z.touchToggle&&(z.touchToggle.textContent=`TOUCH CONTROLS: ${m.settings.touchMode.toUpperCase()}`,z.touchToggle.classList.toggle("off",m.settings.touchMode==="off"))}function js(){z.pauseBank.textContent=pt(m.shiftBank),z.pauseBest.textContent=pt(Math.max(m.career.bestShift,m.shiftBank)),z.pauseLifted.textContent=String(m.shiftLifted),z.pauseKicks.textContent=String(m.shiftKicks),z.pauseRank.textContent=$s(m.shiftBank).name;const n=Math.round(m.settings.music*100),e=Math.round(m.settings.sfx*100);z.musicSlider.value=String(n),z.sfxSlider.value=String(e),z.musicOut.textContent=`${n}%`,z.sfxOut.textContent=`${e}%`,z.muteToggle.textContent=`SOUND: ${m.settings.muted?"OFF":"ON"}`,z.muteToggle.classList.toggle("off",m.settings.muted),id(),z.pauseRadioTitle.textContent=m.wanted>0?"Heatwave (Pursuit Mix)":"Marigold Cruise",z.pauseRadioSub.textContent=m.wanted>0?"Original soundtrack · faster, louder, significantly more sirens":"Original soundtrack · synths, steel drums & questionable decisions"}function _i(){const n=!!(De.available&&De.ctx&&De.ctx.state==="running"&&!De.paused),e=m.wanted>0?"Heatwave (Pursuit Mix)":"Marigold Cruise";m.ui.radioTrack!==e&&(m.ui.radioTrack=e,z.radioTrack.textContent=e),z.radioStation.textContent="VICE FM 98.6";const t=m.settings.muted;z.radioEq.classList.toggle("muted",t||!n),z.radioEq.classList.toggle("paused",m.mode==="paused"),z.radioChip.classList.toggle("muted",t||!n),z.radioHint.textContent=t?"MUTED":n?"ON AIR":De.state==="suspended"?"TAP TO RESUME":"TAP FOR SOUND",m.mode==="paused"&&js()}function Wr(){m.settings.muted=!m.settings.muted,De.setMuted(m.settings.muted),Ii(),js(),_i(),De.sfx("ui")}function Us(){if(!(!m.ready||m.fade||m.restarting)){if(m.mode==="playing")m.mode="paused",Wt(),De.setPaused(!0),De.setChase(0),m.sirenLevel=0,_n.keys.clear(),yc(),js(),z.pauseScreen.classList.add("open"),z.pauseScreen.setAttribute("aria-hidden","false"),z.pauseCard.scrollTop=0,Bo(),_i(),De.sfx("ui"),setTimeout(()=>{if(m.mode==="paused")try{z.resumeBtn.focus({preventScroll:!0})}catch{}},90);else if(m.mode==="paused"){m.mode="playing",De.setPaused(!1),De.sfx("ui"),z.pauseScreen.classList.remove("open"),z.pauseScreen.setAttribute("aria-hidden","true");try{z.pauseScreen.contains(document.activeElement)&&document.activeElement.blur()}catch{}Bo(),_i(),m.lastNow=performance.now()}}}function Gl(){!m.ready||m.restarting||m.fade||(Wt(),m.restarting=!0,m.fade=!0,_n.keys.clear(),yc(),De.sfx("whoosh",{strength:.7,dur:.3}),z.fadeCurtain.classList.add("on"),setTimeout(()=>{Ac(!1),z.fadeCurtain.classList.remove("on"),m.fade=!1,m.restarting=!1,m.lastNow=performance.now()},370))}function k_(){const e=m.player.root.position;if(m.wanted>0)return m.spotted?{eyebrow:`HEAT LEVEL ${m.wanted} · PATROL ON YOUR TAIL`,title:"Break their line of sight",sub:m.hot?"Duck behind a building or down a side street. Keep out of sight for 4 seconds.":"Alleys, side streets and the back street break their sight.",tone:"danger",icon:"!"}:{eyebrow:`HEAT LEVEL ${m.wanted} · PATROL BLIND`,title:"Stay out of sight — they’re guessing",sub:m.hot?"Four seconds hidden and the coast is clear. Boost if they get close.":"A tail kick can buy you a few precious seconds.",tone:"danger",icon:"◌"};if(m.hot){const s=m.fenceDist;return s<Nt.fence.radius+5.2?{eyebrow:`HOT RIDE · ${pt(m.hotValue)}`,title:"Roll into the golden ring",sub:"Big Tuna buys first, asks never. You’ll get a loaner.",tone:"gold",icon:"$"}:{eyebrow:`HOT RIDE · ${m.hotName} · ${pt(m.hotValue)}`,title:"Fence it at Big Tuna’s",sub:`Gold beacon in the alley on Marigold Mile — ${Math.max(0,Math.round(s/5)*5)} m away.`,tone:"gold",icon:"$"}}if(m.shiftLifted===0){const s=m.rivals.find(a=>a.id==="babs"),o=s?Math.hypot(s.root.position.x-e.x,s.root.position.z-e.z):0;return{eyebrow:"FIRST LIFT",title:"Catch Babs on the boulevard",sub:o<9?"Pull alongside, then press E to snatch her ride — or F to kick.":`She’s ${Math.max(1,Math.round(o-3))} m ahead in the coral bike lane. Hold W to pedal.`,tone:"teal",icon:"◆"}}let t=null,i=1/0;for(const s of m.rivals){if(s.state!=="riding")continue;const o=Math.hypot(s.root.position.x-e.x,s.root.position.z-e.z);o<i&&(i=o,t=s)}return m.shiftBank>=Ua?{eyebrow:"SHIFT GOAL CRUSHED · COAST KING",title:"Bigger haul? The coast is yours",sub:"Stack the bank or chase a new best shift. The gold bike is worth $8,000.",tone:"gold",icon:"★"}:{eyebrow:t?`CHOOSE YOUR NEXT RIDE · ${t.def.name}`:"ROAM THE COAST",title:"Find a bigger haul",sub:t?`Nearest: ${jt[t.def.bike].name} · ${pt(jt[t.def.bike].value)} — ${Math.round(i)} m. Shop by value, speed and swagger.`:"Roll the boulevard or the back street. Every pelican is fair game.",tone:"teal",icon:"◆"}}function O_(){if(m.mode!=="playing")return;const n=k_(),e=`${n.eyebrow}|${n.title}|${n.sub}|${n.tone}|${n.icon}`;if(e===m.objectiveSig)return;m.objectiveSig=e;const t=m.objectiveEyebrow!==n.eyebrow;m.objectiveEyebrow=n.eyebrow,z.objEyebrow.textContent=n.eyebrow,z.objTitle.textContent=n.title,z.objSub.textContent=n.sub,z.objIcon.textContent=n.icon,z.objectiveCard.dataset.tone=n.tone||"calm",t&&(z.objectiveCard.classList.remove("flash"),z.objectiveCard.offsetWidth,z.objectiveCard.classList.add("flash"))}function F_(n){if(n==="hidden"||n==="none"){z.promptDock.innerHTML="";return}let e="";const t=m.targetSnatch,i=m.targetKick;if(t){const s=jt[t.actor.def.bike];let o="SNATCH RIDE",a=`${s.name} · ${pt(s.value)}`,r="primary";t.loose?(o="GRAB RIDERLESS BIKE",a=`${s.name} · ${pt(s.value)}`):m.hot&&m.hotValue>0&&(s.value<m.hotValue?(r="warn",o=`SWAP & DITCH ${pt(m.hotValue)}`,a=`${s.name} is only ${pt(s.value)}`):s.value===m.hotValue?(o="SWAP RIDES",a=`${s.name} · ${pt(s.value)} · sidegrade`):(o="UPGRADE RIDE",a=`${s.name} · ${pt(s.value)} — upgrade`)),e+=`<button class="prompt-btn ${r} prompt-snatch" type="button" data-action="snatch"><span class="prompt-key">E</span><span class="prompt-text"><b>${o}</b><small>${a}</small></span></button>`}if(i){const s=i.kind==="patrol";e+=`<button class="prompt-btn ${t?"secondary":"primary"} prompt-kick" type="button" data-action="kick"><span class="prompt-key">F</span><span class="prompt-text"><b>${s?"KICK THE PATROL":"TAIL KICK"}</b><small>${s?"Stun them · +20 boost":"Send them tumbling · +32 boost"}</small></span></button>`}m.hot&&m.wanted>0&&m.fenceNear?e+='<div class="dock-chip warn">TOO HOT TO HOCK<small>Lose the patrol before Big Tuna will touch it.</small></div>':m.hot&&m.wanted===0&&m.fenceNear&&(e+=`<div class="dock-chip gold">FENCE RING AHEAD<small>Roll in to sell ${m.hotName} for ${pt(m.hotValue)}.</small></div>`),!e&&n==="hints"&&(e+='<span class="dock-hint"><kbd>W</kbd> PEDAL</span><span class="dock-hint"><kbd>A</kbd><kbd>D</kbd> STEER</span><span class="dock-hint"><kbd>SPACE</kbd> BOOST</span>'),z.promptDock.innerHTML=e}function B_(){let n="hidden";if(m.mode==="playing"){const e=[],t=m.targetSnatch,i=m.targetKick;t&&e.push(`s:${t.actor.id}:${t.loose?1:0}:${m.hot?m.hotValue:0}:${t.actor.def.bike}`),i&&e.push(`k:${i.kind}:${i.actor.id}`),(m.fenceNear||m.fenceIn)&&e.push(`f:${m.hot?1:0}:${m.wanted>0?1:0}:${m.fenceIn?1:0}:${m.hotName}:${m.hotValue}`),e.length===0&&!m.player.hasMoved&&m.hintsTimer>0&&e.push("hints"),n=e.join("|")||"none"}n!==m.promptsSig&&(m.promptsSig=n,F_(n))}function z_(){z.worldTags.innerHTML="";const n=(e,t)=>{const i=document.createElement("div");return i.className=`wtag ${e}`,t&&(i.dataset.tier=t),i.innerHTML='<div class="wtag-bubble"><div class="wtag-top"><span class="wtag-name"></span><span class="wtag-value"></span></div><div class="wtag-sub"></div></div><div class="wtag-tip"></div>',z.worldTags.appendChild(i),{el:i,key:"",refs:{name:i.querySelector(".wtag-name"),value:i.querySelector(".wtag-value"),sub:i.querySelector(".wtag-sub")}}};for(const e of m.rivals)e.tag=n("rival",jt[e.def.bike].tier);for(const e of m.patrols)e.tag=n("patrol","patrol");m.fenceTag=n("fence","gold")}function G_(n,e,t,i,s){const o=`${e}|${t}|${i}|${s}`;n.key!==o&&(n.key=o,n.el.className=e,n.refs.name.textContent=t,n.refs.value.textContent=i,n.refs.sub.textContent=s)}const V_={x:0,y:0};function yo(n,e,t,i){const s=n-Xe.position.x,o=e-Xe.position.y,a=t-Xe.position.z;return s*ka.x+o*ka.y+a*ka.z<.7||(wo.set(n,e,t).project(Xe),wo.z<-1||wo.z>1)?!1:(i.x=(wo.x*.5+.5)*m.viewW,i.y=(-wo.y*.5+.5)*m.viewH,i.x>-130&&i.x<m.viewW+130&&i.y>-70&&i.y<m.viewH+100)}function H_(){if(m.mode==="paused"||!m.player)return;Xe.getWorldDirection(ka);const n=m.player.root.position.x,e=m.player.root.position.z,t=m.touch?48:82,i=V_,s=[],o=new Map,a=(h,d,g,_,v,p,w,x)=>{s.push({tag:h,cls:d,name:g,value:_,sub:v,x:i.x,y:i.y,dist:p,priority:w,w:x})};for(const h of m.rivals){const d=h.tag;if(!d)continue;const g=Math.hypot(h.root.position.x-n,h.root.position.z-e),_=jt[h.def.bike];if(h.barkTimer>0&&h.state!=="riding"&&g<t+10)yo(h.root.position.x,h.root.position.y+4.95,h.root.position.z,i)&&a(d,"wtag rival visible barking",h.barkText,"","",g,0,Math.min(206,Math.max(120,h.barkText.length*6.6+26)));else if(h.state==="riding"&&g<t){if(yo(h.root.position.x,h.root.position.y+4.95,h.root.position.z,i)){let v="wtag rival visible";const p=m.targetSnatch&&m.targetSnatch.actor===h||m.targetKick&&m.targetKick.actor===h;p&&(v+=" ready"),g>t*.76&&(v+=" dim");const w=Fi[_.tier]||Fi.standard,x=h.def.name.toUpperCase(),b=pt(_.value);a(d,v,x,b,`${_.name.toUpperCase()} · ${w.label}`,g,p?0:1,Math.min(196,Math.max(118,x.length*6.9+b.length*7.1+22)))}}else if(h.state==="loose"&&g<t&&yo(h.root.position.x,h.root.position.y+3.45,h.root.position.z,i)){let v="wtag rival visible";const p=m.targetSnatch&&m.targetSnatch.actor===h;p&&(v+=" ready"),a(d,v,"RIDERLESS",pt(_.value),`${_.name.toUpperCase()} · TAP E TO GRAB`,g,p?0:1,166)}}for(const h of m.patrols){const d=h.tag;if(!d)continue;const g=Math.hypot(h.root.position.x-n,h.root.position.z-e),_=m.touch?62:90;if(g<_&&(m.wanted>0||h.state==="stunned"||g<24)&&yo(h.root.position.x,h.root.position.y+5,h.root.position.z,i)){let p="wtag patrol visible";h.state==="stunned"&&(p+=" stunned");const w=m.targetKick&&m.targetKick.kind==="patrol"&&m.targetKick.actor===h;if(w&&(p+=" ready"),h.barkTimer>0&&h.barkText)p+=" barking",a(d,p,h.barkText,"","",g,w?0:1,Math.min(206,Math.max(112,h.barkText.length*6.7+24)));else{const x=h.state==="chase"?h.sees?"ON YOUR TAIL":"HUNTING":h.state==="search"?"SEARCHING":h.state==="stunned"?"DAZED — NICE KICK":"ON PATROL";a(d,p,"BAY PATROL","",x,g,w?0:1,122)}}}const r=m.fenceTag;if(r&&(m.hot||m.wanted>0||m.fenceDist<34||m.fenceBarkTimer>0)&&yo(Nt.fence.x,10.35,Nt.fence.z,i))if(m.fenceBarkTimer>0&&m.fenceBarkText){const d=`BIG TUNA: “${m.fenceBarkText}”`;a(r,"wtag fence visible barking",d,"","",m.fenceDist,2,Math.min(246,Math.max(140,d.length*6.2+24)))}else{const d=m.wanted>0?"TOO HOT — LOSE THE PATROL":m.hot?`SELL ${m.hotName.toUpperCase()} · ${pt(m.hotValue)}`:"BRING SOMETHING HOT";a(r,"wtag fence visible","BIG TUNA’S FENCE",`${Math.round(m.fenceDist)}m`,d,m.fenceDist,2,168)}s.sort((h,d)=>h.priority-d.priority||h.dist-d.dist);const l=[],c=(h,d=6)=>{if(!h)return;const g=getComputedStyle(h);if(g.display==="none"||g.visibility==="hidden"||g.opacity==="0")return;const _=h.getBoundingClientRect();_.width<2||_.height<2||l.push({x1:_.left-d,x2:_.right+d,y1:_.top-d,y2:_.bottom+d})};for(const h of[z.brandCard,z.objectiveCard,z.bankCard,z.rideCard,z.mapCard])c(h,7);if(z.promptDock&&z.promptDock.children.length&&c(z.promptDock,6),z.toasts)for(const h of z.toasts.children)c(h,6);const u=6;for(const h of s){const d=h.tag===r?54:48;let g=h.y;for(let _=0;_<5;_++){const v=h.x-h.w/2-5,p=h.x+h.w/2+5,w=g-d,x=g+3;if(w<u)break;if(!l.some(E=>!(p<E.x1||v>E.x2||x<E.y1||w>E.y2))){l.push({x1:v,x2:p,y1:w,y2:x}),o.set(h.tag,{x:h.x,y:g,cls:h.cls,name:h.name,value:h.value,sub:h.sub});break}g-=d}}const f=(h,d)=>{const g=o.get(h);g?(G_(h,g.cls,g.name,g.value,g.sub),h.el.style.transform=`translate3d(${g.x.toFixed(1)}px, ${g.y.toFixed(1)}px, 0) translate(-50%, -100%)`):h.el.className!==d&&(h.el.className=d,h.key="")};for(const h of m.rivals)h.tag&&f(h.tag,"wtag rival");for(const h of m.patrols)h.tag&&f(h.tag,"wtag patrol");r&&f(r,"wtag fence")}function W_(n,e,t,i){const s=n-t,o=e-t,a=Math.hypot(s,o);if(a<=i)return{x:n,y:e};const r=i/a;return{x:t+s*r,y:t+o*r}}function X_(n){const e=m.player;if(!e||!Nt)return;m.miniCtx||(m.miniCtx=z.minimap.getContext("2d"));const t=m.miniCtx,i=220,s=i/2;t.setTransform(2,0,0,2,0,0),t.clearRect(0,0,i,i),t.save(),t.beginPath(),t.arc(s,s,s-1,0,gn*2),t.clip();const o=t.createLinearGradient(0,0,i,i);o.addColorStop(0,"#1ca9c2"),o.addColorStop(1,"#0b6c98"),t.fillStyle=o,t.fillRect(0,0,i,i);const a=e.root.position.x,r=e.root.position.z,l=e.yaw,c=Math.cos(l),u=Math.sin(l),f=66,h=(s-7)/f;t.save(),t.translate(s,s),t.rotate(l+gn),t.scale(h,h),t.translate(-a,-r),t.fillStyle="#193950",t.fillRect(-240,-13.2,480,170),t.fillStyle="#e7c98e",t.fillRect(-240,-35.4,480,22.2),t.fillStyle="#cfb07a",t.fillRect(-240,-34.6,480,3.1),t.strokeStyle="rgba(255,246,224,.88)",t.lineWidth=.75,t.beginPath(),t.moveTo(-240,-35.4),t.lineTo(240,-35.4),t.stroke(),t.fillStyle="#bd865f",t.fillRect(-240,-13.2,480,2.95),t.fillStyle="#e27a62",t.fillRect(-240,-10.25,480,3.55),t.fillStyle="#f3e3c3",t.fillRect(-240,-6.7,480,14.4);for(const _ of ln)t.fillRect(_-5.15,7.7,10.3,74.3);t.fillRect(-240,74,480,8),t.fillStyle="rgba(213,161,57,.92)",t.fillRect(-230,.15,460,.55),t.fillRect(-230,77.65,460,48/100),t.fillStyle="#244b64",t.strokeStyle="#4b7892",t.lineWidth=.55;for(const _ of Nt.buildingSpecs){const v=_.x-_.w/2,p=_.z-_.d/2;t.fillRect(v,p,_.w,_.d),t.strokeRect(v,p,_.w,_.d)}t.fillStyle="#dfb860",t.fillRect(cn.alleyMinX,12.8,cn.alleyMaxX-cn.alleyMinX,12.9),t.fillStyle="#d69b64",t.fillRect(ft.x-ft.halfW,ft.endZ,ft.halfW*2,ft.startZ-ft.endZ),t.strokeStyle="rgba(51,73,86,.6)",t.lineWidth=.7,t.beginPath(),t.moveTo(ft.x,ft.endZ),t.lineTo(ft.x,ft.startZ),t.stroke(),t.strokeStyle="#ffe17a",t.lineWidth=1.15,t.beginPath(),t.arc(ft.x,ft.ferrisZ,4.8,0,gn*2),t.stroke(),t.restore();const d=(_,v)=>{const p=_-a,w=v-r;return{x:s+h*(-c*p+u*w),y:s+h*(-u*p-c*w)}},g=(_,v=8)=>Math.hypot(_.x-s,_.y-s)<s-v;if(m.hot||m.wanted>0||m.fenceDist<96){const _=d(Nt.fence.x,Nt.fence.z),v=W_(_.x,_.y,s,s-11),p=1+Math.sin(n*4)*.08;t.save(),t.globalAlpha=m.hot?1:.8,t.beginPath(),t.arc(v.x,v.y,8.6*p,0,gn*2),t.fillStyle="#153048",t.fill(),t.lineWidth=2.2,t.strokeStyle="#ffd45a",t.stroke(),t.fillStyle="#ffd45a",t.font='700 11px "Bungee", "Arial Black", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("$",v.x,v.y+.8),t.restore()}for(const _ of m.rivals){if(_.state!=="riding"&&_.state!=="loose"||Math.hypot(_.root.position.x-a,_.root.position.z-r)>f*1.02)continue;const p=d(_.root.position.x,_.root.position.z);if(!g(p,8))continue;const w=jt[_.def.bike],x=(Fi[w.tier]||Fi.standard).color,b=w.tier==="gold"?4.2:w.tier==="premium"?3.6:w.tier==="sport"?3.2:3;_.state==="loose"?(t.beginPath(),t.arc(p.x,p.y,b+.2,0,gn*2),t.fillStyle="#102940",t.fill(),t.lineWidth=1.8,t.strokeStyle=x,t.stroke()):(t.beginPath(),t.arc(p.x,p.y,b,0,gn*2),t.fillStyle=x,t.fill(),t.lineWidth=1.8,t.strokeStyle="#102940",t.stroke(),w.tier==="gold"&&(t.beginPath(),t.arc(p.x,p.y,b+2.2+Math.sin(n*4.5)*.7,0,gn*2),t.strokeStyle="rgba(255,225,122,.9)",t.lineWidth=1.2,t.stroke())),m.targetSnatch&&m.targetSnatch.actor===_&&(t.beginPath(),t.arc(p.x,p.y,b+3.4+Math.sin(n*6)*.6,0,gn*2),t.strokeStyle="#fff4de",t.lineWidth=1.4,t.stroke())}for(const _ of m.patrols){if(Math.hypot(_.root.position.x-a,_.root.position.z-r)>f*1.05)continue;const p=d(_.root.position.x,_.root.position.z);if(!g(p,7))continue;if(m.wanted<=0){t.beginPath(),t.arc(p.x,p.y,2.6,0,gn*2),t.fillStyle="#a8d0e2",t.fill(),t.lineWidth=1.4,t.strokeStyle="#12324a",t.stroke();continue}const w=_.state==="stunned"?"#ffd85e":Math.floor(n*6+_.seed)%2===0?"#ff5b60":"#5f96ff";t.beginPath(),t.arc(p.x,p.y,4.3,0,gn*2),t.fillStyle=w,t.fill(),t.lineWidth=1.8,t.strokeStyle="#fff1dc",t.stroke(),_.state==="chase"&&(t.beginPath(),t.arc(p.x,p.y,7.1+Math.sin(n*8)*1,0,gn*2),t.strokeStyle=w,t.lineWidth=1.25,t.stroke())}t.save(),t.translate(s,s),t.beginPath(),t.moveTo(0,-9.2),t.lineTo(6.8,6.5),t.lineTo(0,3.4),t.lineTo(-6.8,6.5),t.closePath(),t.fillStyle="#fff4de",t.fill(),t.lineWidth=2.4,t.strokeStyle="#102940",t.lineJoin="round",t.stroke(),t.beginPath(),t.moveTo(0,-9.2),t.lineTo(0,3.4),t.lineTo(-2.7,2.2),t.lineTo(-4.2,5.3),t.closePath(),t.fillStyle="#ffd45a",t.fill(),t.restore(),t.restore(),z.mapNorth&&(z.mapNorth.style.left=`${50+Math.sin(l)*41}%`,z.mapNorth.style.top=`${50-Math.cos(l)*41}%`,z.mapNorth.style.transform="translate(-50%, -50%)")}function Vl(n){if(!m.player||(X_(m.time),H_(),m.mode==="paused"))return;const e=m.player;jt[e.bikeId].stats;const t=m.ui,i=Math.round(Math.abs(e.speed)*3.6);i!==t.speed&&(z.speedValue.textContent=String(i),t.speed=i);const s=en(e.boost/100,0,1),o=Math.round(s*Ol);if(o!==t.boostCount){for(let p=0;p<Ol;p++)Vh[p].classList.toggle("on",p<o);z.boostBar.setAttribute("aria-valuenow",String(Math.round(s*100))),t.boostCount=o}z.boostRow.classList.toggle("low",s<=.24),z.boostRow.classList.toggle("high",s>.68);const a=Math.round(s*100);a!==t.boostPct&&(z.boostPct.textContent=`${a}%`,t.boostPct=a);const r=Math.floor(m.shiftBank);if(r!==t.bank){const p=t.bank;z.bankValue.textContent=pt(r),p>=0&&r>p&&(z.bankValue.classList.remove("bump"),z.bankValue.offsetWidth,z.bankValue.classList.add("bump")),t.bank=r}const l=Math.floor(Math.max(m.career.bestShift,m.shiftBank));l!==t.best&&(z.bestValue.textContent=pt(l),t.best=l);const c=$s(m.shiftBank).name;c!==t.rank&&(z.bankRank.textContent=c,t.rank=c);const u=Math.round(en(m.shiftBank/Ua,0,1)*100);u!==t.goal&&(z.goalFill.style.width=`${u}%`,t.goal=u);const f=m.shiftBank>=Ua?`COAST KING · ${pt(m.shiftBank)}`:`${pt(m.shiftBank)} / ${pt(Ua)}`;f!==t.goalLabel&&(z.goalLabel.textContent=f,t.goalLabel=f);const h=m.mode==="playing"?m.wanted:0;if(h!==t.heat){const p=z.heatStars.children;for(let w=0;w<p.length;w++)p[w].classList.toggle("active",w<h);z.brandCard.classList.toggle("wanted",h>0),z.mapCard.classList.toggle("wanted",h>0),t.heat=h}let d="LOW PROFILE",g=0;if(h>0)if(m.spotted)d=m.touch?"SPOTTED!":"SPOTTED — BREAK AWAY";else{const p=Math.max(0,m.evadeNeed-m.evadeTimer).toFixed(1);d=m.touch?`HIDDEN · ${p}s`:`PATROL BLIND · ${p}s`,g=en(m.evadeTimer/m.evadeNeed,0,1)}d!==t.heatStatus&&(z.heatStatus.textContent=d,t.heatStatus=d);const _=Math.round(g*100);_!==t.evade&&(z.evadeFill.style.width=`${_}%`,t.evade=_),z.mapCard.classList.toggle("hot",m.hot),z.app.classList.toggle("is-wanted",m.mode==="playing"&&m.wanted>0),z.app.classList.toggle("is-boosting",m.mode==="playing"&&e.boosting);const v=m.mode==="playing"&&m.wanted>0&&m.bustMeter>.015;if(v!==t.bustShow&&(z.bustWarning.classList.toggle("show",v),t.bustShow=v),v){const p=Math.round(en(m.bustMeter,0,1)*100);p!==t.bust&&(z.bustFill.style.width=`${p}%`,t.bust=p)}else t.bust!==0&&(t.bust=0,z.bustFill.style.width="0%");O_(),B_(),z.touchSnatch.classList.toggle("ready",m.mode==="playing"&&!!m.targetSnatch),z.touchKick.classList.toggle("ready",m.mode==="playing"&&!!m.targetKick)}function Ac(n){const e=m.player;n?m.shiftNumber=1:(m.shiftFinalized||Jh(),m.shiftNumber++),De.setPaused(!1),De.setChase(0),De.setMode("cruise"),m.mode="playing",z.pauseScreen.classList.remove("open"),z.bustedScreen.classList.remove("open"),z.pauseScreen.setAttribute("aria-hidden","true"),z.bustedScreen.setAttribute("aria-hidden","true");try{document.activeElement&&document.activeElement!==document.body&&document.activeElement.blur()}catch{}for(Bo(),z.app.scrollTo&&z.app.scrollTo(0,0),z.app.scrollTop=0,z.app.scrollLeft=0,document.scrollingElement&&(document.scrollingElement.scrollTop=0,document.scrollingElement.scrollLeft=0),xt.clear(),Ks.clear(),m.wanted=0,m.wantedPeak=0,m.spotted=!1,m.evadeTimer=0,m.bustMeter=0,m.bustCop=null,m.targetSnatch=null,m.targetKick=null,m.hot=!1,m.hotBikeId=null,m.hotName="",m.hotValue=0,m.shiftBank=0,m.shiftLifted=0,m.shiftKicks=0,m.shiftDistance=0,m.shiftDeliveries=0,m.shiftEscapes=0,m.shiftBestDelivered=0,m.shiftFinalized=!1,m.shiftStartBest=m.career.bestShift,m.newBestFlag=!1,m.fenceDist=999,m.fenceIn=!1,m.fenceNear=!1,m.fenceCooldown=1.2,m.fenceNagCooldown=0,m.fenceBarkText="",m.fenceBarkTimer=0,m.camYaw=yn.yaw,m.camSnap=!0,m.shake=0,m.hitStop=0,m.slowmo=0,m.orbitAngle=0,m.bustedInfo=null,m.bustedCop=null,m.kickToastCooldown=0,m.hintsTimer=9,m.wallNag=0,m.snatchNag=0,m.boostEmptyNag=0,m.lastKickToastAt=-10,m.sirenLevel=0,m.promptsSig="__reset__",m.objectiveSig="__reset__",m.objectiveEyebrow="",z.promptDock.innerHTML="";z.toasts.firstChild;)z.toasts.removeChild(z.toasts.firstChild);m.toasts.length=0,z.bustWarning.classList.remove("show"),z.bustFill.style.width="0%",m.ui.speed=-1,m.ui.boostCount=-1,m.ui.boostPct=-1,m.ui.bank=-1,m.ui.best=-1,m.ui.rank="",m.ui.heat=-1,m.ui.heatStatus="",m.ui.evade=-1,m.ui.goal=-1,m.ui.goalLabel="",m.ui.bust=0,m.ui.bustShow=!1,m.ui.rideKey="",m.ui.radioTrack="";const t=Ht(yn.x,yn.z);e.root.position.set(yn.x,t,yn.z),e.yaw=yn.yaw,e.speed=3.8,e.steer=0,e.roll=0,e.boost=100,e.boosting=!1,e.kickTime=0,e.kickCooldown=0,e.hitCooldown=0,e.shoreCooldown=0,e.boundaryCooldown=0,e.cadence=0,e.cadenceDelta=0,e.mouthT=0,e.pedaling=!1,e.hasMoved=!1,e.bellPlayed=!1,e.groundY=t,e.distance=0,e.surface="road",e.root.position.y=t,e.root.rotation.set(0,e.yaw,0),bc("sunny",{silent:!0}),Cc(!1);for(const i of m.rivals)i.barkText="",i.barkTimer=0,i.barkIdx=0,c_(i);for(const i of m.patrols)i.barkText="",i.barkTimer=0,i.barkIdx=0,d_(i);_n.keys.clear(),yc(),m.camYaw=e.yaw,m.camSnap=!0,m.camPos.set(yn.x+7,t+4,yn.z-2.5),m.camLook.set(yn.x-3,t+2.2,yn.z),Xe.fov=ed(Xe.aspect),Xe.updateProjectionMatrix(),zl(.016),_i(),Vl(),m.lastNow=performance.now(),n?hu("VICE BAY · 6:42 PM · 78°F · GOLDEN HOUR","MARIGOLD MILE","Golden hour. Beaks out."):(hu(`SHIFT ${m.shiftNumber} · GOLDEN HOUR`,"MARIGOLD MILE","Same coast. Bigger haul."),fn({eyebrow:`SHIFT ${m.shiftNumber} · FRESH START`,title:"Fresh loaner. Fresh victims.",sub:"The coast reset. Your reputation didn’t.",tone:"cool",mark:"↻"}),De.sfx("start"))}function sd(n){if(requestAnimationFrame(sd),!m.ready)return;const e=m.lastNow?Math.min(.05,Math.max(5e-4,(n-m.lastNow)/1e3)):.016;if(m.lastNow=n,m.mode!=="paused"){if(m.mode==="title"){const t=e;m.time+=t;const i=m.player;i&&i.rider&&(i.cadence+=t*1.9,i.cadenceDelta=t*1.9),Fa(t),Wa(),Nt.update(t,m.time,Xe,i.root.position),nd(e),ru();return}if(m.mode==="playing"){let t=e;m.hitStop>0&&(m.hitStop-=e,t=e*.08),m.slowmo>0&&(m.slowmo-=e,t*=.36),m.time+=t,x_(t),lu(t),T_(t),A_(t),m.mode==="playing"&&(P_(),__()),Ks.update(t,m.time,Nt.groundHeight),xt.update(t,m.time,Xe),Nt.update(t,m.time,Xe,m.player.root.position),Fa(t),L_(t),zl(e),Vl();const i=m.mode==="playing"&&m.wanted>0?m.spotted?1:.42:0;if(Math.abs(i-m.sirenLevel)>.03&&(m.sirenLevel=i,De.setChase(i)),m.perf.acc+=e,m.perf.frames++,m.perf.acc>=4.5){const s=m.perf.frames/m.perf.acc;m.perf.acc=0,m.perf.frames=0,!m.perf.adjusted&&s<25&&(Bt.getPixelRatio()>1.05?(Bt.setPixelRatio(1),Bt.setSize(m.viewW,m.viewH,!1),Xh(),m.perf.adjusted=!0):Dn&&(Po=!1,Dn=null,Bs=null,m.perf.adjusted=!0,m.perf.postDropped=!0))}}else if(m.mode==="busted"){const t=e*.5;m.time+=t,lu(t),Ks.update(t,m.time,Nt.groundHeight),xt.update(t,m.time,Xe),Nt.update(t,m.time,Xe,m.player.root.position),Fa(t),Wa(),zl(e),Vl()}ru()}}function Cc(n=!1){const e=m.player;if(!e||!e.bike)return;const t=jt[e.bikeId],i=Fi[t.tier]||Fi.starter;z.rideName.textContent=t.name,z.rideName.title=t.name;let s;m.hot?s=`HOT RIDE · ${i.label}`:t.tier==="loaner"?s="BIG TUNA’S LOANER · CLEAN":s="HOME BIKE · CLEAN",z.rideKicker.textContent=s;let o;m.hot?o=`HOT ${pt(m.hotValue)}`:t.tier==="loaner"?o="LOANER":o="STARTER",z.ridePill.textContent=o,z.ridePill.classList.toggle("hot",m.hot),z.ridePill.classList.toggle("gold",m.hot&&m.hotValue>=3500);const a=t.stats,r=l=>`${Math.round(en(l,.08,1)*100)}%`;Ds.top&&(Ds.top.style.width=r((a.maxSpeed-11)/8.2),Ds.acc.style.width=r((a.accel-7)/4.2),Ds.grip.style.width=r((a.turn-1.8)/.65),Ds.nitro.style.width=r((a.boostSpeed-21)/7.2)),n&&(z.rideCard.classList.remove("swap"),z.rideCard.offsetWidth,z.rideCard.classList.add("swap"))}function Y_(){try{return window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&!window.matchMedia("(any-pointer: fine)").matches}catch{return!1}}function q_(){return Va.get("touch")==="1"?!0:Va.get("touch")==="0"?!1:m.settings.touchMode==="on"?!0:m.settings.touchMode==="off"?!1:Y_()}function Hl(){const n=q_();m.touch=n,document.body.classList.toggle("touch-mode",n),z.touchControls.setAttribute("aria-hidden",String(!n)),id(),m.ready&&Lo()}function Z_(){document.querySelectorAll("#touchControls [data-hold]").forEach(n=>{const e=n.dataset.hold,t=s=>{if(!(s.pointerType==="mouse"&&s.button!==0)&&(s.preventDefault(),Wt(),!(n._pid!==void 0&&n._pid!==null))){n._pid=s.pointerId;try{n.setPointerCapture(s.pointerId)}catch{}_n.touch[e]=!0,n.classList.add("active")}},i=s=>{n._pid===void 0||n._pid===null||s&&s.pointerId!==void 0&&s.pointerId!==n._pid||(n._pid=null,_n.touch[e]=!1,n.classList.remove("active"))};n.addEventListener("pointerdown",t),n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i),n.addEventListener("contextmenu",s=>s.preventDefault())}),document.querySelectorAll("#touchControls [data-action]").forEach(n=>{const e=n.dataset.action;n.addEventListener("pointerdown",t=>{t.pointerType==="mouse"&&t.button!==0||(t.preventDefault(),Wt(),e==="snatch"?Mc():e==="kick"&&Sc())}),n.addEventListener("click",t=>t.preventDefault()),n.addEventListener("contextmenu",t=>t.preventDefault())})}function $_(){z.titleStart.addEventListener("click",n=>{n.preventDefault(),Ec()}),z.titleHow.addEventListener("click",n=>{n.preventDefault(),Wt(),De.sfx("ui"),I_()}),z.titleHowClose.addEventListener("click",n=>{n.preventDefault(),De.sfx("ui"),Fo()}),z.titleSound.addEventListener("click",n=>{n.preventDefault(),Wt(),Wr(),td()}),z.pauseBtn.addEventListener("click",n=>{n.preventDefault(),Wt(),Us()}),z.resumeBtn.addEventListener("click",n=>{n.preventDefault(),Wt(),De.sfx("ui"),Us()}),z.resumeX.addEventListener("click",n=>{n.preventDefault(),Wt(),De.sfx("ui"),Us()}),z.restartBtn.addEventListener("click",n=>{n.preventDefault(),Gl()}),z.againBtn.addEventListener("click",n=>{n.preventDefault(),Gl()}),z.radioChip.addEventListener("click",n=>{if(n.preventDefault(),performance.now()<m.audioFreshUntil){m.settings.muted&&(m.settings.muted=!1,De.setMuted(!1),Ii(),js(),_i());return}Wt(),Wr()}),z.muteToggle.addEventListener("click",()=>{Wt(),Wr()}),z.musicSlider.addEventListener("input",()=>{m.settings.music=en(Number(z.musicSlider.value)/100,0,1),De.setVolumes(m.settings.music,m.settings.sfx),z.musicOut.textContent=`${Math.round(m.settings.music*100)}%`,Wt(),Ii()}),z.sfxSlider.addEventListener("input",()=>{m.settings.sfx=en(Number(z.sfxSlider.value)/100,0,1),De.setVolumes(m.settings.music,m.settings.sfx),z.sfxOut.textContent=`${Math.round(m.settings.sfx*100)}%`,Wt(),Ii()}),z.touchToggle.addEventListener("click",()=>{const n=["auto","on","off"],e=n.indexOf(m.settings.touchMode);m.settings.touchMode=n[(e+1)%n.length],Hl(),js(),Ii(),De.sfx("ui")}),z.promptDock.addEventListener("click",n=>{const e=n.target.closest("[data-action]");e&&(n.preventDefault(),Wt(),e.dataset.action==="snatch"?Mc():e.dataset.action==="kick"&&Sc())}),window.addEventListener("keydown",m_),window.addEventListener("keyup",g_),window.addEventListener("blur",()=>{_n.keys.clear()}),document.addEventListener("visibilitychange",()=>{document.hidden&&m.mode==="playing"&&m.ready&&Us()}),window.addEventListener("pointerdown",()=>{m.ready&&Wt()},{passive:!0}),Z_(),window.addEventListener("touchstart",()=>{Va.get("touch")!=="0"&&!document.body.classList.contains("touch-mode")&&m.settings.touchMode!=="off"&&(m.settings.touchMode="on",Hl(),Ii())},{passive:!0}),window.addEventListener("resize",()=>{m.ready&&Lo()}),window.addEventListener("orientationchange",()=>setTimeout(()=>m.ready&&Lo(),160)),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>{m.ready&&!m.touch&&Lo()}),z["game-canvas"].addEventListener("contextmenu",n=>n.preventDefault())}async function K_(){$_(),Hl();try{const n=Promise.all([document.fonts.load('400 64px "Bungee"'),document.fonts.load('400 64px "Lilita One"'),document.fonts.load('700 24px "Outfit Variable"')]).catch(()=>{});await Promise.race([n,new Promise(e=>setTimeout(e,2200))]),await Promise.race([document.fonts.ready.catch(()=>{}),new Promise(e=>setTimeout(e,900))]),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),z.loadingCopy&&(z.loadingCopy.textContent="BUILDING MARIGOLD MILE…"),s_(),o_(),m.ready=!0,Ac(!0),N_(),z.loadingScreen.classList.add("hidden"),m.lastNow=performance.now(),requestAnimationFrame(sd)}catch(n){console.error(n),z.loadingCopy&&(z.loadingCopy.textContent="THE COAST REFUSED TO LOAD — WebGL may be unavailable in this browser.")}}window.__PV={startGame(){Ec()},rigTree(n="player",e=0){const t=n==="player"?m.player.root:n==="rival"?m.rivals[e].root:m.patrols[e].root,i=(s,o=0)=>({m:s.children.filter(a=>a.isMesh).length,g:s.children.filter(a=>a.isGroup&&o<3).map(a=>i(a,o+1))});return i(t)},rigDetail(n="player",e=0){const t=n==="player"?m.player.root:n==="rival"?m.rivals[e].root:m.patrols[e].root,i=[],s=(o,a,r)=>{if(!(r>3))for(const l of o.children)if(l.isMesh){const c=l.material;i.push(`${a}:${l.type}:${c?.type}:${c?.color?.getHexString?.()||"-"}:${c?.roughness??c?.rough??"-"}:${c?.metalness??c?.metal??"-"}:${c?.map?"map":""}:${c?.vertexColors?"vc":""}:${c?.emissive?.getHex()?"em":""}:${l.castShadow?"cast":""}`)}else l.isGroup&&s(l,a+"/"+l.children.length,r+1)};return s(t,n,0),i},getPerf(){const n=e=>{let t=0,i=0;return e.traverse(s=>{s.isMesh&&(t++,s.castShadow&&i++)}),{meshes:t,cast:i}};return{calls:Bt.info.render.calls,triangles:Bt.info.render.triangles,geometries:Bt.info.memory.geometries,textures:Bt.info.memory.textures,pixelRatio:Bt.getPixelRatio(),shadowMap:Bt.shadowMap.enabled,post:Po,postDropped:!!m.perf.postDropped,view:[m.viewW,m.viewH],scene:m.sceneCounts,rigs:{player:n(m.player.root),rivals:m.rivals.map(e=>n(e.root)),patrols:m.patrols.map(e=>n(e.root)),worldRootMeshes:Tn.children.filter(e=>e.isMesh).length}}},getState(){const n=m.player;return{ready:m.ready,mode:m.mode,time:m.time,player:n?{x:+n.root.position.x.toFixed(2),y:+n.root.position.y.toFixed(2),z:+n.root.position.z.toFixed(2),yaw:+n.yaw.toFixed(3),speed:+n.speed.toFixed(2),steer:+n.steer.toFixed(2),boost:+n.boost.toFixed(1),boosting:n.boosting,bikeId:n.bikeId}:null,wanted:m.wanted,spotted:m.spotted,evadeTimer:+m.evadeTimer.toFixed(2),bustMeter:+m.bustMeter.toFixed(2),hot:m.hot,hotName:m.hotName,hotValue:m.hotValue,fenceBark:m.fenceBarkTimer>0?m.fenceBarkText:"",fence:{dist:+m.fenceDist.toFixed(2),inside:m.fenceIn,near:m.fenceNear,cooldown:+m.fenceCooldown.toFixed(2),nag:+m.fenceNagCooldown.toFixed(2)},shiftBank:m.shiftBank,shiftLifted:m.shiftLifted,shiftKicks:m.shiftKicks,shiftDeliveries:m.shiftDeliveries,targetSnatch:m.targetSnatch?{id:m.targetSnatch.actor.id,kind:m.targetSnatch.kind,loose:m.targetSnatch.loose}:null,targetKick:m.targetKick?{id:m.targetKick.actor.id,kind:m.targetKick.kind}:null,rivals:m.rivals.map(e=>({id:e.id,state:e.state,x:+e.root.position.x.toFixed(1),z:+e.root.position.z.toFixed(1),value:jt[e.def.bike].value,bark:e.barkTimer>0?e.barkText:""})),patrols:m.patrols.map(e=>({id:e.id,state:e.state,sees:e.sees,x:+e.root.position.x.toFixed(1),z:+e.root.position.z.toFixed(1),dist:+(e.distToPlayer||0).toFixed(1)})),career:{...m.career},settings:{...m.settings},camera:Xe?{x:+Xe.position.x.toFixed(2),y:+Xe.position.y.toFixed(2),z:+Xe.position.z.toFixed(2),fov:+Xe.fov.toFixed(1),aspect:+Xe.aspect.toFixed(2)}:null,touch:m.touch,audio:{ctx:De.state,mode:De.mode,siren:De.chaseLevel}}},teleport(n,e,t=null){const i=m.player;i&&(i.root.position.x=n,i.root.position.z=e,i.groundY=Ht(n,e),i.root.position.y=i.groundY,typeof t=="number"&&(i.yaw=t),i.speed=0,m.camYaw=i.yaw,m.camSnap=!0)}};K_();
